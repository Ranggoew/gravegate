var Hg=0,Ld=1,jg=2;var bo=1,Vg=2,Js=3,ki=0,vn=1,Jn=2,Qa=0,aa=1,es=2,Nd=3,Dd=4,Wg=5;var ts=100,Kg=101,Xg=102,qg=103,$g=104,Yg=200,Jg=201,Zg=202,Qg=203,Ud=204,Bd=205,e0=206,t0=207,n0=208,i0=209,a0=210,s0=211,r0=212,o0=213,l0=214,tu=0,nu=1,iu=2,Ls=3,au=4,su=5,ru=6,ou=7,ku=0,u0=1,c0=2,Ei=0,Od=1,Fd=2,zd=3,Gd=4,Hd=5,jd=6,Vd=7,Td="attached",h0="detached",Wd=300,sa=301,Ma=302,xo=303,_o=304,pn=1e3,qn=1001,xa=1002,pt=1003,Zs=1004;var vo=1005;var It=1006,Eu=1007;var Ri=1008;var kn=1009,Kd=1010,Xd=1011,Qs=1012,Ru=1013,mi=1014,ln=1015,gi=1016,Cu=1017,Pu=1018,ns=1020,qd=35902,$d=35899,Yd=1021,Jd=1022,Zn=1023,Ti=1026,Ci=1027,Iu=1028,Lu=1029,Sa=1030,Nu=1031;var Du=1033,yo=33776,Mo=33777,So=33778,To=33779,Uu=35840,Bu=35841,Ou=35842,Fu=35843,zu=36196,Gu=37492,Hu=37496,ju=37488,Vu=37489,wo=37490,Wu=37491,Ku=37808,Xu=37809,qu=37810,$u=37811,Yu=37812,Ju=37813,Zu=37814,Qu=37815,ec=37816,tc=37817,nc=37818,ic=37819,ac=37820,sc=37821,rc=36492,oc=36494,lc=36495,uc=36283,cc=36284,Ao=36285,hc=36286,d0=2200,f0=2201,p0=2202,Va=2300,Wa=2301,Ql=2302,wd=2303,Ha=2400,ja=2401,jr=2402,dc=2500,m0=2501,Zd=0,ko=1,er=2,g0=3200;var Eo=0,b0=1,ra="",Pt="srgb",mn="srgb-linear",Vr="linear",rt="srgb";var eu=7680;var x0=519,_0=512,v0=513,y0=514,Qd=515,M0=516,S0=517,ef=518,tf=519,nf=35044,En=35048;var af="300 es",$n=2e3,Ns=2001;function Sv(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var Tv={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Tv.Float16Array=Float16Array);function wv(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ds(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function T0(){let i=Ds("canvas");return i.style.display="block",i}var Qm={},Us=null;function Wr(...i){let e="THREE."+i.shift();Us?Us("log",e,...i):console.log(e,...i)}function w0(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Re(...i){i=w0(i);let e="THREE."+i.shift();if(Us)Us("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Fe(...i){i=w0(i);let e="THREE."+i.shift();if(Us)Us("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Yn(...i){let e=i.join(" ");e in Qm||(Qm[e]=!0,Re(...i))}function A0(i,e,t){return new Promise(function(n,a){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:a();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var k0={[tu]:tu,[iu]:ru,[au]:au,[Ls]:su,[nu]:nu,[ru]:iu,[ou]:ou,[su]:Ls},pi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let a=n[e];if(a!==void 0){let s=a.indexOf(t);s!==-1&&a.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let a=n.slice(0);for(let s=0,r=a.length;s<r;s++)a[s].call(this,e);e.target=null}}},rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],eg=1234567,Gr=Math.PI/180,Ka=180/Math.PI;function Pi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(rn[i&255]+rn[i>>8&255]+rn[i>>16&255]+rn[i>>24&255]+"-"+rn[e&255]+rn[e>>8&255]+"-"+rn[e>>16&15|64]+rn[e>>24&255]+"-"+rn[t&63|128]+rn[t>>8&255]+"-"+rn[t>>16&255]+rn[t>>24&255]+rn[n&255]+rn[n>>8&255]+rn[n>>16&255]+rn[n>>24&255]).toLowerCase()}function Qe(i,e,t){return Math.max(e,Math.min(t,i))}function sf(i,e){return(i%e+e)%e}function Av(i,e,t,n,a){return n+(i-e)*(a-n)/(t-e)}function kv(i,e,t){return i!==e?(t-i)/(e-i):0}function Hr(i,e,t){return(1-t)*i+t*e}function Ev(i,e,t,n){return Hr(i,e,1-Math.exp(-t*n))}function Rv(i,e=1){return e-Math.abs(sf(i,e*2)-e)}function Cv(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Pv(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Iv(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Lv(i,e){return i+Math.random()*(e-i)}function Nv(i){return i*(.5-Math.random())}function Dv(i){i!==void 0&&(eg=i);let e=eg+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Uv(i){return i*Gr}function Bv(i){return i*Ka}function Ov(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Fv(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function Ro(i){return Math.pow(2,Math.floor(Math.log2(i)))}function zv(i,e,t,n,a){let s=Math.cos,r=Math.sin,o=s(t/2),l=r(t/2),u=s((e+n)/2),c=r((e+n)/2),h=s((e-n)/2),d=r((e-n)/2),f=s((n-e)/2),p=r((n-e)/2);switch(a){case"XYX":i.set(o*c,l*h,l*d,o*u);break;case"YZY":i.set(l*d,o*c,l*h,o*u);break;case"ZXZ":i.set(l*h,l*d,o*c,o*u);break;case"XZX":i.set(o*c,l*p,l*f,o*u);break;case"YXY":i.set(l*f,o*c,l*p,o*u);break;case"ZYZ":i.set(l*p,l*f,o*c,o*u);break;default:Re("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+a)}}function fc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function rf(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=fc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function of(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=fc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var pc={DEG2RAD:Gr,RAD2DEG:Ka,generateUUID:Pi,clamp:Qe,euclideanModulo:sf,mapLinear:Av,inverseLerp:kv,lerp:Hr,damp:Ev,pingpong:Rv,smoothstep:Cv,smootherstep:Pv,randInt:Iv,randFloat:Lv,randFloatSpread:Nv,seededRandom:Dv,degToRad:Uv,radToDeg:Bv,isPowerOfTwo:Ov,ceilPowerOfTwo:Fv,floorPowerOfTwo:Ro,setQuaternionFromProperEuler:zv,normalize:of,denormalize:rf},df=class df{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,a=e.elements;return this.x=a[0]*t+a[3]*n+a[6],this.y=a[1]*t+a[4]*n+a[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),a=Math.sin(t),s=this.x-e.x,r=this.y-e.y;return this.x=s*n-r*a+e.x,this.y=s*a+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};df.prototype.isVector2=!0;var Ge=df,yt=class{constructor(e=0,t=0,n=0,a=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=a}static slerpFlat(e,t,n,a,s,r,o){let l=n[a+0],u=n[a+1],c=n[a+2],h=n[a+3],d=s[r+0],f=s[r+1],p=s[r+2],x=s[r+3];if(h!==x||l!==d||u!==f||c!==p){let g=l*d+u*f+c*p+h*x;g<0&&(d=-d,f=-f,p=-p,x=-x,g=-g);let m=1-o;if(g<.9995){let T=Math.acos(g),k=Math.sin(T);m=Math.sin(m*T)/k,o=Math.sin(o*T)/k,l=l*m+d*o,u=u*m+f*o,c=c*m+p*o,h=h*m+x*o}else{l=l*m+d*o,u=u*m+f*o,c=c*m+p*o,h=h*m+x*o;let T=1/Math.sqrt(l*l+u*u+c*c+h*h);l*=T,u*=T,c*=T,h*=T}}e[t]=l,e[t+1]=u,e[t+2]=c,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,a,s,r){let o=n[a],l=n[a+1],u=n[a+2],c=n[a+3],h=s[r],d=s[r+1],f=s[r+2],p=s[r+3];return e[t]=o*p+c*h+l*f-u*d,e[t+1]=l*p+c*d+u*h-o*f,e[t+2]=u*p+c*f+o*d-l*h,e[t+3]=c*p-o*h-l*d-u*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,a){return this._x=e,this._y=t,this._z=n,this._w=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,a=e._y,s=e._z,r=e._order,o=Math.cos,l=Math.sin,u=o(n/2),c=o(a/2),h=o(s/2),d=l(n/2),f=l(a/2),p=l(s/2);switch(r){case"XYZ":this._x=d*c*h+u*f*p,this._y=u*f*h-d*c*p,this._z=u*c*p+d*f*h,this._w=u*c*h-d*f*p;break;case"YXZ":this._x=d*c*h+u*f*p,this._y=u*f*h-d*c*p,this._z=u*c*p-d*f*h,this._w=u*c*h+d*f*p;break;case"ZXY":this._x=d*c*h-u*f*p,this._y=u*f*h+d*c*p,this._z=u*c*p+d*f*h,this._w=u*c*h-d*f*p;break;case"ZYX":this._x=d*c*h-u*f*p,this._y=u*f*h+d*c*p,this._z=u*c*p-d*f*h,this._w=u*c*h+d*f*p;break;case"YZX":this._x=d*c*h+u*f*p,this._y=u*f*h+d*c*p,this._z=u*c*p-d*f*h,this._w=u*c*h-d*f*p;break;case"XZY":this._x=d*c*h-u*f*p,this._y=u*f*h-d*c*p,this._z=u*c*p+d*f*h,this._w=u*c*h+d*f*p;break;default:Re("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,a=Math.sin(n);return this._x=e.x*a,this._y=e.y*a,this._z=e.z*a,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],a=t[4],s=t[8],r=t[1],o=t[5],l=t[9],u=t[2],c=t[6],h=t[10],d=n+o+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(c-l)*f,this._y=(s-u)*f,this._z=(r-a)*f}else if(n>o&&n>h){let f=2*Math.sqrt(1+n-o-h);this._w=(c-l)/f,this._x=.25*f,this._y=(a+r)/f,this._z=(s+u)/f}else if(o>h){let f=2*Math.sqrt(1+o-n-h);this._w=(s-u)/f,this._x=(a+r)/f,this._y=.25*f,this._z=(l+c)/f}else{let f=2*Math.sqrt(1+h-n-o);this._w=(r-a)/f,this._x=(s+u)/f,this._y=(l+c)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Qe(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let a=Math.min(1,t/n);return this.slerp(e,a),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,a=e._y,s=e._z,r=e._w,o=t._x,l=t._y,u=t._z,c=t._w;return this._x=n*c+r*o+a*u-s*l,this._y=a*c+r*l+s*o-n*u,this._z=s*c+r*u+n*l-a*o,this._w=r*c-n*o-a*l-s*u,this._onChangeCallback(),this}slerp(e,t){let n=e._x,a=e._y,s=e._z,r=e._w,o=this.dot(e);o<0&&(n=-n,a=-a,s=-s,r=-r,o=-o);let l=1-t;if(o<.9995){let u=Math.acos(o),c=Math.sin(u);l=Math.sin(l*u)/c,t=Math.sin(t*u)/c,this._x=this._x*l+n*t,this._y=this._y*l+a*t,this._z=this._z*l+s*t,this._w=this._w*l+r*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+a*t,this._z=this._z*l+s*t,this._w=this._w*l+r*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),a=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(a*Math.sin(e),a*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},ff=class ff{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(tg.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(tg.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,a=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*a,this.y=s[1]*t+s[4]*n+s[7]*a,this.z=s[2]*t+s[5]*n+s[8]*a,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,a=this.z,s=e.elements,r=1/(s[3]*t+s[7]*n+s[11]*a+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*a+s[12])*r,this.y=(s[1]*t+s[5]*n+s[9]*a+s[13])*r,this.z=(s[2]*t+s[6]*n+s[10]*a+s[14])*r,this}applyQuaternion(e){let t=this.x,n=this.y,a=this.z,s=e.x,r=e.y,o=e.z,l=e.w,u=2*(r*a-o*n),c=2*(o*t-s*a),h=2*(s*n-r*t);return this.x=t+l*u+r*h-o*c,this.y=n+l*c+o*u-s*h,this.z=a+l*h+s*c-r*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,a=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*a,this.y=s[1]*t+s[5]*n+s[9]*a,this.z=s[2]*t+s[6]*n+s[10]*a,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,a=e.y,s=e.z,r=t.x,o=t.y,l=t.z;return this.x=a*l-s*o,this.y=s*r-n*l,this.z=n*o-a*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Zh.copy(this).projectOnVector(e),this.sub(Zh)}reflect(e){return this.sub(Zh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,a=this.z-e.z;return t*t+n*n+a*a}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let a=Math.sin(t)*e;return this.x=a*Math.sin(n),this.y=Math.cos(t)*e,this.z=a*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),a=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=a,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};ff.prototype.isVector3=!0;var D=ff,Zh=new D,tg=new yt,pf=class pf{constructor(e,t,n,a,s,r,o,l,u){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,a,s,r,o,l,u)}set(e,t,n,a,s,r,o,l,u){let c=this.elements;return c[0]=e,c[1]=a,c[2]=o,c[3]=t,c[4]=s,c[5]=l,c[6]=n,c[7]=r,c[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,a=t.elements,s=this.elements,r=n[0],o=n[3],l=n[6],u=n[1],c=n[4],h=n[7],d=n[2],f=n[5],p=n[8],x=a[0],g=a[3],m=a[6],T=a[1],k=a[4],w=a[7],v=a[2],S=a[5],b=a[8];return s[0]=r*x+o*T+l*v,s[3]=r*g+o*k+l*S,s[6]=r*m+o*w+l*b,s[1]=u*x+c*T+h*v,s[4]=u*g+c*k+h*S,s[7]=u*m+c*w+h*b,s[2]=d*x+f*T+p*v,s[5]=d*g+f*k+p*S,s[8]=d*m+f*w+p*b,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],a=e[2],s=e[3],r=e[4],o=e[5],l=e[6],u=e[7],c=e[8];return t*r*c-t*o*u-n*s*c+n*o*l+a*s*u-a*r*l}invert(){let e=this.elements,t=e[0],n=e[1],a=e[2],s=e[3],r=e[4],o=e[5],l=e[6],u=e[7],c=e[8],h=c*r-o*u,d=o*l-c*s,f=u*s-r*l,p=t*h+n*d+a*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return e[0]=h*x,e[1]=(a*u-c*n)*x,e[2]=(o*n-a*r)*x,e[3]=d*x,e[4]=(c*t-a*l)*x,e[5]=(a*s-o*t)*x,e[6]=f*x,e[7]=(n*l-u*t)*x,e[8]=(r*t-n*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,a,s,r,o){let l=Math.cos(s),u=Math.sin(s);return this.set(n*l,n*u,-n*(l*r+u*o)+r+e,-a*u,a*l,-a*(-u*r+l*o)+o+t,0,0,1),this}scale(e,t){return Yn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Qh.makeScale(e,t)),this}rotate(e){return Yn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Qh.makeRotation(-e)),this}translate(e,t){return Yn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Qh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let a=0;a<9;a++)if(t[a]!==n[a])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};pf.prototype.isMatrix3=!0;var He=pf,Qh=new He,ng=new He().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ig=new He().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Gv(){let i={enabled:!0,workingColorSpace:mn,spaces:{},convert:function(a,s,r){return this.enabled===!1||s===r||!s||!r||(this.spaces[s].transfer===rt&&(a.r=$i(a.r),a.g=$i(a.g),a.b=$i(a.b)),this.spaces[s].primaries!==this.spaces[r].primaries&&(a.applyMatrix3(this.spaces[s].toXYZ),a.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===rt&&(a.r=Is(a.r),a.g=Is(a.g),a.b=Is(a.b))),a},workingToColorSpace:function(a,s){return this.convert(a,this.workingColorSpace,s)},colorSpaceToWorking:function(a,s){return this.convert(a,s,this.workingColorSpace)},getPrimaries:function(a){return this.spaces[a].primaries},getTransfer:function(a){return a===ra?Vr:this.spaces[a].transfer},getToneMappingMode:function(a){return this.spaces[a].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(a,s=this.workingColorSpace){return a.fromArray(this.spaces[s].luminanceCoefficients)},define:function(a){Object.assign(this.spaces,a)},_getMatrix:function(a,s,r){return a.copy(this.spaces[r].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(a){return this.spaces[a].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(a=this.workingColorSpace){return this.spaces[a].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[mn]:{primaries:e,whitePoint:n,transfer:Vr,toXYZ:ng,fromXYZ:ig,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Pt},outputColorSpaceConfig:{drawingBufferColorSpace:Pt}},[Pt]:{primaries:e,whitePoint:n,transfer:rt,toXYZ:ng,fromXYZ:ig,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Pt}}}),i}var $e=Gv();function $i(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Is(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var xs,lu=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{xs===void 0&&(xs=Ds("canvas")),xs.width=e.width,xs.height=e.height;let a=xs.getContext("2d");e instanceof ImageData?a.putImageData(e,0,0):a.drawImage(e,0,0,e.width,e.height),n=xs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ds("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let a=n.getImageData(0,0,e.width,e.height),s=a.data;for(let r=0;r<s.length;r++)s[r]=$i(s[r]/255)*255;return n.putImageData(a,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor($i(t[n]/255)*255):t[n]=$i(t[n]);return{data:t,width:e.width,height:e.height}}else return Re("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Hv=0,Bs=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Hv++}),this.uuid=Pi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},a=this.data;if(a!==null){let s;if(Array.isArray(a)){s=[];for(let r=0,o=a.length;r<o;r++)a[r].isDataTexture?s.push(ed(a[r].image)):s.push(ed(a[r]))}else s=ed(a);n.url=s}return t||(e.images[this.uuid]=n),n}};function ed(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?lu.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Re("Texture: Unable to serialize Texture."),{})}var jv=0,td=new D,Lt=class i extends pi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=qn,a=qn,s=It,r=Ri,o=Zn,l=kn,u=i.DEFAULT_ANISOTROPY,c=ra){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:jv++}),this.uuid=Pi(),this.name="",this.source=new Bs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=a,this.magFilter=s,this.minFilter=r,this.anisotropy=u,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ge(0,0),this.repeat=new Ge(1,1),this.center=new Ge(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new He,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(td).x}get height(){return this.source.getSize(td).y}get depth(){return this.source.getSize(td).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Re(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let a=this[t];if(a===void 0){Re(`Texture.setValues(): property '${t}' does not exist.`);continue}a&&n&&a.isVector2&&n.isVector2||a&&n&&a.isVector3&&n.isVector3||a&&n&&a.isMatrix3&&n.isMatrix3?a.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Wd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case pn:e.x=e.x-Math.floor(e.x);break;case qn:e.x=e.x<0?0:1;break;case xa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case pn:e.y=e.y-Math.floor(e.y);break;case qn:e.y=e.y<0?0:1;break;case xa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Lt.DEFAULT_IMAGE=null;Lt.DEFAULT_MAPPING=Wd;Lt.DEFAULT_ANISOTROPY=1;var mf=class mf{constructor(e=0,t=0,n=0,a=1){this.x=e,this.y=t,this.z=n,this.w=a}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,a){return this.x=e,this.y=t,this.z=n,this.w=a,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,a=this.z,s=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*a+r[12]*s,this.y=r[1]*t+r[5]*n+r[9]*a+r[13]*s,this.z=r[2]*t+r[6]*n+r[10]*a+r[14]*s,this.w=r[3]*t+r[7]*n+r[11]*a+r[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Qe(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,a,s,l=e.elements,u=l[0],c=l[4],h=l[8],d=l[1],f=l[5],p=l[9],x=l[2],g=l[6],m=l[10];if(Math.abs(c-d)<.01&&Math.abs(h-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(c+d)<.1&&Math.abs(h+x)<.1&&Math.abs(p+g)<.1&&Math.abs(u+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let k=(u+1)/2,w=(f+1)/2,v=(m+1)/2,S=(c+d)/4,b=(h+x)/4,_=(p+g)/4;return k>w&&k>v?k<.01?(n=0,a=.707106781,s=.707106781):(n=Math.sqrt(k),a=S/n,s=b/n):w>v?w<.01?(n=.707106781,a=0,s=.707106781):(a=Math.sqrt(w),n=S/a,s=_/a):v<.01?(n=.707106781,a=.707106781,s=0):(s=Math.sqrt(v),n=b/s,a=_/s),this.set(n,a,s,t),this}let T=Math.sqrt((g-p)*(g-p)+(h-x)*(h-x)+(d-c)*(d-c));return Math.abs(T)<.001&&(T=1),this.x=(g-p)/T,this.y=(h-x)/T,this.z=(d-c)/T,this.w=Math.acos((u+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this.w=Qe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this.w=Qe(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};mf.prototype.isVector4=!0;var et=mf,uu=class extends pi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:It,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new et(0,0,e,t),this.scissorTest=!1,this.viewport=new et(0,0,e,t),this.textures=[];let a=n.count;for(let s=0;s<a;s++)this.textures[s]=new Lt({width:e,height:t,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:It,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++){let o=this.textures[s],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let a=this._depthTexture;this.textures.length===0&&a!==null&&a.renderTarget===this&&(a.image.width=e,a.image.height=t,a.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let a=Object.assign({},e.textures[t].image);this.textures[t].source=new Bs(a)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},gn=class extends uu{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Kr=class extends Lt{constructor(e=null,t=1,n=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:a},this.magFilter=pt,this.minFilter=pt,this.wrapR=qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var cu=class extends Lt{constructor(e=null,t=1,n=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:a},this.magFilter=pt,this.minFilter=pt,this.wrapR=qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Au=class Au{constructor(e,t,n,a,s,r,o,l,u,c,h,d,f,p,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,a,s,r,o,l,u,c,h,d,f,p,x,g)}set(e,t,n,a,s,r,o,l,u,c,h,d,f,p,x,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=a,m[1]=s,m[5]=r,m[9]=o,m[13]=l,m[2]=u,m[6]=c,m[10]=h,m[14]=d,m[3]=f,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Au().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,a=1/_s.setFromMatrixColumn(e,0).length(),s=1/_s.setFromMatrixColumn(e,1).length(),r=1/_s.setFromMatrixColumn(e,2).length();return t[0]=n[0]*a,t[1]=n[1]*a,t[2]=n[2]*a,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,a=e.y,s=e.z,r=Math.cos(n),o=Math.sin(n),l=Math.cos(a),u=Math.sin(a),c=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){let d=r*c,f=r*h,p=o*c,x=o*h;t[0]=l*c,t[4]=-l*h,t[8]=u,t[1]=f+p*u,t[5]=d-x*u,t[9]=-o*l,t[2]=x-d*u,t[6]=p+f*u,t[10]=r*l}else if(e.order==="YXZ"){let d=l*c,f=l*h,p=u*c,x=u*h;t[0]=d+x*o,t[4]=p*o-f,t[8]=r*u,t[1]=r*h,t[5]=r*c,t[9]=-o,t[2]=f*o-p,t[6]=x+d*o,t[10]=r*l}else if(e.order==="ZXY"){let d=l*c,f=l*h,p=u*c,x=u*h;t[0]=d-x*o,t[4]=-r*h,t[8]=p+f*o,t[1]=f+p*o,t[5]=r*c,t[9]=x-d*o,t[2]=-r*u,t[6]=o,t[10]=r*l}else if(e.order==="ZYX"){let d=r*c,f=r*h,p=o*c,x=o*h;t[0]=l*c,t[4]=p*u-f,t[8]=d*u+x,t[1]=l*h,t[5]=x*u+d,t[9]=f*u-p,t[2]=-u,t[6]=o*l,t[10]=r*l}else if(e.order==="YZX"){let d=r*l,f=r*u,p=o*l,x=o*u;t[0]=l*c,t[4]=x-d*h,t[8]=p*h+f,t[1]=h,t[5]=r*c,t[9]=-o*c,t[2]=-u*c,t[6]=f*h+p,t[10]=d-x*h}else if(e.order==="XZY"){let d=r*l,f=r*u,p=o*l,x=o*u;t[0]=l*c,t[4]=-h,t[8]=u*c,t[1]=d*h+x,t[5]=r*c,t[9]=f*h-p,t[2]=p*h-f,t[6]=o*c,t[10]=x*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Vv,e,Wv)}lookAt(e,t,n){let a=this.elements;return Dn.subVectors(e,t),Dn.lengthSq()===0&&(Dn.z=1),Dn.normalize(),fa.crossVectors(n,Dn),fa.lengthSq()===0&&(Math.abs(n.z)===1?Dn.x+=1e-4:Dn.z+=1e-4,Dn.normalize(),fa.crossVectors(n,Dn)),fa.normalize(),Sl.crossVectors(Dn,fa),a[0]=fa.x,a[4]=Sl.x,a[8]=Dn.x,a[1]=fa.y,a[5]=Sl.y,a[9]=Dn.y,a[2]=fa.z,a[6]=Sl.z,a[10]=Dn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,a=t.elements,s=this.elements,r=n[0],o=n[4],l=n[8],u=n[12],c=n[1],h=n[5],d=n[9],f=n[13],p=n[2],x=n[6],g=n[10],m=n[14],T=n[3],k=n[7],w=n[11],v=n[15],S=a[0],b=a[4],_=a[8],R=a[12],E=a[1],I=a[5],U=a[9],P=a[13],B=a[2],j=a[6],q=a[10],G=a[14],J=a[3],V=a[7],Z=a[11],be=a[15];return s[0]=r*S+o*E+l*B+u*J,s[4]=r*b+o*I+l*j+u*V,s[8]=r*_+o*U+l*q+u*Z,s[12]=r*R+o*P+l*G+u*be,s[1]=c*S+h*E+d*B+f*J,s[5]=c*b+h*I+d*j+f*V,s[9]=c*_+h*U+d*q+f*Z,s[13]=c*R+h*P+d*G+f*be,s[2]=p*S+x*E+g*B+m*J,s[6]=p*b+x*I+g*j+m*V,s[10]=p*_+x*U+g*q+m*Z,s[14]=p*R+x*P+g*G+m*be,s[3]=T*S+k*E+w*B+v*J,s[7]=T*b+k*I+w*j+v*V,s[11]=T*_+k*U+w*q+v*Z,s[15]=T*R+k*P+w*G+v*be,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],a=e[8],s=e[12],r=e[1],o=e[5],l=e[9],u=e[13],c=e[2],h=e[6],d=e[10],f=e[14],p=e[3],x=e[7],g=e[11],m=e[15],T=l*f-u*d,k=o*f-u*h,w=o*d-l*h,v=r*f-u*c,S=r*d-l*c,b=r*h-o*c;return t*(x*T-g*k+m*w)-n*(p*T-g*v+m*S)+a*(p*k-x*v+m*b)-s*(p*w-x*S+g*b)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],a=e[8],s=e[1],r=e[5],o=e[9],l=e[2],u=e[6],c=e[10];return t*(r*c-o*u)-n*(s*c-o*l)+a*(s*u-r*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let a=this.elements;return e.isVector3?(a[12]=e.x,a[13]=e.y,a[14]=e.z):(a[12]=e,a[13]=t,a[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],a=e[2],s=e[3],r=e[4],o=e[5],l=e[6],u=e[7],c=e[8],h=e[9],d=e[10],f=e[11],p=e[12],x=e[13],g=e[14],m=e[15],T=t*o-n*r,k=t*l-a*r,w=t*u-s*r,v=n*l-a*o,S=n*u-s*o,b=a*u-s*l,_=c*x-h*p,R=c*g-d*p,E=c*m-f*p,I=h*g-d*x,U=h*m-f*x,P=d*m-f*g,B=T*P-k*U+w*I+v*E-S*R+b*_;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let j=1/B;return e[0]=(o*P-l*U+u*I)*j,e[1]=(a*U-n*P-s*I)*j,e[2]=(x*b-g*S+m*v)*j,e[3]=(d*S-h*b-f*v)*j,e[4]=(l*E-r*P-u*R)*j,e[5]=(t*P-a*E+s*R)*j,e[6]=(g*w-p*b-m*k)*j,e[7]=(c*b-d*w+f*k)*j,e[8]=(r*U-o*E+u*_)*j,e[9]=(n*E-t*U-s*_)*j,e[10]=(p*S-x*w+m*T)*j,e[11]=(h*w-c*S-f*T)*j,e[12]=(o*R-r*I-l*_)*j,e[13]=(t*I-n*R+a*_)*j,e[14]=(x*k-p*v-g*T)*j,e[15]=(c*v-h*k+d*T)*j,this}scale(e){let t=this.elements,n=e.x,a=e.y,s=e.z;return t[0]*=n,t[4]*=a,t[8]*=s,t[1]*=n,t[5]*=a,t[9]*=s,t[2]*=n,t[6]*=a,t[10]*=s,t[3]*=n,t[7]*=a,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],a=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,a))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),a=Math.sin(t),s=1-n,r=e.x,o=e.y,l=e.z,u=s*r,c=s*o;return this.set(u*r+n,u*o-a*l,u*l+a*o,0,u*o+a*l,c*o+n,c*l-a*r,0,u*l-a*o,c*l+a*r,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,a,s,r){return this.set(1,n,s,0,e,1,r,0,t,a,1,0,0,0,0,1),this}compose(e,t,n){let a=this.elements,s=t._x,r=t._y,o=t._z,l=t._w,u=s+s,c=r+r,h=o+o,d=s*u,f=s*c,p=s*h,x=r*c,g=r*h,m=o*h,T=l*u,k=l*c,w=l*h,v=n.x,S=n.y,b=n.z;return a[0]=(1-(x+m))*v,a[1]=(f+w)*v,a[2]=(p-k)*v,a[3]=0,a[4]=(f-w)*S,a[5]=(1-(d+m))*S,a[6]=(g+T)*S,a[7]=0,a[8]=(p+k)*b,a[9]=(g-T)*b,a[10]=(1-(d+x))*b,a[11]=0,a[12]=e.x,a[13]=e.y,a[14]=e.z,a[15]=1,this}decompose(e,t,n){let a=this.elements;e.x=a[12],e.y=a[13],e.z=a[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let r=_s.set(a[0],a[1],a[2]).length(),o=_s.set(a[4],a[5],a[6]).length(),l=_s.set(a[8],a[9],a[10]).length();s<0&&(r=-r),ui.copy(this);let u=1/r,c=1/o,h=1/l;return ui.elements[0]*=u,ui.elements[1]*=u,ui.elements[2]*=u,ui.elements[4]*=c,ui.elements[5]*=c,ui.elements[6]*=c,ui.elements[8]*=h,ui.elements[9]*=h,ui.elements[10]*=h,t.setFromRotationMatrix(ui),n.x=r,n.y=o,n.z=l,this}makePerspective(e,t,n,a,s,r,o=$n,l=!1){let u=this.elements,c=2*s/(t-e),h=2*s/(n-a),d=(t+e)/(t-e),f=(n+a)/(n-a),p,x;if(l)p=s/(r-s),x=r*s/(r-s);else if(o===$n)p=-(r+s)/(r-s),x=-2*r*s/(r-s);else if(o===Ns)p=-r/(r-s),x=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return u[0]=c,u[4]=0,u[8]=d,u[12]=0,u[1]=0,u[5]=h,u[9]=f,u[13]=0,u[2]=0,u[6]=0,u[10]=p,u[14]=x,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,t,n,a,s,r,o=$n,l=!1){let u=this.elements,c=2/(t-e),h=2/(n-a),d=-(t+e)/(t-e),f=-(n+a)/(n-a),p,x;if(l)p=1/(r-s),x=r/(r-s);else if(o===$n)p=-2/(r-s),x=-(r+s)/(r-s);else if(o===Ns)p=-1/(r-s),x=-s/(r-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return u[0]=c,u[4]=0,u[8]=0,u[12]=d,u[1]=0,u[5]=h,u[9]=0,u[13]=f,u[2]=0,u[6]=0,u[10]=p,u[14]=x,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let a=0;a<16;a++)if(t[a]!==n[a])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Au.prototype.isMatrix4=!0;var Pe=Au,_s=new D,ui=new Pe,Vv=new D(0,0,0),Wv=new D(1,1,1),fa=new D,Sl=new D,Dn=new D,ag=new Pe,sg=new yt,Qt=class i{constructor(e=0,t=0,n=0,a=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=a}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,a=this._order){return this._x=e,this._y=t,this._z=n,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let a=e.elements,s=a[0],r=a[4],o=a[8],l=a[1],u=a[5],c=a[9],h=a[2],d=a[6],f=a[10];switch(t){case"XYZ":this._y=Math.asin(Qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,f),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(d,u),this._z=0);break;case"YXZ":this._x=Math.asin(-Qe(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(Qe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-r,u)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Qe(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-r,u));break;case"YZX":this._z=Math.asin(Qe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,u),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Qe(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,u),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-c,f),this._y=0);break;default:Re("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ag.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ag,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return sg.setFromEuler(this),this.setFromQuaternion(sg,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Qt.DEFAULT_ORDER="XYZ";var Xr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Kv=0,rg=new D,vs=new yt,ji=new Pe,Tl=new D,Pr=new D,Xv=new D,qv=new yt,og=new D(1,0,0),lg=new D(0,1,0),ug=new D(0,0,1),cg={type:"added"},$v={type:"removed"},ys={type:"childadded",child:null},nd={type:"childremoved",child:null},id=!0,ad=!0,Rt=class i extends pi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Kv++}),this.uuid=Pi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new D,t=new Qt,n=new yt,a=new D(1,1,1);function s(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new Pe},normalMatrix:{value:new He}}),this.matrix=new Pe,this.matrixWorld=new Pe,this.matrixAutoUpdate=id,this.matrixWorldAutoUpdate=ad,this.matrixWorldNeedsUpdate=!1,this.layers=new Xr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return vs.setFromAxisAngle(e,t),this.quaternion.multiply(vs),this}rotateOnWorldAxis(e,t){return vs.setFromAxisAngle(e,t),this.quaternion.premultiply(vs),this}rotateX(e){return this.rotateOnAxis(og,e)}rotateY(e){return this.rotateOnAxis(lg,e)}rotateZ(e){return this.rotateOnAxis(ug,e)}translateOnAxis(e,t){return rg.copy(e).applyQuaternion(this.quaternion),this.position.add(rg.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(og,e)}translateY(e){return this.translateOnAxis(lg,e)}translateZ(e){return this.translateOnAxis(ug,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ji.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Tl.copy(e):Tl.set(e,t,n);let a=this.parent;this.updateWorldMatrix(!0,!1),Pr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ji.lookAt(Pr,Tl,this.up):ji.lookAt(Tl,Pr,this.up),this.quaternion.setFromRotationMatrix(ji),a&&(ji.extractRotation(a.matrixWorld),vs.setFromRotationMatrix(ji),this.quaternion.premultiply(vs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Fe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(cg),ys.child=e,this.dispatchEvent(ys),ys.child=null):Fe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent($v),nd.child=e,this.dispatchEvent(nd),nd.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ji.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ji.multiply(e.parent.matrixWorld)),e.applyMatrix4(ji),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(cg),ys.child=e,this.dispatchEvent(ys),ys.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,a=this.children.length;n<a;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let a=this.children;for(let s=0,r=a.length;s<r;s++)a[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pr,e,Xv),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pr,qv,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,a=t.length;n<a;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,a=t.length;n<a;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,a=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*a,s[13]+=n-s[1]*t-s[5]*n-s[9]*a,s[14]+=a-s[2]*t-s[6]*n-s[10]*a}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,a=t.length;n<a;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let a=this.parent;if(e===!0&&a!==null&&a.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let a={};a.uuid=this.uuid,a.type=this.type,a.name=this.name,a.castShadow=this.castShadow,a.receiveShadow=this.receiveShadow,a.visible=this.visible,a.frustumCulled=this.frustumCulled,a.renderOrder=this.renderOrder,a.static=this.static,a.matrixAutoUpdate=this.matrixAutoUpdate,a.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.pivot!==null&&(a.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(a.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(a.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(a.count=this.count),this.isInstancedMesh&&(a.type="InstancedMesh",a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(a.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),a.instanceInfo=this._instanceInfo.map(o=>({...o})),a.availableInstanceIds=this._availableInstanceIds.slice(),a.availableGeometryIds=this._availableGeometryIds.slice(),a.nextIndexStart=this._nextIndexStart,a.nextVertexStart=this._nextVertexStart,a.geometryCount=this._geometryCount,a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.matricesTexture=this._matricesTexture.toJSON(e),a.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(a.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(a.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let u=0,c=l.length;u<c;u++){let h=l[u];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,u=this.material.length;l<u;l++)o.push(s(e.materials,this.material[l]));a.material=o}else a.material=s(e.materials,this.material);if(this.children.length>0){a.children=[];for(let o=0;o<this.children.length;o++)a.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){a.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];a.animations.push(s(e.animations,l))}}if(t){let o=r(e.geometries),l=r(e.materials),u=r(e.textures),c=r(e.images),h=r(e.shapes),d=r(e.skeletons),f=r(e.animations),p=r(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),u.length>0&&(n.textures=u),c.length>0&&(n.images=c),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=a,n;function r(o){let l=[];for(let u in o){let c=o[u];delete c.metadata,l.push(c)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let a=e.children[n];this.add(a.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Yn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),id}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Yn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),id=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Yn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ad}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Yn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ad=e}};Rt.DEFAULT_UP=new D(0,1,0);var Bn=class extends Rt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Yv={type:"move"},Os=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Bn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Bn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Bn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let a=null,s=null,r=null,o=this._targetRay,l=this._grip,u=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(u&&e.hand){r=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,n),m=this._getHandJoint(u,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let c=u.joints["index-finger-tip"],h=u.joints["thumb-tip"],d=c.position.distanceTo(h.position),f=.02,p=.005;u.inputState.pinching&&d>f+p?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&d<=f-p&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(a=t.getPose(e.targetRaySpace,n),a===null&&s!==null&&(a=s),a!==null&&(o.matrix.fromArray(a.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,a.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(a.linearVelocity)):o.hasLinearVelocity=!1,a.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(a.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Yv)))}return o!==null&&(o.visible=a!==null),l!==null&&(l.visible=s!==null),u!==null&&(u.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Bn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},E0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ci={h:0,s:0,l:0},Ba={h:0,s:0,l:0};function sd(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ce=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let a=e;a&&a.isColor?this.copy(a):typeof a=="number"?this.setHex(a):typeof a=="string"&&this.setStyle(a)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Pt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,$e.colorSpaceToWorking(this,t),this}setRGB(e,t,n,a=$e.workingColorSpace){return this.r=e,this.g=t,this.b=n,$e.colorSpaceToWorking(this,a),this}setHSL(e,t,n,a=$e.workingColorSpace){if(e=sf(e,1),t=Qe(t,0,1),n=Qe(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,r=2*n-s;this.r=sd(r,s,e+1/3),this.g=sd(r,s,e),this.b=sd(r,s,e-1/3)}return $e.colorSpaceToWorking(this,a),this}setStyle(e,t=Pt){function n(s){s!==void 0&&parseFloat(s)<1&&Re("Color: Alpha component of "+e+" will be ignored.")}let a;if(a=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,r=a[1],o=a[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Re("Color: Unknown color model "+e)}}else if(a=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=a[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(s,16),t);Re("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Pt){let n=E0[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Re("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=$i(e.r),this.g=$i(e.g),this.b=$i(e.b),this}copyLinearToSRGB(e){return this.r=Is(e.r),this.g=Is(e.g),this.b=Is(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Pt){return $e.workingToColorSpace(on.copy(this),e),Math.round(Qe(on.r*255,0,255))*65536+Math.round(Qe(on.g*255,0,255))*256+Math.round(Qe(on.b*255,0,255))}getHexString(e=Pt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=$e.workingColorSpace){$e.workingToColorSpace(on.copy(this),t);let n=on.r,a=on.g,s=on.b,r=Math.max(n,a,s),o=Math.min(n,a,s),l,u,c=(o+r)/2;if(o===r)l=0,u=0;else{let h=r-o;switch(u=c<=.5?h/(r+o):h/(2-r-o),r){case n:l=(a-s)/h+(a<s?6:0);break;case a:l=(s-n)/h+2;break;case s:l=(n-a)/h+4;break}l/=6}return e.h=l,e.s=u,e.l=c,e}getRGB(e,t=$e.workingColorSpace){return $e.workingToColorSpace(on.copy(this),t),e.r=on.r,e.g=on.g,e.b=on.b,e}getStyle(e=Pt){$e.workingToColorSpace(on.copy(this),e);let t=on.r,n=on.g,a=on.b;return e!==Pt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${a.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(a*255)})`}offsetHSL(e,t,n){return this.getHSL(ci),this.setHSL(ci.h+e,ci.s+t,ci.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ci),e.getHSL(Ba),ci.s===0&&(ci.h=Ba.h),Ba.s===0&&(Ba.h=ci.h);let n=Hr(ci.h,Ba.h,t),a=Hr(ci.s,Ba.s,t),s=Hr(ci.l,Ba.l,t);return this.setHSL(n,a,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,a=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*a,this.g=s[1]*t+s[4]*n+s[7]*a,this.b=s[2]*t+s[5]*n+s[8]*a,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},on=new Ce;Ce.NAMES=E0;var Xa=class extends Rt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Qt,this.environmentIntensity=1,this.environmentRotation=new Qt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},hi=new D,Vi=new D,rd=new D,Wi=new D,Ms=new D,Ss=new D,hg=new D,od=new D,ld=new D,ud=new D,cd=new et,hd=new et,dd=new et,qr=class i{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,a){a.subVectors(n,t),hi.subVectors(e,t),a.cross(hi);let s=a.lengthSq();return s>0?a.multiplyScalar(1/Math.sqrt(s)):a.set(0,0,0)}static getBarycoord(e,t,n,a,s){hi.subVectors(a,t),Vi.subVectors(n,t),rd.subVectors(e,t);let r=hi.dot(hi),o=hi.dot(Vi),l=hi.dot(rd),u=Vi.dot(Vi),c=Vi.dot(rd),h=r*u-o*o;if(h===0)return s.set(0,0,0),null;let d=1/h,f=(u*l-o*c)*d,p=(r*c-o*l)*d;return s.set(1-f-p,p,f)}static containsPoint(e,t,n,a){return this.getBarycoord(e,t,n,a,Wi)===null?!1:Wi.x>=0&&Wi.y>=0&&Wi.x+Wi.y<=1}static getInterpolation(e,t,n,a,s,r,o,l){return this.getBarycoord(e,t,n,a,Wi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Wi.x),l.addScaledVector(r,Wi.y),l.addScaledVector(o,Wi.z),l)}static getInterpolatedAttribute(e,t,n,a,s,r){return cd.setScalar(0),hd.setScalar(0),dd.setScalar(0),cd.fromBufferAttribute(e,t),hd.fromBufferAttribute(e,n),dd.fromBufferAttribute(e,a),r.setScalar(0),r.addScaledVector(cd,s.x),r.addScaledVector(hd,s.y),r.addScaledVector(dd,s.z),r}static isFrontFacing(e,t,n,a){return hi.subVectors(n,t),Vi.subVectors(e,t),hi.cross(Vi).dot(a)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,a){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[a]),this}setFromAttributeAndIndices(e,t,n,a){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,a),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return hi.subVectors(this.c,this.b),Vi.subVectors(this.a,this.b),hi.cross(Vi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,a,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,a,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,a=this.b,s=this.c,r,o;Ms.subVectors(a,n),Ss.subVectors(s,n),od.subVectors(e,n);let l=Ms.dot(od),u=Ss.dot(od);if(l<=0&&u<=0)return t.copy(n);ld.subVectors(e,a);let c=Ms.dot(ld),h=Ss.dot(ld);if(c>=0&&h<=c)return t.copy(a);let d=l*h-c*u;if(d<=0&&l>=0&&c<=0&&l-c>0)return r=l/(l-c),t.copy(n).addScaledVector(Ms,r);ud.subVectors(e,s);let f=Ms.dot(ud),p=Ss.dot(ud);if(p>=0&&f<=p)return t.copy(s);let x=f*u-l*p;if(x<=0&&u>=0&&p<=0)return o=u/(u-p),t.copy(n).addScaledVector(Ss,o);let g=c*p-f*h;if(g<=0&&h-c>=0&&f-p>=0)return hg.subVectors(s,a),o=(h-c)/(h-c+(f-p)),t.copy(a).addScaledVector(hg,o);let m=1/(g+x+d);return r=x*m,o=d*m,t.copy(n).addScaledVector(Ms,r).addScaledVector(Ss,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},On=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(di.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(di.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=di.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let r=0,o=s.count;r<o;r++)e.isMesh===!0?e.getVertexPosition(r,di):di.fromBufferAttribute(s,r),di.applyMatrix4(e.matrixWorld),this.expandByPoint(di);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),wl.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),wl.copy(n.boundingBox)),wl.applyMatrix4(e.matrixWorld),this.union(wl)}let a=e.children;for(let s=0,r=a.length;s<r;s++)this.expandByObject(a[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,di),di.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Ir),Al.subVectors(this.max,Ir),Ts.subVectors(e.a,Ir),ws.subVectors(e.b,Ir),As.subVectors(e.c,Ir),!fd(Jv,Ts,ws,As,Al)))return!1;pa.subVectors(ws,Ts),ma.subVectors(As,ws),Oa.subVectors(Ts,As);let t=[0,-pa.z,pa.y,0,-ma.z,ma.y,0,-Oa.z,Oa.y,pa.z,0,-pa.x,ma.z,0,-ma.x,Oa.z,0,-Oa.x,-pa.y,pa.x,0,-ma.y,ma.x,0,-Oa.y,Oa.x,0];return fd(t,Ts,ws,As,Al)?(kl.crossVectors(pa,ma),t=[kl.x,kl.y,kl.z],fd(t,Ts,ws,As,Al)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,di).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(di).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ki[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ki[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ki[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ki[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ki[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ki[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ki[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ki[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ki),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ki=[new D,new D,new D,new D,new D,new D,new D,new D],di=new D,wl=new On,Ts=new D,ws=new D,As=new D,pa=new D,ma=new D,Oa=new D,Ir=new D,Al=new D,kl=new D,Fa=new D,Jv=[1,0,0,0,1,0,0,0,1];function fd(i,e,t,n,a){for(let s=0,r=i.length-3;s<=r;s+=3){Fa.fromArray(i,s);let o=a.x*Math.abs(Fa.x)+a.y*Math.abs(Fa.y)+a.z*Math.abs(Fa.z),l=e.dot(Fa),u=t.dot(Fa),c=n.dot(Fa);if(Math.max(-Math.max(l,u,c),Math.min(l,u,c))>o)return!1}return!0}var Ut=new D,El=new Ge,Zv=0,wt=class extends pi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Zv++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=nf,this.updateRanges=[],this.gpuType=ln,this.version=0,this._normalizationScale=e!==void 0?fc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let a=0,s=this.itemSize;a<s;a++)this.array[e+a]=t.array[n+a];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)El.fromBufferAttribute(this,t),El.applyMatrix3(e),this.setXY(t,El.x,El.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix3(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix4(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyNormalMatrix(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.transformDirection(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=a,this}setXYZW(e,t,n,a,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),a=this._normalize(a),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=a,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):rf(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):of(e,this.array)}};var Fs=class extends wt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var zs=class extends wt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Mt=class extends wt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Qv=new On,Lr=new D,pd=new D,wn=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Qv.setFromPoints(e).getCenter(n);let a=0;for(let s=0,r=e.length;s<r;s++)a=Math.max(a,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(a),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Lr.subVectors(e,this.center);let t=Lr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),a=(n-this.radius)*.5;this.center.addScaledVector(Lr,a/n),this.radius+=a}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(pd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Lr.copy(e.center).add(pd)),this.expandByPoint(Lr.copy(e.center).sub(pd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ey=0,Xn=new Pe,md=new Rt,ks=new D,Un=new On,Nr=new On,yi=new D,Rl=new D,Cl=new D,Ot=class i extends pi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ey++}),this.uuid=Pi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Sv(e)?zs:Fs)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new He().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(e),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Xn.makeRotationFromQuaternion(e),this.applyMatrix4(Xn),this}rotateX(e){return Xn.makeRotationX(e),this.applyMatrix4(Xn),this}rotateY(e){return Xn.makeRotationY(e),this.applyMatrix4(Xn),this}rotateZ(e){return Xn.makeRotationZ(e),this.applyMatrix4(Xn),this}translate(e,t,n){return Xn.makeTranslation(e,t,n),this.applyMatrix4(Xn),this}scale(e,t,n){return Xn.makeScale(e,t,n),this.applyMatrix4(Xn),this}lookAt(e){return md.lookAt(e),md.updateMatrix(),this.applyMatrix4(md.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ks).negate(),this.translate(ks.x,ks.y,ks.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let a=0,s=e.length;a<s;a++){let r=e[a];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Mt(n,3))}else{let n=Math.min(e.length,t.count);for(let a=0;a<n;a++){let s=e[a];t.setXYZ(a,s.x,s.y,s.z||0)}e.length>t.count&&Re("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new On);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Fe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,a=t.length;n<a;n++){let s=t[n];Un.setFromBufferAttribute(s),this.morphTargetsRelative?(Rl.addVectors(this.boundingBox.min,Un.min),Cl.addVectors(this.boundingBox.max,Un.max),this.boundingBox.expandByPoint(Rl),this.boundingBox.expandByPoint(Cl)):(this.boundingBox.expandByPoint(Un.min),this.boundingBox.expandByPoint(Un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Fe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new wn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Fe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){let n=this.boundingSphere.center;if(Un.setFromBufferAttribute(e),t)for(let s=0,r=t.length;s<r;s++){let o=t[s];Nr.setFromBufferAttribute(o),this.morphTargetsRelative?(Rl.addVectors(Un.min,Nr.min),Cl.addVectors(Un.max,Nr.max),Un.expandByPoint(Rl),Un.expandByPoint(Cl)):(Un.expandByPoint(Nr.min),Un.expandByPoint(Nr.max))}Un.getCenter(n);let a=0;for(let s=0,r=e.count;s<r;s++)yi.fromBufferAttribute(e,s),a=Math.max(a,n.distanceToSquared(yi));if(t)for(let s=0,r=t.length;s<r;s++){let o=t[s],l=this.morphTargetsRelative;for(let u=0,c=o.count;u<c;u++)yi.fromBufferAttribute(o,u),l&&(ks.fromBufferAttribute(e,u),yi.add(ks)),a=Math.max(a,n.distanceToSquared(yi))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&Fe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Fe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,a=t.normal,s=t.uv,r=this.getAttribute("tangent");(r===void 0||r.count!==n.count)&&(r=new wt(new Float32Array(4*n.count),4),this.setAttribute("tangent",r));let o=[],l=[],u=new Uint8Array(n.count);for(let R=0;R<n.count;R++)o[R]=new D,l[R]=new D;let c=new D,h=new D,d=new D,f=new Ge,p=new Ge,x=new Ge,g=new D,m=new D;function T(R,E,I){u[R]=u[E]=u[I]=1,c.fromBufferAttribute(n,R),h.fromBufferAttribute(n,E),d.fromBufferAttribute(n,I),f.fromBufferAttribute(s,R),p.fromBufferAttribute(s,E),x.fromBufferAttribute(s,I),h.sub(c),d.sub(c),p.sub(f),x.sub(f);let U=1/(p.x*x.y-x.x*p.y);isFinite(U)&&(g.copy(h).multiplyScalar(x.y).addScaledVector(d,-p.y).multiplyScalar(U),m.copy(d).multiplyScalar(p.x).addScaledVector(h,-x.x).multiplyScalar(U),o[R].add(g),o[E].add(g),o[I].add(g),l[R].add(m),l[E].add(m),l[I].add(m))}let k=this.groups;k.length===0&&(k=[{start:0,count:e.count}]);for(let R=0,E=k.length;R<E;++R){let I=k[R],U=I.start,P=I.count;for(let B=U,j=Math.min(e.count,U+P);B<j;B+=3)T(e.getX(B+0),e.getX(B+1),e.getX(B+2))}let w=new D,v=new D,S=new D,b=new D;function _(R){S.fromBufferAttribute(a,R),b.copy(S);let E=o[R];w.copy(E),w.sub(S.multiplyScalar(S.dot(E))).normalize(),w.lengthSq()===0&&(Math.abs(b.x)<.9?w.set(1,0,0):w.set(0,1,0),w.crossVectors(b,w).normalize()),v.crossVectors(b,E);let U=v.dot(l[R])<0?-1:1;r.setXYZW(R,w.x,w.y,w.z,U)}for(let R=0,E=n.count;R<E;++R)u[R]&&_(R);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new wt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let a=new D,s=new D,r=new D,o=new D,l=new D,u=new D,c=new D,h=new D;if(e)for(let d=0,f=e.count;d<f;d+=3){let p=e.getX(d+0),x=e.getX(d+1),g=e.getX(d+2);a.fromBufferAttribute(t,p),s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,g),c.subVectors(r,s),h.subVectors(a,s),c.cross(h),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),u.fromBufferAttribute(n,g),o.add(c),l.add(c),u.add(c),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,u.x,u.y,u.z)}else for(let d=0,f=t.count;d<f;d+=3)a.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),r.fromBufferAttribute(t,d+2),c.subVectors(r,s),h.subVectors(a,s),c.cross(h),n.setXYZ(d+0,c.x,c.y,c.z),n.setXYZ(d+1,c.x,c.y,c.z),n.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)yi.fromBufferAttribute(e,t),yi.normalize(),e.setXYZ(t,yi.x,yi.y,yi.z)}toNonIndexed(){function e(o,l){let u=o.array,c=o.itemSize,h=o.normalized,d=new u.constructor(l.length*c),f=0,p=0;for(let x=0,g=l.length;x<g;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*c;for(let m=0;m<c;m++)d[p++]=u[f++]}return new wt(d,c,h)}if(this.index===null)return Re("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,a=this.attributes;for(let o in a){let l=a[o],u=e(l,n);t.setAttribute(o,u)}let s=this.morphAttributes;for(let o in s){let l=[],u=s[o];for(let c=0,h=u.length;c<h;c++){let d=u[c],f=e(d,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let o=0,l=r.length;o<l;o++){let u=r[o];t.addGroup(u.start,u.count,u.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let u in l)l[u]!==void 0&&(e[u]=l[u]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let u=n[l];e.data.attributes[l]=u.toJSON(e.data)}let a={},s=!1;for(let l in this.morphAttributes){let u=this.morphAttributes[l],c=[];for(let h=0,d=u.length;h<d;h++){let f=u[h];c.push(f.toJSON(e.data))}c.length>0&&(a[l]=c,s=!0)}s&&(e.data.morphAttributes=a,e.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let a=e.attributes;for(let u in a){let c=a[u];this.setAttribute(u,c.clone(t))}let s=e.morphAttributes;for(let u in s){let c=[],h=s[u];for(let d=0,f=h.length;d<f;d++)c.push(h[d].clone(t));this.morphAttributes[u]=c}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let u=0,c=r.length;u<c;u++){let h=r[u];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Gs=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=nf,this.updateRanges=[],this.version=0,this.uuid=Pi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let a=0,s=this.stride;a<s;a++)this.array[e+a]=t.array[n+a];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=dg(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),a=new this.constructor(n,this.stride);return a.setUsage(this.usage),a}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=dg(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function dg(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Pi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var fn=new D,Hs=class i{constructor(e,t,n,a=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=a,this._normalizationScale=e!==void 0?fc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.applyMatrix4(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.applyNormalMatrix(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.transformDirection(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,a){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),a=this._normalize(a)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=a,this}setXYZW(e,t,n,a,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),a=this._normalize(a),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=a,this.data.array[e+3]=s,this}clone(e){if(e===void 0){Wr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let a=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[a+s])}return new wt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Wr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let a=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[a+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):rf(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):of(e,this.data.array)}},gd=new D,ty=new D,ny=new He,fi=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,a){return this.normal.set(e,t,n),this.constant=a,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let a=gd.subVectors(n,t).cross(ty.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(a,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let a=e.delta(gd),s=this.normal.dot(a);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return n===!0&&(r<0||r>1)?null:t.copy(e.start).addScaledVector(a,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||ny.getNormalMatrix(e),a=this.coplanarPoint(gd).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-a.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},iy=0,bn=class extends pi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:iy++}),this.uuid=Pi(),this.name="",this.type="Material",this.blending=aa,this.side=ki,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ud,this.blendDst=Bd,this.blendEquation=ts,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ce(0,0,0),this.blendAlpha=0,this.depthFunc=Ls,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=x0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=eu,this.stencilZFail=eu,this.stencilZPass=eu,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Re(`Material: parameter '${t}' has value of undefined.`);continue}let a=this[t];if(a===void 0){Re(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}a&&a.isColor?a.set(n):a&&a.isVector2&&n&&n.isVector2||a&&a.isEuler&&n&&n.isEuler||a&&a.isVector3&&n&&n.isVector3?a.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function a(s){let r=[];for(let o in s){let l=s[o];delete l.metadata,r.push(l)}return r}if(t){let s=a(e.textures),r=a(e.images);s.length>0&&(n.textures=s),r.length>0&&(n.images=r)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ce().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new fi().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ge().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ge().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let a=t.length;n=new Array(a);for(let s=0;s!==a;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Xi=new D,bd=new D,Pl=new D,Il=new D,qa=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Xi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Xi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Xi.copy(this.origin).addScaledVector(this.direction,t),Xi.distanceToSquared(e))}distanceSqToSegment(e,t,n,a){bd.copy(e).add(t).multiplyScalar(.5),Pl.copy(t).sub(e).normalize(),Il.copy(this.origin).sub(bd);let s=e.distanceTo(t)*.5,r=-this.direction.dot(Pl),o=Il.dot(this.direction),l=-Il.dot(Pl),u=Il.lengthSq(),c=Math.abs(1-r*r),h,d,f,p;if(c>0)if(h=r*l-o,d=r*o-l,p=s*c,h>=0)if(d>=-p)if(d<=p){let x=1/c;h*=x,d*=x,f=h*(h+r*d+2*o)+d*(r*h+d+2*l)+u}else d=s,h=Math.max(0,-(r*d+o)),f=-h*h+d*(d+2*l)+u;else d=-s,h=Math.max(0,-(r*d+o)),f=-h*h+d*(d+2*l)+u;else d<=-p?(h=Math.max(0,-(-r*s+o)),d=h>0?-s:Math.min(Math.max(-s,-l),s),f=-h*h+d*(d+2*l)+u):d<=p?(h=0,d=Math.min(Math.max(-s,-l),s),f=d*(d+2*l)+u):(h=Math.max(0,-(r*s+o)),d=h>0?s:Math.min(Math.max(-s,-l),s),f=-h*h+d*(d+2*l)+u);else d=r>0?-s:s,h=Math.max(0,-(r*d+o)),f=-h*h+d*(d+2*l)+u;return n&&n.copy(this.origin).addScaledVector(this.direction,h),a&&a.copy(bd).addScaledVector(Pl,d),f}intersectSphere(e,t){if(e.radius<0)return null;Xi.subVectors(e.center,this.origin);let n=Xi.dot(this.direction),a=Xi.dot(Xi)-n*n,s=e.radius*e.radius;if(a>s)return null;let r=Math.sqrt(s-a),o=n-r,l=n+r;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,a,s,r,o,l,u=1/this.direction.x,c=1/this.direction.y,h=1/this.direction.z,d=this.origin;return u>=0?(n=(e.min.x-d.x)*u,a=(e.max.x-d.x)*u):(n=(e.max.x-d.x)*u,a=(e.min.x-d.x)*u),c>=0?(s=(e.min.y-d.y)*c,r=(e.max.y-d.y)*c):(s=(e.max.y-d.y)*c,r=(e.min.y-d.y)*c),n>r||s>a||((s>n||isNaN(n))&&(n=s),(r<a||isNaN(a))&&(a=r),h>=0?(o=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(o=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),n>l||o>a)||((o>n||n!==n)&&(n=o),(l<a||a!==a)&&(a=l),a<0)?null:this.at(n>=0?n:a,t)}intersectsBox(e){return this.intersectBox(e,Xi)!==null}intersectTriangle(e,t,n,a,s){let r=this.origin,o=this.direction,l=o.x,u=o.y,c=o.z,h=e.x-r.x,d=e.y-r.y,f=e.z-r.z,p=t.x-r.x,x=t.y-r.y,g=t.z-r.z,m=n.x-r.x,T=n.y-r.y,k=n.z-r.z,w=Math.abs(l),v=Math.abs(u),S=Math.abs(c),b,_,R,E,I,U,P,B,j,q,G,J;if(w>=v&&w>=S?(R=l,U=h,j=p,J=m,l>=0?(b=u,_=c,E=d,I=f,P=x,B=g,q=T,G=k):(b=c,_=u,E=f,I=d,P=g,B=x,q=k,G=T)):v>=S?(R=u,U=d,j=x,J=T,u>=0?(b=c,_=l,E=f,I=h,P=g,B=p,q=k,G=m):(b=l,_=c,E=h,I=f,P=p,B=g,q=m,G=k)):(R=c,U=f,j=g,J=k,c>=0?(b=l,_=u,E=h,I=d,P=p,B=x,q=m,G=T):(b=u,_=l,E=d,I=h,P=x,B=p,q=T,G=m)),R===0)return null;let V=b/R,Z=_/R,be=1/R,ne=E-V*U,Ne=I-Z*U,W=P-V*j,he=B-Z*j,ve=q-V*J,Le=G-Z*J,fe=ve*he-Le*W,We=ne*Le-Ne*ve,Nt=W*Ne-he*ne;if(a){if(fe<0||We<0||Nt<0)return null}else if((fe<0||We<0||Nt<0)&&(fe>0||We>0||Nt>0))return null;let Ue=fe+We+Nt;if(Ue===0)return null;let ut=be*(fe*U+We*j+Nt*J);return(Ue>0?ut<0:ut>0)?null:this.at(ut/Ue,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ht=class extends bn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qt,this.combine=ku,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},fg=new Pe,za=new qa,Ll=new wn,pg=new D,Nl=new D,Dl=new D,Ul=new D,mg=new D,gg=new D,bg=new D,Bl=new Ge,Ol=new Ge,Fl=new Ge,xd=new et,zl=new et,xg=new D,Gl=new D,ot=class extends Rt{constructor(e=new Ot,t=new Ht){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let a=t[n[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=a.length;s<r;s++){let o=a[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let a=this.geometry,s=a.attributes[e],r=a.morphAttributes[e],o=a.morphTargetsRelative;n.fromBufferAttribute(s,t);let l=this.morphTargetInfluences;if(r&&l){zl.setScalar(0);for(let u=0,c=r.length;u<c;u++){let h=l[u];h!==0&&(xd.fromBufferAttribute(r[u],t),o?zl.addScaledVector(xd,h):zl.addScaledVector(xd.sub(n),h))}n.add(zl)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,a=this.material,s=this.matrixWorld;a!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ll.copy(n.boundingSphere),Ll.applyMatrix4(s),za.copy(e.ray).recast(e.near),!(Ll.containsPoint(za.origin)===!1&&(za.intersectSphere(Ll,pg)===null||za.origin.distanceToSquared(pg)>(e.far-e.near)**2))&&(fg.copy(s).invert(),za.copy(e.ray).applyMatrix4(fg),!(n.boundingBox!==null&&za.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,za)))}_computeIntersections(e,t,n){let a,s=this.geometry,r=this.material,o=s.index,l=s.attributes.position,u=s.attributes.uv,c=s.attributes.uv1,h=s.attributes.normal,d=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(r))for(let p=0,x=d.length;p<x;p++){let g=d[p],m=r[g.materialIndex],T=Math.max(g.start,f.start),k=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let w=T,v=k;w<v;w+=3){let S=o.getX(w),b=o.getX(w+1),_=o.getX(w+2);a=Hl(this,m,e,n,u,c,h,S,b,_),a&&(a.faceIndex=Math.floor(w/3),a.face.materialIndex=g.materialIndex,t.push(a))}}else{let p=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){let T=o.getX(g),k=o.getX(g+1),w=o.getX(g+2);a=Hl(this,r,e,n,u,c,h,T,k,w),a&&(a.faceIndex=Math.floor(g/3),t.push(a))}}else if(l!==void 0)if(Array.isArray(r))for(let p=0,x=d.length;p<x;p++){let g=d[p],m=r[g.materialIndex],T=Math.max(g.start,f.start),k=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let w=T,v=k;w<v;w+=3){let S=w,b=w+1,_=w+2;a=Hl(this,m,e,n,u,c,h,S,b,_),a&&(a.faceIndex=Math.floor(w/3),a.face.materialIndex=g.materialIndex,t.push(a))}}else{let p=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){let T=g,k=g+1,w=g+2;a=Hl(this,r,e,n,u,c,h,T,k,w),a&&(a.faceIndex=Math.floor(g/3),t.push(a))}}}};function ay(i,e,t,n,a,s,r,o){let l;if(e.side===vn?l=n.intersectTriangle(r,s,a,!0,o):l=n.intersectTriangle(a,s,r,e.side===ki,o),l===null)return null;Gl.copy(o),Gl.applyMatrix4(i.matrixWorld);let u=t.ray.origin.distanceTo(Gl);return u<t.near||u>t.far?null:{distance:u,point:Gl.clone(),object:i}}function Hl(i,e,t,n,a,s,r,o,l,u){i.getVertexAttribute("position",o,Nl),i.getVertexAttribute("position",l,Dl),i.getVertexAttribute("position",u,Ul);let c=ay(i,e,t,n,Nl,Dl,Ul,xg);if(c){let h=new D;qr.getBarycoord(xg,Nl,Dl,Ul,h),a&&(i.getVertexAttribute("uv",o,Bl),i.getVertexAttribute("uv",l,Ol),i.getVertexAttribute("uv",u,Fl),c.uv=new Ge().addScaledVector(Bl,h.x).addScaledVector(Ol,h.y).addScaledVector(Fl,h.z)),s&&(i.getVertexAttribute("uv1",o,Bl),i.getVertexAttribute("uv1",l,Ol),i.getVertexAttribute("uv1",u,Fl),c.uv1=new Ge().addScaledVector(Bl,h.x).addScaledVector(Ol,h.y).addScaledVector(Fl,h.z)),r&&(i.getVertexAttribute("normal",o,mg),i.getVertexAttribute("normal",l,gg),i.getVertexAttribute("normal",u,bg),c.normal=new D().addScaledVector(mg,h.x).addScaledVector(gg,h.y).addScaledVector(bg,h.z),c.normal.dot(n.direction)>0&&c.normal.multiplyScalar(-1));let d={a:o,b:l,c:u,normal:new D,materialIndex:0};qr.getNormal(Nl,Dl,Ul,d.normal),c.face=d,c.barycoord=h}return c}var Dr=new et,_g=new et,vg=new et,yg=new et,Ur=new et,jl=new D,_d=new wn,Mg=new Pe,vd=new qa,$r=class extends ot{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Td,this.bindMatrix=new Pe,this.bindMatrixInverse=new Pe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new On),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,jl),this.boundingBox.expandByPoint(jl)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new wn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,jl),this.boundingSphere.expandByPoint(jl)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,a=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_d.copy(this.boundingSphere),_d.applyMatrix4(a),e.ray.intersectsSphere(_d)!==!1&&(Mg.copy(a).invert(),vd.copy(e.ray).applyMatrix4(Mg),!(this.boundingBox!==null&&vd.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,vd)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(Ur.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,Ur),n.x=Ur.x,n.y=Ur.y,n.z=Ur.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new et,t=this.geometry.attributes.skinWeight;for(let n=0,a=t.count;n<a;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Td?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===h0?this.bindMatrixInverse.copy(this.bindMatrix).invert():Re("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,a=this.geometry;_g.fromBufferAttribute(a.attributes.skinIndex,e),vg.fromBufferAttribute(a.attributes.skinWeight,e),t.isVector4?(Dr.copy(t),t.set(0,0,0,0)):(Dr.set(t.x,t.y,t.z,1),t.set(0,0,0)),Dr.applyMatrix4(this.bindMatrix);for(let s=0;s<4;s++){let r=vg.getComponent(s);if(r!==0){let o=_g.getComponent(s);yg.copy(Dr).applyMatrix4(n.boneInverses[o]).applyMatrix4(n.bones[o].matrixWorld),t.addScaledVector(yg,r)}}return t.isVector4&&(t.w=Dr.w),t.applyMatrix4(this.bindMatrixInverse)}},js=class extends Rt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Vs=class extends Lt{constructor(e=null,t=1,n=1,a,s,r,o,l,u=pt,c=pt,h,d){super(null,r,o,l,u,c,a,s,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Sg=new Pe,sy=new Pe,Yr=class i{constructor(e=[],t=[]){this.uuid=Pi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Re("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,a=this.bones.length;n<a;n++)this.boneInverses.push(new Pe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Pe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,a=this.boneTexture;for(let s=0,r=e.length;s<r;s++){let o=e[s]?e[s].matrixWorld:sy;Sg.multiplyMatrices(o,t[s]),Sg.toArray(n,s*16)}a!==null&&(a.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Vs(t,e,e,Zn,ln);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let a=this.bones[t];if(a.name===e)return a}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,a=e.bones.length;n<a;n++){let s=e.bones[n],r=t[s];r===void 0&&(Re("Skeleton: No bone found with UUID:",s),r=new js),this.bones.push(r),this.boneInverses.push(new Pe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let a=0,s=t.length;a<s;a++){let r=t[a];e.bones.push(r.uuid);let o=n[a];e.boneInverses.push(o.toArray())}return e}},xn=class extends wt{constructor(e,t,n,a=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=a}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Es=new Pe,Tg=new Pe,Vl=[],wg=new On,ry=new Pe,Br=new ot,Or=new wn,en=class extends ot{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new xn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let a=0;a<n;a++)this.setMatrixAt(a,ry)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new On),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Es),wg.copy(e.boundingBox).applyMatrix4(Es),this.boundingBox.union(wg)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new wn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Es),Or.copy(e.boundingSphere).applyMatrix4(Es),this.boundingSphere.union(Or)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,a=this.morphTexture.source.data.data,s=n.length+1,r=e*s+1;for(let o=0;o<n.length;o++)n[o]=a[r+o]}raycast(e,t){let n=this.matrixWorld,a=this.count;if(Br.geometry=this.geometry,Br.material=this.material,Br.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Or.copy(this.boundingSphere),Or.applyMatrix4(n),e.ray.intersectsSphere(Or)!==!1))for(let s=0;s<a;s++){this.getMatrixAt(s,Es),Tg.multiplyMatrices(n,Es),Br.matrixWorld=Tg,Br.raycast(e,Vl);for(let r=0,o=Vl.length;r<o;r++){let l=Vl[r];l.instanceId=s,l.object=this,t.push(l)}Vl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new xn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,a=n.length+1;this.morphTexture===null&&(this.morphTexture=new Vs(new Float32Array(a*this.count),a,this.count,Iu,ln));let s=this.morphTexture.source.data.data,r=0;for(let u=0;u<n.length;u++)r+=n[u];let o=this.geometry.morphTargetsRelative?1:1-r,l=a*e;return s[l]=o,s.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ga=new wn,oy=new Ge(.5,.5),Wl=new D,_a=class{constructor(e=new fi,t=new fi,n=new fi,a=new fi,s=new fi,r=new fi){this.planes=[e,t,n,a,s,r]}set(e,t,n,a,s,r){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(a),o[4].copy(s),o[5].copy(r),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=$n,n=!1){let a=this.planes,s=e.elements,r=s[0],o=s[1],l=s[2],u=s[3],c=s[4],h=s[5],d=s[6],f=s[7],p=s[8],x=s[9],g=s[10],m=s[11],T=s[12],k=s[13],w=s[14],v=s[15];if(a[0].setComponents(u-r,f-c,m-p,v-T).normalize(),a[1].setComponents(u+r,f+c,m+p,v+T).normalize(),a[2].setComponents(u+o,f+h,m+x,v+k).normalize(),a[3].setComponents(u-o,f-h,m-x,v-k).normalize(),n)a[4].setComponents(l,d,g,w).normalize(),a[5].setComponents(u-l,f-d,m-g,v-w).normalize();else if(a[4].setComponents(u-l,f-d,m-g,v-w).normalize(),t===$n)a[5].setComponents(u+l,f+d,m+g,v+w).normalize();else if(t===Ns)a[5].setComponents(l,d,g,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ga.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ga.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ga)}intersectsSprite(e){Ga.center.set(0,0,0);let t=oy.distanceTo(e.center);return Ga.radius=.7071067811865476+t,Ga.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ga)}intersectsSphere(e){let t=this.planes,n=e.center,a=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<a)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let a=t[n];if(Wl.x=a.normal.x>0?e.max.x:e.min.x,Wl.y=a.normal.y>0?e.max.y:e.min.y,Wl.z=a.normal.z>0?e.max.z:e.min.z,a.distanceToPoint(Wl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ag=new Pe,hu=class i{constructor(){this.coordinateSystem=$n,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let a=0;a<t.length;a++){let s=t[a];Ag.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[a]===void 0&&(n[a]=new _a),n[a].setFromProjectionMatrix(Ag,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let a=0;a<e._count;a++)t[a]===void 0&&(t[a]=new _a),t[a].copy(n[a]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Ws=class extends bn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ce(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},du=new D,fu=new D,kg=new Pe,Fr=new qa,Kl=new wn,yd=new D,Eg=new D,$a=class extends Rt{constructor(e=new Ot,t=new Ws){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let a=1,s=t.count;a<s;a++)du.fromBufferAttribute(t,a-1),fu.fromBufferAttribute(t,a),n[a]=n[a-1],n[a]+=du.distanceTo(fu);e.setAttribute("lineDistance",new Mt(n,1))}else Re("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,a=this.matrixWorld,s=e.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Kl.copy(n.boundingSphere),Kl.applyMatrix4(a),Kl.radius+=s,e.ray.intersectsSphere(Kl)===!1)return;kg.copy(a).invert(),Fr.copy(e.ray).applyMatrix4(kg);let o=s/a.getMaxScaleOnAxis(),l=o*o,u=this.isLineSegments?2:1,c=n.index,d=n.attributes.position;if(c!==null){let f=Math.max(0,r.start),p=Math.min(c.count,r.start+r.count);for(let x=f,g=p-1;x<g;x+=u){let m=c.getX(x),T=c.getX(x+1),k=Xl(this,e,Fr,l,m,T,x);k&&t.push(k)}if(this.isLineLoop){let x=c.getX(p-1),g=c.getX(f),m=Xl(this,e,Fr,l,x,g,p-1);m&&t.push(m)}}else{let f=Math.max(0,r.start),p=Math.min(d.count,r.start+r.count);for(let x=f,g=p-1;x<g;x+=u){let m=Xl(this,e,Fr,l,x,x+1,x);m&&t.push(m)}if(this.isLineLoop){let x=Xl(this,e,Fr,l,p-1,f,p-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let a=t[n[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=a.length;s<r;s++){let o=a[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function Xl(i,e,t,n,a,s,r){let o=i.geometry.attributes.position;if(du.fromBufferAttribute(o,a),fu.fromBufferAttribute(o,s),t.distanceSqToSegment(du,fu,yd,Eg)>n)return;yd.applyMatrix4(i.matrixWorld);let u=e.ray.origin.distanceTo(yd);if(!(u<e.near||u>e.far))return{distance:u,point:Eg.clone().applyMatrix4(i.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:i}}var Rg=new D,Cg=new D,Jr=class extends $a{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let a=0,s=t.count;a<s;a+=2)Rg.fromBufferAttribute(t,a),Cg.fromBufferAttribute(t,a+1),n[a]=a===0?0:n[a-1],n[a+1]=n[a]+Rg.distanceTo(Cg);e.setAttribute("lineDistance",new Mt(n,1))}else Re("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Zr=class extends $a{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Ks=class extends bn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ce(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Pg=new Pe,Ad=new qa,ql=new wn,$l=new D,Qr=class extends Rt{constructor(e=new Ot,t=new Ks){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,a=this.matrixWorld,s=e.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ql.copy(n.boundingSphere),ql.applyMatrix4(a),ql.radius+=s,e.ray.intersectsSphere(ql)===!1)return;Pg.copy(a).invert(),Ad.copy(e.ray).applyMatrix4(Pg);let o=s/a.getMaxScaleOnAxis(),l=o*o,u=n.index,h=n.attributes.position;if(u!==null){let d=Math.max(0,r.start),f=Math.min(u.count,r.start+r.count);for(let p=d,x=f;p<x;p++){let g=u.getX(p);$l.fromBufferAttribute(h,g),Ig($l,g,l,a,e,t,this)}}else{let d=Math.max(0,r.start),f=Math.min(h.count,r.start+r.count);for(let p=d,x=f;p<x;p++)$l.fromBufferAttribute(h,p),Ig($l,p,l,a,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let a=t[n[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=a.length;s<r;s++){let o=a[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function Ig(i,e,t,n,a,s,r){let o=Ad.distanceSqToPoint(i);if(o<t){let l=new D;Ad.closestPointToPoint(i,l),l.applyMatrix4(n);let u=a.ray.origin.distanceTo(l);if(u<a.near||u>a.far)return;s.push({distance:u,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:r})}}var eo=class extends Lt{constructor(e=[],t=sa,n,a,s,r,o,l,u,c){super(e,t,n,a,s,r,o,l,u,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},to=class extends Lt{constructor(e,t,n,a,s,r,o,l,u){super(e,t,n,a,s,r,o,l,u),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Yi=class extends Lt{constructor(e,t,n=mi,a,s,r,o=pt,l=pt,u,c=Ti,h=1){if(c!==Ti&&c!==Ci)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,a,s,r,o,l,c,n,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Bs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},no=class extends Yi{constructor(e,t=mi,n=sa,a,s,r=pt,o=pt,l,u=Ti){let c={width:e,height:e,depth:1},h=[c,c,c,c,c,c];super(e,e,t,n,a,s,r,o,l,u),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},io=class extends Lt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},va=class i extends Ot{constructor(e=1,t=1,n=1,a=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:a,heightSegments:s,depthSegments:r};let o=this;a=Math.floor(a),s=Math.floor(s),r=Math.floor(r);let l=[],u=[],c=[],h=[],d=0,f=0;p("z","y","x",-1,-1,n,t,e,r,s,0),p("z","y","x",1,-1,n,t,-e,r,s,1),p("x","z","y",1,1,e,n,t,a,r,2),p("x","z","y",1,-1,e,n,-t,a,r,3),p("x","y","z",1,-1,e,t,n,a,s,4),p("x","y","z",-1,-1,e,t,-n,a,s,5),this.setIndex(l),this.setAttribute("position",new Mt(u,3)),this.setAttribute("normal",new Mt(c,3)),this.setAttribute("uv",new Mt(h,2));function p(x,g,m,T,k,w,v,S,b,_,R){let E=w/b,I=v/_,U=w/2,P=v/2,B=S/2,j=b+1,q=_+1,G=0,J=0,V=new D;for(let Z=0;Z<q;Z++){let be=Z*I-P;for(let ne=0;ne<j;ne++){let Ne=ne*E-U;V[x]=Ne*T,V[g]=be*k,V[m]=B,u.push(V.x,V.y,V.z),V[x]=0,V[g]=0,V[m]=S>0?1:-1,c.push(V.x,V.y,V.z),h.push(ne/b),h.push(1-Z/_),G+=1}}for(let Z=0;Z<_;Z++)for(let be=0;be<b;be++){let ne=d+be+j*Z,Ne=d+be+j*(Z+1),W=d+(be+1)+j*(Z+1),he=d+(be+1)+j*Z;l.push(ne,Ne,he),l.push(Ne,W,he),J+=6}o.addGroup(f,J,R),f+=J,d+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var ao=class i extends Ot{constructor(e=1,t=32,n=0,a=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:a},t=Math.max(3,t);let s=[],r=[],o=[],l=[],u=new D,c=new Ge;r.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let h=0,d=3;h<=t;h++,d+=3){let f=n+h/t*a;u.x=e*Math.cos(f),u.y=e*Math.sin(f),r.push(u.x,u.y,u.z),o.push(0,0,1),c.x=(r[d]/e+1)/2,c.y=(r[d+1]/e+1)/2,l.push(c.x,c.y)}for(let h=1;h<=t;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new Mt(r,3)),this.setAttribute("normal",new Mt(o,3)),this.setAttribute("uv",new Mt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},so=class i extends Ot{constructor(e=1,t=1,n=1,a=32,s=1,r=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:a,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:l};let u=this;a=Math.floor(a),s=Math.floor(s);let c=[],h=[],d=[],f=[],p=0,x=[],g=n/2,m=0;T(),r===!1&&(e>0&&k(!0),t>0&&k(!1)),this.setIndex(c),this.setAttribute("position",new Mt(h,3)),this.setAttribute("normal",new Mt(d,3)),this.setAttribute("uv",new Mt(f,2));function T(){let w=new D,v=new D,S=0,b=(t-e)/n;for(let _=0;_<=s;_++){let R=[],E=_/s,I=E*(t-e)+e;for(let U=0;U<=a;U++){let P=U/a,B=P*l+o,j=Math.sin(B),q=Math.cos(B);v.x=I*j,v.y=-E*n+g,v.z=I*q,h.push(v.x,v.y,v.z),w.set(j,b,q).normalize(),d.push(w.x,w.y,w.z),f.push(P,1-E),R.push(p++)}x.push(R)}for(let _=0;_<a;_++)for(let R=0;R<s;R++){let E=x[R][_],I=x[R+1][_],U=x[R+1][_+1],P=x[R][_+1];(e>0||R!==0)&&(c.push(E,I,P),S+=3),(t>0||R!==s-1)&&(c.push(I,U,P),S+=3)}u.addGroup(m,S,0),m+=S}function k(w){let v=p,S=new Ge,b=new D,_=0,R=w===!0?e:t,E=w===!0?1:-1;for(let U=1;U<=a;U++)h.push(0,g*E,0),d.push(0,E,0),f.push(.5,.5),p++;let I=p;for(let U=0;U<=a;U++){let B=U/a*l+o,j=Math.cos(B),q=Math.sin(B);b.x=R*q,b.y=g*E,b.z=R*j,h.push(b.x,b.y,b.z),d.push(0,E,0),S.x=j*.5+.5,S.y=q*.5*E+.5,f.push(S.x,S.y),p++}for(let U=0;U<a;U++){let P=v+U,B=I+U;w===!0?c.push(B,B+1,P):c.push(B+1,B,P),_+=3}u.addGroup(m,_,w===!0?1:2),m+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var $t=class i extends Ot{constructor(e=1,t=1,n=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:a};let s=e/2,r=t/2,o=Math.floor(n),l=Math.floor(a),u=o+1,c=l+1,h=e/o,d=t/l,f=[],p=[],x=[],g=[];for(let m=0;m<c;m++){let T=m*d-r;for(let k=0;k<u;k++){let w=k*h-s;p.push(w,-T,0),x.push(0,0,1),g.push(k/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let T=0;T<o;T++){let k=T+u*m,w=T+u*(m+1),v=T+1+u*(m+1),S=T+1+u*m;f.push(k,w,S),f.push(w,v,S)}this.setIndex(f),this.setAttribute("position",new Mt(p,3)),this.setAttribute("normal",new Mt(x,3)),this.setAttribute("uv",new Mt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},ro=class i extends Ot{constructor(e=.5,t=1,n=32,a=1,s=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:a,thetaStart:s,thetaLength:r},n=Math.max(3,n),a=Math.max(1,a);let o=[],l=[],u=[],c=[],h=e,d=(t-e)/a,f=new D,p=new Ge;for(let x=0;x<=a;x++){for(let g=0;g<=n;g++){let m=s+g/n*r;f.x=h*Math.cos(m),f.y=h*Math.sin(m),l.push(f.x,f.y,f.z),u.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,c.push(p.x,p.y)}h+=d}for(let x=0;x<a;x++){let g=x*(n+1);for(let m=0;m<n;m++){let T=m+g,k=T,w=T+n+1,v=T+n+2,S=T+1;o.push(k,w,S),o.push(w,v,S)}}this.setIndex(o),this.setAttribute("position",new Mt(l,3)),this.setAttribute("normal",new Mt(u,3)),this.setAttribute("uv",new Mt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};function is(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let a=i[t][n];if(Lg(a))a.isRenderTargetTexture?(Re("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=a.clone();else if(Array.isArray(a))if(Lg(a[0])){let s=[];for(let r=0,o=a.length;r<o;r++)s[r]=a[r].clone();e[t][n]=s}else e[t][n]=a.slice();else e[t][n]=a}}return e}function un(i){let e={};for(let t=0;t<i.length;t++){let n=is(i[t]);for(let a in n)e[a]=n[a]}return e}function Lg(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function ly(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function lf(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:$e.workingColorSpace}var R0={clone:is,merge:un},uy=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,cy=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,jt=class extends bn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=uy,this.fragmentShader=cy,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=is(e.uniforms),this.uniformsGroups=ly(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let a in this.uniforms){let r=this.uniforms[a].value;r&&r.isTexture?t.uniforms[a]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[a]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[a]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[a]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[a]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[a]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[a]={type:"m4",value:r.toArray()}:t.uniforms[a]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let a in this.extensions)this.extensions[a]===!0&&(n[a]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let a=e.uniforms[n];switch(this.uniforms[n]={},a.type){case"t":this.uniforms[n].value=t[a.value]||null;break;case"c":this.uniforms[n].value=new Ce().setHex(a.value);break;case"v2":this.uniforms[n].value=new Ge().fromArray(a.value);break;case"v3":this.uniforms[n].value=new D().fromArray(a.value);break;case"v4":this.uniforms[n].value=new et().fromArray(a.value);break;case"m3":this.uniforms[n].value=new He().fromArray(a.value);break;case"m4":this.uniforms[n].value=new Pe().fromArray(a.value);break;default:this.uniforms[n].value=a.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},pu=class extends jt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ya=class extends bn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ce(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Eo,this.normalScale=new Ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},_n=class extends Ya{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ge(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ce(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ce(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ce(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return Qe(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Yn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Yn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var oo=class extends bn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Eo,this.normalScale=new Ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qt,this.combine=ku,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},mu=class extends bn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=g0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},gu=class extends bn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ba(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function zr(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function hy(i){function e(a,s){return i[a]-i[s]}let t=i.length,n=new Array(t);for(let a=0;a!==t;++a)n[a]=a;return n.sort(e),n}function Ng(i,e,t){let n=i.length,a=new i.constructor(n);for(let s=0,r=0;r!==n;++s){let o=t[s]*e;for(let l=0;l!==e;++l)a[r++]=i[o+l]}return a}function dy(i,e,t,n){let a=1,s=i[0];for(;s!==void 0&&s[n]===void 0;)s=i[a++];if(s===void 0)return;let r=s[n];if(r!==void 0)if(Array.isArray(r))do r=s[n],r!==void 0&&(e.push(s.time),t.push(...r)),s=i[a++];while(s!==void 0);else if(r.toArray!==void 0)do r=s[n],r!==void 0&&(e.push(s.time),r.toArray(t,t.length)),s=i[a++];while(s!==void 0);else do r=s[n],r!==void 0&&(e.push(s.time),t.push(r)),s=i[a++];while(s!==void 0)}var wi=class{constructor(e,t,n,a){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=a!==void 0?a:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,a=t[n],s=t[n-1];e:{t:{let r;n:{i:if(!(e<a)){for(let o=n+2;;){if(a===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=a,a=t[++n],e<a)break t}r=t.length;break n}if(!(e>=s)){let o=t[1];e<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(a=s,s=t[--n-1],e>=s)break t}r=n,n=0;break n}break e}for(;n<r;){let o=n+r>>>1;e<t[o]?r=o:n=o+1}if(a=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(a===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,a)}return this.interpolate_(n,s,e,a)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,a=this.valueSize,s=e*a;for(let r=0;r!==a;++r)t[r]=n[s+r];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},bu=class extends wi{constructor(e,t,n,a){super(e,t,n,a),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ha,endingEnd:Ha}}intervalChanged_(e,t,n){let a=this.parameterPositions,s=e-2,r=e+1,o=a[s],l=a[r];if(o===void 0)switch(this.getSettings_().endingStart){case ja:s=e,o=2*t-n;break;case jr:s=a.length-2,o=t+a[s]-a[s+1];break;default:s=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ja:r=e,l=2*n-t;break;case jr:r=1,l=n+a[1]-a[0];break;default:r=e-1,l=t}let u=(n-t)*.5,c=this.valueSize;this._weightPrev=u/(t-o),this._weightNext=u/(l-n),this._offsetPrev=s*c,this._offsetNext=r*c}interpolate_(e,t,n,a){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,u=l-o,c=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(a-t),x=p*p,g=x*p,m=-d*g+2*d*x-d*p,T=(1+d)*g+(-1.5-2*d)*x+(-.5+d)*p+1,k=(-1-f)*g+(1.5+f)*x+.5*p,w=f*g-f*x;for(let v=0;v!==o;++v)s[v]=m*r[c+v]+T*r[u+v]+k*r[l+v]+w*r[h+v];return s}},lo=class extends wi{constructor(e,t,n,a){super(e,t,n,a)}interpolate_(e,t,n,a){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,u=l-o,c=(n-t)/(a-t),h=1-c;for(let d=0;d!==o;++d)s[d]=r[u+d]*h+r[l+d]*c;return s}},xu=class extends wi{constructor(e,t,n,a){super(e,t,n,a)}interpolate_(e){return this.copySampleValue_(e-1)}},_u=class extends wi{interpolate_(e,t,n,a){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,u=l-o,c=this.inTangents,h=this.outTangents;if(!c||!h){let p=(n-t)/(a-t),x=1-p;for(let g=0;g!==o;++g)s[g]=r[u+g]*x+r[l+g]*p;return s}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let x=r[u+p],g=r[l+p],m=f*d+p*2,T=h[m],k=h[m+1],w=e*d+p*2,v=c[w],S=c[w+1],b=py(n,t,T,v,a);s[p]=C0(b,x,k,S,g)}return s}};function C0(i,e,t,n,a){let s=1-i;return s*s*s*e+3*s*s*i*t+3*s*i*i*n+i*i*i*a}function fy(i,e,t,n,a){let s=1-i;return 3*s*s*(t-e)+6*s*i*(n-t)+3*i*i*(a-n)}function py(i,e,t,n,a){let s=(i-e)/(a-e);for(let r=0;r<8;r++){let o=C0(s,e,t,n,a)-i;if(Math.abs(o)<1e-10)break;let l=fy(s,e,t,n,a);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-o/l))}return s}var An=class{constructor(e,t,n,a){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ba(t,this.TimeBufferType),this.values=ba(n,this.ValueBufferType),this.setInterpolation(a||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ba(e.times,Array),values:ba(e.values,Array)};let a=e.getInterpolation();a!==e.DefaultInterpolation&&(n.interpolation=a),zr(e.settings)&&(n.settings={inTangents:ba(e.settings.inTangents,Array),outTangents:ba(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new xu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new lo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new bu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new _u(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Va:t=this.InterpolantFactoryMethodDiscrete;break;case Wa:t=this.InterpolantFactoryMethodLinear;break;case Ql:t=this.InterpolantFactoryMethodSmooth;break;case wd:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Re("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Va;case this.InterpolantFactoryMethodLinear:return Wa;case this.InterpolantFactoryMethodSmooth:return Ql;case this.InterpolantFactoryMethodBezier:return wd}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,a=t.length;n!==a;++n)t[n]+=e;zr(this.settings)&&(Dg(this.settings.inTangents,e),Dg(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,a=t.length;n!==a;++n)t[n]*=e;zr(this.settings)&&(Ug(this.settings.inTangents,e),Ug(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,a=n.length,s=0,r=a-1;for(;s!==a&&n[s]<e;)++s;for(;r!==-1&&n[r]>t;)--r;if(++r,s!==0||r!==a){s>=r&&(r=Math.max(r,1),s=r-1);let o=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*o,r*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Fe("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,a=this.values,s=n.length;s===0&&(Fe("KeyframeTrack: Track is empty.",this),e=!1);let r=null;for(let o=0;o!==s;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Fe("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(r!==null&&r>l){Fe("KeyframeTrack: Out of order keys.",this,o,l,r),e=!1;break}r=l}if(a!==void 0&&wv(a))for(let o=0,l=a.length;o!==l;++o){let u=a[o];if(isNaN(u)){Fe("KeyframeTrack: Value is not a valid number.",this,o,u),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),a=this.getInterpolation()===Ql,s=e.length-1,r=1;for(let o=1;o<s;++o){let l=!1,u=e[o],c=e[o+1];if(u!==c&&(o!==1||u!==e[0]))if(a)l=!0;else{let h=o*n,d=h-n,f=h+n;for(let p=0;p!==n;++p){let x=t[h+p];if(x!==t[d+p]||x!==t[f+p]){l=!0;break}}}if(l){if(o!==r){e[r]=e[o];let h=o*n,d=r*n;for(let f=0;f!==n;++f)t[d+f]=t[h+f]}++r}}if(s>0){e[r]=e[s];for(let o=s*n,l=r*n,u=0;u!==n;++u)t[l+u]=t[o+u];++r}return r!==e.length?(this.times=e.slice(0,r),this.values=t.slice(0,r*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,a=new n(this.name,e,t);return a.createInterpolant=this.createInterpolant,zr(this.settings)&&(a.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),a}};function Dg(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Ug(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}An.prototype.ValueTypeName="";An.prototype.TimeBufferType=Float32Array;An.prototype.ValueBufferType=Float32Array;An.prototype.DefaultInterpolation=Wa;var Ji=class extends An{constructor(e,t,n){super(e,t,n)}};Ji.prototype.ValueTypeName="bool";Ji.prototype.ValueBufferType=Array;Ji.prototype.DefaultInterpolation=Va;Ji.prototype.InterpolantFactoryMethodLinear=void 0;Ji.prototype.InterpolantFactoryMethodSmooth=void 0;var uo=class extends An{constructor(e,t,n,a){super(e,t,n,a)}};uo.prototype.ValueTypeName="color";var Zi=class extends An{constructor(e,t,n,a){super(e,t,n,a)}};Zi.prototype.ValueTypeName="number";var vu=class extends wi{constructor(e,t,n,a){super(e,t,n,a)}interpolate_(e,t,n,a){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=(n-t)/(a-t),u=e*o;for(let c=u+o;u!==c;u+=4)yt.slerpFlat(s,0,r,u-o,r,u,l);return s}},Qi=class extends An{constructor(e,t,n,a){super(e,t,n,a)}InterpolantFactoryMethodLinear(e){return new vu(this.times,this.values,this.getValueSize(),e)}};Qi.prototype.ValueTypeName="quaternion";Qi.prototype.InterpolantFactoryMethodSmooth=void 0;var ea=class extends An{constructor(e,t,n){super(e,t,n)}};ea.prototype.ValueTypeName="string";ea.prototype.ValueBufferType=Array;ea.prototype.DefaultInterpolation=Va;ea.prototype.InterpolantFactoryMethodLinear=void 0;ea.prototype.InterpolantFactoryMethodSmooth=void 0;var ya=class extends An{constructor(e,t,n,a){super(e,t,n,a)}};ya.prototype.ValueTypeName="vector";var ta=class{constructor(e="",t=-1,n=[],a=dc){this.name=e,this.tracks=n,this.duration=t,this.blendMode=a,this.uuid=Pi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,a=1/(e.fps||1);for(let r=0,o=n.length;r!==o;++r)t.push(gy(n[r]).scale(a));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s.userData=JSON.parse(e.userData||"{}"),s}static toJSON(e){let t=[],n=e.tracks,a={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let s=0,r=n.length;s!==r;++s)t.push(An.toJSON(n[s]));return a}static CreateFromMorphTargetSequence(e,t,n,a){let s=t.length,r=[];for(let o=0;o<s;o++){let l=[],u=[];l.push((o+s-1)%s,o,(o+1)%s),u.push(0,1,0);let c=hy(l);l=Ng(l,1,c),u=Ng(u,1,c),!a&&l[0]===0&&(l.push(s),u.push(u[0])),r.push(new Zi(".morphTargetInfluences["+t[o].name+"]",l,u).scale(1/n))}return new this(e,-1,r)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let a=e;n=a.geometry&&a.geometry.animations||a.animations}for(let a=0;a<n.length;a++)if(n[a].name===t)return n[a];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let a={},s=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let u=e[o],c=u.name.match(s);if(c&&c.length>1){let h=c[1],d=a[h];d||(a[h]=d=[]),d.push(u)}}let r=[];for(let o in a)r.push(this.CreateFromMorphTargetSequence(o,a[o],t,n));return r}resetDuration(){let e=this.tracks,t=0;for(let n=0,a=e.length;n!==a;++n){let s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function my(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Zi;case"vector":case"vector2":case"vector3":case"vector4":return ya;case"color":return uo;case"quaternion":return Qi;case"bool":case"boolean":return Ji;case"string":return ea}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function gy(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=my(i.type);if(i.times===void 0){let n=[],a=[];dy(i.keys,n,a,"value"),i.times=n,i.values=a}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),zr(i.settings)&&(t.settings={inTangents:ba(i.settings.inTangents,Float32Array),outTangents:ba(i.settings.outTangents,Float32Array)}),t}var Si={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Bg(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Bg(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Bg(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var yu=class{constructor(e,t,n){let a=this,s=!1,r=0,o=0,l,u=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(c){o++,s===!1&&a.onStart!==void 0&&a.onStart(c,r,o),s=!0},this.itemEnd=function(c){r++,a.onProgress!==void 0&&a.onProgress(c,r,o),r===o&&(s=!1,a.onLoad!==void 0&&a.onLoad())},this.itemError=function(c){a.onError!==void 0&&a.onError(c)},this.resolveURL=function(c){return c=c.normalize("NFC"),l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,h){return u.push(c,h),this},this.removeHandler=function(c){let h=u.indexOf(c);return h!==-1&&u.splice(h,2),this},this.getHandler=function(c){for(let h=0,d=u.length;h<d;h+=2){let f=u[h],p=u[h+1];if(f.global&&(f.lastIndex=0),f.test(c))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},P0=new yu,Ai=class{constructor(e){this.manager=e!==void 0?e:P0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(a,s){n.load(e,a,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Ai.DEFAULT_MATERIAL_NAME="__DEFAULT";var qi={},kd=class extends Error{constructor(e,t){super(e),this.response=t}},Xs=class extends Ai{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,a){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=Si.get(`file:${e}`);if(s!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0);return}if(qi[e]!==void 0){qi[e].push({onLoad:t,onProgress:n,onError:a});return}qi[e]=[],qi[e].push({onLoad:t,onProgress:n,onError:a});let r=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(r).then(u=>{if(u.status===200||u.status===0){if(u.status===0&&Re("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||u.body===void 0||u.body.getReader===void 0)return u;let c=qi[e],h=u.body.getReader(),d=u.headers.get("X-File-Size")||u.headers.get("Content-Length"),f=d?parseInt(d):0,p=f!==0,x=0,g=new ReadableStream({start(m){T();function T(){h.read().then(({done:k,value:w})=>{if(k)m.close();else{x+=w.byteLength;let v=new ProgressEvent("progress",{lengthComputable:p,loaded:x,total:f});for(let S=0,b=c.length;S<b;S++){let _=c[S];_.onProgress&&_.onProgress(v)}m.enqueue(w),T()}},k=>{m.error(k)})}}});return new Response(g)}else throw new kd(`fetch for "${u.url}" responded with ${u.status}: ${u.statusText}`,u)}).then(u=>{switch(l){case"arraybuffer":return u.arrayBuffer();case"blob":return u.blob();case"document":return u.text().then(c=>new DOMParser().parseFromString(c,o));case"json":return u.json();default:if(o==="")return u.text();{let h=/charset="?([^;"\s]*)"?/i.exec(o),d=h&&h[1]?h[1].toLowerCase():void 0,f=new TextDecoder(d);return u.arrayBuffer().then(p=>f.decode(p))}}}).then(u=>{Si.add(`file:${e}`,u);let c=qi[e];delete qi[e];for(let h=0,d=c.length;h<d;h++){let f=c[h];f.onLoad&&f.onLoad(u)}}).catch(u=>{let c=qi[e];if(c===void 0)throw this.manager.itemError(e),u;delete qi[e];for(let h=0,d=c.length;h<d;h++){let f=c[h];f.onError&&f.onError(u)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Rs=new WeakMap,Mu=class extends Ai{constructor(e){super(e)}load(e,t,n,a){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,r=Si.get(`image:${e}`);if(r!==void 0){if(r.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(r),s.manager.itemEnd(e)},0);else{let h=Rs.get(r);h===void 0&&(h=[],Rs.set(r,h)),h.push({onLoad:t,onError:a})}return r}let o=Ds("img");function l(){c(),t&&t(this);let h=Rs.get(this)||[];for(let d=0;d<h.length;d++){let f=h[d];f.onLoad&&f.onLoad(this)}Rs.delete(this),s.manager.itemEnd(e)}function u(h){c(),a&&a(h),Si.remove(`image:${e}`);let d=Rs.get(this)||[];for(let f=0;f<d.length;f++){let p=d[f];p.onError&&p.onError(h)}Rs.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function c(){o.removeEventListener("load",l,!1),o.removeEventListener("error",u,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",u,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Si.add(`image:${e}`,o),s.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var co=class extends Ai{constructor(e){super(e)}load(e,t,n,a){let s=new Lt,r=new Mu(this.manager);return r.setPriority(this.priority),r.setCache(this.cache),r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},n,a),s}},Ja=class extends Rt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ce(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},ho=class extends Ja{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Rt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ce(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Md=new Pe,Og=new D,Fg=new D,qs=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ge(512,512),this.mapType=kn,this.map=null,this.mapPass=null,this.matrix=new Pe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new _a,this._frameExtents=new Ge(1,1),this._viewportCount=1,this._viewports=[new et(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Og.setFromMatrixPosition(e.matrixWorld),t.position.copy(Og),Fg.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Fg),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,a){Md.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Md,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,r=a?a.z/s.x:1,o=a?a.w/s.y:1,l=a?a.x/s.x:0,u=a?a.y/s.y:0;e.coordinateSystem===Ns||e.reversedDepth?t.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+u,0,0,1,0,0,0,0,1):t.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+u,0,0,.5,.5,0,0,0,1),t.multiply(Md)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Yl=new D,Jl=new yt,Mi=new D,fo=class extends Rt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Pe,this.projectionMatrix=new Pe,this.projectionMatrixInverse=new Pe,this.coordinateSystem=$n,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Yl,Jl,Mi),Mi.x===1&&Mi.y===1&&Mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Yl,Jl,Mi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let a=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Yl,Jl,Mi),Mi.x===1&&Mi.y===1&&Mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Yl,Jl,Mi.set(1,1,1)).invert(),a}clone(){return new this.constructor().copy(this)}},ga=new D,zg=new Ge,Gg=new Ge,Bt=class extends fo{constructor(e=50,t=1,n=.1,a=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=a,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ka*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Gr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ka*2*Math.atan(Math.tan(Gr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ga.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ga.x,ga.y).multiplyScalar(-e/ga.z),ga.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ga.x,ga.y).multiplyScalar(-e/ga.z)}getViewSize(e,t){return this.getViewBounds(e,zg,Gg),t.subVectors(Gg,zg)}setViewOffset(e,t,n,a,s,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=a,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Gr*.5*this.fov)/this.zoom,n=2*t,a=this.aspect*n,s=-.5*a,r=this.view;if(this.view!==null&&this.view.enabled){let l=r.fullWidth,u=r.fullHeight;s+=r.offsetX*a/l,t-=r.offsetY*n/u,a*=r.width/l,n*=r.height/u}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+a,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ed=class extends qs{constructor(){super(new Bt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Ka*2*e.angle*this.focus,a=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;(n!==t.fov||a!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=a,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},po=class extends Ja{constructor(e,t,n=0,a=Math.PI/3,s=0,r=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Rt.DEFAULT_UP),this.updateMatrix(),this.target=new Rt,this.distance=n,this.angle=a,this.penumbra=s,this.decay=r,this.map=null,this.shadow=new Ed}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Rd=class extends qs{constructor(){super(new Bt(90,1,.5,500)),this.isPointLightShadow=!0}},mo=class extends Ja{constructor(e,t,n=0,a=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=a,this.shadow=new Rd}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},na=class extends fo{constructor(e=-1,t=1,n=1,a=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=a,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,a,s,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=a,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,a=(this.top+this.bottom)/2,s=n-e,r=n+e,o=a+t,l=a-t;if(this.view!==null&&this.view.enabled){let u=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=u*this.view.offsetX,r=s+u*this.view.width,o-=c*this.view.offsetY,l=o-c*this.view.height}this.projectionMatrix.makeOrthographic(s,r,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Cd=class extends qs{constructor(){super(new na(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Za=class extends Ja{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Rt.DEFAULT_UP),this.updateMatrix(),this.target=new Rt,this.shadow=new Cd}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var ia=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Sd=new WeakMap,go=class extends Ai{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Re("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Re("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,a){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,r=Si.get(`image-bitmap:${e}`);if(r!==void 0){if(s.manager.itemStart(e),r.then){r.then(u=>{Sd.has(r)===!0?(a&&a(Sd.get(r)),s.manager.itemError(e),s.manager.itemEnd(e)):(t&&t(u),s.manager.itemEnd(e))});return}setTimeout(function(){t&&t(r),s.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,o).then(function(u){return u.blob()}).then(function(u){return createImageBitmap(u,Object.assign({},s.options,{colorSpaceConversion:"none"}))}).then(function(u){return Si.add(`image-bitmap:${e}`,u),t&&t(u),s.manager.itemEnd(e),u}).catch(function(u){a&&a(u),Sd.set(l,u),Si.remove(`image-bitmap:${e}`),s.manager.itemError(e),s.manager.itemEnd(e)});Si.add(`image-bitmap:${e}`,l),s.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Cs=-90,Ps=1,$s=class extends Rt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let a=new Bt(Cs,Ps,e,t);a.layers=this.layers,this.add(a);let s=new Bt(Cs,Ps,e,t);s.layers=this.layers,this.add(s);let r=new Bt(Cs,Ps,e,t);r.layers=this.layers,this.add(r);let o=new Bt(Cs,Ps,e,t);o.layers=this.layers,this.add(o);let l=new Bt(Cs,Ps,e,t);l.layers=this.layers,this.add(l);let u=new Bt(Cs,Ps,e,t);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,a,s,r,o,l]=t;for(let u of t)this.remove(u);if(e===$n)n.up.set(0,1,0),n.lookAt(1,0,0),a.up.set(0,1,0),a.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ns)n.up.set(0,-1,0),n.lookAt(-1,0,0),a.up.set(0,-1,0),a.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let u of t)this.add(u),u.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:a}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,r,o,l,u,c]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,a),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,1,a),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,2,a),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,a),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,a),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,a),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(h,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Su=class extends Bt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Tu=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let a,s,r;switch(t){case"quaternion":a=this._slerp,s=this._slerpAdditive,r=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":a=this._select,s=this._select,r=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:a=this._lerp,s=this._lerpAdditive,r=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=a,this._mixBufferRegionAdditive=s,this._setIdentity=r,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,a=this.valueSize,s=e*a+a,r=this.cumulativeWeight;if(r===0){for(let o=0;o!==a;++o)n[s+o]=n[o];r=t}else{r+=t;let o=t/r;this._mixBufferRegion(n,s,0,o,a)}this.cumulativeWeight=r}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,a=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,a,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,a=e*t+t,s=this.cumulativeWeight,r=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,s<1){let l=t*this._origIndex;this._mixBufferRegion(n,a,l,1-s,t)}r>0&&this._mixBufferRegionAdditive(n,a,this._addIndex*t,1,t);for(let l=t,u=t+t;l!==u;++l)if(n[l]!==n[l+t]){o.setValue(n,a);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,a=n*this._origIndex;e.getValue(t,a);for(let s=n,r=a;s!==r;++s)t[s]=t[a+s%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,a,s){if(a>=.5)for(let r=0;r!==s;++r)e[t+r]=e[n+r]}_slerp(e,t,n,a){yt.slerpFlat(e,t,e,t,e,n,a)}_slerpAdditive(e,t,n,a,s){let r=this._workIndex*s;yt.multiplyQuaternionsFlat(e,r,e,t,e,n),yt.slerpFlat(e,t,e,t,e,r,a)}_lerp(e,t,n,a,s){let r=1-a;for(let o=0;o!==s;++o){let l=t+o;e[l]=e[l]*r+e[n+o]*a}}_lerpAdditive(e,t,n,a,s){for(let r=0;r!==s;++r){let o=t+r;e[o]=e[o]+e[n+r]*a}}},uf="\\[\\]\\.:\\/",by=new RegExp("["+uf+"]","g"),cf="[^"+uf+"]",xy="[^"+uf.replace("\\.","")+"]",_y=/((?:WC+[\/:])*)/.source.replace("WC",cf),vy=/(WCOD+)?/.source.replace("WCOD",xy),yy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",cf),My=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",cf),Sy=new RegExp("^"+_y+vy+yy+My+"$"),Ty=["material","materials","bones","map"],Zl=["__proto__","constructor","prototype"],Pd=class{constructor(e,t,n){let a=n||ct.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,a)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,a=this._bindings[n];a!==void 0&&a.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let a=this._targetGroup.nCachedObjects_,s=n.length;a!==s;++a)n[a].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ct=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(by,"")}static parseTrackName(e){let t=Sy.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},a=n.nodeName&&n.nodeName.lastIndexOf(".");if(a!==void 0&&a!==-1){let s=n.nodeName.substring(a+1);Ty.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,a),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let r=0;r<s.length;r++){let o=s[r];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},a=n(e.children);if(a)return a}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let a=0,s=n.length;a!==s;++a)e[t++]=n[a]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let a=0,s=n.length;a!==s;++a)n[a]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let a=0,s=n.length;a!==s;++a)n[a]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let a=0,s=n.length;a!==s;++a)n[a]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,a=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Re("PropertyBinding: No target node found for track: "+this.path+".");return}if(Zl.includes(n)||Zl.includes(t.objectIndex)||Zl.includes(a)||Zl.includes(s)){Fe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let u=t.objectIndex;switch(n){case"materials":if(!e.material){Fe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Fe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Fe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===u){u=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Fe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Fe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Fe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(u!==void 0){if(e[u]===void 0){Fe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[u]}}let r=e[a];if(r===void 0){let u=t.nodeName;Fe("PropertyBinding: Trying to update property for track: "+u+"."+a+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(a==="morphTargetInfluences"){if(!e.geometry){Fe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Fe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}if(r[s]===void 0){Fe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else r.fromArray!==void 0&&r.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(l=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=a;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ct.Composite=Pd;ct.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ct.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ct.prototype.GetterByBindingType=[ct.prototype._getValue_direct,ct.prototype._getValue_array,ct.prototype._getValue_arrayElement,ct.prototype._getValue_toArray];ct.prototype.SetterByBindingTypeAndVersioning=[[ct.prototype._setValue_direct,ct.prototype._setValue_direct_setNeedsUpdate,ct.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ct.prototype._setValue_array,ct.prototype._setValue_array_setNeedsUpdate,ct.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ct.prototype._setValue_arrayElement,ct.prototype._setValue_arrayElement_setNeedsUpdate,ct.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ct.prototype._setValue_fromArray,ct.prototype._setValue_fromArray_setNeedsUpdate,ct.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var wu=class{constructor(e,t,n=null,a=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=a;let s=t.tracks,r=s.length,o=new Array(r),l={endingStart:Ha,endingEnd:Ha};for(let u=0;u!==r;++u){let c=s[u].createInterpolant(null);o[u]=c,c.settings=l}this._interpolantSettings=l,this._interpolants=o,this._propertyBindings=new Array(r),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=f0,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let a=this._clip.duration,s=e._clip.duration,r=s/a,o=a/s;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,r,t),this.warp(o,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let a=this._mixer,s=a.time,r=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=a._lendControlInterpolant(),this._timeScaleInterpolant=o);let l=o.parameterPositions,u=o.sampleValues;return l[0]=s,l[1]=s+n,u[0]=e/r,u[1]=t/r,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,a){if(!this.enabled){this._updateWeight(e);return}let s=this._startTime;if(s!==null){let l=(e-s)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);let r=this._updateTime(t),o=this._updateWeight(e);if(o>0){let l=this._interpolants,u=this._propertyBindings;switch(this.blendMode){case m0:for(let c=0,h=l.length;c!==h;++c)l[c].evaluate(r),u[c].accumulateAdditive(o);break;case dc:default:for(let c=0,h=l.length;c!==h;++c)l[c].evaluate(r),u[c].accumulate(a,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let a=n.evaluate(e)[0];t*=a,e>n.parameterPositions[1]&&(this.stopFading(),a===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let a=n.evaluate(e)[0];t*=a,e>n.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,a=this.time+e,s=this._loopCount,r=n===p0;if(e===0)return s===-1?a:r&&(s&1)===1?t-a:a;if(n===d0){s===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(a>=t)a=t;else if(a<0)a=0;else{this.time=a;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=a,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(s===-1&&(e>=0?(s=0,this._setEndings(!0,this.repetitions===0,r)):this._setEndings(this.repetitions===0,!0,r)),a>=t||a<0){let o=Math.floor(a/t);a-=t*o,s+=Math.abs(o);let l=this.repetitions-s;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,a=e>0?t:0,this.time=a,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){let u=e<0;this._setEndings(u,!u,r)}else this._setEndings(!1,!1,r);this._loopCount=s,this.time=a,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this._loopCount=s,this.time=a;if(r&&(s&1)===1)return t-a}return a}_setEndings(e,t,n){let a=this._interpolantSettings,s=a.endingStart,r=a.endingEnd;if(n?(a.endingStart=ja,a.endingEnd=ja):(e?a.endingStart=this.zeroSlopeAtStart?ja:Ha:a.endingStart=jr,t?a.endingEnd=this.zeroSlopeAtEnd?ja:Ha:a.endingEnd=jr),a.endingStart!==s||a.endingEnd!==r){let o=this._interpolants;for(let l=0,u=o.length;l!==u;++l)o[l]._cachedIndex=0}}_scheduleFading(e,t,n){let a=this._mixer,s=a.time,r=this._weightInterpolant;r===null&&(r=a._lendControlInterpolant(),this._weightInterpolant=r);let o=r.parameterPositions,l=r.sampleValues;return o[0]=s,l[0]=t,o[1]=s+e,l[1]=n,this}},wy=new Float32Array(1),Ys=class extends pi{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){let n=e._localRoot||this._root,a=e._clip.tracks,s=a.length,r=e._propertyBindings,o=e._interpolants,l=n.uuid,u=this._bindingsByRootAndName,c=u.get(l);c===void 0&&(c=new Map,u.set(l,c));for(let h=0;h!==s;++h){let d=a[h],f=d.name,p=c.get(f);if(p!==void 0)++p.referenceCount,r[h]=p;else{if(p=r[h],p!==void 0){p._cacheIndex===null&&(++p.referenceCount,this._addInactiveBinding(p,l,f));continue}let x=t&&t._propertyBindings[h].binding.parsedPath;p=new Tu(ct.create(n,f,x),d.ValueTypeName,d.getValueSize()),++p.referenceCount,this._addInactiveBinding(p,l,f),r[h]=p}o[h].resultBuffer=p.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,a=e._clip.uuid,s=this._actionsByClip.get(a);this._bindAction(e,s&&s.knownActions[0]),this._addInactiveAction(e,a,n)}let t=e._propertyBindings;for(let n=0,a=t.length;n!==a;++n){let s=t[n];s.useCount++===0&&(this._lendBinding(s),s.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,a=t.length;n!==a;++n){let s=t[n];--s.useCount===0&&(s.restoreOriginalState(),this._takeBackBinding(s))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip=new Map,this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName=new Map,this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let a=this._actions,s=this._actionsByClip,r=s.get(t);if(r===void 0)r={knownActions:[e],actionByRoot:new Map},e._byClipCacheIndex=0,s.set(t,r);else{let o=r.knownActions;e._byClipCacheIndex=o.length,o.push(e)}e._cacheIndex=a.length,a.push(e),r.actionByRoot.set(n,e)}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],a=e._cacheIndex;n._cacheIndex=a,t[a]=n,t.pop(),e._cacheIndex=null;let s=e._clip.uuid,r=this._actionsByClip,o=r.get(s),l=o.knownActions,u=l[l.length-1],c=e._byClipCacheIndex;u._byClipCacheIndex=c,l[c]=u,l.pop(),e._byClipCacheIndex=null;let h=o.actionByRoot,d=(e._localRoot||this._root).uuid;h.delete(d),l.length===0&&r.delete(s),this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,a=t.length;n!==a;++n){let s=t[n];--s.referenceCount===0&&this._removeInactiveBinding(s)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,a=this._nActiveActions++,s=t[a];e._cacheIndex=a,t[a]=e,s._cacheIndex=n,t[n]=s}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,a=--this._nActiveActions,s=t[a];e._cacheIndex=a,t[a]=e,s._cacheIndex=n,t[n]=s}_addInactiveBinding(e,t,n){let a=this._bindingsByRootAndName,s=this._bindings,r=a.get(t);r===void 0&&(r=new Map,a.set(t,r)),r.set(n,e),e._cacheIndex=s.length,s.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,a=n.rootNode.uuid,s=n.path,r=this._bindingsByRootAndName,o=r.get(a),l=t[t.length-1],u=e._cacheIndex;l._cacheIndex=u,t[u]=l,t.pop(),o.delete(s),o.size===0&&r.delete(a)}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,a=this._nActiveBindings++,s=t[a];e._cacheIndex=a,t[a]=e,s._cacheIndex=n,t[n]=s}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,a=--this._nActiveBindings,s=t[a];e._cacheIndex=a,t[a]=e,s._cacheIndex=n,t[n]=s}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new lo(new Float32Array(2),new Float32Array(2),1,wy),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,a=--this._nActiveControlInterpolants,s=t[a];e.__cacheIndex=a,t[a]=e,s.__cacheIndex=n,t[n]=s}clipAction(e,t,n){let a=t||this._root,s=a.uuid,r=typeof e=="string"?ta.findByName(a,e):e,o=r!==null?r.uuid:e,l=this._actionsByClip.get(o),u=null;if(n===void 0&&(r!==null?n=r.blendMode:n=dc),l!==void 0){let h=l.actionByRoot.get(s);if(h!==void 0&&h.blendMode===n)return h;u=l.knownActions[0],r===null&&(r=u._clip)}if(r===null)return null;let c=new wu(this,r,t,n);return this._bindAction(c,u),this._addInactiveAction(c,o,s),c}existingAction(e,t){let n=t||this._root,a=n.uuid,s=typeof e=="string"?ta.findByName(n,e):e,r=s?s.uuid:e,o=this._actionsByClip.get(r);return o!==void 0&&o.actionByRoot.get(a)||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,a=this.time+=e,s=Math.sign(e),r=this._accuIndex^=1;for(let u=0;u!==n;++u)t[u]._update(a,e,s,r);let o=this._bindings,l=this._nActiveBindings;for(let u=0;u!==l;++u)o[u].apply(r);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0,this._actions[t]._loopCount=-1;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,a=this._actionsByClip,s=a.get(n);if(s!==void 0){let r=s.knownActions;for(let o=0,l=r.length;o!==l;++o){let u=r[o];this._deactivateAction(u);let c=u._cacheIndex,h=t[t.length-1];u._cacheIndex=null,u._byClipCacheIndex=null,h._cacheIndex=c,t[c]=h,t.pop(),this._removeInactiveBindingsForAction(u)}a.delete(n)}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let r of n.values()){let o=r.actionByRoot.get(t);o!==void 0&&(this._deactivateAction(o),this._removeInactiveAction(o))}let a=this._bindingsByRootAndName,s=a.get(t);if(s!==void 0)for(let r of s.values())r.restoreOriginalState(),this._removeInactiveBinding(r)}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};var gf=class gf{constructor(e,t,n,a){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,a)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,a){let s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=a,this}};gf.prototype.isMatrix2=!0;var Id=gf;function hf(i,e,t,n){let a=Ay(n);switch(t){case Yd:return i*e;case Iu:return i*e/a.components*a.byteLength;case Lu:return i*e/a.components*a.byteLength;case Sa:return i*e*2/a.components*a.byteLength;case Nu:return i*e*2/a.components*a.byteLength;case Jd:return i*e*3/a.components*a.byteLength;case Zn:return i*e*4/a.components*a.byteLength;case Du:return i*e*4/a.components*a.byteLength;case yo:case Mo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case So:case To:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Bu:case Fu:return Math.max(i,16)*Math.max(e,8)/4;case Uu:case Ou:return Math.max(i,8)*Math.max(e,8)/2;case zu:case Gu:case ju:case Vu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Hu:case wo:case Wu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ku:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Xu:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case qu:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case $u:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Yu:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ju:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Zu:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Qu:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case ec:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case tc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case nc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case ic:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case ac:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case sc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case rc:case oc:case lc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case uc:case cc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ao:case hc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Ay(i){switch(i){case kn:case Kd:return{byteLength:1,components:1};case Qs:case Xd:case gi:return{byteLength:2,components:1};case Cu:case Pu:return{byteLength:2,components:4};case mi:case Ru:case ln:return{byteLength:4,components:1};case qd:case $d:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Re("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Q0(){let i=null,e=!1,t=null,n=null;function a(s,r){n=i.requestAnimationFrame(a),t(s,r)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(a),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function Ey(i){let e=new WeakMap;function t(l,u){let c=l.array,h=l.usage,d=c.byteLength,f=i.createBuffer();i.bindBuffer(u,f),i.bufferData(u,c,h),l.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=i.HALF_FLOAT;else if(c instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,u,c){let h=u.array,d=u.updateRanges;if(i.bindBuffer(c,l),d.length===0)i.bufferSubData(c,0,h);else{d.sort(a);let f=0;for(let p=1;p<d.length;p++){let x=d[f],g=d[p];g.start<=x.start+x.count+1?x.count=Math.max(x.count,g.start+g.count-x.start):(++f,d[f]=g)}d.length=f+1;for(let p=0,x=d.length;p<x;p++){let g=d[p];i.bufferSubData(c,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}u.clearUpdateRanges()}u.onUploadCallback()}function a(l,u){return l.start-u.start}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function r(l){l.isInterleavedBufferAttribute&&(l=l.data);let u=e.get(l);u&&(i.deleteBuffer(u.buffer),e.delete(l))}function o(l,u){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let h=e.get(l);(!h||h.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let c=e.get(l);if(c===void 0)e.set(l,t(l,u));else if(c.version<l.version){if(c.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,l,u),c.version=l.version}}return{get:s,remove:r,update:o}}var Ry=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Cy=`#ifdef USE_ALPHAHASH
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
#endif`,Py=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Iy=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ly=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ny=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Dy=`#ifdef USE_AOMAP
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
#endif`,Uy=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,By=`#ifdef USE_BATCHING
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
#endif`,Oy=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Fy=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,zy=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Gy=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Hy=`#ifdef USE_IRIDESCENCE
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
#endif`,jy=`#ifdef USE_BUMPMAP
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
#endif`,Vy=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Wy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ky=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Xy=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,qy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,$y=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Yy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Jy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Zy=`#define PI 3.141592653589793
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
} // validated`,Qy=`vec3 transformedNormal = objectNormal;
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
#endif`,eM=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,tM=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,nM=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,iM=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,aM="gl_FragColor = linearToOutputTexel( gl_FragColor );",sM=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,rM=`#ifdef USE_ENVMAP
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
#endif`,oM=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,lM=`#ifdef USE_ENVMAP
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
#endif`,uM=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,cM=`#ifdef USE_ENVMAP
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
#endif`,hM=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,dM=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fM=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,pM=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,mM=`#ifdef USE_GRADIENTMAP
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
}`,gM=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,bM=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,xM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,_M=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,vM=`#ifdef USE_ANISOTROPY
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
#endif`,yM=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,MM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,SM=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,TM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,wM=`PhysicalMaterial material;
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
#endif`,AM=`uniform sampler2D dfgLUT;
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
}`,kM=`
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
#endif`,EM=`#if defined( RE_IndirectDiffuse )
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
#endif`,RM=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,CM=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,PM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,IM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,LM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,NM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,DM=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,UM=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,BM=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,OM=`#if defined( USE_POINTS_UV )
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
#endif`,FM=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,zM=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,GM=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,HM=`#if defined( USE_MORPHCOLORS )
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
#endif`,jM=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,VM=`#ifdef USE_MORPHTARGETS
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
#endif`,WM=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,KM=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,XM=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,qM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$M=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,YM=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,JM=`#ifdef USE_NORMALMAP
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
#endif`,ZM=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,QM=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,eS=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,tS=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,nS=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,iS=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,aS=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,sS=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,rS=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,oS=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,lS=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,uS=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,cS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,hS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,dS=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,fS=`float getShadowMask() {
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
}`,pS=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,mS=`#ifdef USE_SKINNING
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
#endif`,gS=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,bS=`#ifdef USE_SKINNING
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
#endif`,xS=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,_S=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,vS=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,yS=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,MS=`#ifdef USE_TRANSMISSION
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
#endif`,SS=`#ifdef USE_TRANSMISSION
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
#endif`,TS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,AS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kS=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ES=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,RS=`uniform sampler2D t2D;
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
}`,CS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,PS=`uniform float backgroundBlurriness;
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
}`,IS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,LS=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,NS=`#include <common>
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
}`,DS=`#if DEPTH_PACKING == 3200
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
}`,US=`#define DISTANCE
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
}`,BS=`#define DISTANCE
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
}`,OS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,FS=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zS=`uniform float scale;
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
}`,GS=`uniform vec3 diffuse;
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
}`,HS=`#include <common>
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
}`,jS=`uniform vec3 diffuse;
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
}`,VS=`#define LAMBERT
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
}`,WS=`#define LAMBERT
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
}`,KS=`#define MATCAP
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
}`,XS=`#define MATCAP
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
}`,qS=`#define NORMAL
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
}`,$S=`#define NORMAL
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
}`,YS=`#define PHONG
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
}`,JS=`#define PHONG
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
}`,ZS=`#define STANDARD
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
}`,QS=`#define STANDARD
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
}`,eT=`#define TOON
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
}`,tT=`#define TOON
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
}`,nT=`uniform float size;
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
}`,iT=`uniform vec3 diffuse;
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
}`,aT=`#include <common>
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
}`,sT=`uniform vec3 color;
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
}`,rT=`uniform float rotation;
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
}`,oT=`uniform vec3 diffuse;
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
}`,qe={alphahash_fragment:Ry,alphahash_pars_fragment:Cy,alphamap_fragment:Py,alphamap_pars_fragment:Iy,alphatest_fragment:Ly,alphatest_pars_fragment:Ny,aomap_fragment:Dy,aomap_pars_fragment:Uy,batching_pars_vertex:By,batching_vertex:Oy,begin_vertex:Fy,beginnormal_vertex:zy,bsdfs:Gy,iridescence_fragment:Hy,bumpmap_pars_fragment:jy,clipping_planes_fragment:Vy,clipping_planes_pars_fragment:Wy,clipping_planes_pars_vertex:Ky,clipping_planes_vertex:Xy,color_fragment:qy,color_pars_fragment:$y,color_pars_vertex:Yy,color_vertex:Jy,common:Zy,defaultnormal_vertex:Qy,displacementmap_pars_vertex:eM,displacementmap_vertex:tM,emissivemap_fragment:nM,emissivemap_pars_fragment:iM,colorspace_fragment:aM,colorspace_pars_fragment:sM,envmap_fragment:rM,envmap_common_pars_fragment:oM,envmap_pars_fragment:lM,envmap_pars_vertex:uM,envmap_physical_pars_fragment:vM,envmap_vertex:cM,fog_vertex:hM,fog_pars_vertex:dM,fog_fragment:fM,fog_pars_fragment:pM,gradientmap_pars_fragment:mM,lightmap_pars_fragment:gM,lights_lambert_fragment:bM,lights_lambert_pars_fragment:xM,lights_pars_begin:_M,lights_toon_fragment:yM,lights_toon_pars_fragment:MM,lights_phong_fragment:SM,lights_phong_pars_fragment:TM,lights_physical_fragment:wM,lights_physical_pars_fragment:AM,lights_fragment_begin:kM,lights_fragment_maps:EM,lights_fragment_end:RM,lightprobes_pars_fragment:CM,logdepthbuf_fragment:PM,logdepthbuf_pars_fragment:IM,logdepthbuf_pars_vertex:LM,logdepthbuf_vertex:NM,map_fragment:DM,map_pars_fragment:UM,map_particle_fragment:BM,map_particle_pars_fragment:OM,metalnessmap_fragment:FM,metalnessmap_pars_fragment:zM,morphinstance_vertex:GM,morphcolor_vertex:HM,morphnormal_vertex:jM,morphtarget_pars_vertex:VM,morphtarget_vertex:WM,normal_fragment_begin:KM,normal_fragment_maps:XM,normal_pars_fragment:qM,normal_pars_vertex:$M,normal_vertex:YM,normalmap_pars_fragment:JM,clearcoat_normal_fragment_begin:ZM,clearcoat_normal_fragment_maps:QM,clearcoat_pars_fragment:eS,iridescence_pars_fragment:tS,opaque_fragment:nS,packing:iS,premultiplied_alpha_fragment:aS,project_vertex:sS,dithering_fragment:rS,dithering_pars_fragment:oS,roughnessmap_fragment:lS,roughnessmap_pars_fragment:uS,shadowmap_pars_fragment:cS,shadowmap_pars_vertex:hS,shadowmap_vertex:dS,shadowmask_pars_fragment:fS,skinbase_vertex:pS,skinning_pars_vertex:mS,skinning_vertex:gS,skinnormal_vertex:bS,specularmap_fragment:xS,specularmap_pars_fragment:_S,tonemapping_fragment:vS,tonemapping_pars_fragment:yS,transmission_fragment:MS,transmission_pars_fragment:SS,uv_pars_fragment:TS,uv_pars_vertex:wS,uv_vertex:AS,worldpos_vertex:kS,background_vert:ES,background_frag:RS,backgroundCube_vert:CS,backgroundCube_frag:PS,cube_vert:IS,cube_frag:LS,depth_vert:NS,depth_frag:DS,distance_vert:US,distance_frag:BS,equirect_vert:OS,equirect_frag:FS,linedashed_vert:zS,linedashed_frag:GS,meshbasic_vert:HS,meshbasic_frag:jS,meshlambert_vert:VS,meshlambert_frag:WS,meshmatcap_vert:KS,meshmatcap_frag:XS,meshnormal_vert:qS,meshnormal_frag:$S,meshphong_vert:YS,meshphong_frag:JS,meshphysical_vert:ZS,meshphysical_frag:QS,meshtoon_vert:eT,meshtoon_frag:tT,points_vert:nT,points_frag:iT,shadow_vert:aT,shadow_frag:sT,sprite_vert:rT,sprite_frag:oT},Io=class extends gn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},a=[n,n,n,n,n,n];this.texture=new eo(a),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},a=new va(5,5,5),s=new jt({name:"CubemapFromEquirect",uniforms:is(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:vn,blending:Qa});s.uniforms.tEquirect.value=t;let r=new ot(a,s),o=t.minFilter;return t.minFilter===Ri&&(t.minFilter=It),new $s(1,10,this).update(e,r),t.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,n=!0,a=!0){let s=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,a);e.setRenderTarget(s)}},bc=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new $s(1,10,null),this._boxMesh=new ot(new va(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===sa||e.mapping===Ma?(this._cubemapMaterial===null&&(this._cubemapMaterial=L0(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=I0(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let a=this._boxMesh,s=this._cubeCamera;a.material=n,s.renderTarget=e,s.activeMipmapLevel=t;let r=e.width>>t;e.viewport.set(0,0,r,r),s.update(this._renderer,a),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=L0(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=I0(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function xc(i,e,t){return new Io(i,{minFilter:Ri,generateMipmaps:e,type:gi,colorSpace:mn,depthBuffer:t})}function nr(i,e,t){return new jt({name:i,uniforms:e,vertexShader:qe.cube_vert,fragmentShader:t,side:vn,blending:Qa,depthTest:!1,depthWrite:!1})}function I0(i){return nr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function L0(i){return nr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var lT=256,N0=256,uT=512,_f=class{constructor(e){this._cubeMapGenerator=new bc(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let a=t*9-1,s=(a<0?Math.max(a+1,0):Math.pow(2,a))/64,r=Math.min(Math.max(Ro(6/s),16),lT),o=Math.min(2*r,N0),l=2/o,u=2/r,c=Math.max(Math.sqrt(Math.max(s*s-u*u/3-l*l/6,0)),.25*u);n!==null&&n.width!==r&&(n.dispose(),n=null),n===null&&(n=xc(r,!1,!1),n.texture.minFilter=It);let h=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=cT());let d=this._blurMaterial.uniforms;return d.envMap.value=h.texture,d.falloff.value=-.5/(c*c),d.level.value=Math.log2(h.width/o),d.sourceSize.value=o,d.radius.value=r>16?Math.ceil(4*c/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,a=e.mapping===sa||e.mapping===Ma?t[0].width||t[0].image.width:t.width/8,s=Math.min(Math.max(Ro(a),N0),uT);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=xc(s,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function cT(){return nr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var ge={common:{diffuse:{value:new Ce(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new He}},envmap:{envMap:{value:null},envMapRotation:{value:new He},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new He}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new He}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new He},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new He},normalScale:{value:new Ge(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new He},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new He}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new He}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new He}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ce(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ce(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0},uvTransform:{value:new He}},sprite:{diffuse:{value:new Ce(16777215)},opacity:{value:1},center:{value:new Ge(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}}},Li={basic:{uniforms:un([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.fog]),vertexShader:qe.meshbasic_vert,fragmentShader:qe.meshbasic_frag},lambert:{uniforms:un([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new Ce(0)},envMapIntensity:{value:1}}]),vertexShader:qe.meshlambert_vert,fragmentShader:qe.meshlambert_frag},phong:{uniforms:un([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new Ce(0)},specular:{value:new Ce(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:qe.meshphong_vert,fragmentShader:qe.meshphong_frag},standard:{uniforms:un([ge.common,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.roughnessmap,ge.metalnessmap,ge.fog,ge.lights,{emissive:{value:new Ce(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag},toon:{uniforms:un([ge.common,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.gradientmap,ge.fog,ge.lights,{emissive:{value:new Ce(0)}}]),vertexShader:qe.meshtoon_vert,fragmentShader:qe.meshtoon_frag},matcap:{uniforms:un([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,{matcap:{value:null}}]),vertexShader:qe.meshmatcap_vert,fragmentShader:qe.meshmatcap_frag},points:{uniforms:un([ge.points,ge.fog]),vertexShader:qe.points_vert,fragmentShader:qe.points_frag},dashed:{uniforms:un([ge.common,ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qe.linedashed_vert,fragmentShader:qe.linedashed_frag},depth:{uniforms:un([ge.common,ge.displacementmap]),vertexShader:qe.depth_vert,fragmentShader:qe.depth_frag},normal:{uniforms:un([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,{opacity:{value:1}}]),vertexShader:qe.meshnormal_vert,fragmentShader:qe.meshnormal_frag},sprite:{uniforms:un([ge.sprite,ge.fog]),vertexShader:qe.sprite_vert,fragmentShader:qe.sprite_frag},background:{uniforms:{uvTransform:{value:new He},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qe.background_vert,fragmentShader:qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new He}},vertexShader:qe.backgroundCube_vert,fragmentShader:qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qe.cube_vert,fragmentShader:qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qe.equirect_vert,fragmentShader:qe.equirect_frag},distance:{uniforms:un([ge.common,ge.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qe.distance_vert,fragmentShader:qe.distance_frag},shadow:{uniforms:un([ge.lights,ge.fog,{color:{value:new Ce(0)},opacity:{value:1}}]),vertexShader:qe.shadow_vert,fragmentShader:qe.shadow_frag}};Li.physical={uniforms:un([Li.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new He},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new He},clearcoatNormalScale:{value:new Ge(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new He},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new He},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new He},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new He},sheen:{value:0},sheenColor:{value:new Ce(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new He},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new He},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new He},transmissionSamplerSize:{value:new Ge},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new He},attenuationDistance:{value:0},attenuationColor:{value:new Ce(0)},specularColor:{value:new Ce(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new He},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new He},anisotropyVector:{value:new Ge},anisotropyMap:{value:null},anisotropyMapTransform:{value:new He}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag};var mc={r:0,b:0,g:0},hT=new Pe,eb=new He;eb.set(-1,0,0,0,1,0,0,0,1);function dT(i,e,t,n,a,s){let r=new Ce(0),o=a===!0?0:1,l,u,c=null,h=0,d=null,f=new WeakMap,p=null;function x(v){let S=v.isScene===!0?v.background:null;if(S&&S.isTexture){let b=S.mapping;(b===sa||b===Ma||b===xo||b===_o)&&v.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=g(v):S=e.get(S)}return S}function g(v){let S=v.background,b=f.get(v);b===void 0&&(b={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){b.texture.removeEventListener("dispose",b.onTextureDispose),b.texture=null,b.renderTarget.dispose(),b.renderTarget=null}},f.set(v,b));let _=v.backgroundBlurriness;if(b.texture!==S||b.version!==S.pmremVersion||b.blurriness!==_){let R=S.image;if(!(R&&(S.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;p===null&&(p=new _f(i)),b.renderTarget=p.fromTexture(S,_,b.renderTarget),b.texture!==S&&(b.texture!==null&&b.texture.removeEventListener("dispose",b.onTextureDispose),S.addEventListener("dispose",b.onTextureDispose),b.texture=S),b.version=S.pmremVersion,b.blurriness=_}return b.renderTarget.texture}function m(v){let S=!1,b=x(v);b===null?k(r,o):b&&b.isColor&&(k(b,1),S=!0);let _=i.xr.getEnvironmentBlendMode();_==="additive"?t.buffers.color.setClear(0,0,0,1,s):_==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(i.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function T(v,S){let b=x(S);b&&b.isCubeTexture?(u===void 0&&(u=new ot(new va(1,1,1),new jt({name:"BackgroundCubeMaterial",uniforms:is(Li.backgroundCube.uniforms),vertexShader:Li.backgroundCube.vertexShader,fragmentShader:Li.backgroundCube.fragmentShader,side:vn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(_,R,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(u)),u.material.uniforms.envMap.value=b,u.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(hT.makeRotationFromEuler(S.backgroundRotation)).transpose(),b.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(eb),u.material.toneMapped=$e.getTransfer(b.colorSpace)!==rt,(c!==b||h!==b.version||d!==i.toneMapping)&&(u.material.needsUpdate=!0,c=b,h=b.version,d=i.toneMapping),u.layers.enableAll(),v.unshift(u,u.geometry,u.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new ot(new $t(2,2),new jt({name:"BackgroundMaterial",uniforms:is(Li.background.uniforms),vertexShader:Li.background.vertexShader,fragmentShader:Li.background.fragmentShader,side:ki,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=$e.getTransfer(b.colorSpace)!==rt,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(c!==b||h!==b.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,c=b,h=b.version,d=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function k(v,S){v.getRGB(mc,lf(i)),t.buffers.color.setClear(mc.r,mc.g,mc.b,S,s)}function w(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return r},setClearColor:function(v,S=1){r.set(v),o=S,k(r,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,k(r,o)},render:m,addToRenderList:T,dispose:w}}function fT(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},a=d(null),s=a,r=!1;function o(I,U,P,B,j){let q=!1,G=h(I,B,P,U);s!==G&&(s=G,u(s.object)),q=f(I,B,P,j),q&&p(I,B,P,j),j!==null&&e.update(j,i.ELEMENT_ARRAY_BUFFER),(q||r)&&(r=!1,w(I,U,P,B),j!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(j).buffer))}function l(){return i.createVertexArray()}function u(I){return i.bindVertexArray(I)}function c(I){return i.deleteVertexArray(I)}function h(I,U,P,B){let j=B.wireframe===!0,q=n[U.id];q===void 0&&(q={},n[U.id]=q);let G=I.isInstancedMesh===!0?I.id:0,J=q[G];J===void 0&&(J={},q[G]=J);let V=J[P.id];V===void 0&&(V={},J[P.id]=V);let Z=V[j];return Z===void 0&&(Z=d(l()),V[j]=Z),Z}function d(I){let U=[],P=[],B=[];for(let j=0;j<t;j++)U[j]=0,P[j]=0,B[j]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:P,attributeDivisors:B,object:I,attributes:{},index:null}}function f(I,U,P,B){let j=s.attributes,q=U.attributes,G=0,J=P.getAttributes();for(let V in J)if(J[V].location>=0){let be=j[V],ne=q[V];if(ne===void 0&&(V==="instanceMatrix"&&I.instanceMatrix&&(ne=I.instanceMatrix),V==="instanceColor"&&I.instanceColor&&(ne=I.instanceColor)),be===void 0||be.attribute!==ne||ne&&be.data!==ne.data)return!0;G++}return s.attributesNum!==G||s.index!==B}function p(I,U,P,B){let j={},q=U.attributes,G=0,J=P.getAttributes();for(let V in J)if(J[V].location>=0){let be=q[V];be===void 0&&(V==="instanceMatrix"&&I.instanceMatrix&&(be=I.instanceMatrix),V==="instanceColor"&&I.instanceColor&&(be=I.instanceColor));let ne={};ne.attribute=be,be&&be.data&&(ne.data=be.data),j[V]=ne,G++}s.attributes=j,s.attributesNum=G,s.index=B}function x(){let I=s.newAttributes;for(let U=0,P=I.length;U<P;U++)I[U]=0}function g(I){m(I,0)}function m(I,U){let P=s.newAttributes,B=s.enabledAttributes,j=s.attributeDivisors;P[I]=1,B[I]===0&&(i.enableVertexAttribArray(I),B[I]=1),j[I]!==U&&(i.vertexAttribDivisor(I,U),j[I]=U)}function T(){let I=s.newAttributes,U=s.enabledAttributes;for(let P=0,B=U.length;P<B;P++)U[P]!==I[P]&&(i.disableVertexAttribArray(P),U[P]=0)}function k(I,U,P,B,j,q,G){G===!0?i.vertexAttribIPointer(I,U,P,j,q):i.vertexAttribPointer(I,U,P,B,j,q)}function w(I,U,P,B){x();let j=B.attributes,q=P.getAttributes(),G=U.defaultAttributeValues;for(let J in q){let V=q[J];if(V.location>=0){let Z=j[J];if(Z===void 0&&(J==="instanceMatrix"&&I.instanceMatrix&&(Z=I.instanceMatrix),J==="instanceColor"&&I.instanceColor&&(Z=I.instanceColor)),Z!==void 0){let be=Z.normalized,ne=Z.itemSize,Ne=e.get(Z);if(Ne===void 0)continue;let W=Ne.buffer,he=Ne.type,ve=Ne.bytesPerElement,Le=he===i.INT||he===i.UNSIGNED_INT||Z.gpuType===Ru;if(Z.isInterleavedBufferAttribute){let fe=Z.data,We=fe.isInterleavedBuffer===!0?fe.stride:fe.itemSize,Nt=Z.offset;if(fe.isInstancedInterleavedBuffer||fe.isInstancedBufferAttribute){for(let Ue=0;Ue<V.locationSize;Ue++)m(V.location+Ue,fe.meshPerAttribute);I.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let Ue=0;Ue<V.locationSize;Ue++)g(V.location+Ue);i.bindBuffer(i.ARRAY_BUFFER,W);for(let Ue=0;Ue<V.locationSize;Ue++)k(V.location+Ue,ne/V.locationSize,he,be,We*ve,(Nt+ne/V.locationSize*Ue)*ve,Le)}else{if(Z.isInstancedBufferAttribute){for(let fe=0;fe<V.locationSize;fe++)m(V.location+fe,Z.meshPerAttribute);I.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let fe=0;fe<V.locationSize;fe++)g(V.location+fe);i.bindBuffer(i.ARRAY_BUFFER,W);for(let fe=0;fe<V.locationSize;fe++)k(V.location+fe,ne/V.locationSize,he,be,ne*ve,ne/V.locationSize*fe*ve,Le)}}else if(G!==void 0){let be=G[J];if(be!==void 0)switch(be.length){case 2:i.vertexAttrib2fv(V.location,be);break;case 3:i.vertexAttrib3fv(V.location,be);break;case 4:i.vertexAttrib4fv(V.location,be);break;default:i.vertexAttrib1fv(V.location,be)}}}}T()}function v(){R();for(let I in n){let U=n[I];for(let P in U){let B=U[P];for(let j in B){let q=B[j];for(let G in q)c(q[G].object),delete q[G];delete B[j]}}delete n[I]}}function S(I){if(n[I.id]===void 0)return;let U=n[I.id];for(let P in U){let B=U[P];for(let j in B){let q=B[j];for(let G in q)c(q[G].object),delete q[G];delete B[j]}}delete n[I.id]}function b(I){for(let U in n){let P=n[U];for(let B in P){let j=P[B];if(j[I.id]===void 0)continue;let q=j[I.id];for(let G in q)c(q[G].object),delete q[G];delete j[I.id]}}}function _(I){for(let U in n){let P=n[U],B=I.isInstancedMesh===!0?I.id:0,j=P[B];if(j!==void 0){for(let q in j){let G=j[q];for(let J in G)c(G[J].object),delete G[J];delete j[q]}delete P[B],Object.keys(P).length===0&&delete n[U]}}}function R(){E(),r=!0,s!==a&&(s=a,u(s.object))}function E(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:o,reset:R,resetDefaultState:E,dispose:v,releaseStatesOfGeometry:S,releaseStatesOfObject:_,releaseStatesOfProgram:b,initAttributes:x,enableAttribute:g,disableUnusedAttributes:T}}function pT(i,e,t){let n;function a(l){n=l}function s(l,u){i.drawArrays(n,l,u),t.update(u,n,1)}function r(l,u,c){c!==0&&(i.drawArraysInstanced(n,l,u,c),t.update(u,n,c))}function o(l,u,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,c);let d=0;for(let f=0;f<c;f++)d+=u[f];t.update(d,n,1)}this.setMode=a,this.render=s,this.renderInstances=r,this.renderMultiDraw=o}function mT(i,e,t,n){let a;function s(){if(a!==void 0)return a;if(e.has("EXT_texture_filter_anisotropic")===!0){let b=e.get("EXT_texture_filter_anisotropic");a=i.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function r(b){return!(b!==Zn&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(b){let _=b===gi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(b!==kn&&b!==ln&&!_&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(b){if(b==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=t.precision!==void 0?t.precision:"highp",c=l(u);c!==u&&(Re("WebGLRenderer:",u,"not supported, using",c,"instead."),u=c);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&Re("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&Re("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),T=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),k=i.getParameter(i.MAX_VARYING_VECTORS),w=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),v=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:u,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:T,maxVaryings:k,maxFragmentUniforms:w,maxSamples:v,samples:S}}function gT(i){let e=this,t=null,n=0,a=!1,s=!1,r=new fi,o=new He,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||n!==0||a;return a=d,n=h.length,f},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,d){t=c(h,d,0)},this.setState=function(h,d,f){let p=h.clippingPlanes,x=h.clipIntersection,g=h.clipShadows,m=i.get(h);if(!a||p===null||p.length===0||s&&!g)s?c(null):u();else{let T=s?0:n,k=T*4,w=m.clippingState||null;l.value=w,w=c(p,d,k,f);for(let v=0;v!==k;++v)w[v]=t[v];m.clippingState=w,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=T}};function u(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function c(h,d,f,p){let x=h!==null?h.length:0,g=null;if(x!==0){if(g=l.value,p!==!0||g===null){let m=f+x*4,T=d.matrixWorldInverse;o.getNormalMatrix(T),(g===null||g.length<m)&&(g=new Float32Array(m));for(let k=0,w=f;k!==x;++k,w+=4)r.copy(h[k]).applyMatrix4(T,o),r.normal.toArray(g,w),g[w+3]=r.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}var D0=256,bT=3,xT=20,tb=256,nb=16,_T=3,vT=new D,yT=new Ce,_c=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new bc(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,a=100,s={}){let{size:r=256,position:o=vT}=s,l=this._renderer;this._setSize(r);let u=this._allocateTarget(),c=this._getSourceTarget(!0);t>0&&(c.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(yT));let g=new $s(n,a,c);return g.position.copy(o),g.update(l,e),l.autoClear=h,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,e.background=x,t>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(u,t)),this._applyPMREM(u),u}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(D0,Ro(e))}_fromTexture(e,t){e.mapping===sa||e.mapping===Ma?this._setSize(e.image.length===0?D0:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=xc(e,!1,!1),n=Math.log2(e)-bT;for(let a=0;a<=n;a++)t.texture.mipmaps.push({width:e>>a,height:e>>a});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=xc(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=MT(),this._integrationMaterial=ST());let t=this._cubeSize,n=e.texture.mipmaps.length-1,a=this._ggxMaterial.uniforms;a.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/nb);for(let r=0;r<=n;r++){let o=i.lodToRoughness(r,n);if(r>n-_T)s.roughness.value=o,this._cubeMapGenerator.render(e,r,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(tb*Math.pow(o,4)))+.5:0;a.roughness.value=o,a.lodBias.value=l,this._cubeMapGenerator.render(e,r,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=TT());let n=this._blurMaterial,a=n.uniforms,s=this._sourceTarget;a.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,a.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,n),a.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,n)}};function MT(){return nr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${tb}u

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
	`)}function ST(){return nr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:nb}},`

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
	`)}function TT(){return nr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${xT}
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
	`)}function wT(i){let e=new WeakMap,t=new WeakMap,n=null;function a(d,f=!1){return d==null?null:f?r(d):s(d)}function s(d){if(d&&d.isTexture){let f=d.mapping;if(f===xo||f===_o)if(e.has(d)){let p=e.get(d).texture;return o(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let x=new Io(p.height);return x.fromEquirectangularTexture(i,d),e.set(d,x),d.addEventListener("dispose",u),o(x.texture,d.mapping)}else return null}}return d}function r(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===xo||f===_o,x=f===sa||f===Ma;if(p||x){let g=t.get(d),m=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return n===null&&(n=new _c(i)),g=p?n.fromEquirectangular(d,g):n.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),g.texture;if(g!==void 0)return g.texture;{let T=d.image;return p&&T&&T.height>0||x&&T&&l(T)?(n===null&&(n=new _c(i)),g=p?n.fromEquirectangular(d):n.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),d.addEventListener("dispose",c),g.texture):null}}}return d}function o(d,f){return f===xo?d.mapping=sa:f===_o&&(d.mapping=Ma),d}function l(d){let f=0,p=6;for(let x=0;x<p;x++)d[x]!==void 0&&f++;return f===p}function u(d){let f=d.target;f.removeEventListener("dispose",u);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function c(d){let f=d.target;f.removeEventListener("dispose",c);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:a,dispose:h}}function AT(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let a=i.getExtension(n);return e[n]=a,a}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let a=t(n);return a===null&&Yn("WebGLRenderer: "+n+" extension not supported."),a}}}function kT(i,e,t,n){let a={},s=new WeakMap,r=new FinalizationRegistry(p=>delete a[p]);function o(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let g in p.attributes)e.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete a[p.id],r.unregister(p);let x=s.get(p);x&&(e.remove(x),s.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function u(p,x){return a[x.id]!==void 0||(x.addEventListener("dispose",o),a[x.id]=new WeakRef(x),r.register(x,x.id,x),t.memory.geometries++),x}function c(p){let x=p.attributes;for(let g in x)e.update(x[g],i.ARRAY_BUFFER)}function h(p){let x=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let T=x!==null?x.count:g.count-1,k=g.count>=65535?zs:Fs,w=new k(Math.ceil(T/3)*6,1),v=w.array;if(x!==null){let b=x.array;m=x.version;for(let _=0,R=0;_<T;_+=3){let E=b[_+0],I=b[_+1],U=b[_+2];v[R++]=E,v[R++]=I,v[R++]=I,v[R++]=U,v[R++]=U,v[R++]=E}}else{m=g.version;for(let b=0,_=0;b<T;b+=3){let R=b+0,E=b+1,I=b+2;v[_++]=R,v[_++]=E,v[_++]=E,v[_++]=I,v[_++]=I,v[_++]=R}}w.version=m;let S=s.get(p);S&&e.remove(S),s.set(p,w)}function d(p){let x=s.get(p);if(x){let g=p.index;g!==null&&x.version<g.version&&h(p)}else h(p);return s.get(p)}function f(){for(let p in a){let x=a[p].deref();x!==void 0&&l(x)}}return{get:u,update:c,getWireframeAttribute:d,dispose:f}}function ET(i,e,t){let n;function a(h){n=h}let s,r;function o(h){s=h.type,r=h.bytesPerElement}function l(h,d){i.drawElements(n,d,s,h*r),t.update(d,n,1)}function u(h,d,f){f!==0&&(i.drawElementsInstanced(n,d,s,h*r,f),t.update(d,n,f))}function c(h,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,s,h,0,f);let x=0;for(let g=0;g<f;g++)x+=d[g];t.update(x,n,1)}this.setMode=a,this.setIndex=o,this.render=l,this.renderInstances=u,this.renderMultiDraw=c}function RT(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,r,o){switch(t.calls++,r){case i.TRIANGLES:t.triangles+=o*(s/3);break;case i.LINES:t.lines+=o*(s/2);break;case i.LINE_STRIP:t.lines+=o*(s-1);break;case i.LINE_LOOP:t.lines+=o*s;break;case i.POINTS:t.points+=o*s;break;default:Fe("WebGLInfo: Unknown draw mode:",r);break}}function a(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:a,update:n}}function CT(i,e,t){let n=new WeakMap,a=new et;function s(r,o,l){let u=r.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=c!==void 0?c.length:0,d=n.get(o);if(d===void 0||d.count!==h){let R=function(){b.dispose(),n.delete(o),o.removeEventListener("dispose",R)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],T=o.morphAttributes.color||[],k=0;f===!0&&(k=1),p===!0&&(k=2),x===!0&&(k=3);let w=o.attributes.position.count*k,v=1;w>e.maxTextureSize&&(v=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);let S=new Float32Array(w*v*4*h),b=new Kr(S,w,v,h);b.type=ln,b.needsUpdate=!0;let _=k*4;for(let E=0;E<h;E++){let I=g[E],U=m[E],P=T[E],B=w*v*4*E;for(let j=0;j<I.count;j++){let q=j*_;f===!0&&(a.fromBufferAttribute(I,j),S[B+q+0]=a.x,S[B+q+1]=a.y,S[B+q+2]=a.z,S[B+q+3]=0),p===!0&&(a.fromBufferAttribute(U,j),S[B+q+4]=a.x,S[B+q+5]=a.y,S[B+q+6]=a.z,S[B+q+7]=0),x===!0&&(a.fromBufferAttribute(P,j),S[B+q+8]=a.x,S[B+q+9]=a.y,S[B+q+10]=a.z,S[B+q+11]=P.itemSize===4?a.w:1)}}d={count:h,texture:b,size:new Ge(w,v)},n.set(o,d),o.addEventListener("dispose",R)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",r.morphTexture,t);else{let f=0;for(let x=0;x<u.length;x++)f+=u[x];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",u)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:s}}function PT(i,e,t,n,a){let s=new WeakMap;function r(u){let c=a.render.frame,h=u.geometry,d=e.get(u,h);if(s.get(d)!==c&&(e.update(d),s.set(d,c)),u.isInstancedMesh&&(u.hasEventListener("dispose",l)===!1&&u.addEventListener("dispose",l),s.get(u)!==c&&(t.update(u.instanceMatrix,i.ARRAY_BUFFER),u.instanceColor!==null&&t.update(u.instanceColor,i.ARRAY_BUFFER),s.set(u,c))),u.isSkinnedMesh){let f=u.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return d}function o(){s=new WeakMap}function l(u){let c=u.target;c.removeEventListener("dispose",l),n.releaseStatesOfObject(c),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var IT={[Od]:"LINEAR_TONE_MAPPING",[Fd]:"REINHARD_TONE_MAPPING",[zd]:"CINEON_TONE_MAPPING",[Gd]:"ACES_FILMIC_TONE_MAPPING",[jd]:"AGX_TONE_MAPPING",[Vd]:"NEUTRAL_TONE_MAPPING",[Hd]:"CUSTOM_TONE_MAPPING"};function LT(i,e,t,n,a,s){let r=new gn(e,t,{type:i,depthBuffer:a,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,u=null,c=new Ot;c.setAttribute("position",new Mt([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new Mt([0,2,0,0,2,0],2));let h=new pu({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new ot(c,h),f=new na(-1,1,1,-1,0,1),p=null,x=null,g=!1,m,T=null,k=[],w=!1,v=performance.now();this.setSize=function(S,b){r.setSize(S,b),o!==null&&o.setSize(S,b),l!==null&&l.setSize(S,b);for(let _=0;_<k.length;_++){let R=k[_];R.setSize&&R.setSize(S,b)}},this.setEffects=function(S){k=S,w=k.length>0&&k[0].isRenderPass===!0;let b=r.width,_=r.height;k.length>0&&o===null&&(o=new gn(b,_,{type:gi,depthBuffer:!1,stencilBuffer:!1}),l=new gn(b,_,{type:gi,depthBuffer:!1,stencilBuffer:!1}));let R=a===!0&&k.some(E=>E.needsDepthTexture===!0);R!==(r.depthTexture!==null)&&(R===!0&&u===null&&(u=new Yi(b,_),s===!0&&(u.format=Ci,u.type=ns)),r.dispose(),r.depthTexture=R?u:null,r.resolveDepthBuffer=R,r.storeMultisampledDepthBuffer=R);for(let E=0;E<k.length;E++){let I=k[E];I.setSize&&I.setSize(b,_),R&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(u)}},this.begin=function(S,b){if(g||S.toneMapping===Ei&&k.length===0)return!1;if(T=b,b!==null){let _=b.width,R=b.height;(r.width!==_||r.height!==R)&&this.setSize(_,R)}return w===!1&&S.setRenderTarget(r),m=S.toneMapping,S.toneMapping=Ei,!0},this.hasRenderPass=function(){return w},this.end=function(S){S.toneMapping=m,g=!0;let b=performance.now(),_=(b-v)/1e3;v=b;let R=r,E=o;for(let I=0;I<k.length;I++){let U=k[I];U.enabled!==!1&&(U.render(S,E,R,_),U.needsSwap!==!1&&(R=E,E=E===o?l:o))}if(p!==S.outputColorSpace||x!==S.toneMapping){p=S.outputColorSpace,x=S.toneMapping,h.defines={},$e.getTransfer(p)===rt&&(h.defines.SRGB_TRANSFER="");let I=IT[x];I&&(h.defines[I]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=R.texture,S.setRenderTarget(T),S.render(d,f),T=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){r.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u!==null&&u.dispose(),c.dispose(),h.dispose()}}var ib=new Lt,ab=new Yi(1,1),sb=new no(1),rb=new Kr,ob=new cu,lb=new eo,U0=[],B0=[],O0=new Float32Array(16),F0=new Float32Array(9),z0=new Float32Array(4);function ir(i,e,t){let n=i[0];if(n<=0||n>0)return i;let a=e*t,s=U0[a];if(s===void 0&&(s=new Float32Array(a),U0[a]=s),e!==0){n.toArray(s,0);for(let r=1,o=0;r!==e;++r)o+=t,i[r].toArray(s,o)}return s}function Vt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Wt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function yc(i,e){let t=B0[e];t===void 0&&(t=new Int32Array(e),B0[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function NT(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function DT(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;i.uniform2fv(this.addr,e),Wt(t,e)}}function UT(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Vt(t,e))return;i.uniform3fv(this.addr,e),Wt(t,e)}}function BT(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;i.uniform4fv(this.addr,e),Wt(t,e)}}function OT(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Vt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Wt(t,e)}else{if(Vt(t,n))return;z0.set(n),i.uniformMatrix2fv(this.addr,!1,z0),Wt(t,n)}}function FT(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Vt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Wt(t,e)}else{if(Vt(t,n))return;F0.set(n),i.uniformMatrix3fv(this.addr,!1,F0),Wt(t,n)}}function zT(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Vt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Wt(t,e)}else{if(Vt(t,n))return;O0.set(n),i.uniformMatrix4fv(this.addr,!1,O0),Wt(t,n)}}function GT(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function HT(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;i.uniform2iv(this.addr,e),Wt(t,e)}}function jT(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Vt(t,e))return;i.uniform3iv(this.addr,e),Wt(t,e)}}function VT(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;i.uniform4iv(this.addr,e),Wt(t,e)}}function WT(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function KT(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;i.uniform2uiv(this.addr,e),Wt(t,e)}}function XT(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Vt(t,e))return;i.uniform3uiv(this.addr,e),Wt(t,e)}}function qT(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;i.uniform4uiv(this.addr,e),Wt(t,e)}}function Mc(i){return i.version===0&&(i.compareFunction=tf,i.needsUpdate=!0),i}function $T(i,e,t){let n=this.cache,a=t.allocateTextureUnit();n[0]!==a&&(i.uniform1i(this.addr,a),n[0]=a);let s;this.type===i.SAMPLER_2D_SHADOW?s=Mc(ab):s=ib,t.setTexture2D(e||s,a)}function YT(i,e,t){let n=this.cache,a=t.allocateTextureUnit();n[0]!==a&&(i.uniform1i(this.addr,a),n[0]=a),t.setTexture3D(e||ob,a)}function JT(i,e,t){let n=this.cache,a=t.allocateTextureUnit();n[0]!==a&&(i.uniform1i(this.addr,a),n[0]=a);let s;this.type===i.SAMPLER_CUBE_SHADOW?s=Mc(sb):s=lb,t.setTextureCube(e||s,a)}function ZT(i,e,t){let n=this.cache,a=t.allocateTextureUnit();n[0]!==a&&(i.uniform1i(this.addr,a),n[0]=a),t.setTexture2DArray(e||rb,a)}function QT(i){switch(i){case 5126:return NT;case 35664:return DT;case 35665:return UT;case 35666:return BT;case 35674:return OT;case 35675:return FT;case 35676:return zT;case 5124:case 35670:return GT;case 35667:case 35671:return HT;case 35668:case 35672:return jT;case 35669:case 35673:return VT;case 5125:return WT;case 36294:return KT;case 36295:return XT;case 36296:return qT;case 35678:case 36198:case 36298:case 36306:case 35682:return $T;case 35679:case 36299:case 36307:return YT;case 35680:case 36300:case 36308:case 36293:return JT;case 36289:case 36303:case 36311:case 36292:return ZT}}function ew(i,e){i.uniform1fv(this.addr,e)}function tw(i,e){let t=ir(e,this.size,2);i.uniform2fv(this.addr,t)}function nw(i,e){let t=ir(e,this.size,3);i.uniform3fv(this.addr,t)}function iw(i,e){let t=ir(e,this.size,4);i.uniform4fv(this.addr,t)}function aw(i,e){let t=ir(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function sw(i,e){let t=ir(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function rw(i,e){let t=ir(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function ow(i,e){i.uniform1iv(this.addr,e)}function lw(i,e){i.uniform2iv(this.addr,e)}function uw(i,e){i.uniform3iv(this.addr,e)}function cw(i,e){i.uniform4iv(this.addr,e)}function hw(i,e){i.uniform1uiv(this.addr,e)}function dw(i,e){i.uniform2uiv(this.addr,e)}function fw(i,e){i.uniform3uiv(this.addr,e)}function pw(i,e){i.uniform4uiv(this.addr,e)}function mw(i,e,t){let n=this.cache,a=e.length,s=yc(t,a);Vt(n,s)||(i.uniform1iv(this.addr,s),Wt(n,s));let r;this.type===i.SAMPLER_2D_SHADOW?r=Mc(ab):r=ib;for(let o=0;o!==a;++o)t.setTexture2D(e[o]||r,s[o])}function gw(i,e,t){let n=this.cache,a=e.length,s=yc(t,a);Vt(n,s)||(i.uniform1iv(this.addr,s),Wt(n,s));for(let r=0;r!==a;++r)t.setTexture3D(e[r]||ob,s[r])}function bw(i,e,t){let n=this.cache,a=e.length,s=yc(t,a);Vt(n,s)||(i.uniform1iv(this.addr,s),Wt(n,s));let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Mc(sb):r=lb;for(let o=0;o!==a;++o)t.setTextureCube(e[o]||r,s[o])}function xw(i,e,t){let n=this.cache,a=e.length,s=yc(t,a);Vt(n,s)||(i.uniform1iv(this.addr,s),Wt(n,s));for(let r=0;r!==a;++r)t.setTexture2DArray(e[r]||rb,s[r])}function _w(i){switch(i){case 5126:return ew;case 35664:return tw;case 35665:return nw;case 35666:return iw;case 35674:return aw;case 35675:return sw;case 35676:return rw;case 5124:case 35670:return ow;case 35667:case 35671:return lw;case 35668:case 35672:return uw;case 35669:case 35673:return cw;case 5125:return hw;case 36294:return dw;case 36295:return fw;case 36296:return pw;case 35678:case 36198:case 36298:case 36306:case 35682:return mw;case 35679:case 36299:case 36307:return gw;case 35680:case 36300:case 36308:case 36293:return bw;case 36289:case 36303:case 36311:case 36292:return xw}}var vf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=QT(t.type)}},yf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=_w(t.type)}},Mf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let a=this.seq;for(let s=0,r=a.length;s!==r;++s){let o=a[s];o.setValue(e,t[o.id],n)}}},bf=/(\w+)(\])?(\[|\.)?/g;function G0(i,e){i.seq.push(e),i.map[e.id]=e}function vw(i,e,t){let n=i.name,a=n.length;for(bf.lastIndex=0;;){let s=bf.exec(n),r=bf.lastIndex,o=s[1],l=s[2]==="]",u=s[3];if(l&&(o=o|0),u===void 0||u==="["&&r+2===a){G0(t,u===void 0?new vf(o,i,e):new yf(o,i,e));break}else{let h=t.map[o];h===void 0&&(h=new Mf(o),G0(t,h)),t=h}}}var tr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let o=e.getActiveUniform(t,r),l=e.getUniformLocation(t,o.name);vw(o,l,this)}let a=[],s=[];for(let r of this.seq)r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW?a.push(r):s.push(r);a.length>0&&(this.seq=a.concat(s))}setValue(e,t,n,a){let s=this.map[t];s!==void 0&&s.setValue(e,n,a)}setOptional(e,t,n){let a=t[n];a!==void 0&&this.setValue(e,n,a)}static upload(e,t,n,a){for(let s=0,r=t.length;s!==r;++s){let o=t[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,a)}}static seqWithValue(e,t){let n=[];for(let a=0,s=e.length;a!==s;++a){let r=e[a];r.id in t&&n.push(r)}return n}};function H0(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var yw=37297,Mw=0;function Sw(i,e){let t=i.split(`
`),n=[],a=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let r=a;r<s;r++){let o=r+1;n.push(`${o===e?">":" "} ${o}: ${t[r]}`)}return n.join(`
`)}var j0=new He;function Tw(i){$e._getMatrix(j0,$e.workingColorSpace,i);let e=`mat3( ${j0.elements.map(t=>t.toFixed(4))} )`;switch($e.getTransfer(i)){case Vr:return[e,"LinearTransferOETF"];case rt:return[e,"sRGBTransferOETF"];default:return Re("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function V0(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+Sw(i.getShaderSource(e),o)}else return s}function ww(i,e){let t=Tw(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Aw={[Od]:"Linear",[Fd]:"Reinhard",[zd]:"Cineon",[Gd]:"ACESFilmic",[jd]:"AgX",[Vd]:"Neutral",[Hd]:"Custom"};function kw(i,e){let t=Aw[e];return t===void 0?(Re("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var gc=new D;function Ew(){$e.getLuminanceCoefficients(gc);let i=gc.x.toFixed(4),e=gc.y.toFixed(4),t=gc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Rw(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Po).join(`
`)}function Cw(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Pw(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let a=0;a<n;a++){let s=i.getActiveAttrib(e,a),r=s.name,o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),t[r]={type:s.type,location:i.getAttribLocation(e,r),locationSize:o}}return t}function Po(i){return i!==""}function W0(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function K0(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Iw=/^[ \t]*#include +<([\w\d./]+)>/gm;function Sf(i){return i.replace(Iw,Lw)}function Lw(i,e){let t=qe[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Sf(t)}var Nw=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function X0(i){return i.replace(Nw,Dw)}function Dw(i,e,t,n){let a="";for(let s=parseInt(e);s<parseInt(t);s++)a+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return a}function q0(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var Uw={[bo]:"SHADOWMAP_TYPE_PCF",[Js]:"SHADOWMAP_TYPE_VSM"};function Bw(i){return Uw[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Ow={[Ma]:"ENVMAP_MODE_REFRACTION"};function Fw(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Ow[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var zw={[ku]:"ENVMAP_BLENDING_MULTIPLY",[u0]:"ENVMAP_BLENDING_MIX",[c0]:"ENVMAP_BLENDING_ADD"};function Gw(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":zw[i.combine]||"ENVMAP_BLENDING_NONE"}function Hw(i,e,t,n){let a=i.getContext(),s=t.defines,r=t.vertexShader,o=t.fragmentShader,l=Bw(t),u=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=Fw(t),h=Gw(t),d=Rw(t),f=Cw(s),p=a.createProgram(),x,g,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Po).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Po).join(`
`),g.length>0&&(g+=`
`)):(x=[q0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Po).join(`
`),g=[q0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ei?"#define TONE_MAPPING":"",t.toneMapping!==Ei?qe.tonemapping_pars_fragment:"",t.toneMapping!==Ei?kw("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",qe.colorspace_pars_fragment,ww("linearToOutputTexel",t.outputColorSpace),Ew(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Po).join(`
`)),r=Sf(r),r=W0(r,t),r=K0(r,t),o=Sf(o),o=W0(o,t),o=K0(o,t),r=X0(r),o=X0(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",t.glslVersion===af?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===af?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let T=m+x+r,k=m+g+o,w=H0(a,a.VERTEX_SHADER,T),v=H0(a,a.FRAGMENT_SHADER,k);a.attachShader(p,w),a.attachShader(p,v),t.index0AttributeName!==void 0?a.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&a.bindAttribLocation(p,0,"position"),a.linkProgram(p);function S(E){if(i.debug.checkShaderErrors){let I=a.getProgramInfoLog(p)||"",U=a.getShaderInfoLog(w)||"",P=a.getShaderInfoLog(v)||"",B=I.trim(),j=U.trim(),q=P.trim(),G=!0,J=!0;if(a.getProgramParameter(p,a.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(a,p,w,v);else{let V=V0(a,w,"vertex"),Z=V0(a,v,"fragment");Fe("WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(p,a.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+B+`
`+V+`
`+Z)}else B!==""?Re("WebGLProgram: Program Info Log:",B):(j===""||q==="")&&(J=!1);J&&(E.diagnostics={runnable:G,programLog:B,vertexShader:{log:j,prefix:x},fragmentShader:{log:q,prefix:g}})}a.deleteShader(w),a.deleteShader(v),b=new tr(a,p),_=Pw(a,p)}let b;this.getUniforms=function(){return b===void 0&&S(this),b};let _;this.getAttributes=function(){return _===void 0&&S(this),_};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=a.getProgramParameter(p,yw)),R},this.destroy=function(){n.releaseStatesOfProgram(this),a.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Mw++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=w,this.fragmentShader=v,this}var jw=0,Tf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let a=this._getShaderCacheForMaterial(e);return a.has(t)===!1&&(a.add(t),t.usedTimes++),a.has(n)===!1&&(a.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new wf(e),t.set(e,n)),n}},wf=class{constructor(e){this.id=jw++,this.code=e,this.usedTimes=0}};function Vw(i){return i===Sa||i===wo||i===Ao}function Ww(i,e,t,n,a,s){let r=new Xr,o=new Tf,l=new Set,u=[],c=new Map,h=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(b){return l.add(b),b===0?"uv":`uv${b}`}function p(b,_,R,E,I,U){let P=E.fog,B=I.geometry,j=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?E.environment:null,q=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap,G=e.get(b.envMap||j,q),J=d[b.type],V=n.precision;b.precision!==null&&(V=n.getMaxPrecision(b.precision),V!==b.precision&&Re("WebGLProgram.getParameters:",b.precision,"not supported, using",V,"instead."));let Z=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,be=Z!==void 0?Z.length:0,ne=0;B.morphAttributes.position!==void 0&&(ne=1),B.morphAttributes.normal!==void 0&&(ne=2),B.morphAttributes.color!==void 0&&(ne=3);let Ne,W,he,ve;if(J){let me=Li[J];Ne=me.vertexShader,W=me.fragmentShader}else{Ne=b.vertexShader,W=b.fragmentShader;let me=o.getVertexShaderStage(b),Xe=o.getFragmentShaderStage(b);o.update(b,me,Xe),he=me.id,ve=Xe.id}let Le=i.getRenderTarget(),fe=i.state.buffers.depth.getReversed(),We=I.isInstancedMesh===!0,Nt=I.isBatchedMesh===!0,Ue=!!b.map,ut=!!b.matcap,bt=!!G,tt=bt&&G.isPMREMTexture===!0,Jt=!!b.aoMap,kt=!!b.lightMap,jn=!!b.bumpMap&&b.wireframe===!1,xt=!!b.normalMap,ri=!!b.displacementMap,Zt=!!b.emissiveMap,Nn=!!b.metalnessMap,Vn=!!b.roughnessMap,Wn=b.anisotropy>0,N=b.clearcoat>0,Kn=b.diffuseRoughness>0,_t=b.dispersion>0,vt=b.retroreflectivity>0,oe=b.iridescence>0,zt=b.sheen>0,Be=b.transmission>0,Ve=Wn&&!!b.anisotropyMap,A=N&&!!b.clearcoatMap,y=N&&!!b.clearcoatNormalMap,O=N&&!!b.clearcoatRoughnessMap,Q=Kn&&!!b.diffuseRoughnessMap,Y=oe&&!!b.iridescenceMap,se=oe&&!!b.iridescenceThicknessMap,le=zt&&!!b.sheenColorMap,X=zt&&!!b.sheenRoughnessMap,$=!!b.specularMap,re=!!b.specularColorMap,ye=!!b.specularIntensityMap,C=Be&&!!b.transmissionMap,K=Be&&!!b.thicknessMap,ee=!!b.gradientMap,ie=!!b.alphaMap,de=b.alphaTest>0,pe=!!b.alphaHash,Oe=!!b.extensions,te=Ei;b.toneMapped&&(Le===null||Le.isXRRenderTarget===!0)&&(te=i.toneMapping);let Ke=tt?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,ke={shaderID:J,shaderType:b.type,shaderName:b.name,vertexShader:Ne,fragmentShader:W,defines:b.defines,customVertexShaderID:he,customFragmentShaderID:ve,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:V,batching:Nt,batchingColor:Nt&&I._colorsTexture!==null,instancing:We,instancingColor:We&&I.instanceColor!==null,instancingMorph:We&&I.morphTexture!==null,outputColorSpace:Le===null?i.outputColorSpace:Le.isXRRenderTarget===!0?Le.texture.colorSpace:$e.workingColorSpace,alphaToCoverage:!!b.alphaToCoverage,map:Ue,matcap:ut,envMap:bt,envMapMode:bt&&G.mapping,envMapPMREM:tt,envMapMaxLod:tt?Ke.length-1:null,envMapSize:tt?Ke[0].width:null,aoMap:Jt,lightMap:kt,bumpMap:jn,normalMap:xt,displacementMap:ri,emissiveMap:Zt,normalMapObjectSpace:xt&&b.normalMapType===b0,normalMapTangentSpace:xt&&b.normalMapType===Eo,packedNormalMap:xt&&b.normalMapType===Eo&&Vw(b.normalMap.format),metalnessMap:Nn,roughnessMap:Vn,anisotropy:Wn,anisotropyMap:Ve,clearcoat:N,clearcoatMap:A,clearcoatNormalMap:y,clearcoatRoughnessMap:O,diffuseRoughness:Kn,diffuseRoughnessMap:Q,dispersion:_t,retroreflection:vt,iridescence:oe,iridescenceMap:Y,iridescenceThicknessMap:se,sheen:zt,sheenColorMap:le,sheenRoughnessMap:X,specularMap:$,specularColorMap:re,specularIntensityMap:ye,transmission:Be,transmissionMap:C,thicknessMap:K,gradientMap:ee,opaque:b.transparent===!1&&b.blending===aa&&b.alphaToCoverage===!1,alphaMap:ie,alphaTest:de,alphaHash:pe,combine:b.combine,mapUv:Ue&&f(b.map.channel),aoMapUv:Jt&&f(b.aoMap.channel),lightMapUv:kt&&f(b.lightMap.channel),bumpMapUv:jn&&f(b.bumpMap.channel),normalMapUv:xt&&f(b.normalMap.channel),displacementMapUv:ri&&f(b.displacementMap.channel),emissiveMapUv:Zt&&f(b.emissiveMap.channel),metalnessMapUv:Nn&&f(b.metalnessMap.channel),roughnessMapUv:Vn&&f(b.roughnessMap.channel),anisotropyMapUv:Ve&&f(b.anisotropyMap.channel),clearcoatMapUv:A&&f(b.clearcoatMap.channel),clearcoatNormalMapUv:y&&f(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:O&&f(b.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Q&&f(b.diffuseRoughnessMap.channel),iridescenceMapUv:Y&&f(b.iridescenceMap.channel),iridescenceThicknessMapUv:se&&f(b.iridescenceThicknessMap.channel),sheenColorMapUv:le&&f(b.sheenColorMap.channel),sheenRoughnessMapUv:X&&f(b.sheenRoughnessMap.channel),specularMapUv:$&&f(b.specularMap.channel),specularColorMapUv:re&&f(b.specularColorMap.channel),specularIntensityMapUv:ye&&f(b.specularIntensityMap.channel),transmissionMapUv:C&&f(b.transmissionMap.channel),thicknessMapUv:K&&f(b.thicknessMap.channel),alphaMapUv:ie&&f(b.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(xt||Wn),vertexNormals:!!B.attributes.normal,vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!B.attributes.uv&&(Ue||ie),fog:!!P,useFog:b.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:b.wireframe===!1&&(b.flatShading===!0||B.attributes.normal===void 0&&xt===!1&&(b.isMeshLambertMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isMeshPhysicalMaterial)),sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:fe,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:B.attributes.position!==void 0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:be,morphTextureStride:ne,numSunLights:_.sun.length,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numSunLightShadows:_.sunShadowMap.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbeGrids:U.filter(me=>me.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:te,decodeVideoTexture:Ue&&b.map.isVideoTexture===!0&&$e.getTransfer(b.map.colorSpace)===rt,decodeVideoTextureEmissive:Zt&&b.emissiveMap.isVideoTexture===!0&&$e.getTransfer(b.emissiveMap.colorSpace)===rt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Jn,flipSided:b.side===vn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Oe&&b.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Oe&&b.extensions.multiDraw===!0||Nt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return ke.vertexUv1s=l.has(1),ke.vertexUv2s=l.has(2),ke.vertexUv3s=l.has(3),l.clear(),ke}function x(b){let _=[];if(b.shaderID?_.push(b.shaderID):(_.push(b.customVertexShaderID),_.push(b.customFragmentShaderID)),b.defines!==void 0)for(let R in b.defines)_.push(R),_.push(b.defines[R]);return b.isRawShaderMaterial===!1&&(g(_,b),m(_,b)),_.push(b.customProgramCacheKey),_.join()}function g(b,_){b.push(_.precision),b.push(_.outputColorSpace),b.push(_.envMapMode),b.push(_.envMapPMREM),b.push(_.envMapMaxLod),b.push(_.envMapSize),b.push(_.mapUv),b.push(_.alphaMapUv),b.push(_.lightMapUv),b.push(_.aoMapUv),b.push(_.bumpMapUv),b.push(_.normalMapUv),b.push(_.displacementMapUv),b.push(_.emissiveMapUv),b.push(_.metalnessMapUv),b.push(_.roughnessMapUv),b.push(_.anisotropyMapUv),b.push(_.clearcoatMapUv),b.push(_.clearcoatNormalMapUv),b.push(_.clearcoatRoughnessMapUv),b.push(_.diffuseRoughnessMapUv),b.push(_.iridescenceMapUv),b.push(_.iridescenceThicknessMapUv),b.push(_.sheenColorMapUv),b.push(_.sheenRoughnessMapUv),b.push(_.specularMapUv),b.push(_.specularColorMapUv),b.push(_.specularIntensityMapUv),b.push(_.transmissionMapUv),b.push(_.thicknessMapUv),b.push(_.combine),b.push(_.fogExp2),b.push(_.sizeAttenuation),b.push(_.morphTargetsCount),b.push(_.numSunLights),b.push(_.numDirLights),b.push(_.numPointLights),b.push(_.numSpotLights),b.push(_.numSpotLightMaps),b.push(_.numHemiLights),b.push(_.numRectAreaLights),b.push(_.numSunLightShadows),b.push(_.numDirLightShadows),b.push(_.numPointLightShadows),b.push(_.numSpotLightShadows),b.push(_.numSpotLightShadowsWithMaps),b.push(_.numLightProbeGrids),b.push(_.shadowMapType),b.push(_.toneMapping),b.push(_.numClippingPlanes),b.push(_.numClipIntersection),b.push(_.depthPacking)}function m(b,_){r.disableAll(),_.instancing&&r.enable(0),_.instancingColor&&r.enable(1),_.instancingMorph&&r.enable(2),_.matcap&&r.enable(3),_.envMap&&r.enable(4),_.normalMapObjectSpace&&r.enable(5),_.normalMapTangentSpace&&r.enable(6),_.clearcoat&&r.enable(7),_.iridescence&&r.enable(8),_.alphaTest&&r.enable(9),_.vertexColors&&r.enable(10),_.vertexAlphas&&r.enable(11),_.vertexUv1s&&r.enable(12),_.vertexUv2s&&r.enable(13),_.vertexUv3s&&r.enable(14),_.vertexTangents&&r.enable(15),_.anisotropy&&r.enable(16),_.alphaHash&&r.enable(17),_.batching&&r.enable(18),_.dispersion&&r.enable(19),_.retroreflection&&r.enable(24),_.diffuseRoughness&&r.enable(25),_.batchingColor&&r.enable(20),_.gradientMap&&r.enable(21),_.packedNormalMap&&r.enable(22),_.vertexNormals&&r.enable(23),b.push(r.mask),r.disableAll(),_.fog&&r.enable(0),_.useFog&&r.enable(1),_.flatShading&&r.enable(2),_.logarithmicDepthBuffer&&r.enable(3),_.reversedDepthBuffer&&r.enable(4),_.skinning&&r.enable(5),_.morphTargets&&r.enable(6),_.morphNormals&&r.enable(7),_.morphColors&&r.enable(8),_.premultipliedAlpha&&r.enable(9),_.shadowMapEnabled&&r.enable(10),_.doubleSided&&r.enable(11),_.flipSided&&r.enable(12),_.useDepthPacking&&r.enable(13),_.dithering&&r.enable(14),_.transmission&&r.enable(15),_.sheen&&r.enable(16),_.opaque&&r.enable(17),_.pointsUvs&&r.enable(18),_.decodeVideoTexture&&r.enable(19),_.decodeVideoTextureEmissive&&r.enable(20),_.alphaToCoverage&&r.enable(21),_.numLightProbeGrids>0&&r.enable(22),_.hasPositionAttribute&&r.enable(23),b.push(r.mask)}function T(b){let _=d[b.type],R;if(_){let E=Li[_];R=R0.clone(E.uniforms)}else R=b.uniforms;return R}function k(b,_){let R=c.get(_);return R!==void 0?++R.usedTimes:(R=new Hw(i,_,b,a),u.push(R),c.set(_,R)),R}function w(b){if(--b.usedTimes===0){let _=u.indexOf(b);u[_]=u[u.length-1],u.pop(),c.delete(b.cacheKey),b.destroy()}}function v(b){o.remove(b)}function S(){o.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:T,acquireProgram:k,releaseProgram:w,releaseShaderCache:v,programs:u,dispose:S}}function Kw(){let i=new WeakMap;function e(r){return i.has(r)}function t(r){let o=i.get(r);return o===void 0&&(o={},i.set(r,o)),o}function n(r){i.delete(r)}function a(r,o,l){i.get(r)[o]=l}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:a,dispose:s}}function Xw(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function $0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Y0(){let i=[],e=0,t=[],n=[],a=[];function s(){e=0,t.length=0,n.length=0,a.length=0}function r(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,p,x,g,m){let T=i[e];return T===void 0?(T={id:d.id,object:d,geometry:f,material:p,materialVariant:r(d),groupOrder:x,renderOrder:d.renderOrder,z:g,group:m},i[e]=T):(T.id=d.id,T.object=d,T.geometry=f,T.material=p,T.materialVariant=r(d),T.groupOrder=x,T.renderOrder=d.renderOrder,T.z=g,T.group=m),e++,T}function l(d,f,p,x,g,m,T){T.reversedDepth===!0&&(g=-g);let k=o(d,f,p,x,g,m);p.transmission>0?n.push(k):p.transparent===!0?a.push(k):t.push(k)}function u(d,f,p,x,g,m){let T=o(d,f,p,x,g,m);p.transmission>0?n.unshift(T):p.transparent===!0?a.unshift(T):t.unshift(T)}function c(d,f){t.length>1&&t.sort(d||Xw),n.length>1&&n.sort(f||$0),a.length>1&&a.sort(f||$0)}function h(){for(let d=e,f=i.length;d<f;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:a,init:s,push:l,unshift:u,finish:h,sort:c}}function qw(){let i=new WeakMap;function e(n,a){let s=i.get(n),r;return s===void 0?(r=new Y0,i.set(n,[r])):a>=s.length?(r=new Y0,s.push(r)):r=s[a],r}function t(){i=new WeakMap}return{get:e,dispose:t}}function $w(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new D,color:new Ce};break;case"SpotLight":t={position:new D,direction:new D,color:new Ce,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new Ce,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new Ce,groundColor:new Ce};break;case"RectAreaLight":t={color:new Ce,position:new D,halfWidth:new D,halfHeight:new D};break}return i[e.id]=t,t}}}function Yw(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Jw=0;function Zw(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Qw(i){let e=new $w,t=Yw(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},a=new D,s=new Pe,r=new Pe;function o(u){let c=0,h=0,d=0,f=0,p=0,x=0,g=0,m=0,T=0,k=0,w=0,v=0,S=0,b=0,_=0,R=0;u.sort(Zw);for(let I=0,U=u.length;I<U;I++){let P=u[I],B=P.color,j=P.intensity,q=P.distance,G=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Sa?G=P.shadow.map.texture:G=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)c+=B.r*j,h+=B.g*j,d+=B.b*j;else if(P.isSunLight){let J=e.get(P);if(J.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let V=P.shadow,Z=t.get(P);Z.shadowIntensity=V.intensity,Z.shadowBias=V.bias,Z.shadowNormalBias=V.normalBias,Z.shadowRadius=V.radius,Z.shadowMapSize.copy(V.mapSize).multiply(V.getFrameExtents()),n.sunShadow[p]=Z,n.sunShadowMap[p]=G;let be=V.getViewportCount();for(let ne=0;ne<be;ne++)n.sunShadowMatrix[x+ne]=V.getMatrix(ne),n.sunShadowCascade[x+ne]=V._cascadeData[ne];x+=be,p++}n.sun[f]=J,f++}else if(P.isDirectionalLight){let J=e.get(P);if(J.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let V=P.shadow,Z=t.get(P);Z.shadowIntensity=V.intensity,Z.shadowBias=V.bias,Z.shadowNormalBias=V.normalBias,Z.shadowRadius=V.radius,Z.shadowMapSize=V.mapSize,n.directionalShadow[g]=Z,n.directionalShadowMap[g]=G,n.directionalShadowMatrix[g]=P.shadow.matrix,v++}n.directional[g]=J,g++}else if(P.isSpotLight){let J=e.get(P);J.position.setFromMatrixPosition(P.matrixWorld),J.color.copy(B).multiplyScalar(j),J.distance=q,J.coneCos=Math.cos(P.angle),J.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),J.decay=P.decay,n.spot[T]=J;let V=P.shadow;if(P.map&&(n.spotLightMap[_]=P.map,_++,V.updateMatrices(P),P.castShadow&&R++),n.spotLightMatrix[T]=V.matrix,P.castShadow){let Z=t.get(P);Z.shadowIntensity=V.intensity,Z.shadowBias=V.bias,Z.shadowNormalBias=V.normalBias,Z.shadowRadius=V.radius,Z.shadowMapSize=V.mapSize,n.spotShadow[T]=Z,n.spotShadowMap[T]=G,b++}T++}else if(P.isRectAreaLight){let J=e.get(P);J.color.copy(B).multiplyScalar(j),J.halfWidth.set(P.width*.5,0,0),J.halfHeight.set(0,P.height*.5,0),n.rectArea[k]=J,k++}else if(P.isPointLight){let J=e.get(P);if(J.color.copy(P.color).multiplyScalar(P.intensity),J.distance=P.distance,J.decay=P.decay,P.castShadow){let V=P.shadow,Z=t.get(P);Z.shadowIntensity=V.intensity,Z.shadowBias=V.bias,Z.shadowNormalBias=V.normalBias,Z.shadowRadius=V.radius,Z.shadowMapSize=V.mapSize,Z.shadowCameraNear=V.camera.near,Z.shadowCameraFar=V.camera.far,n.pointShadow[m]=Z,n.pointShadowMap[m]=G,n.pointShadowMatrix[m]=P.shadow.matrix,S++}n.point[m]=J,m++}else if(P.isHemisphereLight){let J=e.get(P);J.skyColor.copy(P.color).multiplyScalar(j),J.groundColor.copy(P.groundColor).multiplyScalar(j),n.hemi[w]=J,w++}}k>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ge.LTC_FLOAT_1,n.rectAreaLTC2=ge.LTC_FLOAT_2):(n.rectAreaLTC1=ge.LTC_HALF_1,n.rectAreaLTC2=ge.LTC_HALF_2)),n.ambient[0]=c,n.ambient[1]=h,n.ambient[2]=d;let E=n.hash;(E.sunLength!==f||E.directionalLength!==g||E.pointLength!==m||E.spotLength!==T||E.rectAreaLength!==k||E.hemiLength!==w||E.numSunShadows!==p||E.numDirectionalShadows!==v||E.numPointShadows!==S||E.numSpotShadows!==b||E.numSpotMaps!==_)&&(n.sun.length=f,n.directional.length=g,n.spot.length=T,n.rectArea.length=k,n.point.length=m,n.hemi.length=w,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.directionalShadowMatrix.length=v,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=b,n.spotShadowMap.length=b,n.spotLightMatrix.length=b+_-R,n.spotLightMap.length=_,n.numSpotLightShadowsWithMaps=R,E.sunLength=f,E.directionalLength=g,E.pointLength=m,E.spotLength=T,E.rectAreaLength=k,E.hemiLength=w,E.numSunShadows=p,E.numDirectionalShadows=v,E.numPointShadows=S,E.numSpotShadows=b,E.numSpotMaps=_,n.version=Jw++)}function l(u,c){let h=0,d=0,f=0,p=0,x=0,g=0,m=c.matrixWorldInverse;for(let T=0,k=u.length;T<k;T++){let w=u[T];if(w.isSunLight){let v=n.sun[h];v.direction.setFromMatrixPosition(w.matrixWorld),v.direction.transformDirection(m),h++}else if(w.isDirectionalLight){let v=n.directional[d];v.direction.setFromMatrixPosition(w.matrixWorld),a.setFromMatrixPosition(w.target.matrixWorld),v.direction.sub(a),v.direction.transformDirection(m),d++}else if(w.isSpotLight){let v=n.spot[p];v.position.setFromMatrixPosition(w.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(w.matrixWorld),a.setFromMatrixPosition(w.target.matrixWorld),v.direction.sub(a),v.direction.transformDirection(m),p++}else if(w.isRectAreaLight){let v=n.rectArea[x];v.position.setFromMatrixPosition(w.matrixWorld),v.position.applyMatrix4(m),r.identity(),s.copy(w.matrixWorld),s.premultiply(m),r.extractRotation(s),v.halfWidth.set(w.width*.5,0,0),v.halfHeight.set(0,w.height*.5,0),v.halfWidth.applyMatrix4(r),v.halfHeight.applyMatrix4(r),x++}else if(w.isPointLight){let v=n.point[f];v.position.setFromMatrixPosition(w.matrixWorld),v.position.applyMatrix4(m),f++}else if(w.isHemisphereLight){let v=n.hemi[g];v.direction.setFromMatrixPosition(w.matrixWorld),v.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:n}}function J0(i){let e=new Qw(i),t=[],n=[],a=[];function s(h){c.camera=h,t.length=0,n.length=0,a.length=0}function r(h){h.isLightProbeGrid?a.push(h):t.push(h)}function o(h){n.push(h)}function l(){e.setup(t),a.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function u(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,lightProbeGridArray:a,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:c,setupLights:l,setupLightsView:u,pushLight:r,pushShadow:o}}function eA(i){let e=new WeakMap;function t(a,s=0){let r=e.get(a),o;return r===void 0?(o=new J0(i),e.set(a,[o])):s>=r.length?(o=new J0(i),r.push(o)):o=r[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var tA=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,nA=`uniform sampler2D shadow_pass;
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
}`,iA=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],aA=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],Z0=new Pe,Co=new D,xf=new D;function sA(i,e,t){let n=new _a,a=new Ge,s=new Ge,r=new et,o=new mu,l=new gu,u={},c=t.maxTextureSize,h={[ki]:vn,[vn]:ki,[Jn]:Jn},d=new jt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ge},radius:{value:4}},vertexShader:tA,fragmentShader:nA}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new Ot;p.setAttribute("position",new wt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ot(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=bo;let m=this.type;this.render=function(S,b,_){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;this.type===Vg&&(Re("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=bo);let R=i.getRenderTarget(),E=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),U=i.state;U.setBlending(Qa),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let P=m!==this.type;P&&b.traverse(function(B){B.material&&(Array.isArray(B.material)?B.material.forEach(j=>j.needsUpdate=!0):B.material.needsUpdate=!0)});for(let B=0,j=S.length;B<j;B++){let q=S[B],G=q.shadow;if(G===void 0){Re("WebGLShadowMap:",q,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;a.copy(G.mapSize);let J=G.getFrameExtents();a.multiply(J),s.copy(G.mapSize),(a.x>c||a.y>c)&&(a.x>c&&(s.x=Math.floor(c/J.x),a.x=s.x*J.x,G.mapSize.x=s.x),a.y>c&&(s.y=Math.floor(c/J.y),a.y=s.y*J.y,G.mapSize.y=s.y));let V=i.state.buffers.depth.getReversed();if(G.camera._reversedDepth=V,G.map===null||P===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===Js){if(q.isPointLight){Re("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new gn(a.x,a.y,{format:Sa,type:gi,minFilter:It,magFilter:It,generateMipmaps:!1}),G.map.texture.name=q.name+".shadowMap",G.map.depthTexture=new Yi(a.x,a.y,ln),G.map.depthTexture.name=q.name+".shadowMapDepth",G.map.depthTexture.format=Ti,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=pt,G.map.depthTexture.magFilter=pt}else q.isPointLight?(G.map=new Io(a.x),G.map.depthTexture=new no(a.x,mi)):(G.map=new gn(a.x,a.y),G.map.depthTexture=new Yi(a.x,a.y,mi)),G.map.depthTexture.name=q.name+".shadowMap",G.map.depthTexture.format=Ti,this.type===bo?(G.map.depthTexture.compareFunction=V?ef:Qd,G.map.depthTexture.minFilter=It,G.map.depthTexture.magFilter=It):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=pt,G.map.depthTexture.magFilter=pt);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==a.x||G.map.height!==a.y)&&G.map.setSize(a.x,a.y);let Z=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();q.isPointLight!==!0&&G.updateMatrices(q,_);let be=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:_.layers;for(let ne=0;ne<Z;ne++){let Ne=G.getCamera(ne);if(q.isPointLight){let W=G.camera,he=G.matrix,ve=q.distance||W.far;ve!==W.far&&(W.far=ve,W.updateProjectionMatrix()),Co.setFromMatrixPosition(q.matrixWorld),W.position.copy(Co),xf.copy(W.position),xf.add(iA[ne]),W.up.copy(aA[ne]),W.lookAt(xf),W.updateMatrixWorld(),he.makeTranslation(-Co.x,-Co.y,-Co.z),Z0.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),G._frustum.setFromProjectionMatrix(Z0,W.coordinateSystem,W.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)i.setRenderTarget(G.map,ne),i.clear();else{ne===0&&(i.setRenderTarget(G.map),i.clear());let W=G.getViewport(ne);r.set(s.x*W.x,s.y*W.y,s.x*W.z,s.y*W.w),U.viewport(r)}n=G.getFrustum(ne),w(b,_,Ne,q,be,this.type)}G.isPointLightShadow!==!0&&this.type===Js&&T(G,_),G.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(R,E,I)};function T(S,b){let _=e.update(x);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null?S.mapPass=new gn(a.x,a.y,{format:Sa,type:gi}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),d.uniforms.shadow_pass.value=S.map.depthTexture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(b,null,_,d,x,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(b,null,_,f,x,null)}function k(S,b,_,R){let E=null,I=_.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(I!==void 0)E=I;else if(E=_.isPointLight===!0?l:o,i.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){let U=E.uuid,P=b.uuid,B=u[U];B===void 0&&(B={},u[U]=B);let j=B[P];j===void 0&&(j=E.clone(),B[P]=j,b.addEventListener("dispose",v)),E=j}if(E.visible=b.visible,E.wireframe=b.wireframe,R===Js?E.side=b.shadowSide!==null?b.shadowSide:b.side:E.side=b.shadowSide!==null?b.shadowSide:h[b.side],E.alphaMap=b.alphaMap,E.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,E.map=b.map,E.clipShadows=b.clipShadows,E.clippingPlanes=b.clippingPlanes,E.clipIntersection=b.clipIntersection,E.displacementMap=b.displacementMap,E.displacementScale=b.displacementScale,E.displacementBias=b.displacementBias,E.wireframeLinewidth=b.wireframeLinewidth,E.linewidth=b.linewidth,_.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let U=i.properties.get(E);U.light=_}return E}function w(S,b,_,R,E,I){if(S.visible===!1)return;if(S.layers.test(E)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&I===Js)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,S.matrixWorld);let B=e.update(S),j=S.material;if(Array.isArray(j)){let q=B.groups;for(let G=0,J=q.length;G<J;G++){let V=q[G],Z=j[V.materialIndex];if(Z&&Z.visible){let be=k(S,Z,R,I);S.onBeforeShadow(i,S,b,_,B,be,V),i.renderBufferDirect(_,null,B,be,S,V),S.onAfterShadow(i,S,b,_,B,be,V)}}}else if(j.visible){let q=k(S,j,R,I);S.onBeforeShadow(i,S,b,_,B,q,null),i.renderBufferDirect(_,null,B,q,S,null),S.onAfterShadow(i,S,b,_,B,q,null)}}let P=S.children;for(let B=0,j=P.length;B<j;B++)w(P[B],b,_,R,E,I)}function v(S){S.target.removeEventListener("dispose",v);for(let _ in u){let R=u[_],E=S.target.uuid;E in R&&(R[E].dispose(),delete R[E])}}}function rA(i,e){function t(){let C=!1,K=new et,ee=null,ie=new et(0,0,0,0);return{setMask:function(de){ee!==de&&!C&&(i.colorMask(de,de,de,de),ee=de)},setLocked:function(de){C=de},setClear:function(de,pe,Oe,te,Ke){Ke===!0&&(de*=te,pe*=te,Oe*=te),K.set(de,pe,Oe,te),ie.equals(K)===!1&&(i.clearColor(de,pe,Oe,te),ie.copy(K))},reset:function(){C=!1,ee=null,ie.set(-1,0,0,0)}}}function n(){let C=!1,K=!1,ee=null,ie=null,de=null;return{setReversed:function(pe){if(K!==pe){let Oe=e.get("EXT_clip_control");pe?Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.ZERO_TO_ONE_EXT):Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.NEGATIVE_ONE_TO_ONE_EXT),K=pe;let te=de;de=null,this.setClear(te)}},getReversed:function(){return K},setTest:function(pe){pe?fe(i.DEPTH_TEST):We(i.DEPTH_TEST)},setMask:function(pe){ee!==pe&&!C&&(i.depthMask(pe),ee=pe)},setFunc:function(pe){if(K&&(pe=k0[pe]),ie!==pe){switch(pe){case tu:i.depthFunc(i.NEVER);break;case nu:i.depthFunc(i.ALWAYS);break;case iu:i.depthFunc(i.LESS);break;case Ls:i.depthFunc(i.LEQUAL);break;case au:i.depthFunc(i.EQUAL);break;case su:i.depthFunc(i.GEQUAL);break;case ru:i.depthFunc(i.GREATER);break;case ou:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ie=pe}},setLocked:function(pe){C=pe},setClear:function(pe){de!==pe&&(de=pe,K&&(pe=1-pe),i.clearDepth(pe))},reset:function(){C=!1,ee=null,ie=null,de=null,K=!1}}}function a(){let C=!1,K=null,ee=null,ie=null,de=null,pe=null,Oe=null,te=null,Ke=null;return{setTest:function(ke){C||(ke?fe(i.STENCIL_TEST):We(i.STENCIL_TEST))},setMask:function(ke){K!==ke&&!C&&(i.stencilMask(ke),K=ke)},setFunc:function(ke,me,Xe){(ee!==ke||ie!==me||de!==Xe)&&(i.stencilFunc(ke,me,Xe),ee=ke,ie=me,de=Xe)},setOp:function(ke,me,Xe){(pe!==ke||Oe!==me||te!==Xe)&&(i.stencilOp(ke,me,Xe),pe=ke,Oe=me,te=Xe)},setLocked:function(ke){C=ke},setClear:function(ke){Ke!==ke&&(i.clearStencil(ke),Ke=ke)},reset:function(){C=!1,K=null,ee=null,ie=null,de=null,pe=null,Oe=null,te=null,Ke=null}}}let s=new t,r=new n,o=new a,l={},u=new WeakMap,c={},h={},d={},f=new WeakMap,p=[],x=null,g=!1,m=null,T=null,k=null,w=null,v=null,S=null,b=null,_=new Ce(0,0,0),R=0,E=!1,I=null,U=null,P=null,B=null,j=null,q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,J=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(V)[1]),G=J>=1):V.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),G=J>=2);let Z=null,be={},ne=i.getParameter(i.SCISSOR_BOX),Ne=i.getParameter(i.VIEWPORT),W=new et().fromArray(ne),he=new et().fromArray(Ne);function ve(C,K,ee,ie){let de=new Uint8Array(4),pe=i.createTexture();i.bindTexture(C,pe),i.texParameteri(C,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(C,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Oe=0;Oe<ee;Oe++)C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY?i.texImage3D(K,0,i.RGBA,1,1,ie,0,i.RGBA,i.UNSIGNED_BYTE,de):i.texImage2D(K+Oe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,de);return pe}let Le={};Le[i.TEXTURE_2D]=ve(i.TEXTURE_2D,i.TEXTURE_2D,1),Le[i.TEXTURE_CUBE_MAP]=ve(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Le[i.TEXTURE_2D_ARRAY]=ve(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Le[i.TEXTURE_3D]=ve(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),o.setClear(0),fe(i.DEPTH_TEST),r.setFunc(Ls),xt(!1),ri(Ld),fe(i.CULL_FACE),kt(Qa);function fe(C){c[C]!==!0&&(i.enable(C),c[C]=!0)}function We(C){c[C]!==!1&&(i.disable(C),c[C]=!1)}function Nt(C,K){return C===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===K&&d[i.READ_FRAMEBUFFER]===K?!1:(i.bindFramebuffer(i.FRAMEBUFFER,K),d[i.DRAW_FRAMEBUFFER]=K,d[i.READ_FRAMEBUFFER]=K,!0):d[C]===K?!1:(i.bindFramebuffer(C,K),d[C]=K,!0)}function Ue(C){return C===i.FRAMEBUFFER&&(C=i.DRAW_FRAMEBUFFER),d[C]||null}function ut(C,K){let ee=p,ie=!1;if(C){ee=f.get(K),ee===void 0&&(ee=[],f.set(K,ee));let de=C.textures;if(ee.length!==de.length||ee[0]!==i.COLOR_ATTACHMENT0){for(let pe=0,Oe=de.length;pe<Oe;pe++)ee[pe]=i.COLOR_ATTACHMENT0+pe;ee.length=de.length,ie=!0}}else ee[0]!==i.BACK&&(ee[0]=i.BACK,ie=!0);ie&&i.drawBuffers(ee)}function bt(C){return x!==C?(i.useProgram(C),x=C,!0):!1}let tt={[ts]:i.FUNC_ADD,[Kg]:i.FUNC_SUBTRACT,[Xg]:i.FUNC_REVERSE_SUBTRACT};tt[qg]=i.MIN,tt[$g]=i.MAX;let Jt={[Yg]:i.ZERO,[Jg]:i.ONE,[Zg]:i.SRC_COLOR,[Ud]:i.SRC_ALPHA,[a0]:i.SRC_ALPHA_SATURATE,[n0]:i.DST_COLOR,[e0]:i.DST_ALPHA,[Qg]:i.ONE_MINUS_SRC_COLOR,[Bd]:i.ONE_MINUS_SRC_ALPHA,[i0]:i.ONE_MINUS_DST_COLOR,[t0]:i.ONE_MINUS_DST_ALPHA,[s0]:i.CONSTANT_COLOR,[r0]:i.ONE_MINUS_CONSTANT_COLOR,[o0]:i.CONSTANT_ALPHA,[l0]:i.ONE_MINUS_CONSTANT_ALPHA};function kt(C,K,ee,ie,de,pe,Oe,te,Ke,ke){if(C===Qa){g===!0&&(We(i.BLEND),g=!1);return}if(g===!1&&(fe(i.BLEND),g=!0),C!==Wg){if(C!==m||ke!==E){if((T!==ts||v!==ts)&&(i.blendEquation(i.FUNC_ADD),T=ts,v=ts),ke)switch(C){case aa:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case es:i.blendFunc(i.ONE,i.ONE);break;case Nd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Dd:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Fe("WebGLState: Invalid blending: ",C);break}else switch(C){case aa:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case es:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Nd:Fe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Dd:Fe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Fe("WebGLState: Invalid blending: ",C);break}k=null,w=null,S=null,b=null,_.set(0,0,0),R=0,m=C,E=ke}return}de=de||K,pe=pe||ee,Oe=Oe||ie,(K!==T||de!==v)&&(i.blendEquationSeparate(tt[K],tt[de]),T=K,v=de),(ee!==k||ie!==w||pe!==S||Oe!==b)&&(i.blendFuncSeparate(Jt[ee],Jt[ie],Jt[pe],Jt[Oe]),k=ee,w=ie,S=pe,b=Oe),(te.equals(_)===!1||Ke!==R)&&(i.blendColor(te.r,te.g,te.b,Ke),_.copy(te),R=Ke),m=C,E=!1}function jn(C,K){C.side===Jn?We(i.CULL_FACE):fe(i.CULL_FACE);let ee=C.side===vn;K&&(ee=!ee),xt(ee),C.blending===aa&&C.transparent===!1?kt(Qa):kt(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),r.setFunc(C.depthFunc),r.setTest(C.depthTest),r.setMask(C.depthWrite),s.setMask(C.colorWrite);let ie=C.stencilWrite;o.setTest(ie),ie&&(o.setMask(C.stencilWriteMask),o.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),o.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),Nn(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?fe(i.SAMPLE_ALPHA_TO_COVERAGE):We(i.SAMPLE_ALPHA_TO_COVERAGE)}function xt(C){I!==C&&(C?i.frontFace(i.CW):i.frontFace(i.CCW),I=C)}function ri(C){C!==Hg?(fe(i.CULL_FACE),C!==U&&(C===Ld?i.cullFace(i.BACK):C===jg?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):We(i.CULL_FACE),U=C}function Zt(C){C!==P&&(G&&i.lineWidth(C),P=C)}function Nn(C,K,ee){C?(fe(i.POLYGON_OFFSET_FILL),(B!==K||j!==ee)&&(B=K,j=ee,r.getReversed()&&(K=-K,ee=-ee),i.polygonOffset(K,ee))):We(i.POLYGON_OFFSET_FILL)}function Vn(C){C?fe(i.SCISSOR_TEST):We(i.SCISSOR_TEST)}function Wn(C){C===void 0&&(C=i.TEXTURE0+q-1),Z!==C&&(i.activeTexture(C),Z=C)}function N(C,K,ee){ee===void 0&&(Z===null?ee=i.TEXTURE0+q-1:ee=Z);let ie=be[ee];ie===void 0&&(ie={type:void 0,texture:void 0},be[ee]=ie),(ie.type!==C||ie.texture!==K)&&(Z!==ee&&(i.activeTexture(ee),Z=ee),i.bindTexture(C,K||Le[C]),ie.type=C,ie.texture=K)}function Kn(){let C=be[Z];C!==void 0&&C.type!==void 0&&(i.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function _t(){try{i.compressedTexImage2D(...arguments)}catch(C){Fe("WebGLState:",C)}}function vt(){try{i.compressedTexImage3D(...arguments)}catch(C){Fe("WebGLState:",C)}}function oe(){try{i.texSubImage2D(...arguments)}catch(C){Fe("WebGLState:",C)}}function zt(){try{i.texSubImage3D(...arguments)}catch(C){Fe("WebGLState:",C)}}function Be(){try{i.compressedTexSubImage2D(...arguments)}catch(C){Fe("WebGLState:",C)}}function Ve(){try{i.compressedTexSubImage3D(...arguments)}catch(C){Fe("WebGLState:",C)}}function A(){try{i.texStorage2D(...arguments)}catch(C){Fe("WebGLState:",C)}}function y(){try{i.texStorage3D(...arguments)}catch(C){Fe("WebGLState:",C)}}function O(){try{i.texImage2D(...arguments)}catch(C){Fe("WebGLState:",C)}}function Q(){try{i.texImage3D(...arguments)}catch(C){Fe("WebGLState:",C)}}function Y(C){return h[C]!==void 0?h[C]:i.getParameter(C)}function se(C,K){h[C]!==K&&(i.pixelStorei(C,K),h[C]=K)}function le(C){W.equals(C)===!1&&(i.scissor(C.x,C.y,C.z,C.w),W.copy(C))}function X(C){he.equals(C)===!1&&(i.viewport(C.x,C.y,C.z,C.w),he.copy(C))}function $(C,K){let ee=u.get(K);ee===void 0&&(ee=new WeakMap,u.set(K,ee));let ie=ee.get(C);ie===void 0&&(ie=i.getUniformBlockIndex(K,C.name),i.uniformBlockBinding(K,ie,ie),ee.set(C,ie))}function re(C,K,ee){let de=u.get(K).get(C);l[de]!==ee&&(i.bindBufferBase(i.UNIFORM_BUFFER,de,ee),l[de]=ee)}function ye(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),r.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),c={},h={},Z=null,be={},d={},l={},f=new WeakMap,p=[],x=null,g=!1,m=null,T=null,k=null,w=null,v=null,S=null,b=null,_=new Ce(0,0,0),R=0,E=!1,I=null,U=null,P=null,B=null,j=null,W.set(0,0,i.canvas.width,i.canvas.height),he.set(0,0,i.canvas.width,i.canvas.height),s.reset(),r.reset(),o.reset()}return{buffers:{color:s,depth:r,stencil:o},enable:fe,disable:We,bindFramebuffer:Nt,getBoundFramebuffer:Ue,drawBuffers:ut,useProgram:bt,setBlending:kt,setMaterial:jn,setFlipSided:xt,setCullFace:ri,setLineWidth:Zt,setPolygonOffset:Nn,setScissorTest:Vn,activeTexture:Wn,bindTexture:N,unbindTexture:Kn,compressedTexImage2D:_t,compressedTexImage3D:vt,texImage2D:O,texImage3D:Q,pixelStorei:se,getParameter:Y,updateUBOMapping:$,uniformBlockBinding:re,texStorage2D:A,texStorage3D:y,texSubImage2D:oe,texSubImage3D:zt,compressedTexSubImage2D:Be,compressedTexSubImage3D:Ve,scissor:le,viewport:X,reset:ye}}function oA(i,e,t,n,a,s,r){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new Ge,c=new WeakMap,h=new Set,d,f=new WeakMap,p=new Set,x=new FinalizationRegistry(A=>p.delete(A)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(A,y){return g?new OffscreenCanvas(A,y):Ds("canvas")}function T(A,y,O){let Q=1,Y=Ve(A);if((Y.width>O||Y.height>O)&&(Q=O/Math.max(Y.width,Y.height)),Q<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let se=Math.floor(Q*Y.width),le=Math.floor(Q*Y.height);d===void 0&&(d=m(se,le));let X=y?m(se,le):d;return X.width=se,X.height=le,X.getContext("2d").drawImage(A,0,0,se,le),Re("WebGLRenderer: Texture has been resized from ("+Y.width+"x"+Y.height+") to ("+se+"x"+le+")."),X}else return"data"in A&&Re("WebGLRenderer: Image in DataTexture is too big ("+Y.width+"x"+Y.height+")."),A;return A}function k(A){return A.type===ln&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:A.generateMipmaps}function w(A){i.generateMipmap(A)}function v(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(A,y,O,Q,Y,se=!1){if(A!==null){if(i[A]!==void 0)return i[A];Re("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let le;Q&&(le=e.get("EXT_texture_norm16"),le||Re("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let X=y;if(y===i.RED&&(O===i.FLOAT&&(X=i.R32F),O===i.HALF_FLOAT&&(X=i.R16F),O===i.UNSIGNED_BYTE&&(X=i.R8),O===i.UNSIGNED_SHORT&&le&&(X=le.R16_EXT),O===i.SHORT&&le&&(X=le.R16_SNORM_EXT)),y===i.RED_INTEGER&&(O===i.UNSIGNED_BYTE&&(X=i.R8UI),O===i.UNSIGNED_SHORT&&(X=i.R16UI),O===i.UNSIGNED_INT&&(X=i.R32UI),O===i.BYTE&&(X=i.R8I),O===i.SHORT&&(X=i.R16I),O===i.INT&&(X=i.R32I)),y===i.RG&&(O===i.FLOAT&&(X=i.RG32F),O===i.HALF_FLOAT&&(X=i.RG16F),O===i.UNSIGNED_BYTE&&(X=i.RG8),O===i.UNSIGNED_SHORT&&le&&(X=le.RG16_EXT),O===i.SHORT&&le&&(X=le.RG16_SNORM_EXT)),y===i.RG_INTEGER&&(O===i.UNSIGNED_BYTE&&(X=i.RG8UI),O===i.UNSIGNED_SHORT&&(X=i.RG16UI),O===i.UNSIGNED_INT&&(X=i.RG32UI),O===i.BYTE&&(X=i.RG8I),O===i.SHORT&&(X=i.RG16I),O===i.INT&&(X=i.RG32I)),y===i.RGB_INTEGER&&(O===i.UNSIGNED_BYTE&&(X=i.RGB8UI),O===i.UNSIGNED_SHORT&&(X=i.RGB16UI),O===i.UNSIGNED_INT&&(X=i.RGB32UI),O===i.BYTE&&(X=i.RGB8I),O===i.SHORT&&(X=i.RGB16I),O===i.INT&&(X=i.RGB32I)),y===i.RGBA_INTEGER&&(O===i.UNSIGNED_BYTE&&(X=i.RGBA8UI),O===i.UNSIGNED_SHORT&&(X=i.RGBA16UI),O===i.UNSIGNED_INT&&(X=i.RGBA32UI),O===i.BYTE&&(X=i.RGBA8I),O===i.SHORT&&(X=i.RGBA16I),O===i.INT&&(X=i.RGBA32I)),y===i.RGB&&(O===i.UNSIGNED_SHORT&&le&&(X=le.RGB16_EXT),O===i.SHORT&&le&&(X=le.RGB16_SNORM_EXT),O===i.UNSIGNED_INT_5_9_9_9_REV&&(X=i.RGB9_E5),O===i.UNSIGNED_INT_10F_11F_11F_REV&&(X=i.R11F_G11F_B10F)),y===i.RGBA){let $=se?Vr:$e.getTransfer(Y);O===i.FLOAT&&(X=i.RGBA32F),O===i.HALF_FLOAT&&(X=i.RGBA16F),O===i.UNSIGNED_BYTE&&(X=$===rt?i.SRGB8_ALPHA8:i.RGBA8),O===i.UNSIGNED_SHORT&&le&&(X=le.RGBA16_EXT),O===i.SHORT&&le&&(X=le.RGBA16_SNORM_EXT),O===i.UNSIGNED_SHORT_4_4_4_4&&(X=i.RGBA4),O===i.UNSIGNED_SHORT_5_5_5_1&&(X=i.RGB5_A1)}return(X===i.R16F||X===i.R32F||X===i.RG16F||X===i.RG32F||X===i.RGBA16F||X===i.RGBA32F)&&e.get("EXT_color_buffer_float"),X}function b(A,y){let O;return A?y===null||y===mi||y===ns?O=i.DEPTH24_STENCIL8:y===ln?O=i.DEPTH32F_STENCIL8:y===Qs&&(O=i.DEPTH24_STENCIL8,Re("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===mi||y===ns?O=i.DEPTH_COMPONENT24:y===ln?O=i.DEPTH_COMPONENT32F:y===Qs&&(O=i.DEPTH_COMPONENT16),O}function _(A,y){return k(A)===!0||A.isFramebufferTexture&&A.minFilter!==pt&&A.minFilter!==It?Math.log2(Math.max(y.width,y.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?y.mipmaps.length:1}function R(A){let y=new WeakRef(A);n.get(A).__ref=y,p.add(y),x.register(A,y,y)}function E(A){let y=n.get(A).__ref;y!==void 0&&(p.delete(y),x.unregister(y))}function I(A){P(A.target)}function U(A){B(A.target)}function P(A){A.removeEventListener("dispose",I),E(A),q(A),A.isVideoTexture&&c.delete(A),A.isHTMLTexture&&h.delete(A)}function B(A){A.removeEventListener("dispose",U),E(A),J(A)}function j(){for(let A of p){let y=A.deref();y!==void 0&&(y.isRenderTarget===!0?B(y):P(y))}p.clear(),h.clear()}function q(A){let y=n.get(A);if(y.__webglInit===void 0)return;let O=A.source,Q=f.get(O);if(Q){let Y=Q[y.__cacheKey];Y.usedTimes--,Y.usedTimes===0&&G(A),Object.keys(Q).length===0&&f.delete(O)}n.remove(A)}function G(A){let y=n.get(A);i.deleteTexture(y.__webglTexture);let O=A.source,Q=f.get(O);delete Q[y.__cacheKey],r.memory.textures--}function J(A){let y=n.get(A);y.__depthDisposeCallback&&y.__depthDisposeCallback();let O=A.depthTexture;if(O&&O.renderTarget===A&&P(O),A.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(y.__webglFramebuffer[Y]))for(let se=0;se<y.__webglFramebuffer[Y].length;se++)i.deleteFramebuffer(y.__webglFramebuffer[Y][se]);else i.deleteFramebuffer(y.__webglFramebuffer[Y]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[Y])}else{if(Array.isArray(y.__webglFramebuffer))for(let Y=0;Y<y.__webglFramebuffer.length;Y++)i.deleteFramebuffer(y.__webglFramebuffer[Y]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let Y=0;Y<y.__webglColorRenderbuffer.length;Y++)y.__webglColorRenderbuffer[Y]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[Y]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let Q=A.textures;for(let Y=0,se=Q.length;Y<se;Y++){let le=n.get(Q[Y]);le.__webglTexture&&(i.deleteTexture(le.__webglTexture),r.memory.textures--),n.remove(Q[Y])}n.remove(A)}let V=0;function Z(){V=0}function be(){return V}function ne(A){V=A}function Ne(){let A=V;return A>=a.maxTextures&&Re("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+a.maxTextures),V+=1,A}function W(A){let y=[];return y.push(A.wrapS),y.push(A.wrapT),y.push(A.wrapR||0),y.push(A.magFilter),y.push(A.minFilter),y.push(A.anisotropy),y.push(A.internalFormat),y.push(A.format),y.push(A.type),y.push(A.generateMipmaps),y.push(A.mipmapsAutoUpdate),y.push(A.premultiplyAlpha),y.push(A.flipY),y.push(A.unpackAlignment),y.push(A.colorSpace),y.join()}function he(A,y){let O=n.get(A);if(A.isVideoTexture&&zt(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&O.__version!==A.version){let Q=A.image;if(Q===null)Re("WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)Re("WebGLRenderer: Texture marked for update but image is incomplete");else{kt(O,A,y);return}}else A.isExternalTexture&&(O.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,O.__webglTexture,i.TEXTURE0+y)}function ve(A,y){let O=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&O.__version!==A.version){kt(O,A,y);return}else A.isExternalTexture&&(O.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,O.__webglTexture,i.TEXTURE0+y)}function Le(A,y){let O=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&O.__version!==A.version){kt(O,A,y);return}t.bindTexture(i.TEXTURE_3D,O.__webglTexture,i.TEXTURE0+y)}function fe(A,y){let O=n.get(A);if(A.version>0&&O.__version!==A.version){jn(O,A,y);return}t.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+y)}let We={[pn]:i.REPEAT,[qn]:i.CLAMP_TO_EDGE,[xa]:i.MIRRORED_REPEAT},Nt={[pt]:i.NEAREST,[Zs]:i.NEAREST_MIPMAP_NEAREST,[vo]:i.NEAREST_MIPMAP_LINEAR,[It]:i.LINEAR,[Eu]:i.LINEAR_MIPMAP_NEAREST,[Ri]:i.LINEAR_MIPMAP_LINEAR},Ue={[_0]:i.NEVER,[tf]:i.ALWAYS,[v0]:i.LESS,[Qd]:i.LEQUAL,[y0]:i.EQUAL,[ef]:i.GEQUAL,[M0]:i.GREATER,[S0]:i.NOTEQUAL};function ut(A,y){let O=y.magFilter,Q=y.minFilter;if(y.type===ln&&y.format!==Ti&&y.format!==Ci&&e.has("OES_texture_float_linear")===!1&&((O!==pt||Q!==pt&&Q!==Zs)&&Yn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),O=pt,Q=Q!==pt&&Q!==It&&y.mipmaps.length>0?Zs:pt),i.texParameteri(A,i.TEXTURE_WRAP_S,We[y.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,We[y.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,We[y.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,Nt[O]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,Nt[Q]),y.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,Ue[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===pt||y.minFilter!==vo&&y.minFilter!==Ri||y.type===ln&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let Y=e.get("EXT_texture_filter_anisotropic");i.texParameterf(A,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,a.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function bt(A,y){let O=!1;A.__webglInit===void 0&&(A.__webglInit=!0,y.addEventListener("dispose",I),R(y));let Q=y.source,Y=f.get(Q);Y===void 0&&(Y={},f.set(Q,Y));let se=W(y);if(se!==A.__cacheKey){Y[se]===void 0&&(Y[se]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,O=!0),Y[se].usedTimes++;let le=Y[A.__cacheKey];le!==void 0&&(Y[A.__cacheKey].usedTimes--,le.usedTimes===0&&G(y)),A.__cacheKey=se,A.__webglTexture=Y[se].texture}return O}function tt(A,y,O){return Math.floor(Math.floor(A/O)/y)}function Jt(A,y,O,Q){let se=A.updateRanges;if(se.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,y.width,y.height,O,Q,y.data);else{se.sort((ye,C)=>ye.start-C.start);let le=0;for(let ye=1;ye<se.length;ye++){let C=se[le],K=se[ye],ee=C.start+C.count,ie=tt(K.start,y.width,4),de=tt(C.start,y.width,4);K.start<=ee+1&&ie===de&&tt(K.start+K.count-1,y.width,4)===ie?C.count=Math.max(C.count,K.start+K.count-C.start):(++le,se[le]=K)}se.length=le+1;let X=t.getParameter(i.UNPACK_ROW_LENGTH),$=t.getParameter(i.UNPACK_SKIP_PIXELS),re=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,y.width);for(let ye=0,C=se.length;ye<C;ye++){let K=se[ye],ee=Math.floor(K.start/4),ie=Math.ceil(K.count/4),de=ee%y.width,pe=Math.floor(ee/y.width),Oe=ie,te=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,de),t.pixelStorei(i.UNPACK_SKIP_ROWS,pe),t.texSubImage2D(i.TEXTURE_2D,0,de,pe,Oe,te,O,Q,y.data)}A.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,X),t.pixelStorei(i.UNPACK_SKIP_PIXELS,$),t.pixelStorei(i.UNPACK_SKIP_ROWS,re)}}function kt(A,y,O){let Q=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(Q=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(Q=i.TEXTURE_3D);let Y=bt(A,y),se=y.source;t.bindTexture(Q,A.__webglTexture,i.TEXTURE0+O);let le=n.get(se);if(se.version!==le.__version||Y===!0){if(t.activeTexture(i.TEXTURE0+O),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let te=$e.getPrimaries($e.workingColorSpace),Ke=y.colorSpace===ra?null:$e.getPrimaries(y.colorSpace),ke=y.colorSpace===ra||te===Ke?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ke)}t.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment);let $=T(y.image,!1,a.maxTextureSize);$=Be(y,$);let re=s.convert(y.format,y.colorSpace),ye=s.convert(y.type),C=S(y.internalFormat,re,ye,y.normalized,y.colorSpace,y.isVideoTexture);ut(Q,y);let K,ee=y.mipmaps,ie=y.isVideoTexture!==!0,de=le.__version===void 0||Y===!0,pe=se.dataReady,Oe=_(y,$);if(y.isDepthTexture)C=b(y.format===Ci,y.type),de&&(ie?t.texStorage2D(i.TEXTURE_2D,1,C,$.width,$.height):t.texImage2D(i.TEXTURE_2D,0,C,$.width,$.height,0,re,ye,null));else if(y.isDataTexture)if(ee.length>0){ie&&de&&t.texStorage2D(i.TEXTURE_2D,Oe,C,ee[0].width,ee[0].height);for(let te=0,Ke=ee.length;te<Ke;te++)K=ee[te],ie?pe&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,K.width,K.height,re,ye,K.data):t.texImage2D(i.TEXTURE_2D,te,C,K.width,K.height,0,re,ye,K.data);y.generateMipmaps=!1}else ie?(de&&t.texStorage2D(i.TEXTURE_2D,Oe,C,$.width,$.height),pe&&Jt(y,$,re,ye)):t.texImage2D(i.TEXTURE_2D,0,C,$.width,$.height,0,re,ye,$.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){ie&&de&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Oe,C,ee[0].width,ee[0].height,$.depth);for(let te=0,Ke=ee.length;te<Ke;te++)if(K=ee[te],y.format!==Zn)if(re!==null)if(ie){if(pe)if(y.layerUpdates.size>0){let ke=hf(K.width,K.height,y.format,y.type);for(let me of y.layerUpdates){let Xe=K.data.subarray(me*ke/K.data.BYTES_PER_ELEMENT,(me+1)*ke/K.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,me,K.width,K.height,1,re,Xe)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,0,K.width,K.height,$.depth,re,K.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,te,C,K.width,K.height,$.depth,0,K.data,0,0);else Re("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ie?pe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,0,K.width,K.height,$.depth,re,ye,K.data):t.texImage3D(i.TEXTURE_2D_ARRAY,te,C,K.width,K.height,$.depth,0,re,ye,K.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{ie&&de&&t.texStorage2D(i.TEXTURE_2D,Oe,C,ee[0].width,ee[0].height);for(let te=0,Ke=ee.length;te<Ke;te++)K=ee[te],y.format!==Zn?re!==null?ie?pe&&t.compressedTexSubImage2D(i.TEXTURE_2D,te,0,0,K.width,K.height,re,K.data):t.compressedTexImage2D(i.TEXTURE_2D,te,C,K.width,K.height,0,K.data):Re("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ie?pe&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,K.width,K.height,re,ye,K.data):t.texImage2D(i.TEXTURE_2D,te,C,K.width,K.height,0,re,ye,K.data)}else if(y.isDataArrayTexture)if(ie){if(de&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Oe,C,$.width,$.height,$.depth),pe)if(y.layerUpdates.size>0){let te=hf($.width,$.height,y.format,y.type);for(let Ke of y.layerUpdates){let ke=$.data.subarray(Ke*te/$.data.BYTES_PER_ELEMENT,(Ke+1)*te/$.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ke,$.width,$.height,1,re,ye,ke)}y.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,re,ye,$.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,C,$.width,$.height,$.depth,0,re,ye,$.data);else if(y.isData3DTexture)ie?(de&&t.texStorage3D(i.TEXTURE_3D,Oe,C,$.width,$.height,$.depth),pe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,re,ye,$.data)):t.texImage3D(i.TEXTURE_3D,0,C,$.width,$.height,$.depth,0,re,ye,$.data);else if(y.isFramebufferTexture){if(de)if(ie)t.texStorage2D(i.TEXTURE_2D,Oe,C,$.width,$.height);else{let te=$.width,Ke=$.height;for(let ke=0;ke<Oe;ke++)t.texImage2D(i.TEXTURE_2D,ke,C,te,Ke,0,re,ye,null),te>>=1,Ke>>=1}}else if(y.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let te=i.canvas;if(te.getAttribute("content")!=="drawable"&&te.setAttribute("content","drawable"),$.hasAttribute("drawable")||$.setAttribute("drawable",""),$.parentNode!==te){te.appendChild($),h.add(y),te.onpaint=Xe=>{let Dt=Xe.changedElements;for(let oi of h)Dt.includes(oi.image)&&(oi.needsUpdate=!0)},te.requestPaint();return}let Ke;try{Ke=te.getElementImageDefaultSize($)}catch(Xe){if(Xe.name!=="InvalidStateError")throw Xe;te.requestPaint();return}let ke=Math.ceil(Ke.width),me=Math.ceil(Ke.height);if(ke===0||me===0)return;(de||A.__width!==ke||A.__height!==me)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,ke,me,0,i.RGBA,i.UNSIGNED_BYTE,null),A.__width=ke,A.__height=me),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,$,{width:ke,height:me}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ee.length>0){if(ie&&de){let te=Ve(ee[0]);t.texStorage2D(i.TEXTURE_2D,Oe,C,te.width,te.height)}for(let te=0,Ke=ee.length;te<Ke;te++)K=ee[te],ie?pe&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,re,ye,K):t.texImage2D(i.TEXTURE_2D,te,C,re,ye,K);y.generateMipmaps=!1}else if(ie){if(de){let te=Ve($);t.texStorage2D(i.TEXTURE_2D,Oe,C,te.width,te.height)}pe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,re,ye,$)}else t.texImage2D(i.TEXTURE_2D,0,C,re,ye,$);k(y)&&y.mipmapsAutoUpdate===!0&&w(Q),le.__version=se.version,y.onUpdate&&y.onUpdate(y)}A.__version=y.version}function jn(A,y,O){if(y.image.length!==6)return;let Q=bt(A,y),Y=y.source;t.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+O);let se=n.get(Y);if(Y.version!==se.__version||Q===!0){t.activeTexture(i.TEXTURE0+O);let le=$e.getPrimaries($e.workingColorSpace),X=y.colorSpace===ra?null:$e.getPrimaries(y.colorSpace),$=y.colorSpace===ra||le===X?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);let re=y.isCompressedTexture||y.image[0].isCompressedTexture,ye=y.image[0]&&y.image[0].isDataTexture,C=[];for(let me=0;me<6;me++)!re&&!ye?C[me]=T(y.image[me],!0,a.maxCubemapSize):C[me]=ye?y.image[me].image:y.image[me],C[me]=Be(y,C[me]);let K=C[0],ee=s.convert(y.format,y.colorSpace),ie=s.convert(y.type),de=S(y.internalFormat,ee,ie,y.normalized,y.colorSpace),pe=y.isVideoTexture!==!0,Oe=se.__version===void 0||Q===!0,te=Y.dataReady,Ke=_(y,K);ut(i.TEXTURE_CUBE_MAP,y);let ke;if(y.isDepthTexture){if(de=b(y.format===Ci,y.type),Oe)if(pe)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,de,K.width,K.height);else for(let me=0;me<6;me++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,de,K.width,K.height,0,ee,ie,null)}else if(re){pe&&Oe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ke,de,K.width,K.height);for(let me=0;me<6;me++){ke=C[me].mipmaps;for(let Xe=0;Xe<ke.length;Xe++){let Dt=ke[Xe];y.format!==Zn?ee!==null?pe?te&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,Xe,0,0,Dt.width,Dt.height,ee,Dt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,Xe,de,Dt.width,Dt.height,0,Dt.data):Re("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):pe?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,Xe,0,0,Dt.width,Dt.height,ee,ie,Dt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,Xe,de,Dt.width,Dt.height,0,ee,ie,Dt.data)}}}else{if(ke=y.mipmaps,pe&&Oe){ke.length>0&&Ke++;let me=Ve(C[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ke,de,me.width,me.height)}for(let me=0;me<6;me++)if(ye){pe?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,C[me].width,C[me].height,ee,ie,C[me].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,de,C[me].width,C[me].height,0,ee,ie,C[me].data);for(let Xe=0;Xe<ke.length;Xe++){let oi=ke[Xe].image[me].image;pe?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,Xe+1,0,0,oi.width,oi.height,ee,ie,oi.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,Xe+1,de,oi.width,oi.height,0,ee,ie,oi.data)}}else{pe?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,ee,ie,C[me]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,de,ee,ie,C[me]);for(let Xe=0;Xe<ke.length;Xe++){let Dt=ke[Xe];pe?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,Xe+1,0,0,ee,ie,Dt.image[me]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,Xe+1,de,ee,ie,Dt.image[me])}}}k(y)&&y.mipmapsAutoUpdate===!0&&w(i.TEXTURE_CUBE_MAP),se.__version=Y.version,y.onUpdate&&y.onUpdate(y)}A.__version=y.version}function xt(A,y,O,Q,Y,se){let le=s.convert(O.format,O.colorSpace),X=s.convert(O.type),$=S(O.internalFormat,le,X,O.normalized,O.colorSpace),re=n.get(y),ye=n.get(O);if(ye.__renderTarget=y,!re.__hasExternalTextures){let C=Math.max(1,y.width>>se),K=Math.max(1,y.height>>se);Y===i.TEXTURE_3D||Y===i.TEXTURE_2D_ARRAY?t.texImage3D(Y,se,$,C,K,y.depth,0,le,X,null):t.texImage2D(Y,se,$,C,K,0,le,X,null)}t.bindFramebuffer(i.FRAMEBUFFER,A),oe(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Q,Y,ye.__webglTexture,0,vt(y)):(Y===i.TEXTURE_2D||Y>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Y<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Q,Y,ye.__webglTexture,se),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ri(A,y,O){if(i.bindRenderbuffer(i.RENDERBUFFER,A),y.depthBuffer){let Q=y.depthTexture,Y=Q&&Q.isDepthTexture?Q.type:null,se=b(y.stencilBuffer,Y),le=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;oe(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,vt(y),se,y.width,y.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,vt(y),se,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,se,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,le,i.RENDERBUFFER,A)}else{let Q=y.textures;for(let Y=0;Y<Q.length;Y++){let se=Q[Y],le=s.convert(se.format,se.colorSpace),X=s.convert(se.type),$=S(se.internalFormat,le,X,se.normalized,se.colorSpace);oe(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,vt(y),$,y.width,y.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,vt(y),$,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,$,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Zt(A,y,O){let Q=y.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,A),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Y=n.get(y.depthTexture);Y.__renderTarget=y;let se=Q?y.depthTexture.image[0]:y.depthTexture.image;(!Y.__webglTexture||se.width!==y.width||se.height!==y.height)&&(se.width=y.width,se.height=y.height,y.depthTexture.needsUpdate=!0),Q?fe(y.depthTexture,0):he(y.depthTexture,0);let le=Y.__webglTexture,X=vt(y),$=Q?i.TEXTURE_CUBE_MAP_POSITIVE_X+O:i.TEXTURE_2D,re=y.depthTexture.format===Ci?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(y.depthTexture.format===Ti)oe(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,re,$,le,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,re,$,le,0);else if(y.depthTexture.format===Ci)oe(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,re,$,le,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,re,$,le,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Nn(A){let y=n.get(A),O=A.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==A.depthTexture){let Q=A.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),Q){let Y=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,Q.removeEventListener("dispose",Y)};Q.addEventListener("dispose",Y),y.__depthDisposeCallback=Y}y.__boundDepthTexture=Q}if(A.depthTexture&&!y.__autoAllocateDepthBuffer)if(O)for(let Q=0;Q<6;Q++)Zt(y.__webglFramebuffer[Q],A,Q);else A.texture.mipmaps.length>0?Zt(y.__webglFramebuffer[0],A,0):Zt(y.__webglFramebuffer,A,0);else if(O){y.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[Q]),y.__webglDepthbuffer[Q]===void 0)y.__webglDepthbuffer[Q]=i.createRenderbuffer(),ri(y.__webglDepthbuffer[Q],A,!1);else{let Y=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,se=y.__webglDepthbuffer[Q];i.bindRenderbuffer(i.RENDERBUFFER,se),i.framebufferRenderbuffer(i.FRAMEBUFFER,Y,i.RENDERBUFFER,se)}}else if(A.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),ri(y.__webglDepthbuffer,A,!1);else{let Y=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,se=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,se),i.framebufferRenderbuffer(i.FRAMEBUFFER,Y,i.RENDERBUFFER,se)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Vn(A,y,O){let Q=n.get(A);y!==void 0&&xt(Q.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),O!==void 0&&Nn(A)}function Wn(A){let y=A.texture,O=n.get(A),Q=n.get(y);A.addEventListener("dispose",U),R(A);let Y=A.textures,se=A.isWebGLCubeRenderTarget===!0,le=Y.length>1;if(le||(Q.__webglTexture===void 0&&(Q.__webglTexture=i.createTexture()),Q.__version=y.version,r.memory.textures++),se){O.__webglFramebuffer=[];for(let X=0;X<6;X++)if(y.mipmaps.length>0){O.__webglFramebuffer[X]=[];for(let $=0;$<y.mipmaps.length;$++)O.__webglFramebuffer[X][$]=i.createFramebuffer()}else O.__webglFramebuffer[X]=i.createFramebuffer()}else{if(y.mipmaps.length>0){O.__webglFramebuffer=[];for(let X=0;X<y.mipmaps.length;X++)O.__webglFramebuffer[X]=i.createFramebuffer()}else O.__webglFramebuffer=i.createFramebuffer();if(le)for(let X=0,$=Y.length;X<$;X++){let re=n.get(Y[X]);re.__webglTexture===void 0&&(re.__webglTexture=i.createTexture(),r.memory.textures++)}if(A.samples>0&&oe(A)===!1){O.__webglMultisampledFramebuffer=i.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let X=0;X<Y.length;X++){let $=Y[X];O.__webglColorRenderbuffer[X]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,O.__webglColorRenderbuffer[X]);let re=s.convert($.format,$.colorSpace),ye=s.convert($.type),C=S($.internalFormat,re,ye,$.normalized,$.colorSpace,A.isXRRenderTarget===!0),K=vt(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,K,C,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+X,i.RENDERBUFFER,O.__webglColorRenderbuffer[X])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(O.__webglDepthRenderbuffer=i.createRenderbuffer(),ri(O.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(se){t.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture),ut(i.TEXTURE_CUBE_MAP,y);for(let X=0;X<6;X++)if(y.mipmaps.length>0)for(let $=0;$<y.mipmaps.length;$++)xt(O.__webglFramebuffer[X][$],A,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+X,$);else xt(O.__webglFramebuffer[X],A,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+X,0);k(y)?w(i.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}else if(le){for(let X=0,$=Y.length;X<$;X++){let re=Y[X],ye=n.get(re),C=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(C=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(C,ye.__webglTexture),ut(C,re),xt(O.__webglFramebuffer,A,re,i.COLOR_ATTACHMENT0+X,C,0),k(re)&&w(C)}t.unbindTexture()}else{let X=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(X=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(X,Q.__webglTexture),ut(X,y),y.mipmaps.length>0)for(let $=0;$<y.mipmaps.length;$++)xt(O.__webglFramebuffer[$],A,y,i.COLOR_ATTACHMENT0,X,$);else xt(O.__webglFramebuffer,A,y,i.COLOR_ATTACHMENT0,X,0);k(y)?w(X):y.mipmaps.length>0&&i.texParameteri(X,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}A.depthBuffer&&Nn(A)}function N(A){let y=A.textures;for(let O=0,Q=y.length;O<Q;O++){let Y=y[O];if(k(Y)&&Y.mipmapsAutoUpdate===!0){let se=v(A),le=n.get(Y).__webglTexture;t.bindTexture(se,le),w(se),t.unbindTexture()}}}let Kn=[];function _t(A){if(A.samples>0){if(oe(A)===!1){let y=A.textures,O=A.width,Q=A.height,Y=i.COLOR_BUFFER_BIT,se=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,le=n.get(A),X=y.length>1;if(X)for(let re=0;re<y.length;re++)t.bindFramebuffer(i.FRAMEBUFFER,le.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,le.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,le.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,le.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,le.__webglFramebuffer);for(let re=0;re<y.length;re++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(Y|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(Y|=i.STENCIL_BUFFER_BIT)),X){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,le.__webglColorRenderbuffer[re]);let ye=n.get(y[re]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ye,0)}i.blitFramebuffer(0,0,O,Q,0,0,O,Q,Y,i.NEAREST),l===!0&&(Kn.length=0,Kn.push(i.COLOR_ATTACHMENT0+re),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&Kn.push(se),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Kn))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),X)for(let re=0;re<y.length;re++){t.bindFramebuffer(i.FRAMEBUFFER,le.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.RENDERBUFFER,le.__webglColorRenderbuffer[re]);let ye=n.get(y[re]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,le.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.TEXTURE_2D,ye,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,le.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){let y=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function vt(A){return Math.min(a.maxSamples,A.samples)}function oe(A){let y=n.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function zt(A){let y=r.render.frame;c.get(A)!==y&&(c.set(A,y),A.update())}function Be(A,y){let O=A.colorSpace,Q=A.format,Y=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||O!==mn&&O!==ra&&($e.getTransfer(O)===rt?(Q!==Zn||Y!==kn)&&Re("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Fe("WebGLTextures: Unsupported texture color space:",O)),y}function Ve(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(u.width=A.naturalWidth||A.width,u.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(u.width=A.displayWidth,u.height=A.displayHeight):(u.width=A.width,u.height=A.height),u}this.allocateTextureUnit=Ne,this.resetTextureUnits=Z,this.getTextureUnits=be,this.setTextureUnits=ne,this.setTexture2D=he,this.setTexture2DArray=ve,this.setTexture3D=Le,this.setTextureCube=fe,this.rebindTextures=Vn,this.setupRenderTarget=Wn,this.updateRenderTargetMipmap=N,this.updateMultisampleRenderTarget=_t,this.setupDepthRenderbuffer=Nn,this.setupFrameBufferTexture=xt,this.useMultisampledRTT=oe,this.dispose=j}function lA(i,e){function t(n,a=ra){let s,r=$e.getTransfer(a);if(n===kn)return i.UNSIGNED_BYTE;if(n===Cu)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Pu)return i.UNSIGNED_SHORT_5_5_5_1;if(n===qd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===$d)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Kd)return i.BYTE;if(n===Xd)return i.SHORT;if(n===Qs)return i.UNSIGNED_SHORT;if(n===Ru)return i.INT;if(n===mi)return i.UNSIGNED_INT;if(n===ln)return i.FLOAT;if(n===gi)return i.HALF_FLOAT;if(n===Yd)return i.ALPHA;if(n===Jd)return i.RGB;if(n===Zn)return i.RGBA;if(n===Ti)return i.DEPTH_COMPONENT;if(n===Ci)return i.DEPTH_STENCIL;if(n===Iu)return i.RED;if(n===Lu)return i.RED_INTEGER;if(n===Sa)return i.RG;if(n===Nu)return i.RG_INTEGER;if(n===Du)return i.RGBA_INTEGER;if(n===yo||n===Mo||n===So||n===To)if(r===rt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===yo)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Mo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===So)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===To)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===yo)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Mo)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===So)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===To)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Uu||n===Bu||n===Ou||n===Fu)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Uu)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Bu)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ou)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Fu)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===zu||n===Gu||n===Hu||n===ju||n===Vu||n===wo||n===Wu)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===zu||n===Gu)return r===rt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Hu)return r===rt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===ju)return s.COMPRESSED_R11_EAC;if(n===Vu)return s.COMPRESSED_SIGNED_R11_EAC;if(n===wo)return s.COMPRESSED_RG11_EAC;if(n===Wu)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ku||n===Xu||n===qu||n===$u||n===Yu||n===Ju||n===Zu||n===Qu||n===ec||n===tc||n===nc||n===ic||n===ac||n===sc)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Ku)return r===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Xu)return r===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===qu)return r===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===$u)return r===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Yu)return r===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ju)return r===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Zu)return r===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Qu)return r===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ec)return r===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===tc)return r===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===nc)return r===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ic)return r===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ac)return r===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===sc)return r===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===rc||n===oc||n===lc)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===rc)return r===rt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===oc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===lc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===uc||n===cc||n===Ao||n===hc)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===uc)return s.COMPRESSED_RED_RGTC1_EXT;if(n===cc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ao)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===hc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ns?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var uA=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,cA=`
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

}`,Af=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new io(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new jt({vertexShader:uA,fragmentShader:cA,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ot(new $t(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},kf=class extends pi{constructor(e,t){super();let n=this,a=null,s=1,r=null,o="local-floor",l=1,u=null,c=null,h=null,d=null,f=null,p=null,x=typeof XRWebGLBinding<"u",g=new Af,m={},T=t.getContextAttributes(),k=null,w=null,v=[],S=[],b=new Ge,_=null,R=null,E=new Bt;E.viewport=new et;let I=new Bt;I.viewport=new et;let U=[E,I],P=new Su,B=null,j=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let he=v[W];return he===void 0&&(he=new Os,v[W]=he),he.getTargetRaySpace()},this.getControllerGrip=function(W){let he=v[W];return he===void 0&&(he=new Os,v[W]=he),he.getGripSpace()},this.getHand=function(W){let he=v[W];return he===void 0&&(he=new Os,v[W]=he),he.getHandSpace()};function q(W){let he=S.indexOf(W.inputSource);if(he===-1)return;let ve=v[he];ve!==void 0&&(ve.update(W.inputSource,W.frame,u||r),ve.dispatchEvent({type:W.type,data:W.inputSource}))}function G(){a.removeEventListener("select",q),a.removeEventListener("selectstart",q),a.removeEventListener("selectend",q),a.removeEventListener("squeeze",q),a.removeEventListener("squeezestart",q),a.removeEventListener("squeezeend",q),a.removeEventListener("end",G),a.removeEventListener("inputsourceschange",J);for(let W=0;W<v.length;W++){let he=S[W];he!==null&&(S[W]=null,v[W].disconnect(he))}B=null,j=null,g.reset();for(let W in m)delete m[W];if(e.setRenderTarget(k),f=null,d=null,h=null,a=null,w=null,Ne.stop(),n.isPresenting=!1,e.setPixelRatio(_),e.setSize(b.width,b.height,!1),R!==null){let W=R.camera;W.fov=R.fov,W.zoom=R.zoom,W.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){s=W,n.isPresenting===!0&&Re("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){o=W,n.isPresenting===!0&&Re("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||r},this.setReferenceSpace=function(W){u=W},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(a,t)),h},this.getFrame=function(){return p},this.getSession=function(){return a},this.setSession=async function(W){if(a=W,a!==null){if(k=e.getRenderTarget(),a.addEventListener("select",q),a.addEventListener("selectstart",q),a.addEventListener("selectend",q),a.addEventListener("squeeze",q),a.addEventListener("squeezestart",q),a.addEventListener("squeezeend",q),a.addEventListener("end",G),a.addEventListener("inputsourceschange",J),T.xrCompatible!==!0&&await t.makeXRCompatible(),_=e.getPixelRatio(),e.getSize(b),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ve=null,Le=null,fe=null;T.depth&&(fe=T.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ve=T.stencil?Ci:Ti,Le=T.stencil?ns:mi);let We={colorFormat:t.RGBA8,depthFormat:fe,scaleFactor:s};h=this.getBinding(),d=h.createProjectionLayer(We),a.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),w=new gn(d.textureWidth,d.textureHeight,{format:Zn,type:kn,depthTexture:new Yi(d.textureWidth,d.textureHeight,Le,void 0,void 0,void 0,void 0,void 0,void 0,ve),stencilBuffer:T.stencil,colorSpace:e.outputColorSpace,samples:T.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let ve={antialias:T.antialias,alpha:!0,depth:T.depth,stencil:T.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(a,t,ve),a.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),w=new gn(f.framebufferWidth,f.framebufferHeight,{format:Zn,type:kn,colorSpace:e.outputColorSpace,stencilBuffer:T.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),u=null,r=await a.requestReferenceSpace(o),Ne.setContext(a),Ne.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(a!==null)return a.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function J(W){for(let he=0;he<W.removed.length;he++){let ve=W.removed[he],Le=S.indexOf(ve);Le>=0&&(S[Le]=null,v[Le].disconnect(ve))}for(let he=0;he<W.added.length;he++){let ve=W.added[he],Le=S.indexOf(ve);if(Le===-1){for(let We=0;We<v.length;We++)if(We>=S.length){S.push(ve),Le=We;break}else if(S[We]===null){S[We]=ve,Le=We;break}if(Le===-1)break}let fe=v[Le];fe&&fe.connect(ve)}}function V(W,he){he===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(he.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(a===null)return;let he=W.near,ve=W.far;g.texture!==null&&(g.depthNear>0&&(he=g.depthNear),g.depthFar>0&&(ve=g.depthFar)),P.near=I.near=E.near=he,P.far=I.far=E.far=ve,(B!==P.near||j!==P.far)&&(a.updateRenderState({depthNear:P.near,depthFar:P.far}),B=P.near,j=P.far),P.layers.mask=W.layers.mask|6,E.layers.mask=P.layers.mask&-5,I.layers.mask=P.layers.mask&-3;let Le=W.parent,fe=P.cameras;V(P,Le);for(let We=0;We<fe.length;We++)V(fe[We],Le);P.projectionMatrix.copy(E.projectionMatrix),P.projectionMatrixInverse.copy(E.projectionMatrixInverse),R===null&&W.isPerspectiveCamera&&(R={camera:W,fov:W.fov,zoom:W.zoom}),Z(W,P,Le)};function Z(W,he,ve){ve===null?W.matrix.copy(he.matrixWorld):(W.matrix.copy(ve.matrixWorld),W.matrix.invert(),W.matrix.multiply(he.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(he.projectionMatrix),W.projectionMatrixInverse.copy(he.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=Ka*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(W){l=W,d!==null&&(d.fixedFoveation=W),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=W)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(P)},this.getCameraTexture=function(W){return m[W]};let be=null;function ne(W,he){if(c=he.getViewerPose(u||r),p=he,c!==null){let ve=c.views;f!==null&&(e.setRenderTargetFramebuffer(w,f.framebuffer),e.setRenderTarget(w));let Le=!1;ve.length!==P.cameras.length&&(P.cameras.length=0,Le=!0);for(let Ue=0;Ue<ve.length;Ue++){let ut=ve[Ue],bt=null;if(f!==null)bt=f.getViewport(ut);else{let Jt=h.getViewSubImage(d,ut);bt=Jt.viewport,Ue===0&&(e.setRenderTargetTextures(w,Jt.colorTexture,Jt.depthStencilTexture),e.setRenderTarget(w))}let tt=U[Ue];tt===void 0&&(tt=new Bt,tt.layers.enable(Ue),tt.viewport=new et,U[Ue]=tt),tt.matrix.fromArray(ut.transform.matrix),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.projectionMatrix.fromArray(ut.projectionMatrix),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert(),tt.viewport.set(bt.x,bt.y,bt.width,bt.height),Ue===0&&(P.matrix.copy(tt.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),Le===!0&&P.cameras.push(tt)}let fe=a.enabledFeatures;if(fe&&fe.includes("depth-sensing")&&a.depthUsage=="gpu-optimized"&&x){h=n.getBinding();let Ue=h.getDepthInformation(ve[0]);Ue&&Ue.isValid&&Ue.texture&&g.init(Ue,a.renderState)}if(fe&&fe.includes("camera-access")&&x){e.state.unbindTexture(),h=n.getBinding();for(let Ue=0;Ue<ve.length;Ue++){let ut=ve[Ue].camera;if(ut){let bt=m[ut];bt||(bt=new io,m[ut]=bt);let tt=h.getCameraImage(ut);bt.sourceTexture=tt}}}}for(let ve=0;ve<v.length;ve++){let Le=S[ve],fe=v[ve];Le!==null&&fe!==void 0&&fe.update(Le,he,u||r)}be&&be(W,he),he.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:he}),p=null}let Ne=new Q0;Ne.setAnimationLoop(ne),this.setAnimationLoop=function(W){be=W},this.dispose=function(){}}},hA=new Pe,ub=new He;ub.set(-1,0,0,0,1,0,0,0,1);function dA(i,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,lf(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function a(g,m,T,k,w){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?s(g,m):m.isMeshLambertMaterial?(s(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(s(g,m),h(g,m)):m.isMeshPhongMaterial?(s(g,m),c(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(s(g,m),d(g,m),m.isMeshPhysicalMaterial&&f(g,m,w)):m.isMeshMatcapMaterial?(s(g,m),p(g,m)):m.isMeshDepthMaterial?s(g,m):m.isMeshDistanceMaterial?(s(g,m),x(g,m)):m.isMeshNormalMaterial?s(g,m):m.isLineBasicMaterial?(r(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,T,k):m.isSpriteMaterial?u(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===vn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===vn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let T=e.get(m),k=T.envMap,w=T.envMapRotation;k&&(g.envMap.value=k,g.envMapRotation.value.setFromMatrix4(hA.makeRotationFromEuler(w)).transpose(),k.isCubeTexture&&k.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(ub),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function r(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,T,k){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*T,g.scale.value=k*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function u(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function h(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,T){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===vn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=T.texture,g.transmissionSamplerSize.value.set(T.width,T.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let T=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(T.matrixWorld),g.nearDistance.value=T.shadow.camera.near,g.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:a}}function fA(i,e,t,n){let a={},s={};function r(T,k){let w=k.program;n.uniformBlockBinding(T,w,a[T.id])}function o(T,k){let w=a[T.id];w===void 0&&(p(T),w=l(T),a[T.id]=w,T.addEventListener("dispose",g));let v=k.program;n.updateUBOMapping(T,v);let S=e.render.frame;s[T.id]!==S&&(u(T),s[T.id]=S)}function l(T){let k=i.createBuffer(),w=T.__size,v=T.usage;return i.bindBuffer(i.UNIFORM_BUFFER,k),i.bufferData(i.UNIFORM_BUFFER,w,v),i.bindBuffer(i.UNIFORM_BUFFER,null),k}function u(T){let k=a[T.id],w=T.uniforms,v=T.__cache;i.bindBuffer(i.UNIFORM_BUFFER,k);for(let S=0,b=w.length;S<b;S++){let _=w[S];if(Array.isArray(_))for(let R=0,E=_.length;R<E;R++)c(_[R],S,R,v);else c(_,S,0,v)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function c(T,k,w,v){if(d(T,k,w,v)===!0){let S=T.__offset,b=T.value;if(Array.isArray(b)){let _=0;for(let R=0;R<b.length;R++){let E=b[R],I=x(E,!0);h(E,T.__data,_),_+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else h(b,T.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,T.__data)}}function h(T,k,w){typeof T=="number"||typeof T=="boolean"?k[w]=T:T.isMatrix3?(k[w]=T.elements[0],k[w+1]=T.elements[1],k[w+2]=T.elements[2],k[w+3]=0,k[w+4]=T.elements[3],k[w+5]=T.elements[4],k[w+6]=T.elements[5],k[w+7]=0,k[w+8]=T.elements[6],k[w+9]=T.elements[7],k[w+10]=T.elements[8],k[w+11]=0):ArrayBuffer.isView(T)?k.set(T.subarray(0,k.length-w),w):T.toArray(k,w)}function d(T,k,w,v){let S=T.value,b=k+"_"+w;if(Array.isArray(S)){v[b]===void 0&&(v[b]=[]);let _=v[b],R=!1;for(let E=0;E<S.length;E++)f(S[E],_,E)===!0&&(R=!0);return R}return f(S,v,b)}function f(T,k,w){if(k[w]===void 0)return typeof T=="number"||typeof T=="boolean"?k[w]=T:ArrayBuffer.isView(T)?k[w]=T.slice():k[w]=T.clone(),!0;{let v=k[w];if(typeof T=="number"||typeof T=="boolean"){if(v!==T)return k[w]=T,!0}else{if(ArrayBuffer.isView(T))return!0;if(v.equals(T)===!1)return v.copy(T),!0}}return!1}function p(T){let k=T.uniforms,w=0,v=16;for(let b=0,_=k.length;b<_;b++){let R=Array.isArray(k[b])?k[b]:[k[b]];for(let E=0,I=R.length;E<I;E++){let U=R[E],P=Array.isArray(U.value)?U.value:[U.value],B=Array.isArray(k[b])||Array.isArray(U.value),j=w;for(let G=0,J=P.length;G<J;G++){let V=P[G],Z=x(V,B),be=w%v,ne=be%Z.boundary,Ne=be+ne;w+=ne,Ne!==0&&v-Ne<Z.storage&&(w+=v-Ne),G===0&&(j=w),w+=Z.storage}let q=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new q((w-j)/Float32Array.BYTES_PER_ELEMENT),U.__offset=j}}let S=w%v;return S>0&&(w+=v-S),T.__size=w,T.__cache={},this}function x(T,k){let w={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(w.boundary=4,w.storage=4):T.isVector2?(w.boundary=8,w.storage=8):T.isVector3||T.isColor?(w.boundary=16,w.storage=12):T.isVector4?(w.boundary=16,w.storage=16):T.isMatrix3?(w.boundary=16,w.storage=48):T.isMatrix4?(w.boundary=16,w.storage=64):T.isTexture?Re("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(T)?(w.boundary=16,w.storage=T.byteLength):Re("WebGLRenderer: Unsupported uniform value type.",T),k===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function g(T){let k=T.target;k.removeEventListener("dispose",g),i.deleteBuffer(a[k.id]),delete a[k.id],delete s[k.id]}function m(){for(let T in a)i.deleteBuffer(a[T]);a={},s={}}return{bind:r,update:o,dispose:m}}var pA=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ii=null;function mA(){return Ii===null&&(Ii=new Vs(pA,16,16,Sa,gi),Ii.name="DFG_LUT",Ii.minFilter=It,Ii.magFilter=It,Ii.wrapS=qn,Ii.wrapT=qn,Ii.generateMipmaps=!1,Ii.needsUpdate=!0),Ii}var vc=class{constructor(e={}){let{canvas:t=T0(),context:n=null,depth:a=!0,stencil:s=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:f=kn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=r;let x=f,g=new Set([Du,Nu,Lu]),m=new Set([kn,mi,Qs,ns,Cu,Pu]),T=new Uint32Array(4),k=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[],intensity:[]},v=null,S=null,b=[],_=[],R=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ei,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,I=!1,U=null,P=null,B=null,j=null;this._outputColorSpace=Pt;let q=0,G=0,J=null,V=-1,Z=null,be=new et,ne=new et,Ne=null,W=new Ce(0),he=0,ve=t.width,Le=t.height,fe=1,We=null,Nt=null,Ue=new et(0,0,ve,Le),ut=new et(0,0,ve,Le),bt=!1,tt=new _a,Jt=new hu,kt=!1,jn=!1,xt=new Pe,ri=new D,Zt=new et,Nn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Vn=!1;function Wn(){return J===null?fe:1}let N=n;function Kn(M,L){return t.getContext(M,L)}let _t,vt,oe,zt,Be,Ve,A,y,O,Q,Y,se,le,X,$,re,ye,C,K,ee,ie,de,pe;try{let M={alpha:!0,depth:a,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:c,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Ke,!1),t.addEventListener("webglcontextrestored",ke,!1),t.addEventListener("webglcontextcreationerror",me,!1),N===null){let L="webgl2";if(N=Kn(L,M),N===null)throw Kn(L)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Oe()}catch(M){throw t.removeEventListener("webglcontextlost",Ke,!1),t.removeEventListener("webglcontextrestored",ke,!1),t.removeEventListener("webglcontextcreationerror",me,!1),Fe("WebGLRenderer: "+M.message),M}function Oe(){_t=new AT(N),_t.init(),ie=new lA(N,_t),vt=new mT(N,_t,e,ie),oe=new rA(N,_t),vt.reversedDepthBuffer&&d&&oe.buffers.depth.setReversed(!0),P=N.createFramebuffer(),B=N.createFramebuffer(),j=N.createFramebuffer(),zt=new RT(N),Be=new Kw,Ve=new oA(N,_t,oe,Be,vt,ie,zt),A=new wT(E),y=new Ey(N),de=new fT(N,y),O=new kT(N,y,zt,de),Q=new PT(N,O,y,de,zt),C=new CT(N,vt,Ve),$=new gT(Be),Y=new Ww(E,A,_t,vt,de,$),se=new dA(E,Be),le=new qw,X=new eA(_t),ye=new dT(E,A,oe,Q,p,l),re=new sA(E,Q,vt),pe=new fA(N,zt,vt,oe),K=new pT(N,_t,zt),ee=new ET(N,_t,zt),zt.programs=Y.programs,E.capabilities=vt,E.extensions=_t,E.properties=Be,E.renderLists=le,E.shadowMap=re,E.state=oe,E.info=zt}x!==kn&&(R=new LT(x,t.width,t.height,o,a,s));let te=new kf(E,N);this.xr=te,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let M=_t.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=_t.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return fe},this.setPixelRatio=function(M){M===void 0||M===fe||(fe=M,this.setSize(ve,Le,!1))},this.getSize=function(M){return M.set(ve,Le)},this.setSize=function(M,L,H=!0){if(te.isPresenting){Re("WebGLRenderer: Can't change size while VR device is presenting.");return}ve=M,Le=L,t.width=Math.floor(M*fe),t.height=Math.floor(L*fe),H===!0&&(t.style.width=M+"px",t.style.height=L+"px"),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,M,L)},this.getDrawingBufferSize=function(M){return M.set(ve*fe,Le*fe).floor()},this.setDrawingBufferSize=function(M,L,H){ve=M,Le=L,fe=H,t.width=Math.floor(M*H),t.height=Math.floor(L*H),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,M,L)},this.setEffects=function(M){if(x===kn){Fe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let L=0;L<M.length;L++)if(M[L].isOutputPass===!0){Re("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(be)},this.getViewport=function(M){return M.copy(Ue)},this.setViewport=function(M,L,H,F){M.isVector4?Ue.set(M.x,M.y,M.z,M.w):Ue.set(M,L,H,F),oe.viewport(be.copy(Ue).multiplyScalar(Wn()).round())},this.getScissor=function(M){return M.copy(ut)},this.setScissor=function(M,L,H,F){M.isVector4?ut.set(M.x,M.y,M.z,M.w):ut.set(M,L,H,F),oe.scissor(ne.copy(ut).multiplyScalar(Wn()).round())},this.getScissorTest=function(){return bt},this.setScissorTest=function(M){oe.setScissorTest(bt=M)},this.setOpaqueSort=function(M){We=M},this.setTransparentSort=function(M){Nt=M},this.getClearColor=function(M){return M.copy(ye.getClearColor())},this.setClearColor=function(){ye.setClearColor(...arguments)},this.getClearAlpha=function(){return ye.getClearAlpha()},this.setClearAlpha=function(){ye.setClearAlpha(...arguments)},this.clear=function(M=!0,L=!0,H=!0){let F=0;if(M){let z=!1;if(J!==null){let ue=J.texture.format;z=g.has(ue)}if(z){let ue=J.texture.type,Te=m.has(ue),ce=ye.getClearColor(),xe=ye.getClearAlpha(),Ie=ce.r,ze=ce.g,nt=ce.b;Te?(T[0]=Ie,T[1]=ze,T[2]=nt,T[3]=xe,N.clearBufferuiv(N.COLOR,0,T)):(k[0]=Ie,k[1]=ze,k[2]=nt,k[3]=xe,N.clearBufferiv(N.COLOR,0,k))}else F|=N.COLOR_BUFFER_BIT}L&&(F|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),H&&(F|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F!==0&&N.clear(F)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),U=M},this.dispose=function(){t.removeEventListener("webglcontextlost",Ke,!1),t.removeEventListener("webglcontextrestored",ke,!1),t.removeEventListener("webglcontextcreationerror",me,!1),R!==null&&R.dispose(),ye.dispose(),le.dispose(),X.dispose(),Ve.dispose(),Be.dispose(),A.dispose(),Q.dispose(),O.dispose(),de.dispose(),pe.dispose(),Y.dispose(),te.dispose(),te.removeEventListener("sessionstart",jm),te.removeEventListener("sessionend",Vm),Na.stop()};function Ke(M){M.preventDefault(),Wr("WebGLRenderer: Context Lost."),I=!0}function ke(){Wr("WebGLRenderer: Context Restored."),I=!1;let M=zt.autoReset,L=re.enabled,H=re.autoUpdate,F=re.needsUpdate,z=re.type;Oe(),zt.autoReset=M,re.enabled=L,re.autoUpdate=H,re.needsUpdate=F,re.type=z}function me(M){Fe("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function Xe(M){let L=M.target;L.removeEventListener("dispose",Xe),Dt(L)}function Dt(M){oi(M),Be.remove(M)}function oi(M){let L=Be.get(M).programs;L!==void 0&&(L.forEach(function(H){Y.releaseProgram(H)}),(M.isShaderMaterial||M.isNodeMaterial)&&Y.releaseShaderCache(M))}this.renderBufferDirect=function(M,L,H,F,z,ue){L===null&&(L=Nn);let Te=z.isMesh&&z.matrixWorld.determinantAffine()<0,ce=vv(M,L,H,F,z);oe.setMaterial(F,Te);let xe=H.index,Ie=1;if(F.wireframe===!0){if(xe=O.getWireframeAttribute(H),xe===void 0)return;Ie=2}let ze=H.drawRange,nt=H.attributes.position,Ae=ze.start*Ie,Ze=(ze.start+ze.count)*Ie;ue!==null&&(Ae=Math.max(Ae,ue.start*Ie),Ze=Math.min(Ze,(ue.start+ue.count)*Ie)),xe!==null?(Ae=Math.max(Ae,0),Ze=Math.min(Ze,xe.count)):nt!=null&&(Ae=Math.max(Ae,0),Ze=Math.min(Ze,nt.count));let Et=Ze-Ae;if(Et<0||Et===1/0)return;de.setup(z,F,ce,H,xe);let ft,dt=K;if(xe!==null&&(ft=y.get(xe),dt=ee,dt.setIndex(ft)),z.isMesh)F.wireframe===!0?(oe.setLineWidth(F.wireframeLinewidth*Wn()),dt.setMode(N.LINES)):dt.setMode(N.TRIANGLES);else if(z.isLine){let an=F.linewidth;an===void 0&&(an=1),oe.setLineWidth(an*Wn()),z.isLineSegments?dt.setMode(N.LINES):z.isLineLoop?dt.setMode(N.LINE_LOOP):dt.setMode(N.LINE_STRIP)}else z.isPoints?dt.setMode(N.POINTS):z.isSprite&&dt.setMode(N.TRIANGLES);if(z.isBatchedMesh)if(_t.get("WEBGL_multi_draw"))dt.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let an=z._multiDrawStarts,we=z._multiDrawCounts,dn=z._multiDrawCount,st=xe?y.get(xe).bytesPerElement:1,Da=Be.get(F).currentProgram.getUniforms();for(let sn=0;sn<dn;sn++)Da.setValue(N,"_gl_DrawID",sn),dt.render(an[sn]/st,we[sn])}else if(z.isInstancedMesh)dt.renderInstances(Ae,Et,z.count);else if(H.isInstancedBufferGeometry){let an=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,we=Math.min(H.instanceCount,an);dt.renderInstances(Ae,Et,we)}else dt.render(Ae,Et)};function Hm(M,L,H,F){U!==null&&M.isNodeMaterial&&U.setObject(F,M),kt===!0&&$.setState(M,H,!1),M.transparent===!0&&M.side===Jn&&M.forceSinglePass===!1?(M.side=vn,M.needsUpdate=!0,Cr(M,L,F),M.side=ki,M.needsUpdate=!0,Cr(M,L,F),M.side=Jn):Cr(M,L,F)}this.compile=function(M,L,H=null){H===null&&(H=M),U!==null&&U.renderStart(M,L,H),S=X.get(H),S.init(L),_.push(S),H.traverseVisible(function(z){z.isLight&&z.layers.test(L.layers)&&(S.pushLight(z),z.castShadow&&S.pushShadow(z))}),M!==H&&M.traverseVisible(function(z){z.isLight&&z.layers.test(L.layers)&&(S.pushLight(z),z.castShadow&&S.pushShadow(z))}),S.setupLights(),U!==null&&U.updateLights(S.state.lightsArray),jn=this.localClippingEnabled,kt=$.init(this.clippingPlanes,jn),kt===!0&&$.setGlobalState(this.clippingPlanes,L),U!==null&&re.render(S.state.shadowsArray,H,L);let F=new Set;return M.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let ue=z.material;if(ue)if(Array.isArray(ue))for(let Te=0;Te<ue.length;Te++){let ce=ue[Te];Hm(ce,H,L,z),F.add(ce)}else Hm(ue,H,L,z),F.add(ue)}),S=_.pop(),U!==null&&U.renderEnd(),F},this.compileAsync=function(M,L,H=null){let F=this.compile(M,L,H);return new Promise(z=>{function ue(){if(F.forEach(function(Te){let xe=Be.get(Te).currentProgram;(xe===void 0||xe.isReady())&&F.delete(Te)}),F.size===0){z(M);return}setTimeout(ue,10)}_t.get("KHR_parallel_shader_compile")!==null?ue():setTimeout(ue,10)})};let Yh=null;function xv(M){Yh&&Yh(M)}function jm(){Na.stop()}function Vm(){Na.start()}let Na=new Q0;Na.setAnimationLoop(xv),typeof self<"u"&&Na.setContext(self),this.setAnimationLoop=function(M){Yh=M,te.setAnimationLoop(M),M===null?Na.stop():Na.start()},te.addEventListener("sessionstart",jm),te.addEventListener("sessionend",Vm),this.render=function(M,L){if(L!==void 0&&L.isCamera!==!0){Fe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;U!==null&&U.renderStart(M,L);let H=te.enabled===!0&&te.isPresenting===!0,F=R!==null&&(J===null||H)&&R.begin(E,J);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),te.enabled===!0&&te.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(te.cameraAutoUpdate===!0&&te.updateCamera(L),L=te.getCamera()),M.isScene===!0&&M.onBeforeRender(E,M,L,J),S=X.get(M,_.length),S.init(L),S.state.textureUnits=Ve.getTextureUnits(),_.push(S),xt.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),L.isArrayCamera?Jt.setFromArrayCamera(L):tt.setFromProjectionMatrix(xt,$n,L.reversedDepth),jn=this.localClippingEnabled,kt=$.init(this.clippingPlanes,jn),v=le.get(M,b.length),v.init(),b.push(v),this.info.render.frame++,te.enabled===!0&&te.isPresenting===!0){let Te=E.xr.getDepthSensingMesh();Te!==null&&Jh(Te,L,-1/0,E.sortObjects)}Jh(M,L,0,E.sortObjects),v.finish(),U!==null&&U.updateLights(S.state.lightsArray),E.sortObjects===!0&&v.sort(We,Nt),Vn=te.enabled===!1||te.isPresenting===!1||te.hasDepthSensing()===!1,Vn&&ye.addToRenderList(v,M),this.info.autoReset===!0&&this.info.reset(),kt===!0&&$.beginShadows();let z=S.state.shadowsArray;if(re.render(z,M,L),kt===!0&&$.endShadows(),(F&&R.hasRenderPass())===!1){let Te=v.opaque,ce=v.transmissive;if(S.setupLights(),L.isArrayCamera){let xe=L.cameras;if(ce.length>0)for(let Ie=0,ze=xe.length;Ie<ze;Ie++){let nt=xe[Ie];Km(Te,ce,M,nt)}Vn&&ye.render(M);for(let Ie=0,ze=xe.length;Ie<ze;Ie++){let nt=xe[Ie];Wm(v,M,nt,nt.viewport)}}else ce.length>0&&Km(Te,ce,M,L),Vn&&ye.render(M),Wm(v,M,L)}J!==null&&G===0&&(Ve.updateMultisampleRenderTarget(J),Ve.updateRenderTargetMipmap(J)),F&&R.end(E),M.isScene===!0&&M.onAfterRender(E,M,L),de.resetDefaultState(),V=-1,Z=null,_.pop(),_.length>0?(S=_[_.length-1],Ve.setTextureUnits(S.state.textureUnits),kt===!0&&$.setGlobalState(E.clippingPlanes,S.state.camera)):S=null,b.pop(),b.length>0?v=b[b.length-1]:v=null,U!==null&&U.renderEnd()};function Jh(M,L,H,F){if(M.visible===!1)return;if(M.layers.test(L.layers)){if(M.isGroup)H=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(L);else if(M.isLight)S.pushLight(M),M.castShadow&&S.pushShadow(M);else if(M.isSprite){let Te=L.isArrayCamera?Jt:tt;if(!M.frustumCulled||M.intersectsFrustum(Te)){F&&Zt.setFromMatrixPosition(M.matrixWorld).applyMatrix4(xt);let ce=Q.update(M),xe=M.material;xe.visible&&v.push(M,ce,xe,H,Zt.z,null,L)}}else if(M.isMesh||M.isLine||M.isPoints){let Te=L.isArrayCamera?Jt:tt;if(!M.frustumCulled||M.intersectsFrustum(Te)){let ce=Q.update(M),xe=M.material;if(F&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Zt.copy(M.boundingSphere.center)):(ce.boundingSphere===null&&ce.computeBoundingSphere(),Zt.copy(ce.boundingSphere.center)),Zt.applyMatrix4(M.matrixWorld).applyMatrix4(xt)),Array.isArray(xe)){let Ie=ce.groups;for(let ze=0,nt=Ie.length;ze<nt;ze++){let Ae=Ie[ze],Ze=xe[Ae.materialIndex];Ze&&Ze.visible&&v.push(M,ce,Ze,H,Zt.z,Ae,L)}}else xe.visible&&v.push(M,ce,xe,H,Zt.z,null,L)}}}let ue=M.children;for(let Te=0,ce=ue.length;Te<ce;Te++)Jh(ue[Te],L,H,F)}function Wm(M,L,H,F){let{opaque:z,transmissive:ue,transparent:Te}=M;S.setupLightsView(H),kt===!0&&$.setGlobalState(E.clippingPlanes,H),F&&oe.viewport(be.copy(F)),z.length>0&&yl(z,L,H),ue.length>0&&yl(ue,L,H),Te.length>0&&yl(Te,L,H),oe.buffers.depth.setTest(!0),oe.buffers.depth.setMask(!0),oe.buffers.color.setMask(!0),oe.setPolygonOffset(!1)}function Km(M,L,H,F){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[F.id]===void 0){let Ae=_t.has("EXT_color_buffer_half_float")||_t.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[F.id]=new gn(1,1,{generateMipmaps:!0,type:Ae?gi:kn,minFilter:Ri,samples:Math.max(4,vt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:$e.workingColorSpace})}let ue=S.state.transmissionRenderTarget[F.id],Te=F.viewport||be;ue.setSize(Te.z*E.transmissionResolutionScale,Te.w*E.transmissionResolutionScale);let ce=E.getRenderTarget(),xe=E.getActiveCubeFace(),Ie=E.getActiveMipmapLevel();E.setRenderTarget(ue),E.getClearColor(W),he=E.getClearAlpha(),he<1&&E.setClearColor(16777215,.5),E.clear(),Vn&&ye.render(H);let ze=E.toneMapping;E.toneMapping=Ei;let nt=F.viewport;if(F.viewport!==void 0&&(F.viewport=void 0),S.setupLightsView(F),kt===!0&&$.setGlobalState(E.clippingPlanes,F),yl(M,H,F),Ve.updateMultisampleRenderTarget(ue),Ve.updateRenderTargetMipmap(ue),_t.has("WEBGL_multisampled_render_to_texture")===!1){let Ae=!1;for(let Ze=0,Et=L.length;Ze<Et;Ze++){let ft=L[Ze],{object:dt,geometry:an,material:we,group:dn}=ft;if(we.side===Jn&&dt.layers.test(F.layers)){let st=we.side;we.side=vn,we.needsUpdate=!0,Xm(dt,H,F,an,we,dn),we.side=st,we.needsUpdate=!0,Ae=!0}}Ae===!0&&(Ve.updateMultisampleRenderTarget(ue),Ve.updateRenderTargetMipmap(ue))}E.setRenderTarget(ce,xe,Ie),E.setClearColor(W,he),nt!==void 0&&(F.viewport=nt),E.toneMapping=ze}function yl(M,L,H){let F=L.isScene===!0?L.overrideMaterial:null;for(let z=0,ue=M.length;z<ue;z++){let Te=M[z],{object:ce,geometry:xe,group:Ie}=Te,ze=Te.material;ze.allowOverride===!0&&F!==null&&(ze=F),ce.layers.test(H.layers)&&Xm(ce,L,H,xe,ze,Ie)}}function Xm(M,L,H,F,z,ue){U!==null&&z.isNodeMaterial&&U.setObject(M,z),M.onBeforeRender(E,L,H,F,z,ue),M.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),z.onBeforeRender(E,L,H,F,M,ue),z.transparent===!0&&z.side===Jn&&z.forceSinglePass===!1?(z.side=vn,z.needsUpdate=!0,E.renderBufferDirect(H,L,F,z,M,ue),z.side=ki,z.needsUpdate=!0,E.renderBufferDirect(H,L,F,z,M,ue),z.side=Jn):E.renderBufferDirect(H,L,F,z,M,ue),M.onAfterRender(E,L,H,F,z,ue)}function qm(M){let L=0;for(let H of M)H.texture!==null&&L++;return L}function Cr(M,L,H){L.isScene!==!0&&(L=Nn);let F=Be.get(M),z=S.state.lights,ue=S.state.shadowsArray,Te=z.state.version,ce=Y.getParameters(M,z.state,ue,L,H,S.state.lightProbeGridArray),xe=Y.getProgramCacheKey(ce),Ie=F.programs;F.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?L.environment:null,F.fog=L.fog;let ze=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;F.envMap=A.get(M.envMap||F.environment,ze),F.envMapRotation=F.environment!==null&&M.envMap===null?L.environmentRotation:M.envMapRotation,Ie===void 0&&(M.addEventListener("dispose",Xe),Ie=new Map,F.programs=Ie,F.programVariants=new Map);let nt=Ie.get(xe);if(nt!==void 0){if(F.currentProgram===nt&&F.lightsStateVersion===Te)return Ym(M,ce),nt}else ce.uniforms=Y.getUniforms(M),U!==null&&M.isNodeMaterial&&U.build(M,H,ce),M.onBeforeCompile(ce,E),nt=Y.acquireProgram(ce,xe),Ie.set(xe,nt),F.uniforms=ce.uniforms;let Ae=F.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Ae.clippingPlanes=$.uniform),Ym(M,ce),F.needsLights=Mv(M),F.lightsStateVersion=Te,F.needsLights&&(Ae.ambientLightColor.value=z.state.ambient,Ae.sunLights.value=z.state.sun,Ae.sunLightShadows.value=z.state.sunShadow,Ae.directionalLights.value=z.state.directional,Ae.directionalLightShadows.value=z.state.directionalShadow,Ae.spotLights.value=z.state.spot,Ae.spotLightShadows.value=z.state.spotShadow,Ae.rectAreaLights.value=z.state.rectArea,Ae.ltc_1.value=z.state.rectAreaLTC1,Ae.ltc_2.value=z.state.rectAreaLTC2,Ae.pointLights.value=z.state.point,Ae.pointLightShadows.value=z.state.pointShadow,Ae.hemisphereLights.value=z.state.hemi,Ae.sunShadowMatrix.value=z.state.sunShadowMatrix,Ae.sunShadowCascade.value=z.state.sunShadowCascade,Ae.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Ae.spotLightMatrix.value=z.state.spotLightMatrix,Ae.spotLightMap.value=z.state.spotLightMap,Ae.pointShadowMatrix.value=z.state.pointShadowMatrix),F.numLightProbeGrids=qm(S.state.lightProbeGridArray),F.currentProgram=nt,F.uniformsList=null,nt}function _v(M,L,H,F,z){let ue=Be.get(M),Te=ue.currentProgram.id+","+F+","+z,ce=ue.programVariants.get(Te);return ce===void 0?(ce=Cr(M,L,H),ue.programVariants.set(Te,ce)):(ue.currentProgram=ce,ue.uniformsList=null,ue.outputColorSpace=F,ue.toneMapping=z),ce}function $m(M){if(M.uniformsList===null){let L=M.currentProgram.getUniforms();M.uniformsList=tr.seqWithValue(L.seq,M.uniforms)}return M.uniformsList}function Ym(M,L){let H=Be.get(M);H.outputColorSpace=L.outputColorSpace,H.batching=L.batching,H.batchingColor=L.batchingColor,H.instancing=L.instancing,H.instancingColor=L.instancingColor,H.instancingMorph=L.instancingMorph,H.skinning=L.skinning,H.morphTargets=L.morphTargets,H.morphNormals=L.morphNormals,H.morphColors=L.morphColors,H.morphTargetsCount=L.morphTargetsCount,H.numClippingPlanes=L.numClippingPlanes,H.numIntersection=L.numClipIntersection,H.vertexAlphas=L.vertexAlphas,H.vertexTangents=L.vertexTangents,H.toneMapping=L.toneMapping}function vv(M,L,H,F,z){L.isScene!==!0&&(L=Nn),Ve.resetTextureUnits();let ue=L.fog,Te=F.isMeshStandardMaterial||F.isMeshLambertMaterial||F.isMeshPhongMaterial?L.environment:null,ce=J===null?E.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:$e.workingColorSpace,xe=F.isMeshStandardMaterial||F.isMeshLambertMaterial&&!F.envMap||F.isMeshPhongMaterial&&!F.envMap,Ie=A.get(F.envMap||Te,xe),ze=F.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,nt=!!H.attributes.tangent&&(!!F.normalMap||F.anisotropy>0),Ae=!!H.morphAttributes.position,Ze=!!H.morphAttributes.normal,Et=!!H.morphAttributes.color,ft=Ei;F.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(ft=E.toneMapping);let dt=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,an=dt!==void 0?dt.length:0,we=Be.get(F),dn=S.state.lights;if(kt===!0&&(jn===!0||M!==Z)){let mt=M===Z&&F.id===V;$.setState(F,M,mt)}let st=!1,Da=!1;F.version===we.__version?we.needsLights&&we.lightsStateVersion!==dn.state.version||z.isBatchedMesh&&we.batching===!1||!z.isBatchedMesh&&we.batching===!0||z.isBatchedMesh&&we.batchingColor===!0&&z._colorsTexture===null||z.isBatchedMesh&&we.batchingColor===!1&&z._colorsTexture!==null||z.isInstancedMesh&&we.instancing===!1||!z.isInstancedMesh&&we.instancing===!0||z.isSkinnedMesh&&we.skinning===!1||!z.isSkinnedMesh&&we.skinning===!0||z.isInstancedMesh&&we.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&we.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&we.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&we.instancingMorph===!1&&z.morphTexture!==null||we.envMap!==Ie||F.fog===!0&&we.fog!==ue||we.numClippingPlanes!==void 0&&(we.numClippingPlanes!==$.numPlanes||we.numIntersection!==$.numIntersection)||we.vertexAlphas!==ze||we.vertexTangents!==nt||we.morphTargets!==Ae||we.morphNormals!==Ze||we.morphColors!==Et||we.morphTargetsCount!==an||we.numLightProbeGrids!==qm(S.state.lightProbeGridArray)?st=!0:(we.outputColorSpace!==ce||we.toneMapping!==ft)&&(Da=!0):(st=!0,we.__version=F.version);let sn=we.currentProgram;(st===!0||Da===!0)&&(sn=Da===!0?_v(F,L,z,ce,ft):Cr(F,L,z),U&&F.isNodeMaterial&&U.onUpdateProgram(F,sn,we));let Ml=!1,da=!1,Ua=!1,at=sn.getUniforms(),qt=we.uniforms;if(oe.useProgram(sn.program)&&(Ml=!0,da=!0,Ua=!0),F.id!==V&&(V=F.id,da=!0),Ml||Z!==M){oe.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),at.setValue(N,"projectionMatrix",M.projectionMatrix),at.setValue(N,"viewMatrix",M.matrixWorldInverse);let Gt=at.map.cameraPosition;Gt!==void 0&&Gt.setValue(N,ri.setFromMatrixPosition(M.matrixWorld)),vt.logarithmicDepthBuffer&&at.setValue(N,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(F.isMeshPhongMaterial||F.isMeshToonMaterial||F.isMeshLambertMaterial||F.isMeshBasicMaterial||F.isMeshStandardMaterial||F.isShaderMaterial)&&at.setValue(N,"isOrthographic",M.isOrthographicCamera===!0),Z!==M&&(Z=M,da=!0,Ua=!0)}if(we.needsLights&&(dn.state.sunShadowMap.length>0&&at.setValue(N,"sunShadowMap",dn.state.sunShadowMap,Ve),dn.state.directionalShadowMap.length>0&&at.setValue(N,"directionalShadowMap",dn.state.directionalShadowMap,Ve),dn.state.spotShadowMap.length>0&&at.setValue(N,"spotShadowMap",dn.state.spotShadowMap,Ve),dn.state.pointShadowMap.length>0&&at.setValue(N,"pointShadowMap",dn.state.pointShadowMap,Ve)),z.isSkinnedMesh){at.setOptional(N,z,"bindMatrix"),at.setOptional(N,z,"bindMatrixInverse");let mt=z.skeleton;mt&&(mt.boneTexture===null&&mt.computeBoneTexture(),at.setValue(N,"boneTexture",mt.boneTexture,Ve))}z.isBatchedMesh&&(at.setOptional(N,z,"batchingTexture"),at.setValue(N,"batchingTexture",z._matricesTexture,Ve),at.setOptional(N,z,"batchingIdTexture"),at.setValue(N,"batchingIdTexture",z._indirectTexture,Ve),at.setOptional(N,z,"batchingColorTexture"),z._colorsTexture!==null&&at.setValue(N,"batchingColorTexture",z._colorsTexture,Ve));let li=H.morphAttributes;if((li.position!==void 0||li.normal!==void 0||li.color!==void 0)&&C.update(z,H,sn),(da||we.receiveShadow!==z.receiveShadow)&&(we.receiveShadow=z.receiveShadow,at.setValue(N,"receiveShadow",z.receiveShadow)),(F.isMeshStandardMaterial||F.isMeshLambertMaterial||F.isMeshPhongMaterial)&&F.envMap===null&&L.environment!==null&&(qt.envMapIntensity.value=L.environmentIntensity),qt.dfgLUT!==void 0&&(qt.dfgLUT.value=mA()),da){if(at.setValue(N,"toneMappingExposure",E.toneMappingExposure),we.needsLights&&yv(qt,Ua),ue&&F.fog===!0&&se.refreshFogUniforms(qt,ue),se.refreshMaterialUniforms(qt,F,fe,Le,S.state.transmissionRenderTarget[M.id]),we.needsLights&&we.numLightProbeGrids>0){let mt=w,Gt=0;for(let vi of S.state.lightProbeGridArray)vi.texture!==null&&(mt.textures[Gt]=vi.texture,mt.min[Gt]=vi.boundingBox.min,mt.max[Gt]=vi.boundingBox.max,mt.resolution[Gt]=vi.resolution,mt.intensity[Gt]=vi.intensity,Gt++);for(let vi in mt)mt[vi].length=Gt;qt.probesSH.value=mt.textures,qt.probesMin.value=mt.min,qt.probesMax.value=mt.max,qt.probesResolution.value=mt.resolution,qt.probesIntensity.value=mt.intensity}tr.upload(N,$m(we),qt,Ve)}if(F.isShaderMaterial&&F.uniformsNeedUpdate===!0&&(tr.upload(N,$m(we),qt,Ve),F.uniformsNeedUpdate=!1),F.isSpriteMaterial&&at.setValue(N,"center",z.center),at.setValue(N,"modelViewMatrix",z.modelViewMatrix),at.setValue(N,"normalMatrix",z.normalMatrix),at.setValue(N,"modelMatrix",z.matrixWorld),F.uniformsGroups!==void 0){let mt=F.uniformsGroups;for(let Gt=0,vi=mt.length;Gt<vi;Gt++){let Zm=mt[Gt];pe.update(Zm,sn),pe.bind(Zm,sn)}}return sn}function yv(M,L){M.ambientLightColor.needsUpdate=L,M.sunLights.needsUpdate=L,M.sunLightShadows.needsUpdate=L,M.directionalLights.needsUpdate=L,M.directionalLightShadows.needsUpdate=L,M.pointLights.needsUpdate=L,M.pointLightShadows.needsUpdate=L,M.spotLights.needsUpdate=L,M.spotLightShadows.needsUpdate=L,M.rectAreaLights.needsUpdate=L,M.hemisphereLights.needsUpdate=L}function Mv(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return J},this.setRenderTargetTextures=function(M,L,H){let F=Be.get(M);F.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,F.__autoAllocateDepthBuffer===!1&&(F.__useRenderToTexture=!1),Be.get(M.texture).__webglTexture=L,Be.get(M.depthTexture).__webglTexture=F.__autoAllocateDepthBuffer?void 0:H,F.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,L){let H=Be.get(M);H.__webglFramebuffer=L,H.__useDefaultFramebuffer=L===void 0},this.setRenderTarget=function(M,L=0,H=0){J=M,q=L,G=H;let F=null,z=!1,ue=!1;if(M){let ce=Be.get(M);if(ce.__useDefaultFramebuffer!==void 0){oe.bindFramebuffer(N.FRAMEBUFFER,ce.__webglFramebuffer),be.copy(M.viewport),ne.copy(M.scissor),Ne=M.scissorTest,oe.viewport(be),oe.scissor(ne),oe.setScissorTest(Ne),V=-1;return}else if(ce.__webglFramebuffer===void 0)Ve.setupRenderTarget(M);else if(ce.__hasExternalTextures)Ve.rebindTextures(M,Be.get(M.texture).__webglTexture,Be.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let ze=M.depthTexture;if(ce.__boundDepthTexture!==ze){if(ze!==null&&Be.has(ze)&&(M.width!==ze.image.width||M.height!==ze.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ve.setupDepthRenderbuffer(M)}}let xe=M.texture;(xe.isData3DTexture||xe.isDataArrayTexture||xe.isCompressedArrayTexture)&&(ue=!0);let Ie=Be.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Ie[L])?F=Ie[L][H]:F=Ie[L],z=!0):M.samples>0&&Ve.useMultisampledRTT(M)===!1?F=Be.get(M).__webglMultisampledFramebuffer:Array.isArray(Ie)?F=Ie[H]:F=Ie,be.copy(M.viewport),ne.copy(M.scissor),Ne=M.scissorTest}else be.copy(Ue).multiplyScalar(fe).round(),ne.copy(ut).multiplyScalar(fe).round(),Ne=bt;if(H!==0&&(F=P),oe.bindFramebuffer(N.FRAMEBUFFER,F)&&oe.drawBuffers(M,F),oe.viewport(be),oe.scissor(ne),oe.setScissorTest(Ne),z){let ce=Be.get(M.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+L,ce.__webglTexture,H)}else if(ue){let ce=L;for(let xe=0;xe<M.textures.length;xe++){let Ie=Be.get(M.textures[xe]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+xe,Ie.__webglTexture,H,ce)}}else if(M!==null&&H!==0){let ce=Be.get(M.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,ce.__webglTexture,H)}V=-1};function Jm(M){let L=Be.get(M);return(L.__readFormat!==M.format||L.__readType!==M.type)&&(L.__readFormat=M.format,L.__readType=M.type,L.__formatReadable=vt.textureFormatReadable(M.format),L.__typeReadable=vt.textureTypeReadable(M.type)),L}this.readRenderTargetPixels=function(M,L,H,F,z,ue,Te,ce=0){if(!(M&&M.isWebGLRenderTarget)){Fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xe=Be.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Te!==void 0&&(xe=xe[Te]),Array.isArray(xe)&&(xe=xe[0]),xe){let Ie=oe.getBoundFramebuffer(N.READ_FRAMEBUFFER);oe.bindFramebuffer(N.READ_FRAMEBUFFER,xe);try{let ze=M.textures[ce],nt=ze.format,Ae=ze.type;M.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+ce);let Ze=Jm(ze);if(Ze.__formatReadable===!1){Fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ze.__typeReadable===!1){Fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=M.width-F&&H>=0&&H<=M.height-z&&N.readPixels(L,H,F,z,ie.convert(nt),ie.convert(Ae),ue)}finally{oe.bindFramebuffer(N.READ_FRAMEBUFFER,Ie)}}},this.readRenderTargetPixelsAsync=async function(M,L,H,F,z,ue,Te,ce=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xe=Be.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Te!==void 0&&(xe=xe[Te]),Array.isArray(xe)&&(xe=xe[0]),xe)if(L>=0&&L<=M.width-F&&H>=0&&H<=M.height-z){let Ie=oe.getBoundFramebuffer(N.READ_FRAMEBUFFER);oe.bindFramebuffer(N.READ_FRAMEBUFFER,xe);let ze=M.textures[ce],nt=ze.format,Ae=ze.type;M.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+ce);let Ze=Jm(ze);if(Ze.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ze.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Et=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Et),N.bufferData(N.PIXEL_PACK_BUFFER,ue.byteLength,N.STREAM_READ),N.readPixels(L,H,F,z,ie.convert(nt),ie.convert(Ae),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),oe.bindFramebuffer(N.READ_FRAMEBUFFER,Ie);let ft=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await A0(N,ft,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Et),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,ue),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(Et),N.deleteSync(ft),ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,L=null,H=0){let F=Math.pow(2,-H),z=Math.floor(M.image.width*F),ue=Math.floor(M.image.height*F),Te=L!==null?L.x:0,ce=L!==null?L.y:0;Ve.setTexture2D(M,0),oe.activeTexture(N.TEXTURE0),N.copyTexSubImage2D(N.TEXTURE_2D,H,0,0,Te,ce,z,ue),oe.unbindTexture()},this.copyTextureToTexture=function(M,L,H=null,F=null,z=0,ue=0){let Te,ce,xe,Ie,ze,nt,Ae,Ze,Et,ft=M.isCompressedTexture?M.mipmaps[ue]:M.image;if(H!==null)Te=H.max.x-H.min.x,ce=H.max.y-H.min.y,xe=H.isBox3?H.max.z-H.min.z:1,Ie=H.min.x,ze=H.min.y,nt=H.isBox3?H.min.z:0;else{let at=Math.pow(2,-z);Te=Math.floor(M.width*at),ce=Math.floor(M.height*at),M.isDataArrayTexture?xe=ft.depth:M.isData3DTexture?xe=Math.floor(ft.depth*at):xe=1,Ie=0,ze=0,nt=0}F!==null?(Ae=F.x,Ze=F.y,Et=F.z):(Ae=0,Ze=0,Et=0);let dt=ie.convert(L.format),an=ie.convert(L.type),we;L.isData3DTexture?(Ve.setTexture3D(L,0),we=N.TEXTURE_3D):L.isDataArrayTexture||L.isCompressedArrayTexture?(Ve.setTexture2DArray(L,0),we=N.TEXTURE_2D_ARRAY):(Ve.setTexture2D(L,0),we=N.TEXTURE_2D),oe.activeTexture(N.TEXTURE0),oe.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,L.flipY),oe.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),oe.pixelStorei(N.UNPACK_ALIGNMENT,L.unpackAlignment);let dn=oe.getParameter(N.UNPACK_ROW_LENGTH),st=oe.getParameter(N.UNPACK_IMAGE_HEIGHT),Da=oe.getParameter(N.UNPACK_SKIP_PIXELS),sn=oe.getParameter(N.UNPACK_SKIP_ROWS),Ml=oe.getParameter(N.UNPACK_SKIP_IMAGES);oe.pixelStorei(N.UNPACK_ROW_LENGTH,ft.width),oe.pixelStorei(N.UNPACK_IMAGE_HEIGHT,ft.height),oe.pixelStorei(N.UNPACK_SKIP_PIXELS,Ie),oe.pixelStorei(N.UNPACK_SKIP_ROWS,ze),oe.pixelStorei(N.UNPACK_SKIP_IMAGES,nt);let da=M.isDataArrayTexture||M.isData3DTexture,Ua=L.isDataArrayTexture||L.isData3DTexture;if(M.isDepthTexture){let at=Be.get(M),qt=Be.get(L),li=Be.get(at.__renderTarget),mt=Be.get(qt.__renderTarget);oe.bindFramebuffer(N.READ_FRAMEBUFFER,li.__webglFramebuffer),oe.bindFramebuffer(N.DRAW_FRAMEBUFFER,mt.__webglFramebuffer);for(let Gt=0;Gt<xe;Gt++)da&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Be.get(M).__webglTexture,z,nt+Gt),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Be.get(L).__webglTexture,ue,Et+Gt)),N.blitFramebuffer(Ie,ze,Ie+Te,ze+ce,Ae,Ze,Ae+Te,Ze+ce,N.DEPTH_BUFFER_BIT,N.NEAREST);oe.bindFramebuffer(N.READ_FRAMEBUFFER,null),oe.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(z!==0||M.isRenderTargetTexture||Be.has(M)){let at=Be.get(M),qt=Be.get(L);oe.bindFramebuffer(N.READ_FRAMEBUFFER,B),oe.bindFramebuffer(N.DRAW_FRAMEBUFFER,j);for(let li=0;li<xe;li++)da?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,at.__webglTexture,z,nt+li):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,at.__webglTexture,z),Ua?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,qt.__webglTexture,ue,Et+li):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,qt.__webglTexture,ue),z!==0?N.blitFramebuffer(Ie,ze,Ie+Te,ze+ce,Ae,Ze,Ae+Te,Ze+ce,N.COLOR_BUFFER_BIT,N.NEAREST):Ua?N.copyTexSubImage3D(we,ue,Ae,Ze,Et+li,Ie,ze,Te,ce):N.copyTexSubImage2D(we,ue,Ae,Ze,Ie,ze,Te,ce);oe.bindFramebuffer(N.READ_FRAMEBUFFER,null),oe.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Ua?M.isDataTexture||M.isData3DTexture?N.texSubImage3D(we,ue,Ae,Ze,Et,Te,ce,xe,dt,an,ft.data):L.isCompressedArrayTexture?N.compressedTexSubImage3D(we,ue,Ae,Ze,Et,ft.width,ft.height,xe,dt,ft.data):N.texSubImage3D(we,ue,Ae,Ze,Et,Te,ce,xe,dt,an,ft):M.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,ue,Ae,Ze,Te,ce,dt,an,ft.data):M.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,ue,Ae,Ze,ft.width,ft.height,dt,ft.data):N.texSubImage2D(N.TEXTURE_2D,ue,Ae,Ze,Te,ce,dt,an,ft);oe.pixelStorei(N.UNPACK_ROW_LENGTH,dn),oe.pixelStorei(N.UNPACK_IMAGE_HEIGHT,st),oe.pixelStorei(N.UNPACK_SKIP_PIXELS,Da),oe.pixelStorei(N.UNPACK_SKIP_ROWS,sn),oe.pixelStorei(N.UNPACK_SKIP_IMAGES,Ml),ue===0&&L.generateMipmaps===!0&&L.mipmapsAutoUpdate===!0&&N.generateMipmap(we),oe.unbindTexture()},this.initRenderTarget=function(M){Be.get(M).__webglFramebuffer===void 0&&Ve.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?Ve.setTextureCube(M,0):M.isData3DTexture?Ve.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?Ve.setTexture2DArray(M,0):Ve.setTexture2D(M,0),oe.unbindTexture()},this.resetState=function(){q=0,G=0,J=null,oe.reset(),de.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return $n}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=$e._getDrawingBufferColorSpace(e),t.unpackColorSpace=$e._getUnpackColorSpace()}};function yn(i){let e=[i>>>0,(i^2654435769)>>>0,608135816,1];for(let t=0;t<15;t++)Rn(e);return e}function Rn(i){let e=(i[0]+i[1]|0)+i[3]|0;return i[3]=i[3]+1|0,i[0]=i[1]^i[1]>>>9,i[1]=i[2]+(i[2]<<3)|0,i[2]=(i[2]<<21|i[2]>>>11)+e|0,(e>>>0)/4294967296}function Ta(i,e){let t=Object.keys(e),n=Rn(i)*t.reduce((a,s)=>a+e[s],0);for(let a of t)if(n-=e[a],n<0)return a;return t[t.length-1]}function Lo(i,e){return 1+(Rn(i)*2-1)*e}var fb=45,Ef={kritis:1802660212,jarahan:1784771169,jeda:1785029729},Fn=(i,e)=>i[Math.min(e??1,i.length)-1],Do=(i,e)=>i.sekutu[e]??i.tempaan?.[e]??i.raksasa,as=i=>i.data.unit.jimat[i.jimat]??{},Tc=(i,e)=>Do(i.data.unit,e).kecepatan*(as(i).kali_laju_sekutu??1);function wc(i,e){let t=i.unit,n=e.level??{},a=t.tick_per_detik,s={};for(let[d,f]of Object.entries(t.kemampuan))(e.kemampuan?.includes(d)??e.nomor>=f.buka)&&(s[d]=Math.round(f.cooldown*a));let r={};for(let[d,f]of Object.entries(t.sekutu))(e.sekutu?.includes(d)??e.nomor>=f.buka)&&(r[d]=0);let o=Fn(t.hero.hp,n.darah),l=Fn(t.gerbang.hp,n.gerbang),u={data:i,nomor:e.nomor,seed:e.seed,acak:yn(e.seed),tick:0,hasil:"main",majuBilaKosong:e.majuBilaKosong??i.gelombang.gelombang[e.nomor-1].maju_bila_kosong??i.gelombang.aturan.maju_bila_kosong,level:n,gerbangHp:l,gerbangHpMaks:l,hero:{x:t.jalur.hero_awal,hp:o,hpMaks:o,hadap:1,keadaan:"diam",sisa:0,jedaSerang:0,sejakKena:Math.round(t.hero.jeda_pulih*a),beku:0,arah:0,tarik:0,genting:0},musuh:[],idBerikut:1,sekutu:[],panah:[],idSekutu:1,poinHalus:0,levelPoin:e.nomor>=t.poin.buka?n.poin_awal??1:0,jedaPanggil:r,blok:0,jamBlok:0,urutKelompok:0,spandukSisa:-1,jedaKemampuan:s,koin:0,kejadian:[],jimat:e.jimat!==void 0&&Object.keys(t.jimat).includes(e.jimat)?e.jimat:"",acakKritis:yn(e.seed^Ef.kritis),acakJarahan:yn(e.seed^Ef.jarahan),jarahan:[],idJarahan:1,terpungut:{},sisaMenang:-1,bekal:{},tawaran:"",kaliKoin:e.barang?.koin_ganda?t.koin_ganda.kali:1,acakJeda:yn(e.seed^Ef.jeda),waktuBerikut:0,urutMusuh:0,penjaga:[],panahMusuh:[],susulan:[],musuhMati:0};Rf(u);let c=t.pemanah_gerbang;if(c&&n.pemanah_gerbang)for(let d=0;d<Fn(c.banyak,n.pemanah_gerbang);d++)u.penjaga.push({id:d+1,x:c.x[d],sisa:0,jedaSerang:0});for(let d of["emas","revive",...Object.keys(t.barang_tempur.efek)])e.barang?.[d]&&(u.bekal[d]=e.barang[d]);let h=as(u).raksasa;return h&&Df(u,h),u}var ht=i=>i.keadaan!=="mati",Uo=i=>Math.floor(i.poinHalus/i.data.unit.tick_per_detik),Bo=i=>i.levelPoin?i.data.unit.poin.batas[i.levelPoin-1]:0,If=i=>i.levelPoin?i.data.unit.poin.biaya_naik[i.levelPoin-1]??null:null,pb=i=>Math.floor(i.musuhMati*100/i.data.gelombang.gelombang[i.nomor-1].jumlah),No=i=>i.musuh.reduce((e,t)=>e+(ht(t)?1:0),0);function mb(i,e){if(i.kejadian=[],i.hasil==="main"){if(i.tawaran){vA(i,e);return}ZA(i),i.bonus&&JA(i,i.bonus.pusaran);for(let t of e)MA(i,t);IA(i),SA(i),NA(i);for(let t of i.penjaga)RA(i,t);for(let t of i.sekutu)AA(i,t);CA(i);for(let t of i.musuh)jA(i,t);XA(i),i.musuh=i.musuh.filter(t=>t.keadaan!=="mati"||t.sisa>0),GA(i),i.sekutu=i.sekutu.filter(t=>t.keadaan!=="mati"||t.sisa>0);for(let t in i.jedaPanggil)i.jedaPanggil[t]>0&&i.jedaPanggil[t]--;for(let t in i.jedaKemampuan)i.jedaKemampuan[t]>0&&i.jedaKemampuan[t]--;i.tick++,i.bonus&&i.gerbangHp<=0?(i.gerbangHp=0,i.bonus.gerbangHabis=!0,Ac(i,"menang")):i.gerbangHp<=0?cb(i,"kalah_gerbang"):gA(i)?(i.hero.keadaan="mati",cb(i,"kalah_hero")):PA(i)&&No(i)===0&&bA(i)}}function gA(i){let e=i.hero;if(e.genting<0)return!0;if(e.hp>0||e.genting>0)return!1;let t=i.data.unit.hampir_mati;return t?(e.hp=0,e.genting=Math.round((t.kebal+t.rawan)*i.data.unit.tick_per_detik),i.kejadian.push({j:"genting",x:e.x}),!1):!0}function bA(i){let e=i.data.unit;i.sisaMenang=i.sisaMenang<0?Math.round(e.jarahan.tunggu_menang*e.tick_per_detik):i.sisaMenang-1,(i.jarahan.length===0||i.sisaMenang===0)&&Ac(i,"menang")}function Ac(i,e){i.hasil=e,e==="menang"&&(HA(i),i.koin+=i.data.unit.koin_lulus[i.nomor-1]*i.kaliKoin),i.kejadian.push({j:"selesai",hasil:e})}var Qn=(i,e)=>(i.bekal[e]??0)+(i.terpungut[e]??0),ar=(i,e)=>i.dagangan.find(t=>t.kunci===e&&!t.menunggu_paket)?.harga??null;function Sc(i,e,t){let n=Math.min(i.terpungut[e]??0,t);n&&(i.terpungut[e]-=n);let a=t-n;return a&&(i.bekal[e]-=a),a}var gb=(i,e)=>Object.keys(i.data.unit.barang_tempur.efek).includes(e);function Lf(i,e){if(!gb(i,e))return!1;let t=i.data.unit.barang_tempur.efek[e];return t.poin?i.levelPoin>0&&Uo(i)<Bo(i):i.hero.hp<i.hero.hpMaks||!!t.darah_sekutu&&i.sekutu.some(n=>ht(n)&&n.hp<n.hpMaks)}function xA(i,e){if(i.nomor<i.data.unit.barang_tempur.buka||!Lf(i,e)||Qn(i,e)<1)return;let t=i.data.unit.barang_tempur.efek[e];if(t.darah_hero&&(i.hero.hp=i.hero.hpMaks,i.hero.genting=0),t.darah_sekutu)for(let n of i.sekutu)ht(n)&&(n.hp=n.hpMaks);t.poin&&bb(i,t.poin),i.kejadian.push({j:"pakai",benda:e,dariBekal:Sc(i,e,1)})}function _A(i,e){let t=ar(i.data.unit,e);if(t===null||!gb(i,e)||Qn(i,"emas")<t)return;let n=Sc(i,"emas",t);i.bekal[e]=(i.bekal[e]??0)+1,i.kejadian.push({j:"beli",benda:e,jumlah:1,dariBekal:n})}var Nf=i=>Qn(i,"revive")>0||Qn(i,"emas")>=(ar(i.data.unit,"revive")??1/0);function cb(i,e){if(!Nf(i)){Ac(i,e);return}i.tawaran=e,i.kejadian.push({j:"tawaran",sebab:e})}function vA(i,e){for(let n of e)n.j==="gerak"&&(i.hero.arah=n.arah);let t=e.find(n=>n.j==="revive"||n.j==="menyerah");if(t?.j==="menyerah"){let n=i.tawaran;i.tawaran="",Ac(i,n)}else t&&yA(i)}function yA(i){let e=i.data.unit,t=i.hero;Qn(i,"revive")<1&&(i.kejadian.push({j:"beli",benda:"revive",jumlah:1,dariBekal:Sc(i,"emas",ar(e,"revive")??0)}),i.bekal.revive=(i.bekal.revive??0)+1),i.kejadian.push({j:"pakai",benda:"revive",dariBekal:Sc(i,"revive",1)},{j:"revive",x:t.x}),i.tawaran="",Object.assign(t,{hp:t.hpMaks,keadaan:"diam",sisa:0,tarik:0,beku:0,genting:0}),i.gerbangHp=Math.max(i.gerbangHp,i.gerbangHpMaks*e.revive.bagian_gerbang);for(let n of i.musuh)ht(n)&&ss(i,n,e.revive.damage,1,e.terpental.jarak,"revive")}function MA(i,e){e.j==="gerak"?i.hero.arah=e.arah:e.j==="kemampuan"?$A(i,e.nama):e.j==="panggil"?wA(i,e.nama):e.j==="naik_poin"?TA(i):e.j==="barang"?xA(i,e.nama):e.j==="beli"&&_A(i,e.nama)}function SA(i){if(!i.levelPoin)return;let e=i.data.unit.poin,t=e.batas[i.levelPoin-1]*i.data.unit.tick_per_detik;i.poinHalus<t&&(i.poinHalus=Math.min(t,i.poinHalus+e.laju[i.levelPoin-1]))}function bb(i,e){let t=i.data.unit.tick_per_detik;i.poinHalus=Math.min(Bo(i)*t,i.poinHalus+e*t)}function xb(i,e){let t=e*i.data.unit.tick_per_detik;return i.poinHalus<t?!1:(i.poinHalus-=t,!0)}function TA(i){let e=If(i);e===null||!xb(i,e)||(i.levelPoin++,i.kejadian.push({j:"naik_poin",level:i.levelPoin}))}var kc=(i,e)=>i.data.unit.sekutu[e].tunggal===!0&&i.sekutu.some(t=>t.jenis===e&&ht(t));function wA(i,e){if(i.jedaPanggil[e]!==0||kc(i,e))return;let t=i.data.unit,n=t.sekutu[e];if(!xb(i,n.biaya))return;i.jedaPanggil[e]=Math.round(n.jeda_panggil*t.tick_per_detik);let a=Df(i,e);i.kejadian.push({j:"panggil",id:a.id,jenis:e,x:a.x})}function Df(i,e,t=i.data.unit.jalur.gerbang){let n=i.data.unit,a=Fn(Do(n,e).hp,i.level[e]),s={id:i.idSekutu++,jenis:e,x:t,hp:a,hpMaks:a,keadaan:"jalan",sisa:0,jedaSerang:0,beku:0};return i.sekutu.push(s),s}var Oo=(i,e)=>i.data.unit.musuh[e.jenis].terbang===!0;function Uf(i,e,t){let n=null;for(let a of i.musuh)ht(a)&&(t||!Oo(i,a))&&a.x>=e-i.data.unit.sekutu_umum.toleransi_belakang&&(!n||a.x<n.x)&&(n=a);return n}function AA(i,e){let t=i.data.unit,n=t.tick_per_detik,a=Do(t,e.jenis);if(e.keadaan==="mati"){e.sisa--;return}if(e.beku>0){e.beku--;return}e.jedaSerang>0&&e.jedaSerang--;let s=t.sekutu[e.jenis];if(s?.tempa||s?.pulihkan){EA(i,e,s);return}let r=Uf(i,e.x,a.kecepatan_panah!==void 0),o=r!==null&&r.x-e.x<=a.jangkauan;if(e.keadaan==="serang"){if(--e.sisa>0||(e.keadaan="diam",!r||r.x-e.x>a.jangkauan*t.sekutu_umum.kali_batal))return;let u=Fn(a.damage,i.level[e.jenis]);i.kejadian.push({j:"sekutu_serang",id:e.id,jenis:e.jenis,x:e.x}),a.kecepatan_panah?i.panah.push({id:e.id,x:e.x,sasaran:r.id,damage:u,oleh:"sekutu",kritis:!1}):ss(i,r,u,1,a.dorong,"sekutu");return}if(o){e.keadaan="diam",e.jedaSerang===0&&(e.keadaan="serang",e.sisa=Math.round(a.ancang*n),e.jedaSerang=Math.round(a.selang*n));return}let l=r!==null&&r.x-e.x<=t.musuh[r.jenis].jangkauan;if(e.x>=t.jalur.hero_maks&&!l){e.keadaan="diam";return}e.keadaan="jalan",e.x+=Tc(i,e.jenis)/n}function kA(i,e,t){let n=null,a=s=>Math.abs(s.x-e.x);for(let s of i.sekutu)s===e||!ht(s)||a(s)>t.jangkauan||(t.tempa?s.jenis!==t.tempa.dari:s.hp>=s.hpMaks)||(!n||(t.tempa?a(s)<a(n):s.hp/s.hpMaks<n.hp/n.hpMaks))&&(n=s);return n}function EA(i,e,t){let n=i.data.unit,a=n.tick_per_detik,s=kA(i,e,t);if(e.keadaan==="serang"){if(--e.sisa>0)return;if(e.keadaan="diam",s&&t.tempa){let o=s.hp/s.hpMaks;s.jenis=t.tempa.jadi,s.hpMaks=Fn(Do(n,s.jenis).hp,i.level[s.jenis]),s.hp=s.hpMaks*o,i.kejadian.push({j:"tempa",id:s.id,oleh:e.id,jenis:s.jenis,x:s.x})}else if(s&&t.pulihkan){let o=Math.min(s.hpMaks-s.hp,Fn(t.pulihkan,i.level[e.jenis]));s.hp+=o,i.kejadian.push({j:"pulih",id:s.id,oleh:e.id,x:s.x,jumlah:o})}return}if(s&&e.jedaSerang===0){e.keadaan="serang",e.sisa=Math.round(t.ancang*a),e.jedaSerang=Math.round(t.selang*a);return}let r=Uf(i,e.x,!0);if(e.x>=n.jalur.hero_maks||r&&r.x-e.x<=t.jangkauan){e.keadaan="diam";return}e.keadaan="jalan",e.x+=Tc(i,e.jenis)/a}function RA(i,e){let t=i.data.unit,n=t.pemanah_gerbang;if(!n)return;e.jedaSerang>0&&e.jedaSerang--;let a=Uf(i,e.x,!0);if(!a||a.x-e.x>n.jangkauan){e.sisa=0;return}if(e.sisa>0){if(--e.sisa>0)return;i.panah.push({id:e.id,x:e.x,sasaran:a.id,damage:Fn(n.damage,i.level.pemanah_gerbang),oleh:"penjaga",kritis:!1}),i.kejadian.push({j:"penjaga_lepas",id:e.id,x:e.x})}else e.jedaSerang===0&&(e.sisa=Math.round(n.ancang*t.tick_per_detik),e.jedaSerang=Math.round(n.selang*t.tick_per_detik))}function CA(i){let e=i.data.unit,t={hero:e.hero.busur.kecepatan_panah,penjaga:e.pemanah_gerbang?.kecepatan_panah};i.panah=i.panah.filter(n=>{let a=i.musuh.find(l=>l.id===n.sasaran);if(!a||!ht(a))return!1;let r=n.oleh==="hero"&&a.x<n.x?-1:1,o=(t[n.oleh]??e.sekutu.pemanah.kecepatan_panah??1)/e.tick_per_detik;return(a.x-n.x)*r>o?(n.x+=r*o,!0):(ss(i,a,n.damage,r,n.oleh==="sekutu"?e.sekutu.pemanah.dorong:0,n.oleh,n.kritis),!1)})}var Bf=i=>i.data.gelombang.gelombang[i.nomor-1].blok,PA=i=>{let e=Bf(i);return i.blok===e.length-1&&i.urutKelompok>=e[i.blok].kelompok.length};function Rf(i){let e=Bf(i)[i.blok].kelompok[i.urutKelompok];if(!e)return;let t=i.data.unit.tick_per_detik;e.jeda?i.waktuBerikut=Math.max(0,i.jamBlok)+Math.round((e.jeda[0]+Rn(i.acakJeda)*(e.jeda[1]-e.jeda[0]))*t):i.waktuBerikut=Math.round((e.t??0)*t)}function IA(i){let e=i.data.unit.tick_per_detik,t=Bf(i),n=i.data.gelombang.aturan;i.spandukSisa>=0&&i.spandukSisa--===0&&i.kejadian.push({j:"spanduk",nama:t[i.blok].spanduk??""});let a=t[i.blok];if(i.urutKelompok>=a.kelompok.length){let r=t[i.blok+1];if(!r||r.syarat==="bersih"&&No(i)>0)return;i.blok++,i.urutKelompok=0,i.jamBlok=-Math.round(r.jeda*e),r.spanduk&&(i.spandukSisa=Math.round((n.jeda_spanduk??0)*e)),a=r,Rf(i)}if(i.majuBilaKosong&&No(i)===0){let r=i.waktuBerikut-Math.round(n.jeda_maju_bila_kosong*e);r>i.jamBlok&&(i.jamBlok=r)}let s=n.maks_musuh_hidup??1/0;for(;i.urutKelompok<a.kelompok.length&&i.jamBlok>=i.waktuBerikut;){let{musuh:r,spanduk:o}=a.kelompok[i.urutKelompok];for(o&&i.urutMusuh===0&&No(i)<s&&i.kejadian.push({j:"spanduk",nama:o});i.urutMusuh<r.length&&No(i)<s;)LA(i,r[i.urutMusuh++]);if(i.urutMusuh<r.length)break;i.urutMusuh=0,i.urutKelompok++,Rf(i)}i.jamBlok++}function LA(i,e){let t=i.data.unit,n=t.musuh[e],a={id:i.idBerikut++,jenis:e,x:t.jalur.panjang,hp:n.hp,hpMaks:n.hp,keadaan:"jalan",sisa:0,beku:0,kecepatan:n.kecepatan*Lo(i.acak,t.variasi.kecepatan),selang:Math.round(n.selang*Lo(i.acak,t.variasi.selang)*t.tick_per_detik),dorong:0,pusing:0,siap:0,...n.gerakan?{gerakan:"",terjawab:0,henti:!1}:{}};i.musuh.push(a),i.kejadian.push({j:"muncul",id:a.id,jenis:e,x:a.x})}function NA(i){let e=i.hero,t=i.data.unit,n=t.tick_per_detik;if(e.sejakKena<Math.round(t.hero.jeda_pulih*n)?e.sejakKena++:e.hp=Math.min(e.hpMaks,e.hp+Fn(t.hero.pulih_per_detik,i.level.darah)/n),e.genting>0&&--e.genting===0&&(e.hp=Math.max(e.hp,1)),e.beku>0){e.beku--;return}if(e.jedaSerang>0&&e.jedaSerang--,e.keadaan==="serang"){if(--e.sisa>0)return;BA(i),e.keadaan="diam";return}let a=t.hero.busur,s=UA(i),r=s?Math.abs(s.x-e.x):1/0,o=i.nomor>=a.buka&&r<=a.jangkauan;if(s&&(o||r<=t.hero.jangkauan*t.hero_menghadap)?e.hadap=s.x>=e.x?1:-1:e.arah!==0&&(e.hadap=e.arah),i.bonus){hb(i,s,!1);return}if(e.tarik>0&&--e.tarik===0&&s&&o){let u=vb(i);i.panah.push({id:0,x:e.x,sasaran:s.id,damage:Fn(a.damage,i.level.busur)*u,oleh:"hero",kritis:u>1}),i.kejadian.push({j:"panah_lepas",x:e.x,hadap:e.hadap})}let l=s!==null&&Oo(i,s);if(e.jedaSerang===0&&r<=t.hero.jangkauan&&!l){e.keadaan="serang",e.sisa=Math.round(t.hero.ancang*n),e.jedaSerang=Math.round(t.hero.selang*n);return}e.jedaSerang===0&&s&&o&&(l||!DA(i,s,r))&&(e.tarik=Math.round(a.ancang*n),e.jedaSerang=Math.round(t.hero.selang*n)),hb(i,s,o)}function hb(i,e,t){let n=i.hero;if(n.arah===0){n.keadaan="diam";return}n.keadaan="jalan",n.x=Of(i,n.x+n.arah*_b(i,e,t)/i.data.unit.tick_per_detik)}var Of=(i,e)=>Math.max(i.data.unit.jalur.hero_awal,Math.min(i.data.unit.jalur.hero_maks,e));function _b(i,e,t){let{hero:n}=i.data.unit;return i.hero.arah>0||e&&e.x<i.hero.x?n.maju:t?n.mundur_membidik:n.mundur}function DA(i,e,t){let{hero:n}=i.data.unit,a=i.hero,s=Math.sign(e.x-a.x),r=(e.keadaan==="jalan"?e.kecepatan:0)*n.selang;return t-s*(r+Of(i,a.x+a.arah*_b(i,e,!0)*n.selang)-a.x)<=n.jangkauan}function UA(i){let e=null;for(let t of i.musuh)ht(t)&&(!e||Math.abs(t.x-i.hero.x)<Math.abs(e.x-i.hero.x))&&(e=t);return e}function BA(i){let e=i.hero,t=i.data.unit;i.kejadian.push({j:"tebas",x:e.x,hadap:e.hadap});let n=i.musuh.filter(a=>ht(a)&&!Oo(i,a)&&(a.x-e.x)*e.hadap>=0&&Math.abs(a.x-e.x)<=t.hero.jangkauan).sort((a,s)=>Math.abs(a.x-e.x)-Math.abs(s.x-e.x)||a.id-s.id).slice(0,t.hero.maks_kena);for(let a of n){let s=vb(i);ss(i,a,Fn(t.hero.damage,i.level.pedang)*s,e.hadap,t.terpental.jarak,"hero",s>1)}n.length&&(e.beku=t.hit_stop_tick)}function vb(i){let e=i.data.unit.kritis;return Rn(i.acakKritis)<(as(i).peluang_kritis??e.peluang)?e.kali:1}function ss(i,e,t,n,a,s,r=!1){let o=i.data.unit;if(e.hp-=t,i.kejadian.push({j:"kena",id:e.id,x:e.x,damage:t,oleh:s,kritis:r}),e.hp<=0){OA(i,e);return}let l=o.musuh[e.jenis].kali_pental;a===0||l===0||(e.keadaan="terpental",e.sisa=Math.round(o.terpental.terbang*o.tick_per_detik),e.dorong=n*a*l/e.sisa,e.pusing=Math.round(o.terpental.pusing*l*o.tick_per_detik),e.beku=o.hit_stop_tick)}function OA(i,e){e.hp=0,e.keadaan="mati",e.sisa=fb,i.musuhMati++,i.koin+=i.data.unit.musuh[e.jenis].koin*i.kaliKoin,i.kejadian.push({j:"mati",id:e.id,jenis:e.jenis,x:e.x}),zA(i,e)}function FA(i){let e=i.data.unit.jarahan,t=Ta(i.acakJarahan,e.jenis);return{jenis:t,isi:e.kotak[t]?Ta(i.acakJarahan,e.kotak[t]):""}}function zA(i,e){let t=i.data.unit,n=t.jarahan;if(i.nomor<n.buka)return;let[a,s]=t.musuh[e.jenis].jarahan,r=(a+Math.floor(Rn(i.acakJarahan)*(s-a+1)))*(as(i).kali_jarahan??1);for(let o=0;o<r;o++){let{jenis:l,isi:u}=FA(i),c=Math.max(t.jalur.gerbang,Math.min(t.jalur.hero_maks,e.x+Lo(i.acakJarahan,n.sebar)-1)),h={id:i.idJarahan++,jenis:l,x:c,sisa:Math.round((u?n.tahan_kotak:n.tahan)*t.tick_per_detik),isi:u,tertarik:!1};i.jarahan.push(h),i.kejadian.push({j:"jatuh",id:h.id,jenis:l,x:c})}}function yb(i,e){let t=i.data.unit,n=e.isi||e.jenis,a=e.isi?1:t.jarahan.isi[e.jenis]*(n==="koin"?i.kaliKoin:1);n==="poin"?bb(i,a):i.terpungut[n]=(i.terpungut[n]??0)+a,i.kejadian.push({j:"ambil",id:e.id,jenis:e.jenis,x:e.x,benda:n,jumlah:a})}function GA(i){let e=i.data.unit,{jangkauan_tarik:t,laju_tarik:n}=as(i);i.jarahan=i.jarahan.filter(a=>{let s=Math.abs(a.x-i.hero.x);if(s<=e.jarahan.jangkauan_ambil)return yb(i,a),!1;if(t&&n&&(a.tertarik||s<=t)){a.tertarik=!0;let r=n[0]+(n[1]-n[0])*Math.max(0,1-s/t);return a.x+=Math.sign(i.hero.x-a.x)*Math.min(s,r/e.tick_per_detik),!0}return--a.sisa>0?!0:(i.kejadian.push({j:"hilang",id:a.id,jenis:a.jenis,x:a.x}),!1)})}function HA(i){let e=as(i).jangkauan_tarik;e&&(i.jarahan=i.jarahan.filter(t=>!t.tertarik&&Math.abs(t.x-i.hero.x)>e?!0:(yb(i,t),!1)))}function jA(i,e){let t=i.data.unit,n=t.tick_per_detik;if(e.siap>0&&e.siap--,e.beku>0){e.beku--;return}switch(e.keadaan){case"mati":e.sisa--;return;case"terpental":e.x=Math.min(t.jalur.panjang,Math.max(t.jalur.gerbang,e.x+e.dorong)),--e.sisa<=0&&(e.keadaan="pusing",e.sisa=e.pusing);return;case"pusing":--e.sisa<=0&&(e.keadaan="jalan");return;case"serang":{let a=Sb(i,e);if(!a&&!Cf(i,e)){e.keadaan="jalan";return}e.sisa--,a&&VA(i,e,a),e.sisa<=0&&(KA(i,e),e.sisa=e.selang,e.siap=e.selang,db(i,e));return}case"jalan":if(Cf(i,e)){e.keadaan="serang",db(i,e),e.sisa=Math.max(Ff(i,e)?.ancang_tick??Math.round(t.musuh[e.jenis].ancang*n),e.siap);return}e.x-=e.kecepatan/n}}function Cf(i,e){let{siapa:t,x:n}=Mb(i,e);return e.x-n<=i.data.unit.musuh[e.jenis].jangkauan?t:null}function Mb(i,e){let t=i.data.unit,n=t.musuh[e.jenis],a=i.hero,s=n.mengincar!==void 0&&i.sekutu.some(l=>l.jenis===n.mengincar&&ht(l)&&l.x<=e.x),r="gerbang",o=t.jalur.gerbang;!i.bonus&&!s&&a.x<=e.x&&a.x>t.jalur.gerbang+t.gerbang.jangkauan_terlindung&&(r="hero",o=a.x);for(let l of i.sekutu)n.terbang&&t.sekutu_umum.dilewati_terbang&&Do(t,l.jenis).kecepatan_panah===void 0||ht(l)&&l.x<=e.x&&l.x>o&&(!s||l.jenis===n.mengincar)&&(r=l,o=l.x);return{siapa:r,x:o}}function db(i,e){for(let[t,n]of Object.entries(i.data.unit.musuh[e.jenis].gerakan??{})){let a=n.batas.filter(s=>e.hp<=s*e.hpMaks).length;a>(e.terjawab??0)&&(e.terjawab=a,e.gerakan=t)}}var Ff=(i,e)=>e.gerakan?i.data.unit.musuh[e.jenis].gerakan[e.gerakan]:void 0;function Sb(i,e){let t=Ff(i,e);return t&&e.keadaan==="serang"&&e.sisa<=t.ancang_tick?t:null}function Tb(i,e){let t=Sb(i,e);return t&&t.ancang_tick-e.sisa}function VA(i,e,t){let n=u=>{let c=u*u,h=1-(1-u)*(1-u);return c+(h-c)*u},a=t.ancang_tick-e.sisa,s=(u,c)=>Math.max(0,Math.min(1,(c-u.dari)/(u.sampai-u.dari))),r=(u,c)=>u.jarak*(c(s(u,a))-c(s(u,a-1)));e.x=Math.min(i.data.unit.jalur.panjang,e.x+r(t.mundur,n));let o=r(t.maju,u=>u*u);if(o<=0||e.henti)return;let l=e.x-Mb(i,e).x-i.data.unit.musuh[e.jenis].jangkauan;e.henti=l<=o,e.x-=Math.max(0,Math.min(o,l))}function WA(i,e,t){let n=i.data.unit,a=i.hero,s=o=>o<=e.x&&e.x-o<=t,r=i.sekutu.filter(o=>ht(o)&&s(o.x));return!i.bonus&&a.x>n.jalur.gerbang+n.gerbang.jangkauan_terlindung&&s(a.x)&&r.push("hero"),s(n.jalur.gerbang)&&r.push("gerbang"),r}function KA(i,e){let t=i.data.unit,n=t.musuh[e.jenis],a=Ff(i,e),s=Lo(i.acak,t.variasi.damage)*(as(i).kali_serangan_musuh??1);if(a){i.kejadian.push({j:"gerakan_musuh",id:e.id,nama:e.gerakan,x:e.x});for(let o of WA(i,e,a.jangkauan))Pf(i,o,n.damage_hero*s*(o==="hero"?a.kali_damage:a.kali_sekutu),n.damage_gerbang*s*a.kali_damage);e.gerakan="",e.henti=!1;return}let r=Cf(i,e);r&&n.kecepatan_panah?(i.panahMusuh.push({id:e.id,x:e.x,damageHero:n.damage_hero*s,damageGerbang:n.damage_gerbang*s,sisa:n.jangkauan*t.panah_musuh.kali_jauh,laju:n.kecepatan_panah}),i.kejadian.push({j:"musuh_memanah",id:e.id,x:e.x})):r&&Pf(i,r,n.damage_hero*s,n.damage_gerbang*s)}function XA(i){let e=i.data.unit,t=e.tick_per_detik;i.panahMusuh=i.panahMusuh.filter(n=>{let a=n.x+e.hero.maju/t;n.x-=n.laju/t,n.sisa-=n.laju/t;let s=n.x<=e.jalur.gerbang?"gerbang":null,r=e.jalur.gerbang,o=i.hero;!i.bonus&&o.x>=n.x&&o.x<=a&&o.x>e.jalur.gerbang+e.gerbang.jangkauan_terlindung&&(s="hero",r=o.x);for(let l of i.sekutu)ht(l)&&l.x>=n.x&&l.x<=a&&l.x>r&&(s=l,r=l.x);return s&&Pf(i,s,n.damageHero,n.damageGerbang),!s&&n.sisa>0})}function qA(i,e){let t=i.hero,n=Math.round((i.data.unit.hampir_mati?.rawan??0)*i.data.unit.tick_per_detik);t.genting>n||(t.hp-=e,t.sejakKena=0,t.genting>0&&(t.genting=-1,t.hp=0),i.kejadian.push({j:"hero_kena",x:t.x,damage:e}))}function Pf(i,e,t,n){e==="gerbang"?(i.gerbangHp-=n,i.kejadian.push({j:"gerbang_kena",damage:n})):e==="hero"?qA(i,t):(e.hp-=t,i.kejadian.push({j:"sekutu_kena",id:e.id,x:e.x,damage:t}),e.hp<=0&&(e.keadaan="mati",e.sisa=fb,i.kejadian.push({j:"sekutu_mati",id:e.id,jenis:e.jenis,x:e.x})))}function $A(i,e){if(i.jedaKemampuan[e]!==0)return;let t=i.data.unit,n=t.kemampuan[e],a=i.hero;if(i.jedaKemampuan[e]=Math.round(n.cooldown*t.tick_per_detik),i.kejadian.push({j:"kemampuan",nama:e,x:a.x,hadap:a.hadap}),i.bonus&&n.panggil){YA(i,i.bonus.acakPanggil,n.panggil);return}if(i.bonus&&n.pusaran){i.bonus.pusaran.push({x:a.x+a.hadap*n.pusaran.jarak,sisa:Math.round(n.pusaran.lama*t.tick_per_detik)});return}let s=i.musuh.filter(o=>ht(o)&&!Oo(i,o)&&(o.x-a.x)*a.hadap>=0&&Math.abs(o.x-a.x)<=n.jangkauan).sort((o,l)=>Math.abs(o.x-a.x)-Math.abs(l.x-a.x)||o.id-l.id).slice(0,n.maks_kena),r=Fn(n.damage,i.level[e]);for(let o of s){ss(i,o,r,a.hadap,t.terpental.jarak,"kemampuan"),r*=n.kurang??1;let l=Math.round((n.susulan?.tiap??0)*t.tick_per_detik);n.susulan&&ht(o)&&i.susulan.push({id:o.id,damage:n.susulan.damage,tiap:l,sisa:l*n.susulan.kali})}}function YA(i,e,t){let n=i.data.unit,a=Math.max(n.jalur.gerbang,Of(i,i.hero.x+i.hero.hadap*t.jarak));for(let s of Object.keys(n.sekutu)){if(Rn(e)>=t.peluang||kc(i,s))continue;let r=Df(i,s,a);i.kejadian.push({j:"panggil",id:r.id,jenis:s,x:r.x})}}function JA(i,e){let t=i.data.unit,n=Object.entries(t.kemampuan).find(([,o])=>o.pusaran);if(!n||!e.length||!i.bonus)return;let a=n[1].pusaran,s=Math.round(a.tiap*t.tick_per_detik),r=Fn(n[1].damage,i.level[n[0]])*a.tiap/a.lama;i.bonus.pusaran=e.filter(o=>{if(--o.sisa%s===0)for(let l of i.musuh)ht(l)&&Math.abs(l.x-o.x)<=a.radius&&ss(i,l,r*(Oo(i,l)?a.kali_terbang:1),1,0,"kemampuan");return o.sisa>0})}function ZA(i){i.susulan=i.susulan.filter(e=>{let t=i.musuh.find(n=>n.id===e.id);return!t||!ht(t)?!1:(--e.sisa%e.tiap===0&&ss(i,t,e.damage,1,0,"kemampuan"),e.sisa>0)})}var QA=1885433447,wb=i=>i.bonus.daftar.length,Ab=(i,e)=>{let t=i.bonus.daftar.find(n=>n.nomor===e);if(!t)throw new Error(`bonus ${e} tidak ada`);return t},Ec=(i,e)=>i.bonus.daftar.find(t=>t.sesudah===e)?.nomor??0;function zf(i,e){let t=i.unit,n=Ab(t,e),a=i.gelombang.bonus.find(r=>r.nomor===e);if(!a)throw new Error(`musuh bonus ${e} tidak ada`);let s=r=>Object.fromEntries(Object.entries(r).map(([o,l])=>[o,{...l,buka:1}]));return{unit:{...t,sekutu:s(n.sekutu),tempaan:n.tempaan,kemampuan:s(t.bonus.kemampuan),musuh:{...t.musuh,...t.bonus.musuh},koin_lulus:t.koin_lulus.map(()=>0),hadiah_barang:{[n.sesudah]:t.bonus.hadiah}},gelombang:{...i.gelombang,gelombang:i.gelombang.gelombang.map(r=>r.nomor===n.sesudah?{...a,nomor:n.sesudah}:r)}}}function kb(i,e,t){let n=i.unit,a=Ab(n,e),s=wc(zf(i,e),{seed:t.seed,nomor:a.sesudah,level:{...n.bonus.level},jimat:a.jimat,barang:{...t.barang,revive:0}});return s.bonus={nomor:e,gerbangHabis:!1,acakPanggil:yn(t.seed^QA),pusaran:[]},s}var Gf=new DataView(new ArrayBuffer(8));function Eb(i){let e=2166136261,t=16777619,n=l=>{e=Math.imul(e^l,16777619)>>>0,t=Math.imul(t^l,1540483477)>>>0,t=(t^t>>>15)>>>0},a=l=>{if(typeof l=="number")Gf.setFloat64(0,l),n(Gf.getUint32(0)),n(Gf.getUint32(4));else if(typeof l=="string"){for(let u=0;u<l.length;u++)n(l.charCodeAt(u));n(l.length)}else if(typeof l=="boolean")n(l?1:2);else if(Array.isArray(l))n(l.length),l.forEach(a);else if(l&&typeof l=="object")for(let u of Object.keys(l).sort())a(u),a(l[u])},{data:s,kejadian:r,...o}=i;return a(o),e.toString(16).padStart(8,"0")+t.toString(16).padStart(8,"0")}var ek=(i,e)=>Object.keys(i).filter(t=>i[t].buka<=e),sr=(i,e,t=[])=>Object.keys(i.sekutu).filter(n=>i.sekutu[n].buka<=e||t.includes(n)),rr=(i,e)=>ek(i.kemampuan,e),Hf=(i,e)=>({sekutu:sr(i,e).slice(0,i.slot.sekutu),kemampuan:rr(i,e).slice(0,i.slot.kemampuan),jimat:""});function jf(i,e,t,n){let a=e.pilihan;if(t==="jimat")return!Object.keys(i.jimat).includes(n)||!((e.barang[n]??0)>0)?!1:(a.jimat=a.jimat===n?"":n,!0);if(a[t].includes(n))return a[t]=a[t].filter(r=>r!==n),!0;let s=t==="sekutu"?sr(i,e.gelombang,e.warisan):rr(i,e.gelombang);return!s.includes(n)||a[t].length>=i.slot[t]?!1:(a[t]=s.filter(r=>r===n||a[t].includes(r)),!0)}function Rb(i){let e=i.pilihan.jimat;return e?(i.barang[e]--,i.barang[e]<1&&(i.pilihan.jimat=""),e):""}function or(i,e){let t=new Map;for(let n of i.gelombang.gelombang[e-1]?.blok??[])for(let a of n.kelompok)for(let s of a.musuh)t.set(s,(t.get(s)??0)+1);return[...t].map(([n,a])=>({jenis:n,jumlah:a}))}var Fo=i=>({gelombang:1,koin:i.koin_awal,level:{},barang:{...i.barang_awal},pilihan:Hf(i,1),warisan:[]});function ei(i,e){for(let t in e)i[t]=(i[t]??0)+e[t]}function rs(i,e,t=1){for(let n in e)n==="koin"?i.koin+=e[n]*t:ei(i.barang,{[n]:e[n]*t})}var Cb=(i,e)=>({...Fo(i),...e.harian?{harian:{...e.harian}}:{},...e.terbangDibaca?{terbangDibaca:!0}:{}}),Vf=(i,e)=>i.hadiah_barang[e]??{};function Wf(i){let{koin:e,...t}=i.terpungut;return i.hasil==="menang"&&ei(t,Vf(i.data.unit,i.nomor)),t}var zo=i=>i.terpungut.koin??0,tk=(i,e,t)=>e.level[t]??i.level_awal[t]??1,nk=(i,e)=>e.mata==="emas"?i.barang.emas??0:i.koin;function Kf(i,e){return[...new Set(i.upgrade.map(t=>t.kunci))].map(t=>{let n=tk(i,e,t),a=i.upgrade.find(r=>r.kunci===t&&r.level===n+1)??null,s=a?a.buka>e.gelombang?"terkunci":a.harga>nk(e,a)?"kurang":"bisa":"maksimal";return{kunci:t,level:n,berikut:a,keadaan:s}})}function Pb(i,e,t){let n=Kf(i,e).find(s=>s.kunci===t),a=n?.berikut;return!a||n.keadaan!=="bisa"?!1:(a.mata==="emas"?e.barang.emas-=a.harga:e.koin-=a.harga,e.level[t]=a.level,!0)}function Xf(i,e){return i.dagangan.filter(t=>!t.menunggu_paket).map(t=>{let n=e.barang[t.kunci]??0;return{...t,punya:n,keadaan:t.sekali&&n>0?"dimiliki":t.harga>(e.barang.emas??0)?"kurang":"bisa"}})}function Ib(i,e,t){let n=Xf(i,e).find(a=>a.kunci===t);return n?.keadaan!=="bisa"?!1:(e.barang.emas-=n.harga,ei(e.barang,{[t]:n.jumlah}),!0)}function Lb(i,e){let t=!1;for(let n of e.kejadian){if(n.j==="pakai")i.barang[n.benda]=(i.barang[n.benda]??0)-n.dariBekal;else if(n.j==="beli")n.dariBekal&&(i.barang.emas-=n.dariBekal),ei(i.barang,{[n.benda]:n.jumlah});else continue;t=!0}return t}function Nb(i,e){if(i.koin+=e.koin+zo(e),ei(i.barang,Wf(e)),e.hasil!=="menang")return;if(e.bonus){delete i.bonus,i.packBonus=!0,i.gelombang>e.data.gelombang.gelombang.length&&(i.tamat=!0);return}let t=Ec(e.data.unit,i.gelombang);t&&(i.bonus=t),i.gelombang++;let n=e.data.unit;for(let[a,s]of[["sekutu",n.sekutu],["kemampuan",n.kemampuan]])for(let r in s)s[r].buka===i.gelombang&&!i.pilihan[a].includes(r)&&jf(n,i,a,r)}var qf=[0,31,59,90,120,151,181,212,243,273,304,334],ik=31,Db=i=>i%4===0&&(i%100!==0||i%400===0)?1:0;function $f(i){let e=/^(\d{4})-(\d\d)-(\d\d)$/.exec(i);if(!e)return null;let[t,n,a]=[Number(e[1]),Number(e[2]),Number(e[3])];if(n<1||n>qf.length||t<1)return null;let s=qf[n-1],r=(qf[n]??s+ik)-s+(n-1===1?Db(t):0);if(a<1||a>r)return null;let o=t-1;return o*365+Math.floor(o/4)-Math.floor(o/100)+Math.floor(o/400)+s+(n-1>1?Db(t):0)+a}var Ub=(i,e)=>{let t=e;return!!t&&typeof t=="object"&&typeof t.tanggal=="string"&&$f(t.tanggal)!==null&&Number.isInteger(t.hari)&&t.hari>=1&&t.hari<=i.harian.length};function Go(i,e,t){let n=$f(t);if(n===null)return null;let a=e.harian?$f(e.harian.tanggal):null,s=a===null?1/0:n-a;if(s<1)return null;let r=s===1?e.harian.hari%i.harian.length+1:1;return{hari:r,isi:i.harian[r-1]}}function Bb(i,e,t){let n=Go(i,e,t);return n?(rs(e,n.isi),e.harian={tanggal:t,hari:n.hari},n):null}var os=(i,e)=>({x:(i- -3.55)/13.84,z:e/13.84}),jo=(i,e,t,n)=>({kamera:[os(i[0],0).x,i[1]/13.84,i[2]/13.84,i[3]/13.84],gerbang:{...os(e[0],e[1]),putar:e[2],keadaan:e[3]},pemeran:t.map(([a,s,r,o,l])=>({jenis:a,...os(s,r),putar:o,klip:l})),terang:n}),ak={mulai:jo([.55,1.15,7.6,1.72],[2.3,.75,-.16,"gerbang-utuh"],[["hero",2.35,1.75,Math.PI-.42,"diam"],["warga",-1.75,-2,.42,"diam"],["prajurit",5.35,-2.4,-.45,"diam"],["warga_tombak",-3.3,-1.2,.75,"diam"],["jenderal",.42,-4.7,.22,"diam"]],[.8,.8]),menang:jo([.5,1.25,7.6,1.35],[2.9,-1.5,-.3,"gerbang-utuh"],[["hero",2.15,1.5,-.16,"diam"],["warga",-.75,.5,.9,"mati"],["prajurit",1.5,-1.4,-.5,"mati"],["warga_tombak",-2.4,-1.4,.2,"mati"],["jenderal",4.6,-1.5,1.4,"mati"],["murid",.72,.95,.2,"diam"],["pesumo",3.62,.75,-.3,"diam"]],[1,1]),kalah_gerbang:jo([.4,1.25,7.6,1.45],[2.35,.1,-.12,"gerbang-hancur"],[["warga",.75,1.3,.25,"diam"],["prajurit",3.45,1.35,-.3,"diam"],["warga_tombak",-.55,.5,.45,"diam"],["jenderal",2.25,-1,0,"diam"]],[.8,.8]),kalah_hero:jo([.5,1.35,7.4,1.15],[4.3,-2.2,-.4,"gerbang-utuh"],[["hero",1.15,2.2,Math.PI/2+.12,"mati"],["warga",1.05,.1,.3,"diam"],["prajurit",3.55,.3,-.45,"diam"],["warga_tombak",-.55,.9,.75,"diam"],["jenderal",2.35,-.9,0,"diam"]],[.8,.8])},sk=/^jenderal|^ronin/,Ob=new Map;function rk(i){let e=i.join(),t=Ob.get(e);if(t)return t;let n=i.length,a=Math.min(1.2,2.3/Math.max(1,n-1)),s=r=>3.5+(r-(n-1)/2)*a;return t=jo([.5,1.25,7.6,1.62],[-1.4,-1.5,.25,"gerbang-utuh"],i.map((r,o)=>sk.test(r)?[r,s(o),-2.5,-.25,"diam"]:[r,s(o),n>4&&o%2?-2.3:-1.5,-.25,"diam"]),[1,1]),Ob.set(e,t),t}var Rc=(i,e)=>i==="siap"?rk(e):ak[i],Ho={pola:/rumah|toko|rangka|pohon|obor/,tegak:/panji|tombak/,z:os(0,-4.9).z,dari:os(-4.6,0).x,sampai:os(8.5,0).x},Yf=(i,e,t)=>e>Ho.dari&&e<Ho.sampai&&(Ho.pola.test(i)||t>Ho.z&&Ho.tegak.test(i)),Fb=i=>[Math.sin(i*.23)*.14/13.84,Math.sin(i*.31)*.04/13.84],zb=34,Vo={ukuran:1.6,dasar:-1/13.84,geser:-.15,x:os(.55,0).x};var Wo='stroke="#1a0e08" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"',Cc=i=>`<svg xmlns="http://www.w3.org/2000/svg" width="128" height="128" viewBox="0 0 64 64">${i}</svg>`,ok={poin:Cc(`<circle cx="32" cy="32" r="25" fill="#b8321e" ${Wo}/><circle cx="32" cy="32" r="18" fill="#e2b04a" ${Wo}/><path d="M32 19l4 9 10 1-8 6 3 10-9-6-9 6 3-10-8-6 10-1z" fill="#7a1e10"/>`),koin_ganda:Cc(`<circle cx="25" cy="27" r="20" fill="#b97814" ${Wo}/><circle cx="25" cy="27" r="12" fill="#ffd98a" ${Wo}/><circle cx="40" cy="39" r="20" fill="#e9a92c" ${Wo}/><path d="M33 32l14 14M47 32L33 46" stroke="#3a1a10" stroke-width="6" stroke-linecap="round"/>`)},lk={"ikon-suci":Cc('<defs><radialGradient id="a"><stop offset="0" stop-color="#5fb4ff"/><stop offset="1" stop-color="#122448"/></radialGradient></defs><circle cx="32" cy="32" r="32" fill="url(#a)"/><path d="M32 10c9 0 15 7 15 16 0 11-1 20 3 26-5 1-8-1-10-4-2 4-5 6-8 6s-6-2-8-6c-2 3-5 5-10 4 4-6 3-15 3-26 0-9 6-16 15-16z" fill="#e8f6ff" stroke="#0d1a33" stroke-width="3" stroke-linejoin="round"/><ellipse cx="26.500" cy="27" rx="2.800" ry="4" fill="#0d1a33"/><ellipse cx="37.500" cy="27" rx="2.800" ry="4" fill="#0d1a33"/>'),"ikon-pusaran":Cc('<defs><radialGradient id="a"><stop offset="0" stop-color="#3f8f9a"/><stop offset="1" stop-color="#0f2a33"/></radialGradient></defs><circle cx="32" cy="32" r="32" fill="url(#a)"/><g fill="none" stroke="#e4fbff" stroke-width="5" stroke-linecap="round"><path d="M13 18c8 6 30 6 38 0"/><path d="M17 28c7 5 23 5 30 0"/><path d="M22 38c5 4 15 4 20 0"/><path d="M27 47c3 2 8 2 10-1"/></g>')},Kt=i=>i==="koin"?"tempur.koin":`barang.${i}`,Gb=Object.entries(ok).map(([i,e])=>[Kt(i),`data:image/svg+xml;charset=utf-8,${encodeURIComponent(e)}`]),Hb=Object.entries(lk).map(([i,e])=>[`tempur.${i}`,`data:image/svg+xml;charset=utf-8,${encodeURIComponent(e)}`]),Pc=["koin","poin","bola","emas","kotak_merah","kotak_biru","kotak_kuning"],uk={emas:"Gold",bola:"Pachinko Balls",sushi:"Sushi",piring_sushi:"Sushi Platter",teh:"Tea",teko_teh:"Teapot",revive:"Revive",koin_ganda:"Double Coins",booster_pack:"Booster Pack",J1:"Fury",J2:"Fortune",J3:"Magnet",J4:"Swift",J5:"Colossus",J6:"Ward"},Mn=i=>uk[i]??i;var Vb=i=>createImageBitmap(i,{imageOrientation:"flipY",premultiplyAlpha:"none",colorSpaceConversion:"none"});async function ck(){try{let i=document.createElement("canvas");i.width=i.height=8;let e=i.getContext("2d",{willReadFrequently:!0});e.fillStyle="#000",e.fillRect(0,0,8,8),e.fillStyle="#fff",e.fillRect(0,0,8,4);let t=await new Promise(r=>{i.toBlob(r)}),n=await Vb(t);e.clearRect(0,0,8,8),e.drawImage(n,0,0),n.close();let[a,s]=[e.getImageData(4,1,1,1).data[0],e.getImageData(4,6,1,1).data[0]];if(a<64&&s>192)return!0;console.warn("createImageBitmap tidak membalik gambar; dibalik lewat kanvas")}catch(i){console.warn("createImageBitmap tidak bisa dipakai; gambar dibalik lewat kanvas",i)}return!1}var jb=null;async function hk(i){let e=new Image,t=URL.createObjectURL(i);e.src=t;try{await e.decode()}finally{URL.revokeObjectURL(t)}let n=document.createElement("canvas");n.width=e.naturalWidth,n.height=e.naturalHeight;let a=n.getContext("2d");return a.translate(0,n.height),a.scale(1,-1),a.drawImage(e,0,0),n}var Ko=async i=>await(jb??(jb=ck()))?Vb(i):hk(i);function Xo(i,e){let t=new Lt(i);return t.name=e,t.flipY=!1,t.colorSpace=Pt,t.needsUpdate=!0,t}function lr(i){i.dispose();let e=i.image;e instanceof HTMLCanvasElement?e.width=e.height=0:e?.close?.()}var Yt=16,Ic=13,dk=.25,fk=4,pk=2,Lc=class{constructor(e){this.catatan={diperiksa:0,dikirimUlang:[],kosong:[],gelap:[]};this.antre=new Map;this.sudah=new WeakSet;this.kamera=new na;this.kanvas=null;this.bahan=new jt({uniforms:{gambar:{value:null}},depthTest:!1,depthWrite:!1,toneMapped:!1,vertexShader:"void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`uniform sampler2D gambar; void main() { vec2 p = vec2(gl_FragCoord.x, mod(gl_FragCoord.y, ${Yt}.0)) / ${Yt}.0; vec4 c = textureLod(gambar, p, floor(gl_FragCoord.y / ${Yt}.0)); gl_FragColor = vec4(vec3(pow(max(c.r, max(c.g, c.b)), 1.0 / 2.2) * c.a), 1.0); }`});this.perender=e}get menunggu(){return this.antre.size}kirim(e,t=e.name){this.perender.initTexture(e),this.sudah.has(e)||this.antre.set(e,t)}periksa(){let e=[...this.antre].filter(([r])=>r.image?.width);if(this.antre.clear(),!e.length)return;let t=new gn(Yt,Yt*Ic,{depthBuffer:!1,generateMipmaps:!1}),n=new $t(2,2),a=new Xa,s=new ot(n,this.bahan);s.frustumCulled=!1,a.add(s);try{for(let[r,o]of e)this.satu(r,o,t,a)}finally{this.perender.setRenderTarget(null),this.bahan.uniforms.gambar.value=null,t.dispose(),n.dispose()}}satu(e,t,n,a){let s=this.catatan;s.diperiksa++,this.sudah.add(e);let r=this.terangAcuan(e.image);if(r<fk){s.gelap.push(t),console.warn(`Gambar ${t} terlalu gelap untuk diperiksa (terang ${r.toFixed(0)})`);return}let o=r*dk,l=this.terangTekstur(e,n,a),u=l,c=0;for(;u<o&&c<pk;)c++&&e.dispose(),e.needsUpdate=!0,this.perender.initTexture(e),u=this.terangTekstur(e,n,a);c&&(s.dikirimUlang.push({nama:t,kali:c}),u<o&&s.kosong.push(t),console.warn(`Gambar ${t} kosong di kartu grafis (terang ${l.toFixed(0)}, seharusnya sekitar ${r.toFixed(0)}), dikirim ulang ${c} kali: ${u<o?"masih kosong":"sudah benar"} (terang ${u.toFixed(0)})`))}terangTekstur(e,t,n){let a=this.perender;this.bahan.uniforms.gambar.value=e,a.setRenderTarget(t),a.render(n,this.kamera);let s=Yt*Yt,r=new Uint8Array(s*Ic*4);a.readRenderTargetPixels(t,0,0,Yt,Yt*Ic,r);let o=255;for(let l=0;l<Ic;l++){let u=0;for(let c=0;c<s;c++)u+=r[(l*s+c)*4];o=Math.min(o,u/s)}return o}terangAcuan(e){if(!this.kanvas){let s=document.createElement("canvas");s.width=s.height=Yt,this.kanvas=s.getContext("2d",{willReadFrequently:!0})}let t=this.kanvas;t.clearRect(0,0,Yt,Yt),t.drawImage(e,0,0,Yt,Yt);let n=t.getImageData(0,0,Yt,Yt).data,a=0;for(let s=0;s<n.length;s+=4)a+=Math.max(n[s],n[s+1],n[s+2])*n[s+3]/255;return a/(Yt*Yt)}};var Wb=256;async function mk(i,e){let t=await Promise.all(e.map(async o=>{let l=await i.isi(o);if(!l)throw new Error(o);let u=URL.createObjectURL(l);try{let c=new Image;return c.src=u,await c.decode(),c}finally{URL.revokeObjectURL(u)}})),n=document.createElement("canvas");n.height=Wb,n.width=Math.round(Wb*t[0].naturalWidth/t[0].naturalHeight);let a=n.getContext("2d");a.imageSmoothingQuality="high";for(let o of t)a.drawImage(o,0,0,n.width,n.height);let s=await new Promise(o=>{n.toBlob(o)});if(!s)throw new Error("kanvas kosong");let r=new Image;return r.src=URL.createObjectURL(s),await r.decode(),r}var Kb=new Set([...Pc.map(Kt),"latar.siang","latar.malam"]);async function gk(i){let e=document.createElement("canvas");e.width=i.naturalWidth,e.height=i.naturalHeight,e.getContext("2d").drawImage(i,0,0,e.width,e.height);let t=await new Promise(n=>{e.toBlob(n)});if(!t)throw new Error("kanvas kosong");return t}async function Xb(i,e,t){let n=await i.wajib("daftar-aset.json",t),[a,s,r]=await Promise.all([i.wajib(n.layar_penuh.papan,t),i.wajib(n.tata_letak,t),i.wajib(n.tempur.letak,t)]);r.barang.forEach((p,x)=>{p.isi=n.tombol_barang[x]??[]}),s.tempur=r;let o=p=>({...r.tombol[p.aksi],...p});s.tombol=s.tombol.filter(p=>!p.menunggu_paket).map(o),s.tombol_bonus=s.tombol_bonus.map(o);let l={},u={},c=(async()=>{let p=await i.isi(n.tempur.huruf);document.fonts.add(await new FontFace("Grenze Tempur",await p.arrayBuffer(),{weight:"700"}).load())})().catch(()=>{console.warn("Huruf HUD tidak bisa dimuat")}),h=Promise.all(Object.entries(n.gambar).map(async([p,x])=>{if(!x)return;let g=new Image;try{let m=await i.isi(x);if(!m)throw new Error(x);g.src=URL.createObjectURL(m),await g.decode(),l[p]=g,Kb.has(p)&&(u[p]=await Ko(m))}catch{console.warn(`Gambar ${p} tidak bisa dimuat: ${x}`)}})),d=Promise.all(Object.entries(n.gabungan).map(async([p,x])=>{try{l[p]=await mk(i,x)}catch(g){console.warn(`Gambar ${p} tidak bisa disusun`,g)}})),f=Promise.all([...Gb,...Hb].map(async([p,x])=>{let g=new Image;g.src=x;try{await g.decode(),l[p]=g,Kb.has(p)&&(u[p]=await Ko(await gk(g)))}catch{console.warn(`Gambar ${p} tidak bisa dibuat`)}}));return await Promise.race([Promise.all([h,d,f,c]),e]),{daftar:n,papan:a,tataLetak:s,gambar:l,bitmap:u,url:p=>l[p].src}}var bk=[3,2.5,2],qb=[2,1.5,1.25,1],$b=3,Yb=2.5,Jf=2,xk=2e3,_k=3,vk=500,yk=.4,Jb=3e3,Mk=16.7+1.5,Zf=25,Nc=[28,39],Sk=500,Zb=2,Dc=class{constructor(e){this.rasio=1;this.penuh=1;this.efek=0;this.keadaan="biasa";this.tingkat=[1];this.awal=1;this.semula=1;this.efekSemula=0;this.jarak=[];this.lama=0;this.lewati=0;this.tenang=0;this.berat=0;this.dinilai=!1;this.kuatTerus=!0;this.penuhBerat=!1;this.dibatasi=!1;this.pasang(e)}pasang(e){let t=Math.min($b,e),n=t>qb[0]?bk:qb;this.penuh=t,this.tingkat=[t,...n.filter(a=>a<t-.01)],this.rasio=this.awal=this.semula=t>Yb?Yb:t,this.efek=0,this.keadaan="biasa",this.penuhBerat=this.dibatasi=!1,this.bersih()}layar(e){Math.min($b,e)!==this.penuh&&this.pasang(e)}bersih(){this.jarak.length=0,this.lama=0,this.berat=0}ganti(e,t){return this.bersih(),this.keadaan=t,e===this.rasio?!1:(this.rasio=e,this.lewati=Zb,!0)}diBawah(){return this.tingkat.find(e=>e<this.rasio-.01)}diAtas(e){return[...this.tingkat].reverse().find(t=>t>this.rasio+.01&&t<e+.01)}pulih(e){return this.efek=this.efekSemula,this.ganti(this.semula,e)}berhenti(){return this.keadaan==="coba"?this.pulih("biasa"):(this.bersih(),!1)}tunda(){return this.tenang=Jb,this.berhenti()}catat(e){if(this.keadaan==="terkunci")return!1;if(e>Sk)return this.bersih(),!1;if(this.tenang>0)return this.tenang-=e,!1;if(this.lewati>0)return this.lewati--,!1;if(this.jarak.push(e),this.lama+=e,this.lama<(this.keadaan==="biasa"?xk:vk))return!1;this.keadaan==="coba"&&this.jarak.splice(0,Math.floor(this.jarak.length*yk));let t=this.jarak.sort((o,l)=>o-l),n=t[Math.min(t.length-1,Math.floor(t.length*.95))],a=t[Math.floor(t.length/2)];this.jarak=[],this.lama=0;let s=a<=Mk&&n<=Zf,r=this.tingkat[this.tingkat.length-1];if(this.keadaan==="coba"){if(a>=Nc[0])return this.dibatasi=!0,this.pulih("terkunci");let o=s?this.diAtas(this.semula):void 0;return o===void 0?this.ganti(this.rasio,"biasa"):this.ganti(o,"naik")}if(this.keadaan==="naik"){if(!s)return this.ganti(this.diBawah()??this.rasio,"biasa");let o=this.diAtas(this.semula);return o===void 0?this.ganti(this.rasio,"biasa"):this.ganti(o,"naik")}if(a<Nc[0]&&(this.dibatasi=!1),this.dinilai=!0,s)return this.berat=0,!1;if(this.kuatTerus=!1,++this.berat<_k)return!1;if(this.rasio>this.awal+.01&&(this.penuhBerat=!0),a>=Nc[0]&&a<=Nc[1]){if(this.dibatasi)return this.ganti(this.rasio,"terkunci");if(this.efek<Jf||this.rasio>r+.01)return this.semula=this.rasio,this.efekSemula=this.efek,this.efek=Jf,this.ganti(r,"coba")}return this.efek<Jf?(this.efek++,this.bersih(),!1):this.ganti(this.diBawah()??this.rasio,"biasa")}gelombangBaru(){this.keadaan==="coba"&&this.pulih("biasa");let e=this.diAtas(this.awal);e!==void 0?this.rasio=e:this.efek>0?this.efek--:this.dinilai&&this.kuatTerus&&!this.penuhBerat&&(this.rasio=this.diAtas(this.penuh)??this.rasio),this.dinilai=!1,this.kuatTerus=!0,this.keadaan="biasa",this.lewati=Zb,this.tenang=Jb,this.bersih()}};var Qb="game-samurai.bingkai.v1",ex=36e3,Tk=500,Uc=class{constructor(){this.teks="";this.jarak=new Float32Array(ex);this.n=0;try{this.teks=localStorage.getItem(Qb)??""}catch{}}mulai(){this.n=0}catat(e){e>0&&e<Tk&&this.n<ex&&(this.jarak[this.n++]=e)}selesai(e,t,n,a=0){if(!this.n)return;let s=this.jarak.slice(0,this.n).sort(),r=l=>s[Math.min(this.n-1,Math.floor(this.n*l))].toFixed(1),o=s.filter(l=>l>Zf).length/this.n*100;this.teks=`${a?`Bonus ${a}`:`Wave ${e}`}: frame ${r(.5)} ms, slowest 5% ${r(.95)} ms, missed ${o.toFixed(1)}%, effects ${n}, sharpness ${t}`;try{localStorage.setItem(Qb,this.teks)}catch{}}};var Bc=class{constructor(e,t){this.berkas=null;this.gagal=!1;this.siap=Promise.resolve();this.wadah=e,this.gudang=t}atur(e){e!==this.berkas&&(this.lepas(),this.berkas=e,this.gagal=!1,e&&(this.siap=this.muat(e)))}tampil(e){let t=e&&this.berkas!==null&&!this.gagal;return this.wadah.hidden===t&&(this.wadah.hidden=!t),t}async muat(e){let t=new Image;t.dataset.berkas=e;let n="";try{let a=await this.gudang.isi(e);if(!a)throw new Error(`${e} belum terunduh`);n=URL.createObjectURL(a),t.src=n,await t.decode(),this.berkas===e&&this.wadah.replaceChildren(t)}catch(a){this.berkas===e&&(this.gagal=!0,console.warn(`${e} tidak bisa dimuat`,a))}finally{URL.revokeObjectURL(n)}}lepas(){for(let e of this.wadah.querySelectorAll("img"))e.src="";this.wadah.replaceChildren(),this.wadah.hidden=!0}},Oc=class{constructor(e){this.isi=new Map;this.sesi=0;this.gudang=e}get jumlah(){return this.isi.size}alamat(e){return this.isi.get(e)?.src??""}async muat(e){this.lepas();let t=this.sesi;await Promise.all(Object.entries(e).map(async([n,a])=>{let s="";try{let r=await this.gudang.isi(a);if(!r)throw new Error(`${a} belum terunduh`);s=URL.createObjectURL(r);let o=new Image;o.src=s,await o.decode(),t===this.sesi?this.isi.set(n,o):URL.revokeObjectURL(s)}catch(r){URL.revokeObjectURL(s),t===this.sesi&&console.warn(`${a} tidak bisa dimuat`,r)}}))}lepas(){this.sesi++;for(let e of this.isi.values())URL.revokeObjectURL(e.src);this.isi.clear()}};var wk="gravegate-isi",Qf=i=>`./isi/${i}`;var ep=[500,2e3],Ak=25e3,tx=2e3,ls=i=>new Promise(e=>{setTimeout(e,i)});async function kk(i,e,t){return i.length!==t?!1:globalThis.crypto?.subtle?[...new Uint8Array(await crypto.subtle.digest("SHA-256",i))].map(n=>n.toString(16).padStart(2,"0")).join("")===e:!0}var Fc=class{constructor(e,t){this.versi="";this.gagal=new Set;this.daftar=new Map;this.ada=new Set;this.jalan=new Map;this.memori=new Map;this.cache=null;this.unduhan=e,this.simpan=t}async buka(e){let t=null;for(;!t;)try{let a=await fetch("./paket.json",{cache:"no-cache"});if(!a.ok)throw new Error(String(a.status));t=await a.json()}catch{e(!0),await ls(tx)}e(!1),this.versi=t.versi;let n={};for(let a of Object.values(t.paket))for(let[s,r]of Object.entries(a))this.daftar.set(s,r),n[s]=r[1];if(this.simpan&&"caches"in globalThis)try{this.cache=await caches.open(wk),await this.hitung()}catch{this.cache=null,this.ada.clear()}this.unduhan.rencana(n);for(let[a,[s]]of this.daftar)this.ada.has(s)&&this.unduhan.usai(a)}async hitung(){let e=new Set((await this.cache.keys()).map(t=>t.url));this.ada.clear();for(let[t]of this.daftar.values())e.has(new URL(Qf(t),location.href).href)&&this.ada.add(t)}get bisaMenyimpan(){return this.cache!==null}async kedaluwarsa(){try{let e=await fetch("./paket.json",{cache:"no-cache"});return e.ok&&(await e.json()).versi!==this.versi}catch{return!1}}get lengkap(){return this.cache!==null&&[...this.daftar.values()].every(([e])=>this.ada.has(e))}punya(e){let t=this.daftar.get(e)?.[0];return t!==void 0&&(this.ada.has(t)||this.memori.has(t))}async isi(e){let t=this.daftar.get(e);if(!t)return null;let[n]=t;if(this.memori.has(n))return this.memori.get(n);if(this.cache&&this.ada.has(n)){let a=await this.cache.match(Qf(n)).catch(()=>{});if(a)return a.blob();this.ada.delete(n)}return this.gagal.has(e)?null:this.unduh(e)}async json(e){let t=await this.isi(e);if(!t)throw new Error(`${e} tidak bisa dimuat`);return JSON.parse(await t.text())}async wajib(e,t){for(;;)try{let n=await this.json(e);return t(!1),n}catch{t(!0),await ls(tx),this.gagal.delete(e)}}async lengkapi(){this.gagal.clear(),this.cache&&await this.hitung();let e=[...this.daftar.keys()].filter(t=>!this.punya(t));return await Promise.all(Array.from({length:4},async()=>{for(let t;t=e.shift();)this.punya(t)||await this.unduh(t)})),this.lengkap}unduh(e){let t=this.jalan.get(e);return t||(t=this.ambil(e).finally(()=>this.jalan.delete(e)),this.jalan.set(e,t)),t}async ambil(e){let[t,n]=this.daftar.get(e),a=null;for(let s=0;!a&&s<=ep.length;s++){s&&await ls(ep[s-1]);try{a=await this.sekali(e,t,n,s>0)}catch(r){s===ep.length&&console.warn(`${e} belum bisa diunduh`,r)}}return a?await this.taruh(t,a):this.gagal.add(e),this.unduhan.usai(e),a}async sekali(e,t,n,a){let s=new AbortController,r=0,o=()=>{clearTimeout(r),r=window.setTimeout(()=>s.abort(),Ak)};o();try{let l=await fetch(`./${e}`,{signal:s.signal,cache:a?"reload":"default"});if(!l.ok||!l.body)throw new Error(`${e}: ${l.status}`);let u=l.body.getReader(),c=[],h=0;for(;;){let{done:f,value:p}=await u.read();if(f)break;c.push(p),h+=p.length,o(),this.unduhan.catat(e,Math.min(h,n))}let d=new Uint8Array(h);h=0;for(let f of c)d.set(f,h),h+=f.length;if(!await kk(d,t,n))throw new Error(`${e}: isinya tidak cocok`);return new Blob([d],{type:l.headers.get("content-type")??"application/octet-stream"})}finally{clearTimeout(r)}}async taruh(e,t){if(this.cache)try{await this.cache.put(Qf(e),new Response(t,{headers:{"content-type":t.type}})),this.ada.add(e);return}catch(n){console.warn("Penyimpanan perangkat menolak satu berkas",n)}this.memori.set(e,t)}};var nx=(i,e)=>({papan:i,bola:[],sudut:i.kincir.map((t,n)=>n*.5),laju:i.kincir.map(()=>0),bunga:i.cawan.filter(t=>t.jenis==="bunga").map((t,n)=>n===0),jeda:0,acak:yn(e),nomor:0}),qo=(i,e)=>1+i.batas_pengali.filter(t=>e>=t).length,tp=i=>Object.fromEntries(Object.entries(i.pachinko.mesin).map(([e,t])=>[e,t.bobot])),Ek=(i,e)=>Ta(e,tp(i));function Gc(i){i.bolaBergerak&&ei(i.barang,{bola:i.bolaBergerak}),delete i.bolaBergerak}var Hc=i=>i.dagangan.find(e=>e.kunci==="bola");function ix(i,e){let{harga:t,jumlah:n}=Hc(i);return(e.barang.emas??0)<t?!1:(e.barang.emas-=t,ei(e.barang,{bola:n}),!0)}function zc(i,e,t,n,a,s,r,o,l){if(i.x<=Math.min(e,n)-s||i.x>=Math.max(e,n)+s||i.y<=Math.min(t,a)-s||i.y>=Math.max(t,a)+s)return!1;let u=n-e,c=a-t,h=u*u+c*c,d=h?Math.max(0,Math.min(1,((i.x-e)*u+(i.y-t)*c)/h)):0,f=e+u*d,p=t+c*d,x=i.x-f,g=i.y-p,m=Math.sqrt(x*x+g*g);if(m>=s||m===0)return!1;x/=m,g/=m,i.x=f+x*s,i.y=p+g*s;let[T,k]=l?l(f,p):[0,0],w=(i.vx-T)*x+(i.vy-k)*g;if(w>=0)return!0;i.vx-=(1+r)*w*x,i.vy-=(1+r)*w*g;let v=(i.vy-k)*x-(i.vx-T)*g;return i.vx+=v*o*g,i.vy-=v*o*x,!0}var np=i=>Rn(i)-.5;function Rk(i,e,t){let n=e.papan.luncur,a=yn(Math.floor(Rn(e.acak)*i.pachinko.fisika.benih)),s=Math.max(0,Math.min(1,t+np(a)*i.pachinko.fisika.sebar_tarikan));e.bola.push({id:e.nomor++,x:n.x,y:n.y,vx:0,vy:0,pipa:0,umur:0,diam:0,masuk:!1,lontar:[-(n.v[0]+(n.v[1]-n.v[0])*s),-(n.n[0]+(n.n[1]-n.n[0])*s)],acak:a})}function Ck(i,e,t,n){let a=i.pachinko.fisika,s=e.papan;if(t.umur+=n,t.pipa<1){t.pipa+=n/a.lama_pipa,t.pipa>=1&&([t.vx,t.vy]=t.lontar);return}t.vy+=a.gravitasi*n,t.vx*=a.hambat,t.x+=t.vx*n,t.y+=t.vy*n;for(let[r,o,l,u,c]of s.ruas)zc(t,r,o,l,u,a.jari+c,a.lenting.dinding,a.gesek);for(let[r,o,l]of s.paku)zc(t,r,o,r,o,a.jari+l,a.lenting.paku,a.gesek)&&(t.vx+=np(t.acak)*a.sentil_paku);s.kincir.forEach((r,o)=>{let l=r.r+a.jari+a.lengan.tebal;if(Math.abs(t.x-r.x)>l||Math.abs(t.y-r.y)>l)return;let u=e.laju[o],c=(h,d)=>[-u*(d-r.y),u*(h-r.x)];zc(t,r.x,r.y,r.x,r.y,a.jari+r.r*a.poros.bagian,a.poros.lenting,a.gesek);for(let h=0;h<r.lengan;h++){let d=e.sudut[o]+h/r.lengan*2*Math.PI;if(!zc(t,r.x,r.y,r.x+Math.cos(d)*r.r,r.y+Math.sin(d)*r.r,a.jari+a.lengan.tebal,a.lengan.lenting,a.gesek,c))continue;let f=((t.x-r.x)*t.vy-(t.y-r.y)*t.vx)/(r.r*r.r);e.laju[o]+=Math.max(-a.lengan.dorong_maks,Math.min(a.lengan.dorong_maks,f))*a.lengan.dorong}})}function Pk(i,e,t){let n=i.pachinko.fisika,a=e.papan;if(t.umur>n.umur_maks)return"kembali";if(t.pipa<1)return null;let s=(o,l,u,c)=>Math.abs(t.x-o)*2<l&&t.y>u&&t.y<c;if(s(a.mulut.x,a.mulut.w,a.mulut.y,a.mulut.y+n.dalam_mulut))return"mesin";let r=a.cawan.findIndex(o=>s(o.x,o.w,o.y+n.dalam_cawan[0],o.y+n.dalam_cawan[1]));return r>=0?r:t.y>a.dasar+n.bawah_dasar?"hilang":null}function Ik(i,e){let t=i.pachinko.fisika,n=t.jari+t.jari,a=e.bola.filter(s=>!s.masuk&&s.pipa>=1);for(let s=0;s<a.length;s++)for(let r=s+1;r<a.length;r++){let o=a[s],l=a[r],u=l.x-o.x,c=l.y-o.y,h=Math.sqrt(u*u+c*c);if(h>=n||h===0)continue;u/=h,c/=h;let d=(n-h)/2;o.x-=u*d,o.y-=c*d,l.x+=u*d,l.y+=c*d;let f=(l.vx-o.vx)*u+(l.vy-o.vy)*c;if(f<0){let p=f*t.lenting.bola;o.vx+=p*u,o.vy+=p*c,l.vx-=p*u,l.vy-=p*c}}}function ip(i,e,t,n){let a=i.pachinko,s=a.fisika,r=t.papan,o=1/s.langkah,l=[];t.jeda=Math.max(0,t.jeda-o),n>=a.tarikan_min&&t.jeda===0&&(e.barang.bola??0)>0&&(t.jeda=r.jeda_detik,e.barang.bola--,Rk(i,t,n),l.push({j:"lepas"})),r.kincir.forEach((h,d)=>{t.laju[d]+=(h.laju-t.laju[d])*o*s.lengan.pulih,t.sudut[d]+=t.laju[d]*o});let u=qo(r,t.bola.length),c=r.cawan.filter(h=>h.jenis==="bunga");for(let h of t.bola){Ck(i,t,h,o);let d=Pk(i,t,h);if(d===null){h.diam=h.pipa>=1&&h.vx*h.vx+h.vy*h.vy<s.macet.laju*s.macet.laju?h.diam+o:0,h.diam>s.macet.lama&&(h.diam=0,h.vx+=np(h.acak)*s.macet.samping,h.vy-=s.macet.atas);continue}if(h.masuk=!0,d==="mesin"){let f=Ek(i,t.acak),p=a.mesin[f].isi??{};rs(e,p,u),l.push({j:"mesin",hasil:f,isi:p,kali:u})}else if(typeof d=="number"){let f=r.cawan[d],p;if(f.jenis==="bunga"){let x=c.indexOf(f);p=a.cawan.bunga[t.bunga[x]?"terbuka":"tertutup"],t.bunga[x]=!t.bunga[x]}else p=a.cawan[f.jenis];p*=u,rs(e,{koin:p}),l.push({j:"cawan",cawan:d,koin:p,kali:u})}else d==="kembali"&&ei(e.barang,{bola:1}),l.push({j:d})}return Ik(i,t),l.length&&(t.bola=t.bola.filter(h=>!h.masuk)),t.bola.length?e.bolaBergerak=t.bola.length:delete e.bolaBergerak,l}function ax(i,e,t){let n=[];for(;t.bola.length;)n.push(...ip(i,e,t,0));return n}function sx(i,e,t){let n=Math.max(1,i-t.kiri-t.kanan),a=Math.max(1,e-t.atas-t.bawah),s=Math.min(n/1600,a/900),r=1600*s,o=900*s;return{skala:s,w:r,h:o,x:t.kiri+(n-r)/2,y:t.atas+(a-o)/2,tegak:e>i}}var rx=(i,e,t)=>e*900>t*1600&&i.x>=1,Lk=["kiri","kanan"],ox=(i,e)=>(e.bonus?i.tombol_bonus:i.tombol).filter(t=>Lk.includes(t.aksi)||t.aksi in e.jedaKemampuan||t.aksi in e.jedaPanggil||t.aksi==="naik_poin"&&e.levelPoin>0),lx=(i,e)=>{let t=i.toko.kartu;return{x:t.x+e%t.kolom*(t.w+t.jarak[0]),y:t.y+Math.floor(e/t.kolom)*(t.h+t.jarak[1]),w:t.w,h:t.h}},je=(i,e,t)=>e>=i.x&&e<=i.x+i.w&&t>=i.y&&t<=i.y+i.h;var Me=(i,e,t="",n="div")=>{let a=document.createElement(n);return a.className=e,t&&(a.dataset.unsur=t),i.append(a),a},Xt=(i,e)=>(Object.assign(i.style,{left:`${e.x}px`,top:`${e.y}px`,width:`${e.w}px`,height:`${e.h}px`}),i),Cn=(i,e)=>{i.hidden===e&&(i.hidden=!e)},sp=(i,e)=>{i.textContent!==e&&(i.textContent=e)};function St(i,e,t,n="",a=""){let s=Me(i,n,a,e?"img":"div");if(e){let r=s;r.alt="",r.draggable=!1,r.decoding="sync",r.src=e}return t?Xt(s,t):s}var ka=(i,e)=>i.aset.gambar[Kt(e)]?.src,cr=i=>i.toLocaleString("en-US"),px={koin:i=>i===1?"coin":"coins",emas:()=>"gold",bola:i=>i===1?"ball":"balls"},rp=(i,e)=>`${cr(e)} ${px[i]?.(e)??Mn(i)}`,Yo=(i,e)=>i in px?rp(i,e):e>1?`${Mn(i)} x${e}`:Mn(i),Nk='"Grenze Tempur", Georgia, serif',ux=document.createElement("canvas").getContext("2d");function hr(i,e,t,n){i.textContent!==e&&(i.textContent=e,ux.font=`700 100px ${Nk}`,i.style.fontSize=`${Math.min(n,Math.floor(t/Math.max(1,ux.measureText(e).width)*100))}px`)}function ti(i,e,t,n,a,s=null){let r=Xt(Me(e,"papan pendek",t,"button"),n);r.type="button",r.tabIndex=-1;let o=Me(r,"isi-papan");o.style.inset=`${n.sela}px 0`;let l=i.aset.gambar["lain.tombol-pendek"]?.src;if(l?St(o,l,null,"gambar"):r.classList.add("polos"),s===null)Me(o,"label").textContent=a;else{let u=Me(o,"berbayar");Me(u,"kata","","span").textContent=a,St(u,ka(i,"emas"),null,"ikon-harga"),Me(u,"angka-harga","","span").textContent=String(s)}return r}var Kc=(i,e)=>{i.classList.contains("mati")!==e&&(i.classList.toggle("mati",e),i.setAttribute("aria-disabled",String(e)))};function Jo(i,e,t,n){let a=Xt(Me(e,"uang-p8",t),{x:18,y:n,w:190,h:58});St(a,ka(i,t),{x:3,y:-3,w:58,h:58},t);let s=Me(a,"teks");return r=>hr(s,cr(r),114,38)}function op(i,e,t,n,a){let s=Me(e,"lembar-p8","lembar"),r=Xt(Me(s,"kertas-p8"),t);Me(r,"judul-lembar").textContent=a;let o=Me(r,"isi-lembar");return ti(i,s,"tutup-lembar",n,"Close"),o}var Zo=(i,e)=>100*i[e]/Object.values(i).reduce((t,n)=>t+n,0),wa={odds:{x:18,y:504.5,w:190,h:124,sela:7},beli:{x:18,y:629,w:190,h:124,sela:7},kembali:{x:18,y:753.5,w:190,h:124,sela:7}},cx={x:1094,y:686,w:190,h:124,sela:7},Dk={x:270,y:65,w:1060,h:770},Uk={x:682,y:826,w:186,h:64},jc={x:1378,y:380,w:222,h:450},Bk={x:1395,y:360,w:196,h:486},$o={x:1383,y:391,w:220,h:67,jalan:354},hx=.1,Vc=130,Wc={x:56,y:32,w:112,h:101},Aa=30,Ok=.8,Fk=14,ur={henti:.7,selisih:.42,tulis:1.62,lama:{kosong:1.8,hadiah:3},ganti:15,tenang:{kosong:.4,hadiah:1.6}},ap={cawan:.9,mesin:1.7,naik:46},zk=["lubang_1","lubang_2","lubang_3","lubang_4"],dx={laju:60,jarak:1.5},fx=i=>Math.max(0,Math.min(1,i)),Xc=class{constructor(e){this.s=null;this.tarikan=0;this.jari=null;this.naik=!1;this.turun=!1;this.sisaWaktu=0;this.kanvasKosong=!0;this.antre=[];this.putar=null;this.tulisan=[];this.laju=new Map;this.pengaliLalu=1;this.lembar=!1;this.menutup=!1;this.tunggu=0;this.a=e,this.e=Me(e.panggung,"penuh lain papan-layar"),this.e.hidden=!0}buka(){let{a:e,e:t}=this,n=e.aset.papan,a=e.kampanye();a.bolaBergerak&&(Gc(a),e.simpan()),this.tarikan=0,this.jari=null,this.naik=this.turun=!1,this.sisaWaktu=0,this.antre=[],this.putar=null,this.tulisan=[],this.laju.clear(),this.pengaliLalu=1,this.lembar=this.menutup=!1,this.kanvasKosong=!0,t.replaceChildren(),t.classList.remove("menutup");let[s,r,o,l]=n.gambar_papan;St(t,e.gambar("papan"),{x:s,y:r,w:o,h:l},"gambar-papan","papan");let u=n.cawan.filter(ne=>ne.jenis==="bunga").map((ne,Ne)=>{let W=Xt(Me(t,"bunga",`bunga-${Ne}`),{x:ne.x-Wc.x,y:ne.y-Wc.y,w:Wc.w,h:Wc.h});return{buka:St(W,e.gambar("bunga-buka"),null,"gambar"),tutup:St(W,e.gambar("bunga-tutup"),null,"gambar")}}),c=n.kincir.map((ne,Ne)=>St(t,e.gambar("kincir"),{x:ne.x-Vc/2,y:ne.y-Vc/2,w:Vc,h:Vc},"kincir",`kincir-${Ne}`)),h=Object.entries(e.unit.pachinko.mesin).filter(([,ne])=>ne.isi),d=n.jendela.map(([ne,Ne,W,he],ve)=>this.buatJendela(Xt(Me(t,"jendela-mesin",`jendela-${ve}`),{x:ne-W/2,y:Ne-he/2,w:W,h:he}),h.map(([Le,fe])=>[Le,fe.isi]))),f=Xt(Me(t,"pengali","pengali"),{x:n.pengali[0]-60,y:n.pengali[1]-60,w:120,h:120}),p=n.ruas.flatMap(ne=>[ne[0],ne[2]]),x=n.ruas.flatMap(ne=>[ne[1],ne[3]]),g=Math.min(...p)-Aa,m=Math.min(...x)-Aa*2,T={x:g,y:m,w:Math.max(...p)+Aa-g,h:n.dasar+e.unit.pachinko.fisika.bawah_dasar+Aa-m},k=Xt(Me(t,"kanvas-bola","","canvas"),T);k.width=T.w,k.height=T.h;let w=e.gambar("bola"),v=null;w&&(v=new Image,v.src=w);let S=Me(t,"tulisan");S.setAttribute("aria-hidden","true");let b=Jo(e,t,"koin",76),_=Jo(e,t,"emas",146),{harga:R,jumlah:E}=Hc(e.unit),I=ti(e,t,"odds",wa.odds,"Odds"),U=ti(e,t,"beli",wa.beli,`+${E}`,R);U.setAttribute("aria-label",`Buy ${E} balls for ${R} gold`),ti(e,t,"kembali",wa.kembali,"Back");let P=Xt(Me(t,"sisa-bola","sisa"),Uk);St(P,w,{x:26,y:8,w:42,h:42});let B=Me(P,"teks");St(t,e.gambar("tuas-alas"),Bk,"","tuas-alas");let j=St(t,e.gambar("tuas-gagang"),{x:$o.x,y:$o.y,w:$o.w,h:$o.h},"gagang","tuas-gagang"),q=Xt(Me(t,"tuas","tuas"),jc);for(let[ne,Ne]of Object.entries({role:"slider","aria-label":"Lever","aria-orientation":"vertical","aria-valuemin":"0","aria-valuemax":"100"}))q.setAttribute(ne,Ne);let G=op(e,t,Dk,cx,"Reel odds"),J=G.closest(".lembar-p8");J.hidden=!0;let V=tp(e.unit);G.style.gridTemplateRows=`repeat(${Math.ceil(Object.keys(V).length/2)}, auto)`;for(let ne in V){let Ne=Me(G,"baris-lembar");Ne.dataset.baris=ne;let W=Zo(V,ne);Me(Ne,"","","span").textContent=this.namaHasil(ne);let he=Me(Ne,"","","span");he.dataset.persen="",he.textContent=`${W.toFixed(W>=1?1:2)}%`}let Z=e.seed();this.s={meja:nx(n,Z),hias:yn((Z^1540483477)>>>0),kanvas:k.getContext("2d"),asal:T,bola:v,kincir:c,bunga:u,jendela:d,pengali:f,tulisan:S,gagang:j,tuas:q,sisa:B,koin:b,emas:_,odds:I,beli:U,lembar:J};let be=this.acakGambar();d.forEach((ne,Ne)=>this.pasangGambar(Ne,be[Ne])),this.segar(),t.hidden=!1}tutup(){this.s=null,this.putar=null,this.antre=[],this.tulisan=[],this.jari=null,this.naik=this.turun=!1,this.e.replaceChildren(),this.e.hidden=!0}buatJendela(e,t){let n=new Map;for(let[a,s]of t){let[r,o]=Object.entries(s)[0],l=Me(e,"lambang");l.hidden=!0,St(l,ka(this.a,r),null,"gambar-lambang"),r==="koin"&&(Me(l,"nilai").textContent=cr(o)),n.set(a,l)}return{e,isi:n,kini:""}}namaHasil(e){let t=Object.entries(this.a.unit.pachinko.mesin[e].isi??{});return t.length?t.map(([n,a])=>Yo(n,a)).join(", "):"No prize"}pasangGambar(e,t){let n=this.s.jendela[e];if(n.kini===t)return;let a=n.isi.get(n.kini);a&&(a.hidden=!0);let s=n.isi.get(t);s&&(s.hidden=!1),n.kini=t}acakGambar(){let{jendela:e,hias:t}=this.s,n=[...e[0].isi.keys()],a=()=>Math.floor(Rn(t)*n.length),s=e.map(a);return s.every(r=>r===s[0])&&(s[s.length-1]=(s[0]+1+Math.floor(Rn(t)*(n.length-1)))%n.length),s.map(r=>n[r])}tertunda(e){let t=0;for(let n of this.antre)t+=(n.isi[e]??0)*n.kali;return this.putar&&!this.putar.ditulis&&(t+=(this.putar.hasil.isi[e]??0)*this.putar.hasil.kali),t}get koinTampil(){return this.a.kampanye().koin-this.tertunda("koin")}get dipegang(){return!this.lembar&&!this.menutup&&(this.jari!==null||this.naik||this.turun)}maju(e){let t=this.s;if(!t)return;let{a:n}=this,a=n.kampanye(),s=n.tenang();this.dipegang?this.jari===null&&(this.tarikan=fx(this.tarikan+(Number(this.turun)-Number(this.naik))*Ok*e)):this.tarikan=this.tarikan<.002?0:this.tarikan*Math.exp(-Fk*e);let r=1/n.unit.pachinko.fisika.langkah,o=this.dipegang?this.tarikan:0,l=[];for(this.sisaWaktu+=e;this.sisaWaktu>=r;)this.sisaWaktu-=r,l.push(...ip(n.unit,a,t.meja,o)),this.dengarPaku(t.meja);l.length&&n.simpan();let u=qo(t.meja.papan,t.meja.bola.length);u>this.pengaliLalu&&n.bunyi(zk[u-2]),this.pengaliLalu=u;for(let c of l)if(c.j==="lepas")n.bunyi("bola_lepas");else if(c.j==="hilang")n.bunyi("bola_hilang");else if(c.j==="cawan"){n.bunyi("ambil_koin");let h=t.meja.papan.cawan[c.cawan];this.tulisKoin(`+${cr(c.koin)}`,h.x,h.y-52)}else c.j==="mesin"&&this.antre.push(c);this.putarMesin(e,s),this.majuTulisan(e,s),this.segar(),this.menutup&&(this.tunggu-=e,this.tunggu<=0?this.akhiri():!t.meja.bola.length&&!this.putar&&!this.antre.length&&n.keluar())}dengarPaku(e){let t=this.a.unit.pachinko.fisika,n=t.gravitasi/t.langkah;for(let a of e.bola){if(a.pipa<1)continue;let s=this.laju.get(a.id);if(!s){this.laju.set(a.id,[a.vx,a.vy]);continue}let r=Math.max(Math.abs(a.vx-s[0]),Math.abs(a.vy-s[1]-n));s[0]=a.vx,s[1]=a.vy,r>dx.laju&&e.papan.paku.some(([o,l,u])=>Math.hypot(a.x-o,a.y-l)<u+t.jari+dx.jarak)&&this.a.bunyi("paku")}if(this.laju.size>e.bola.length){let a=new Set(e.bola.map(s=>s.id));for(let s of this.laju.keys())a.has(s)||this.laju.delete(s)}}putarMesin(e,t){let n=this.s;if(!this.putar&&this.antre.length){let l=this.antre.shift();this.putar={hasil:l,t:0,gambar:Object.keys(l.isi).length?n.jendela.map(()=>l.hasil):this.acakGambar(),ditulis:!1}}let a=this.putar;if(!a)return;a.t+=e;let s=Object.entries(a.hasil.isi),r=t?ur.tenang:ur.lama,o=[...n.jendela[0].isi.keys()];if(n.jendela.forEach((l,u)=>{let c=!t&&a.t<ur.henti+u*ur.selisih;this.pasangGambar(u,c?o[(Math.floor(a.t*ur.ganti)*3+u*7)%o.length]:a.gambar[u]),l.e.classList.toggle("berputar",c)}),!a.ditulis&&(t||a.t>=ur.tulis)&&(a.ditulis=!0,s.length)){this.a.bunyi("hadiah");let{mulut:l,jendela:u}=n.meja.papan;for(let c of n.jendela)c.e.classList.add("menang");this.tulisKoin(s.map(([c,h])=>c==="koin"?`+${cr(h*a.hasil.kali)}`:Yo(c,h*a.hasil.kali)).join(", "),u[1][0],l.y-48,!0)}if(a.t>=(s.length?r.hadiah:r.kosong)){for(let l of n.jendela)l.e.classList.remove("menang","berputar");this.putar=null}}tulisKoin(e,t,n,a=!1){let s=Me(this.s.tulisan,a?"tulis besar":"tulis");s.textContent=e,s.style.left=`${t}px`,s.style.top=`${n}px`,this.tulisan.push({e:s,t:0,lama:a?ap.mesin:ap.cawan})}majuTulisan(e,t){this.tulisan=this.tulisan.filter(n=>(n.t+=e,n.t>=n.lama?(n.e.remove(),!1):(n.e.style.transform=`translate(-50%, calc(-50% - ${t?0:ap.naik*n.t/n.lama}px))`,n.e.style.opacity=String(Math.min(1,(n.lama-n.t)*3)),!0)))}segar(){let e=this.s,{a:t}=this,n=t.kampanye(),a=e.meja,{x:s,y:r,w:o,h:l}=e.asal;if(a.bola.length||!this.kanvasKosong){if(e.kanvas.clearRect(0,0,o,l),e.bola?.complete)for(let c of a.bola)c.pipa>=1&&e.kanvas.drawImage(e.bola,c.x-s-Aa/2,c.y-r-Aa/2,Aa,Aa);this.kanvasKosong=!a.bola.length}e.kincir.forEach((c,h)=>{c.style.transform=`rotate(${a.sudut[h]}rad)`}),e.bunga.forEach((c,h)=>{Cn(c.buka,a.bunga[h]),Cn(c.tutup,!a.bunga[h])}),sp(e.pengali,`x${qo(a.papan,a.bola.length)}`),e.koin(this.koinTampil),e.emas((n.barang.emas??0)-this.tertunda("emas")),hr(e.sisa,cr(n.barang.bola??0),92,44),e.gagang.style.transform=`translateY(${this.tarikan*$o.jalan}px)`;let u=String(Math.round(this.tarikan*100));e.tuas.getAttribute("aria-valuenow")!==u&&e.tuas.setAttribute("aria-valuenow",u),Kc(e.beli,this.menutup||(n.barang.emas??0)<Hc(t.unit).harga),Kc(e.odds,this.menutup),Cn(e.lembar,this.lembar)}tekan(e,t,n){if(this.s){if(this.lembar){je(cx,t,n)&&this.bukaLembar(!1);return}if(je(wa.kembali,t,n)){this.kembali();return}if(this.menutup){(je(wa.odds,t,n)||je(wa.beli,t,n))&&this.a.bunyi("tolak");return}if(je(jc,t,n))this.jari===null&&(this.jari=e,this.aturTuas(n));else if(je(wa.odds,t,n))this.bukaLembar(!0);else if(je(wa.beli,t,n)){let s=ix(this.a.unit,this.a.kampanye());this.a.bunyi(s?"beli":"tolak"),s&&this.a.simpan(),this.segar()}}}geser(e,t,n){this.s&&e===this.jari&&this.aturTuas(n)}lepas(e){e===this.jari&&(this.jari=null)}lepasSemua(){this.jari=null,this.naik=this.turun=!1}tuts(e,t){if(e==="ArrowDown"||e==="ArrowUp"){let n=t&&!!this.s&&!this.lembar&&!this.menutup;e==="ArrowDown"?this.turun=n:this.naik=n;return}!t||!this.s||e!=="Escape"||(this.lembar?this.bukaLembar(!1):this.kembali())}aturTuas(e){this.tarikan=fx(((e-jc.y)/jc.h-hx)/(1-2*hx))}bukaLembar(e){this.a.bunyi(e?"tombol":"kembali"),this.lembar=e,e&&this.lepasSemua(),this.segar()}kembali(){if(this.a.bunyi("kembali"),this.menutup){this.akhiri();return}if(this.lepasSemua(),!this.s.meja.bola.length&&!this.putar&&!this.antre.length){this.a.keluar();return}this.menutup=!0,this.tunggu=this.a.unit.pachinko.tunggu_kembali,this.e.classList.add("menutup"),this.segar()}akhiri(){ax(this.a.unit,this.a.kampanye(),this.s.meja),this.a.simpan(),this.a.keluar()}keadaan(){let e=this.s,t=this.a.kampanye(),n=this.putar,a=e?.meja.bola.length??0;return{bola:t.barang.bola??0,bergerak:a,tarikan:this.tarikan,pengali:qo(this.a.aset.papan,a),putar:n?{hasil:n.hasil.hasil,kali:n.hasil.kali,berhenti:n.ditulis}:null,antre:this.antre.length,jendela:e?.jendela.map(s=>s.kini)??[],bunga:e?[...e.meja.bunga]:[],lembar:this.lembar,menutup:this.menutup,koinTampil:this.koinTampil}}};var Gk={x:36,y:0,w:1512,h:352},qc=i=>({x:106+i*246,y:236,w:240,h:341}),mx=(i,e)=>({x:108+i*246,y:e?608:588,w:236,h:104}),gx={x:655,y:762,w:290,h:124,sela:2},bx={x:655,y:736,w:290,h:124,sela:2},Hk='<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="43" fill="rgba(150,22,14,.9)" stroke="#ffd98a" stroke-width="6"/><path d="M28 52 L44 68 L73 34" fill="none" stroke="#fff3d0" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/></svg>',jk=.52,lp=i=>Object.entries(i).map(([e,t])=>rp(e,t)).join(", "),$c=class{constructor(e){this.siap=!1;this.tahap="pilih";this.detik=0;this.tawaran=null;this.tanggal=null;this.hari=[];this.hadiah=null;this.ambil=null;this.gerak=null;this.a=e,this.e=Me(e.panggung,"penuh lain harian-layar"),this.e.hidden=!0}buka(){this.siap=!0,this.susun(),this.e.hidden=!1}tutup(){this.siap=!1,this.gerak?.cancel(),this.gerak=null,this.hari=[],this.hadiah=this.ambil=this.tawaran=null,this.e.replaceChildren(),this.e.hidden=!0}susun(){let{a:e,e:t}=this;if(this.tahap="pilih",this.detik=0,this.tanggal=e.tanggal(),this.tawaran=this.tanggal===null?null:Go(e.unit,e.kampanye(),this.tanggal),t.replaceChildren(),this.hari=[],!this.tawaran)return;St(t,e.gambar("tombak"),Gk,"","tombak");let n=Me(t,"judul-harian","judul");Me(n,"besar").textContent="Daily Gift",Me(n,"kecil").textContent="Play every day. Miss a day and it starts over.",e.unit.harian.forEach((a,s)=>{let r=Me(t,"hari"),o=Xt(Me(r,"kantong-hari",`kantong-${s+1}`),qc(s));St(o,e.gambar("badan"),null,"gambar"),St(o,e.gambar("tutup"),null,"gambar tali"),St(o,e.gambar("tutup"),null,"gambar tutup-hari");let l=Xt(Me(r,"cap"),{x:qc(s).x+64,y:qc(s).y+130,w:112,h:112});l.innerHTML=Hk;let u=Me(r,"plakat",`plakat-${s+1}`);St(u,ka(e,Object.keys(a)[0]),{x:6,y:8,w:80,h:80}),Me(u,"hari-ke").textContent=`Day ${s+1}`,hr(Me(u,"isi-hari"),lp(a),138,32),this.hari.push(r)}),this.ambil=ti(e,t,"ambil",gx,"Claim"),this.hadiah=Me(t,"hadiah","hadiah"),this.hadiah.hidden=!0,this.tandai(!1)}tandai(e){let t=this.tawaran.hari-1;this.hari.forEach((n,a)=>{let s=a<t||e&&a===t;n.classList.toggle("sudah",s),n.classList.toggle("kini",a===t&&!e),n.classList.toggle("nanti",a>t),Xt(n.querySelector(".plakat"),mx(a,a===t&&!e))})}klaim(){let{a:e}=this,t=e.tanggal();if(t!==this.tanggal||t===null){this.susun();return}let n=Bb(e.unit,e.kampanye(),t);if(n){if(e.bunyi("stempel"),e.simpan(),this.tawaran=n,this.tahap="ambil",this.detik=0,e.tenang()){this.perlihatkan();return}this.gerak=this.hari[n.hari-1].querySelector(".kantong-hari").animate([{transform:"none",opacity:1,easing:"ease-in"},{offset:.3,transform:"scale(.9)",easing:"ease-in"},{transform:"scale(1.5)",opacity:0}],{duration:500,fill:"both"})}}perlihatkan(){let{a:e}=this,t=this.tawaran,n=this.hadiah;e.bunyi("hadiah"),this.tahap="hadiah",this.gerak?.cancel(),this.gerak=null,this.tandai(!0),Cn(this.ambil,!1);let a=Object.keys(t.isi)[0];Me(Me(n,"sinar"),"sinar-isi"),Me(n,"teks hari-hadiah").textContent=`Day ${t.hari}`,St(n,ka(e,a),{x:650,y:190,w:300,h:300},"gambar-hadiah"),Me(n,"teks nama-hadiah").textContent=lp(t.isi),Me(n,"teks besok").textContent=`Come back tomorrow for ${lp(e.unit.harian[t.hari%e.unit.harian.length])}.`,ti(e,n,"lanjut",bx,"Continue"),n.hidden=!1}maju(e){this.siap&&(this.tahap==="pilih"?(this.a.tanggal()!==this.tanggal&&this.susun(),this.tawaran||this.a.keluar()):this.tahap==="ambil"&&(this.detik+=e,this.detik>=jk&&this.perlihatkan()))}tekan(e,t,n){if(!this.siap||!this.tawaran)return;if(this.tahap==="ambil"){this.perlihatkan();return}if(this.tahap==="hadiah"){je(bx,t,n)&&this.lanjutkan();return}let a=this.tawaran.hari-1;(je(gx,t,n)||je(qc(a),t,n)||je(mx(a,!0),t,n))&&this.klaim()}lanjutkan(){this.a.bunyi("tombol"),this.a.keluar()}geser(){}lepas(){}lepasSemua(){}tuts(e,t){!t||!this.siap||!this.tawaran||e!=="Enter"&&e!=="Space"||(this.tahap==="pilih"?this.klaim():this.tahap==="ambil"?this.perlihatkan():this.lanjutkan())}keadaan(){return{tahap:this.tahap,hari:this.tawaran?.hari??null,isi:this.tawaran?.isi??null}}};var up=["musik","efek"],Qo={musik:"Music",efek:"Effects"},Yc=10;function xx(i,e,t){if(je(i.tutup,e,t))return{j:"tutup"};for(let n of up){if(je(i[n].kurang,e,t))return{j:"ubah",baris:n,arah:-1};if(je(i[n].tambah,e,t))return{j:"ubah",baris:n,arah:1}}return null}var _x='<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M14 38h17l23-20v64L31 62H14z" fill="#ffe7b4" stroke="#1a0e08" stroke-width="5" stroke-linejoin="round"/><g class="bunyi" fill="none" stroke-linecap="round"><g stroke="#1a0e08" stroke-width="15"><path d="M65 37a19 19 0 0 1 0 26"/><path d="M76 25a35 35 0 0 1 0 50"/></g><g stroke="#ffe7b4" stroke-width="8"><path d="M65 37a19 19 0 0 1 0 26"/><path d="M76 25a35 35 0 0 1 0 50"/></g></g><g class="coret" stroke-linecap="round"><path d="M18 14L84 86" stroke="#1a0e08" stroke-width="17"/><path d="M18 14L84 86" stroke="#e2492f" stroke-width="9"/></g></svg>';var vx=20;function Vk(i,e,t){let n=i.data.unit,a=n.tick_per_detik,s=n.sekutu[e],r=n.kemampuan[e],o=s?.buka??r?.buka??(e==="naik_poin"?n.poin.buka:1),l=e==="naik_poin"?If(i):s?.biaya;if(!t)return{keadaan:"tertutup",biaya:l,sisa:0,bagian:0,buka:o};if(s&&kc(i,e))return{keadaan:"kurang",biaya:l,sisa:0,bagian:1,buka:o,tunggal:!0};let u=i.jedaKemampuan[e]??i.jedaPanggil[e]??0;if(u>0){let c=Math.round((r?.cooldown??s?.jeda_panggil??0)*a);return{keadaan:"jeda",biaya:l,sisa:Math.ceil(u/a),bagian:Math.floor((1-Math.min(1,u/c))*vx)/vx,buka:o}}return{keadaan:l===null||l!==void 0&&Uo(i)<l?"kurang":"siap",biaya:l,sisa:0,bagian:1,buka:o}}function cp(i,e,t){if(i.nomor<i.data.unit.barang_tempur.buka)return null;let n=e[(t%e.length+e.length)%e.length],a=Qn(i,n);return{kunci:n,jumlah:a,keadaan:a<1?"habis":Lf(i,n)?"siap":"penuh"}}var Wk={siap:"ready",penuh:"not needed now",habis:"none left, tap to buy"},Kk=i=>i>.6?"hijau":i>.3?"kuning":"merah",Xk={kiri:"Move left",kanan:"Move right",naik_poin:"Raise honor",murid:"Summon Disciple",pemanah:"Summon Archer",pesumo:"Summon Sumo",biksu:"Summon Temple Monk",tebasan_angin:"Wind Slash",panggil_petir:"Thunder",pandai_besi:"Summon Forgemaster",zirah_berat:"Summon Iron Guard",penyembuh:"Summon Healer",penunggang:"Summon Lancer",panglima:"Summon Warlord",panggilan_suci:"Spirit Call",pusaran_angin:"Whirlwind"};function qk(i,e){let t=e.tunggal?"already in the battle":e.keadaan==="tertutup"?`unlocks at wave ${e.buka}`:e.keadaan==="jeda"?"on cooldown":e.keadaan==="siap"?"ready":e.biaya===null?"max":"not enough honor";return`${Xk[i]}${e.biaya?`, ${e.biaya} honor`:""}, ${t}`}var us={kiri:["gerak-kiri"],kanan:["gerak-kanan"],naik_poin:["genderang"],murid:["kartu","wajah-murid"],pemanah:["kartu","wajah-pemanah"],pesumo:["kartu","wajah-pesumo"],biksu:["kartu","wajah-biksu"],tebasan_angin:["ikon-angin","cincin-jurus"],panggil_petir:["ikon-petir","cincin-jurus"],pandai_besi:["kartu","wajah-murid"],zirah_berat:["kartu","wajah-pesumo"],penyembuh:["kartu","wajah-biksu"],penunggang:["kartu","wajah-biksu"],panglima:["kartu","wajah-pesumo"],panggilan_suci:["ikon-suci","cincin-jurus"],pusaran_angin:["ikon-pusaran","cincin-jurus"]},$k=146,yx=8,Jc=class{constructor(e,t){this.biasa=new Map;this.bonus=null;this.lalu=new WeakMap;this.aset=t;let n=t.tataLetak.tempur;this.e=this.buat(e,""),this.e.id="tempur";for(let a of["papan-atas","papan-bawah"])this.gambar(this.buat(this.e,"t-papan",n[a==="papan-atas"?"papan_atas":"papan_bawah"]),a);this.medali("wajah-hero",n.hero.medali),this.hero=this.batang("batang-besar",n.hero.batang),this.gambar(this.e,"ikon-gerbang",n.gerbang.ikon),this.gerbang=this.batang("batang-kecil",n.gerbang.batang),this.medali("wajah-zombie",n.musuh.medali),this.gambar(this.e,"koin",n.koin.ikon),this.vektor(this.e,"emas",n.emas.ikon),this.poinBatang=this.batang("batang-kecil",n.poin.batang),this.poinBatang.isi.classList.add("poin"),this.t={gelombang:this.teks(n.gelombang),musuh:this.teks(n.musuh.teks),koin:this.teks(n.koin.teks),emas:this.teks(n.emas.teks),poin:this.teks(n.poin.teks),batas:this.teks(n.poin.batas)},this.t.koin.classList.add("t-koin"),this.t.emas.classList.add("t-emas"),this.t.batas.classList.add("sempit"),this.bagianPoin=[this.poinBatang.kotak,this.t.poin,this.t.batas];for(let a of t.tataLetak.tombol)this.biasa.set(a.aksi,this.buatTombol(a));this.saku=n.barang.map((a,s)=>this.buatSaku(a,s)),this.maju=this.buat(this.buat(this.e,"t-maju",n.musuh.kemajuan),"t-darah poin"),this.spanduk=this.buat(this.e,"t-spanduk",t.tataLetak.spanduk),this.spanduk.hidden=!0}buatSaku(e,t){let n=this.buat(this.e,"t-barang",e,"button");n.type="button",n.tabIndex=-1,n.dataset.tombol=String(t);let a=this.buat(n,"t-isi"),s=new Map(e.isi.map(l=>[l,this.vektor(a,l,{x:(e.w-92)/2,y:4,w:92,h:92})])),r=this.buat(n,"t-teks t-jumlah"),o=this.buat(n,"t-titik");for(let l of e.isi)this.buat(o,"",void 0,"i");return{e:n,isi:e.isi,gambar:s,jumlah:r,titik:o}}vektor(e,t,n){let a=this.buat(e,"t-gambar",n,"img");return a.alt="",a.draggable=!1,this.aset.gambar[Kt(t)]&&(a.src=this.aset.url(Kt(t))),a}isiSaku(e,t,n,a){let s=cp(e,t.isi,n);if(this.tampil(t.e,s!==null),!s)return;this.tulis(t.jumlah,s.jumlah?`\xD7${s.jumlah}`:"+"),this.baru(t.e,"ditekan",String(a))&&t.e.classList.toggle("ditekan",a),this.baru(t.e,"keadaan",s.keadaan)&&(t.e.dataset.keadaan=s.keadaan);let r=`${Mn(s.kunci)}, ${s.jumlah}, ${Wk[s.keadaan]}. Swipe to change item`;this.baru(t.e,"nama",r)&&t.e.setAttribute("aria-label",r),this.baru(t.e,"barang",s.kunci)&&(t.e.dataset.barang=s.kunci,[...t.gambar].forEach(([o,l],u)=>{this.tampil(l,o===s.kunci),t.titik.children[u].className=o===s.kunci?"isi":""}))}buat(e,t,n,a="div"){let s=document.createElement(a);return s.className=t,n&&Object.assign(s.style,{left:`${n.x}px`,top:`${n.y}px`,width:`${n.w}px`,height:`${n.h}px`}),e.append(s),s}punya(e){return!!this.aset.gambar[`tempur.${e}`]}gambar(e,t,n,a=""){if(!this.punya(t))return;let s=this.buat(e,`t-gambar ${a}`,n,"img");s.alt="",s.draggable=!1,s.src=this.aset.url(`tempur.${t}`)}teks(e){let t=this.buat(this.e,"t-teks");return Object.assign(t.style,{left:`${e.x}px`,top:`${e.y}px`,fontSize:`${e.ukuran}px`}),e.warna&&(t.style.color=e.warna),t}medali(e,t){let n=t.w,a=e==="wajah-hero",s=this.buat(this.e,`t-medali ${a?"hero":"zombie"}`,{x:t.x+n*.1,y:t.y+n*.1,w:n*.8,h:n*.8});this.gambar(s,e,a?{x:-n*.26,y:-n*.36,w:n*1.36,h:n*1.36}:{x:-n*.1,y:-n*.1,w:n,h:n}),this.gambar(this.e,"cincin-wajah",t)}batang(e,t){let n=this.buat(this.e,"t-batang",t),a=this.buat(n,"t-lubang",{x:9,y:8,w:t.w-18,h:t.h-16}),s=this.buat(a,"t-darah");this.gambar(n,e);let r=this.buat(n,"t-teks t-angka");return Object.assign(r.style,{fontSize:`${t.h*.8}px`,lineHeight:`${t.h-3}px`}),{kotak:n,isi:s,teks:r}}buatTombol(e){let t=e.aksi,n=t in us&&us[t][0]==="kartu",a=us[t][1]==="cincin-jurus",s=us[t].every(h=>this.punya(h)),r=this.buat(this.e,`t-tombol${a?" bulat":""}${s?"":" polos"}${n&&e.w<$k?" sempit":""}`,e,"button");r.type="button",r.dataset.aksi=t,r.tabIndex=-1,(n||a||t==="naik_poin")&&this.buat(r,"t-nyala");let o=this.buat(r,"t-isi");if(!s)this.buat(o,"label").textContent=e.label;else if(n){this.gambar(o,"kartu"),this.gambar(this.buat(o,"t-foto",{x:13,y:14,w:e.w-26,h:e.h-58}),us[t][1],{x:(e.w-26-122)/2,y:-4,w:122,h:122});let h=this.buat(o,"t-nama");if(e.label.length<=yx)h.textContent=e.label;else{let d=this.buat(h,"",void 0,"span");d.textContent=e.label,d.style.transform=`scaleX(${((yx+1)/e.label.length).toFixed(3)})`}}else a?(this.gambar(o,us[t][0],{x:11,y:11,w:e.w-22,h:e.h-22}),this.gambar(o,"cincin-jurus")):t==="naik_poin"?(this.gambar(o,"genderang",{x:0,y:4,w:e.w,h:e.h-5}),this.buat(o,"t-panah")):this.gambar(o,us[t][0]);let l=this.buat(r,"t-gelap");(n||a)&&this.gambar(r,"tutup",{x:(e.w-160)/2,y:(e.h-170)/2,w:160,h:170},"t-tutup");let u=this.buat(r,"t-hitung");if(!n&&t!=="naik_poin")return{e:r,hitung:u,gelap:l};let c=this.buat(r,"t-biaya");return this.gambar(c,"biaya"),{e:r,hitung:u,gelap:l,biaya:this.buat(c,"t-harga")}}baru(e,t,n){let a=this.lalu.get(e);return a||this.lalu.set(e,a={}),a[t]===n?!1:(a[t]=n,!0)}tulis(e,t){this.baru(e,"teks",t)&&(e.textContent=t)}angka(e,t,n){let a=String(n);this.tulis(e,a);let s=Math.min(t.ukuran,Math.round(t.ukuran*(t.muat??a.length)/a.length));this.baru(e,"ukuran",String(s))&&(e.style.fontSize=`${s}px`,e.style.top=`${t.y+(t.ukuran-s)/2}px`)}tampil(e,t){this.baru(e,"tampil",String(t))&&(e.hidden=!t)}isiBatang(e,t,n,a){let s=n>0?Math.max(0,Math.min(1,t/n)):0,r=`scaleX(${s.toFixed(3)})`;if(this.baru(e.isi,"skala",r)&&(e.isi.style.transform=r),!a)return;let o=Kk(s);this.baru(e.kotak,"warna",o)&&(e.kotak.dataset.warna=o),this.tulis(e.teks,String(Math.max(0,Math.ceil(t))))}tombolBonus(){let e=new Map;for(let t of this.aset.tataLetak.tombol_bonus){let n=this.buatTombol(t);this.saku[0].e.before(n.e),e.set(t.aksi,n)}return e}isi(e,t,n,a,s=""){let r=this.aset.tataLetak.tempur;this.saku.forEach((c,h)=>this.isiSaku(e,c,a.urut[h],a.ditekan[h])),this.isiBatang(this.hero,e.hero.hp,e.hero.hpMaks,!0),this.isiBatang(this.gerbang,e.gerbangHp,e.gerbangHpMaks,!0),this.tulis(this.t.gelombang,e.bonus?`Bonus ${e.bonus.nomor}`:`Wave ${e.nomor}`),this.angka(this.t.koin,r.koin.teks,e.koin+zo(e)),this.angka(this.t.emas,r.emas.teks,Qn(e,"emas"));let o=pb(e);this.tulis(this.t.musuh,`${o}%`),this.baru(this.maju,"skala",String(o))&&(this.maju.style.transform=`scaleX(${o/100})`),this.tampil(this.spanduk,s!==""),s&&this.tulis(this.spanduk,s);let l=e.levelPoin>0;for(let c of this.bagianPoin)this.tampil(c,l);l&&(this.isiBatang(this.poinBatang,Uo(e),Bo(e),!1),this.tulis(this.t.poin,String(Uo(e))),this.tulis(this.t.batas,`/ ${Bo(e)} honor`)),e.bonus&&(this.bonus??(this.bonus=this.tombolBonus()));let u=e.bonus?this.bonus:this.biasa;for(let[,c]of(e.bonus?this.biasa:this.bonus)??[])this.tampil(c.e,!1);for(let[c,h]of u){let d=n.some(m=>m.aksi===c);if(c==="naik_poin"&&(this.tampil(h.e,d),!d))continue;let f=Vk(e,c,d);c!=="naik_poin"&&this.tampil(h.e,d||f.buka>e.nomor);let p=d&&t.ditekan(c);this.baru(h.e,"keadaan",f.keadaan)&&(h.e.dataset.keadaan=f.keadaan),this.baru(h.e,"ditekan",String(p))&&h.e.classList.toggle("ditekan",p);let x=qk(c,f);this.baru(h.e,"nama",x)&&h.e.setAttribute("aria-label",x),h.biaya&&this.tulis(h.biaya,f.biaya===null?"\u2713":String(f.biaya)),this.tulis(h.hitung,f.keadaan==="jeda"?String(f.sisa):f.keadaan==="tertutup"?`Wave
${f.buka}`:"");let g=f.keadaan==="jeda"?`${f.bagian}turn`:"";g&&this.baru(h.gelap,"jeda",g)&&h.gelap.style.setProperty("--jeda",g)}}};var dr=i=>(i.barang.booster_pack??0)>0,el=(i,e)=>dr(e)||(e.barang.emas??0)>=i.booster.harga,hp=i=>Object.fromEntries(Object.entries(i.booster.isi).map(([e,t])=>[e,t.bobot]));function Mx(i,e,t){if(!el(i,e))return null;let n=dr(e);n?e.barang.booster_pack--:e.barang.emas-=i.booster.harga;let a=n?"biasa":Ta(t,i.booster.jenis),s=Ta(t,hp(i)),r=i.booster.isi[s][a];return delete e.packBonus,rs(e,{[s]:r}),{jenis:a,kunci:s,jumlah:r,gratis:n}}function Zc(i,e){if(e==="revive")return"Return to the fight";if(e==="koin_ganda")return`Battle coins x${i.koin_ganda.kali}, forever`;let t=i.barang_tempur.efek[e];return t?t.poin?`Gives ${t.poin} honor`:t.darah_sekutu?"Heals hero and allies":"Heals the hero fully":""}var Sx=i=>({kotak:i.jendela.kotak,tombolYa:i.jendela.ya,tombolTidak:i.jendela.tidak});function Tx(i,e,t){let n=ar(i.data.unit,e)??0,a=Qn(i,"emas"),s=a>=n;return{jenis:"beli",benda:e,judul:`No ${Mn(e)} Left`,isi:[Zc(i.data.unit,e),s?`You have ${a} gold`:`Not enough gold: ${a} of ${n}`],ya:"Buy",tidak:"Close",harga:n,bisa:s,...Sx(t)}}function wx(i,e){let t=Qn(i,"revive");return{jenis:"revive",benda:"revive",judul:i.tawaran==="kalah_hero"?"You Have Fallen":"The Gate Has Fallen",isi:["Heal the hero and the gate, and strike every enemy",t?`You have ${t} Revive`:`You have ${Qn(i,"emas")} gold`],ya:"Revive",tidak:"Give Up",harga:t?null:ar(i.data.unit,"revive"),bisa:Nf(i),...Sx(e)}}var Yk=[{benda:"arwah",gambar:"tempur.wajah-hero",judul:"Spirit Form",isi:["You are a spirit and cannot attack","Special allies are ready to summon"],ya:"Next"},{benda:"J2",judul:"Fortune",isi:["This charm is already equipped","Enemies drop more, so gather it all"],ya:"Begin"},{benda:"terbang",gambar:"lain.ikon-busur",judul:"Flying Enemies",isi:["Only arrows can reach flying enemies.","Your hero will shoot them on his own."],ya:"Continue"}],Ax=2,kx=3;function Ex(i,e){let t=Yk[i-1];return{...t,jenis:"jelas",isi:[...t.isi],tidak:null,harga:null,bisa:!0,kotak:e.jendela.kotak,tombolYa:e.jendela.tunggal,tombolTidak:null}}var Rx=(i,e,t)=>je(i.tombolYa,e,t)?"ya":i.tombolTidak&&je(i.tombolTidak,e,t)?"tidak":null;var Jk={pedang:"Katana",busur:"Bow",darah:"Hero Health",murid:"Disciple",pemanah:"Archer",pesumo:"Sumo",biksu:"Temple Monk",tebasan_angin:"Wind Slash",panggil_petir:"Thunder",gerbang:"Village Gate",pemanah_gerbang:"Gate Archer",poin_awal:"Starting Honor"},Ix=i=>Jk[i]??i,tl=["hero","sekutu","barang"],Zk={hero:"Hero",sekutu:"Allies",barang:"Items"};function Cx(i,e,t){let n=t-1,a=i.pemanah_gerbang;return e==="poin_awal"?[["Level",t],["Per 10 s",i.poin.laju[n]*10]]:e==="pemanah_gerbang"&&a?[["Damage",n<0?0:a.damage[n]],["Archers",n<0?0:a.banyak[n]]]:e==="darah"?[["Health",i.hero.hp[n]],["Heal / s",i.hero.pulih_per_detik[n]]]:e==="pedang"?[["Damage",i.hero.damage[n]]]:e==="busur"?[["Damage",i.hero.busur.damage[n]]]:e==="gerbang"?[["Health",i.gerbang.hp[n]]]:i.sekutu[e]?[["Health",i.sekutu[e].hp[n]],["Damage",i.sekutu[e].damage[n]]]:[["Damage",i.kemampuan[e].damage[n]]]}var Px=(i,e,t)=>e.warisan?.includes(t)?1:(i.level_awal[t]??1)<1?i.upgrade.find(n=>n.kunci===t).buka:t==="poin_awal"?i.poin.buka:t==="busur"?i.hero.busur.buka:(i.sekutu[t]??i.kemampuan[t])?.buka??1,Qk=(i,e,t)=>(e in i.sekutu?"sekutu":"hero")===t;function e1(i,e,t){return Kf(i,e).filter(n=>Qk(i,n.kunci,t)).map(n=>{let a=n.berikut&&Cx(i,n.kunci,n.berikut.level),s=n.berikut?.mata??"koin",r=Px(i,e,n.kunci)>e.gelombang;return{...n,nama:Ix(n.kunci),tertutup:r,mata:s,harga:n.berikut?.harga??null,keterangan:[],maks:Math.max(...i.upgrade.filter(o=>o.kunci===n.kunci).map(o=>o.level)),angka:Cx(i,n.kunci,n.level).map(([o,l],u)=>[o,l,a?a[u][1]:null]),status:n.keadaan==="maksimal"?"Maxed":n.keadaan==="terkunci"?r?`Unlocks at wave ${Px(i,e,n.kunci)}`:`Upgrade at wave ${n.berikut.buka}`:`${n.berikut.harga} ${s==="emas"?"gold":"coins"}`}})}var t1=(i,e)=>Xf(i,e).map(t=>({kunci:t.kunci,nama:Mn(t.kunci),keadaan:t.keadaan==="dimiliki"?"maksimal":t.keadaan,level:1,maks:0,berikut:null,angka:[],tertutup:!1,mata:"emas",harga:t.harga,status:t.keadaan==="dimiliki"?"Owned":`${t.harga} gold`,keterangan:t.sekali?[Zc(i,t.kunci)]:[Zc(i,t.kunci),`You have ${t.punya}`]}));function n1(i,e){let t=e.barang.bola??0,n=e.barang.booster_pack??0,a=dr(e),{biasa:s,langka:r}=i.booster.jenis,o={keadaan:"bisa",level:1,maks:0,berikut:null,angka:[],tertutup:!1,mata:"emas"};return[{...o,angka:[],kunci:"pachinko",nama:"Pachinko",harga:null,status:"Play",keterangan:[`You have ${t} ball${t===1?"":"s"}`],buka:{layar:"pachinko",ikon:"bola",ada:t>0}},{...o,angka:[],kunci:"booster_pack",nama:Mn("booster_pack"),harga:a?null:i.booster.harga,status:a?"Free":`${i.booster.harga} gold`,keterangan:a?["1 common card",`You have ${n}`]:["1 card inside",`${100*r/(s+r)}% rare`],buka:{layar:"pack",ikon:"booster_pack",ada:el(i,e)}}]}function Lx(i,e,t,n,a){let s=o=>o==="barang"?[...t1(i,e),...n1(i,e)]:e1(i,e,o),r=t.toko.tab;return{tab:a,lanjut:t.toko.lanjut,tamat:e.gelombang>n,kartu:s(a).map((o,l)=>({...o,kotak:lx(t,l)})),tabs:tl.map((o,l)=>{let u=s(o).filter(c=>c.keadaan==="bisa"&&c.buka?.ada!==!1).length;return{jenis:o,nama:Zk[o],isi:u?`${u} available`:"",kotak:{x:r.x,y:r.y+l*(r.h+r.jarak),w:r.w,h:r.h}}})}}function Nx(i,e,t){if(je(i.lanjut,e,t))return{j:"lanjut"};let n=i.tabs.find(s=>je(s.kotak,e,t));if(n)return{j:"tab",tab:n.jenis};let a=i.kartu.find(s=>je(s.kotak,e,t));return a?a.buka?{j:"buka",layar:a.buka.layar}:{j:"beli",kunci:a.kunci}:null}var Dx=(i,e)=>[...Object.entries({...i.sekutu,...i.kemampuan,busur:i.hero.busur}).filter(([,t])=>t.buka===e).map(([t])=>({kunci:t,nama:Ix(t),ket:"Unlocked"})),...i.upgrade.some(t=>t.kunci==="pemanah_gerbang"&&t.level===1&&t.buka===e)?[{kunci:"pemanah_gerbang",nama:"Gate Archers",ket:"Buy them in the shop"}]:[]];var i1={periksa:"",siap:"Ready to play offline",belum:"Download not finished. Connect to the internet.",tanpa:""},ae=(i,e,t="div")=>{let n=document.createElement(t);return n.className=e,i.append(n),n},nl=(i,e)=>{i.textContent!==e&&(i.textContent=e)},Pn=(i,e)=>{i.hidden===e&&(i.hidden=!e)},cn=(i,e)=>(Object.assign(i.style,{left:`${e.x}px`,top:`${e.y}px`,width:`${e.w}px`,height:`${e.h}px`}),i),dp={pedang:"lain.ikon-katana",busur:"lain.ikon-busur",darah:"lain.ikon-hati",gerbang:"tempur.ikon-gerbang",pemanah_gerbang:"tempur.wajah-pemanah",poin_awal:"tempur.genderang",tebasan_angin:"tempur.ikon-angin",panggil_petir:"tempur.ikon-petir",murid:"tempur.wajah-murid",pemanah:"tempur.wajah-pemanah",pesumo:"tempur.wajah-pesumo",biksu:"tempur.wajah-biksu"},a1='<svg viewBox="0 0 210 210" aria-hidden="true"><path d="M30 78A84 84 0 0 1 92 22" fill="none" stroke="#C08A3A" stroke-width="9" stroke-linecap="round"/><path d="M14 58L28 86L54 68Z" fill="#C08A3A"/><path d="M180 132A84 84 0 0 1 118 188" fill="none" stroke="#C08A3A" stroke-width="9" stroke-linecap="round"/><path d="M196 152L182 124L156 142Z" fill="#C08A3A"/><g class="putar-ponsel"><rect x="67" y="35" width="76" height="140" rx="14" fill="#2A1B14" stroke="#F3E3BE" stroke-width="7"/><rect x="78" y="52" width="54" height="106" rx="4" fill="#C8420F"/><circle cx="105" cy="105" r="19" fill="#FFD98A"/></g></svg>',Qc={atas:41,bawah:78},eh=class{constructor(e,t,n,a){this.genting=document.getElementById("genting");this.tandaJendela="";this.tandaToko="";this.tandaSiap="";this.tandaAkhir="";this.tandaSisi="";this.gelap=e,this.panggung=t,this.putar=n,this.aset=a,this.sisi=document.createElement("div"),this.sisi.id="papan-sisi",t.before(this.sisi);let s=a.tataLetak;this.tempur=new Jc(t,a);let r=a.daftar.nama_game;this.tirai=ae(t,"tirai lain");let o=this.mulai=ae(this.tirai,"mulai");if(cn(ae(o,"cahaya"),{x:20,y:700,w:580,h:210}),this.gambar(o,"lain.judul",s.mulai.judul))o.lastElementChild.alt=`${r}: ${a.daftar.anak_judul}`;else{let p=cn(ae(o,"teks judul-polos"),s.mulai.judul);p.textContent=r}this.tombolMain=this.tombol(o,"main","panjang",s.mulai.main,"Play"),this.tombol(o,"tentang","pendek",s.mulai.tentang,"Credits"),this.pengeras=this.tombol(o,"suara","pendek",s.mulai.suara,""),this.pengeras.setAttribute("aria-label","Sound"),this.pengeras.querySelector(".label").innerHTML=_x,this.offline=cn(ae(o,"teks offline"),s.mulai.offline);let l=this.akhir=ae(this.tirai,"akhir");this.judul=ae(l,"judul"),this.koin=ae(l,"baris"),this.gambar(this.koin,"tempur.koin"),ae(this.koin,"teks"),this.rincian=ae(l,"teks rincian"),this.jarahan=ae(l,"jarahan"),this.baru=ae(l,"baru"),this.tombol(l,"lanjut","panjang",s.akhir.lanjut,"Continue"),this.tentang=ae(t,"penuh lain");let u=ae(this.tentang,"kertas");ae(u,"teks judul-kertas").textContent=r;for(let p of a.daftar.kredit)ae(u,"teks").textContent=p;this.catatan=ae(u,"teks catatan"),this.tombol(u,"kembali","pendek",null,"Back"),this.toko=ae(t,"penuh toko lain"),this.siap=ae(t,"penuh siap lain"),this.jendela=ae(t,"penuh jendela lain"),this.setelan=ae(t,"penuh jendela setelan lain"),this.barisSuara=this.susunSetelan();let c=s.tamat,h=a.daftar.tamat;this.tamat=ae(t,"penuh tamat lain");let d=(p,x,g)=>{let m=cn(ae(this.tamat,p),x);this.gambar(m,g)||m.classList.add("kosong")};d("tamat-kertas",c.kertas,"tamat.kertas"),c.rol.forEach((p,x)=>d(`tamat-rol${x?" kanan":""}`,p,"tamat.rol")),cn(ae(this.tamat,"teks tamat-judul"),c.judul).textContent=h.judul,h.panel.forEach((p,x)=>{let g=x?" kedua":"";d(`tamat-panel${g}`,c.panel[x],p.gambar),cn(ae(this.tamat,`teks tamat-kalimat${g}`),c.kalimat[x]).textContent=p.kalimat}),this.tombol(this.tamat,"tutup","panjang",c.tutup,"Continue");let f=ae(n,"tegak");f.innerHTML=a1,ae(f,"pesan").textContent="Rotate your device",ae(f,"pesan-kecil").textContent=`${r} plays in landscape`}gambar(e,t,n){if(!this.aset.gambar[t])return!1;let a=ae(e,"gambar","img");return a.alt="",a.draggable=!1,a.src=this.aset.url(t),n&&cn(a,n),!0}tombol(e,t,n,a,s){let r=ae(e,`papan ${n}`,"button");r.type="button",r.tabIndex=-1,r.dataset.aksi=t,a&&cn(r,a);let o=ae(r,"isi-papan");return a&&(o.style.inset=`${a.sela}px 0`),this.gambar(o,`lain.tombol-${n}`)||r.classList.add("polos"),ae(o,"label").textContent=s,r}susunPapan(e,t){let n=t?[e.x,e.y,e.skala,t.w,t.h].join():"";if(n===this.tandaSisi||(this.tandaSisi=n,this.sisi.replaceChildren(),!t))return;let a=this.aset.tataLetak.tempur,s=(l,u,c,h)=>{let d=l==="papan-atas"?a.papan_atas:a.papan_bawah,f=ae(this.sisi,l==="papan-atas"?"di-atas":"di-bawah"),p=this.aset.gambar[`tempur.${l}`]?`url("${this.aset.url(`tempur.${l}`)}")`:"none";Object.assign(f.style,{top:`${u}px`,height:`${c}px`,backgroundImage:p,backgroundSize:`${d.w*e.skala}px ${d.h*e.skala}px`,backgroundPosition:`${e.x+d.x*e.skala}px ${-h*e.skala}px`})},r=a.papan_atas,o=a.papan_bawah;s("papan-atas",e.y+r.y*e.skala,r.h*e.skala,0),s("papan-bawah",e.y+o.y*e.skala,o.h*e.skala,0);for(let l=e.y+r.y*e.skala;l>.5;){let u=Math.min(l,Qc.atas*e.skala);l-=u,s("papan-atas",l,u+.5,Qc.atas-u/e.skala)}for(let l=e.y+(o.y+o.h)*e.skala;l<t.h-.01;){let u=Math.min(t.h-l,(o.h-Qc.bawah)*e.skala);s("papan-bawah",l-.5,u+.5,Qc.bawah),l+=u}}atur(e,t){this.susunPapan(e,t),Pn(this.putar,e.tegak),Pn(this.panggung,!e.tegak),this.panggung.style.transform=`translate(${e.x}px, ${e.y}px) scale(${e.skala})`}isi(e){let t=e.sim,n=e.layar==="main"||e.layar==="selesai"&&e.tahanHasil,a=t.hasil==="menang";Pn(this.sisi,n||e.layar==="toko"||e.layar==="siap"),Pn(this.siap,e.layar==="siap"),this.sisi.classList.toggle("bawah",n),Pn(this.tempur.e,n),n&&this.tempur.isi(t,e.masukan,e.tombol,e.barang,e.spanduk),Pn(this.jendela,e.jendela!==null),this.jendela.parentElement.classList.toggle("berjendela",e.jendela!==null||e.setelan),Pn(this.setelan,e.setelan),e.setelan&&this.isiSetelan(e.keras),e.jendela&&this.isiJendela(e.jendela);let s=n?"":e.layar==="selesai"?a?"menang":"kalah":e.layar;this.gelap.className!==s&&(this.gelap.className=s),Pn(this.genting,n&&t.hero.genting!==0),Pn(this.tentang,e.layar==="tentang"),Pn(this.toko,e.layar==="toko"),Pn(this.tamat,e.layar==="tamat");let r=e.layar==="tamat"&&e.tamatLengkap;"lengkap"in this.tamat.dataset!==r&&(r?this.tamat.dataset.lengkap="ya":delete this.tamat.dataset.lengkap),Pn(this.tirai,e.layar==="mulai"||e.layar==="selesai"&&!n),Pn(this.mulai,e.layar==="mulai"),Pn(this.akhir,e.layar==="selesai"),e.layar==="mulai"&&(this.pengeras.classList.toggle("sunyi",!e.keras.musik&&!e.keras.efek),nl(this.tombolMain.querySelector(".label"),e.memuat===null?"Play":`Loading ${e.memuat}%`),this.tombolMain.classList.toggle("memuat",e.memuat!==null),nl(this.offline,e.memuat===null?i1[e.offline]:""),this.offline.classList.toggle("siap",e.offline==="siap")),e.layar==="tentang"&&nl(this.catatan,e.catatan),e.layar==="selesai"&&!n&&this.isiAkhir(t,a),e.layar==="toko"&&e.toko&&this.isiToko(e.toko,e.kampanye),e.layar==="siap"&&e.siap&&this.isiSiap(e.siap)}susunSetelan(){let e=this.setelan,t=this.aset.tataLetak.suara,n=cn(ae(e,"kertas-jendela"),t.kotak);n.setAttribute("role","dialog"),n.setAttribute("aria-label","Sound"),ae(n,"teks jendela-judul").textContent="Sound";let a=16,s=o=>{let l=t[o];cn(ae(n,"nama-suara"),{...l.nama,x:l.nama.x-t.kotak.x-a,y:l.nama.y-t.kotak.y-a}).textContent=Qo[o];let u=this.tombol(e,`${o}-kurang`,"pendek",l.kurang,"\u2212");u.setAttribute("aria-label",`${Qo[o]} down`);let c=cn(ae(e,"ruas-suara"),l.isi);c.dataset.ruas=o,c.setAttribute("role","img");for(let d=0;d<Yc;d++)ae(c,"","i");let h=this.tombol(e,`${o}-tambah`,"pendek",l.tambah,"+");return h.setAttribute("aria-label",`${Qo[o]} up`),{kurang:u,isi:c,tambah:h}},r={musik:s("musik"),efek:s("efek")};return this.tombol(e,"tutup-suara","pendek",t.tutup,"Close"),r}isiSetelan(e){for(let t of up){let{kurang:n,isi:a,tambah:s}=this.barisSuara[t],r=e[t];a.dataset.nilai!==String(r)&&(a.dataset.nilai=String(r),a.setAttribute("aria-label",`${Qo[t]} ${r} of ${Yc}`),[...a.children].forEach((o,l)=>o.classList.toggle("isi",l<r)),n.classList.toggle("mati",r<=0),s.classList.toggle("mati",r>=Yc))}}isiJendela(e){let t=JSON.stringify(e);if(t===this.tandaJendela)return;this.tandaJendela=t;let n=this.jendela;n.replaceChildren(),n.dataset.jenis=e.jenis,n.dataset.benda=e.benda;let a=cn(ae(n,"kertas-jendela"),e.kotak);a.setAttribute("role","dialog"),a.setAttribute("aria-label",e.judul),ae(a,"teks jendela-judul").textContent=e.judul,this.gambar(a,e.gambar??Kt(e.benda),{x:e.kotak.w/2-76,y:112,w:120,h:120});let s=ae(a,"jendela-isi");for(let l of e.isi)ae(s,"teks").textContent=l;e.tidak!==null&&this.tombol(n,"tidak","pendek",e.tombolTidak,e.tidak);let r=this.tombol(n,"ya","pendek",e.tombolYa,e.ya);if(r.classList.toggle("mati",!e.bisa),e.harga===null)return;r.setAttribute("aria-label",`${e.ya}, ${e.harga} gold`);let o=ae(r.querySelector(".isi-papan"),"jendela-harga");this.gambar(o,Kt("emas")),ae(o,"teks").textContent=String(e.harga),r.classList.add("berharga")}isiAkhir(e,t){let n=zo(e),a=Wf(e),s=JSON.stringify([e.nomor,e.hasil,e.koin,n,a,e.bonus?.nomor]);if(s===this.tandaAkhir)return;this.tandaAkhir=s,this.akhir.classList.toggle("kalah",!t),this.judul.replaceChildren();for(let o of e.bonus?["Bonus Wave",e.bonus.gerbangHabis?"Is Over":"Cleared"]:t?[`Wave ${e.nomor}`,"Cleared"]:e.hasil==="kalah_hero"?["You Have","Fallen"]:["The Gate","Has Fallen"])ae(this.judul,"teks").textContent=o;nl(this.koin.querySelector(".teks"),`+${e.koin+n} coins`),nl(this.rincian,`Reward ${e.koin}   Collected ${n}`),this.jarahan.replaceChildren(),this.baru.replaceChildren();let r=e.data.unit.barang.filter(o=>a[o]);this.jarahan.classList.toggle("padat",r.length>8);for(let o of r)this.benda(this.jarahan,o,a[o]);for(let o of t&&!e.bonus?Dx(e.data.unit,e.nomor+1):[]){let l=ae(this.baru,"baru-satu"),u=ae(l,"baru-kartu");this.gambar(u,"tempur.kartu");let c=ae(u,"baru-gambar");this.gambar(c,dp[o.kunci]);let h=ae(l,"baru-teks");ae(h,"teks kecil").textContent=o.ket,ae(h,"teks besar").textContent=o.nama}}benda(e,t,n){let a=ae(e,"benda");return a.dataset.benda=t,a.setAttribute("role","img"),a.setAttribute("aria-label",`${Mn(t)}, ${n}`),this.gambar(a,Kt(t)),ae(a,"teks jumlah").textContent=`\xD7${n}`,a}isiToko(e,t){let n=t.barang.emas??0,a=JSON.stringify([e,t.koin,n,t.gelombang]);if(a===this.tandaToko)return;this.tandaToko=a;let s=this.toko;s.replaceChildren();let r=ae(s,"atas");this.gambar(r,"tempur.papan-atas"),ae(r,"teks nama-toko").textContent=e.tamat?"All Waves Cleared":"Shop",this.gambar(r,"tempur.koin",{x:1376,y:6,w:72,h:72}),ae(r,"teks uang").textContent=String(t.koin),this.gambar(r,Kt("emas"),{x:1140,y:9,w:68,h:68}),ae(r,"teks uang emas").textContent=String(n);for(let o of e.tabs){let l=cn(ae(s,`tab${o.jenis===e.tab?" aktif":""}`,"button"),o.kotak);l.type="button",l.tabIndex=-1,l.dataset.tab=o.jenis,l.setAttribute("aria-pressed",String(o.jenis===e.tab)),l.setAttribute("aria-label",o.isi?`${o.nama}, ${o.isi}`:o.nama),ae(l,"tab-nama").textContent=o.nama,ae(l,"tab-isi").textContent=o.isi}for(let o of e.kartu)this.kartu(s,o);if(!e.tamat){let o=cn(ae(s,"teks berikut"),this.aset.tataLetak.toko.berikut);o.textContent=`Wave ${t.gelombang} is coming`}this.tombol(s,"lanjut","pendek",e.lanjut,e.tamat?"Play Again":"Next").classList.toggle("kecil",e.tamat)}isiKartu(e,t){let n=t==="tebasan_angin"||t==="panggil_petir";!n&&!this.gambar(e,"tempur.kartu")&&e.classList.add("polos");let a=ae(e,n?"muka jurus":"muka");this.gambar(a,dp[t]??Kt(t)),n&&this.gambar(a,"tempur.cincin-jurus")}isiSiap(e){let t=JSON.stringify(e);if(t===this.tandaSiap)return;this.tandaSiap=t;let n=this.siap;n.replaceChildren();let a=ae(n,"atas");this.gambar(a,"tempur.papan-atas"),ae(a,"teks nama-toko").textContent=`Prepare for Wave ${e.nomor}`;let s=(o,l,u)=>{let c=cn(ae(n,o,"button"),l);return c.type="button",c.tabIndex=-1,c.setAttribute("aria-label",u),c};for(let o of e.tabs){let l=s(`tab${o.jenis===e.tab?" aktif":""}`,o.kotak,`${o.nama}, ${o.isi}`);l.dataset.tab=o.jenis,l.setAttribute("aria-pressed",String(o.jenis===e.tab)),ae(l,"tab-nama").textContent=o.nama,ae(l,"tab-isi").textContent=o.isi}ae(n,"teks petunjuk").textContent=e.petunjuk;for(let o of e.slot){let l=s(`slot${o.terkunci?" terkunci":o.kunci?"":" kosong"}`,o.kotak,o.kunci?`Remove ${o.nama}`:`${o.nama} slot`);l.dataset.slot=o.kunci??"",o.kunci&&this.isiKartu(l,o.kunci),o.terkunci&&this.gambar(l,"tempur.tutup",{x:5,y:8,w:o.kotak.w-10,h:o.kotak.h-16}),ae(l,"slot-nama").textContent=o.nama}e.penjelasan&&(ae(n,"teks penjelasan").textContent=e.penjelasan);for(let o of e.daftar){let l=s(`pilih${o.dipilih?" dipilih":""}${o.bisa?"":" habis"}`,o.kotak,`${o.nama}, ${o.rincian}, ${o.dipilih?"chosen":o.bisa?"not chosen":"none left"}`);l.dataset.kunci=o.kunci,l.setAttribute("aria-pressed",String(o.dipilih)),this.isiKartu(l,o.kunci),ae(l,"slot-nama").textContent=o.nama,ae(l,"pilih-rincian").textContent=o.rincian}let r=ae(n,`musuh${e.musuh.length>4?" banyak":""}`);ae(r,"teks musuh-judul").textContent="Enemies";for(let o of e.musuh){let l=ae(r,"teks musuh-satu");l.dataset.musuh=o.jenis,l.textContent=`${o.nama} \xD7${o.jumlah}`}this.tombol(n,"kembali","pendek",e.kembali,"Back"),this.tombol(n,"lanjut","pendek",e.lanjut,"Fight")}kartu(e,t){let n=t.keadaan==="terkunci"?t.tertutup?"kunci":"nanti":t.keadaan,a=cn(ae(e,`kartu ${n}`,"button"),t.kotak);a.type="button",a.tabIndex=-1,a.dataset.kunci=t.kunci,this.gambar(a,"lain.kartu-toko")||a.classList.add("polos");let s=ae(a,"barang");if(this.gambar(s,dp[t.kunci]??Kt(t.buka?.ikon??t.kunci)),ae(a,"nama").textContent=t.nama,n==="kunci")this.gambar(a,"tempur.tutup",{x:52,y:14,w:186,h:140});else{if(t.keterangan.length){let u=ae(a,"angka keterangan");for(let c of t.keterangan)ae(u,"angka-baris").textContent=c}let o=ae(a,"level");for(let u=1;u<=t.maks;u++)ae(o,u<=t.level?"isi":"kosong","i");let l=ae(a,"angka");for(let[u,c,h]of t.angka){let d=ae(l,"angka-baris");d.append(`${u} ${c}`),h&&(ae(d,"","em").textContent=` \u2192 ${h}`)}}let r=ae(a,"harga");t.buka&&t.harga===null?r.textContent=t.status:t.keadaan==="bisa"||t.keadaan==="kurang"?(this.gambar(r,Kt(t.mata)),ae(r,"angka-harga","span").textContent=String(t.harga)):r.textContent=t.status,t.buka?a.setAttribute("aria-label",[t.nama,...t.keterangan,t.harga===null?t.status.toLowerCase():`open for ${t.status}`].join(", ")):t.maks?a.setAttribute("aria-label",`${t.nama}, level ${t.level}, ${t.keadaan==="bisa"?`upgrade for ${t.status}`:t.keadaan==="kurang"?`needs ${t.status}`:t.status.toLowerCase()}`):a.setAttribute("aria-label",[t.nama,...t.keterangan,t.keadaan==="bisa"?`buy for ${t.status}`:t.keadaan==="kurang"?`needs ${t.status}`:t.status.toLowerCase()].join(", "))}};var Ux=.1,s1=.05,Bx=.6,pp=.6,mp=.4,r1=.35,o1=14,l1=2,u1=3,fp=.3,c1=.15,Ox=.8,h1=.4,th=class{constructor(){this.klip="diam";this.t=0;this.lalu=null;this.campur=1;this.lama=Ux}ganti(e,t,n=!1){(e!==this.klip||n)&&((!n||!this.lalu||this.campur>=.5)&&(this.lalu={klip:this.klip,t:this.t}),this.campur=0,this.lama=n?s1:Ux),this.klip=e,this.t=t}maju(e){this.campur=Math.min(1,this.campur+e/this.lama),this.campur===1&&(this.lalu=null)}},gp=i=>i*(Math.PI/2-r1),zx=Math.sin(gp(1)),Fx=["serang1","serang2","serang3"],nh=class{constructor(){this.aktor=new Map;this.model={};this.giliran=0;this.xHero=0;this.paksa=null;this.tanpaPotong=!1;this.catatan=null}pasang(e,t){this.model[e]=t}punya(e){return this.model[e]!==void 0}mulai(e){this.aktor.clear(),this.giliran=0,this.xHero=e.hero.x,this.punya("hero")&&this.ambil("hero","hero",0,e.hero.x,1)}ambil(e,t,n,a,s){let r=this.aktor.get(e);return r||(r={jenis:t,id:n,x:a,hadap:s,sudut:gp(s),atas:new th,bawah:new th,serangan:null,reaksi:-1,sejakReaksi:Bx,mati:-1,hilang:0,gerak:"",fase:n*.37,beku:0,sisa:0,keadaan:"",pukulan:0,naik:0},this.aktor.set(e,r)),r}klipSerang(e){return e.jenis!=="hero"?e.pukulan%2&&this.model[e.jenis].klip.serang2?"serang2":"serang":Fx[this.paksa??this.giliran%Fx.length]}tick(e){let t=e.data.unit.tick_per_detik,n=1/t,a=new Set,s=new Set,r=new Set,o=!1,l=!1,u=!1;for(let h of e.kejadian)h.j==="kena"?a.add(h.id):h.j==="hero_kena"?o=!0:h.j==="tebas"?l=!0:h.j==="panah_lepas"?u=!0:h.j==="sekutu_kena"?s.add(h.id):h.j==="sekutu_serang"?r.add(h.id):(h.j==="tempa"||h.j==="pulih")&&r.add(h.oleh);let c=new Set;if(this.punya("hero")){let h=e.hero,d=e.data.unit.hero;c.add("hero");let f=this.ambil("hero","hero",0,h.x,h.hadap),p=Math.abs(h.x-this.xHero)*t,x=null;h.keadaan==="serang"?x=h.sisa:h.tarik>0?x=h.tarik:h.jedaSerang>0&&e.musuh.some(m=>ht(m)&&Math.abs(m.x-h.x)<=d.jangkauan)&&(x=h.jedaSerang+Math.round(d.ancang*t));let g=p<1e-6?null:Math.sign(h.x-this.xHero)!==h.hadap?"mundur":"lari";this.terapkan(f,{x:h.x,hadap:h.hadap,beku:h.beku,mati:h.keadaan==="mati",menuju:x,mengenai:l||u,klip:u||h.tarik>0?"panah":void 0,gerak:g,laju:p,reaksi:o?"penuh":null},n),this.xHero=h.x}for(let h of e.musuh){if(!this.punya(h.jenis))continue;let d=`musuh${h.id}`;c.add(d);let f=this.ambil(d,h.jenis,h.id,h.x,-1),p=f.keadaan==="serang"&&h.keadaan==="serang"&&f.sisa===1&&h.sisa===h.selang,x=h.keadaan==="terpental"&&a.has(h.id),g=h.keadaan==="jalan"&&h.x!==f.x?h.kecepatan:0;this.terapkan(f,{x:h.x,hadap:-1,beku:h.beku,mati:h.keadaan==="mati",menuju:h.keadaan==="serang"?h.sisa:null,mengenai:p,klip:h.gerakan?e.data.unit.musuh[h.jenis].gerakan[h.gerakan].klip:void 0,gerak:g?"jalan":null,laju:g,reaksi:x?"penuh":a.has(h.id)?"ringan":null},n),f.sisa=h.sisa,f.keadaan=h.keadaan,ht(h)&&this.lewati(e,f,n)}for(let h of e.sekutu){if(!this.punya(h.jenis))continue;let d=`sekutu${h.id}`;c.add(d);let f=this.ambil(d,h.jenis,h.id,h.x,1);f.jenis=h.jenis;let p=h.keadaan==="jalan"?Tc(e,h.jenis):0;this.terapkan(f,{x:h.x,hadap:1,beku:h.beku,mati:h.keadaan==="mati",menuju:h.keadaan==="serang"?h.sisa:null,mengenai:r.has(h.id),gerak:p?"jalan":null,laju:p,reaksi:s.has(h.id)?"ringan":null},n)}for(let h of e.penjaga){if(!this.punya("pemanah"))break;let d=`penjaga${h.id}`;c.add(d),this.terapkan(this.ambil(d,"pemanah",h.id,h.x,1),{x:h.x,hadap:1,beku:0,mati:!1,menuju:h.sisa>0?h.sisa:null,mengenai:e.kejadian.some(f=>f.j==="penjaga_lepas"&&f.id===h.id),gerak:null,laju:0,reaksi:null},n)}for(let[h,d]of this.aktor)c.has(h)||this.jasad(h,d,n)}lewati(e,t,n){let a=this.model[t.jenis].melayang;if(!a)return;let s=a[t.serangan?1:0],r=0;for(let o of e.sekutu){let l=Math.abs(o.x-t.x),u=this.model[o.jenis]?.puncak;if(!ht(o)||u===void 0||l>=fp)continue;let c=Math.min(1,(fp-l)/(fp-c1));r=Math.max(r,(u-s)*c*c*(3-2*c))}t.naik+=Math.max(-Ox*n,Math.min(Ox*n,r-t.naik))}sela(e){for(let[t,n]of this.aktor){if(n.mati>=0){t==="hero"?this.majuMati(n,e):this.jasad(t,n,e);continue}this.terapkan(n,{x:n.x,hadap:n.hadap,beku:0,mati:!1,menuju:null,mengenai:!1,gerak:null,laju:0,reaksi:null},e)}}majuMati(e,t){let n=this.model[e.jenis].klip.mati;e.mati=Math.min(n.detik,e.mati+t),e.naik=Math.max(0,e.naik-h1*t);for(let a of[e.atas,e.bawah])a.ganti("mati",e.mati),a.maju(t)}jasad(e,t,n){if(t.mati<0){this.aktor.delete(e);return}let a=t.mati>=this.model[t.jenis].klip.mati.detik;this.majuMati(t,n),a&&(t.hilang+=n/(pp+mp))>=1&&this.aktor.delete(e)}terapkan(e,t,n){let a=this.model[e.jenis],s=a.klip;e.x=t.x,e.hadap=t.hadap;let r=gp(t.hadap)-e.sudut;if(e.sudut+=Math.sign(r)*Math.min(Math.abs(r),o1*n),t.mati){e.mati<0&&(e.mati=0,e.serangan=null),this.majuMati(e,n);return}e.mati>=0&&(e.mati=-1,e.hilang=0);let o=e.beku>0;if(e.beku=t.beku,o&&!t.mengenai&&!t.reaksi)return;e.sejakReaksi+=n;let l=w=>s[w].kena*s[w].detik,u=e.serangan,c=t.menuju!==null&&t.menuju*n<=l(t.klip??this.klipSerang(e))+1e-9,h=e.jenis==="hero"&&!!u&&!u.sudahKena&&u.klip!=="panah"&&!t.mengenai,d=h&&t.klip==="panah"&&u.t<l(u.klip),f=h&&!!u.batal&&c&&!d&&u.t>=l(u.klip);f&&(u=e.serangan=null),u&&!d&&!u.sudahKena&&(t.mengenai||t.menuju!==null)&&u.klip==="panah"!=(t.klip==="panah")&&(u=e.serangan=null);let p=f||!this.tanpaPotong&&!t.mengenai&&!!u?.sudahKena&&c;if(p&&(u=e.serangan=null),t.mengenai?((!u||u.sudahKena)&&(u=e.serangan={klip:t.klip??this.klipSerang(e),t:0,sudahKena:!1,maju:0,tampil:0}),this.catatan?.push({jenis:e.jenis,klip:u.klip,loncat:l(u.klip)-u.t,maju:u.maju,tampil:u.tampil,susulan:!!u.susulan}),u.t=l(u.klip),u.sudahKena=!0,e.pukulan++,e.jenis==="hero"&&!t.klip&&this.giliran++):u?.sudahKena&&(u.t+=n,u.t>=s[u.klip].detik&&(u=e.serangan=null)),u&&h&&(d||!c))u.batal=!0,u.t+=d?n*l1:n,u.t>=s[u.klip].detik&&(u=e.serangan=null);else if(!t.mengenai&&!u?.sudahKena){let w=u?.klip??t.klip??this.klipSerang(e);(e.jenis!=="hero"||t.menuju!==null)&&t.menuju!==null&&t.menuju*n<=l(w)+1e-9?(u=e.serangan??(e.serangan={klip:w,t:0,sudahKena:!1,maju:0,tampil:0,susulan:f}),u.batal=!1,u.maju=(l(u.klip)-u.t)/(t.menuju+1),u.t+=u.maju,u.tampil++):u=e.serangan=null}u?e.reaksi=-1:t.reaksi&&s.kena&&e.sejakReaksi>=Bx?(e.reaksi=0,e.sejakReaksi=0):e.reaksi>=0&&(e.reaksi+=n)>=s.kena.detik&&(e.reaksi=-1);let x=t.gerak&&s[t.gerak]?t.gerak:null,g=x??"diam";e.gerak!==g&&(e.gerak=g,x&&(e.fase=0)),e.fase=(e.fase+n*(x?Math.min(u1,t.laju/(a.langkah[x]||t.laju)):1))%s[g].detik;let m=u?{klip:u.klip,t:u.t}:e.reaksi>=0?{klip:"kena",t:e.reaksi}:null,T=m??{klip:g,t:e.fase},k=m&&!x?m:{klip:g,t:e.fase};e.atas.ganti(T.klip,T.t,p),e.bawah.ganti(k.klip,k.t,p&&!x),e.atas.maju(n),e.bawah.maju(n)}},Gx=i=>Math.max(0,(i.hilang*(pp+mp)-pp)/mp);var d1=["pachinko","pack","harian"],tn=i=>d1.includes(i);var Hx={ArrowLeft:"kiri",KeyA:"kiri",ArrowRight:"kanan",KeyD:"kanan",KeyQ:"tebasan_angin",KeyK:"tebasan_angin",KeyE:"panggil_petir",KeyL:"panggil_petir",Digit1:"murid",Digit2:"pesumo",Digit3:"biksu",Digit4:"pemanah",Digit5:"naik_poin",KeyF:"naik_poin"},f1=i=>({ArrowLeft:"kiri",KeyA:"kiri",ArrowRight:"kanan",KeyD:"kanan",KeyQ:"panggilan_suci",KeyK:"panggilan_suci",KeyE:"pusaran_angin",KeyL:"pusaran_angin",...Object.fromEntries(i.map((e,t)=>[`Digit${t+1}`,e])),[`Digit${i.length+1}`]:"naik_poin",KeyF:"naik_poin"}),p1={tebasan_angin:{j:"kemampuan",nama:"tebasan_angin"},panggil_petir:{j:"kemampuan",nama:"panggil_petir"},murid:{j:"panggil",nama:"murid"},pemanah:{j:"panggil",nama:"pemanah"},pesumo:{j:"panggil",nama:"pesumo"},biksu:{j:"panggil",nama:"biksu"},naik_poin:{j:"naik_poin"},panggilan_suci:{j:"kemampuan",nama:"panggilan_suci"},pusaran_angin:{j:"kemampuan",nama:"pusaran_angin"},pandai_besi:{j:"panggil",nama:"pandai_besi"},zirah_berat:{j:"panggil",nama:"zirah_berat"},penyembuh:{j:"panggil",nama:"penyembuh"},penunggang:{j:"panggil",nama:"penunggang"},panglima:{j:"panggil",nama:"panglima"}},ih=class{constructor(){this.penekan=new Map;this.sekali=[];this.arahLalu=0;this.peta=Hx}tekan(e,t){if(this.penekan.get(e)===t)return;this.penekan.set(e,t);let n=p1[t];n&&this.sekali.push(n)}kirim(e){this.sekali.push(e)}lepas(e){this.penekan.delete(e)}lepasSemua(){this.penekan.clear(),this.sekali=[]}ditekan(e){return[...this.penekan.values()].includes(e)}ambil(){let e=[],t=(this.ditekan("kanan")?1:0)-(this.ditekan("kiri")?1:0);return t!==this.arahLalu&&e.push({j:"gerak",arah:t}),e.push(...this.sekali),this.arahLalu=t,this.sekali=[],e}mulaiUlang(){this.arahLalu=0,this.sekali=[]}aturTuts(e){this.peta=e?f1(e):Hx}tuts(e,t){let n=this.peta[e];return n?(t?this.tekan(`tuts:${e}`,n):this.lepas(`tuts:${e}`),!0):!1}jari(e,t,n,a){let s=a.find(r=>je(r,t,n));s?this.tekan(`jari:${e}`,s.aksi):this.lepas(`jari:${e}`)}};function Vx(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),a=new Set(Object.keys(i[0].morphAttributes)),s={},r={},o=i[0].morphTargetsRelative,l=new Ot;l.morphTargetsRelative=o;let u=0;for(let c=0;c<i.length;++c){let h=i[c],d=0,f=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in h.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;s[p]===void 0&&(s[p]=[]),s[p].push(h.attributes[p]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(o!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in h.morphAttributes){if(!a.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(h.morphAttributes[p]),f++}if(f!==a.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=h.index.count;else if(h.attributes.position!==void 0)p=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;l.addGroup(u,p,c),u+=p}}if(t){let c=0,h=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let p=0;p<f.count;++p)h.push(f.getX(p)+c);c+=i[d].attributes.position.count}l.setIndex(h)}for(let c in s){let h=jx(s[c]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;l.setAttribute(c,h)}for(let c in r){let h=r[c][0].length;if(h!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[c]=[];for(let d=0;d<h;++d){let f=[];for(let x=0;x<r[c].length;++x)f.push(r[c][x][d]);let p=jx(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;l.morphAttributes[c].push(p)}}}return l}function jx(i){let e,t,n,a=-1,s=0;for(let u=0;u<i.length;++u){let c=i[u];if(e===void 0&&(e=c.array.constructor),e!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=c.itemSize),t!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=c.normalized),n!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let h=c.isInterleavedBufferAttribute?ln:c.gpuType;if(a===-1&&(a=h),a!==h)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=c.count*t}let r=new e(s),o=new wt(r,t,n),l=0;for(let u=0;u<i.length;++u){let c=i[u];if(c.isInterleavedBufferAttribute){let h=l/t;for(let d=0,f=c.count;d<f;d++)for(let p=0;p<t;p++){let x=c.getComponent(d,p);o.setComponent(d+h,p,x)}}else r.set(c.array,l);l+=c.count*t}return a!==void 0&&(o.gpuType=a),o}var m1=new Float64Array(1),SL=new Int32Array(m1.buffer);function bp(i,e){if(e===Zd)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===er||e===ko){let t=i.getIndex();if(t===null){let s=[],r=i.getAttribute("position");if(r!==void 0){for(let o=0;o<r.count;o++)s.push(o);i.setIndex(s),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,a=[];if(e===er)for(let s=1;s<=n;s++)a.push(t.getX(0)),a.push(t.getX(s)),a.push(t.getX(s+1));else for(let s=0;s<n;s++)s%2===0?(a.push(t.getX(s)),a.push(t.getX(s+1)),a.push(t.getX(s+2))):(a.push(t.getX(s+2)),a.push(t.getX(s+1)),a.push(t.getX(s)));return a.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(a),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function fr(i){let e=new Map,t=new Map,n=i.clone();return Wx(i,n,function(a,s){e.set(s,a),t.set(a,s)}),n.traverse(function(a){if(!a.isSkinnedMesh)return;let s=a,r=e.get(a),o=r.skeleton.bones;s.skeleton=r.skeleton.clone(),s.bindMatrix.copy(r.bindMatrix),s.skeleton.bones=o.map(function(l){return t.get(l)}),s.bind(s.skeleton,s.bindMatrix)}),n}function Wx(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)Wx(i.children[n],e.children[n],t)}var ah=class extends Ai{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Tp(t)}),this.register(function(t){return new wp(t)}),this.register(function(t){return new Ap(t)}),this.register(function(t){return new Dp(t)}),this.register(function(t){return new Up(t)}),this.register(function(t){return new Bp(t)}),this.register(function(t){return new Ep(t)}),this.register(function(t){return new Rp(t)}),this.register(function(t){return new Cp(t)}),this.register(function(t){return new Pp(t)}),this.register(function(t){return new Sp(t)}),this.register(function(t){return new Ip(t)}),this.register(function(t){return new kp(t)}),this.register(function(t){return new Np(t)}),this.register(function(t){return new Lp(t)}),this.register(function(t){return new yp(t)}),this.register(function(t){return new sh(t,Ye.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new sh(t,Ye.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Op(t)})}load(e,t,n,a){let s=this,r;if(this.resourcePath!=="")r=this.resourcePath;else if(this.path!==""){let u=ia.extractUrlBase(e);r=ia.resolveURL(u,this.path)}else r=ia.extractUrlBase(e);this.manager.itemStart(e);let o=function(u){a?a(u):console.error(u),s.manager.itemError(e),s.manager.itemEnd(e)},l=new Xs(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(u){try{s.parse(u,r,function(c){t(c),s.manager.itemEnd(e)},o)}catch(c){o(c)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,a){let s,r={},o={},l=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Yx){try{r[Ye.KHR_BINARY_GLTF]=new Fp(e)}catch(h){a&&a(h);return}s=JSON.parse(r[Ye.KHR_BINARY_GLTF].content)}else s=JSON.parse(l.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){a&&a(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let u=new Kp(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});u.fileLoader.setRequestHeader(this.requestHeader);for(let c=0;c<this.pluginCallbacks.length;c++){let h=this.pluginCallbacks[c](u);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[h.name]=h,r[h.name]=!0}if(s.extensionsUsed)for(let c=0;c<s.extensionsUsed.length;++c){let h=s.extensionsUsed[c],d=s.extensionsRequired||[];switch(h){case Ye.KHR_MATERIALS_UNLIT:r[h]=new Mp;break;case Ye.KHR_DRACO_MESH_COMPRESSION:r[h]=new zp(s,this.dracoLoader);break;case Ye.KHR_TEXTURE_TRANSFORM:r[h]=new Gp;break;case Ye.KHR_MESH_QUANTIZATION:r[h]=new Hp;break;default:d.indexOf(h)>=0&&o[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}u.setExtensions(r),u.setPlugins(o),u.parse(n,a)}parseAsync(e,t){let n=this;return new Promise(function(a,s){n.parse(e,t,a,s)})}};function g1(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function At(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var Ye={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},yp=class{constructor(e){this.parser=e,this.name=Ye.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,a=t.length;n<a;n++){let s=t[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,a=t.cache.get(n);if(a)return a;let s=t.json,l=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e],u,c=new Ce(16777215);l.color!==void 0&&c.setRGB(l.color[0],l.color[1],l.color[2],mn);let h=l.range!==void 0?l.range:0;switch(l.type){case"directional":u=new Za(c),u.target.position.set(0,0,-1),u.add(u.target);break;case"point":u=new mo(c),u.distance=h;break;case"spot":u=new po(c),u.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,u.angle=l.spot.outerConeAngle,u.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,u.target.position.set(0,0,-1),u.add(u.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return u.position.set(0,0,0),Ni(u,l),l.intensity!==void 0&&(u.intensity=l.intensity),u.name=t.createUniqueName(l.name||"light_"+e),a=Promise.resolve(u),t.cache.add(n,a),a}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,s=n.json.nodes[e],o=(s.extensions&&s.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}},Mp=class{constructor(){this.name=Ye.KHR_MATERIALS_UNLIT}getMaterialType(){return Ht}extendParams(e,t,n){let a=[];e.color=new Ce(1,1,1),e.opacity=1;let s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let r=s.baseColorFactor;e.color.setRGB(r[0],r[1],r[2],mn),e.opacity=r[3]}s.baseColorTexture!==void 0&&a.push(n.assignTexture(e,"map",s.baseColorTexture,Pt))}return Promise.all(a)}},Sp=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=At(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},Tp=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return At(this.parser,e,this.name)!==null?_n:null}extendMaterialParams(e,t){let n=At(this.parser,e,this.name);if(n===null)return Promise.resolve();let a=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&a.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&a.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(a.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let s=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ge(s,s)}return Promise.all(a)}},wp=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return At(this.parser,e,this.name)!==null?_n:null}extendMaterialParams(e,t){let n=At(this.parser,e,this.name);if(n===null)return Promise.resolve();let a=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&a.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(a)}},Ap=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_DISPERSION}getMaterialType(e){return At(this.parser,e,this.name)!==null?_n:null}extendMaterialParams(e,t){let n=At(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},kp=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return At(this.parser,e,this.name)!==null?_n:null}extendMaterialParams(e,t){let n=At(this.parser,e,this.name);if(n===null)return Promise.resolve();let a=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&a.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&a.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(a)}},Ep=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_SHEEN}getMaterialType(e){return At(this.parser,e,this.name)!==null?_n:null}extendMaterialParams(e,t){let n=At(this.parser,e,this.name);if(n===null)return Promise.resolve();let a=[];if(t.sheenColor=new Ce(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let s=n.sheenColorFactor;t.sheenColor.setRGB(s[0],s[1],s[2],mn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&a.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Pt)),n.sheenRoughnessTexture!==void 0&&a.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(a)}},Rp=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return At(this.parser,e,this.name)!==null?_n:null}extendMaterialParams(e,t){let n=At(this.parser,e,this.name);if(n===null)return Promise.resolve();let a=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&a.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(a)}},Cp=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_VOLUME}getMaterialType(e){return At(this.parser,e,this.name)!==null?_n:null}extendMaterialParams(e,t){let n=At(this.parser,e,this.name);if(n===null)return Promise.resolve();let a=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&a.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let s=n.attenuationColor||[1,1,1];return t.attenuationColor=new Ce().setRGB(s[0],s[1],s[2],mn),Promise.all(a)}},Pp=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_IOR}getMaterialType(e){return At(this.parser,e,this.name)!==null?_n:null}extendMaterialParams(e,t){let n=At(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Ip=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_SPECULAR}getMaterialType(e){return At(this.parser,e,this.name)!==null?_n:null}extendMaterialParams(e,t){let n=At(this.parser,e,this.name);if(n===null)return Promise.resolve();let a=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&a.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let s=n.specularColorFactor||[1,1,1];return t.specularColor=new Ce().setRGB(s[0],s[1],s[2],mn),n.specularColorTexture!==void 0&&a.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Pt)),Promise.all(a)}},Lp=class{constructor(e){this.parser=e,this.name=Ye.EXT_MATERIALS_BUMP}getMaterialType(e){return At(this.parser,e,this.name)!==null?_n:null}extendMaterialParams(e,t){let n=At(this.parser,e,this.name);if(n===null)return Promise.resolve();let a=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&a.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(a)}},Np=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return At(this.parser,e,this.name)!==null?_n:null}extendMaterialParams(e,t){let n=At(this.parser,e,this.name);if(n===null)return Promise.resolve();let a=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&a.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(a)}},Dp=class{constructor(e){this.parser=e,this.name=Ye.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,a=n.textures[e];if(!a.extensions||!a.extensions[this.name])return null;let s=a.extensions[this.name],r=t.options.ktx2Loader;if(!r){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,r)}},Up=class{constructor(e){this.parser=e,this.name=Ye.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,a=n.json,s=a.textures[e];if(!s.extensions||!s.extensions[t])return null;let r=s.extensions[t],o=a.images[r.source],l=n.textureLoader;if(o.uri){let u=n.options.manager.getHandler(o.uri);u!==null&&(l=u)}return n.loadTextureImage(e,r.source,l)}},Bp=class{constructor(e){this.parser=e,this.name=Ye.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,a=n.json,s=a.textures[e];if(!s.extensions||!s.extensions[t])return null;let r=s.extensions[t],o=a.images[r.source],l=n.textureLoader;if(o.uri){let u=n.options.manager.getHandler(o.uri);u!==null&&(l=u)}return n.loadTextureImage(e,r.source,l)}},sh=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let a=n.extensions[this.name],s=this.parser.getDependency("buffer",a.buffer),r=this.parser.options.meshoptDecoder;if(!r||!r.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(o){let l=a.byteOffset||0,u=a.byteLength||0,c=a.count,h=a.byteStride,d=new Uint8Array(o,l,u);return r.decodeGltfBufferAsync?r.decodeGltfBufferAsync(c,h,d,a.mode,a.filter).then(function(f){return f.buffer}):r.ready.then(function(){let f=new ArrayBuffer(c*h);return r.decodeGltfBuffer(new Uint8Array(f),c,h,d,a.mode,a.filter),f})})}else return null}},Op=class{constructor(e){this.name=Ye.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let a=t.meshes[n.mesh];for(let u of a.primitives)if(u.mode!==ni.TRIANGLES&&u.mode!==ni.TRIANGLE_STRIP&&u.mode!==ni.TRIANGLE_FAN&&u.mode!==void 0)return null;let r=n.extensions[this.name].attributes,o=[],l={};for(let u in r)o.push(this.parser.getDependency("accessor",r[u]).then(c=>(l[u]=c,l[u])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(u=>{let c=u.pop(),h=c.isGroup?c.children:[c],d=u[0].count,f=[];for(let p of h){let x=new Pe,g=new D,m=new yt,T=new D(1,1,1),k=new en(p.geometry,p.material,d);for(let v=0;v<d;v++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,v),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,v),l.SCALE&&T.fromBufferAttribute(l.SCALE,v),k.setMatrixAt(v,x.compose(g,m,T));let w=null;for(let v in l)if(v==="_COLOR_0"){let S=l[v];k.instanceColor=new xn(S.array,S.itemSize,S.normalized)}else if(v!=="TRANSLATION"&&v!=="ROTATION"&&v!=="SCALE"){if(w===null){let b=k.geometry;w=new Ot,w.name=b.name;for(let _ in b.attributes)w.setAttribute(_,b.attributes[_]);for(let _ in b.morphAttributes)w.morphAttributes[_]=b.morphAttributes[_];b.index!==null&&w.setIndex(b.index),w.morphTargetsRelative=b.morphTargetsRelative;for(let _ of b.groups)w.addGroup(_.start,_.count,_.materialIndex);b.boundingBox!==null&&(w.boundingBox=b.boundingBox.clone()),b.boundingSphere!==null&&(w.boundingSphere=b.boundingSphere.clone()),w.drawRange.start=b.drawRange.start,w.drawRange.count=b.drawRange.count,w.userData=Object.assign({},b.userData),k.geometry=w}let S=l[v];w.setAttribute(v,new xn(S.array,S.itemSize,S.normalized))}Rt.prototype.copy.call(k,p),this.parser.assignFinalMaterial(k),f.push(k)}return c.isGroup?(c.clear(),c.add(...f),c):f[0]}))}},Yx="glTF",il=12,Kx={JSON:1313821514,BIN:5130562},Fp=class{constructor(e){this.name=Ye.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,il),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Yx)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let a=this.header.length-il,s=new DataView(e,il),r=0;for(;r<a;){let o=s.getUint32(r,!0);r+=4;let l=s.getUint32(r,!0);if(r+=4,l===Kx.JSON){let u=new Uint8Array(e,il+r,o);this.content=n.decode(u)}else if(l===Kx.BIN){let u=il+r;this.body=e.slice(u,u+o)}r+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},zp=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Ye.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,a=this.dracoLoader,s=e.extensions[this.name].bufferView,r=e.extensions[this.name].attributes,o={},l={},u={};for(let c in r){let h=Vp[c]||c.toLowerCase();o[h]=r[c]}for(let c in e.attributes){let h=Vp[c]||c.toLowerCase();if(r[c]!==void 0){let d=n.accessors[e.attributes[c]],f=pr[d.componentType];u[h]=f.name,l[h]=d.normalized===!0}}return t.getDependency("bufferView",s).then(function(c){return new Promise(function(h,d){a.decodeDracoFile(c,function(f){for(let p in f.attributes){let x=f.attributes[p],g=l[p];g!==void 0&&(x.normalized=g)}h(f)},o,u,mn,d)})})}},Gp=class{constructor(){this.name=Ye.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),a=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*a,e.offset.x,-e.repeat.x*a,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Hp=class{constructor(){this.name=Ye.KHR_MESH_QUANTIZATION}},rh=class extends wi{constructor(e,t,n,a){super(e,t,n,a)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,a=this.valueSize,s=e*a*3+a;for(let r=0;r!==a;r++)t[r]=n[s+r];return t}interpolate_(e,t,n,a){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=o*2,u=o*3,c=a-t,h=(n-t)/c,d=h*h,f=d*h,p=e*u,x=p-u,g=-2*f+3*d,m=f-d,T=1-g,k=m-d+h;for(let w=0;w!==o;w++){let v=r[x+w+o],S=r[x+w+l]*c,b=r[p+w+o],_=r[p+w]*c;s[w]=T*v+k*S+g*b+m*_}return s}},b1=new yt,jp=class extends rh{interpolate_(e,t,n,a){let s=super.interpolate_(e,t,n,a);return b1.fromArray(s).normalize().toArray(s),s}},ni={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},pr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Xx={9728:pt,9729:It,9984:Zs,9985:Eu,9986:vo,9987:Ri},qx={33071:qn,33648:xa,10497:pn},xp={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Vp={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ea={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},x1={CUBICSPLINE:void 0,LINEAR:Wa,STEP:Va},_p={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function _1(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Ya({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ki})),i.DefaultMaterial}function cs(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Ni(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function v1(i,e,t){let n=!1,a=!1,s=!1;for(let u=0,c=e.length;u<c;u++){let h=e[u];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(a=!0),h.COLOR_0!==void 0&&(s=!0),n&&a&&s)break}if(!n&&!a&&!s)return Promise.resolve(i);let r=[],o=[],l=[];for(let u=0,c=e.length;u<c;u++){let h=e[u];if(n){let d=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;r.push(d)}if(a){let d=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;o.push(d)}if(s){let d=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;l.push(d)}}return Promise.all([Promise.all(r),Promise.all(o),Promise.all(l)]).then(function(u){let c=u[0],h=u[1],d=u[2];return n&&(i.morphAttributes.position=c),a&&(i.morphAttributes.normal=h),s&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function y1(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,a=t.length;n<a;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function M1(i){let e,t=i.extensions&&i.extensions[Ye.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+vp(t.attributes):e=i.indices+":"+vp(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,a=i.targets.length;n<a;n++)e+=":"+vp(i.targets[n]);return e}function vp(i){let e="",t=Object.keys(i).sort();for(let n=0,a=t.length;n<a;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Wp(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function S1(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var T1=new Pe,Kp=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new g1,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,a=-1,s=!1,r=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);a=n&&l?parseInt(l[1],10):-1,s=o.indexOf("Firefox")>-1,r=s?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&a<17||s&&r<98?(this.textureLoader=new co(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new go(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Xs(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,a=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(r){return r._markDefs&&r._markDefs()}),Promise.all(this._invokeAll(function(r){return r.beforeRoot&&r.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(r){let o={scene:r[0][a.scene||0],scenes:r[0],animations:r[1],cameras:r[2],asset:a.asset,parser:n,userData:{}};return cs(s,o,a),Ni(o,a),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let a=0,s=t.length;a<s;a++){let r=t[a].joints;for(let o=0,l=r.length;o<l;o++)e[r[o]].isBone=!0}for(let a=0,s=e.length;a<s;a++){let r=e[a];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(n[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let a=n.clone(),s=(r,o)=>{let l=this.associations.get(r);l!=null&&this.associations.set(o,l);for(let[u,c]of r.children.entries())s(c,o.children[u])};return s(n,a),a.name+="_instance_"+e.uses[t]++,a}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let a=e(t[n]);if(a)return a}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let a=0;a<t.length;a++){let s=e(t[a]);s&&n.push(s)}return n}getDependency(e,t){let n=e+":"+t,a=this.cache.get(n);if(!a){switch(e){case"scene":a=this.loadScene(t);break;case"node":a=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":a=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":a=this.loadAccessor(t);break;case"bufferView":a=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":a=this.loadBuffer(t);break;case"material":a=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":a=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":a=this.loadSkin(t);break;case"animation":a=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":a=this.loadCamera(t);break;default:if(a=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!a)throw new Error("Unknown type: "+e);break}this.cache.add(n,a)}return a}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,a=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(a.map(function(s,r){return n.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Ye.KHR_BINARY_GLTF].body);let a=this.options;return new Promise(function(s,r){n.load(ia.resolveURL(t.uri,a.path),s,void 0,function(){r(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let a=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+a)})}loadAccessor(e){let t=this,n=this.json,a=this.json.accessors[e];if(a.bufferView===void 0&&a.sparse===void 0){let r=xp[a.type],o=pr[a.componentType],l=a.normalized===!0,u=new o(a.count*r);return Promise.resolve(new wt(u,r,l))}let s=[];return a.bufferView!==void 0?s.push(this.getDependency("bufferView",a.bufferView)):s.push(null),a.sparse!==void 0&&(s.push(this.getDependency("bufferView",a.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",a.sparse.values.bufferView))),Promise.all(s).then(function(r){let o=r[0],l=xp[a.type],u=pr[a.componentType],c=u.BYTES_PER_ELEMENT,h=c*l,d=a.byteOffset||0,f=a.bufferView!==void 0?n.bufferViews[a.bufferView].byteStride:void 0,p=a.normalized===!0,x,g;if(f&&f!==h){let m=Math.floor(d/f),T="InterleavedBuffer:"+a.bufferView+":"+a.componentType+":"+m+":"+a.count,k=t.cache.get(T);k||(x=new u(o,m*f,a.count*f/c),k=new Gs(x,f/c),t.cache.add(T,k)),g=new Hs(k,l,d%f/c,p)}else o===null?x=new u(a.count*l):x=new u(o,d,a.count*l),g=new wt(x,l,p);if(a.sparse!==void 0){let m=xp.SCALAR,T=pr[a.sparse.indices.componentType],k=a.sparse.indices.byteOffset||0,w=a.sparse.values.byteOffset||0,v=new T(r[1],k,a.sparse.count*m),S=new u(r[2],w,a.sparse.count*l);o!==null&&(g=new wt(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let b=0,_=v.length;b<_;b++){let R=v[b];if(g.setX(R,S[b*l]),l>=2&&g.setY(R,S[b*l+1]),l>=3&&g.setZ(R,S[b*l+2]),l>=4&&g.setW(R,S[b*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=p}return g})}loadTexture(e){let t=this.json,n=this.options,s=t.textures[e].source,r=t.images[s],o=this.textureLoader;if(r.uri){let l=n.manager.getHandler(r.uri);l!==null&&(o=l)}return this.loadTextureImage(e,s,o)}loadTextureImage(e,t,n){let a=this,s=this.json,r=s.textures[e],o=s.images[t],l=(o.uri||o.bufferView)+":"+r.sampler;if(this.textureCache[l])return this.textureCache[l];let u=this.loadImageSource(t,n).then(function(c){c.flipY=!1,c.name=r.name||o.name||"",c.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(c.name=o.uri);let d=(s.samplers||{})[r.sampler]||{};return c.magFilter=Xx[d.magFilter]||It,c.minFilter=Xx[d.minFilter]||Ri,c.wrapS=qx[d.wrapS]||pn,c.wrapT=qx[d.wrapT]||pn,c.generateMipmaps=!c.isCompressedTexture&&c.minFilter!==pt&&c.minFilter!==It,a.associations.set(c,{textures:e}),c}).catch(function(){return null});return this.textureCache[l]=u,u}loadImageSource(e,t){let n=this,a=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());let r=a.images[e],o=self.URL||self.webkitURL,l=r.uri||"",u=!1,c;if(t.isKTX2Loader===!0&&r.bufferView!==void 0)c=n.getDependency("bufferView",r.bufferView).then(function(d){return new Promise(function(f,p){t.parse(d,f,p)})});else{if(r.bufferView!==void 0)l=n.getDependency("bufferView",r.bufferView).then(function(d){u=!0;let f=new Blob([d],{type:r.mimeType});return l=o.createObjectURL(f),l});else if(r.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");c=Promise.resolve(l).then(function(d){return new Promise(function(f,p){let x=f;t.isImageBitmapLoader===!0&&(x=function(g){let m=new Lt(g);m.needsUpdate=!0,f(m)}),t.load(ia.resolveURL(d,s.path),x,void 0,p)})})}let h=c.then(function(d){return u===!0&&o.revokeObjectURL(l),Ni(d,r),d.userData.mimeType=r.mimeType||S1(r.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),d});return this.sourceCache[e]=h,h}assignTexture(e,t,n,a){let s=this;return this.getDependency("texture",n.index).then(function(r){if(!r)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(r=r.clone(),r.channel=n.texCoord),s.extensions[Ye.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[Ye.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=s.associations.get(r);r=s.extensions[Ye.KHR_TEXTURE_TRANSFORM].extendTexture(r,o),s.associations.set(r,l)}}return a!==void 0&&(r.colorSpace=a),e[t]=r,r})}assignFinalMaterial(e){let t=e.geometry,n=e.material,a=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,r=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Ks,bn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Ws,bn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(a||s||r){let o="ClonedMaterial:"+n.uuid+":";a&&(o+="derivative-tangents:"),s&&(o+="vertex-colors:"),r&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),s&&(l.vertexColors=!0),r&&(l.flatShading=!0),a&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Ya}loadMaterial(e){let t=this,n=this.json,a=this.extensions,s=n.materials[e],r,o={},l=s.extensions||{},u=[];if(l[Ye.KHR_MATERIALS_UNLIT]){let h=a[Ye.KHR_MATERIALS_UNLIT];r=h.getMaterialType(),u.push(h.extendParams(o,s,t))}else{let h=s.pbrMetallicRoughness||{};if(o.color=new Ce(1,1,1),o.opacity=1,Array.isArray(h.baseColorFactor)){let d=h.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],mn),o.opacity=d[3]}h.baseColorTexture!==void 0&&u.push(t.assignTexture(o,"map",h.baseColorTexture,Pt)),o.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,o.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(u.push(t.assignTexture(o,"metalnessMap",h.metallicRoughnessTexture)),u.push(t.assignTexture(o,"roughnessMap",h.metallicRoughnessTexture))),r=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),u.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}s.doubleSided===!0&&(o.side=Jn);let c=s.alphaMode||_p.OPAQUE;if(c===_p.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,c===_p.MASK&&(o.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&r!==Ht&&(u.push(t.assignTexture(o,"normalMap",s.normalTexture)),o.normalScale=new Ge(1,1),s.normalTexture.scale!==void 0)){let h=s.normalTexture.scale;o.normalScale.set(h,h)}if(s.occlusionTexture!==void 0&&r!==Ht&&(u.push(t.assignTexture(o,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&r!==Ht){let h=s.emissiveFactor;o.emissive=new Ce().setRGB(h[0],h[1],h[2],mn)}return s.emissiveTexture!==void 0&&r!==Ht&&u.push(t.assignTexture(o,"emissiveMap",s.emissiveTexture,Pt)),Promise.all(u).then(function(){let h=new r(o);return s.name&&(h.name=s.name),Ni(h,s),t.associations.set(h,{materials:e}),s.extensions&&cs(a,h,s),h})}createUniqueName(e){let t=ct.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){let n=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,n),t+"_"+n}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,a=this.primitiveCache;function s(o){return n[Ye.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return $x(l,o,t)})}let r=[];for(let o=0,l=e.length;o<l;o++){let u=e[o],c=M1(u),h=a[c];if(h)r.push(h.promise);else{let d;u.extensions&&u.extensions[Ye.KHR_DRACO_MESH_COMPRESSION]?d=s(u):d=$x(new Ot,u,t),u.mode===ni.TRIANGLE_STRIP?d=d.then(f=>bp(f,ko)):u.mode===ni.TRIANGLE_FAN&&(d=d.then(f=>bp(f,er))),a[c]={primitive:u,promise:d},r.push(d)}}return Promise.all(r)}loadMesh(e){let t=this,n=this.json,a=this.extensions,s=n.meshes[e],r=s.primitives,o=[];for(let l=0,u=r.length;l<u;l++){let c=r[l].material===void 0?_1(this.cache):this.getDependency("material",r[l].material);o.push(c)}return o.push(t.loadGeometries(r)),Promise.all(o).then(async function(l){let u=l.slice(0,l.length-1),c=l[l.length-1],h=[];for(let f=0,p=c.length;f<p;f++){let x=c[f],g=r[f],m,T=u[f];if(g.mode===ni.TRIANGLES||g.mode===ni.TRIANGLE_STRIP||g.mode===ni.TRIANGLE_FAN||g.mode===void 0){let k=s.isSkinnedMesh===!0,w=x.hasAttribute("skinIndex")&&x.hasAttribute("skinWeight");k&&w===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),m=k&&w?new $r(x,T):new ot(x,T),m.isSkinnedMesh===!0&&m.normalizeSkinWeights()}else if(g.mode===ni.LINES)m=new Jr(x,T);else if(g.mode===ni.LINE_STRIP)m=new $a(x,T);else if(g.mode===ni.LINE_LOOP)m=new Zr(x,T);else if(g.mode===ni.POINTS)m=new Qr(x,T);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(m.geometry.morphAttributes).length>0&&y1(m,s),m.name=t.createUniqueName(s.name||"mesh_"+e),Ni(m,s),g.extensions&&cs(a,m,g),t.assignFinalMaterial(m),h.push(m)}for(let f=0,p=h.length;f<p;f++)t.associations.set(h[f],{meshes:e,primitives:f});if(h.length===1)return s.extensions&&cs(a,h[0],s),h[0];let d=new Bn;s.extensions&&cs(a,d,s),t.associations.set(d,{meshes:e});for(let f=0,p=h.length;f<p;f++)d.add(h[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],a=n[n.type];if(!a){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Bt(pc.radToDeg(a.yfov),a.aspectRatio||1,a.znear||1,a.zfar||2e6):n.type==="orthographic"&&(t=new na(-a.xmag,a.xmag,a.ymag,-a.ymag,a.znear,a.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Ni(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let a=0,s=t.joints.length;a<s;a++)n.push(this._loadNodeShallow(t.joints[a]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(a){let s=a.pop(),r=a,o=[],l=[];for(let u=0,c=r.length;u<c;u++){let h=r[u];if(h){o.push(h);let d=new Pe;s!==null&&d.fromArray(s.array,u*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[u])}return new Yr(o,l)})}loadAnimation(e){let t=this.json,n=this,a=t.animations[e],s=a.name?a.name:"animation_"+e,r=[],o=[],l=[],u=[],c=[];for(let h=0,d=a.channels.length;h<d;h++){let f=a.channels[h],p=a.samplers[f.sampler],x=f.target,g=x.node,m=a.parameters!==void 0?a.parameters[p.input]:p.input,T=a.parameters!==void 0?a.parameters[p.output]:p.output;x.node!==void 0&&(r.push(this.getDependency("node",g)),o.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",T)),u.push(p),c.push(x))}return Promise.all([Promise.all(r),Promise.all(o),Promise.all(l),Promise.all(u),Promise.all(c)]).then(function(h){let d=h[0],f=h[1],p=h[2],x=h[3],g=h[4],m=[];for(let k=0,w=d.length;k<w;k++){let v=d[k],S=f[k],b=p[k],_=x[k],R=g[k];if(v===void 0)continue;v.updateMatrix&&v.updateMatrix();let E=n._createAnimationTracks(v,S,b,_,R);if(E)for(let I=0;I<E.length;I++)m.push(E[I])}let T=new ta(s,void 0,m);return Ni(T,a),T})}createNodeMesh(e){let t=this.json,n=this,a=t.nodes[e];return a.mesh===void 0?null:n.getDependency("mesh",a.mesh).then(function(s){let r=n._getNodeRef(n.meshCache,a.mesh,s);return a.weights!==void 0&&r.traverse(function(o){if(o.isMesh)for(let l=0,u=a.weights.length;l<u;l++)o.morphTargetInfluences[l]=a.weights[l]}),r})}loadNode(e){let t=this.json,n=this,a=t.nodes[e],s=n._loadNodeShallow(e),r=[],o=a.children||[];for(let u=0,c=o.length;u<c;u++)r.push(n.getDependency("node",o[u]));let l=a.skin===void 0?Promise.resolve(null):n.getDependency("skin",a.skin);return Promise.all([s,Promise.all(r),l]).then(function(u){let c=u[0],h=u[1],d=u[2];d!==null&&c.traverse(function(f){f.isSkinnedMesh&&f.bind(d,T1)});for(let f=0,p=h.length;f<p;f++)c.add(h[f]);if(c.userData.pivot!==void 0&&h.length>0){let f=c.userData.pivot,p=h[0];c.pivot=new D().fromArray(f),c.position.x-=f[0],c.position.y-=f[1],c.position.z-=f[2],p.position.set(0,0,0),delete c.userData.pivot}return c})}_loadNodeShallow(e){let t=this.json,n=this.extensions,a=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let s=t.nodes[e],r=s.name?a.createUniqueName(s.name):"",o=[],l=a._invokeOne(function(u){return u.createNodeMesh&&u.createNodeMesh(e)});return l&&o.push(l),s.camera!==void 0&&o.push(a.getDependency("camera",s.camera).then(function(u){return a._getNodeRef(a.cameraCache,s.camera,u)})),a._invokeAll(function(u){return u.createNodeAttachment&&u.createNodeAttachment(e)}).forEach(function(u){o.push(u)}),this.nodeCache[e]=Promise.all(o).then(function(u){let c;if(s.isBone===!0?c=new js:u.length>1?c=new Bn:u.length===1?c=u[0]:c=new Rt,c!==u[0])for(let h=0,d=u.length;h<d;h++)c.add(u[h]);if(s.name&&(c.userData.name=s.name,c.name=r),Ni(c,s),s.extensions&&cs(n,c,s),s.matrix!==void 0){let h=new Pe;h.fromArray(s.matrix),c.applyMatrix4(h)}else s.translation!==void 0&&c.position.fromArray(s.translation),s.rotation!==void 0&&c.quaternion.fromArray(s.rotation),s.scale!==void 0&&c.scale.fromArray(s.scale);if(!a.associations.has(c))a.associations.set(c,{});else if(s.mesh!==void 0&&a.meshCache.refs[s.mesh]>1){let h=a.associations.get(c);a.associations.set(c,{...h})}return a.associations.get(c).nodes=e,c}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],a=this,s=new Bn;n.name&&(s.name=a.createUniqueName(n.name)),Ni(s,n),n.extensions&&cs(t,s,n);let r=n.nodes||[],o=[];for(let l=0,u=r.length;l<u;l++)o.push(a.getDependency("node",r[l]));return Promise.all(o).then(function(l){for(let c=0,h=l.length;c<h;c++){let d=l[c];d.parent!==null?s.add(fr(d)):s.add(d)}let u=c=>{let h=new Map;for(let[d,f]of a.associations)(d instanceof bn||d instanceof Lt)&&h.set(d,f);return c.traverse(d=>{let f=a.associations.get(d);f!=null&&h.set(d,f)}),h};return a.associations=u(s),s})}_createAnimationTracks(e,t,n,a,s){let r=[],o=e.name?e.name:e.uuid,l=[];function u(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}Ea[s.path]===Ea.weights?(u(e),e.isGroup&&e.children.forEach(u)):l.push(o);let c;switch(Ea[s.path]){case Ea.weights:c=Zi;break;case Ea.rotation:c=Qi;break;case Ea.translation:case Ea.scale:c=ya;break;default:n.itemSize===1?c=Zi:c=ya;break}let h=a.interpolation!==void 0?x1[a.interpolation]:Wa,d=this._getArrayFromAccessor(n);for(let f=0,p=l.length;f<p;f++){let x=new c(l[f]+"."+Ea[s.path],t.array,d,h);a.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(x),r.push(x)}return r}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Wp(t.constructor),a=new Float32Array(t.length);for(let s=0,r=t.length;s<r;s++)a[s]=t[s]*n;t=a}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let a=this instanceof Qi?jp:rh;return new a(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function w1(i,e,t){let n=e.attributes,a=new On;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],l=o.min,u=o.max;if(l!==void 0&&u!==void 0){if(a.set(new D(l[0],l[1],l[2]),new D(u[0],u[1],u[2])),o.normalized){let c=Wp(pr[o.componentType]);a.min.multiplyScalar(c),a.max.multiplyScalar(c)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=e.targets;if(s!==void 0){let o=new D,l=new D;for(let u=0,c=s.length;u<c;u++){let h=s[u];if(h.POSITION!==void 0){let d=t.json.accessors[h.POSITION],f=d.min,p=d.max;if(f!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(p[2]))),d.normalized){let x=Wp(pr[d.componentType]);l.multiplyScalar(x)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}a.expandByVector(o)}i.boundingBox=a;let r=new wn;a.getCenter(r.center),r.radius=a.min.distanceTo(a.max)/2,i.boundingSphere=r}function $x(i,e,t){let n=e.attributes,a=[];function s(r,o){return t.getDependency("accessor",r).then(function(l){i.setAttribute(o,l)})}for(let r in n){let o=Vp[r]||r.toLowerCase();o in i.attributes||a.push(s(n[r],o))}if(e.indices!==void 0&&!i.index){let r=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});a.push(r)}return $e.workingColorSpace!==mn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${$e.workingColorSpace}" not supported.`),Ni(i,e),w1(i,e,t),Promise.all(a).then(function(){return e.targets!==void 0?v1(i,e.targets,t):i})}var A1=/^(root|hips|thigh|shin|foot)/;function k1(i){let e=s=>{let r=i.clone();return r.name=`${i.name}@${s?"bawah":"atas"}`,r.tracks=r.tracks.filter(o=>A1.test(o.name)===s),r},t=s=>new ta(`${s.name}@ulang`,s.duration,s.tracks),n=e(!1),a=e(!0);return{atas:n,bawah:a,ulang:{atas:t(n),bawah:t(a)}}}function E1(i,e){let t=fr(i),n=new Ys(t),a=n.clipAction(e);a.play();let s=["footL","footR"].map(u=>t.getObjectByName(u));if(!s[0]||!s[1])return 0;let r=48,o=[[],[]],l=new D;for(let u=0;u<=r;u++)a.time=u/r*e.duration,n.update(0),t.updateMatrixWorld(!0),s.forEach((c,h)=>o[h].push(c.getWorldPosition(l).z));return n.stopAllAction(),o.reduce((u,c)=>u+Math.max(...c)-Math.min(...c),0)/e.duration}async function uh(i,e){let t=await e.isi(i);if(!t)throw new Error(`${i} belum terunduh`);return new ah().parseAsync(await t.arrayBuffer(),"")}function Jx(i,e=!1){i.asal.traverse(t=>{if(!t.isMesh)return;e||t.geometry.dispose();let n=t.material,a=n.map;a&&!e&&(a.dispose(),a.image?.close?.()),n.dispose(),t.skeleton?.dispose()})}var oh=[.2126,.7152,.0722];function ch(i,[e,t],n,a){let s=fr(i),r=new Ce(e),o=Math.max(.2,r.r*oh[0]+r.g*oh[1]+r.b*oh[2]),l=new D(r.r,r.g,r.b).divideScalar(o);return s.traverse(u=>{if(!u.isMesh)return;let c=u.material.clone();u.material=c,n&&c.emissive&&c.emissive.set(n),a&&(c.transparent=!0,c.opacity=a),c.onBeforeCompile=h=>{h.uniforms.warnaBaru={value:l},h.uniforms.kuatWarna={value:t},h.fragmentShader=`uniform vec3 warnaBaru; uniform float kuatWarna;
${h.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
diffuseColor.rgb = mix(diffuseColor.rgb, warnaBaru * dot(diffuseColor.rgb, vec3(${oh.join(", ")})), kuatWarna);`)}`},c.customProgramCacheKey=()=>"warnai"}),s}var R1=.012;function Zx(i,e,t){let n=e.skala??t/e.tinggi,a={},s={},r={};for(let h of i.animations)a[h.name]=k1(h),r[h.name]=h.duration;for(let h of Object.keys(e.klip))if(!a[h])throw new Error(`${e.berkas}: klip ${h} tidak ada`);for(let h of["jalan","mundur","lari"]){let d=i.animations.find(f=>f.name===h);d&&(s[h]=(e.klip[h]?.tempuh?e.klip[h].tempuh/d.duration:E1(i.scene,d))*n*zx)}let o=0,l=[];i.scene.traverse(h=>{if(h.isMesh){let d=h.geometry;o+=(d.index?d.index.count:d.attributes.position.count)/3,h.frustumCulled=!1}h.isBone&&l.push(h.name)});let u=e.melayang,c=(e.batang??e.tinggi)*n+R1;return{data:e,asal:i.scene,klip:a,skala:n,langkah:s,puncak:c,...u&&{melayang:[u[0]*n,u[1]*n]},segitiga:o,tulang:l,durasi:r}}var lh=class{constructor(e){this.aktif=new Set;this.model=e,this.objek=fr(e.asal),this.objek.scale.setScalar(e.skala),this.mixer=new Ys(this.objek)}buang(){this.mixer.stopAllAction(),this.mixer.uncacheRoot(this.objek),this.objek.traverse(e=>e.skeleton?.dispose())}pasang(e,t){let n=this.objek;n.position.set(e.x,(e.naik??0)-Gx(e)*this.model.skala*(this.model.data.tenggelam??.5),t),n.rotation.y=e.sudut;let a=new Set,s=(o,l,u,c,h=!1)=>{let d=this.model.klip[l],f=this.mixer.clipAction((h?d.ulang:d)[o]);f.isRunning()||f.reset().play(),f.time=Math.min(u,this.model.durasi[l]),f.setEffectiveWeight(c),a.add(f)},r=(o,l)=>{l.lalu&&s(o,l.lalu.klip,l.lalu.t,1-l.campur,l.lalu.klip===l.klip),s(o,l.klip,l.t,l.lalu?l.campur:1)};r("atas",e.atas),r("bawah",e.bawah);for(let o of this.aktif)a.has(o)||o.stop();this.aktif=a,this.mixer.update(0)}};var e_=(i,e)=>({...i,asal:ch(i.asal,e.warna,e.pendar,e.tembus)}),Xp=4,C1=1.05,P1=.32,Qx=.35,hh=class{constructor(){this.kuat=new xn(new Float32Array(Xp),1).setUsage(En);this.jam={value:0};this.m=new Pe;let e=new so(1,1,1,28,10,!0).translate(0,.5,0),t=new ro(.86,1,40).rotateX(-Math.PI/2).translate(0,.004,0),n=e.attributes.position;for(let r=0;r<n.count;r++){let o=.1+.52*n.getY(r)**1.7;n.setX(r,n.getX(r)*o),n.setZ(r,n.getZ(r)*o)}let a=t.attributes.uv;for(let r=0;r<a.count;r++)a.setXY(r,0,2);let s=Vx([e,t]);e.dispose(),t.dispose(),s.setAttribute("kuat",this.kuat),this.mesh=new en(s,new jt({uniforms:{jam:this.jam},transparent:!0,depthWrite:!1,side:2,vertexShader:"attribute float kuat; varying float vKuat; varying vec2 vUv; void main() { vKuat = kuat; vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float jam; varying float vKuat; varying vec2 vUv;
void main() {
  if (vUv.y > 1.5) { gl_FragColor = vec4(0.6, 0.82, 1.0, 0.22 * vKuat); return; }
  // Garis angin melingkar yang naik; sisi belakangnya lebih redup.
  float garis = pow(0.5 + 0.5 * sin(6.2832 * (vUv.x * 2.0 + vUv.y * 5.0 - jam * 1.8)), 5.0); float halus = pow(0.5 + 0.5 * sin(6.2832 * (vUv.x * 3.0 + vUv.y * 9.0 - jam * 2.9)), 6.0);
  float tepi = smoothstep(0.0, 0.1, vUv.y) * (1.0 - smoothstep(0.72, 1.0, vUv.y)) * (gl_FrontFacing ? 1.0 : 0.45);
  gl_FragColor = vec4(mix(vec3(0.5, 0.74, 1.0), vec3(0.93, 0.98, 1.0), garis), tepi * vKuat * min(0.75, 0.07 + 0.6 * garis + 0.25 * halus));
}`}),Xp),this.mesh.instanceMatrix.setUsage(En),this.mesh.frustumCulled=!1,this.mesh.renderOrder=4,this.mesh.count=0,this.mesh.visible=!1}susun(e){let t=e.data.unit.tick_per_detik,n=Object.values(e.data.unit.kemampuan).find(s=>s.pusaran)?.pusaran,a=n?e.bonus?.pusaran.slice(0,Xp)??[]:[];this.mesh.count=a.length,this.mesh.visible=a.length>0,!(!n||!a.length)&&(this.jam.value=e.tick/t,a.forEach((s,r)=>{let o=s.sisa/t,l=Math.max(0,Math.min(1,o/Qx,(n.lama-o)/Qx));this.kuat.setX(r,l);let u=n.radius*(.75+.25*l);this.mesh.setMatrixAt(r,this.m.makeScale(u,n.radius*C1,u*P1).setPosition(s.x,.002,.05))}),this.kuat.needsUpdate=!0,this.mesh.instanceMatrix.needsUpdate=!0)}};var Ct=13.84,I1=i=>[(i>>16)/255,(i>>8&255)/255,(i&255)/255],t_=[1,1,1],mr=i=>I1(parseInt(i.slice(1),16)),s_=i=>({kabut:[mr(i.kabut[0]),mr(i.kabut[1])],abu:mr(i.abu),bara:i.bara?mr(i.bara):null,arwah:i.arwah?mr(i.arwah):null,sarang:mr(i.pendar_sarang)});function br(i,e,t){if(typeof document>"u")return null;let n=document.createElement("canvas");return n.width=i,n.height=e,t(n.getContext("2d")),new to(n)}var $p=(i,e,t,n,a)=>{let s=i.createRadialGradient(e,t,0,e,t,n);for(let[r,o]of a)s.addColorStop(r,o);i.fillStyle=s,i.fillRect(e-n,t-n,2*n,2*n)},L1=()=>br(64,128,i=>{for(let[n,a,s,r,o,l]of[[255,90,20,.75,26,0],[255,160,40,.9,18,18],[255,236,170,.98,10,40]])for(let u=0;u<6;u++){let c=o+3-u,h=l-3+u;i.fillStyle=`rgba(${n},${a},${s},${1-(1-r)**(1/6)})`,i.beginPath(),i.moveTo(64/2,8+h),i.bezierCurveTo(64/2+c*.5,40+h,64/2+c,70+h*.4,64/2+c*.8,100),i.bezierCurveTo(64/2+c*.4,118,64/2-c*.4,118,64/2-c*.8,100),i.bezierCurveTo(64/2-c,70+h*.4,64/2-c*.4,50+h,64/2,8+h),i.fill()}}),N1=()=>br(128,128,i=>$p(i,64,64,64,[[0,"rgba(255,170,80,0.9)"],[.35,"rgba(255,120,45,0.35)"],[1,"rgba(255,90,30,0)"]])),D1=()=>br(128,128,i=>$p(i,64,64,64,[[0,"rgba(255,255,255,0.9)"],[.35,"rgba(255,255,255,0.35)"],[1,"rgba(255,255,255,0)"]])),U1=()=>br(256,64,i=>{for(let e=0;e<26;e++)$p(i,30+e*.618%1*196,34+e*5%7-3,16+e*7%9*2,[[0,"rgba(255,255,255,0.20)"],[1,"rgba(255,255,255,0)"]])}),Di=class Di{constructor(e,t,n,a){this.n=0;this.warna=new xn(new Float32Array(e*4),4).setUsage(En);let s=new $t(1,1);s.setAttribute("warna",this.warna),this.mesh=new en(s,new jt({uniforms:{gambar:{value:t}},transparent:!0,depthWrite:!1,blending:n,side:2,defines:t?{BERGAMBAR:1}:{},vertexShader:"attribute vec4 warna; varying vec4 vWarna; varying vec2 vUv; void main() { vWarna = warna; vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.0); }",fragmentShader:`uniform sampler2D gambar; varying vec4 vWarna; varying vec2 vUv; void main() { gl_FragColor = vWarna;
#ifdef BERGAMBAR
gl_FragColor *= texture2D(gambar, vUv);
#endif
}`}),e),this.mesh.instanceMatrix.setUsage(En),this.mesh.frustumCulled=!1,this.mesh.renderOrder=a,this.mesh.count=0}kosongkan(){this.n=0}isi(e,t,n,a,s,[r,o,l],u,c=Di.diam){this.n>=this.mesh.instanceMatrix.count||(this.mesh.setMatrixAt(this.n,Di.m.compose(Di.p.set(e,t,n),c,Di.s.set(a,s,1))),this.warna.setXYZW(this.n++,r,o,l,u))}selesai(){this.mesh.count=this.n,this.mesh.instanceMatrix.needsUpdate=!0,this.warna.needsUpdate=!0}buang(){let e=this.mesh.material;e.uniforms.gambar.value?.dispose(),e.dispose(),this.mesh.geometry.dispose(),this.mesh.dispose()}};Di.m=new Pe,Di.p=new D,Di.s=new D,Di.diam=new yt;var hs=Di,dh=6,n_=11,i_=2.8,a_=64,fh=1.6,ph=4.6/Ct,gr=2,B1=1.2,O1=.08,qp=(i,e,t)=>e+((i-e+t/2)%t+t)%t-t/2,mh=class{constructor(){this.jam=0;this.hemat=0;this.cepat=!1;this.kadar=0;this.kabut=new hs(n_*gr,U1(),aa,2);this.pendar=new hs(60*gr,N1(),es,3);this.putih=new hs(dh*gr+8,D1(),es,3);this.api=new hs(48*gr,L1(),es,4);this.abu=new hs(a_*gr,null,aa,5);this.q=new yt;this.e=new Qt}pasang(e){e.add(this.kabut.mesh,this.pendar.mesh,this.putih.mesh,this.api.mesh,this.abu.mesh)}buang(){for(let e of[this.kabut,this.pendar,this.putih,this.api,this.abu])e.buang()}maju(e,t=e){this.jam+=e;let n=t/(this.cepat?O1:B1);this.kadar+=Math.max(-n,Math.min(n,this.hemat-this.kadar))}sisa(e){return Math.max(0,Math.min(1,e-this.kadar))}susun(e,t,n,a,s,r=1){let o=Math.min(gr,Math.ceil(r-.001)),{kabut:l,pendar:u,putih:c,api:h,abu:d,jam:f}=this;for(let m of[l,u,c,h,d])m.kosongkan();let p=m=>{let T=f*9+m;return Math.sin(T)*.5+Math.sin(T*1.73+1)*.3+Math.sin(T*2.9+2)*.2},x=(m,T)=>.88+.14*p((m*7+T)*Ct),g=(m,T,k,w,v)=>u.isi(m,T,k,w,w,t_,v*x(m,k));for(let m=n_-1;m>=0;m--)for(let T=0;T<o;T++){let k=m<5,w=m<2?1:this.sisa(k?2:1);if(!w)continue;let v=qp((m*3.52+(.1+.05*(m%3))*f)/Ct+T*i_,e,i_*o);l.isi(v,(.42+m%3*.16)/Ct,k?-.33:-(.62+.08*(m-5)),9/Ct,1.9/Ct,s.kabut[m%3?1:0],(k?.42:.62)*w)}for(let m of t)if(!(Math.abs(m.x-e)>.9*r)){for(let T=0;T<3;T++){let k=p(T*2.1+m.x*Ct),w=1-T*.14;h.isi(m.x+(T-1)*.07/Ct,m.y+(.36+.03*k)/Ct,m.z+.03*T/Ct,.42/Ct*w*(1+.1*k),.8/Ct*w*(1+.2*k),t_,.85)}g(m.x,m.y+.25/Ct,m.z+.05/Ct,2.6/Ct,.6)}n&&g(n.x,n.y,n.z,2.2/Ct,.6);for(let m of a)c.isi(m.x,m.y,m.z,m.w,m.t,s.sarang,m.kuat*x(m.x,m.z),m.putar);if(s.arwah)for(let m=0;m<dh;m++)for(let T=0;T<o;T++){let k=m*2.399+f*.9,w=(m/dh+f*(.035+.006*(m%3)))%1,v=.026+.006*(m%3),S=qp((m/dh+T)*fh+.02*Math.sin(k),e,fh*o),b=Math.min(1,w/.15,(1-w)/.3);c.isi(S,.04+w*.22,-.06-.07*(m%4),v,v*1.35,s.arwah,b*(.85+.15*p(k)))}for(let m=0;m<a_;m++)for(let T=0;T<o;T++){let k=this.sisa(m%4<2?2:1);if(!k)continue;let w=m%2===0;if(w&&!s.bara)continue;let v=w?.3+m*7%5*.09:-(.22+m*7%5*.05),S=m*2.399+f*(w?3.2:1.4),b=((m*.377%1*4.6+v*f)/Ct%ph+ph)%ph,_=(1.2-m*.271%1*6.5)/Ct,R=qp((m*.618%1+T)*fh+(w?.42:.26)*f/Ct,e,fh*o)+Math.sin(S)*.16/Ct,E=Math.min(1,b/.02,(ph-b)/.04)*k;if(w){let I=(.13+m*3%4*.035)/Ct;u.isi(R,b,_,I,I,s.bara,E)}else{let I=(.045+m*5%4*.01)/Ct;d.isi(R,b,_,I,I,s.abu,.75*E,this.q.setFromEuler(this.e.set(S*1.3,S*.7,S)))}}for(let m of[l,u,c,h,d])m.selesai()}};var xh="khusus",Ra=1.745,hn=13.84,nn=(i,e,t)=>{let n=Math.max(0,Math.min(1,(i-e)/(t-e)));return n*n*(3-2*n)},tm=7,o_=(i,e)=>{let t=(tm-1-e)*.02;return nn(i,1.27,1.33)*(1-nn(i,1.42-t,1.72-t))};function F1(i,e){return{debu:nn(i,.1,.2)*(1-nn(i,.24,.4)),gelap:.8*nn(i,.25,.65)*(1-nn(i,1.78,2.15)),kilat:e?0:nn(i,1.02,1.12)*(1-nn(i,1.16,1.28)),garis:o_(i,tm-1),tebasan:nn(i,1.375,1.445)*(1-nn(i,1.79,2.03)),tebal:i<Ra?1:1+2.45*(1-nn(i,1.79,2.03)),getar:e||i<Ra?0:14*(1-nn(i,Ra,2.03))}}var Qp=-.12,gh={dasar:-.0036,tinggi:1.3,lebar:4.4},z1={panjang:.33,y:.08,kanan:.036,z:.0686,miring:.055,tebal:.02},G1=.15,zn={tinggi:.036,naik:.012,lama:.6,z:.05},Yp=96,xr={w:1024,h:256},bh=72,l_=104,em=148,_h=(i,e,t,n)=>[i/xr.w,1-(e+n)/xr.h,t/xr.w,n/xr.h],Jp=_h(0,0,512,32),r_=_h(0,36,108,108),H1=_h(112,36,108,108),j1=i=>_h(i*bh,em,bh,l_),u_=.46,V1=()=>br(xr.w,xr.h,i=>{let e=i.createImageData(512,32);for(let n=0;n<32;n++)for(let a=0;a<512;a++){let s=1-Math.abs(n/31*2-1),r=a/511,o=s**1.6*Math.sin(Math.PI*r**.7)**.6*nn(r,0,.14),l=s**3;e.data.set([150+105*l,90+165*l,255,255*o],(n*512+a)*4)}i.putImageData(e,0,0);let t=(n,a,s,r)=>{let o=i.createRadialGradient(n,a,0,n,a,s);for(let[l,u]of r)o.addColorStop(l,u);i.fillStyle=o,i.fillRect(n-s,a-s,2*s,2*s)};t(54,90,26,[[0,"rgba(255,255,255,1)"],[.35,"rgba(235,225,255,.55)"],[1,"rgba(190,160,255,0)"]]);for(let n=0;n<8;n++){let a=n%2?26:53;i.save(),i.translate(54,90),i.rotate(n*Math.PI/4);let s=i.createLinearGradient(0,0,a,0);s.addColorStop(0,"rgba(255,255,255,1)"),s.addColorStop(1,"rgba(210,190,255,0)"),i.fillStyle=s,i.beginPath(),i.moveTo(0,-3.5),i.lineTo(a,0),i.lineTo(0,3.5),i.fill(),i.restore()}t(166,90,53,[[0,"rgba(255,255,255,.75)"],[.5,"rgba(255,255,255,.4)"],[1,"rgba(255,255,255,0)"]]),i.font='700 92px "Grenze Tempur", Georgia, serif',i.textAlign="center",i.textBaseline="alphabetic",i.lineJoin="round";for(let n=0;n<10;n++){let a=(n+.5)*bh;i.lineWidth=12,i.strokeStyle="#1a0e08",i.strokeText(String(n),a,em+80),i.fillStyle="#fff3c0",i.fillText(String(n),a,em+80)}});function W1(i,e,t=[]){let n=zn.tinggi*.72,a=[...t],s=e-zn.naik-n/2;return[...i].sort((r,o)=>r.x-o.x).map(r=>{let o=String(Math.round(r.damage)),l=o.length*zn.tinggi*u_+.006,u=Math.min(s,r.y+n/2),c={x:r.x,y:u},h=1/0;for(let d=-24;d<=24;d++)for(let f=-6;f<=8;f++){let p=r.x+d*.01,x=u+f*n*.5,g=Math.hypot(p-r.x,x-u)+(f<0?.01:0);g>=h||x>s+1e-9||x<.05||a.every(m=>Math.abs(m.x-p)>=(m.w+l)/2||Math.abs(m.y-x)>=(m.h+n)/2)&&(c={x:p,y:x},h=g)}return a.push({...c,w:l,h:n}),{...c,teks:o}})}var Zp={t:null,gelap:0,kilat:0,garis:0,tebasan:0,tebasanKotak:null,zGelap:Qp,angka:[]},_r=class{constructor(){this.gelap=null;this.bidang=null;this.n=0;this.pekat={value:0};this.atas=0;this.pudar=0;this.angka=[];this.m=new Pe;this.p=new D;this.q=new yt;this.e=new Qt;this.s=new D;this.kini=Zp}siapkan(e,t){if(this.bidang)return;let n=V1();n&&(n.generateMipmaps=!1,n.minFilter=It,n.premultiplyAlpha=!0),this.gelap=new ot(new $t(gh.lebar,gh.tinggi),new jt({uniforms:{pekat:this.pekat},transparent:!0,depthWrite:!1,vertexShader:"varying float vY; void main() { vY = uv.y; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"uniform float pekat; varying float vY; void main() { gl_FragColor = vec4(0.039, 0.008, 0.063, pekat * (vY < 0.16 ? vY / 0.16 * 0.9 : 0.9 + (vY - 0.16) / 8.4)); }"})),this.gelap.frustumCulled=!1,this.gelap.renderOrder=2.5;let a=new $t(1,1),s=(r,o)=>{a.setAttribute(r,new xn(new Float32Array(Yp*o),o).setUsage(En))};s("warna",4),s("potong",4),s("sifat",2),this.bidang=new en(a,new jt({uniforms:{gambar:{value:n}},transparent:!0,depthWrite:!1,premultipliedAlpha:!0,side:2,vertexShader:"attribute vec4 warna; attribute vec4 potong; attribute vec2 sifat; varying vec4 vWarna; varying vec2 vUv; varying float vTambah; void main() { vWarna = warna; vUv = potong.xy + uv * potong.zw; vTambah = sifat.x; gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.0); if (sifat.y > 0.5) gl_Position.z = -0.99 * gl_Position.w; }",fragmentShader:"uniform sampler2D gambar; varying vec4 vWarna; varying vec2 vUv; varying float vTambah; void main() { vec4 g = texture2D(gambar, vUv) * vWarna.a; gl_FragColor = vec4(g.rgb * vWarna.rgb, g.a * (1.0 - vTambah)); }"}),Yp),this.bidang.instanceMatrix.setUsage(En),this.bidang.frustumCulled=!1,this.bidang.renderOrder=6,e.add(this.gelap,this.bidang),this.sembunyi(),t(this.gelap,null),t(this.bidang,n)}buang(){this.sembunyi(),this.bidang&&this.bidang.material.uniforms.gambar.value?.dispose();for(let e of[this.gelap,this.bidang])e&&(e.removeFromParent(),e.geometry.dispose(),e.material.dispose());this.bidang?.dispose(),this.gelap=this.bidang=null}pukulan(e,t,n){this.angka=W1(e,t,n),this.atas=t-zn.tinggi/2}sembunyi(){this.pudar=0,this.angka=[],this.kini=Zp,this.pekat.value=0,this.gelap&&(this.gelap.visible=!1),this.bidang&&(this.bidang.visible=!1)}maju(e){this.pudar=Math.max(0,this.pudar-e/G1*.8)}get tampil(){return this.gelap?.visible===!0||this.bidang?.visible===!0}isi(e,t,n,a,s,r,[o,l,u],c,h,d=0,f=0){if(c<=.001||this.n>=Yp)return;let p=this.bidang,x=p.geometry.attributes,g=this.n++;p.setMatrixAt(g,this.m.compose(this.p.set(e,t,n),this.q.setFromEuler(this.e.set(0,0,d)),this.s.set(a,s,1))),x.warna.setXYZW(g,o,l,u,c),x.potong.setXYZW(g,...r),x.sifat.setXY(g,h,f)}susun(e,t,n){if(!this.bidang||!this.gelap)return 0;let a=[...e.aktor.values()].find(f=>f.serangan?.klip===xh),s=a?.serangan.t??null;if(!a||s===null){let f=this.pudar;return f<=0?(this.tampil&&this.sembunyi(),0):(this.angka=[],this.kini={...Zp,gelap:f},this.bidang.visible=!1,this.pasangGelap(f,t),0)}let r=F1(s,n),o=a.x;this.pudar=r.gelap,this.pasangGelap(r.gelap,t),this.n=0;let l=[1,1,1];if(r.debu>0)for(let f=0;f<6;f++){let p=nn(s,.1,.4),x=(.6+.9*p+.12*(f%3))/hn;this.isi(o+((f-2.5)*(.16+.24*p)+.1)/hn,(.12+.16*p*(1+f%2))/hn,.05+.004*f,x,x*.72,H1,[.72,.6,.53],.5*r.debu,0)}if(r.garis>0)for(let f=0;f<tm;f++)this.isi(o+(2.63-f%3*.3)/hn,(.35+f*.33)/hn,(.2+.12*(f%3))/hn,(3.6-f%3*.7)/hn,(.1+.05*(f%2))/hn,Jp,l,o_(s,f),1);let u=null;if(r.tebasan>0){let f=z1,p=nn(s,1.375,1.445),x=f.panjang*p,g=f.tebal*r.tebal,m=o+f.kanan-x/2,T=s>=Ra;u={x:m-x/2,y:f.y-g/2,lebar:x,tinggi:g},this.isi(m,f.y,f.z,x*1.05,g,Jp,l,r.tebasan*(T?1.5:.55),1,f.miring),this.isi(m,f.y,f.z,x*1.05,g*.32,Jp,l,r.tebasan,0,f.miring)}if(r.kilat>0){let f=(.5+2.4*r.kilat)/hn;this.isi(o-.35/hn,1.62/hn,1/hn,f,f,r_,l,r.kilat,1,s*2)}if(!n&&s>=Ra&&s<Ra+.2){let f=(s-Ra)/.2,p=(.6+2.4*f)/hn;this.isi(o-1.5/hn,1.15/hn,1.02/hn,p,p,r_,l,1-f,1)}let c=s-Ra,h=c>=0&&c<zn.lama?this.angka.map(f=>({...f,y:Math.max(f.y,Math.min(this.atas,f.y+zn.naik*nn(c,0,zn.lama)))})):[];for(let f of h)[...f.teks].forEach((p,x)=>this.isi(f.x+(x-(f.teks.length-1)/2)*zn.tinggi*u_,f.y,zn.z,zn.tinggi*bh/l_,zn.tinggi,j1(+p),l,1-nn(c,.3,zn.lama),0,0,1));let d=this.bidang;d.count=this.n,d.visible=this.n>0,d.instanceMatrix.needsUpdate=!0;for(let f of["warna","potong","sifat"])d.geometry.attributes[f].needsUpdate=!0;return this.kini={t:s,gelap:r.gelap,kilat:r.kilat,garis:r.garis,tebasan:r.tebasan,tebasanKotak:u,zGelap:Qp,angka:h},r.getar}pasangGelap(e,t){this.pekat.value=e,this.gelap.visible=e>.005,this.gelap.position.set(t,gh.dasar+gh.tinggi/2,Qp)}lihat(){return this.kini}};_r.Z_ANGKA=zn.z;var ds=(i,e)=>e in i.medan_gerhana.suasana?{isi:"medan:gerhana",data:i.medan_gerhana}:{isi:"medan",data:i.medan},al=(i,e)=>e in i?i[e]:i[e%2?"ganjil":"genap"],K1=(i,e)=>i<=0?"gerbang-hancur":i/e>.6?"gerbang-utuh":"gerbang-rusak",Gn={z:-3.05,tinggi:.98,dasar:-.025,lebar:4},Ca={ulang:1.1,dalam:.55,z:-.01},vh={ulang:.23,jauh:-3},c_=2,h_=1.75,X1=2,q1=.04,nm=.6,$1=.65,Y1=[-.35,-1],J1=[[1,0,0,0],[0,1,0,0],[0,0,1,0]],im="vec4 asal = vec4(gl_FragColor.rgb, 1.0); gl_FragColor.rgb = clamp(vec3(dot(ubahR, asal), dot(ubahG, asal), dot(ubahB, asal)), 0.0, 1.0);",am=()=>({ubahR:{value:new et},ubahG:{value:new et},ubahB:{value:new et}});function yh(i,e,t,n=!1){let a=new Ht({map:i,side:2,toneMapped:!1});return a.onBeforeCompile=s=>{Object.assign(s.uniforms,e);let r=Object.entries(e).map(([o,l])=>`uniform ${l.value instanceof et?"vec4":"vec3"} ${o};`).join(" ");s.fragmentShader=`${r}
${s.fragmentShader}`.replace("#include <colorspace_fragment>",`#include <colorspace_fragment>
${t}`),n&&(s.vertexShader=`attribute float kabut; varying float vKabut;
${s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vKabut = kabut;`)}`,s.fragmentShader=`varying float vKabut;
${s.fragmentShader}`)},a.customProgramCacheKey=()=>t,a}function sm(i,e,t,n=0){let a=new $t(i+2*e,t),s=a.attributes.uv;for(let r=0;r<s.count;r++)s.setX(r,(s.getX(r)*(i+2*e)-e)/i);if(n){let r=a.attributes.position;for(let o=0;o<r.count;o++)r.getY(o)>0&&(r.setY(o,t/2+n),s.setY(o,1+n/t))}return a}function om(i,e){let t=i.getObjectByName(e);if(!t?.isMesh)throw new Error(`Bagian medan ${e} tidak ada`);return t}var Mh=(i,e)=>new Pe().compose(new D(i.x,i.y??0,i.z),new yt().setFromEuler(new Qt(0,i.putar,0)),new D().setScalar(i.ukuran*e));function rm(i,e,t){let n=e.map(p=>({b:p,geo:om(i,p.bagian).geometry})),a=p=>n.reduce((x,g)=>x+p(g.geo),0),s=a(p=>p.attributes.position.count),r=new Float32Array(s*3),o=new Float32Array(s*2),l=new Float32Array(s),u=new Uint32Array(a(p=>p.index.count)),c=new D,h=0,d=0;for(let{b:p,geo:x}of n){let g=Mh(p,t),m=x.attributes.position,T=x.attributes.uv,k=x.index;for(let w=0;w<k.count;w++)u[d++]=h+k.getX(w);for(let w=0;w<m.count;w++,h++)c.fromBufferAttribute(m,w).applyMatrix4(g).toArray(r,h*3),o[h*2]=T.getX(w),o[h*2+1]=T.getY(w),l[h]=p.kabut}let f=new Ot;return f.setAttribute("position",new wt(r,3)),f.setAttribute("uv",new wt(o,2)),f.setAttribute("kabut",new wt(l,1)),f.setIndex(new wt(u,1)),f.computeBoundingSphere(),f}var Sh=class{constructor(e,t,n,a){this.objek=new Bn;this.efek=new mh;this.suasana="";this.gerbang="gerbang-utuh";this.pintu={};this.lentera={};this.obor=[];this.seragam={benda:am(),gerbang:am(),sarang:am(),kabut:{value:new D},kali_tanah:{value:new D},kali_rumput:{value:new D}};this.tukar=null;this.oborAdegan=[];this.adegan=null;this.lenteraAdegan={x:0,y:0,z:0};this.data=e,this.susunan=t.susunan,this.awal=a;let s=t.susunan,r=n.gerbang-c_,o=n.panjang+2*c_,l=(_,R,E,I,U,P)=>{_&&(_.wrapS=_.wrapT=pn,_.repeat.set(o/I,(E-R)/U),_.anisotropy=4);let B=new ot(sm(o,h_,E-R).rotateX(-Math.PI/2),yh(_??null,{kali:P},"gl_FragColor.rgb *= kali;"));return B.position.set(r+o/2,0,(R+E)/2),B},u=Ca.z-Ca.dalam/2;this.jalan=l(t.tanah,u,Ca.z+Ca.dalam/2,Ca.ulang,Ca.dalam,this.seragam.kali_tanah),this.objek.add(this.jalan,l(t.rumput,vh.jauh,u,vh.ulang,vh.ulang,this.seragam.kali_rumput));{let _=sm(o,h_,nm).rotateX(-Math.PI/2),R=_.attributes.uv,E=nm/(u-vh.jauh);for(let I=0;I<R.count;I++)R.setY(I,R.getY(I)*E);this.depan=new ot(_,this.objek.children[1].material),this.depan.position.set(r+o/2,0,Ca.z+Ca.dalam/2+nm/2),this.depan.visible=!1,this.objek.add(this.depan)}this.texLatar={};for(let[_,R]of Object.entries(t.latar))this.pasangLatar(_,R);this.latar=new ot(sm(Gn.lebar,(X1-1)*Gn.lebar/2,Gn.tinggi,q1),new Ht({map:Object.values(t.latar)[0]??null,toneMapped:!1})),this.latar.position.set(0,Gn.dasar+Gn.tinggi/2,Gn.z),this.objek.add(this.latar);let c=new Map;for(let _ of s.benda){let R=`${Y1.filter(E=>_.z<E).length}:${Math.max(0,Math.floor(_.x/$1))}`;c.set(R,[...c.get(R)??[],_])}let h=_=>{let R=null;return _.traverse(E=>{R??(R=E.material?.map??null)}),R},d=yh(h(t.benda),{...this.seragam.benda,warnaKabut:this.seragam.kabut},`${im} gl_FragColor.rgb = mix(gl_FragColor.rgb, warnaKabut, vKabut);`,!0),f=[];for(let _=Math.floor(r/s.ulang);_*s.ulang<r+o;_++)f.push(n.gerbang+_*s.ulang);let p=e.letak_sarang,x=n.panjang+p.x,g=n.gerbang+Math.floor((x-n.gerbang)/s.ulang)*s.ulang,m=p.kosongkan,T=(_,R)=>R!==g||Math.abs(R+_.x-x)>=m.jarak||_.z<=m.z[0]||_.z>=m.z[1]||m.kecuali.some(E=>_.bagian.startsWith(E)),k=[];for(let _ of c.values()){let R=rm(t.benda,_,s.skala_dasar);for(let E of f){let I=_.filter(P=>T(P,E));if(!I.length)continue;let U=new ot(I.length===_.length?R:rm(t.benda,I,s.skala_dasar),d);U.position.x=E,this.objek.add(U),k.push({mesh:U,benda:I})}}this.buatTukar=()=>k.flatMap(({mesh:_,benda:R})=>{let E=R.filter(U=>!Yf(U.bagian,_.position.x+U.x,U.z));if(E.length===R.length)return[];let I=E.length?new ot(rm(t.benda,E,s.skala_dasar),d):null;return I&&(I.position.copy(_.position),I.updateMatrix(),I.matrixAutoUpdate=!1,this.objek.add(I)),[{asal:_,ganti:I}]});let w=new ot(om(t.sarang,"sarang").geometry,yh(h(t.sarang),this.seragam.sarang,im));w.name="sarang",w.applyMatrix4(Mh({x,z:p.z,ukuran:p.ukuran,putar:p.putar},s.skala_dasar)),this.objek.add(w);let v=new yt().setFromEuler(new Qt(0,p.putar,0));this.pendar=p.pendar.map(([_,R,E,I,U,P])=>{let B=new D(_,R,E).applyQuaternion(v);return{x:x+B.x,y:B.y,z:p.z+B.z,w:I,t:U,kuat:P,putar:v}});for(let _ of s.benda)if(_.bagian==="obor"){for(let R of f)if(T(_,R)){let E={x:R+_.x,y:_.y+e.api_y*_.ukuran*s.skala_dasar,z:_.z};this.obor.push(E),Yf(_.bagian,E.x,_.z)||this.oborAdegan.push(E)}}let S=this.letakGerbang=Mh({...s.gerbang,x:n.gerbang+s.gerbang.x},s.skala_dasar),b=yh(h(t.gerbang),this.seragam.gerbang,im);for(let _ of["gerbang-utuh","gerbang-rusak","gerbang-hancur"]){let R=new ot(om(t.gerbang,_).geometry,b);R.applyMatrix4(S),R.visible=!1,this.pintu[_]=R,this.objek.add(R);let E=new D(...e.lentera[_]).applyMatrix4(S);this.lentera[_]={x:E.x,y:E.y,z:E.z+.02}}this.objek.children[1].renderOrder=1,this.latar.renderOrder=2,this.objek.traverse(_=>{_.updateMatrix(),_.matrixAutoUpdate=!1}),this.latar.matrixAutoUpdate=!0,this.efek.pasang(this.objek)}ganti(e){if(e===this.suasana)return;let t=this.data.suasana[e];this.suasana=e;let n=this.seragam;for(let a of["benda","gerbang","sarang"]){let s=t.ubah?.[a]??J1;n[a].ubahR.value.set(...s[0]),n[a].ubahG.value.set(...s[1]),n[a].ubahB.value.set(...s[2])}n.kabut.value.set(...t.kabut),n.kali_tanah.value.set(...t.kali_tanah),n.kali_rumput.value.set(...t.kali_rumput),this.warna=s_(t.efek),this.latar.material.color.setRGB(...t.kali_latar??[1,1,1]),this.texLatar[e]&&(this.latar.material.map=this.texLatar[e])}pasangLatar(e,t){let n=t.image;t.wrapS=pn,t.repeat.x=Gn.lebar*n.height/(Gn.tinggi*n.width),this.texLatar[e]=t,this.latar&&(e===this.suasana||!this.latar.material.map)&&(this.latar.material.map=t,this.latar.material.needsUpdate=!0)}lepasLatar(e){let t=this.texLatar[e];t&&(delete this.texLatar[e],this.latar.material.map===t&&(this.latar.material.map=null,this.suasana=""))}punyaLatar(e){return e in this.texLatar}buang(){this.objek.removeFromParent();let e=new Set(Object.values(this.texLatar));this.efek.buang(),this.objek.traverse(t=>{if(!t.isMesh)return;let n=t;n.geometry.dispose(),n instanceof en&&n.dispose();let a=n.material;a.map&&!e.has(a.map)&&lr(a.map),a.dispose()})}aturAdegan(e){if(e===this.adegan)return;this.adegan=e,e&&(this.tukar??(this.tukar=this.buatTukar()));for(let{asal:a,ganti:s}of this.tukar??[])a.visible=!e,s&&(s.visible=!!e);this.depan.visible=!!e,this.objek.getObjectByName("sarang").visible=!e;let t=e?Mh({x:e.gerbang.x,z:e.gerbang.z,putar:e.gerbang.putar,ukuran:this.susunan.gerbang.ukuran},this.susunan.skala_dasar):this.letakGerbang;for(let a of Object.values(this.pintu))a.matrix.copy(t),a.matrixWorldNeedsUpdate=!0;if(e){let a=new D(...this.data.lentera[e.gerbang.keadaan]).applyMatrix4(t);this.lenteraAdegan={x:a.x,y:a.y,z:a.z+.02}}let n=e?Vo.ukuran:1;this.latar.scale.set(n,n,1),this.latar.position.set(e?Vo.x:0,e?Vo.dasar+Gn.tinggi*n/2:Gn.dasar+Gn.tinggi/2,Gn.z)}hangatkan(e){this.tukar??(this.tukar=this.buatTukar());let t=this.objek.children.map(n=>[n,n.visible,n.frustumCulled]);for(let[n]of t)n.visible=!0,n.frustumCulled=!1;e();for(let[n,a,s]of t)n.visible=a,n.frustumCulled=s}bukaPintu(e){this.gerbang=e;for(let[t,n]of Object.entries(this.pintu))n.visible=t===e}susunAdegan(e){this.aturAdegan(e),this.bukaPintu(e.gerbang.keadaan);let t=this.texLatar[this.suasana];t&&(t.offset.x=Vo.geser),this.efek.susun(e.kamera[0],this.oborAdegan,this.lenteraAdegan,[],this.warna)}susun(e,t,n,a=1){this.aturAdegan(null),this.bukaPintu(K1(t,n)),this.latar.position.x=e+.5;let s=this.data.suasana[this.suasana],r=this.texLatar[this.suasana];r&&(r.offset.x=s.latar_tengah+((e-this.awal)*s.latar_geser/Gn.lebar-.5)*r.repeat.x),this.efek.susun(e+.5,this.obor,this.lentera[this.gerbang],this.pendar,this.warna,a)}};async function lm(i,e,t=pn){let n=await e.isi(i);if(!n)throw new Error(`${i} belum terunduh`);let a=Xo(await Ko(n),i);return a.wrapS=pn,a.wrapT=t,a}var d_=(i,e)=>lm(i,e,xa);async function f_(i,e){let t=async u=>(await uh(u,e)).scene,[n,a,s,r,o,l]=await Promise.all([t(i.gerbang),t(i.benda),t(i.sarang),e.json(i.susunan),lm(i.tanah,e),lm(i.rumput,e)]);return{gerbang:n,benda:a,sarang:s,susunan:r,tanah:o,rumput:l,latar:{}}}var p_=14,vr=1.1,Q1=140,Ee=i=>i/1600,hm={hero:[84,200,"#2f4a80"],warga:[84,200,"#6d9a5b"],prajurit:[84,215,"#4f6f8f"],merangkak:[150,80,"#a08a3c"],jenderal:[130,290,"#7a3040"],prajurit_pedang:[84,215,"#4f6f8f"],warga_tombak:[84,200,"#6d9a5b"],jenderal_pedang:[130,290,"#7a3040"],jenderal_tombak:[130,290,"#7a3040"],warga_pemanah:[84,200,"#6d9a5b"],lentera:[130,315,"#c8743a"],ronin:[130,324,"#3a2f4a"],murid:[64,160,"#5f8fd0"],biksu:[70,214,"#b98a4a"],pemanah:[70,200,"#3f9a9a"],pesumo:[140,230,"#d08a5f"],raksasa:[210,345,"#d08a5f"],pandai_besi:[66,166,"#7a5a48"],murid_tempa:[68,170,"#d08a3f"],penyembuh:[70,214,"#6fae8a"],penunggang:[80,248,"#a8483c"],zirah_berat:[146,248,"#8f9aa8"],panglima:[170,296,"#c8a04a"],ronin_kecil:[100,251,"#4a3f6a"]},la="arwah",dm=[84,200,"#777777"],Pa={w:Ee(90),t:Ee(12)},wh=i=>Ee((hm[i]??dm)[1]),Ah=i=>wh(i==="merangkak"?"warga":i),Th=(i,e)=>e?.data.batang?e.data.batang*e.skala:wh(i)+Ee(16);function eE(i,e,t,n,a){let s=t.data.panah,r=i.musuh.find(d=>d.id===e.sasaran)?.x??e.x,o=n.get(e);if(!o){let d=(e.oleh==="penjaga"?i.penjaga:i.sekutu).find(f=>f.id===e.id)?.x??e.x;o={tengah:e.x,ujung:Math.max(e.x,Math.min(r,d+s.depan*t.skala))},n.set(e,o)}let l=r>o.tengah?Math.max(0,Math.min(1,(e.x-o.tengah)/(r-o.tengah))):1,u=Math.max(r,o.ujung)-o.ujung,c=s.tinggi*t.skala,h=(a??c)-c;return{x:o.ujung+u*l,y:c+h*l,panjang:s.panjang*t.skala,miring:h?Math.atan2(h,u):0}}function tE(i,e,t){let n=t.get(i)??i.x;return t.has(i)||t.set(i,n),i.x-e*Math.max(0,1-(n-i.x)/nE)}var nE=.1,um=Ee(83);function iE(i,e,t,n){let a=i.musuh.find(l=>l.id===e.sasaran)?.x,s=t.get(e);if(s||(s={tengah:e.x,ujung:e.x},t.set(e,s)),n===void 0||a===void 0||a===s.tengah)return{y:um,miring:0};let r=n-um,o=a-s.tengah;return{y:um+r*Math.max(0,Math.min(1,(e.x-s.tengah)/o)),miring:Math.atan(r/o)}}var fm=-.2,aE=.2;function g_(i){let{panjang:e,hero_maks:t}=i.data.unit.jalur,n=i.hero.x-.5,a=e+aE-1,s=t-.5-a;if(s<=0)return Math.max(fm,n);let r=Math.max(0,i.hero.x-(t-2*s));return Math.max(fm,Math.min(a,n-r*r/(4*s)))}var sE=-.15,b_=.06,rE=(i,e)=>{let t=Math.max(0,Math.min(1,(e-i)/b_));return sE*(1-t*t*(3-2*t))},m_=.05,x_=(i,e)=>{let t=g_(i);return e>=t+m_&&e<=Math.min(t+1-m_,i.data.unit.jalur.panjang-b_)},oa=i=>i*7%5*.008,oE=.01;function lE(i){let e=new Map,t=new Set;for(let[n,a]of i){if(!n.startsWith("sekutu")||a.hilang!==0)continue;let s=`${a.jenis}${oa(a.id)}`,r=e.get(s)??[];r.some(o=>Math.abs(o-a.x)<oE)?t.add(n):e.set(s,[...r,a.x])}return t}var kh=class{constructor(e,t){this.n=0;this.m=new Pe;this.putar=new Pe;this.c=new Ce;this.maks=e,this.mesh=new en(new va(1,1,1),t,e),this.mesh.instanceMatrix.setUsage(En),this.mesh.frustumCulled=!1}kosongkan(){this.n=0}isi(e,t,n,a,s,r,o,l=0){this.n>=this.maks||a<=0||s<=0||(this.m.makeScale(a,s,r),l&&this.m.premultiply(this.putar.makeRotationZ(l)),this.m.setPosition(e,t+s/2,n),this.mesh.setMatrixAt(this.n,this.m),this.mesh.setColorAt(this.n,this.c.set(o)),this.n++)}selesai(){this.mesh.count=this.n,this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0)}},cm=Ee(62),uE=1.5,pm=class{constructor(e,t){this.mesh=new Map;this.m=new Pe;let n=new $t(cm,cm);for(let a of Pc){let s=e.bitmap[Kt(a)];if(!s)continue;let r=Xo(s,Kt(a)),o=new en(n,new Ht({map:r,transparent:!0,alphaTest:.05,depthWrite:!1}),60);o.instanceMatrix.setUsage(En),o.frustumCulled=!1,o.renderOrder=2,o.count=0,o.visible=!1,this.mesh.set(a,o),t.add(o)}}kosongkan(){for(let e of this.mesh.values())e.count=0,e.visible=!1}hangatkan(e){for(let t of this.mesh.values())t.setMatrixAt(0,this.m.makeTranslation(0,0,0)),t.instanceMatrix.needsUpdate=!0,t.count=1,t.visible=!0;e(),this.kosongkan()}diDepanGelap(e){for(let t of this.mesh.values())t.renderOrder=e?2.6:2}isi(e,t){this.kosongkan();let n=e.data.unit.tick_per_detik;return e.jarahan.filter(a=>{if(!t(a.x)||a.sisa<uE*n&&!a.tertarik&&Math.floor(a.sisa/6)%2)return!1;let s=this.mesh.get(a.jenis);return s?(s.count>=60||(s.setMatrixAt(s.count++,this.m.makeTranslation(a.x,cm*.55+Math.abs(Math.sin((e.tick+a.id*17)/14))*Ee(10),.06+oa(a.id))),s.visible=!0,s.instanceMatrix.needsUpdate=!0),!1):!0})}},Eh=class{constructor(e,t){this.scene=new Xa;this.kamera=new Bt(20,2,.05,10);this.kameraAdegan=new Bt(zb,16/9,.02,10);this.adegan=null;this.jamTokoh=0;this.jamKamera=0;this.balok=new kh(400,new oo);this.polos=new kh(600,new Ht);this.langit=new ho("#ffffff","#8a93a5",1.9);this.matahari=new Za("#ffffff",2.2);this.tema=null;this.latarSiap=new Map;this.latar={};this.peraga=new Map;this.kolam=new Map;this.model={};this.awalMusuh=new WeakMap;this.awalPanah=new WeakMap;this.sisi=[0,0];this.heroArwah=null;this.pusaran=null;this.efekSenyap=new _r;this.tenang=!1;this.perender=e,this.aset=t,this.penjaga=e&&new Lc(e);let n=t.tataLetak.arena,a=n.h/n.w,s=(n.y+n.h-t.tataLetak.tanah_y)/n.w;this.kamera.aspect=n.w/n.h,this.kamera.fov=2*Math.atan(a/2/vr)*180/Math.PI,this.kamera.updateProjectionMatrix(),this.tengahY=a/2-s,this.scene.background=new Ce("#dfe5ee"),this.matahari.position.set(-.6,1.4,1.6),this.scene.add(this.langit,this.matahari,this.matahari.target),this.tanah=new ot(new $t(9,4),new Ht({color:"#aeb9c9"})),this.tanah.rotation.x=-Math.PI/2,this.tanah.position.set(2,-.001,-1.4),this.bayang=new en(new ao(.5,20).rotateX(-Math.PI/2),new Ht({color:"#10141d",transparent:!0,opacity:.28,depthWrite:!1}),200),this.bayang.frustumCulled=!1,this.bayang.instanceMatrix.setUsage(En),this.scene.add(this.tanah,this.balok.mesh,this.polos.mesh,this.bayang),this.jarahan=new pm(t,this.scene);for(let r of this.jarahan.mesh.values())this.penjaga?.kirim(r.material.map);for(let r of["latar.siang","latar.malam"]){let o=t.bitmap[r];if(!o)continue;let l=Xo(o,r);l.wrapS=pn,this.penjaga?.kirim(l);let u=1.6,c=(vr+u)/vr,h=new ot(new $t(c,c*a),new Ht({map:l,depthWrite:!1}));h.position.set(0,this.tengahY,-u),h.renderOrder=-1;let d=n.w/(o.width*n.h/o.height);l.repeat.x=d,this.latar[r]={mesh:h,tex:l,ulang:d},this.scene.add(h)}}pasangModel(e,t){this.model[e]=t,this.kirimTekstur(t.asal,t.data.berkas),t.data.warna&&this.hangatkan(t.asal),t.data.klip[xh]&&this.efekSenyap.siapkan(this.scene,(n,a)=>{a&&this.perender?.initTexture(a),this.hangatkan(n)})}hangatkan(e){this.perender?.compile(e,this.kamera,this.scene)}lepasModel(e,t=!1){let n=this.model[e];n&&(delete this.model[e],e==="hero"&&this.lepasArwah(),n.data.klip[xh]&&this.efekSenyap.buang(),this.buangSemua(n,t))}buangSemua(e,t){for(let[n,a]of this.peraga)a.model===e&&this.lepasPeraga(n,a);for(let n of this.kolam.get(e)??[])n.buang();this.kolam.delete(e),Jx(e,t)}lepasArwah(){this.heroArwah&&this.buangSemua(this.heroArwah,!0),this.heroArwah=null}modelTokoh(e,t,n){let a=this.model[t],s=ds(this.aset.daftar,la).data.suasana[la]?.hero;return!a||!s||!n||e!=="hero"?a:(this.heroArwah||(this.heroArwah=e_(a,s),this.hangatkan(this.heroArwah.asal)),this.heroArwah)}susunPusaran(e){if(!e.bonus){this.pusaran&&(this.pusaran.mesh.visible=!1);return}this.pusaran||(this.pusaran=new hh,this.scene.add(this.pusaran.mesh),this.hangatkan(this.pusaran.mesh)),this.pusaran.susun(e)}kosongkanKolam(){for(let e of this.kolam.values())for(let t of e)t.buang();this.kolam.clear()}pasangLatar(e,t){this.latarSiap.set(e,t),this.tema&&e in this.tema.data.suasana&&this.tema.pasangLatar(e,t),this.penjaga?.kirim(t)}lepasLatar(e){this.tema?.lepasLatar(e);let t=this.latarSiap.get(e);t&&lr(t),this.latarSiap.delete(e)}kirimTekstur(e,t=""){this.penjaga&&e.traverse(n=>{let a=n.material?.map;a&&this.penjaga.kirim(a,t||a.name||n.name||"medan")})}pasangTema(e,t,n){this.lepasTema();let a=new Sh(e,t,n,fm);a.objek.visible=!1,this.tema=a,this.scene.add(a.objek);for(let[s,r]of this.latarSiap)s in e.suasana&&a.pasangLatar(s,r);this.kirimTekstur(a.objek)}lepasTema(){this.tema?.buang(),this.tema=null}terangJalan(){let e=this.perender,t=this.tema,n=[...this.scene.children,...t.objek.children].filter(u=>u!==t.objek&&u!==t.jalan&&u.visible);for(let u of n)u.visible=!1;this.gambar();for(let u of n)u.visible=!0;let a=e.getContext(),s=a.drawingBufferWidth,r=a.drawingBufferHeight,o=new Uint8Array(s*4),l=255;for(let u of[-.22,-.1,.05]){let c=(new D(this.kamera.position.x,0,u).project(this.kamera).y+1)/2;if(c<=0||c>=1)continue;a.readPixels(0,Math.floor(c*r),s,1,a.RGBA,a.UNSIGNED_BYTE,o);let h=[];for(let d=0;d<s;d++)h.push(Math.max(o[d*4],o[d*4+1],o[d*4+2]));l=Math.min(l,h.sort((d,f)=>d-f)[s>>1])}return l}periksaJalan(e,t,n){let a=this.tema?.jalan.material?.map;if(!this.perender||!this.tema||!a)return null;if(this.susun(e,t,n),!this.tema.suasana){let c=[...this.latarSiap.keys()].find(h=>this.tema.punyaLatar(h));c&&this.tema.ganti(c)}this.tema.objek.visible=!0,this.tanah.visible=!1;for(let c of Object.values(this.latar))c.mesh.visible=!1;this.tema.hangatkan(()=>this.jarahan.hangatkan(()=>this.gambar()));let s=this.terangJalan(),r=this.penjaga.catatan.dikirimUlang,o=r.length;this.penjaga.periksa();let l=r.slice(o).some(c=>c.nama===a.name),u=l||s<p_?this.terangJalan():s;return u<p_&&!l&&console.warn(`Jalan hitam (terang ${u}), padahal teksturnya tidak kosong`),this.gambar(),{awal:s,akhir:u,dikirimUlang:l}}temaGelombang(e,t=!1){let n=t?la:al(this.aset.daftar.medan_gelombang,e);return!n||!this.tema||!(n in this.tema.data.suasana)||this.perender&&!this.tema.punyaLatar(n)?null:(this.tema.ganti(n),this.tema)}maju(e,t=e){this.tema?.efek.maju(e,t),this.efekSenyap.maju(t),this.jamKamera+=e,this.jamTokoh+=t}ukur(e,t,n){this.perender?.setPixelRatio(n),this.perender?.setSize(e,t,!1)}hemat(e,t){this.tema&&Object.assign(this.tema.efek,{hemat:e,cepat:t})}ukurTempur(e,t){let n=this.kamera,a=this.aset.tataLetak.arena;e&&t?(this.sisi=[(e.x-t.x)/e.w,(t.x+t.w-e.x-e.w)/e.w],n.setViewOffset(e.w,e.h,t.x-e.x,t.y-e.y,t.w,t.h)):n.view?.enabled&&(this.sisi=[0,0],n.aspect=a.w/a.h,n.clearViewOffset())}ukurAdegan(e,t,n,a){this.kameraAdegan.setViewOffset(e.w,e.h,-e.x,t-e.y,n,a)}sinari(e,t=1,n=1){let a=e.data.suasana[e.suasana].cahaya;this.langit.color.set(a.langit),this.langit.groundColor.set(a.tanah),this.langit.intensity=a.kuat_langit*t,this.matahari.color.set(a.matahari),this.matahari.intensity=a.kuat_matahari*n,this.matahari.position.set(...a.arah)}ambilPeraga(e,t){let n=this.peraga.get(e);return n&&n.model!==t&&(this.lepasPeraga(e,n),n=void 0),n||(n=this.kolam.get(t)?.pop()??new lh(t),this.peraga.set(e,n),this.scene.add(n.objek)),n}lepasPeraga(e,t){this.scene.remove(t.objek),this.peraga.delete(e),this.kolam.set(t.model,[...this.kolam.get(t.model)??[],t])}isiBayang(e){let t=new Pe;this.bayang.count=Math.min(200,e.length),e.slice(0,200).forEach(([n,a,s],r)=>this.bayang.setMatrixAt(r,t.makeScale(s,1,s*.45).setPosition(n,.001+r*1e-6,a))),this.bayang.instanceMatrix.needsUpdate=!0}terima(e){let t=e.kejadian.findIndex(c=>c.j==="gerakan_musuh"),n=e.kejadian[t];if(n?.j!=="gerakan_musuh")return;let a=e.musuh.find(c=>c.id===n.id)?.jenis??"",s=e.data.unit.musuh[a]?.gerakan?.[n.nama]?.jangkauan??0,r=new Map,o=(c,h,d,f)=>{!r.has(c)&&h<=n.x&&n.x-h<=s&&r.set(c,{x:h,y:d+Ee(8),damage:f})};for(let c of e.kejadian.slice(t+1))if(c.j==="hero_kena")o("hero",c.x,wh("hero")+Ee(16),c.damage);else if(c.j==="sekutu_kena"){let h=e.sekutu.find(d=>d.id===c.id)?.jenis??"";o(`sekutu${c.id}`,c.x,Th(h,this.model[h])+Pa.t,c.damage)}else if(c.j==="gerbang_kena"){let h=this.tema?.susunan.gerbang;o("gerbang",e.data.unit.jalur.gerbang,h?h.batang_y+Ee(18):Ee(388),c.damage)}let l=this.aset.tataLetak,u=this.tengahY+((l.tanah_y-Q1)/l.arena.w-this.tengahY)*(vr-_r.Z_ANGKA)/vr;this.efekSenyap.pukulan([...r.values()],u,[{x:n.x,y:Th(a,this.model[a])+Pa.t/2,w:Pa.w,h:Pa.t}])}susunAdegan(e,t,n=[],a=!1){this.efekSenyap.sembunyi();let s=Rc(e,n);this.adegan=e;let[r,o,l,u]=s.kamera,[c,h]=Fb(this.jamKamera);this.kameraAdegan.position.set(r+c,o+h,l),this.kameraAdegan.lookAt(r,u,0);let d=this.temaGelombang(t,a);this.pusaran&&(this.pusaran.mesh.visible=!1),this.tema&&(this.tema.objek.visible=d!==null),d&&(this.sinari(d,...s.terang),d.susunAdegan(s));for(let x of Object.values(this.latar))x.mesh.visible=!1;this.tanah.visible=!d,this.balok.kosongkan(),this.polos.kosongkan(),this.jarahan.kosongkan();let f=[],p=new Set;s.pemeran.forEach((x,g)=>{let m=this.modelTokoh(x.jenis,x.jenis,a),T=`adegan${g}`;if(f.push([x.x,x.z,Ah(x.jenis)*.6]),!m){let[v,S,b]=hm[x.jenis]??dm;x.klip==="mati"?this.balok.isi(x.x,0,x.z,Ee(v*2),Ee(50),.04,b):this.balok.isi(x.x,0,x.z,Ee(v),Ee(S),.045,b);return}let k=m.durasi[x.klip],w={klip:x.klip,t:x.klip==="mati"?k:(this.jamTokoh+g*.37)%k,lalu:null,campur:1};p.add(T),this.ambilPeraga(T,m).pasang({x:x.x,sudut:x.putar,hilang:0,atas:w,bawah:w},x.z)});for(let[x,g]of this.peraga)p.has(x)||this.lepasPeraga(x,g);this.balok.selesai(),this.polos.selesai(),this.isiBayang(f)}susun(e,t,n){this.adegan=null;let a=g_(e),s=this.efekSenyap.susun(t,a+.5,this.tenang),r=this.tenang&&this.efekSenyap.tampil?0:Math.max(n.guncang,s);this.jarahan.diDepanGelap(this.efekSenyap.tampil),this.kamera.position.set(a+.5+Ee((Math.random()-.5)*r),this.tengahY+Ee((Math.random()-.5)*r),vr);let o=this.temaGelombang(e.nomor,!!e.bonus);this.susunPusaran(e),this.tema&&(this.tema.objek.visible=o!==null),o&&(this.sinari(o),o.susun(a,e.gerbangHp,e.gerbangHpMaks,1+2*Math.max(...this.sisi)));let l=e.nomor%2?"latar.siang":"latar.malam";for(let[v,S]of Object.entries(this.latar))S.mesh.visible=!o&&v===l,S.mesh.position.x=a+.5,S.tex.offset.x=a*this.aset.tataLetak.latar.geser*S.ulang%1;this.tanah.visible=!o&&!this.latar[l];let u=this.balok,c=this.polos,h=e.data.unit;u.kosongkan(),c.kosongkan();let d=[],f=Ee(o?.data.suasana[o.suasana].tepi_batang??0),p=(v,S,b,_,R,E,I,U=0)=>{c.isi(v,S-U,b,_+2*U,R+2*U,.001,"#10141d");let P=_*Math.max(0,Math.min(1,E));c.isi(v-(_-P)/2,S+R*.15,b+.002,P,R*.7,.001,I)};if(this.tanah.visible)for(let v=0;v<=8;v++)c.isi(v*.5,0,-.06,Ee(6),5e-4,.2,"#c3ccd9");if(o){let v=o.susunan.gerbang;p(h.jalur.gerbang+v.x,v.batang_y,v.z,Ee(140),Ee(18),e.gerbangHp/e.gerbangHpMaks,"#e0a63a")}else u.isi(h.jalur.gerbang-Ee(40),0,-.05,Ee(60),Ee(330),.12,"#7b5a36"),p(h.jalur.gerbang-Ee(40),Ee(370),.03,Ee(140),Ee(18),e.gerbangHp/e.gerbangHpMaks,"#e0a63a");o||u.isi(h.jalur.panjang+Ee(25),0,-.08,Ee(50),Ee(300),.16,"#5b4a8a");let x=(v,S)=>oa(v)+(o?rE(S,h.jalur.panjang):0),g=v=>t.aktor.get(`musuh${v}`)?.naik??0,m=v=>v>a-.15-this.sisi[0]&&v<a+1.15+this.sisi[1],T=(v,S,b,_,R,E,I,U)=>{if(!m(_))return;let P=v==="hero"?.045:v.startsWith("musuh")?x(b,_):oa(b),[B,j,q]=hm[S]??dm;if(!this.model[S]||!t.aktor.has(v)){let G=E?Math.min(1,I/20):1;E?u.isi(_,0,P,Ee(B*2)*G,Ee(50)*G,.04*G,U??q):u.isi(_,0,P,Ee(B),Ee(j),.045,U??q),!E&&v==="hero"&&u.isi(_+R*Ee(150)/2,Ee(120),P+.03,Ee(150),Ee(14),.01,"#10141d"),E||d.push([_,P,Ee(B)*1.4])}};for(let v of this.jarahan.isi(e,m))u.isi(v.x,0,.06,Ee(34),Ee(34),.02,"#ffd24a");for(let v of e.musuh)T(`musuh${v.id}`,v.jenis,v.id,v.x,-1,!ht(v),v.sisa,v.keadaan==="terpental"?"#ffffff":v.keadaan==="serang"?"#c2543d":void 0),ht(v)&&v.hp<v.hpMaks&&m(v.x)&&p(v.x,Th(v.jenis,this.model[v.jenis])+g(v.id),x(v.id,v.x)+.05,Pa.w,Pa.t,v.hp/v.hpMaks,"#d64545",f);for(let v of e.sekutu)T(`sekutu${v.id}`,v.jenis,v.id,v.x,1,!ht(v),v.sisa),ht(v)&&v.keadaan==="serang"&&!this.model[v.jenis]&&m(v.x)&&u.isi(v.x+Ee(40),wh(v.jenis)*.6,oa(v.id)+.03,Ee(80),Ee(12),.01,"#10141d"),ht(v)&&v.hp<v.hpMaks&&m(v.x)&&p(v.x,Th(v.jenis,this.model[v.jenis]),oa(v.id)+.05,Pa.w,Pa.t,v.hp/v.hpMaks,"#3f9d5a");for(let v of e.panah){let S=v.oleh!=="hero"?this.model.pemanah:void 0,b=this.model[e.musuh.find(R=>R.id===v.sasaran)?.jenis??""],_=b?.data.tengah&&b.data.tengah*b.skala+g(v.sasaran);if(S?.data.panah){let R=eE(e,v,S,this.awalPanah,_);c.isi(R.x-R.panjang/2*Math.cos(R.miring),R.y-R.panjang/2*Math.sin(R.miring)-Ee(3),oa(v.id)+.03,R.panjang,Ee(6),.004,"#10141d",R.miring);continue}if(v.oleh==="hero"){let R=iE(e,v,this.awalPanah,_);c.isi(v.x,R.y-Ee(3),.03,Ee(50),Ee(6),.004,"#10141d",R.miring);continue}c.isi(v.x,Ee(122),.03,Ee(50),Ee(6),.004,"#10141d")}for(let v of e.panahMusuh){let S=this.model.warga_pemanah,b=S?.data.panah,_=tE(v,b?b.depan*S.skala:0,this.awalMusuh);if(!m(_))continue;let R=b?b.panjang*S.skala:Ee(50);c.isi(_+R/2,(b?b.tinggi*S.skala:Ee(122))-Ee(3),oa(v.id)+.03,R,Ee(6),.004,"#10141d")}if(!this.model.pemanah)for(let v of e.penjaga)T(`penjaga${v.id}`,"pemanah",v.id,v.x,1,!1,0);T("hero","hero",0,e.hero.x,e.hero.hadap,e.hero.keadaan==="mati",45);let k=new Set,w=lE(t.aktor);for(let[v,S]of t.aktor){let b=this.modelTokoh(v,S.jenis,!!e.bonus);if(!b||!m(S.x)||w.has(v))continue;k.add(v);let _=this.ambilPeraga(v,b),R=v==="hero"?.045:v.startsWith("musuh")?x(S.id,S.x):oa(S.id);_.pasang(S,R),S.hilang===0&&d.push([S.x,R,Ah(S.jenis)*.6])}for(let[v,S]of this.peraga)k.has(v)||this.lepasPeraga(v,S);for(let v of n.partikel){let S=Ee(v.ukuran)*(v.sisa/v.umur);c.isi(v.x,Ee(v.y),.07,S,S,S,v.warna)}u.selesai(),c.selesai(),this.isiBayang(d)}gambar(){this.perender?.render(this.scene,this.adegan?this.kameraAdegan:this.kamera)}beban(){let e=this.perender?.info.render;return{segitiga:e?.triangles??0,panggilan:e?.calls??0,tokoh:this.peraga.size}}objekTokoh(e){return this.peraga.get(e)}};var Rh={x:250,y:112,w:475,h:675},cE={x:840,y:170,w:620,h:540},Ch={x:562,y:70,w:475,h:675},Ui={odds:{x:896,y:540,w:210,h:124,sela:4},buka:{x:1124,y:540,w:280,h:124,sela:4},kembali:{x:18,y:754,w:200,h:124,sela:6},lanjut:{x:665,y:764,w:270,h:124,sela:4},tutup:{x:1094,y:723,w:210,h:124,sela:4}},hE={x:260,y:25,w:1080,h:850},sl={lebar:277,tengah:292},fs={tengah:540,tinggi:88,lebar:425,ukuran:50},dE={x:0,y:-393,w:1600,h:1600},ua=Ch.x-Rh.x,__=3.4,mm=2.55,fE=1.4,pE=[[1.25,"pack_buka"],[2.25,"kartu"]],Bi=(i,e=0,t=0)=>`translate(${i}px, ${e}px) rotate(${t}deg)`,v_=[{transform:Bi(0)},{transform:Bi(ua)}],y_="cubic-bezier(.3, 0, .2, 1)",M_=[{transform:Bi(ua)},{offset:.25,transform:Bi(ua-8,-4,-1.6)},{offset:.75,transform:Bi(ua+8,-4,1.6)},{transform:Bi(ua)}],mE=[["kertas",0,.3,"ease",[{transform:"none",opacity:1},{transform:"translateX(240px)",opacity:0}]],["badan",0,.45,y_,v_],["tutup",0,.45,y_,v_],["badan",.55,.13,"linear",M_,5],["tutup",.55,.13,"linear",M_,5],["tutup",1.25,.55,"ease-in",[{transform:Bi(ua),opacity:1},{transform:Bi(ua+108,-760,38),opacity:0}]],["badan",1.55,.5,"ease-in",[{transform:Bi(ua)},{transform:Bi(ua,820)}]],["kartu",fE,.55,"cubic-bezier(.2, .8, .3, 1)",[{opacity:0,transform:"translateY(90px) scale(.8)"},{offset:.12,opacity:1},{opacity:1,transform:"none"}]],["balik",2.25,.6,"cubic-bezier(.4, 0, .2, 1)",[{transform:"rotateY(180deg) scale(1)"},{offset:.5,transform:"rotateY(90deg) scale(1.06)"},{transform:"rotateY(0deg) scale(1)"}]],["sinar",2.45,.5,"ease",[{opacity:0},{opacity:1}]],["label",2.7,.35,"cubic-bezier(.2, 1.6, .4, 1)",[{opacity:0,transform:"scale(1.7)"},{opacity:1,transform:"none"}]]],Ph=class{constructor(e){this.s=null;this.acak=yn(1);this.tahap="beli";this.detik=0;this.terdengar=0;this.kartu=null;this.lembar=!1;this.gratis=!1;this.alur=!1;this.gerak=[];this.a=e,this.e=Me(e.panggung,"penuh lain pack-layar"),this.e.hidden=!0}buka(){let{a:e,e:t}=this;this.acak=yn(e.seed()),this.alur=e.kampanye().packBonus===!0,t.replaceChildren();let n=Xt(Me(t,"sinar"),dE);Me(n,"sinar-isi");let a=St(t,e.gambar("badan"),Rh,"kantong","kantong"),s=Xt(Me(t,"kartu-pack","kartu"),Ch),r=Me(s,"balik"),o=St(r,e.gambar("belakang"),null,"gambar belakang"),l=Me(r,"muka-kartu depan"),u=St(t,e.gambar("tutup"),Rh,"kantong tutup-kantong","tutup"),c=Me(t,"label-kartu","label"),h=Jo(e,t,"koin",24),d=Jo(e,t,"emas",94),f=Xt(Me(t,"kertas-p8 info","kertas"),cE);Me(f,"judul-lembar").textContent="Booster Pack";let p=Me(f,"kalimat"),x=ti(e,t,"odds",Ui.odds,"Odds"),g=ti(e,t,"kembali",Ui.kembali,"Back"),m=ti(e,t,"lanjut",Ui.lanjut,"Continue");this.s={badan:a,tutup:u,kartu:s,balik:r,belakang:o,muka:l,sinar:n,label:c,kertas:f,kalimat:p,tombol:x,odds:x,kembali:g,lanjut:m,lembar:x,koin:h,emas:d},this.keBeli(),t.hidden=!1}tutup(){this.hentikan(),this.s=null,this.e.replaceChildren(),this.e.hidden=!0}hentikan(){for(let e of this.gerak)e.cancel();this.gerak=[]}keBeli(){let{a:e,e:t}=this,n=this.s;this.hentikan(),this.tahap="beli",this.detik=0,this.kartu=null,this.lembar=!1,this.gratis=dr(e.kampanye()),n.muka.replaceChildren(),t.dataset.jenis="",n.kalimat.replaceChildren();for(let a of this.gratis?["1 common card inside.","From the spirit wave."]:["1 card inside.",`${this.persen(Zo(e.unit.booster.jenis,"langka"))} chance of a rare card.`])Me(n.kalimat,"teks").textContent=a;n.tombol!==n.odds&&(n.tombol.remove(),n.lembar.remove()),n.tombol=ti(e,t,"buka",Ui.buka,this.gratis?"Free":"Open",this.gratis?null:e.unit.booster.harga),n.tombol.setAttribute("aria-label",this.gratis?"Open the free pack":`Open for ${e.unit.booster.harga} gold`),n.lembar=this.buatLembar(),this.segar()}persen(e){return`${Number(e.toFixed(1))}%`}buatLembar(){let{a:e}=this,t=e.unit.booster,n=op(e,this.e,hE,Ui.tutup,"Card odds"),a=n.closest(".lembar-p8");a.hidden=!0,a.classList.toggle("gratis",this.gratis);let s=this.gratis?["biasa"]:["biasa","langka"],r={biasa:"Common",langka:"Rare"},o=Me(n,"baris-lembar kepala");for(let u of s){let c=Me(o,"","","span");c.dataset.jenis=u,c.textContent=this.gratis?r[u]:`${r[u]}, ${this.persen(Zo(t.jenis,u))}`}Me(o,"","","span");let l=hp(e.unit);for(let u in l){let c=Me(n,"baris-lembar");c.dataset.baris=u;for(let d of s){let f=Me(c,"","","span");f.dataset.jenis=d,f.textContent=Yo(u,t.isi[u][d])}let h=Me(c,"","","span");h.dataset.persen="",h.textContent=this.persen(Zo(l,u))}return a}bukaKartu(){let{a:e}=this,t=this.s,n=Mx(e.unit,e.kampanye(),this.acak);if(!n){e.bunyi("tolak");return}e.bunyi("tombol"),e.simpan(),this.kartu=n,this.tahap="buka",this.detik=this.terdengar=0,this.e.dataset.jenis=n.jenis,St(t.muka,e.gambar(n.jenis),null,"gambar"),St(t.muka,ka(e,n.kunci),{x:(Ch.w-sl.lebar)/2,y:sl.tengah-sl.lebar/2,w:sl.lebar,h:sl.lebar},"ikon-kartu","ikon");let a=Xt(Me(t.muka,"nama-kartu","nama"),{x:(Ch.w-fs.lebar)/2,y:fs.tengah-fs.tinggi/2,w:fs.lebar,h:fs.tinggi});if(hr(a,Yo(n.kunci,n.jumlah),fs.lebar-40,fs.ukuran),sp(t.label,n.jenis==="langka"?"Rare":"Common"),e.tenang()){this.selesaikan();return}this.gerak=mE.map(([s,r,o,l,u,c])=>{let h=t[s].animate(u.map(d=>({...d,easing:l})),{delay:r*1e3,duration:o*1e3,iterations:c??1,fill:r===0||!["badan","tutup"].includes(s)?"both":"forwards"});return h.pause(),h.currentTime=0,h}),this.segar()}bunyikan(e=!1){let t=[...pE,[mm,this.kartu.jenis==="langka"?"kartu_langka":"hadiah"]];for(e&&this.terdengar<t.length&&(this.terdengar=t.length-1);this.terdengar<t.length&&(e||this.detik>=t[this.terdengar][0]);this.terdengar++)this.a.bunyi(t[this.terdengar][1])}selesaikan(){this.bunyikan(!0),this.hentikan(),this.tahap="selesai",this.detik=__,this.segar()}maju(e){if(this.s&&this.tahap==="buka")if(this.detik+=e,this.detik>=__)this.selesaikan();else{this.bunyikan();for(let t of this.gerak)t.currentTime=this.detik*1e3;this.segar()}}segar(){let{a:e,tahap:t}=this,n=this.s,a=e.kampanye(),s=t==="beli",r=t==="selesai";this.e.dataset.tahap!==t&&(this.e.dataset.tahap=t);let o=this.kartu,l=c=>o&&o.kunci===c&&t==="buka"&&this.detik<mm?o.jumlah:0;n.koin(a.koin-l("koin")),n.emas((a.barang.emas??0)-l("emas"));for(let c of[n.odds,n.tombol,n.kembali])Cn(c,s);Cn(n.kertas,s||t==="buka"&&this.detik<.3);for(let c of[n.badan,n.tutup])Cn(c,!r);for(let c of[n.kartu,n.label,n.sinar])Cn(c,!s);let u=r||this.detik>=mm;Cn(n.muka,u),Cn(n.belakang,!u),Cn(n.lanjut,r),Cn(n.lembar,this.lembar),s&&Kc(n.tombol,!el(e.unit,a))}tekan(e,t,n){if(this.s){if(this.lembar){je(Ui.tutup,t,n)&&this.bukaLembar(!1);return}if(this.tahap==="buka"){this.selesaikan();return}if(this.tahap==="selesai"){je(Ui.lanjut,t,n)&&this.lanjutkan();return}je(Ui.kembali,t,n)?this.kembali():je(Ui.odds,t,n)?this.bukaLembar(!0):(je(Ui.buka,t,n)||je(Rh,t,n))&&this.bukaKartu()}}geser(){}lepas(){}lepasSemua(){}tuts(e,t){if(!t||!this.s)return;let n=e==="Enter"||e==="Space",a=e==="Escape";!n&&!a||(this.lembar?this.bukaLembar(!1):this.tahap==="buka"?this.selesaikan():this.tahap==="selesai"?this.lanjutkan():a?this.kembali():this.bukaKartu())}kembali(){this.a.bunyi("kembali"),this.a.keluar()}bukaLembar(e){this.a.bunyi(e?"tombol":"kembali"),this.lembar=e,this.segar()}lanjutkan(){this.a.bunyi("tombol"),this.alur?this.a.keluar():this.keBeli()}keadaan(){return{tahap:this.tahap,detik:this.detik,kartu:this.kartu,gratis:this.gratis,lembar:this.lembar}}};var S_=()=>"serviceWorker"in navigator,gE=5e3,bE=250,xE=3e3,gm=i=>new Promise(e=>{let t=new MessageChannel,n=setTimeout(()=>e({versi:"",lengkap:!1}),gE);t.port1.onmessage=a=>{clearTimeout(n),e(a.data)},i.postMessage({j:"periksa"},[t.port2])});async function T_(){if(!S_()||!navigator.serviceWorker.controller)return!1;let i=(await navigator.serviceWorker.getRegistration())?.waiting;if(!i||!(await gm(i)).lengkap)return!1;let e=new Promise(t=>{navigator.serviceWorker.addEventListener("controllerchange",()=>t(!0),{once:!0})});return i.postMessage({j:"ganti"}),Promise.race([e,ls(xE).then(()=>!1)])}async function w_(i){if(!S_())return null;let e=await navigator.serviceWorker.register("./sw.js",{updateViaCache:"none"});for(;;){if(e.active&&(await gm(e.active)).lengkap)return navigator.onLine&&e.update().catch(()=>{}),!0;if(e.waiting){if((await gm(e.waiting)).versi!==i)return!1;e.waiting.postMessage({j:"ganti"})}else if(!e.installing)return!1;await ls(bE)}}var A_=i=>Promise.race([ls(i),new Promise(e=>{addEventListener("online",()=>e(),{once:!0})})]),k_=()=>{try{navigator.storage?.persist?.().catch(()=>{})}catch{}};var ca="latar:",ii=i=>i==="medan"||i==="medan:gerhana",Ih=i=>ii(i)||i.startsWith(ca),Lh=class{constructor(e,t,n,a,s){this.model={};this.galatModel=[];this.galatMedan=[];this.jadi=new Set;this.gagal=new Set;this.jalan=new Map;this.pakai=new Set;this.glb=new Map;this.daftar=e,this.gudang=t,this.medan=n,this.lakon=a,this.jalur=s}berkas(e){if(ii(e)){let t=this.dataMedan(e);return[t.gerbang,t.benda,t.sarang,t.susunan,t.tanah,t.rumput]}return[e.startsWith(ca)?this.berkasLatar(e):this.daftar.model[e].berkas]}dataMedan(e){return e==="medan"?this.daftar.medan:this.daftar.medan_gerhana}berkasLatar(e){let t=e.slice(ca.length);return ds(this.daftar,t).data.suasana[t].latar}selesai(e){return this.jadi.has(e)||this.gagal.has(e)&&!this.berkas(e).every(t=>this.gudang.punya(t))}saring(e){return[...new Set(e)].filter(t=>Ih(t)||this.daftar.model[t]&&this.daftar.model[t].diunduh!==!1)}siap(e){return this.saring(e).every(t=>this.selesai(t))}get sibuk(){return this.jalan.size>0}async muat(e){let t=this.saring(e),n=t.find(ii);n&&this.lepasMedanLain(n);for(let a of t)this.pakai.add(a);await Promise.all(t.filter(a=>!this.selesai(a)).map(a=>{let s=this.jalan.get(a);return s||(s=this.satu(a).finally(()=>this.jalan.delete(a)),this.jalan.set(a,s)),s}))}lepasMedanLain(e){let t=n=>ii(n)?n!==e:n.startsWith(ca)&&ds(this.daftar,n.slice(ca.length)).isi!==e;for(let n of[...this.pakai])t(n)&&this.pakai.delete(n);for(let n of[...this.jadi])t(n)&&this.lepas(n)}async satu(e){this.gagal.delete(e);try{if(ii(e)){let t=this.dataMedan(e),n=await f_(t,this.gudang);if(!this.pakai.has(e)){for(let a of[n.tanah,n.rumput])a&&lr(a);return}this.medan.pasangTema(t,n,this.jalur)}else if(e.startsWith(ca))this.medan.pasangLatar(e.slice(ca.length),await d_(this.berkasLatar(e),this.gudang));else{let t=this.daftar.model[e],n=await this.bacaModel(e);this.model[e]=n,this.medan.pasangModel(e,n),this.lakon.pasang(e,{klip:t.klip,langkah:n.langkah,puncak:n.puncak,melayang:n.melayang})}this.jadi.add(e),this.pakai.has(e)||this.lepas(e)}catch(t){this.gagal.add(e),(Ih(e)?this.galatMedan:this.galatModel).push(String(t)),console.warn(`${e} tidak bisa dimuat`,t)}}async bacaModel(e){let t=this.daftar.model[e],n=this.glb.get(t.berkas);n||this.glb.set(t.berkas,n={isi:uh(t.berkas,this.gudang),pemakai:new Set}),n.pemakai.add(e);try{let a=await n.isi;return Zx(t.warna?{scene:ch(a.scene,t.warna),animations:a.animations}:a,t,Ah(e))}catch(a){throw this.lepasGlb(e),a}}lepasGlb(e){let t=this.daftar.model[e].berkas,n=this.glb.get(t);return n?.pemakai.delete(e),n?.pemakai.size?!0:(this.glb.delete(t),!1)}buang(e){let t=this.saring(e);this.pakai=new Set(t.some(ii)?t:[...t,...[...this.pakai].filter(ii)]);for(let n of[...this.jadi])this.pakai.has(n)||this.lepas(n);this.medan.kosongkanKolam()}lepas(e){if(this.jadi.delete(e),ii(e)){this.medan.lepasTema();return}if(e.startsWith(ca)){this.medan.lepasLatar(e.slice(ca.length));return}this.medan.lepasModel(e,this.lepasGlb(e)),delete this.model[e]}};var E_="game-samurai.kemajuan.v1",_E=2,bm={murid:2,pemanah:4,pesumo:6},rl=(i,e,t)=>Number.isInteger(i)&&i>=e&&i<=t;function vE(i,e,t){let n=i.unit,a={};if(!e.barang||typeof e.barang!="object"){ei(a,n.barang_awal);for(let s=1;s<t;s++)ei(a,Vf(n,s));return a}for(let s of n.barang)rl(e.barang[s],1,1e9)&&(a[s]=e.barang[s]);return a}function yE(i,e,t){let n=i.unit.sekutu,a=(e.versi??1)<2?Object.keys(bm).filter(s=>bm[s]<=t):Array.isArray(e.warisan)?e.warisan:[];return Object.keys(n).filter(s=>n[s].buka>t&&a.includes(s))}function ME(i,e,t,n,a){let s=i.unit,r=sr(s,t,a),o={...Hf(s,t),sekutu:r.slice(0,s.slot.sekutu)},l=e.pilihan;if(!l||typeof l!="object")return o;let u=c=>(e.versi??1)<2&&!(bm[c]<=t);return Array.isArray(l.sekutu)&&(o.sekutu=r.filter(c=>l.sekutu.includes(c)||u(c)).slice(0,s.slot.sekutu)),Array.isArray(l.kemampuan)&&(o.kemampuan=rr(s,t).filter(c=>l.kemampuan.includes(c)).slice(0,s.slot.kemampuan)),typeof l.jimat=="string"&&Object.keys(s.jimat).includes(l.jimat)&&n[l.jimat]>0&&(o.jimat=l.jimat),o}function R_(i){let e=Fo(i.unit);try{let t=JSON.parse(localStorage.getItem(E_)??"null");if(!t||!rl(t.gelombang,1,i.gelombang.gelombang.length+1)||!rl(t.koin,0,1e9))return e;let n={};for(let h of i.unit.upgrade){let d=t.level?.[h.kunci];if(d!==void 0){if(!rl(d,0,99))return e;d>=h.level&&(n[h.kunci]=Math.max(n[h.kunci]??1,h.level))}}let a=vE(i,t,t.gelombang),s=yE(i,t,t.gelombang),r=t.bonus&&t.bonus===Ec(i.unit,t.gelombang-1)?{bonus:t.bonus}:{},o=t.tamat===!0&&!t.bonus&&t.gelombang>i.gelombang.gelombang.length?{tamat:!0}:{},l=Ub(i.unit,t.harian)?{harian:{tanggal:t.harian.tanggal,hari:t.harian.hari}}:{},u=t.packBonus===!0&&!t.bonus&&a.booster_pack?{packBonus:!0}:{},c={gelombang:t.gelombang,koin:t.koin,level:n,barang:a,pilihan:ME(i,t,t.gelombang,a,s),warisan:s,...r,...o,...l,...u,...t.terbangDibaca===!0?{terbangDibaca:!0}:{}};return rl(t.bolaBergerak,1,1e4)&&(c.bolaBergerak=t.bolaBergerak,Gc(c)),c}catch{return e}}function C_(i){try{return localStorage.setItem(E_,JSON.stringify({...i,versi:_E})),!0}catch{return!1}}var P_="game-samurai.suara.v1",SE={musik:6,efek:8},TE=70,wE={zombie_muncul:3500,zombie_mati:220,sekutu_kena_musuh:160,sekutu_terluka:400,gerbang_kena:250,hero_kena:200,penjaga_lepas:250,tempa:500,pulih:900,jatuh:120,paku:60},AE=16,I_=new Set(["spanduk","spanduk_bos","spanduk_gelombang","terbang","menang","kalah","revive","genting","tebasan_angin","panggil_petir","panggilan_suci","pusaran_angin","ancang_senyap","tebas_senyap"]),xm=.1,kE=24,L_=new Set(["ronin","jenderal","jenderal_pedang","jenderal_tombak"]),EE=new Set(["sushi","piring_sushi"]),N_=i=>(Math.max(0,Math.min(10,i))/10)**1.6,Nh=class{constructor(e){this.ctx=null;this.keMusik=null;this.keEfek=null;this.data=null;this.efek=null;this.geser=0;this.memuatEfek=!1;this.lagu=new Map;this.mau=null;this.berikut=null;this.kini=null;this.akhir=new Map;this.urut=new Map;this.aktif=new Set;this.tebasTerakhir=-1e9;this.simLalu=null;this.tersembunyi=!1;this.hitung={};this.gudang=e,this.keras={...SE};try{let t=JSON.parse(localStorage.getItem(P_)??"null");for(let n of["musik","efek"]){let a=t?.[n];Number.isInteger(a)&&a>=0&&a<=10&&(this.keras[n]=a)}}catch{}}siapkan(e){this.data=e,this.ctx&&this.mulaiMuat()}atur(e,t){this.keras[e]=Math.max(0,Math.min(10,Math.round(t)));try{localStorage.setItem(P_,JSON.stringify(this.keras))}catch{}this.pasangKeras()}pasangKeras(){let e=this.ctx;e&&(this.keMusik.gain.setTargetAtTime(N_(this.keras.musik)*1.25,e.currentTime,.03),this.keEfek.gain.setTargetAtTime(N_(this.keras.efek)*1.1,e.currentTime,.03))}buka(){try{if(!this.ctx){let e=this.ctx=new AudioContext,t=e.createDynamicsCompressor();t.threshold.value=-10,t.ratio.value=5,t.attack.value=.003,t.release.value=.18,t.connect(e.destination),this.keMusik=e.createGain(),this.keEfek=e.createGain(),this.keMusik.gain.value=this.keEfek.gain.value=0,this.keMusik.connect(t),this.keEfek.connect(t),this.pasangKeras(),this.mulaiMuat()}this.ctx.state!=="running"&&!this.tersembunyi&&this.ctx.resume().catch(()=>{})}catch{this.ctx=null}}sembunyi(e){this.tersembunyi=e;let t=this.ctx;t&&(e?t.suspend():t.resume()).catch(()=>{})}mulaiMuat(){this.muatEfek(),this.pasangLagu()}async urai(e){try{let t=await this.gudang.isi(e);return t&&this.ctx?await this.ctx.decodeAudioData(await t.arrayBuffer()):null}catch(t){return console.warn(`Suara tidak bisa dimuat: ${e}`,t),null}}async muatEfek(){if(!this.data||this.efek||this.memuatEfek)return;this.memuatEfek=!0;let e=await this.urai(this.data.efek);if(this.memuatEfek=!1,!e)return;let t=e.getChannelData(0),n=Math.min(t.length,Math.round((this.data.tanda+.12)*e.sampleRate)),a=0;for(;a<n&&Math.abs(t[a])<.25;)a++;this.geser=a<n?a/e.sampleRate-this.data.tanda:0,this.efek=e}bunyi(e,t=0){let n=this.ctx,a=this.data?.potong[e];if(!n||n.state!=="running"||!this.efek||!a||!this.keras.efek)return;let s=performance.now()+t*1e3;if(s-(this.akhir.get(e)??-1e9)<(wE[e]??TE)||this.aktif.size>=AE&&!I_.has(e))return;this.akhir.set(e,s);let r=a.length,o=((this.urut.get(e)??-1)+1+(r>2&&Math.random()<.5?1:0))%r;this.urut.set(e,o);let l=n.createBufferSource(),u=n.createGain();l.buffer=this.efek,I_.has(e)||(l.playbackRate.value=1+(Math.random()-.5)*.06),l.connect(u).connect(this.keEfek);let c={nama:e,s:l,g:u};this.aktif.add(c),l.onended=()=>{this.aktif.delete(c),l.disconnect(),u.disconnect()},l.start(n.currentTime+t,Math.max(0,a[o][0]+this.geser),a[o][1]+.02),this.hitung[e]=(this.hitung[e]??0)+1}hentikan(e){let t=this.ctx;if(t)for(let n of this.aktif)n.nama===e&&(n.g.gain.setTargetAtTime(0,t.currentTime,.03),n.s.stop(t.currentTime+.2))}musik(e,t=null){e===this.mau&&t===this.berikut||(this.mau=e,this.berikut=t,this.pasangLagu())}ambilLagu(e){let t=this.lagu.get(e);return t||(t=this.urai(this.data.musik[e].berkas).then(n=>(n||this.lagu.delete(e),n)),this.lagu.set(e,t)),t}pasangLagu(){let e=this.ctx;if(!e||!this.data)return;let{mau:t,berikut:n}=this;for(let a of[...this.lagu.keys()])a!==t&&a!==n&&this.lagu.delete(a);if(this.kini?.nama!==t&&this.kini){let{s:a,g:s}=this.kini;s.gain.setTargetAtTime(0,e.currentTime,.15),a.stop(e.currentTime+.8),this.kini=null}t&&t in this.data.musik&&!this.kini&&this.ambilLagu(t).then(a=>{if(!a||this.mau!==t||this.kini||!this.ctx)return;let s=e.createBufferSource(),r=e.createGain();s.buffer=a,s.loop=!0,s.loopStart=xm,s.loopEnd=xm+this.data.musik[t].putaran,r.gain.setValueAtTime(0,e.currentTime),r.gain.linearRampToValueAtTime(1,e.currentTime+.08),s.connect(r).connect(this.keMusik),s.onended=()=>{s.disconnect(),r.disconnect()},s.start(0,xm),this.kini={nama:t,s,g:r}}),n&&n in this.data.musik&&this.ambilLagu(n)}terima(e){e!==this.simLalu&&(this.simLalu=e,this.tebasTerakhir=-1e9);for(let t of e.musuh)t.gerakan&&Tb(e,t)===0&&this.bunyi("ancang_senyap");for(let t of e.kejadian){t.j==="tebas"&&(this.tebasTerakhir=e.tick);let n=this.nama(e,t);(n==="tebas_senyap"||n==="raksasa_mati")&&this.hentikan("ancang_senyap"),n&&this.bunyi(n,t.j==="selesai"?.3:0)}}nama(e,t){switch(t.j){case"tebas":case"panah_lepas":case"penjaga_lepas":case"musuh_memanah":case"genting":case"jatuh":case"hilang":case"hero_kena":case"gerbang_kena":case"panggil":case"sekutu_mati":case"tempa":case"pulih":case"naik_poin":case"beli":case"revive":return t.j;case"muncul":return L_.has(t.jenis)?"raksasa_muncul":"zombie_muncul";case"mati":return L_.has(t.jenis)?"raksasa_mati":"zombie_mati";case"kena":return t.oleh==="sekutu"?"sekutu_kena_musuh":t.oleh==="penjaga"?"panah_kena":t.oleh!=="hero"?null:t.kritis?"kritis":e.tick-this.tebasTerakhir<=kE?"kena":"panah_kena";case"ambil":return t.jenis==="koin"||t.benda==="koin"||t.benda==="emas"?"ambil_koin":"ambil_barang";case"sekutu_kena":return"sekutu_terluka";case"gerakan_musuh":return"tebas_senyap";case"kemampuan":return t.nama;case"spanduk":return t.nama==="Boss"?"spanduk_bos":t.nama?"spanduk":null;case"pakai":return t.benda==="revive"?null:EE.has(t.benda)?"makan":"minum";case"selesai":return t.hasil==="menang"?"menang":"kalah";default:return null}}keadaan(){return{ada:this.ctx!==null,jalan:this.ctx?.state??null,efek:this.efek!==null,geser:this.geser,lagu:this.kini?.nama??null,mau:this.mau,tersimpan:[...this.lagu.keys()],aktif:this.aktif.size,keras:{...this.keras},hitung:{...this.hitung}}}};var ol=["sekutu","kemampuan","jimat"],RE={sekutu:"Allies",kemampuan:"Skills",jimat:"Charm"},CE={sekutu:"Tap an ally to add or remove it",kemampuan:"Tap a skill to add or remove it",jimat:"A charm lasts one wave and is then used up"},PE={warga:"Rotten Villager",prajurit:"Undead Soldier",merangkak:"Crawler",ronin:"The First Ronin",ronin_kecil:"Lesser Ronin",jenderal:"Undead General",prajurit_pedang:"Undead Swordsman",warga_tombak:"Rotten Spearman",warga_pemanah:"Rotten Archer",lentera:"Hollow Lantern",jenderal_pedang:"General of Blades",jenderal_tombak:"General of Spears"},IE=i=>PE[i]??i;function LE(i,e){let t=i.jimat[e];return t?t.peluang_kritis?`${Math.round(t.peluang_kritis*100)}% chance to deal ${i.kritis.kali}x damage`:t.kali_jarahan?`Enemies drop ${t.kali_jarahan}x more loot`:t.jangkauan_tarik?"Nearby loot flies to you":t.kali_laju_sekutu?`Allies move ${t.kali_laju_sekutu}x faster`:t.raksasa?"A giant fights at your side":`Enemies deal ${Math.round((t.kali_serangan_musuh??1)*100)}% damage`:"No charm chosen"}var _m=(i,e)=>({x:i.x+e*(i.w+i.jarak),y:i.y,w:i.w,h:i.h});function D_(i,e,t,n){let a=i.unit,s=t.siap,r=e.pilihan,o=Object.keys(a.jimat),l=d=>d in a.jimat?Mn(d):t.tombol.find(f=>f.aksi===d)?.label??d,u={sekutu:sr(a,e.gelombang,e.warisan),kemampuan:rr(a,e.gelombang),jimat:o.filter(d=>(e.barang[d]??0)>0)},c={sekutu:r.sekutu,kemampuan:r.kemampuan,jimat:r.jimat?[r.jimat]:[]},h={...a.slot,jimat:1};return{nomor:e.gelombang,tab:n,petunjuk:CE[n],penjelasan:n==="jimat"?LE(a,r.jimat):"",tabs:ol.map((d,f)=>({jenis:d,nama:RE[d],isi:`${c[d].length}/${h[d]}`,kotak:_m(s.tab,f)})),slot:Array.from({length:h[n]},(d,f)=>{let p=c[n][f]??null,x=p===null&&f>=u[n].length;return{kotak:_m(s.slot,f),kunci:p,terkunci:x,nama:p?l(p):x?"Locked":"Empty"}}),daftar:(n==="jimat"?o:u[n]).map((d,f)=>({kotak:_m(s.daftar,f),kunci:d,nama:l(d),dipilih:c[n].includes(d),bisa:u[n].includes(d),rincian:n==="sekutu"?`${a.sekutu[d].biaya} honor`:n==="kemampuan"?`${Math.round(a.kemampuan[d].cooldown)}s wait`:`\xD7${e.barang[d]??0}`})),musuh:or(i,e.gelombang).map(d=>({...d,nama:IE(d.jenis)})),kembali:s.kembali,lanjut:s.lanjut}}function U_(i,e,t){if(je(i.lanjut,e,t))return{j:"lanjut"};if(je(i.kembali,e,t))return{j:"kembali"};let n=i.tabs.find(s=>je(s.kotak,e,t));if(n)return{j:"tab",tab:n.jenis};let a=[...i.slot,...i.daftar].find(s=>je(s.kotak,e,t));return a?.kunci?{j:"pilih",kunci:a.kunci}:null}var Dh=class{constructor(e){this.sejak=performance.now();this.byte={};this.sudah=new Map;this.batas=e}rencana(e){this.byte=e,this.kerja()}catat(e,t){t<=(this.sudah.get(e)??0)||(this.sudah.set(e,t),this.kerja())}usai(e){this.sudah.set(e,1/0),this.kerja()}kerja(){this.sejak=performance.now()}persen(){let e=0,t=0;for(let[n,a]of Object.entries(this.byte))t+=a,e+=Math.min(a,this.sudah.get(n)??0);return t?Math.min(99,Math.floor(100*e/t)):0}async macet(){for(;;){let e=this.batas-(performance.now()-this.sejak);if(e<=0)return;await new Promise(t=>{setTimeout(t,e)})}}};var Uh=class{constructor(){this.nyala=!0;this.partikel=[];this.guncang=0;this.total=0;this.batas=200;this.hemat=0}terima(e){if(!this.nyala)return;let t=e.some(n=>n.j==="kemampuan"&&n.nama==="panggilan_suci");for(let n of e)n.j==="kena"?(this.sebar(n.x,n.kritis?14:6,n.kritis?"#ffc23d":"#ffffff"),this.guncang=Math.max(this.guncang,4)):n.j==="mati"?(this.sebar(n.x,14,"#8a94a6"),this.guncang=Math.max(this.guncang,7)):n.j==="ambil"?this.sebar(n.x,5,"#ffe08a"):n.j==="revive"?(this.sebar(n.x,40,"#8fd8ff"),this.guncang=Math.max(this.guncang,10)):n.j==="tempa"?this.sebar(n.x,12,"#ffb04a"):n.j==="pulih"?this.sebar(n.x,10,"#8ff0a8"):n.j==="panggil"&&t?this.sebar(n.x,12,"#cfeaff"):n.j==="kemampuan"&&n.nama==="pusaran_angin"?this.sebar(n.x+n.hadap*.1,16,"#9fd8ff"):n.j==="genting"?this.guncang=Math.max(this.guncang,12):n.j==="hero_kena"&&(this.guncang=Math.max(this.guncang,6))}sebar(e,t,n){let a=2**-this.hemat,s=Math.ceil(t*a),r=this.batas*a;for(let o=0;o<s&&this.partikel.length<r;o++){let l=.25+Math.random()*.25;this.partikel.push({x:e,y:90+Math.random()*60,vx:(Math.random()-.5)*.5,vy:80+Math.random()*160,sisa:l,umur:l,ukuran:8+Math.random()*8,warna:n}),this.total++}}maju(e){this.guncang=Math.max(0,this.guncang-e*40);for(let t of this.partikel)t.x+=t.vx*e,t.y+=t.vy*e,t.vy-=600*e,t.sisa-=e;this.partikel=this.partikel.filter(t=>t.sisa>0)}};var xi=new URLSearchParams(location.search),bl=xi.has("uji"),Ia=bl&&xi.get("uji")!=="jalan",La=xi.has("gelombang")||xi.has("bonus"),Oi=800,Wh=1250,NE=5600,DE=250,UE=50,BE=["KeyR","KeyT"],OE=["KeyC","KeyV"],FE=2e4,xl=new Dh(FE),B_=xl.macet(),Sn=new Fc(xl,!Ia),zE=15e3,Mr="periksa",kr=new Uc,ha=null,Z_=null,Q_=0,Rm=matchMedia("(prefers-reduced-motion: reduce)"),ll=document.getElementById("layar"),ev=document.getElementById("tepi"),zh=document.getElementById("medan"),Cm=new Bc(document.getElementById("datar"),Sn),Gh=new Oc(Sn),ai,gs=!1,tv="mulai",Sm=!1,nv=xi.get("tanggal");function iv(){if(La)return null;if(bl)return nv;let i=new Date;return`${String(i.getFullYear()).padStart(4,"0")}-${String(i.getMonth()+1).padStart(2,"0")}-${String(i.getDate()).padStart(2,"0")}`}var Tr=()=>tn(_e)?tv:_e,zi=new nh,Ft=new ih,ms=new Uh,it=new Nh(Sn),vm="layar_mulai",GE={senja:"senja",malam:"malam",padang:"bos",[la]:"bonus"},In=new Dc(window.devicePixelRatio||1),Je,Tt,Pm,gt,lt,Se,De,_e="mulai",Hn=-1/0,hl=!1,wr="sekutu",dl="hero",fl=[0,0],bi=new Map,bs="",Fi=0,Ar=-1/0,pl=-1/0,Tn="mulai",HE=260,yr=!1,_i=!1,Fh=!1,ml=!1,Tm=0,si,Sr=0,ul=0;function jE(){let i=getComputedStyle(document.getElementById("aman"));return{atas:parseFloat(i.paddingTop),kanan:parseFloat(i.paddingRight),bawah:parseFloat(i.paddingBottom),kiri:parseFloat(i.paddingLeft)}}var VE=.5;function Er(){Je=sx(innerWidth,innerHeight,jE());let i=lt.tataLetak.arena,e=Math.ceil(Je.x+i.x*Je.skala),t=Math.ceil(Je.y+i.y*Je.skala),n=Math.floor(Je.x+(i.x+i.w)*Je.skala)-e,a=Math.floor(Je.y+(i.y+i.h)*Je.skala)-t,s=rx(Je,innerWidth,innerHeight);if(Tn||Tt.ukurTempur(),Tn){let r=Je.y<1||s;e=0,n=innerWidth,t=Math.floor(Je.y),a=(r?innerHeight:Math.ceil(Je.y+Je.h))-t,Tt.ukurAdegan(Je,t,n,a)}else if(s){let r={x:Je.x+i.x*Je.skala,y:Je.y+i.y*Je.skala,w:i.w*Je.skala,h:i.h*Je.skala},o=r.w*VE;e=Math.max(0,Math.ceil(r.x-o)),n=Math.min(innerWidth,Math.floor(r.x+r.w+o))-e,Tt.ukurTempur(r,{x:e,y:t,w:n,h:a})}for(let r of[zh,ev])Object.assign(r.style,{left:`${e}px`,top:`${t}px`,width:`${n}px`,height:`${a}px`});In.layar(window.devicePixelRatio||1),Tt.ukur(Math.max(1,n),Math.max(1,a),Tn?In.penuh:In.rasio),Pm.atur(Je,s?{w:innerWidth,h:innerHeight}:null),Je.tegak&&Ft.lepasSemua(),Im()}function Im(){document.documentElement.dataset.layar=Je.tegak?"putar":_e,document.documentElement.dataset.siap=ha===null?"belum":"ya"}function Ln(i){i==="main"&&qh(),tn(_e)?(ai[_e].tutup(),Gh.lepas(),gs=!1):tn(i)&&(tv=_e),hl=!1,_e=i,Hn=performance.now(),i==="tamat"&&(ml=Rm.matches,Tm=Hn+Oi),av(),Dm(),tn(i)?WE(i):i!=="tentang"&&_l(),Hi(),Im()}async function WE(i){Ft.lepasSemua();let e=Hn;await Promise.all([Cm.siap,Gh.muat(lt.daftar.layar_penuh.gambar[i])]),!(_e!==i||Hn!==e)&&(ai[i].buka(),gs=!0,Hn=performance.now(),_l())}function KE(){_e==="harian"?Em():_e==="pack"&&Sm?(Sm=!1,delete De.packBonus,Gi(),Em()):tn(_e)&&Ln("toko")}function Hi(){Pm.isi({sim:Se,masukan:Ft,tombol:gl(),layar:_e,memuat:ha===null?xl.persen():null,tahanHasil:cv(),tamatLengkap:ml,kampanye:De,toko:_e==="toko"?jh():void 0,siap:_e==="siap"?Vh():void 0,barang:{urut:fl,ditekan:fl.map((i,e)=>[...bi.values()].some(t=>t.tombol===e&&!t.geser))},jendela:vl(),keras:it.keras,setelan:hl,spanduk:iR(),offline:Mr,catatan:kr.teks})}var wm=document.getElementById("pindah");function _l(){wm.animate([{opacity:1},{opacity:0}],{duration:HE,easing:"ease-out"})}function XE(){let i=Tr();return i==="main"||cv()?null:i==="siap"?"siap":i==="tamat"?"menang":i!=="selesai"?"mulai":Se.hasil==="menang"?"menang":Se.hasil==="kalah_hero"?"kalah_hero":"kalah_gerbang"}function av(){let i=XE();return i===Tn?!1:(Tn=i,Er(),!0)}var Lm=i=>[ds(lt.daftar,i).isi,`latar:${i}`],sv=i=>{let e=al(lt.daftar.medan_gelombang,i);return e?Lm(e):[]},rv=bl||La?xi.get("jimat")??"":"",qE=()=>{let i=gt.unit.jimat[_e==="main"?Se.jimat:rv||De.pilihan.jimat]?.raksasa;return i?[i]:[]};function Kh(i){let e=Object.entries(gt.unit.sekutu).filter(([,n])=>n.buka<=i).map(([n])=>n),t=(De.level.pemanah_gerbang??0)>0?["pemanah"]:[];return[...sv(i),"hero",...Nm(i),...e,...De.warisan??[],...t,...qE()]}function Xh(i){let e=zf(gt,i),t=gt.unit.bonus,{jimat:n,sesudah:a}=t.daftar.find(r=>r.nomor===i),s=gt.unit.jimat[n]?.raksasa;return[...Lm(la),"hero",...or(e,a).map(r=>r.jenis),...Object.keys(e.unit.sekutu),...Object.keys(e.unit.tempaan??{}),...(t.level.pemanah_gerbang??0)>0?["pemanah"]:[],...s?[s]:[]]}var ov=i=>i.bonus?Xh(i.bonus.nomor):Kh(i.nomor),Nm=i=>or(gt,i).map(e=>e.jenis),lv=(i,e)=>[...uv()?Lm(la):sv(e),...Rc(i,Nm(e)).pemeran.map(t=>t.jenis)],$E=()=>De.bonus&&_e!=="main"?Xh(De.bonus):["mulai","tentang","toko","siap"].includes(Tr())?Kh(Hh()):[];function Dm(){let i=Tn?lv(Tn,Hh()):ov(Se),e=Tn,t=_e,n=i.find(ii),a=$E(),s=n&&a.some(r=>ii(r)&&r!==n)?a.filter(r=>!Ih(r)):a;Cm.atur(tn(_e)||De.packBonus?lt.daftar.layar_penuh.latar:De.tamat&&_e!=="main"?lt.daftar.tamat.latar:null),si.buang([...i,...s]),yr=!si.siap(i),yr||qh(),Am(i).then(()=>{e===Tn&&t===_e&&yr&&(yr=!1,_l())}).then(()=>Am(e===Tn&&t===_e?s:[]))}var O_=null;function qh(){if(_e==="main")return;let i=Tt.tema&&Tt.tema!==O_;O_=Tt.tema;try{i&&(bv=Tt.periksaJalan(Se,zi,ms)),Tt.penjaga?.periksa()}catch(e){console.warn("Medan tidak bisa diperiksa",e)}}var Am=i=>si.muat(i).then(qh),Hh=()=>Tr()==="toko"||Tr()==="siap"?Math.min(De.gelombang,Rr()):Se.nomor,uv=()=>Tr()!=="toko"&&Tr()!=="siap"&&!!Se.bonus,Um=()=>bl?Number(xi.get("seed")??1):Math.random()*4294967295>>>0,Rr=()=>gt.gelombang.gelombang.length,Bm=()=>De.gelombang>Rr(),jh=(i=dl)=>Lx(gt.unit,De,lt.tataLetak,Rr(),i),Vh=()=>D_(gt,De,lt.tataLetak,wr),gl=()=>ox(lt.tataLetak,Se),cv=()=>_e==="selesai"&&Se.hasil==="kalah_hero"&&zi.punya("hero")&&performance.now()-pl<Wh;function vl(){return _e!=="main"?null:Fi?Ex(Fi,lt.tataLetak):Se.tawaran?Se.tawaran==="kalah_hero"&&performance.now()-pl<Wh?null:wx(Se,lt.tataLetak):bs?Tx(Se,bs,lt.tataLetak):null}var ym=Math.max(0,Math.min(99,Math.trunc(Number(xi.get("bekal")))||0)),km=()=>Se.tawaran!==""||bs!==""||Fi>0,Gi=()=>{La||C_(De)};function hv(i){dv(kb(gt,i,{seed:Um(),barang:{...De.barang}}))}function Om(i=""){dv(wc(gt,{seed:Um(),nomor:Math.min(De.gelombang,Rr()),level:{...De.level},jimat:rv||i,barang:{...De.barang},...La?{}:{sekutu:De.pilihan.sekutu,kemampuan:De.pilihan.kemampuan}}))}function dv(i){Se=i,Ft.aturTuts(i.bonus?gl().map(e=>e.aksi).filter(e=>e in i.jedaPanggil):null),Fi=0,zi.mulai(Se),cl={nama:i.bonus?"":`Wave ${i.nomor}`,tick:0},Ft.mulaiUlang(),bs="",bi.clear(),Sr=0}function fv(i,e){if(si.siap(i)){e();return}_i=!0,Fh=!si.siap(i.filter(ii)),Fh&&(wm.style.opacity="1"),Am(i).then(()=>{_i=Fh=!1,wm.style.opacity="",e()})}function Fm(){_i||fv(Kh(Math.min(De.gelombang,Rr())),()=>{let i=La?"":Rb(De);i&&Gi(),Om(i),In.gelombangBaru(),kr.mulai(),Ln("main"),Er(),it.bunyi("spanduk_gelombang",nR)})}function YE(i){_i||fv(Xh(i),()=>{hv(i),i===1&&(Fi=1,Ar=performance.now()),In.gelombangBaru(),kr.mulai(),Ln("main"),Er()})}function JE(){let i=iv(),e=_e==="mulai"?De.gelombang>1||!!De.harian:Se.hasil==="menang"&&!Se.bonus&&Se.nomor===1;i&&e&&Go(gt.unit,De,i)?Ln("harian"):Em()}function Em(){De.bonus?YE(De.bonus):De.packBonus?(Sm=!0,Ln("pack")):De.tamat?Ln("tamat"):!La&&(Bm()||gt.unit.upgrade.some(i=>i.buka<=De.gelombang))?Ln("toko"):Fm()}function F_(){it.bunyi("tombol"),Bm()?(De=Cb(gt.unit,De),Gi(),Fm()):(wr="sekutu",Ln("siap"))}function z_(){_i||(it.bunyi("mulai_tempur"),Fm())}function G_(){it.bunyi("kembali"),Ln("toko")}function Bh(i){it.bunyi("tombol"),Ln(i)}function Oh(i){it.bunyi(i?"tombol":"kembali"),hl=i,Hi()}function ZE(i,e){let t=it.keras[i];it.atur(i,t+e),it.bunyi(it.keras[i]===t?"tolak":"tombol"),Hi()}function QE(i){let e=performance.now();e<Tm||(ml?i&&eR():(ml=!0,Tm=e+Oi,Hi()))}function eR(){it.bunyi("tombol"),delete De.tamat,Gi(),Om(),Ln("mulai")}function H_(i){i!==dl&&it.bunyi("geser"),dl=i,Hi()}function j_(i){i!==wr&&it.bunyi("geser"),wr=i,Hi()}function V_(i){let e=jf(gt.unit,De,wr,i);it.bunyi(e?"geser":"tolak"),e&&(Gi(),Dm(),Hi())}function W_(i){let e=dl==="barang",t=e?Ib(gt.unit,De,i):Pb(gt.unit,De,i);it.bunyi(t?e?"beli":"naik_level":"tolak"),t&&Gi()}var $h=i=>cp(Se,lt.tataLetak.tempur.barang[i].isi,fl[i]);function K_(i,e){$h(i)&&(fl[i]+=e,it.bunyi("geser"))}function X_(i){let e=$h(i);if(!(!e||vl())){if(e.jumlah>0){Ft.kirim({j:"barang",nama:e.kunci});return}it.bunyi("tombol"),bs=e.kunci,Ar=performance.now(),Ft.lepasSemua(),Hi()}}function Mm(i){let e=vl(),t=e?.jenis==="beli"||e?.jenis==="jelas"?DE:Oi+(Se.tawaran==="kalah_hero"?Wh:0);if(!(!e||performance.now()-Ar<t||e.jenis==="jelas"&&!i)){if(i&&!e.bisa){it.bunyi("tolak");return}i?e.jenis==="jelas"&&it.bunyi("tombol"):it.bunyi("kembali"),e.jenis==="jelas"?(Fi=Fi<Ax?Fi+1:0,Ar=performance.now(),Ft.lepasSemua(),Sr=0):e.jenis==="beli"?(bs="",i&&Ft.kirim({j:"beli",nama:e.benda})):(Ft.kirim({j:i?"revive":"menyerah"}),zm()),Hi()}}var tR=2.5,nR=.25,cl={nama:"",tick:0},iR=()=>_e==="main"&&cl.nama&&Se.tick-cl.tick<tR*gt.unit.tick_per_detik?cl.nama:"",aR=i=>or(gt,i).some(e=>gt.unit.musuh[e.jenis].terbang);function sR(){De.terbangDibaca||Se.bonus||!Se.musuh.some(i=>i.hp>0&&gt.unit.musuh[i.jenis].terbang&&x_(Se,i.x))||Se.nomor===gt.gelombang.gelombang.findIndex((i,e)=>aR(e+1))+1&&(it.bunyi("terbang"),De.terbangDibaca=!0,Gi(),Fi=kx,Ar=performance.now(),bi.clear(),Ft.lepasSemua())}var q_={kemampuan:"kemampuan",panggil:"panggil",naik_poin:"naik_poin",barang:"pakai",beli:"beli"};function zm(){let i=Se.tawaran!=="",e=Ft.ambil(),t=Object.keys(Se.jedaKemampuan).filter(n=>Se.jedaKemampuan[n]>0);mb(Se,e);for(let n of Se.kejadian)n.j==="spanduk"&&(cl={nama:n.nama,tick:Se.tick});Lb(De,Se)&&!Se.bonus&&Gi(),zi.tick(Se),Tt.terima(Se),ms.terima(Se.kejadian),it.terima(Se),t.some(n=>Se.jedaKemampuan[n]===0)&&it.bunyi("kemampuan_pudar");for(let n of e)q_[n.j]&&!Se.kejadian.some(a=>a.j===q_[n.j])&&it.bunyi("tolak");if((Se.tawaran||Se.hasil!=="main"&&!i)&&(pl=performance.now()),Se.tawaran&&(Ar=pl,bs="",bi.clear(),Ft.lepasSemua()),Se.hasil==="main"){Se.tawaran||sR();return}La||(Nb(De,Se),Gi()),Ia||kr.selesai(Se.nomor,In.rasio,In.efek,Se.bonus?.nomor),Ln("selesai")}var ps=()=>_e==="main"&&!km()&&!Je.tegak&&!document.hidden,Gm=i=>GE[i??""]??null,pv=i=>Gm(al(lt.daftar.medan_gelombang,i)),rR=()=>De.bonus?Gm(la):pv(Bm()?1:De.gelombang);function oR(){_e==="main"?it.musik(Se.bonus?Gm(la):pv(Se.nomor),vm):_e==="selesai"?it.musik(null,vm):it.musik(vm,rR())}async function mv(){try{it.siapkan(await Sn.json(lt.daftar.suara))}catch(i){console.warn("Suara tidak bisa disiapkan",i)}}function gv(i){let e=Math.min(.1,(i-ul)/1e3);if((!ps()||Ia?In.berhenti():si.sibuk?In.tunda():In.catat(i-ul))&&Er(),ms.hemat=In.efek,Tt.hemat(Tn?0:In.efek,In.keadaan==="coba"),ps()&&!Ia&&kr.catat(i-ul),ul=i,ps()&&!Ia){Sr+=e;let t=1/gt.unit.tick_per_detik;for(;Sr>=t&&ps();)zm(),Sr-=t}oR(),Tt.tenang=Rm.matches,ms.maju(e),Tt.maju(Tt.tenang?0:e,e),Je.tegak||((_e!=="main"||Se.tawaran||Fi)&&zi.sela(e),av()&&(Dm(),_e==="selesai"&&_l()),_e==="tamat"&&(Tt.tenang||performance.now()-Hn>=NE)&&(ml=!0),tn(_e)&&gs&&!_i&&ai[_e].maju(e),Hi(),zh.hidden=Cm.tampil(_e==="tamat"||tn(_e))||ha===null||yr||Fh,zh.hidden||(Tn?Tt.susunAdegan(Tn,Hh(),Tn==="siap"?Nm(Hh()):void 0,uv()):Tt.susun(Se,zi,ms),Tt.gambar()),ev.hidden=Tn!==null||!Tt.temaGelombang(Se.nomor,!!Se.bonus)),requestAnimationFrame(gv)}function $_(i=!0){return Je.tegak||_e==="main"?Je.tegak:_e==="tentang"?(it.bunyi("kembali"),Ln("mulai"),!0):ha===null||_i?!0:_e==="tamat"?(QE(i),!0):(performance.now()<Math.max(Hn,Se.hasil==="kalah_hero"?pl+Wh:-1/0)+Oi||(_e==="mulai"||_e==="selesai")&&(it.bunyi(_e==="mulai"?"mulai_tempur":"tombol"),JE()),!0)}var Y_=()=>gs&&!_i&&performance.now()-Hn>=Oi;function lR(){let i=c=>[(c.clientX-Je.x)/Je.skala,(c.clientY-Je.y)/Je.skala],e=c=>{let h=lt.tataLetak.tempur.barang.findIndex(d=>je(d,...i(c)));return h<0||!$h(h)||[...bi.values()].some(d=>d.tombol===h)?!1:(bi.set(c.pointerId,{tombol:h,x:i(c)[0],geser:!1}),!0)},t=c=>{let h=bi.get(c.pointerId);if(!h)return!1;let d=i(c)[0],f=d-h.x;return Math.abs(f)>=UE&&(K_(h.tombol,f<0?1:-1),h.x=d,h.geser=!0),!0},n=c=>{let h=bi.get(c.pointerId);h&&(bi.delete(c.pointerId),c.type==="pointerup"&&!h.geser&&je(lt.tataLetak.tempur.barang[h.tombol],...i(c))&&ps()&&X_(h.tombol))},a=(c,h)=>(Se.bonus?lt.tataLetak.tombol_bonus:lt.tataLetak.tombol).some(d=>je(d,c,h))&&!gl().some(d=>je(d,c,h)),s=c=>Ft.jari(c.pointerId,...i(c),gl()),r=new Map,o=c=>{for(let[h,d]of r)(h===c.pointerId||c.isPrimary&&d===c.pointerType)&&(r.delete(h),Ft.lepas(`jari:${h}`),bi.delete(h),tn(_e)&&ai[_e].lepas(h));r.set(c.pointerId,c.pointerType)},l=()=>{!Je.tegak&&ha!==null&&it.buka()};ll.addEventListener("touchstart",c=>c.preventDefault(),{passive:!1}),ll.addEventListener("pointerdown",c=>{if(c.preventDefault(),o(c),!Je.tegak){if(l(),hl){let h=xx(lt.tataLetak.suara,...i(c));h?.j==="ubah"?ZE(h.baris,h.arah):h&&Oh(!1);return}if(_e==="mulai"&&je(lt.tataLetak.mulai.suara,...i(c))){Oh(!0);return}if(_e==="mulai"&&je(lt.tataLetak.mulai.tentang,...i(c))){Bh("tentang");return}if(!_i){if(tn(_e)){Y_()&&ai[_e].tekan(c.pointerId,...i(c));return}if(_e==="toko"&&!Je.tegak&&performance.now()-Hn>=Oi){let h=Nx(jh(),...i(c));h?.j==="beli"?W_(h.kunci):h?.j==="buka"?Bh(h.layar):h?.j==="tab"?H_(h.tab):h&&F_()}else if(_e==="siap"&&performance.now()-Hn>=Oi){let h=U_(Vh(),...i(c));h?.j==="tab"?j_(h.tab):h?.j==="pilih"?V_(h.kunci):h?.j==="kembali"?G_():h&&z_()}else if(_e==="main"&&km()){let h=vl(),d=h&&Rx(h,...i(c));d&&Mm(d==="ya")}else!$_(je(lt.tataLetak.tamat.tutup,...i(c)))&&!e(c)&&(s(c),a(...i(c))&&it.bunyi("tolak"))}}}),ll.addEventListener("pointermove",c=>{if(tn(_e)){gs&&!Je.tegak&&ai[_e].geser(c.pointerId,...i(c));return}_e==="main"&&!Je.tegak&&(c.buttons||c.pointerType==="touch")&&!t(c)&&ps()&&s(c)});for(let c of["pointerup","pointercancel","pointerleave"])ll.addEventListener(c,h=>{c==="pointerup"&&l(),r.delete(h.pointerId),Ft.lepas(`jari:${h.pointerId}`),tn(_e)&&ai[_e].lepas(h.pointerId),n(h)});addEventListener("keydown",c=>{if(c.repeat){c.code==="Space"&&c.preventDefault();return}if(!(Je.tegak||_i)){if(hl){c.code==="Space"&&c.preventDefault(),c.code==="Escape"&&Oh(!1);return}if(tn(_e)){/^(Space|Enter|Arrow\w+)$/.test(c.code)&&c.preventDefault(),Y_()&&ai[_e].tuts(c.code,!0);return}if(_e==="main"&&km()){c.code==="Enter"?Mm(!0):c.code==="Escape"&&Mm(!1);return}if(_e==="main"){let h=BE.indexOf(c.code),d=OE.indexOf(c.code);if(h>=0){X_(h);return}if(d>=0){K_(d,1);return}}if(_e==="main"){Ft.tuts(c.code,!0)&&c.preventDefault();return}if(_e==="toko"){let h=/^Digit([1-9])$/.exec(c.code);if(h){let f=jh().kartu[Number(h[1])-1];if(f?.buka&&performance.now()-Hn>=Oi){Bh(f.buka.layar);return}f&&!f.buka&&W_(f.kunci)}let d=/^Arrow(Right|Down)$/.test(c.code)?1:/^Arrow(Left|Up)$/.test(c.code)?-1:0;d&&H_(tl[Math.max(0,Math.min(tl.length-1,tl.indexOf(dl)+d))]),c.code==="Enter"&&performance.now()-Hn>=Oi&&F_();return}if(_e==="siap"){if(performance.now()-Hn<Oi)return;let h=/^Digit([1-9])$/.exec(c.code),d=c.code==="ArrowRight"?1:c.code==="ArrowLeft"?-1:0;if(h){let f=Vh().daftar[Number(h[1])-1];f&&V_(f.kunci)}else d?j_(ol[Math.max(0,Math.min(ol.length-1,ol.indexOf(wr)+d))]):c.code==="Escape"?G_():c.code==="Enter"&&z_();return}c.code==="Space"||c.code==="Enter"?(c.preventDefault(),l(),$_()):c.code==="KeyT"&&_e==="mulai"?Bh("tentang"):c.code==="KeyM"&&_e==="mulai"&&(l(),Oh(!0))}}),addEventListener("keyup",c=>{Ft.tuts(c.code,!1),tn(_e)&&ai[_e].tuts(c.code,!1)});let u=()=>{Ft.lepasSemua(),bi.clear(),tn(_e)&&ai[_e].lepasSemua()};addEventListener("blur",u),document.addEventListener("visibilitychange",()=>{u(),Sr=0,it.sembunyi(document.hidden)}),ll.addEventListener("contextmenu",c=>c.preventDefault()),addEventListener("resize",Er)}var bv=null;async function uR(){await Promise.all([si.muat([...lv("mulai",Se.nomor),...ov(Se)]),Ia?null:Sn.lengkapi()]),Se.tick===0&&zi.mulai(Se),qh();try{Tt.susun(Se,zi,ms),Tt.gambar()}catch(i){console.warn("Gambar pertama gagal",i)}await new Promise(i=>{requestAnimationFrame(()=>requestAnimationFrame(i))})}async function cR(){for(k_();;){try{if(await Sn.lengkapi()){mv();let i=await w_(Sn.versi);if(i!==!1){Mr=i?"siap":"tanpa";return}}}catch(i){console.warn("Mode offline belum aktif",i)}if(Mr=Sn.bisaMenyimpan?"belum":"tanpa",Mr==="tanpa")return;if(await A_(zE),_e==="mulai"&&await Sn.kedaluwarsa()){location.reload();return}}}var J_=i=>()=>{ha===null&&(_l(),ha=performance.now(),Z_=i,Q_=ha-xl.sejak,Im())};function hR(){try{return new vc({canvas:zh,antialias:!0,powerPreference:"high-performance"})}catch{return null}}async function dR(){let i=hR();if(!i){let u=document.getElementById("galat");u.textContent="This browser does not support 3D graphics (WebGL 2). Try updating it or use another device.",u.hidden=!1,document.documentElement.dataset.layar="tanpa-3d";return}if(!Ia&&await T_().catch(()=>!1)){location.reload();return}let e=document.getElementById("galat"),t=u=>{e.textContent=u?"Waiting for the internet to download the game.":"",e.hidden=!u};await Sn.buka(t);let[n,a,s]=await Promise.all([Sn.wajib("units.json",t),Sn.wajib("waves.json",t),Xb(Sn,B_,t)]);if(gt={unit:n,gelombang:a},lt=s,Tt=new Eh(i,lt),Pm=new eh(document.getElementById("gelap"),document.getElementById("panggung"),document.getElementById("putar"),lt),De=R_(gt),La&&(De={...Fo(n),...ym?{barang:{...Object.fromEntries([...Object.keys(n.barang_tempur.efek),"revive"].map(u=>[u,ym])),emas:ym*10}}:{},gelombang:Math.min(Rr(),Math.max(1,Math.trunc(Number(xi.get("gelombang")))||1))}),xi.has("bonus")){let u=Math.min(wb(n),Math.max(1,Math.trunc(Number(xi.get("bonus")))||1));De.bonus=u,De.gelombang=n.bonus.daftar.find(c=>c.nomor===u).sesudah}let r={panggung:document.getElementById("panggung"),aset:lt,unit:n,kampanye:()=>De,simpan:Gi,gambar:u=>Gh.alamat(u),seed:Um,tenang:()=>Rm.matches,tanggal:iv,bunyi:u=>it.bunyi(u),keluar:KE};ai={pachinko:new Xc(r),pack:new Ph(r),harian:new $c(r)},si=new Lh(lt.daftar,Sn,Tt,zi,n.jalur),De.bonus?hv(De.bonus):Om(),Er(),lR();let o=uR().then(J_("selesai")),l=Promise.race([o,B_.then(J_("macet"))]);l.then(mv),bl&&Object.assign(window,{uji:{maju:u=>{for(let c=0;c<u&&ps();c++)zm()},hash:()=>Eb(Se),sim:()=>Se,layar:()=>_e,suara:it,vfx:ms,masukan:Ft,ketajaman:In,lakon:zi,medan:Tt,model:si.model,galatModel:si.galatModel,galatMedan:si.galatMedan,pasokan:si,gudang:Sn,isiGelombang:Kh,isiBonus:Xh,menunggu:()=>yr||_i,offline:u=>Mr=u??Mr,catatan:kr,jalan:()=>bv,modelSiap:o,siapSejak:()=>ha,siapKarena:()=>Z_,siapDiam:()=>Q_,unduhan:xl,tata:()=>Je,tataLetak:lt.tataLetak,aset:lt,tombol:gl,toko:jh,siap:Vh,jendela:vl,barang:()=>fl.map((u,c)=>$h(c)),kampanye:()=>De,penuh:()=>({siap:gs,gambar:Gh.jumlah,latar:document.querySelectorAll("#datar img").length,...tn(_e)&&gs?ai[_e].keadaan():{}}),bukaLayar:u=>Ln(u),tanggal:u=>{nv=u}}}),ul=performance.now(),requestAnimationFrame(gv),Ia||l.then(cR)}dR();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
