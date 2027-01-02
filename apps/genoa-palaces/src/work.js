(()=>{var Di=0,Js=1;var Fs=1;var Us=100;var ks=204,Bs=205;var $s=0,js=1,Qs=2,jn=3,er=4,tr=5,nr=6,ir=7,Hr=0;var sr=300;var Li=1e3,Fn=1001,Os=1002,Ni=1003;var es=1006;var rr=1008;var ar=1009;var Wr=1015;var ts=1023;var Qn=2300,Fi=2301,Pi=2302,zs=2400,Vs=2401,Gs=2402;var or="",vt="srgb",Hs="srgb-linear",Ws="linear",Ii="srgb";var mn=7680;var Xs=519;var Ui=35044;var $n=2e3,qs=2001;var gn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}},st=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var C1=Math.PI/180,Ba=180/Math.PI;function tn(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(st[s&255]+st[s>>8&255]+st[s>>16&255]+st[s>>24&255]+"-"+st[e&255]+st[e>>8&255]+"-"+st[e>>16&15|64]+st[e>>24&255]+"-"+st[t&63|128]+st[t>>8&255]+"-"+st[t>>16&255]+st[t>>24&255]+st[n&255]+st[n>>8&255]+st[n>>16&255]+st[n>>24&255]).toLowerCase()}function Ae(s,e,t){return Math.max(e,Math.min(t,s))}function Oa(s,e){return(s%e+e)%e}function ps(s,e,t){return(1-t)*s+t*e}function It(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Fe(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var Ze=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ae(this.x,e.x,t.x),this.y=Ae(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ae(this.x,e,t),this.y=Ae(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ae(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ae(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Et=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,f){let m=n[i+0],h=n[i+1],x=n[i+2],S=n[i+3],R=r[o+0],I=r[o+1],L=r[o+2],w=r[o+3];if(f===0){e[t+0]=m,e[t+1]=h,e[t+2]=x,e[t+3]=S;return}if(f===1){e[t+0]=R,e[t+1]=I,e[t+2]=L,e[t+3]=w;return}if(S!==w||m!==R||h!==I||x!==L){let M=1-f,d=m*R+h*I+x*L+S*w,b=d>=0?1:-1,A=1-d*d;if(A>Number.EPSILON){let a=Math.sqrt(A),l=Math.atan2(a,d*b);M=Math.sin(M*l)/a,f=Math.sin(f*l)/a}let u=f*b;if(m=m*M+R*u,h=h*M+I*u,x=x*M+L*u,S=S*M+w*u,M===1-f){let a=1/Math.sqrt(m*m+h*h+x*x+S*S);m*=a,h*=a,x*=a,S*=a}}e[t]=m,e[t+1]=h,e[t+2]=x,e[t+3]=S}static multiplyQuaternionsFlat(e,t,n,i,r,o){let f=n[i],m=n[i+1],h=n[i+2],x=n[i+3],S=r[o],R=r[o+1],I=r[o+2],L=r[o+3];return e[t]=f*L+x*S+m*I-h*R,e[t+1]=m*L+x*R+h*S-f*I,e[t+2]=h*L+x*I+f*R-m*S,e[t+3]=x*L-f*S-m*R-h*I,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,o=e._order,f=Math.cos,m=Math.sin,h=f(n/2),x=f(i/2),S=f(r/2),R=m(n/2),I=m(i/2),L=m(r/2);switch(o){case"XYZ":this._x=R*x*S+h*I*L,this._y=h*I*S-R*x*L,this._z=h*x*L+R*I*S,this._w=h*x*S-R*I*L;break;case"YXZ":this._x=R*x*S+h*I*L,this._y=h*I*S-R*x*L,this._z=h*x*L-R*I*S,this._w=h*x*S+R*I*L;break;case"ZXY":this._x=R*x*S-h*I*L,this._y=h*I*S+R*x*L,this._z=h*x*L+R*I*S,this._w=h*x*S-R*I*L;break;case"ZYX":this._x=R*x*S-h*I*L,this._y=h*I*S+R*x*L,this._z=h*x*L-R*I*S,this._w=h*x*S+R*I*L;break;case"YZX":this._x=R*x*S+h*I*L,this._y=h*I*S+R*x*L,this._z=h*x*L-R*I*S,this._w=h*x*S-R*I*L;break;case"XZY":this._x=R*x*S-h*I*L,this._y=h*I*S-R*x*L,this._z=h*x*L+R*I*S,this._w=h*x*S+R*I*L;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],f=t[5],m=t[9],h=t[2],x=t[6],S=t[10],R=n+f+S;if(R>0){let I=.5/Math.sqrt(R+1);this._w=.25/I,this._x=(x-m)*I,this._y=(r-h)*I,this._z=(o-i)*I}else if(n>f&&n>S){let I=2*Math.sqrt(1+n-f-S);this._w=(x-m)/I,this._x=.25*I,this._y=(i+o)/I,this._z=(r+h)/I}else if(f>S){let I=2*Math.sqrt(1+f-n-S);this._w=(r-h)/I,this._x=(i+o)/I,this._y=.25*I,this._z=(m+x)/I}else{let I=2*Math.sqrt(1+S-n-f);this._w=(o-i)/I,this._x=(r+h)/I,this._y=(m+x)/I,this._z=.25*I}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ae(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,f=t._x,m=t._y,h=t._z,x=t._w;return this._x=n*x+o*f+i*h-r*m,this._y=i*x+o*m+r*f-n*h,this._z=r*x+o*h+n*m-i*f,this._w=o*x-n*f-i*m-r*h,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,r=this._z,o=this._w,f=o*e._w+n*e._x+i*e._y+r*e._z;if(f<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,f=-f):this.copy(e),f>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let m=1-f*f;if(m<=Number.EPSILON){let I=1-t;return this._w=I*o+t*this._w,this._x=I*n+t*this._x,this._y=I*i+t*this._y,this._z=I*r+t*this._z,this.normalize(),this}let h=Math.sqrt(m),x=Math.atan2(h,f),S=Math.sin((1-t)*x)/h,R=Math.sin(t*x)/h;return this._w=o*S+this._w*R,this._x=n*S+this._x*R,this._y=i*S+this._y*R,this._z=r*S+this._z*R,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Z=class s{constructor(e=0,t=0,n=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Cr.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Cr.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,f=e.z,m=e.w,h=2*(o*i-f*n),x=2*(f*t-r*i),S=2*(r*n-o*t);return this.x=t+m*h+o*S-f*x,this.y=n+m*x+f*h-r*S,this.z=i+m*S+r*x-o*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ae(this.x,e.x,t.x),this.y=Ae(this.y,e.y,t.y),this.z=Ae(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ae(this.x,e,t),this.y=Ae(this.y,e,t),this.z=Ae(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ae(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,o=t.x,f=t.y,m=t.z;return this.x=i*m-r*f,this.y=r*o-n*m,this.z=n*f-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ms.copy(this).projectOnVector(e),this.sub(ms)}reflect(e){return this.sub(ms.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ae(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ms=new Z,Cr=new Et,Me=class s{constructor(e,t,n,i,r,o,f,m,h){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,f,m,h)}set(e,t,n,i,r,o,f,m,h){let x=this.elements;return x[0]=e,x[1]=i,x[2]=f,x[3]=t,x[4]=r,x[5]=m,x[6]=n,x[7]=o,x[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],f=n[3],m=n[6],h=n[1],x=n[4],S=n[7],R=n[2],I=n[5],L=n[8],w=i[0],M=i[3],d=i[6],b=i[1],A=i[4],u=i[7],a=i[2],l=i[5],c=i[8];return r[0]=o*w+f*b+m*a,r[3]=o*M+f*A+m*l,r[6]=o*d+f*u+m*c,r[1]=h*w+x*b+S*a,r[4]=h*M+x*A+S*l,r[7]=h*d+x*u+S*c,r[2]=R*w+I*b+L*a,r[5]=R*M+I*A+L*l,r[8]=R*d+I*u+L*c,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],f=e[5],m=e[6],h=e[7],x=e[8];return t*o*x-t*f*h-n*r*x+n*f*m+i*r*h-i*o*m}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],f=e[5],m=e[6],h=e[7],x=e[8],S=x*o-f*h,R=f*m-x*r,I=h*r-o*m,L=t*S+n*R+i*I;if(L===0)return this.set(0,0,0,0,0,0,0,0,0);let w=1/L;return e[0]=S*w,e[1]=(i*h-x*n)*w,e[2]=(f*n-i*o)*w,e[3]=R*w,e[4]=(x*t-i*m)*w,e[5]=(i*r-f*t)*w,e[6]=I*w,e[7]=(n*m-h*t)*w,e[8]=(o*t-n*r)*w,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,f){let m=Math.cos(r),h=Math.sin(r);return this.set(n*m,n*h,-n*(m*o+h*f)+o+e,-i*h,i*m,-i*(-h*o+m*f)+f+t,0,0,1),this}scale(e,t){return this.premultiply(gs.makeScale(e,t)),this}rotate(e){return this.premultiply(gs.makeRotation(-e)),this}translate(e,t){return this.premultiply(gs.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},gs=new Me;function Xr(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Ys(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}var Rr={};function Ks(s){s in Rr||(Rr[s]=!0,console.warn(s))}var Pr=new Me().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ir=new Me().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function za(){let s={enabled:!0,workingColorSpace:Hs,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ii&&(i.r=Xt(i.r),i.g=Xt(i.g),i.b=Xt(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ii&&(i.r=Un(i.r),i.g=Un(i.g),i.b=Un(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===or?Ws:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return Ks("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return Ks("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Hs]:{primaries:e,whitePoint:n,transfer:Ws,toXYZ:Pr,fromXYZ:Ir,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:vt},outputColorSpaceConfig:{drawingBufferColorSpace:vt}},[vt]:{primaries:e,whitePoint:n,transfer:Ii,toXYZ:Pr,fromXYZ:Ir,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:vt}}}),s}var yt=za();function Xt(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Un(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Tn,ki=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Tn===void 0&&(Tn=Ys("canvas")),Tn.width=e.width,Tn.height=e.height;let i=Tn.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=Tn}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ys("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Xt(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Xt(t[n]/255)*255):t[n]=Xt(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Va=0,Bi=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Va++}),this.uuid=tn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,f=i.length;o<f;o++)i[o].isDataTexture?r.push(xs(i[o].image)):r.push(xs(i[o]))}else r=xs(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function xs(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?ki.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Ga=0,bs=new Z,xn=class s extends gn{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=Fn,i=Fn,r=es,o=rr,f=ts,m=ar,h=s.DEFAULT_ANISOTROPY,x=or){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ga++}),this.uuid=tn(),this.name="",this.source=new Bi(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=h,this.format=f,this.internalFormat=null,this.type=m,this.offset=new Ze(0,0),this.repeat=new Ze(1,1),this.center=new Ze(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Me,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=x,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(bs).x}get height(){return this.source.getSize(bs).y}get depth(){return this.source.getSize(bs).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==sr)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Li:e.x=e.x-Math.floor(e.x);break;case Fn:e.x=e.x<0?0:1;break;case Os:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Li:e.y=e.y-Math.floor(e.y);break;case Fn:e.y=e.y<0?0:1;break;case Os:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};xn.DEFAULT_IMAGE=null;xn.DEFAULT_MAPPING=sr;xn.DEFAULT_ANISOTROPY=1;var Dt=class s{constructor(e=0,t=0,n=0,i=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,m=e.elements,h=m[0],x=m[4],S=m[8],R=m[1],I=m[5],L=m[9],w=m[2],M=m[6],d=m[10];if(Math.abs(x-R)<.01&&Math.abs(S-w)<.01&&Math.abs(L-M)<.01){if(Math.abs(x+R)<.1&&Math.abs(S+w)<.1&&Math.abs(L+M)<.1&&Math.abs(h+I+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let A=(h+1)/2,u=(I+1)/2,a=(d+1)/2,l=(x+R)/4,c=(S+w)/4,g=(L+M)/4;return A>u&&A>a?A<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(A),i=l/n,r=c/n):u>a?u<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(u),n=l/i,r=g/i):a<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(a),n=c/r,i=g/r),this.set(n,i,r,t),this}let b=Math.sqrt((M-L)*(M-L)+(S-w)*(S-w)+(R-x)*(R-x));return Math.abs(b)<.001&&(b=1),this.x=(M-L)/b,this.y=(S-w)/b,this.z=(R-x)/b,this.w=Math.acos((h+I+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ae(this.x,e.x,t.x),this.y=Ae(this.y,e.y,t.y),this.z=Ae(this.z,e.z,t.z),this.w=Ae(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ae(this.x,e,t),this.y=Ae(this.y,e,t),this.z=Ae(this.z,e,t),this.w=Ae(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ae(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};var ei=class extends xn{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Ni,this.minFilter=Ni,this.wrapR=Fn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Lt=class{constructor(e=new Z(1/0,1/0,1/0),t=new Z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Mt.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Mt.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Mt.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,f=r.count;o<f;o++)e.isMesh===!0?e.getVertexPosition(o,Mt):Mt.fromBufferAttribute(r,o),Mt.applyMatrix4(e.matrixWorld),this.expandByPoint(Mt);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),di.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),di.copy(n.boundingBox)),di.applyMatrix4(e.matrixWorld),this.union(di)}let i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Mt),Mt.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Yn),pi.subVectors(this.max,Yn),An.subVectors(e.a,Yn),En.subVectors(e.b,Yn),Cn.subVectors(e.c,Yn),Zt.subVectors(En,An),Jt.subVectors(Cn,En),fn.subVectors(An,Cn);let t=[0,-Zt.z,Zt.y,0,-Jt.z,Jt.y,0,-fn.z,fn.y,Zt.z,0,-Zt.x,Jt.z,0,-Jt.x,fn.z,0,-fn.x,-Zt.y,Zt.x,0,-Jt.y,Jt.x,0,-fn.y,fn.x,0];return!ys(t,An,En,Cn,pi)||(t=[1,0,0,0,1,0,0,0,1],!ys(t,An,En,Cn,pi))?!1:(mi.crossVectors(Zt,Jt),t=[mi.x,mi.y,mi.z],ys(t,An,En,Cn,pi))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Mt).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Mt).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(zt[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),zt[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),zt[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),zt[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),zt[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),zt[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),zt[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),zt[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(zt),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},zt=[new Z,new Z,new Z,new Z,new Z,new Z,new Z,new Z],Mt=new Z,di=new Lt,An=new Z,En=new Z,Cn=new Z,Zt=new Z,Jt=new Z,fn=new Z,Yn=new Z,pi=new Z,mi=new Z,dn=new Z;function ys(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){dn.fromArray(s,r);let f=i.x*Math.abs(dn.x)+i.y*Math.abs(dn.y)+i.z*Math.abs(dn.z),m=e.dot(dn),h=t.dot(dn),x=n.dot(dn);if(Math.max(-Math.max(m,h,x),Math.min(m,h,x))>f)return!1}return!0}var Ha=new Lt,Kn=new Z,vs=new Z,bn=class{constructor(e=new Z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Ha.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Kn.subVectors(e,this.center);let t=Kn.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Kn,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(vs.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Kn.copy(e.center).add(vs)),this.expandByPoint(Kn.copy(e.center).sub(vs))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Vt=new Z,_s=new Z,gi=new Z,$t=new Z,ws=new Z,xi=new Z,Ms=new Z,Oi=class{constructor(e=new Z,t=new Z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Vt)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Vt.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Vt.copy(this.origin).addScaledVector(this.direction,t),Vt.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){_s.copy(e).add(t).multiplyScalar(.5),gi.copy(t).sub(e).normalize(),$t.copy(this.origin).sub(_s);let r=e.distanceTo(t)*.5,o=-this.direction.dot(gi),f=$t.dot(this.direction),m=-$t.dot(gi),h=$t.lengthSq(),x=Math.abs(1-o*o),S,R,I,L;if(x>0)if(S=o*m-f,R=o*f-m,L=r*x,S>=0)if(R>=-L)if(R<=L){let w=1/x;S*=w,R*=w,I=S*(S+o*R+2*f)+R*(o*S+R+2*m)+h}else R=r,S=Math.max(0,-(o*R+f)),I=-S*S+R*(R+2*m)+h;else R=-r,S=Math.max(0,-(o*R+f)),I=-S*S+R*(R+2*m)+h;else R<=-L?(S=Math.max(0,-(-o*r+f)),R=S>0?-r:Math.min(Math.max(-r,-m),r),I=-S*S+R*(R+2*m)+h):R<=L?(S=0,R=Math.min(Math.max(-r,-m),r),I=R*(R+2*m)+h):(S=Math.max(0,-(o*r+f)),R=S>0?r:Math.min(Math.max(-r,-m),r),I=-S*S+R*(R+2*m)+h);else R=o>0?-r:r,S=Math.max(0,-(o*R+f)),I=-S*S+R*(R+2*m)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,S),i&&i.copy(_s).addScaledVector(gi,R),I}intersectSphere(e,t){Vt.subVectors(e.center,this.origin);let n=Vt.dot(this.direction),i=Vt.dot(Vt)-n*n,r=e.radius*e.radius;if(i>r)return null;let o=Math.sqrt(r-i),f=n-o,m=n+o;return m<0?null:f<0?this.at(m,t):this.at(f,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,f,m,h=1/this.direction.x,x=1/this.direction.y,S=1/this.direction.z,R=this.origin;return h>=0?(n=(e.min.x-R.x)*h,i=(e.max.x-R.x)*h):(n=(e.max.x-R.x)*h,i=(e.min.x-R.x)*h),x>=0?(r=(e.min.y-R.y)*x,o=(e.max.y-R.y)*x):(r=(e.max.y-R.y)*x,o=(e.min.y-R.y)*x),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),S>=0?(f=(e.min.z-R.z)*S,m=(e.max.z-R.z)*S):(f=(e.max.z-R.z)*S,m=(e.min.z-R.z)*S),n>m||f>i)||((f>n||n!==n)&&(n=f),(m<i||i!==i)&&(i=m),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Vt)!==null}intersectTriangle(e,t,n,i,r){ws.subVectors(t,e),xi.subVectors(n,e),Ms.crossVectors(ws,xi);let o=this.direction.dot(Ms),f;if(o>0){if(i)return null;f=1}else if(o<0)f=-1,o=-o;else return null;$t.subVectors(this.origin,e);let m=f*this.direction.dot(xi.crossVectors($t,xi));if(m<0)return null;let h=f*this.direction.dot(ws.cross($t));if(h<0||m+h>o)return null;let x=-f*$t.dot(Ms);return x<0?null:this.at(x/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},At=class s{constructor(e,t,n,i,r,o,f,m,h,x,S,R,I,L,w,M){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,f,m,h,x,S,R,I,L,w,M)}set(e,t,n,i,r,o,f,m,h,x,S,R,I,L,w,M){let d=this.elements;return d[0]=e,d[4]=t,d[8]=n,d[12]=i,d[1]=r,d[5]=o,d[9]=f,d[13]=m,d[2]=h,d[6]=x,d[10]=S,d[14]=R,d[3]=I,d[7]=L,d[11]=w,d[15]=M,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/Rn.setFromMatrixColumn(e,0).length(),r=1/Rn.setFromMatrixColumn(e,1).length(),o=1/Rn.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),f=Math.sin(n),m=Math.cos(i),h=Math.sin(i),x=Math.cos(r),S=Math.sin(r);if(e.order==="XYZ"){let R=o*x,I=o*S,L=f*x,w=f*S;t[0]=m*x,t[4]=-m*S,t[8]=h,t[1]=I+L*h,t[5]=R-w*h,t[9]=-f*m,t[2]=w-R*h,t[6]=L+I*h,t[10]=o*m}else if(e.order==="YXZ"){let R=m*x,I=m*S,L=h*x,w=h*S;t[0]=R+w*f,t[4]=L*f-I,t[8]=o*h,t[1]=o*S,t[5]=o*x,t[9]=-f,t[2]=I*f-L,t[6]=w+R*f,t[10]=o*m}else if(e.order==="ZXY"){let R=m*x,I=m*S,L=h*x,w=h*S;t[0]=R-w*f,t[4]=-o*S,t[8]=L+I*f,t[1]=I+L*f,t[5]=o*x,t[9]=w-R*f,t[2]=-o*h,t[6]=f,t[10]=o*m}else if(e.order==="ZYX"){let R=o*x,I=o*S,L=f*x,w=f*S;t[0]=m*x,t[4]=L*h-I,t[8]=R*h+w,t[1]=m*S,t[5]=w*h+R,t[9]=I*h-L,t[2]=-h,t[6]=f*m,t[10]=o*m}else if(e.order==="YZX"){let R=o*m,I=o*h,L=f*m,w=f*h;t[0]=m*x,t[4]=w-R*S,t[8]=L*S+I,t[1]=S,t[5]=o*x,t[9]=-f*x,t[2]=-h*x,t[6]=I*S+L,t[10]=R-w*S}else if(e.order==="XZY"){let R=o*m,I=o*h,L=f*m,w=f*h;t[0]=m*x,t[4]=-S,t[8]=h*x,t[1]=R*S+w,t[5]=o*x,t[9]=I*S-L,t[2]=L*S-I,t[6]=f*x,t[10]=w*S+R}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Wa,e,Xa)}lookAt(e,t,n){let i=this.elements;return pt.subVectors(e,t),pt.lengthSq()===0&&(pt.z=1),pt.normalize(),jt.crossVectors(n,pt),jt.lengthSq()===0&&(Math.abs(n.z)===1?pt.x+=1e-4:pt.z+=1e-4,pt.normalize(),jt.crossVectors(n,pt)),jt.normalize(),bi.crossVectors(pt,jt),i[0]=jt.x,i[4]=bi.x,i[8]=pt.x,i[1]=jt.y,i[5]=bi.y,i[9]=pt.y,i[2]=jt.z,i[6]=bi.z,i[10]=pt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],f=n[4],m=n[8],h=n[12],x=n[1],S=n[5],R=n[9],I=n[13],L=n[2],w=n[6],M=n[10],d=n[14],b=n[3],A=n[7],u=n[11],a=n[15],l=i[0],c=i[4],g=i[8],_=i[12],y=i[1],T=i[5],p=i[9],E=i[13],C=i[2],P=i[6],v=i[10],D=i[14],U=i[3],B=i[7],N=i[11],k=i[15];return r[0]=o*l+f*y+m*C+h*U,r[4]=o*c+f*T+m*P+h*B,r[8]=o*g+f*p+m*v+h*N,r[12]=o*_+f*E+m*D+h*k,r[1]=x*l+S*y+R*C+I*U,r[5]=x*c+S*T+R*P+I*B,r[9]=x*g+S*p+R*v+I*N,r[13]=x*_+S*E+R*D+I*k,r[2]=L*l+w*y+M*C+d*U,r[6]=L*c+w*T+M*P+d*B,r[10]=L*g+w*p+M*v+d*N,r[14]=L*_+w*E+M*D+d*k,r[3]=b*l+A*y+u*C+a*U,r[7]=b*c+A*T+u*P+a*B,r[11]=b*g+A*p+u*v+a*N,r[15]=b*_+A*E+u*D+a*k,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],f=e[5],m=e[9],h=e[13],x=e[2],S=e[6],R=e[10],I=e[14],L=e[3],w=e[7],M=e[11],d=e[15];return L*(+r*m*S-i*h*S-r*f*R+n*h*R+i*f*I-n*m*I)+w*(+t*m*I-t*h*R+r*o*R-i*o*I+i*h*x-r*m*x)+M*(+t*h*S-t*f*I-r*o*S+n*o*I+r*f*x-n*h*x)+d*(-i*f*x-t*m*S+t*f*R+i*o*S-n*o*R+n*m*x)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],f=e[5],m=e[6],h=e[7],x=e[8],S=e[9],R=e[10],I=e[11],L=e[12],w=e[13],M=e[14],d=e[15],b=S*M*h-w*R*h+w*m*I-f*M*I-S*m*d+f*R*d,A=L*R*h-x*M*h-L*m*I+o*M*I+x*m*d-o*R*d,u=x*w*h-L*S*h+L*f*I-o*w*I-x*f*d+o*S*d,a=L*S*m-x*w*m-L*f*R+o*w*R+x*f*M-o*S*M,l=t*b+n*A+i*u+r*a;if(l===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let c=1/l;return e[0]=b*c,e[1]=(w*R*r-S*M*r-w*i*I+n*M*I+S*i*d-n*R*d)*c,e[2]=(f*M*r-w*m*r+w*i*h-n*M*h-f*i*d+n*m*d)*c,e[3]=(S*m*r-f*R*r-S*i*h+n*R*h+f*i*I-n*m*I)*c,e[4]=A*c,e[5]=(x*M*r-L*R*r+L*i*I-t*M*I-x*i*d+t*R*d)*c,e[6]=(L*m*r-o*M*r-L*i*h+t*M*h+o*i*d-t*m*d)*c,e[7]=(o*R*r-x*m*r+x*i*h-t*R*h-o*i*I+t*m*I)*c,e[8]=u*c,e[9]=(L*S*r-x*w*r-L*n*I+t*w*I+x*n*d-t*S*d)*c,e[10]=(o*w*r-L*f*r+L*n*h-t*w*h-o*n*d+t*f*d)*c,e[11]=(x*f*r-o*S*r-x*n*h+t*S*h+o*n*I-t*f*I)*c,e[12]=a*c,e[13]=(x*w*i-L*S*i+L*n*R-t*w*R-x*n*M+t*S*M)*c,e[14]=(L*f*i-o*w*i-L*n*m+t*w*m+o*n*M-t*f*M)*c,e[15]=(o*S*i-x*f*i+x*n*m-t*S*m-o*n*R+t*f*R)*c,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,f=e.y,m=e.z,h=r*o,x=r*f;return this.set(h*o+n,h*f-i*m,h*m+i*f,0,h*f+i*m,x*f+n,x*m-i*o,0,h*m-i*f,x*m+i*o,r*m*m+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,o=t._y,f=t._z,m=t._w,h=r+r,x=o+o,S=f+f,R=r*h,I=r*x,L=r*S,w=o*x,M=o*S,d=f*S,b=m*h,A=m*x,u=m*S,a=n.x,l=n.y,c=n.z;return i[0]=(1-(w+d))*a,i[1]=(I+u)*a,i[2]=(L-A)*a,i[3]=0,i[4]=(I-u)*l,i[5]=(1-(R+d))*l,i[6]=(M+b)*l,i[7]=0,i[8]=(L+A)*c,i[9]=(M-b)*c,i[10]=(1-(R+w))*c,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,r=Rn.set(i[0],i[1],i[2]).length(),o=Rn.set(i[4],i[5],i[6]).length(),f=Rn.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],St.copy(this);let h=1/r,x=1/o,S=1/f;return St.elements[0]*=h,St.elements[1]*=h,St.elements[2]*=h,St.elements[4]*=x,St.elements[5]*=x,St.elements[6]*=x,St.elements[8]*=S,St.elements[9]*=S,St.elements[10]*=S,t.setFromRotationMatrix(St),n.x=r,n.y=o,n.z=f,this}makePerspective(e,t,n,i,r,o,f=$n,m=!1){let h=this.elements,x=2*r/(t-e),S=2*r/(n-i),R=(t+e)/(t-e),I=(n+i)/(n-i),L,w;if(m)L=r/(o-r),w=o*r/(o-r);else if(f===$n)L=-(o+r)/(o-r),w=-2*o*r/(o-r);else if(f===qs)L=-o/(o-r),w=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+f);return h[0]=x,h[4]=0,h[8]=R,h[12]=0,h[1]=0,h[5]=S,h[9]=I,h[13]=0,h[2]=0,h[6]=0,h[10]=L,h[14]=w,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,t,n,i,r,o,f=$n,m=!1){let h=this.elements,x=2/(t-e),S=2/(n-i),R=-(t+e)/(t-e),I=-(n+i)/(n-i),L,w;if(m)L=1/(o-r),w=o/(o-r);else if(f===$n)L=-2/(o-r),w=-(o+r)/(o-r);else if(f===qs)L=-1/(o-r),w=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+f);return h[0]=x,h[4]=0,h[8]=0,h[12]=R,h[1]=0,h[5]=S,h[9]=0,h[13]=I,h[2]=0,h[6]=0,h[10]=L,h[14]=w,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Rn=new Z,St=new At,Wa=new Z(0,0,0),Xa=new Z(1,1,1),jt=new Z,bi=new Z,pt=new Z,Dr=new At,Lr=new Et,nn=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],o=i[4],f=i[8],m=i[1],h=i[5],x=i[9],S=i[2],R=i[6],I=i[10];switch(t){case"XYZ":this._y=Math.asin(Ae(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(-x,I),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(R,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Ae(x,-1,1)),Math.abs(x)<.9999999?(this._y=Math.atan2(f,I),this._z=Math.atan2(m,h)):(this._y=Math.atan2(-S,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ae(R,-1,1)),Math.abs(R)<.9999999?(this._y=Math.atan2(-S,I),this._z=Math.atan2(-o,h)):(this._y=0,this._z=Math.atan2(m,r));break;case"ZYX":this._y=Math.asin(-Ae(S,-1,1)),Math.abs(S)<.9999999?(this._x=Math.atan2(R,I),this._z=Math.atan2(m,r)):(this._x=0,this._z=Math.atan2(-o,h));break;case"YZX":this._z=Math.asin(Ae(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(-x,h),this._y=Math.atan2(-S,r)):(this._x=0,this._y=Math.atan2(f,I));break;case"XZY":this._z=Math.asin(-Ae(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(R,h),this._y=Math.atan2(f,r)):(this._x=Math.atan2(-x,I),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Dr.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Dr,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Lr.setFromEuler(this),this.setFromQuaternion(Lr,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};nn.DEFAULT_ORDER="XYZ";var zi=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},qa=0,Nr=new Z,Pn=new Et,Gt=new At,yi=new Z,Zn=new Z,Ya=new Z,Ka=new Et,Fr=new Z(1,0,0),Ur=new Z(0,1,0),kr=new Z(0,0,1),Br={type:"added"},Za={type:"removed"},In={type:"childadded",child:null},Ss={type:"childremoved",child:null},qt=class s extends gn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:qa++}),this.uuid=tn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new Z,t=new nn,n=new Et,i=new Z(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new At},normalMatrix:{value:new Me}}),this.matrix=new At,this.matrixWorld=new At,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new zi,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Pn.setFromAxisAngle(e,t),this.quaternion.multiply(Pn),this}rotateOnWorldAxis(e,t){return Pn.setFromAxisAngle(e,t),this.quaternion.premultiply(Pn),this}rotateX(e){return this.rotateOnAxis(Fr,e)}rotateY(e){return this.rotateOnAxis(Ur,e)}rotateZ(e){return this.rotateOnAxis(kr,e)}translateOnAxis(e,t){return Nr.copy(e).applyQuaternion(this.quaternion),this.position.add(Nr.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Fr,e)}translateY(e){return this.translateOnAxis(Ur,e)}translateZ(e){return this.translateOnAxis(kr,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Gt.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?yi.copy(e):yi.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Zn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Gt.lookAt(Zn,yi,this.up):Gt.lookAt(yi,Zn,this.up),this.quaternion.setFromRotationMatrix(Gt),i&&(Gt.extractRotation(i.matrixWorld),Pn.setFromRotationMatrix(Gt),this.quaternion.premultiply(Pn.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Br),In.child=e,this.dispatchEvent(In),In.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Za),Ss.child=e,this.dispatchEvent(Ss),Ss.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Gt.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Gt.multiply(e.parent.matrixWorld)),e.applyMatrix4(Gt),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Br),In.child=e,this.dispatchEvent(In),In.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zn,e,Ya),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zn,Ka,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(f=>({...f,boundingBox:f.boundingBox?f.boundingBox.toJSON():void 0,boundingSphere:f.boundingSphere?f.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(f=>({...f})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(f,m){return f[m.uuid]===void 0&&(f[m.uuid]=m.toJSON(e)),m.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let f=this.geometry.parameters;if(f!==void 0&&f.shapes!==void 0){let m=f.shapes;if(Array.isArray(m))for(let h=0,x=m.length;h<x;h++){let S=m[h];r(e.shapes,S)}else r(e.shapes,m)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let f=[];for(let m=0,h=this.material.length;m<h;m++)f.push(r(e.materials,this.material[m]));i.material=f}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let f=0;f<this.children.length;f++)i.children.push(this.children[f].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let f=0;f<this.animations.length;f++){let m=this.animations[f];i.animations.push(r(e.animations,m))}}if(t){let f=o(e.geometries),m=o(e.materials),h=o(e.textures),x=o(e.images),S=o(e.shapes),R=o(e.skeletons),I=o(e.animations),L=o(e.nodes);f.length>0&&(n.geometries=f),m.length>0&&(n.materials=m),h.length>0&&(n.textures=h),x.length>0&&(n.images=x),S.length>0&&(n.shapes=S),R.length>0&&(n.skeletons=R),I.length>0&&(n.animations=I),L.length>0&&(n.nodes=L)}return n.object=i,n;function o(f){let m=[];for(let h in f){let x=f[h];delete x.metadata,m.push(x)}return m}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};qt.DEFAULT_UP=new Z(0,1,0);qt.DEFAULT_MATRIX_AUTO_UPDATE=!0;qt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Tt=new Z,Ht=new Z,Ts=new Z,Wt=new Z,Dn=new Z,Ln=new Z,Or=new Z,As=new Z,Es=new Z,Cs=new Z,Rs=new Dt,Ps=new Dt,Is=new Dt,en=class s{constructor(e=new Z,t=new Z,n=new Z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Tt.subVectors(e,t),i.cross(Tt);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){Tt.subVectors(i,t),Ht.subVectors(n,t),Ts.subVectors(e,t);let o=Tt.dot(Tt),f=Tt.dot(Ht),m=Tt.dot(Ts),h=Ht.dot(Ht),x=Ht.dot(Ts),S=o*h-f*f;if(S===0)return r.set(0,0,0),null;let R=1/S,I=(h*m-f*x)*R,L=(o*x-f*m)*R;return r.set(1-I-L,L,I)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Wt)===null?!1:Wt.x>=0&&Wt.y>=0&&Wt.x+Wt.y<=1}static getInterpolation(e,t,n,i,r,o,f,m){return this.getBarycoord(e,t,n,i,Wt)===null?(m.x=0,m.y=0,"z"in m&&(m.z=0),"w"in m&&(m.w=0),null):(m.setScalar(0),m.addScaledVector(r,Wt.x),m.addScaledVector(o,Wt.y),m.addScaledVector(f,Wt.z),m)}static getInterpolatedAttribute(e,t,n,i,r,o){return Rs.setScalar(0),Ps.setScalar(0),Is.setScalar(0),Rs.fromBufferAttribute(e,t),Ps.fromBufferAttribute(e,n),Is.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(Rs,r.x),o.addScaledVector(Ps,r.y),o.addScaledVector(Is,r.z),o}static isFrontFacing(e,t,n,i){return Tt.subVectors(n,t),Ht.subVectors(e,t),Tt.cross(Ht).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Tt.subVectors(this.c,this.b),Ht.subVectors(this.a,this.b),Tt.cross(Ht).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,o,f;Dn.subVectors(i,n),Ln.subVectors(r,n),As.subVectors(e,n);let m=Dn.dot(As),h=Ln.dot(As);if(m<=0&&h<=0)return t.copy(n);Es.subVectors(e,i);let x=Dn.dot(Es),S=Ln.dot(Es);if(x>=0&&S<=x)return t.copy(i);let R=m*S-x*h;if(R<=0&&m>=0&&x<=0)return o=m/(m-x),t.copy(n).addScaledVector(Dn,o);Cs.subVectors(e,r);let I=Dn.dot(Cs),L=Ln.dot(Cs);if(L>=0&&I<=L)return t.copy(r);let w=I*h-m*L;if(w<=0&&h>=0&&L<=0)return f=h/(h-L),t.copy(n).addScaledVector(Ln,f);let M=x*L-I*S;if(M<=0&&S-x>=0&&I-L>=0)return Or.subVectors(r,i),f=(S-x)/(S-x+(I-L)),t.copy(i).addScaledVector(Or,f);let d=1/(M+w+R);return o=w*d,f=R*d,t.copy(n).addScaledVector(Dn,o).addScaledVector(Ln,f)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},qr={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qt={h:0,s:0,l:0},vi={h:0,s:0,l:0};function Ds(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var Ue=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=vt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,yt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=yt.workingColorSpace){return this.r=e,this.g=t,this.b=n,yt.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=yt.workingColorSpace){if(e=Oa(e,1),t=Ae(t,0,1),n=Ae(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Ds(o,r,e+1/3),this.g=Ds(o,r,e),this.b=Ds(o,r,e-1/3)}return yt.colorSpaceToWorking(this,i),this}setStyle(e,t=vt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=i[1],f=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(f))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(f))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(f))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=vt){let n=qr[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Xt(e.r),this.g=Xt(e.g),this.b=Xt(e.b),this}copyLinearToSRGB(e){return this.r=Un(e.r),this.g=Un(e.g),this.b=Un(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=vt){return yt.workingToColorSpace(rt.copy(this),e),Math.round(Ae(rt.r*255,0,255))*65536+Math.round(Ae(rt.g*255,0,255))*256+Math.round(Ae(rt.b*255,0,255))}getHexString(e=vt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=yt.workingColorSpace){yt.workingToColorSpace(rt.copy(this),t);let n=rt.r,i=rt.g,r=rt.b,o=Math.max(n,i,r),f=Math.min(n,i,r),m,h,x=(f+o)/2;if(f===o)m=0,h=0;else{let S=o-f;switch(h=x<=.5?S/(o+f):S/(2-o-f),o){case n:m=(i-r)/S+(i<r?6:0);break;case i:m=(r-n)/S+2;break;case r:m=(n-i)/S+4;break}m/=6}return e.h=m,e.s=h,e.l=x,e}getRGB(e,t=yt.workingColorSpace){return yt.workingToColorSpace(rt.copy(this),t),e.r=rt.r,e.g=rt.g,e.b=rt.b,e}getStyle(e=vt){yt.workingToColorSpace(rt.copy(this),e);let t=rt.r,n=rt.g,i=rt.b;return e!==vt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Qt),this.setHSL(Qt.h+e,Qt.s+t,Qt.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Qt),e.getHSL(vi);let n=ps(Qt.h,vi.h,t),i=ps(Qt.s,vi.s,t),r=ps(Qt.l,vi.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},rt=new Ue;Ue.NAMES=qr;var Ja=0,Vi=class extends gn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ja++}),this.uuid=tn(),this.name="",this.type="Material",this.blending=Fs,this.side=Di,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ks,this.blendDst=Bs,this.blendEquation=Us,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ue(0,0,0),this.blendAlpha=0,this.depthFunc=jn,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Xs,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=mn,this.stencilZFail=mn,this.stencilZPass=mn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Fs&&(n.blending=this.blending),this.side!==Di&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ks&&(n.blendSrc=this.blendSrc),this.blendDst!==Bs&&(n.blendDst=this.blendDst),this.blendEquation!==Us&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==jn&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Xs&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==mn&&(n.stencilFail=this.stencilFail),this.stencilZFail!==mn&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==mn&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let f in r){let m=r[f];delete m.metadata,o.push(m)}return o}if(t){let r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},kn=class extends Vi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new nn,this.combine=Hr,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var qe=new Z,_i=new Ze,$a=0,at=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:$a++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ui,this.updateRanges=[],this.gpuType=Wr,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)_i.fromBufferAttribute(this,t),_i.applyMatrix3(e),this.setXY(t,_i.x,_i.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)qe.fromBufferAttribute(this,t),qe.applyMatrix3(e),this.setXYZ(t,qe.x,qe.y,qe.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)qe.fromBufferAttribute(this,t),qe.applyMatrix4(e),this.setXYZ(t,qe.x,qe.y,qe.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)qe.fromBufferAttribute(this,t),qe.applyNormalMatrix(e),this.setXYZ(t,qe.x,qe.y,qe.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)qe.fromBufferAttribute(this,t),qe.transformDirection(e),this.setXYZ(t,qe.x,qe.y,qe.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=It(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Fe(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=It(t,this.array)),t}setX(e,t){return this.normalized&&(t=Fe(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=It(t,this.array)),t}setY(e,t){return this.normalized&&(t=Fe(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=It(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Fe(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=It(t,this.array)),t}setW(e,t){return this.normalized&&(t=Fe(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Fe(t,this.array),n=Fe(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=Fe(t,this.array),n=Fe(n,this.array),i=Fe(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=Fe(t,this.array),n=Fe(n,this.array),i=Fe(i,this.array),r=Fe(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ui&&(e.usage=this.usage),e}};var Gi=class extends at{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Hi=class extends at{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Wi=class extends at{constructor(e,t,n){super(new Float32Array(e),t,n)}},ja=0,bt=new At,Ls=new qt,Nn=new Z,mt=new Lt,Jn=new Lt,$e=new Z,yn=class s extends gn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ja++}),this.uuid=tn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Xr(e)?Hi:Gi)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Me().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return bt.makeRotationFromQuaternion(e),this.applyMatrix4(bt),this}rotateX(e){return bt.makeRotationX(e),this.applyMatrix4(bt),this}rotateY(e){return bt.makeRotationY(e),this.applyMatrix4(bt),this}rotateZ(e){return bt.makeRotationZ(e),this.applyMatrix4(bt),this}translate(e,t,n){return bt.makeTranslation(e,t,n),this.applyMatrix4(bt),this}scale(e,t,n){return bt.makeScale(e,t,n),this.applyMatrix4(bt),this}lookAt(e){return Ls.lookAt(e),Ls.updateMatrix(),this.applyMatrix4(Ls.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Nn).negate(),this.translate(Nn.x,Nn.y,Nn.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Wi(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Lt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Z(-1/0,-1/0,-1/0),new Z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];mt.setFromBufferAttribute(r),this.morphTargetsRelative?($e.addVectors(this.boundingBox.min,mt.min),this.boundingBox.expandByPoint($e),$e.addVectors(this.boundingBox.max,mt.max),this.boundingBox.expandByPoint($e)):(this.boundingBox.expandByPoint(mt.min),this.boundingBox.expandByPoint(mt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new bn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Z,1/0);return}if(e){let n=this.boundingSphere.center;if(mt.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let f=t[r];Jn.setFromBufferAttribute(f),this.morphTargetsRelative?($e.addVectors(mt.min,Jn.min),mt.expandByPoint($e),$e.addVectors(mt.max,Jn.max),mt.expandByPoint($e)):(mt.expandByPoint(Jn.min),mt.expandByPoint(Jn.max))}mt.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)$e.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared($e));if(t)for(let r=0,o=t.length;r<o;r++){let f=t[r],m=this.morphTargetsRelative;for(let h=0,x=f.count;h<x;h++)$e.fromBufferAttribute(f,h),m&&(Nn.fromBufferAttribute(e,h),$e.add(Nn)),i=Math.max(i,n.distanceToSquared($e))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new at(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),f=[],m=[];for(let g=0;g<n.count;g++)f[g]=new Z,m[g]=new Z;let h=new Z,x=new Z,S=new Z,R=new Ze,I=new Ze,L=new Ze,w=new Z,M=new Z;function d(g,_,y){h.fromBufferAttribute(n,g),x.fromBufferAttribute(n,_),S.fromBufferAttribute(n,y),R.fromBufferAttribute(r,g),I.fromBufferAttribute(r,_),L.fromBufferAttribute(r,y),x.sub(h),S.sub(h),I.sub(R),L.sub(R);let T=1/(I.x*L.y-L.x*I.y);isFinite(T)&&(w.copy(x).multiplyScalar(L.y).addScaledVector(S,-I.y).multiplyScalar(T),M.copy(S).multiplyScalar(I.x).addScaledVector(x,-L.x).multiplyScalar(T),f[g].add(w),f[_].add(w),f[y].add(w),m[g].add(M),m[_].add(M),m[y].add(M))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let g=0,_=b.length;g<_;++g){let y=b[g],T=y.start,p=y.count;for(let E=T,C=T+p;E<C;E+=3)d(e.getX(E+0),e.getX(E+1),e.getX(E+2))}let A=new Z,u=new Z,a=new Z,l=new Z;function c(g){a.fromBufferAttribute(i,g),l.copy(a);let _=f[g];A.copy(_),A.sub(a.multiplyScalar(a.dot(_))).normalize(),u.crossVectors(l,_);let T=u.dot(m[g])<0?-1:1;o.setXYZW(g,A.x,A.y,A.z,T)}for(let g=0,_=b.length;g<_;++g){let y=b[g],T=y.start,p=y.count;for(let E=T,C=T+p;E<C;E+=3)c(e.getX(E+0)),c(e.getX(E+1)),c(e.getX(E+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new at(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let R=0,I=n.count;R<I;R++)n.setXYZ(R,0,0,0);let i=new Z,r=new Z,o=new Z,f=new Z,m=new Z,h=new Z,x=new Z,S=new Z;if(e)for(let R=0,I=e.count;R<I;R+=3){let L=e.getX(R+0),w=e.getX(R+1),M=e.getX(R+2);i.fromBufferAttribute(t,L),r.fromBufferAttribute(t,w),o.fromBufferAttribute(t,M),x.subVectors(o,r),S.subVectors(i,r),x.cross(S),f.fromBufferAttribute(n,L),m.fromBufferAttribute(n,w),h.fromBufferAttribute(n,M),f.add(x),m.add(x),h.add(x),n.setXYZ(L,f.x,f.y,f.z),n.setXYZ(w,m.x,m.y,m.z),n.setXYZ(M,h.x,h.y,h.z)}else for(let R=0,I=t.count;R<I;R+=3)i.fromBufferAttribute(t,R+0),r.fromBufferAttribute(t,R+1),o.fromBufferAttribute(t,R+2),x.subVectors(o,r),S.subVectors(i,r),x.cross(S),n.setXYZ(R+0,x.x,x.y,x.z),n.setXYZ(R+1,x.x,x.y,x.z),n.setXYZ(R+2,x.x,x.y,x.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)$e.fromBufferAttribute(e,t),$e.normalize(),e.setXYZ(t,$e.x,$e.y,$e.z)}toNonIndexed(){function e(f,m){let h=f.array,x=f.itemSize,S=f.normalized,R=new h.constructor(m.length*x),I=0,L=0;for(let w=0,M=m.length;w<M;w++){f.isInterleavedBufferAttribute?I=m[w]*f.data.stride+f.offset:I=m[w]*x;for(let d=0;d<x;d++)R[L++]=h[I++]}return new at(R,x,S)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let f in i){let m=i[f],h=e(m,n);t.setAttribute(f,h)}let r=this.morphAttributes;for(let f in r){let m=[],h=r[f];for(let x=0,S=h.length;x<S;x++){let R=h[x],I=e(R,n);m.push(I)}t.morphAttributes[f]=m}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let f=0,m=o.length;f<m;f++){let h=o[f];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let m=this.parameters;for(let h in m)m[h]!==void 0&&(e[h]=m[h]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let m in n){let h=n[m];e.data.attributes[m]=h.toJSON(e.data)}let i={},r=!1;for(let m in this.morphAttributes){let h=this.morphAttributes[m],x=[];for(let S=0,R=h.length;S<R;S++){let I=h[S];x.push(I.toJSON(e.data))}x.length>0&&(i[m]=x,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let f=this.boundingSphere;return f!==null&&(e.data.boundingSphere=f.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let h in i){let x=i[h];this.setAttribute(h,x.clone(t))}let r=e.morphAttributes;for(let h in r){let x=[],S=r[h];for(let R=0,I=S.length;R<I;R++)x.push(S[R].clone(t));this.morphAttributes[h]=x}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let h=0,x=o.length;h<x;h++){let S=o[h];this.addGroup(S.start,S.count,S.materialIndex)}let f=e.boundingBox;f!==null&&(this.boundingBox=f.clone());let m=e.boundingSphere;return m!==null&&(this.boundingSphere=m.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},zr=new At,pn=new Oi,wi=new bn,Vr=new Z,Mi=new Z,Si=new Z,Ti=new Z,Ns=new Z,Ai=new Z,Gr=new Z,Ei=new Z,Bn=class extends qt{constructor(e=new yn,t=new kn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let f=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[f]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let f=this.morphTargetInfluences;if(r&&f){Ai.set(0,0,0);for(let m=0,h=r.length;m<h;m++){let x=f[m],S=r[m];x!==0&&(Ns.fromBufferAttribute(S,e),o?Ai.addScaledVector(Ns,x):Ai.addScaledVector(Ns.sub(t),x))}t.add(Ai)}return t}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),wi.copy(n.boundingSphere),wi.applyMatrix4(r),pn.copy(e.ray).recast(e.near),!(wi.containsPoint(pn.origin)===!1&&(pn.intersectSphere(wi,Vr)===null||pn.origin.distanceToSquared(Vr)>(e.far-e.near)**2))&&(zr.copy(r).invert(),pn.copy(e.ray).applyMatrix4(zr),!(n.boundingBox!==null&&pn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,pn)))}_computeIntersections(e,t,n){let i,r=this.geometry,o=this.material,f=r.index,m=r.attributes.position,h=r.attributes.uv,x=r.attributes.uv1,S=r.attributes.normal,R=r.groups,I=r.drawRange;if(f!==null)if(Array.isArray(o))for(let L=0,w=R.length;L<w;L++){let M=R[L],d=o[M.materialIndex],b=Math.max(M.start,I.start),A=Math.min(f.count,Math.min(M.start+M.count,I.start+I.count));for(let u=b,a=A;u<a;u+=3){let l=f.getX(u),c=f.getX(u+1),g=f.getX(u+2);i=Ci(this,d,e,n,h,x,S,l,c,g),i&&(i.faceIndex=Math.floor(u/3),i.face.materialIndex=M.materialIndex,t.push(i))}}else{let L=Math.max(0,I.start),w=Math.min(f.count,I.start+I.count);for(let M=L,d=w;M<d;M+=3){let b=f.getX(M),A=f.getX(M+1),u=f.getX(M+2);i=Ci(this,o,e,n,h,x,S,b,A,u),i&&(i.faceIndex=Math.floor(M/3),t.push(i))}}else if(m!==void 0)if(Array.isArray(o))for(let L=0,w=R.length;L<w;L++){let M=R[L],d=o[M.materialIndex],b=Math.max(M.start,I.start),A=Math.min(m.count,Math.min(M.start+M.count,I.start+I.count));for(let u=b,a=A;u<a;u+=3){let l=u,c=u+1,g=u+2;i=Ci(this,d,e,n,h,x,S,l,c,g),i&&(i.faceIndex=Math.floor(u/3),i.face.materialIndex=M.materialIndex,t.push(i))}}else{let L=Math.max(0,I.start),w=Math.min(m.count,I.start+I.count);for(let M=L,d=w;M<d;M+=3){let b=M,A=M+1,u=M+2;i=Ci(this,o,e,n,h,x,S,b,A,u),i&&(i.faceIndex=Math.floor(M/3),t.push(i))}}}};function Qa(s,e,t,n,i,r,o,f){let m;if(e.side===Js?m=n.intersectTriangle(o,r,i,!0,f):m=n.intersectTriangle(i,r,o,e.side===Di,f),m===null)return null;Ei.copy(f),Ei.applyMatrix4(s.matrixWorld);let h=t.ray.origin.distanceTo(Ei);return h<t.near||h>t.far?null:{distance:h,point:Ei.clone(),object:s}}function Ci(s,e,t,n,i,r,o,f,m,h){s.getVertexPosition(f,Mi),s.getVertexPosition(m,Si),s.getVertexPosition(h,Ti);let x=Qa(s,e,t,n,Mi,Si,Ti,Gr);if(x){let S=new Z;en.getBarycoord(Gr,Mi,Si,Ti,S),i&&(x.uv=en.getInterpolatedAttribute(i,f,m,h,S,new Ze)),r&&(x.uv1=en.getInterpolatedAttribute(r,f,m,h,S,new Ze)),o&&(x.normal=en.getInterpolatedAttribute(o,f,m,h,S,new Z),x.normal.dot(n.direction)>0&&x.normal.multiplyScalar(-1));let R={a:f,b:m,c:h,normal:new Z,materialIndex:0};en.getNormal(Mi,Si,Ti,R.normal),x.face=R,x.barycoord=S}return x}function Yr(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function ct(s){let e={};for(let t=0;t<s.length;t++){let n=Yr(s[t]);for(let i in n)e[i]=n[i]}return e}var ti=class extends qt{constructor(){super(),this.isGroup=!0,this.type="Group"}};var On=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ui,this.updateRanges=[],this.version=0,this.uuid=tn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=tn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=tn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},lt=new Z,zn=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)lt.fromBufferAttribute(this,t),lt.applyMatrix4(e),this.setXYZ(t,lt.x,lt.y,lt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)lt.fromBufferAttribute(this,t),lt.applyNormalMatrix(e),this.setXYZ(t,lt.x,lt.y,lt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)lt.fromBufferAttribute(this,t),lt.transformDirection(e),this.setXYZ(t,lt.x,lt.y,lt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=It(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Fe(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Fe(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Fe(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Fe(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Fe(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=It(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=It(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=It(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=It(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Fe(t,this.array),n=Fe(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Fe(t,this.array),n=Fe(n,this.array),i=Fe(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Fe(t,this.array),n=Fe(n,this.array),i=Fe(i,this.array),r=Fe(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new at(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};function Ri(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function eo(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}var vn=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let f=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===f)break;if(r=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=r)){let f=t[1];e<f&&(n=2,r=f);for(let m=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===m)break;if(i=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let f=n+o>>>1;e<t[f]?o=f:n=f+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Xi=class extends vn{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:zs,endingEnd:zs}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,o=e+1,f=i[r],m=i[o];if(f===void 0)switch(this.getSettings_().endingStart){case Vs:r=e,f=2*t-n;break;case Gs:r=i.length-2,f=t+i[r]-i[r+1];break;default:r=e,f=n}if(m===void 0)switch(this.getSettings_().endingEnd){case Vs:o=e,m=2*n-t;break;case Gs:o=1,m=n+i[1]-i[0];break;default:o=e-1,m=t}let h=(n-t)*.5,x=this.valueSize;this._weightPrev=h/(t-f),this._weightNext=h/(m-n),this._offsetPrev=r*x,this._offsetNext=o*x}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,f=this.valueSize,m=e*f,h=m-f,x=this._offsetPrev,S=this._offsetNext,R=this._weightPrev,I=this._weightNext,L=(n-t)/(i-t),w=L*L,M=w*L,d=-R*M+2*R*w-R*L,b=(1+R)*M+(-1.5-2*R)*w+(-.5+R)*L+1,A=(-1-I)*M+(1.5+I)*w+.5*L,u=I*M-I*w;for(let a=0;a!==f;++a)r[a]=d*o[x+a]+b*o[h+a]+A*o[m+a]+u*o[S+a];return r}},qi=class extends vn{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,f=this.valueSize,m=e*f,h=m-f,x=(n-t)/(i-t),S=1-x;for(let R=0;R!==f;++R)r[R]=o[h+R]*S+o[m+R]*x;return r}},Yi=class extends vn{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},gt=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ri(t,this.TimeBufferType),this.values=Ri(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ri(e.times,Array),values:Ri(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Yi(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new qi(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Xi(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Qn:t=this.InterpolantFactoryMethodDiscrete;break;case Fi:t=this.InterpolantFactoryMethodLinear;break;case Pi:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Qn;case this.InterpolantFactoryMethodLinear:return Fi;case this.InterpolantFactoryMethodSmooth:return Pi}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let f=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*f,o*f)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let f=0;f!==r;f++){let m=n[f];if(typeof m=="number"&&isNaN(m)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,f,m),e=!1;break}if(o!==null&&o>m){console.error("THREE.KeyframeTrack: Out of order keys.",this,f,m,o),e=!1;break}o=m}if(i!==void 0&&eo(i))for(let f=0,m=i.length;f!==m;++f){let h=i[f];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,f,h),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Pi,r=e.length-1,o=1;for(let f=1;f<r;++f){let m=!1,h=e[f],x=e[f+1];if(h!==x&&(f!==1||h!==e[0]))if(i)m=!0;else{let S=f*n,R=S-n,I=S+n;for(let L=0;L!==n;++L){let w=t[S+L];if(w!==t[R+L]||w!==t[I+L]){m=!0;break}}}if(m){if(f!==o){e[o]=e[f];let S=f*n,R=o*n;for(let I=0;I!==n;++I)t[R+I]=t[S+I]}++o}}if(r>0){e[o]=e[r];for(let f=r*n,m=o*n,h=0;h!==n;++h)t[m+h]=t[f+h];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};gt.prototype.ValueTypeName="";gt.prototype.TimeBufferType=Float32Array;gt.prototype.ValueBufferType=Float32Array;gt.prototype.DefaultInterpolation=Fi;var sn=class extends gt{constructor(e,t,n){super(e,t,n)}};sn.prototype.ValueTypeName="bool";sn.prototype.ValueBufferType=Array;sn.prototype.DefaultInterpolation=Qn;sn.prototype.InterpolantFactoryMethodLinear=void 0;sn.prototype.InterpolantFactoryMethodSmooth=void 0;var Ki=class extends gt{constructor(e,t,n,i){super(e,t,n,i)}};Ki.prototype.ValueTypeName="color";var Zi=class extends gt{constructor(e,t,n,i){super(e,t,n,i)}};Zi.prototype.ValueTypeName="number";var Ji=class extends vn{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,f=this.valueSize,m=(n-t)/(i-t),h=e*f;for(let x=h+f;h!==x;h+=4)Et.slerpFlat(r,0,o,h-f,o,h,m);return r}},ni=class extends gt{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new Ji(this.times,this.values,this.getValueSize(),e)}};ni.prototype.ValueTypeName="quaternion";ni.prototype.InterpolantFactoryMethodSmooth=void 0;var rn=class extends gt{constructor(e,t,n){super(e,t,n)}};rn.prototype.ValueTypeName="string";rn.prototype.ValueBufferType=Array;rn.prototype.DefaultInterpolation=Qn;rn.prototype.InterpolantFactoryMethodLinear=void 0;rn.prototype.InterpolantFactoryMethodSmooth=void 0;var $i=class extends gt{constructor(e,t,n,i){super(e,t,n,i)}};$i.prototype.ValueTypeName="vector";var ji=class{constructor(e,t,n){let i=this,r=!1,o=0,f=0,m,h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(x){f++,r===!1&&i.onStart!==void 0&&i.onStart(x,o,f),r=!0},this.itemEnd=function(x){o++,i.onProgress!==void 0&&i.onProgress(x,o,f),o===f&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(x){i.onError!==void 0&&i.onError(x)},this.resolveURL=function(x){return m?m(x):x},this.setURLModifier=function(x){return m=x,this},this.addHandler=function(x,S){return h.push(x,S),this},this.removeHandler=function(x){let S=h.indexOf(x);return S!==-1&&h.splice(S,2),this},this.getHandler=function(x){for(let S=0,R=h.length;S<R;S+=2){let I=h[S],L=h[S+1];if(I.global&&(I.lastIndex=0),I.test(x))return L}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Kr=new ji,Qi=class{constructor(e){this.manager=e!==void 0?e:Kr,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Qi.DEFAULT_MATERIAL_NAME="__DEFAULT";var lr="\\[\\]\\.:\\/",to=new RegExp("["+lr+"]","g"),cr="[^"+lr+"]",no="[^"+lr.replace("\\.","")+"]",io=/((?:WC+[\/:])*)/.source.replace("WC",cr),so=/(WCOD+)?/.source.replace("WCOD",no),ro=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",cr),ao=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",cr),oo=new RegExp("^"+io+so+ro+ao+"$"),lo=["material","materials","bones","map"],Zs=class{constructor(e,t,n){let i=n||Ve.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ve=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(to,"")}static parseTrackName(e){let t=oo.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);lo.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let f=r[o];if(f.name===t||f.uuid===t)return f;let m=n(f.children);if(m)return m}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let h=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let x=0;x<e.length;x++)if(e[x].name===h){h=x;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(h!==void 0){if(e[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[h]}}let o=e[i];if(o===void 0){let h=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+i+" but it wasn't found.",e);return}let f=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?f=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(f=this.Versioning.MatrixWorldNeedsUpdate);let m=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}m=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(m=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(m=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[m],this.setValue=this.SetterByBindingTypeAndVersioning[m][f]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ve.Composite=Zs;Ve.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ve.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ve.prototype.GetterByBindingType=[Ve.prototype._getValue_direct,Ve.prototype._getValue_array,Ve.prototype._getValue_arrayElement,Ve.prototype._getValue_toArray];Ve.prototype.SetterByBindingTypeAndVersioning=[[Ve.prototype._setValue_direct,Ve.prototype._setValue_direct_setNeedsUpdate,Ve.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ve.prototype._setValue_array,Ve.prototype._setValue_array_setNeedsUpdate,Ve.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ve.prototype._setValue_arrayElement,Ve.prototype._setValue_arrayElement_setNeedsUpdate,Ve.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ve.prototype._setValue_fromArray,Ve.prototype._setValue_fromArray_setNeedsUpdate,Ve.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var R1=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");var xo=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,bo=`#ifdef USE_ALPHAHASH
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
#endif`,yo=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,vo=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_o=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,wo=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Mo=`#ifdef USE_AOMAP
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
#endif`,So=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,To=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Ao=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Eo=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Co=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ro=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Po=`#ifdef USE_IRIDESCENCE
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
#endif`,Io=`#ifdef USE_BUMPMAP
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
#endif`,Do=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Lo=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,No=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Fo=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Uo=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ko=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Bo=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Oo=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,zo=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,Vo=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Go=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Ho=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Wo=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Xo=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,qo=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Yo="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ko=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Zo=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Jo=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,$o=`#ifdef USE_ENVMAP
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
#endif`,jo=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Qo=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,el=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,tl=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,nl=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,il=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,sl=`#ifdef USE_GRADIENTMAP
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
}`,rl=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,al=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ol=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ll=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,cl=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,hl=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ul=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,fl=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,dl=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,pl=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,ml=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,gl=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,xl=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,bl=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,yl=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,vl=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_l=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wl=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ml=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Sl=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Tl=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Al=`#if defined( USE_POINTS_UV )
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
#endif`,El=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Cl=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Rl=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Pl=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Il=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Dl=`#ifdef USE_MORPHTARGETS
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
#endif`,Ll=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Nl=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Fl=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Ul=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,kl=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bl=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ol=`#ifdef USE_NORMALMAP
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
#endif`,zl=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Vl=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Gl=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Hl=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Wl=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Xl=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,ql=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Yl=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Kl=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Zl=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Jl=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,$l=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,jl=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Ql=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,ec=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,tc=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,nc=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ic=`#ifdef USE_SKINNING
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
#endif`,sc=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,rc=`#ifdef USE_SKINNING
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
#endif`,ac=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,oc=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,lc=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,cc=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,hc=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,uc=`#ifdef USE_TRANSMISSION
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
#endif`,fc=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dc=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pc=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mc=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,gc=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,xc=`uniform sampler2D t2D;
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
}`,bc=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yc=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vc=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_c=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wc=`#include <common>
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
}`,Mc=`#if DEPTH_PACKING == 3200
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
}`,Sc=`#define DISTANCE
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
}`,Tc=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Ac=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ec=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cc=`uniform float scale;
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
}`,Rc=`uniform vec3 diffuse;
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
}`,Pc=`#include <common>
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
}`,Ic=`uniform vec3 diffuse;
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
}`,Dc=`#define LAMBERT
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
}`,Lc=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Nc=`#define MATCAP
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
}`,Fc=`#define MATCAP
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
}`,Uc=`#define NORMAL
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
}`,kc=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Bc=`#define PHONG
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
}`,Oc=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,zc=`#define STANDARD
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
}`,Vc=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,Gc=`#define TOON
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
}`,Hc=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Wc=`uniform float size;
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
}`,Xc=`uniform vec3 diffuse;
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
}`,qc=`#include <common>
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
}`,Yc=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Kc=`uniform float rotation;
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
}`,Zc=`uniform vec3 diffuse;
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
}`,Te={alphahash_fragment:xo,alphahash_pars_fragment:bo,alphamap_fragment:yo,alphamap_pars_fragment:vo,alphatest_fragment:_o,alphatest_pars_fragment:wo,aomap_fragment:Mo,aomap_pars_fragment:So,batching_pars_vertex:To,batching_vertex:Ao,begin_vertex:Eo,beginnormal_vertex:Co,bsdfs:Ro,iridescence_fragment:Po,bumpmap_pars_fragment:Io,clipping_planes_fragment:Do,clipping_planes_pars_fragment:Lo,clipping_planes_pars_vertex:No,clipping_planes_vertex:Fo,color_fragment:Uo,color_pars_fragment:ko,color_pars_vertex:Bo,color_vertex:Oo,common:zo,cube_uv_reflection_fragment:Vo,defaultnormal_vertex:Go,displacementmap_pars_vertex:Ho,displacementmap_vertex:Wo,emissivemap_fragment:Xo,emissivemap_pars_fragment:qo,colorspace_fragment:Yo,colorspace_pars_fragment:Ko,envmap_fragment:Zo,envmap_common_pars_fragment:Jo,envmap_pars_fragment:$o,envmap_pars_vertex:jo,envmap_physical_pars_fragment:cl,envmap_vertex:Qo,fog_vertex:el,fog_pars_vertex:tl,fog_fragment:nl,fog_pars_fragment:il,gradientmap_pars_fragment:sl,lightmap_pars_fragment:rl,lights_lambert_fragment:al,lights_lambert_pars_fragment:ol,lights_pars_begin:ll,lights_toon_fragment:hl,lights_toon_pars_fragment:ul,lights_phong_fragment:fl,lights_phong_pars_fragment:dl,lights_physical_fragment:pl,lights_physical_pars_fragment:ml,lights_fragment_begin:gl,lights_fragment_maps:xl,lights_fragment_end:bl,logdepthbuf_fragment:yl,logdepthbuf_pars_fragment:vl,logdepthbuf_pars_vertex:_l,logdepthbuf_vertex:wl,map_fragment:Ml,map_pars_fragment:Sl,map_particle_fragment:Tl,map_particle_pars_fragment:Al,metalnessmap_fragment:El,metalnessmap_pars_fragment:Cl,morphinstance_vertex:Rl,morphcolor_vertex:Pl,morphnormal_vertex:Il,morphtarget_pars_vertex:Dl,morphtarget_vertex:Ll,normal_fragment_begin:Nl,normal_fragment_maps:Fl,normal_pars_fragment:Ul,normal_pars_vertex:kl,normal_vertex:Bl,normalmap_pars_fragment:Ol,clearcoat_normal_fragment_begin:zl,clearcoat_normal_fragment_maps:Vl,clearcoat_pars_fragment:Gl,iridescence_pars_fragment:Hl,opaque_fragment:Wl,packing:Xl,premultiplied_alpha_fragment:ql,project_vertex:Yl,dithering_fragment:Kl,dithering_pars_fragment:Zl,roughnessmap_fragment:Jl,roughnessmap_pars_fragment:$l,shadowmap_pars_fragment:jl,shadowmap_pars_vertex:Ql,shadowmap_vertex:ec,shadowmask_pars_fragment:tc,skinbase_vertex:nc,skinning_pars_vertex:ic,skinning_vertex:sc,skinnormal_vertex:rc,specularmap_fragment:ac,specularmap_pars_fragment:oc,tonemapping_fragment:lc,tonemapping_pars_fragment:cc,transmission_fragment:hc,transmission_pars_fragment:uc,uv_pars_fragment:fc,uv_pars_vertex:dc,uv_vertex:pc,worldpos_vertex:mc,background_vert:gc,background_frag:xc,backgroundCube_vert:bc,backgroundCube_frag:yc,cube_vert:vc,cube_frag:_c,depth_vert:wc,depth_frag:Mc,distanceRGBA_vert:Sc,distanceRGBA_frag:Tc,equirect_vert:Ac,equirect_frag:Ec,linedashed_vert:Cc,linedashed_frag:Rc,meshbasic_vert:Pc,meshbasic_frag:Ic,meshlambert_vert:Dc,meshlambert_frag:Lc,meshmatcap_vert:Nc,meshmatcap_frag:Fc,meshnormal_vert:Uc,meshnormal_frag:kc,meshphong_vert:Bc,meshphong_frag:Oc,meshphysical_vert:zc,meshphysical_frag:Vc,meshtoon_vert:Gc,meshtoon_frag:Hc,points_vert:Wc,points_frag:Xc,shadow_vert:qc,shadow_frag:Yc,sprite_vert:Kc,sprite_frag:Zc},he={common:{diffuse:{value:new Ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Me},alphaMap:{value:null},alphaMapTransform:{value:new Me},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Me}},envmap:{envMap:{value:null},envMapRotation:{value:new Me},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Me}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Me}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Me},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Me},normalScale:{value:new Ze(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Me},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Me}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Me}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Me}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ue(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Me},alphaTest:{value:0},uvTransform:{value:new Me}},sprite:{diffuse:{value:new Ue(16777215)},opacity:{value:1},center:{value:new Ze(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Me},alphaMap:{value:null},alphaMapTransform:{value:new Me},alphaTest:{value:0}}},Zr={basic:{uniforms:ct([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.fog]),vertexShader:Te.meshbasic_vert,fragmentShader:Te.meshbasic_frag},lambert:{uniforms:ct([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new Ue(0)}}]),vertexShader:Te.meshlambert_vert,fragmentShader:Te.meshlambert_frag},phong:{uniforms:ct([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new Ue(0)},specular:{value:new Ue(1118481)},shininess:{value:30}}]),vertexShader:Te.meshphong_vert,fragmentShader:Te.meshphong_frag},standard:{uniforms:ct([he.common,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.roughnessmap,he.metalnessmap,he.fog,he.lights,{emissive:{value:new Ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Te.meshphysical_vert,fragmentShader:Te.meshphysical_frag},toon:{uniforms:ct([he.common,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.gradientmap,he.fog,he.lights,{emissive:{value:new Ue(0)}}]),vertexShader:Te.meshtoon_vert,fragmentShader:Te.meshtoon_frag},matcap:{uniforms:ct([he.common,he.bumpmap,he.normalmap,he.displacementmap,he.fog,{matcap:{value:null}}]),vertexShader:Te.meshmatcap_vert,fragmentShader:Te.meshmatcap_frag},points:{uniforms:ct([he.points,he.fog]),vertexShader:Te.points_vert,fragmentShader:Te.points_frag},dashed:{uniforms:ct([he.common,he.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Te.linedashed_vert,fragmentShader:Te.linedashed_frag},depth:{uniforms:ct([he.common,he.displacementmap]),vertexShader:Te.depth_vert,fragmentShader:Te.depth_frag},normal:{uniforms:ct([he.common,he.bumpmap,he.normalmap,he.displacementmap,{opacity:{value:1}}]),vertexShader:Te.meshnormal_vert,fragmentShader:Te.meshnormal_frag},sprite:{uniforms:ct([he.sprite,he.fog]),vertexShader:Te.sprite_vert,fragmentShader:Te.sprite_frag},background:{uniforms:{uvTransform:{value:new Me},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Te.background_vert,fragmentShader:Te.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Me}},vertexShader:Te.backgroundCube_vert,fragmentShader:Te.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Te.cube_vert,fragmentShader:Te.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Te.equirect_vert,fragmentShader:Te.equirect_frag},distanceRGBA:{uniforms:ct([he.common,he.displacementmap,{referencePosition:{value:new Z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Te.distanceRGBA_vert,fragmentShader:Te.distanceRGBA_frag},shadow:{uniforms:ct([he.lights,he.fog,{color:{value:new Ue(0)},opacity:{value:1}}]),vertexShader:Te.shadow_vert,fragmentShader:Te.shadow_frag}};Zr.physical={uniforms:ct([Zr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Me},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Me},clearcoatNormalScale:{value:new Ze(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Me},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Me},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Me},sheen:{value:0},sheenColor:{value:new Ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Me},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Me},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Me},transmissionSamplerSize:{value:new Ze},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Me},attenuationDistance:{value:0},attenuationColor:{value:new Ue(0)},specularColor:{value:new Ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Me},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Me},anisotropyVector:{value:new Ze},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Me}}]),vertexShader:Te.meshphysical_vert,fragmentShader:Te.meshphysical_frag};var _n=(1+Math.sqrt(5))/2,Vn=1/_n,L2=[new Z(-_n,Vn,0),new Z(_n,Vn,0),new Z(-Vn,0,_n),new Z(Vn,0,_n),new Z(0,_n,-Vn),new Z(0,_n,Vn),new Z(-1,1,-1),new Z(1,1,-1),new Z(-1,1,1),new Z(1,1,1)];var N2=new Float32Array(16),F2=new Float32Array(9),U2=new Float32Array(4);var k2={[$s]:js,[Qs]:nr,[er]:ir,[jn]:tr,[js]:$s,[nr]:Qs,[ir]:er,[tr]:jn};var ft=(s,e=0,t=1)=>Math.min(t,Math.max(e,s)),Re=(s,e,t)=>s+(e-s)*t;var G=(...s)=>{let e=2166136261;for(let t of s)e=Math.imul(e^Math.round(t*1e3),16777619),e^=e>>>13;return e=Math.imul(e,1540483477),((e^e>>>15)>>>0)/4294967296},tt=s=>()=>{s|=0,s=s+1831565813|0;let e=Math.imul(s^s>>>15,1|s);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296};var F={plaster:0,stone:1,wood:2,roof:3,metal:5,cloth:6,glass:7,mirror:7.2,slat:9,awning:10,brick:11,block:12,gilt:13,day:14,fresco:15,floor:16,mural:17,plate:18},dt=new Ue,Jc=new nn,$c=new Et,Nt=new Z,jc=[1,0,-1,0],Qc=[0,1,0,-1],is=class{constructor(e,t=256){this.C=e,this.b=new e(t),this.length=0}room(e){if(this.length+e>this.b.length){let t=this.b;this.b=new this.C(Math.max(t.length*2,this.length+e)),this.b.set(t)}return this.b}push(...e){let t=e.length;if(this.length+t>this.b.length){let r=this.b;this.b=new this.C(Math.max(r.length*2,this.length+t)),this.b.set(r)}let n=this.b,i=this.length;for(let r=0;r<t;r++)n[i++]=e[r];this.length=i}done(){return this.b.slice(0,this.length)}},Jr=new Map,$r=s=>{if(typeof s!="string"){dt.set(s);return}let e=Jr.get(s);e?(dt.r=e[0],dt.g=e[1],dt.b=e[2]):(dt.set(s),Jr.set(s,e=[dt.r,dt.g,dt.b]))},Gn=1/0,hr=s=>{Gn=s},jr=s=>s>Gn;function Qr(s,e,t){let n=e.length/2,i=2048,r=new Uint32Array(n*2),o=(S,R)=>{let I=S.map(([c,g])=>[new Uint32Array(c.buffer,c.byteOffset,c.length),g]),L=65536,w=L-1,M=new Int32Array(L).fill(-1),d=0,b=[],A=c=>{let g=2166136261;for(let[_,y]of I)for(let T=c*y,p=T+y;T<p;T++)g=Math.imul(g^_[T],16777619),g^=g>>>15;return g},u=(c,g)=>{for(let[_,y]of I)for(let T=0;T<y;T++)if(_[c*y+T]!==_[g*y+T])return!1;return!0},a=-1,l=0;for(let c=0;c<n;c++){if(a>=0&&u(c,a)){r[c*2+R]=l,a=c;continue}let g=A(c)&w;for(;M[g]>=0&&!u(c,b[M[g]]);)g=g+1&w;if(M[g]<0)if(M[g]=d++,b.push(c),d*2>L){L*=2,w=L-1,M=new Int32Array(L).fill(-1);for(let _=0;_<d;_++){let y=A(b[_])&w;for(;M[y]>=0;)y=y+1&w;M[y]=_}l=d-1}else l=M[g];else l=M[g];r[c*2+R]=l,a=c}return b},f=o([[s,4],[e,2]],0),m=o([[t,4]],1),h=new Float32Array(Math.ceil(f.length/(i/2))*i*4),x=new Float32Array(Math.ceil(m.length/i)*i*4);return f.forEach((S,R)=>{for(let I=0;I<4;I++)h[R*8+I]=s[S*4+I];h[R*8+4]=e[S*2],h[R*8+5]=e[S*2+1]}),m.forEach((S,R)=>{for(let I=0;I<4;I++)x[R*4+I]=t[S*4+I]}),{ix:r,tt:h,kk:x}}var ss=class{constructor(e=0){this.cur=[-9,99,0,null],this.piv=null,this.own=null,this.fresh(e),this.f=[0,0,0,1,0]}fresh(e=0){let t=(n,i)=>new is(n,Math.max(256,e*i));this.a=t(Float32Array,2),this.n=t(Float32Array,3),this.c=t(Float32Array,3),this.k=t(Float32Array,4),this.t=t(Float64Array,4),this.p=t(Float64Array,3),this.i=new is(Uint32Array,Math.max(256,Math.ceil(e*1.55)))}when(e=-9,t=99,n=0,i=null,r=null){return this.cur=[e,t,n,i],this.piv=r,this}idle(){if(Gn===1/0)return!1;let[e,,t,n]=this.cur;return(t===9?e-(n??0)/30:e)>Gn}at(e,t,n,i,r){this.face(e,t,n,jc[i%4],Qc[i%4],r)}face(e,t,n,i,r,o){let f=this.f,[m,h]=this.turn(e,n);this.f=[f[0]+m,f[1]+t,f[2]+h,f[3]*i-f[4]*r,f[4]*i+f[3]*r],o(),this.f=f}turn(e,t){let n=this.f[3],i=this.f[4];return[e*n+t*i,-e*i+t*n]}world(e,t,n){let[i,r]=this.turn(e,n);return[i+this.f[0],t+this.f[1],r+this.f[2]]}quad(e,t,n,i,r=[1,1,1,1],o=.5,f=0){let m=this.p.length/3,[h,x,S,R]=this.cur,I=this.f,L=I[1],w=this.piv??this.own??[(e[0][0]+e[2][0])/2,Math.min(e[0][1],e[1][1],e[2][1],e[3][1]),(e[0][2]+e[2][2])/2],[M,d]=this.turn(w[0],w[2]),b=M+I[0],A=w[1]+L,u=d+I[2],a=S+.9*G(b,A,u),l=S===9;$r(n);let c=l?h-(R??0)/30:h;if(c>Gn)return;let g=I[3],_=I[4],y=Array.isArray(t[0]),T=l?A:R??A,p=Array.isArray(o),E=Array.isArray(f),C=this.t.room(16),P=this.a.room(8),v=this.p.room(12),D=this.n.room(12),U=this.c.room(12),B=this.k.room(16),N=this.t.length,k=this.a.length,z=this.p.length,V=this.k.length,H=this.c.length;for(let K=0;K<4;K++){let j=e[K],O=y?t[K]:t;C[N++]=c,C[N++]=x,C[N++]=T,C[N++]=a,P[k++]=b,P[k++]=u;let q=j[0]*g+j[2]*_,Q=-j[0]*_+j[2]*g,W=O[0]*g+O[2]*_,X=-O[0]*_+O[2]*g,te=Math.hypot(W,O[1],X);te>1e-5?(D[z]=W/te,D[z+1]=O[1]/te,D[z+2]=X/te):(D[z]=0,D[z+1]=1,D[z+2]=0),v[z++]=q+I[0],v[z++]=j[1]+L,v[z++]=Q+I[2],U[H++]=dt.r,U[H++]=dt.g,U[H++]=dt.b,B[V++]=i,B[V++]=r[K],B[V++]=p?o[K]:o,B[V++]=E?f[K]:f}this.t.length=N,this.a.length=k,this.p.length=this.n.length=z,this.c.length=H,this.k.length=V,this.i.push(m,m+1,m+2,m,m+2,m+3)}clay(e,t,n,i,{aux:r=0,flip:o=!1,own:f=[0,0,0],seed:m=.5}={}){let h=this.p.length/3,x=e.p.length/3,[S,R,I,L]=this.cur,w=this.f,M=this.world(...f),d=this.piv?this.world(...this.piv):M,b=I===9,A=I+.9*G(...d);if((b?S-(L??0)/30:S)>Gn)return;let u=[0,0,0],a=[0,0,0],l=[0,0,0],c=.004;$r(n);for(let _=0;_<x;_++){u[0]=e.p[_*3],u[1]=e.p[_*3+1],u[2]=e.p[_*3+2],t(u,a,0);let[y,T]=this.turn(a[0],a[2]);this.t.push(b?S-(L??0)/30:S,R,b?d[1]:L??d[1],A),this.a.push(d[0],d[2]),this.p.push(y+w[0],a[1]+w[1],T+w[2]),u[0]+=e.n[_*3]*c,u[1]+=e.n[_*3+1]*c,u[2]+=e.n[_*3+2]*c,t(u,l,0);let[p,E]=this.turn(l[0]-a[0],l[2]-a[2]),C=l[1]-a[1],P=Math.hypot(p,C,E)||1;this.n.push(p/P,C/P,E/P),this.c.push(dt.r,dt.g,dt.b),this.k.push(i,e.ao[_],m,r)}let g=e.i;for(let _=0;_<g.length;_+=3)o?this.i.push(h+g[_],h+g[_+2],h+g[_+1]):this.i.push(h+g[_],h+g[_+1],h+g[_+2])}box([e,t,n],[i,r,o],f,m=F.wood,{rot:h,ao:x=1,seed:S,aux:R=0,skip:I=""}={}){if(this.idle())return;let L=h?$c.setFromEuler(Jc.set(...h)):null,w=(a,l,c)=>(Nt.set(a*i/2,l*r/2,c*o/2),L&&Nt.applyQuaternion(L),[Nt.x+e,Nt.y+t,Nt.z+n]),M=(a,l,c)=>(Nt.set(a,l,c),L&&Nt.applyQuaternion(L),[Nt.x,Nt.y,Nt.z]),d=S??G(e,t,n),[b,A]=Array.isArray(x)?x:[x,x],u=[["+z",[[-1,-1,1],[1,-1,1],[1,1,1],[-1,1,1]],[0,0,1]],["-z",[[1,-1,-1],[-1,-1,-1],[-1,1,-1],[1,1,-1]],[0,0,-1]],["+x",[[1,-1,1],[1,-1,-1],[1,1,-1],[1,1,1]],[1,0,0]],["-x",[[-1,-1,-1],[-1,-1,1],[-1,1,1],[-1,1,-1]],[-1,0,0]],["+y",[[-1,1,1],[1,1,1],[1,1,-1],[-1,1,-1]],[0,1,0]],["-y",[[-1,-1,-1],[1,-1,-1],[1,-1,1],[-1,-1,1]],[0,-1,0]]];this.own=[e,t-r/2,n];for(let[a,l,c]of u)I.includes(a)||this.quad(l.map(g=>w(...g)),M(...c),f,m,l.map(g=>g[1]>0?b:A),d,R);this.own=null}rod(e,t,n,i,r=F.metal,o=6,f=1){if(this.idle())return;let m=new Z(...e),h=new Z(...t).sub(m),x=h.length();h.normalize();let S=Math.abs(h.y)>.9?new Z(1,0,0):new Z(0,1,0),R=new Z().crossVectors(h,S).normalize(),I=new Z().crossVectors(h,R),L=G(...e);this.own=e[1]<=t[1]?e:t;for(let w=0;w<o;w++){let M=u=>{let a=u/o*6.2832;return[R.x*Math.cos(a)+I.x*Math.sin(a),R.y*Math.cos(a)+I.y*Math.sin(a),R.z*Math.cos(a)+I.z*Math.sin(a)]},d=M(w),b=M(w+1),A=(u,a)=>[e[0]+u[0]*n+h.x*a,e[1]+u[1]*n+h.y*a,e[2]+u[2]*n+h.z*a];this.quad([A(d,0),A(b,0),A(b,x),A(d,x)],[d,b,b,d],i,r,[f,f,f,f],L)}this.own=null}sheet(e,t,n,i,r,{ao:o=1,seed:f=.5,aux:m=()=>0,paint:h,side:x=1}={}){if(this.idle())return;this.own=e(.5,0);let S=(L,w)=>e(L/t,w/n),R=.001,I=(L,w)=>{let M=L/t,d=w/n,b=e(M+R,d),A=e(M-R,d),u=e(M,d+R),a=e(M,d-R),l=[b[0]-A[0],b[1]-A[1],b[2]-A[2]],c=[u[0]-a[0],u[1]-a[1],u[2]-a[2]];return[(l[1]*c[2]-l[2]*c[1])*x*1e4,(l[2]*c[0]-l[0]*c[2])*x*1e4,(l[0]*c[1]-l[1]*c[0])*x*1e4]};for(let L=0;L<t;L++)for(let w=0;w<n;w++){let M=[[L,w],[L+1,w],[L+1,w+1],[L,w+1]],d=b=>typeof o=="function"?o(...b):o;this.quad(M.map(b=>S(...b)),M.map(b=>I(...b)),h?h(L/t,w/n):i,r,M.map(b=>d([b[0]/t,b[1]/n])),typeof f=="function"?M.map(b=>f(b[0]/t,b[1]/n)):f,M.map(b=>m(b[0]/t,b[1]/n)))}this.own=null}build(e,t=0,n=null,i=null,r=!1){for(let w of["t","a","p","n","c","k","i"])this[w]=this[w].done();let o=new yn,f=new Int8Array(this.n.length/3*4),m=new Uint16Array(this.c.length/3*4);for(let w=0,M=0;w<this.n.length;w+=3,M+=4)for(let d=0;d<3;d++)f[M+d]=Math.round(this.n[w+d]*127),m[M+d]=Math.min(65535,Math.round(this.c[w+d]*65535));o.setAttribute("position",new at(Float32Array.from(this.p),3)),o.setAttribute("normal",new zn(new On(f,4),3,0,!0)),o.setAttribute("color",new zn(new On(m,4),3,0,!0)),o.setAttribute("aK",new at(this.k,4)),o.setAttribute("aT",new at(Float32Array.from(this.t),4)),o.setAttribute("aP",new at(this.a,2));let h=this.p,x=this.i,S=this.t;this.fresh();let R=w=>{let M=o;if(t){M=new yn;for(let u in o.attributes)M.setAttribute(u,o.attributes[u]);let b=new Lt,A=new Z;for(let u of w)b.expandByPoint(A.fromBufferAttribute(o.attributes.position,u));M.boundingBox=b,M.boundingSphere=b.getBoundingSphere(new bn)}M.setIndex(Array.isArray(w)?w:new at(h.length/3>65535?w:Uint16Array.from(w),1));let d=new Bn(M,e);return d.castShadow=d.receiveShadow=!0,n&&(d.customDepthMaterial=n),d.frustumCulled=!!t,d};if(!t)return R(x);let I=new Map;for(let w=0;w<x.length;w+=3){let M=r?Math.floor((h[x[w]*3]+400)/t)*65536+Math.floor((h[x[w]*3+2]+400)/t)*256+(S[x[w]*4+1]<90?1+Math.floor(S[x[w]*4+1]+2):0)*2+(S[x[w]*4]>0?1:0):i===null?(Math.floor(h[x[w]*3]/t)*64+(h[x[w]*3+2]>0?1:0)+(S[x[w]*4+1]<90?2+2*Math.floor(S[x[w]*4+1]+2):0))*2+([0,1,2].every(d=>Math.abs(h[x[w+d]*3+2])>10.5&&h[x[w+d]*3+1]<15.5)?1:0):Math.floor(h[x[w]*3]/t)*4096+Math.floor((h[x[w]*3+2]+80)/t)*8+(Math.min(h[x[w]*3+1],h[x[w+1]*3+1],h[x[w+2]*3+1])>i?1:0);I.has(M)||I.set(M,[]),I.get(M).push(x[w],x[w+1],x[w+2])}let L=new ti;for(let[w,M]of I){let d=R(M),b=99,A=-9;if(i===null)for(let u of M){let a=S[u*4],l=S[u*4+1];a<b&&(b=a),l>A&&(A=l)}else b=-99,A=99;d.userData.t=[b-.15,A+.7],d.userData.up=i!==null&&(w%8+8)%8===1,L.add(d)}return L}};var ur={stand0:{n:3793,m:23040,p:0,nn:22758,ix:37930},stand1:{n:1295,m:7860,p:84010,nn:91780,ix:96960},woman0:{n:4775,m:28980,p:112680,nn:141330,ix:160430},woman1:{n:1655,m:10080,p:218390,nn:228320,ix:234940},hold0:{n:3573,m:21564,p:255100,nn:276538,ix:290830},hold1:{n:1209,m:7332,p:333958,nn:341212,ix:346048},lie0:{n:3598,m:21828,p:360712,nn:382300,ix:396692},lie1:{n:1443,m:8760,p:440348,nn:449006,ix:454778},herm0:{n:3089,m:18660,p:472298,nn:490832,ix:503188},herm1:{n:1088,m:6612,p:540508,nn:547036,ix:551388},youth0:{n:3426,m:20748,p:564612,nn:585168,ix:598872},youth1:{n:1431,m:8616,p:640368,nn:648954,ix:654678},putto0:{n:3170,m:19086,p:671910,nn:690930,ix:703610},putto1:{n:1268,m:7620,p:741782,nn:749390,ix:754462},busto0:{n:2897,m:17460,p:769702,nn:787084,ix:798672},busto1:{n:972,m:5880,p:833592,nn:839424,ix:843312},bustd0:{n:2371,m:14232,p:855072,nn:869298,ix:878782},bustd1:{n:818,m:4896,p:907246,nn:912154,ix:915426},mask0:{n:2462,m:14760,p:925218,nn:939990,ix:949838},mask1:{n:729,m:4344,p:979358,nn:983732,ix:986648},grin0:{n:2465,m:14904,p:995336,nn:1010126,ix:1019986},grin1:{n:753,m:4560,p:1049794,nn:1054312,ix:1057324},lion0:{n:3616,m:21798,p:1066444,nn:1088140,ix:1102604},lion1:{n:1031,m:6258,p:1146200,nn:1152386,ix:1156510},arms0:{n:4008,m:24192,p:1169026,nn:1193074,ix:1209106},arms1:{n:1048,m:6372,p:1257490,nn:1263778,ix:1267970},trophy0:{n:3098,m:18708,p:1280714,nn:1299302,ix:1311694},trophy1:{n:944,m:5676,p:1349110,nn:1354774,ix:1358550},fruit0:{n:1647,m:9366,p:1369902,nn:1379784,ix:1386372},fruit1:{n:508,m:2754,p:1405104,nn:1408152,ix:1410184},triton0:{n:7313,m:43956,p:1415692,nn:1459570,ix:1488822},triton1:{n:2558,m:15360,p:1576734,nn:1592082,ix:1602314},scrollb0:{n:2319,m:14316,p:1633034,nn:1646948,ix:1656224},scrollb1:{n:850,m:5304,p:1684856,nn:1689956,ix:1693356},shell0:{n:2284,m:16068,p:1703964,nn:1717668,ix:1726804},shell1:{n:622,m:3768,p:1758940,nn:1762672,ix:1765160}};var fr=F.stone,Hn=Math.PI,e1=(s,e)=>s.map((t,n)=>t-e[n]),ea=s=>{let e=Math.hypot(...s)||1;return s.map(t=>t/e)},ta=new Map,q2=Object.keys(ur).filter(s=>s.endsWith("0")).map(s=>s.slice(0,-1));function na(s){let e=(t,n,i,r)=>{let o=new t(i),f=r*o.BYTES_PER_ELEMENT,m=new Uint8Array(o.buffer),h=m.length/f;for(let x=0;x<f;x++)for(let S=0,R=n+x*h;S<h;S++)m[S*f+x]=s[R+S];if(o.BYTES_PER_ELEMENT===2)for(let x=0;x<i;x++){let S=o[x]&65535;o[x]=S>>>1^-(S&1)}for(let x=r;x<i;x++)o[x]+=o[x-r];return o};for(let[t,n]of Object.entries(ur)){let i=n.n,r=e(Int16Array,n.p,i*3,3),o=new Float32Array(i*3),f=e(Int8Array,n.nn,i*4,4),m=new Float32Array(i*3),h=new Float32Array(i),x=e(Uint16Array,n.ix,n.m,3);for(let S=0;S<i*3;S++)o[S]=r[S]/2e3;for(let S=0;S<i;S++){for(let R=0;R<3;R++)m[S*3+R]=f[S*4+R]/120;h[S]=f[S*4+3]/124}for(let S=0;S<n.m;S+=3)x[S+1]+=x[S],x[S+2]+=x[S+1];ta.set(t,{p:o,n:m,ao:h,i:x})}}var dr=(s,e=1)=>ta.get(s+e);function ia(s,e=1){let t=(n,i,r,o,f,m,{f:h=1,aux:x=0,lod:S=e,turn:R=0,kind:I=fr,map:L,sy:w=f}={})=>{let M=Math.cos(R),d=Math.sin(R);s.clay(dr(n,S),L??((b,A)=>{let u=b[0]*h*f,a=b[2]*f;A[0]=i+u*M+a*d,A[1]=r+b[1]*w,A[2]=o-u*d+a*M}),m,I,{aux:x,flip:h<0,own:[i,r,o],seed:G(i,r,o)})};return{put:t,mask:(n,i,r,o,f,m=0,h={})=>t(m?"lion":"mask",n,i,r,o*(m?1.1:.92),f,h),statue:(n,i,r,o,f,m="stand",h=1,x=0,S={})=>{let R=m==="stand"&&G(n,i)<.45?"woman":m;t(R,n,i,r+(R==="lie"?.05*o:0),o/(R==="hold"?1.75:R==="lie"?1.55:R==="putto"?1:1.8),f,{f:h,aux:x,...S})},bust:(n,i,r,o,f,m={})=>t(G(n,r,i)<.5?"busto":"bustd",n,i,r,o,f,m),shield:(n,i,r,o,f,m={})=>t("arms",n,i,r,o*1.02,f,m),trophy:(n,i,r,o,f,m={})=>t("trophy",n,i,r,o,f,m),garland:(n,i,r,o,f,m,h=11,x=.07,S={})=>{let R=Math.hypot(i-n,f*1.6),I=Math.max(1,Math.round(R/(x*6.6))),L=dr("fruit",S.lod??e),w=d=>[n+(i-n)*d,r-f*Math.sin(d*Hn)],M=d=>{let b=i-n,A=-f*Hn*Math.cos(d*Hn),u=Math.hypot(b,A)||1;return[b/u,A/u]};for(let d=0;d<I;d++)s.clay(L,(b,A,u)=>{let a=ft((d+ft(b[0]/6))/I),l=w(a),c=M(a),g=u?1:x*(.62+.58*Math.sin(a*Hn));u?(A[0]=b[0]*c[0]-b[1]*c[1],A[1]=b[0]*c[1]+b[1]*c[0],A[2]=b[2]):(A[0]=l[0]-b[1]*g*c[1],A[1]=l[1]+b[1]*g*c[0],A[2]=o+.03+b[2]*g)},m,fr,{aux:S.aux??0,own:[(n+i)/2,r-f,o],seed:G(n,d,r),nmap:1,flip:i<n})},swag:(n,i,r,o,f,m={})=>{let h=e1(i,n),x=Math.hypot(...h),S=Math.max(1,Math.round(x/(o*6.6))),R=dr("fruit",m.lod??e),I=ea([h[2],0,-h[0]]),L=ea(h);for(let w=0;w<S;w++)s.clay(R,(M,d)=>{let b=ft((w+ft(M[0]/6))/S),A=o*(.62+.58*Math.sin(b*Hn));for(let u=0;u<3;u++)d[u]=n[u]+h[u]*b+I[u]*(M[2]-.3)*A+(u===1?M[1]*A-r*Math.sin(b*Hn):0)},f,fr,{aux:m.aux??0,own:n,seed:G(n[0],w,n[2])})}}}var pr=-3.2;function sa(s,e){let t=-9,n=99,i=0,r=(p,E=99,C=i,P,v)=>s.when(Math.max(p,t),Math.min(E,n),C,P,v),o=()=>s.when(t,n,i),f=(p=-9,E=99,C=0)=>{t=p,n=E,i=C,o()},m=(p,E,C,P,v,D,U,B=F.plaster)=>{let N=[...new Set([p,E,...D.flatMap(V=>[V[0],V[2]])])].sort((V,H)=>V-H),k=[...new Set([0,.45,1.2,C-.55,C,...D.flatMap(V=>[V[1],V[3]])])].filter(V=>V>=0&&V<=C).sort((V,H)=>V-H),z=V=>V<.01?.45:V>C-.01?.35:1;for(let V=0;V<N.length-1;V++)for(let H=0;H<k.length-1;H++){let K=(N[V]+N[V+1])/2,j=(k[H]+k[H+1])/2;D.some(O=>K>O[0]&&K<O[2]&&j>O[1]&&j<O[3])||s.quad([[N[V],k[H],P],[N[V+1],k[H],P],[N[V+1],k[H+1],P],[N[V],k[H+1],P]],[0,0,1],v,B,[z(k[H]),z(k[H]),z(k[H+1]),z(k[H+1])],U)}},h=([p,E,C,P],v,D,U,B,N)=>{s.quad([[p,E,v],[p,E,v-D],[p,P,v-D],[p,P,v]].reverse(),[1,0,0],U,B,[.95*.8,.42*.8,.42,.95].reverse(),N),s.quad([[C,E,v],[C,E,v-D],[C,P,v-D],[C,P,v]],[-1,0,0],U,B,[.95,.42,.42*.8,.95*.8],N),s.quad([[p,P,v],[p,P,v-D],[C,P,v-D],[C,P,v]],[0,-1,0],U,B,[.6,.25,.25,.6],N),s.quad([[p,E,v],[C,E,v],[C,E,v-D],[p,E,v-D]],[0,1,0],U,B,[.95,.95,.42,.42],N)},x=([p,E,C,P],v,D,U,B)=>{let N=G(p,E),k={seed:N};for(let z of[p-D/2,C+D/2])s.box([z,(E+P)/2,v+.018],[D,P-E,.05],U,F.stone,k);s.box([(p+C)/2,P+D/2,v+.024],[C-p+2*D,D,.07],U,F.stone,k),B&&s.box([(p+C)/2,E-.05,v+.07],[C-p+2*D+.1,.1,.24],U,F.stone,{seed:N,ao:[1,.5]})},S=(p,E,C,P,v,D,U=2,B=3,N="#cfc8b8")=>{let k=C-p,z=P-E,V=.055,H=[-.5,.5];s.quad([[p,E,v],[C,E,v],[C,P,v],[p,P,v]],[0,0,1],"#111",F.glass,[1,1,.55,.55],D,[H[0],H[1],H[1],H[0]]);let K={ao:[.55,.95],seed:D};for(let j of[p+V/2,C-V/2])s.box([j,(E+P)/2,v+.03],[V,z,.06],N,F.wood,K);for(let j of[E+V/2,P-V/2])s.box([(p+C)/2,j,v+.03],[k,V,.06],N,F.wood,K);for(let j=1;j<U;j++)s.box([p+k*j/U,(E+P)/2,v+.032],[j*2===U?.075:.028,z,.05],N,F.wood,K);for(let j=1;j<B;j++)s.box([(p+C)/2,E+z*j/B,v+.028],[k,.026,.035],N,F.wood,K)},R=([p,E,C,P],v,D,U=1)=>{for(let B of[-1,1]){let N=(C-p)/2,k=B<0?p-N/2-.03:C+N/2+.03,z=B*(.06+.1*G(p,B)*U),V={rot:[0,z,0],seed:G(p,E,B)};s.box([k,(E+P)/2,v+.055],[N,P-E,.035],D,F.slat,V);for(let H of[E+.05,(E+P)/2,P-.05])s.box([k,H,v+.075],[N,.085,.03],D,F.wood,V);for(let H of[-1,1])s.box([k+H*(N/2-.035),(E+P)/2,v+.075],[.07,P-E,.03],D,F.wood,{...V,aux:1})}},I=(p,E,C)=>{s.rod([p,E+.42,C-.18],[p,E+.42,C+.62],.016,"#22201e"),s.rod([p,E,C-.18],[p,E+.4,C+.4],.011,"#22201e"),s.rod([p,E+.42,C+.6],[p,E+.3,C+.6],.008,"#22201e"),s.box([p,E+.27,C+.6],[.2,.03,.2],"#1c1a19",F.metal),s.box([p,E+.3,C+.6],[.11,.05,.11],"#1c1a19",F.metal),s.box([p,E-.02,C+.6],[.13,.025,.13],"#1c1a19",F.metal);for(let[P,v]of[[1,1],[1,-1],[-1,1],[-1,-1]])s.rod([p+P*.085,E+.26,C+.6+v*.085],[p+P*.058,E-.01,C+.6+v*.058],.007,"#1c1a19",F.metal,4);e.push([p,E+.12,C+.6,"lantern",s.cur[0],s.cur[1]])},L=(p,E,C,P,v,D)=>{let U=tt(v*991|0);for(let B=0;B<95*P;B++){let N=U()*6.28,k=Math.sqrt(U())*.26*P,z=U()*.42*P,V=.07+.06*U(),H=p+Math.cos(N)*k,K=E+z,j=C+Math.sin(N)*k*.7,O=U()*6.28,q=(U()-.2)*1.2,Q=Math.cos(O),W=Math.sin(O),X=D&&U()<.25?D:["#3c4a26","#51602f","#2c3a20","#667038"][U()*4|0];s.quad([[H,K,j],[H+Q*V*.5-W*V*.35,K+q*V*.5,j+W*V*.5+Q*V*.35],[H+Q*V,K+q*V*.7,j+W*V],[H+Q*V*.5+W*V*.35,K+q*V*.5,j+W*V*.5-Q*V*.35]],[Q*.4,.8,.45],X,F.cloth,[.55+z,.9,1,.9].map(te=>Math.min(1,te)),U(),0)}},w=(p,E,C,P,v)=>{for(let U=0;U<12;U++){let B=U/12*6.283,N=(U+1)/12*6.283,k=(V,H,K)=>[p+Math.cos(V)*H*C,K*C,E+Math.sin(V)*H*C],z=V=>[Math.cos(V),.1,Math.sin(V)];s.quad([k(N,.13,0),k(B,.13,0),k(B,.19,.34),k(N,.19,.34)],[z(N),z(B),z(B),z(N)],"#8a5238",F.stone,[.4,.4,1,1],P),s.quad([k(N,.21,.32),k(B,.21,.32),k(B,.21,.38),k(N,.21,.38)],[z(N),z(B),z(B),z(N)],"#94593c",F.stone,[.8,.8,1,1],P)}L(p,.34*C,E,1.25*C,P,v)},M=(p,E,C)=>{let P=G(p,E),v=pr+(C.z??0),D=C.fl[0]+C.fl.slice(1).reduce((W,X)=>W+X,0),U=C.c,B=C.t??"#a89f8c",N=C.s,k=[],z=[],V=0,H=C.b??Math.max(2,Math.round(E/2.3)),K=W=>p+E*(W+.5)/H;C.fl.forEach((W,X)=>{for(let te=0;te<H;te++){let ee=K(te);if(X){let re=W>2.7?1.62:1.35,le=V+(C.bal===X&&te===(C.bi??1)?.06:.78),ve=[ee-.48,le,ee+.48,V+.78+re];k.push(ve),z.push(()=>{if(h(ve,v,.2,U,F.plaster,P),x(ve,v,.12,B,1),S(...ve,v-.15,G(ee,X,P),2,le<V+.5?4:3),N&&R(ve,v,N),C.bal===X&&te===(C.bi??1)){s.box([ee,V-.02,v+.42],[1.9,.1,.86],B,F.stone,{ao:[1,.55]});for(let Ie of[-1,1])s.box([ee+Ie*.7,V-.18,v+.24],[.1,.24,.44],B,F.stone,{ao:.7});for(let Ie=0;Ie<=15;Ie++)s.rod([ee-1.9/2+.04+Ie*(1.9-.08)/15,V+.03,v+.81],[ee-1.9/2+.04+Ie*(1.9-.08)/15,V+.95,v+.81],.008,"#1d1b1a",F.metal,4);s.box([ee,V+.96,v+.81],[1.9,.03,.045],"#1d1b1a",F.metal);for(let Ie of[-1,1]){s.box([ee+Ie*(1.9/2-.02),V+.96,v+.42],[.03,.03,.8],"#1d1b1a",F.metal);for(let _e=1;_e<5;_e++)s.rod([ee+Ie*(1.9/2-.02),V+.03,v+.81-_e*.17],[ee+Ie*(1.9/2-.02),V+.95,v+.81-_e*.17],.008,"#1d1b1a",F.metal,4)}L(ee-.55,V+.1,v+.66,1,P*77,"#a83a3a"),L(ee+.6,V+.1,v+.66,.85,P*99,"#b8604a")}else if(G(ee,X)<.32){s.box([ee,le+.09,v+.13],[.82,.16,.18],"#7a4a34",F.wood);for(let Ee of[-.25,0,.25])L(ee+Ee,le+.13,v+.14,.6,G(ee,Ee)*999,["#b03c3c","#c98a86","#c8703a"][Ee*4+1|0])}})}else{let re=C.g[te]??"w";if(re==="d"){let le=[ee-.52,0,ee+.52,2.25];k.push(le),z.push(()=>{h(le,v,.26,U,F.plaster,P),x(le,v,.15,B),s.box([ee,1.12,v-.22],[1.04,2.24,.06],C.d??"#3f3a2c",F.wood,{aux:1,ao:[.6,.8]});for(let[ve,Ee,Ie,_e]of[[-.24,.62,.36,.8],[.24,.62,.36,.8],[-.24,1.6,.36,.86],[.24,1.6,.36,.86]])s.box([ee+ve,Ee,v-.175],[Ie,_e,.03],C.d??"#3f3a2c",F.wood,{aux:1,ao:.8});s.box([ee,.06,v+.12],[1.34,.12,.42],B,F.stone,{ao:[1,.4]}),s.box([ee+.06,1.08,v-.14],[.03,.12,.05],"#7a6233",F.metal)})}else if(re==="s"){let le=[ee-.95,.55,ee+.95,2.45];k.push(le),z.push(()=>{h(le,v,.2,"#4a4438",F.wood,P),s.box([ee,.29,v+.02],[2.1,.56,.08],C.d??"#3b4a40",F.wood,{ao:[1,.5]}),s.box([ee,2.68,v+.07],[2.3,.44,.12],C.d??"#3b4a40",F.wood),s.box([ee,2.93,v+.12],[2.4,.07,.24],C.d??"#3b4a40",F.wood);for(let Ee of[-1,1])s.box([ee+Ee*1.03,1.45,v+.04],[.16,2.2,.1],C.d??"#3b4a40",F.wood,{aux:1});S(le[0],le[1],le[2],le[3],v-.16,.2+.3*G(ee),3,1,C.d??"#3b4a40");let ve=2.55+.4*G(ee);r(-9,ve);for(let Ee=0;Ee<8;Ee++)s.box([le[0]+.119+Ee*.2375,1.5,v-.05],[.232,1.9,.05],Ee%2?"#5f5340":"#574b3a",F.wood,{aux:1,ao:[.8,.6]});for(let Ee of[1,2.05])s.box([ee,Ee,v-.015],[1.86,.12,.03],"#4f4434",F.wood);o()})}else if(re!=="."){let le=[ee-.45,1.05,ee+.45,2.35];k.push(le),z.push(()=>{h(le,v,.2,U,F.plaster,P),x(le,v,.12,B,1),S(...le,v-.15,G(ee,X),2,3);for(let ve=1;ve<6;ve++)s.rod([le[0]+.9*ve/6,le[1],v-.03],[le[0]+.9*ve/6,le[3],v-.03],.009,"#25221f",F.metal,4)})}}}V+=W}),m(p,p+E,D,v,U,k,P),z.forEach(W=>W()),s.box([p+E/2,C.fl[0]-.02,v+.035],[E,.16,.09],B,F.stone,{ao:[1,.55]}),s.box([p+E/2,.28,v+.03],[E,.56,.07],"#8a8272",F.stone,{ao:[1,.5]});for(let[W,X]of[[0,.1],[1,.2],[2,.32]])s.box([p+E/2,D-.02+W*.09,v+X/2],[E,.09,X+.04],B,F.stone,{ao:.7});s.rod([p,D+.27,v+.46],[p+E,D+.27,v+.46],.055,"#5a5348",F.metal,8),s.rod([p+.16,D+.2,v+.4],[p+.16,D-.35,v+.07],.04,"#5a5348",F.metal,6),s.rod([p+.16,D-.35,v+.07],[p+.16,.3,v+.07],.04,"#5a5348",F.metal,6);for(let W=1;W<D;W+=1.7)s.box([p+.16,W,v+.05],[.13,.03,.09],"#4a443b",F.metal);let j=3.4,O=1.55,q=Math.hypot(j+.5,O+.2),Q=C.r??"#9a6248";s.quad([[p,D+.24,v+.5],[p+E,D+.24,v+.5],[p+E,D+.24+O,v-j],[p,D+.24+O,v-j]],[0,.92,.39],Q,F.roof,[1,1,1,1],P,[0,0,q,q]),s.quad([[p,D+.16,v+.48],[p+E,D+.16,v+.48],[p+E,D+.22,v],[p,D+.22,v]],[0,-1,0],"#5a4a3a",F.wood,[.6,.6,.2,.2],P);for(let W=.1;W<E;W+=.21)for(let te=0;te<5;te++){let ee=Math.PI*te/5,re=Math.PI*(te+1)/5,le=(ve,Ee,Ie)=>[p+W+Math.cos(ve)*.085,D+.21+Ie+Math.sin(ve)*.06,v+Ee];s.quad([le(ee,.56,0),le(ee,.2,.13),le(re,.2,.13),le(re,.56,0)],[Math.cos((ee+re)/2),Math.sin((ee+re)/2),.3],Q,F.stone,[1,1,1,1],G(p,W))}if(E>4){let W=p+E*(.25+.5*P);s.box([W,D+1.7,v-1.8],[.62,1.6,.5],"#8d5a45",F.brick),s.box([W,D+2.52,v-1.8],[.74,.1,.62],B,F.stone);for(let X of[-.16,.16])s.rod([W+X,D+2.55,v-1.8],[W+X,D+2.86,v-1.8],.085,"#9a6248",F.stone,8)}for(let[W,X]of[[p,-1],[p+E,1]])s.quad(X>0?[[W,0,v],[W,0,v-j],[W,D+.24+O,v-j],[W,D,v]]:[[W,0,v-j],[W,0,v],[W,D,v],[W,D+.24+O,v-j]],[X,0,0],U,F.plaster,[.8,.5,.8,.8],P);return C.lamp&&!C.z&&(r(1.35+.5*P),I(p+E*C.lamp,2.75,v),o()),D},d=(p,E,C,P=p*10|0)=>{s.rod([p,0,E],[p+.08,2.3*C,E],.075*C,"#4a4034",F.wood,8);let v=tt(P);for(let D=0;D<420;D++){let U=v()*6.283,B=Math.acos(2*v()-1),N=(.75+.35*v())*C,k=p+Math.cos(U)*Math.sin(B)*N*1.1,z=2.75*C+Math.cos(B)*N*.85,V=E+Math.sin(U)*Math.sin(B)*N*.8,H=.16+.14*v(),K=v()*6.283,j=Math.cos(K)*H,O=Math.sin(K)*H;s.quad([[k-j,z-O,V],[k+O*.4,z-j*.4,V+.05],[k+j,z+O,V],[k-O*.4,z+j*.4,V-.05]],[Math.cos(U)*Math.sin(B),Math.cos(B)*.8+.2,.45],["#3d4a28","#52602f","#2d3a22","#6a7338"][v()*4|0],F.cloth,Array(4).fill(.45+.55*(Math.cos(B)*.5+.5)),v(),0)}},b=(p,E,C)=>{let P=pr+.75;s.rod([p,C,P],[E,C,P],.006,"#6a6558",F.metal,3);for(let D of[p,E])s.rod([D,C,pr],[D,C,P],.012,"#2a2725",F.metal,4);let v=p+.3;for(let[D,U,B]of[[.62,.82,"#b9b4a6"],[.5,.62,"#7d8c98"],[.72,.95,"#c2bba9"],[.42,.6,"#94564a"],[.6,.8,"#aeb2ae"],[.5,.7,"#c0b795"]]){if(v+D>E)break;let N=v;s.sheet((k,z)=>[N+k*D*(1-.06*z),C-z*U-.03*Math.sin(k*3.14),P+.045*Math.sin(k*7+N*3)*z+.02*Math.sin(k*17)*z],10,6,B,F.cloth,{aux:(k,z)=>z*z,seed:G(N)}),v+=D+.18}},A=[],u=[],a=(p,E,C,P,v,D)=>{u.push([p,E/2+.05,C,v,D])},l=(p,E,C,P,v=-9,D=99,U=-1.75,B={})=>{a(p,E,U,1.15,v,D),r(v,D);for(let H of[-1,1])s.rod([p+H*E/2,0,U+1.15/2],[p+H*E/2,2.12,U+1.15/2],.024,"#5a4632",F.wood,6),s.rod([p+H*E/2,0,U-1.15/2],[p+H*E/2,2.62,U-1.15/2],.024,"#5a4632",F.wood,6);s.rod([p-E/2,2.62,U-1.15/2],[p+E/2,2.62,U-1.15/2],.02,"#5a4632",F.wood,5),s.rod([p-E/2,2.12,U+1.15/2],[p+E/2,2.12,U+1.15/2],.02,"#5a4632",F.wood,5);let k=Math.round(E/.2),z=H=>!B.plain&&Math.floor(H*k+1e-4)%2?"#b9ae98":C;s.sheet((H,K)=>[p+(H-.5)*(E+.3),2.68-.56*K-.05*Math.sin(K*3.14)-.028*Math.sin(H*3.14*3)**2*K,U-1.15/2-.08+K*(1.15+.42)],k*2,8,C,F.awning,{paint:z,seed:P,ao:1}),s.sheet((H,K)=>[p+(H-.5)*(E+.3),2.12-.028*Math.sin(H*3.14*3)**2-K*(.17+.05*Math.abs(Math.sin(H*k*3.1416/2))),U+1.15/2+.34+.02*Math.sin(H*40)*K],k*4,2,C,F.cloth,{paint:z,seed:P,aux:(H,K)=>K*.25}),s.box([p,.78,U],[E-.1,.04,1.15-.1],"#6d5337",F.wood,{ao:[1,.3]});for(let H of[-1,0,1])for(let K of[-1,1])s.box([p+H*(E/2-.15),.38,U+K*.42],[.06,.76,.06],"#5d4830",F.wood,{aux:1,ao:[.6,.6]});s.sheet((H,K)=>[p+(H-.5)*(E-.08),.8-K*.62,U+1.15/2-.03+.018*Math.sin(H*46)*K],Math.round(E*22),3,"#4e5a4a",F.cloth,{ao:.95,seed:P});let V=Math.floor((E-.2)/.52);for(let H=0;H<V;H++)for(let K of[0,1])A.push([p+(H-(V-1)/2)*.52,.84+K*.13,U+.26-K*.44,.3-K*.02,P*10+H+K*7,v,D]);B.bulb!==0&&e.push([p,2.05,U+.05,"bulb",v,D]),o()},c=[],g=(p,E,C,P,v,D)=>{let B="#8f7347";for(let N=0;N<14;N++){let k=N/14*6.283,z=(N+1)/14*6.283,V=(K,j,O)=>[p+Math.cos(K)*P*j,E+O,C+Math.sin(K)*P*j],H=K=>[Math.cos(K),.1,Math.sin(K)];for(let K=0;K<4;K++)s.quad([V(z,.78+.055*K,v*K/4),V(k,.78+.055*K,v*K/4),V(k,.8+.055*K+.03,v*(K+1)/4),V(z,.8+.055*K+.03,v*(K+1)/4)],[H(z),H(k),H(k),H(z)],(N+K)%2?B:"#7b6239",F.cloth,[.7,.7,1,1],D);s.rod(V(k,1.02,v),V(z,1.02,v),.014,B,F.wood,5)}c.push([p,E+v*.72,C,P*.8,D,s.cur[0],s.cur[1]])},_=(p,E,C,P)=>{a(p,1.7,E,.7,C,P),r(C,P),s.box([p,.76,E],[1.7,.045,.66],"#7a6040",F.wood,{ao:[1,.3]});for(let v of[-1,1])for(let D of[-1,1])s.rod([p+v*.72+D*0,0,E+D*.27],[p+v*.66,.74,E+D*.16],.026,"#5d4830",F.wood,6);g(p-.52,.785,E,.25,.17,.11),g(p+.03,.785,E+.02,.25,.17,.12),g(p+.56,.785,E-.01,.24,.17,.62),g(p+1.25,0,E+.05,.28,.3,.14),o()},y=(p,E,C,P,v={})=>{let D=v.g??s,U=.48,B=.34,N=.17,k="#97784d",z=Math.cos(P),V=Math.sin(P),H=(j,O,q)=>[p+j,E+O*z-q*V,C+O*V+q*z],K={rot:[P,0,0]};D.box(H(0,.008,0),[U,.014,B],k,F.wood,K);for(let j of[.045,.125])for(let O of[-1,1])D.box(H(0,j,O*B/2),[U,.055,.012],k,F.wood,K),D.box(H(O*U/2,j,0),[.012,.055,B],k,F.wood,K);for(let j of[-1,1])for(let O of[-1,1])D.box(H(j*(U/2-.015),N/2,O*(B/2-.012)),[.026,N,.02],k,F.wood,K)};return{G:r,all:o,era:f,wall:m,reveal:h,trim:x,glass:S,shutters:R,lantern:I,plant:L,pot:w,house:M,tree:d,wash:b,stall:l,basket:g,trestle:_,crate:y,fill:()=>{let p=[],E=["#d9781f","#d06a1a","#e08a2a"],C=["#93332a","#a8552f","#7e2a24"],P=["#c9a63a","#d3b551","#b99a35"],v=["#6f7f3a","#87904a","#5f7034"];return A.forEach(([D,U,B,N,k,z,V],H)=>{r(z,V),y(D,U,B,N),o();let K=G(k)<.55?E:[C,P,v][G(k,2)*3|0],j=.036+.006*G(k,3),O=Math.cos(N),q=Math.sin(N);for(let Q=0;Q<6;Q++)for(let W=0;W<4;W++)for(let X=0;X<2;X++){if(X&&(Q>4||W>2||G(k,Q,W,5)<.24))continue;let te=(Q-2.5+X*.5+.2*(G(k,Q,W)-.5))*.075,ee=(W-1.5+X*.5+.2*(G(k,W,Q)-.5))*.079,re=.095+X*.055+.012*G(Q,W,k);p.push([D+te,U+re*O-ee*q,B+re*q+ee*O,j*(.88+.24*G(k,X,W,Q)),K[G(Q,W,X,k)*3|0],z,V])}}),c.forEach(([D,U,B,N,k,z,V])=>{let H=k<.5?E:P;for(let K=0;K<34;K++){let j=Math.sqrt((K+.5)/34),O=K*2.4;p.push([D+Math.cos(O)*j*N,U+.075*(1-j*j)+.012*G(K,k),B+Math.sin(O)*j*N,.038+.006*G(K,k,2),H[G(K,k,3)*3|0],z,V])}}),p},stalls:u}}var mr=(s,e,t,n,i=14)=>Array.from({length:i+1},(r,o)=>{let f=o/i;if(n<=e*1.02){let L=Math.PI*(1-f);return[s+Math.cos(L)*e,t+Math.sin(L)*n]}let m=(e*e+n*n)/(2*e),h=m-e,x=Math.acos(h/m),S=f<.5?f*2:2-f*2,R=Math.PI-x*S,I=h+Math.cos(R)*m;return[s+(f<.5?I:-I),t+Math.sin(R)*m]}),ra=s=>{let e=(h,x,S,R,I,L,w,M,d=0,b=1)=>s.quad([h,x,S,R],[0,0,b],I,L,w,M,d),t=(h,x,S,R,I,L,w,M,d,{n:b=14,seed:A=.5,back:u=0,under:a=M,ukind:l=F.stone,aux:c=0}={})=>{let g=mr((h+x)/2,(x-h)/2,S,R,b);for(let _=0;_<b;_++){let[y,T]=g[_],[p,E]=g[_+1];e([y,T,L],[p,E,L],[p,I,L],[y,I,L],M,d,[.85,.85,1,1],A,c),u&&e([y,T,L-w],[p,E,L-w],[p,I,L-w],[y,I,L-w],M,d,[.4,.4,.4,.4],A,c,-1);let C=E-T,P=y-p,v=Math.hypot(C,P)||1;s.quad([[y,T,L],[p,E,L],[p,E,L-w],[y,T,L-w]],[C/v,P/v,0],a,l,[.75,.75,.4,.4],A)}},n=(h,x,S,R,I,L,w,M=15,{out:d=.05,key:b=0,kind:A=F.stone}={})=>{let u=mr(h,x,S,R,M*2),a=mr(h,x+I,S,R+I,M*2);for(let l=0;l<M;l++){let c=w[l%w.length],g=G(l,h),_=b&&l===M>>1,y=_?d+.05:d,T=_?1.35:1,p=[u[2*l],u[2*l+1],u[2*l+2]],E=[a[2*l],a[2*l+1],a[2*l+2]].map((C,P)=>[p[P][0]+(C[0]-p[P][0])*T,p[P][1]+(C[1]-p[P][1])*T]);for(let C=0;C<2;C++)s.quad([[...p[C],L+y],[...p[C+1],L+y],[...E[C+1],L+y],[...E[C],L+y]],[0,0,1],c,A,[1,1,1,1],g),s.quad([[...E[C],L+y],[...E[C+1],L+y],[...E[C+1],L],[...E[C],L]],[E[C+1][1]-E[C][1]>0?-.5:.5,.8,.2],c,A,[1,1,.6,.6],g),s.quad([[...p[C],L],[...p[C+1],L],[...p[C+1],L+y],[...p[C],L+y]],[0,-1,.2],c,A,[.5,.5,.7,.7],g)}},i=(h,x,S,R,I,L=F.stone,w=8,M=G(h,S))=>{for(let d=0;d<R.length-1;d++){let[b,A]=R[d],[u,a]=R[d+1],l=(A-a)/Math.max(.02,u-b);for(let c=0;c<w;c++){let g=(p,E,C)=>[h+Math.cos(p)*E,x+C,S+Math.sin(p)*E],_=c/w*6.2832,y=(c+1)/w*6.2832,T=p=>{let E=Math.hypot(1,l);return[Math.cos(p)/E,l/E,Math.sin(p)/E]};s.quad([g(y,A,b),g(_,A,b),g(_,a,u),g(y,a,u)],[T(y),T(_),T(_),T(y)],I,L,[.9,.9,1,1],M)}}},r=(h,x,S,R,I,L,w=8)=>i(h,x,S,[[0,I*1.6],[.06*R**.5,I*1.6],[.1*R**.5,I*1.05],[R*.5,I],[R-.16*R**.5,I*.9],[R-.12*R**.5,I*1.1],[R-.02,I*1.7],[R,I*1.7]],L,F.stone,w),o=(h,x,S,R,I,L=6,w=1)=>i(h,x,S,[[0,.075*w],[.1*R,.075*w],[.14*R,.045*w],[.34*R,.085*w],[.62*R,.038*w],[.86*R,.05*w],[.9*R,.075*w],[R,.075*w]],I,F.stone,L);return{front:e,fill:t,ring:n,turn:i,column:r,baluster:o,rail:(h,x,S,R,I,L,{gap:w=.27,n:M=6,post:d=2.9,s:b=1}={})=>{s.box([(h+x)/2,S+.06,R],[x-h,.12,.26*b],L,F.stone),s.box([(h+x)/2,S+I-.06,R],[x-h,.13,.3*b],L,F.stone,{ao:[1,.6]});let A=Math.max(1,Math.round((x-h)/d));for(let a=0;a<=A;a++)s.box([h+(x-h)*a/A,S+I/2,R],[.24*b,I,.27*b],L,F.stone);let u=Math.round((x-h)/w);for(let a=0;a<u;a++){let l=h+(a+.5)*(x-h)/u;Array.from({length:A+1},(c,g)=>Math.abs(l-h-(x-h)*g/A)).some(c=>c<.17*b)||o(l,S+.12,R,I-.24,L,M,b)}},gothic:([h,x,S,R],I,L,w,{pale:M="#cfc6b4",big:d=1}={})=>{let b=(S-h)/L,A=(h+S)/2,u=b/2-.035,a=R-b*.95;for(let l=0;l<L;l++){let c=h+b*(l+.5);if(t(c-u,c+u,a,b*.72,R+.02,I-.07,.1,M,F.stone,{n:8,seed:G(c)}),s.box([c-b/2+.0175,(a+R)/2,I-.07],[.036,R-a,.02],M,F.stone),l){let g=h+b*l;r(g,x,I-.12,a-x,.045+.01*b,M,7)}}for(let l of[-1,1])s.box([l<0?h+.03:S-.03,(x+a)/2,I-.12],[.07,a-x,.1],M,F.stone);d&&n(A,(S-h)/2+.02,R-.3*(S-h)*.5,(S-h)*.62,.24,I,w,11,{out:.035}),s.box([A,x-.06,I+.06],[S-h+.36,.12,.2],M,F.stone,{ao:[1,.5]})}}};var t1=["sky","phaethon","muses","battle","banquet","sabines","trebizond","king","newworld","spring","summer","autumn","winter","leda","juno","garden","ruins","grotesque","gold","tapestry","man","lady","doge","saint","coast","bible","still","giants","aeneas","trophy","heroes","signs","quad","stucco","coffer","damask","leather","festoon","paper","silk"],n1=Object.fromEntries(t1.map((s,e)=>[s,e])),gr=8,i1=5,ii=(s,e=0,t=0,n=1,i=1)=>{let r=n1[s],o=r%gr,f=r/gr|0,m=.004,h=(x,S)=>[(o+m+(1-2*m)*x)/gr,1-(f+m*2+(1-4*m)*(1-S))/i1];return[h(e,t),h(n,t),h(n,i),h(e,i)]};var xr={1:0,2:1,3:2,4:3,5:4,6:5,7:6,8:7,9:8,10:9,11:10,12:11,14:12,16:13,18:14,M:15};var De="We painted our own version of the same scene.",s1="The subject is recorded in this house. That it was in this room is our guess.",rs={year:2026,title:"The street as one museum",line:"Three palaces of this street already form a museum. Imagine the others opening their doors too.",houses:[{house:18,access:"museum",title:"The Red Palace",line:"A house for two brothers, and a museum since 1874.",today:"A museum, open to all, up to a terrace on the roof.",rooms:[{room:"atr",title:"The entrance",lines:["The Red Palace is the last great house of the street. It came after the lists of houses for guests."]},{room:"court",title:"The court",lines:["The red of the walls gave the house its name."]},{room:"hall1",title:"Air round every picture",lines:["Franco Albini cleared these rooms in the 1950s: white floors, grey walls, air round every picture."],exhibits:[{id:"rosso.hall1.cleo",what:{picture:"cleo"},call:"The death of Cleopatra",text:{title:"The death of Cleopatra",by:"after the subject of Guercino",lines:["A queen chooses a snake rather than a Roman triumph.","The bed, the curtain, the pale skin: everything else is left out, so that one looks at one thing."],note:De}},{id:"rosso.hall1.judith",what:{picture:"judith"},call:"Judith",text:{title:"Judith",by:"after the subject of Paolo Veronese",lines:["Judith went into the camp of the enemy with only her maid. They came back with the head of its general.","Look at her face, not at the sword. She is already thinking of the way home."],note:De}},{id:"rosso.hall1.shep",what:{picture:"shep"},call:"The piper",text:{title:"The piper",by:"after the subject of Bernardo Strozzi",lines:["Strozzi painted saints for a living, and people from the street with the same care.","The stand is one iron rod, in the manner of Albini. You can walk round it."],note:De}}]},{room:"a1",title:"Faces without names",lines:["Each of these small rooms has its own colour. The colours are our choice.","The pictures of this room are made up. Real museums have such rooms too: \u201CPortrait of a man\u201D, and nothing more."]},{room:"b1",title:"What a museum leaves out",lines:["A museum has to choose. Go back to 1893: how many pictures fit on one wall?"]},{room:"c1",title:"A kitchen",lines:["One of the best loved pictures of this house shows neither a saint nor a noble."],exhibits:[{id:"rosso.c1.cook",what:{picture:"cook"},call:"The cook",text:{title:"The cook",by:"after the subject of Bernardo Strozzi, 1620s",lines:["She plucks a goose and looks up, as if you had just come into her kitchen.","Strozzi painted her in the years when he worked at number 7. Soon afterwards he left Genoa for Venice."],note:De}}]},{room:"d1",title:"The coast",lines:["The sea, a few steps from the sea."]},{room:"e1",title:"A room of the 1950s",lines:["Leather, steel and white blinds: here the museum itself is the thing to look at."],exhibits:[{id:"rosso.e1.albini",what:{thing:[22.4,3.8],y:.55,size:[2.8,1.1]},call:"The chairs of a museum",text:{title:"A modern room in an old house",by:"after the work of Franco Albini, 1950s",lines:["After the war Albini did not pretend that nothing had happened. He set steel, glass and leather beside the old walls, and hid nothing.","Museums all over the world learned from these rooms."],note:"How these four chairs stand is our guess."}}]},{room:"f1",title:"One picture, one rod",lines:["One picture, one iron rod. You can walk round it."]},{room:"hall2",title:"A lost ceiling",lines:["The vault is white. It was not always so."],exhibits:[{id:"rosso.hall2.phaethon",what:{vault:[13.1,11.5,2]},call:"The ceiling that is gone",text:{title:"Phaethon and the chariot of the sun, lost",by:"Gregorio De Ferrari, 1680s",lines:["Phaethon asked his father for the chariot of the sun, for one day. It ended badly, for the boy and for the ceiling.","Bombs of the Second World War destroyed the painting. The city left the vault white.","In 1893 it is still there. Change the year and look up again."],note:"In 1893 you see our own picture, and in it he is already falling."}},{id:"rosso.hall2.geronima",what:{picture:"lady2"},call:"Geronima and her daughter",text:{title:"Geronima Sale Brignole with her daughter Aurelia",by:"Anthony van Dyck, 1627",lines:["A mother in black and a small girl dressed like a great lady.","It was paid for together with the portraits of the young rider and his wife, which hang in the next room."],note:"Ours is painted anew, and smaller."}}]},{room:"a2",title:"Spring",lines:["Four rooms, four seasons. The year begins here."],exhibits:[{id:"rosso.a2.spring",what:{vault:[4.1,5.6,2]},call:"Spring, on the ceiling",text:{title:"Spring",by:"Gregorio De Ferrari, 1686 to 1687",lines:["Venus disarms Mars. When love wins over war, things begin to grow.","Look for the place where the paint stops and the plaster begins. The children on the edge are real stucco, and help to fool you."],note:De}},{id:"rosso.a2.rider",what:{picture:"rider"},call:"The young rider",rest:.5,sound:"hooves",text:{title:"Anton Giulio Brignole Sale on horseback",by:"Anthony van Dyck, 1627",lines:["He is twenty-two and only just a nobleman, and he is painted with the bearing of a ruler.","The real picture is almost three metres high. Its companion shows his wife, Paolina Adorno.","In 1874 Maria Brignole Sale gave it to the city."],note:"Ours is painted anew, and smaller."}},{id:"rosso.a2.paolina",what:{picture:"lady1"},call:"Paolina Adorno",rest:.4,more:[{do:"light.to",target:"rosso.a2.rider",level:.9,over:1.4,if:{seen:"rosso.a2.rider"}}],text:{title:"Paolina Adorno Brignole Sale",by:"Anthony van Dyck, 1627",lines:["The wife of the young rider, painted in the same year, as his companion.","The family accounts record the payment: 747 lire for this portrait, his, and the one of Geronima with her daughter."],note:"Ours is painted anew, and smaller."}}]},{room:"b2",title:"Summer",lines:["The corn is ripe and the cold winds are driven out."],exhibits:[{id:"rosso.b2.summer",what:{vault:[3.9,11.8,2]},call:"Summer, on the ceiling",text:{title:"Summer",by:"Gregorio De Ferrari, 1686 to 1687",lines:["Apollo, the sun, stands in the middle with the lion, the sign of July and August.","Ceres brings golden corn, and Aura, the soft wind, drives the winds of winter away."],note:De}}]},{room:"c2",title:"Autumn",lines:["Goats and panthers look over the painted edge."],exhibits:[{id:"rosso.c2.autumn",what:{vault:[3.6,19.6,2]},call:"Autumn, on the ceiling",text:{title:"Autumn",by:"Domenico Piola, 1687 to 1688",lines:["Bacchus finds Ariadne, who was left alone on an island. Wine, grapes and a wedding.","Piola was the father-in-law of Gregorio De Ferrari, who painted the two rooms before this one."],note:De}},{id:"rosso.c2.mirror",what:{thing:[1,17.4],y:1.7,size:[1.4,2.3],from:[3.4,17.4]},call:"The great mirror",text:{title:"The great mirror",by:"about 1700",lines:["Stand before it, and the painted autumn stands behind you.","In a room this narrow a mirror was worth more than a picture. It gave light, and it gave space."],note:"Its shape is our guess."}}]},{room:"d2",title:"Winter",lines:["The ruins on the walls are painted too."],exhibits:[{id:"rosso.d2.winter",what:{vault:[2.1,28,2]},call:"Winter, on the ceiling",text:{title:"Winter",by:"Domenico Piola, 1687 to 1688",lines:["A fire in a bowl, winds tied in knots, and people who lean on a rail that is only paint.","The year ends at the end of the row of rooms. Turn round, and through the doors you see spring."],note:De}}]},{room:"e2",title:"A room that pretends to be a ruin",lines:["Everything has fallen down here, and every stone of it is paint."],exhibits:[{id:"rosso.e2.diana",what:{vault:[22.1,5.6,2]},call:"Diana and the sleeper",text:{title:"Diana comes down to Endymion",by:"Paolo Gerolamo Piola",lines:["The goddess of the moon loves a shepherd who will never wake up.","Round her the painter broke the walls open. To live among ruins was the newest fashion, and quite safe."],note:De}}]},{room:"f2",title:"The liberal arts",lines:["A bedroom under all that a noble should have learned."],exhibits:[{id:"rosso.f2.arts",what:{vault:[21.5,12,2]},call:"The arts, on the ceiling",text:{title:"The liberal arts",by:"Giovanni Andrea Carlone, 1691 to 1692",lines:["The women in the clouds stand for what a free man was expected to study: grammar, numbers, music, the stars and more."],note:"Ours is painted anew. The bed under it is our guess."}}]}]},{house:11,access:"museum",title:"The White Palace",line:"Few pictures, far apart. Take a chair and look.",today:"A museum, open to all. From here one goes on to number 9.",rooms:[{room:"atr",title:"The entrance",lines:["Bombs opened this house in 1942. After the war Franco Albini made it a museum of slate, iron and grey light."]},{room:"hall",title:"A garden above Genoa",lines:["The pictures hang on iron rods, far apart. One may take a chair and sit in front of one."],exhibits:[{id:"bianco.albaro",what:{picture:"party"},call:"The garden party",rest:.5,text:{title:"Entertainment in a garden of Albaro",by:"Alessandro Magnasco, about 1740",lines:["Nobles, ladies and priests talk, play and look about, very small, along the lower edge.","Three quarters of the picture is the view from the villa: fields, walls and hills in the evening.","Look for a ragged boy who climbs over the broken wall. He was not invited."],note:"Ours is painted anew, and smaller. The museum\u2019s own list places the original in number 9."}},{id:"bianco.mars",what:{picture:"mars"},call:"Venus and Mars",text:{title:"Venus and Mars",by:"after the subject of Peter Paul Rubens",lines:["Rubens knew this street well. In 1622 he printed a book of its palaces, so that others could learn to build like this.","War takes off his armour and has a drink. It will not last."],note:De}},{id:"bianco.chair",what:{thing:[13.3,7.6],y:.5,size:[2.9,1]},call:"Chairs for looking",text:{title:"Chairs for looking",by:"after the work of Franco Albini, 1950s",lines:["Albini\u2019s idea was simple: fewer pictures, more time. So he gave the visitors folding chairs.","Sit down in front of one picture, and it changes."],note:"Where they stand is our guess."}}]},{room:"l1",title:"One picture, two answers",lines:["Some questions stay open, even in a museum."],exhibits:[{id:"bianco.ecce",what:{picture:"ecce"},call:"Who painted this?",rest:.5,text:{title:"Ecce Homo",by:"attributed to Caravaggio",lines:["\u201CHere is the man.\u201D Pilate shows Christ to the crowd, and that means to you.","In 1921 the museum listed it as a copy. In 1954 Roberto Longhi published it as a Caravaggio. Not everybody agrees, to this day.","Nobody has found a paper that says how it came into the collection."],note:De}},{id:"bianco.annun",what:{picture:"annun"},call:"The angel comes to Mary",text:{title:"The Annunciation",by:"made for this room",lines:["An angel with a lily, a woman with a book. For hundreds of years everybody knew at once what this was."],note:"We made up this picture after the way such scenes were painted."}}]},{room:"r1",title:"Seven parts, three cities",lines:["An altarpiece that was taken apart. In 2005 all its parts met again in Genoa, for three months."],exhibits:[{id:"bianco.cervara",what:{picture:"poly"},call:"The altarpiece of the Cervara",rest:.5,text:{title:"The altarpiece of the Cervara",by:"Gerard David, commissioned in 1506",lines:["Vincenzo Sauli ordered it from a painter in Bruges, for an abbey on the coast near Genoa. Mary gives the child a grape.","It had seven parts. Four are in this museum, two in New York, and one in Paris."],note:De}}]}]},{house:9,access:"museum",title:"The town hall",line:"Dark below, light above, and two violins upstairs.",today:"The town hall. The violins and the coins belong to the museum, which one enters through number 11.",rooms:[{room:"atr",title:"Out of the dark",lines:["Dark below, light above: one climbs from the street into the court."]},{room:"court",title:"The court on the hill",lines:["Marble from Carrara, slate, and pink stone from Finale."]},{room:"stair",title:"The stairs",lines:["One flight goes up and parts in two."]},{room:"ante",title:"Honest measures",lines:["These measures helped the Republic keep an eye on its merchants."],exhibits:[{id:"tursi.vault",what:{vault:[13.1,18.7,3]},call:"A ceiling nobody painted",text:{title:"White plaster",by:"1565 to 1575",lines:["Look up. The largest house of the street has the barest ceilings.","Nicol\xF2 Grimaldi was banker to the king of Spain. In 1575 the king stopped paying, and the work here stopped too."]}},{id:"tursi.measures",what:{thing:[15.9,17.25],y:1,size:[1.9,1.3]},call:"The measures of the Republic",text:{title:"The measures of the Republic",by:"Genoa",lines:["With these the Republic checked how much oil and grain a merchant really sold.","Every town had its own measures. Whoever traded between two towns had to be good at sums."],note:"The pieces in the case are ours."}},{id:"tursi.jars",what:{thing:[13.1,17.25],y:1,size:[1.9,1.3]},call:"Jars from a pharmacy",text:{title:"Jars from a pharmacy",by:"Liguria",lines:["Syrups, powders and roots, each in its own blue and white jar. The name on the jar told the boy which one to fetch."],note:"The pieces in the case are ours."}},{id:"tursi.coins",what:{thing:[25.5,17.25],y:1,size:[1.9,1.3]},call:"Coins struck in Genoa",text:{title:"Coins struck in Genoa",by:"the mint of the Republic",lines:["A city that lent money to kings also made its own.","The museum keeps the coins here, in the house of a banker who ran out of them."],note:"The pieces in the case are ours."}}]},{room:"pag",title:"Two violins",lines:["One is old and was played by Paganini. The other was made to be its twin."],exhibits:[{id:"tursi.cannone",what:{thing:[4.5,5.2],y:1.45,size:[1.1,1.4]},call:"Paganini\u2019s cannon",rest:.5,text:{title:"The Cannon",by:"Bartolomeo Giuseppe Guarneri, Cremona, 1743",lines:["Nicol\xF2 Paganini called it his cannon, because it was so loud.","It was probably given to him in Livorno in 1802. He left it to Genoa, the city where he was born."],note:"Ours is a model."}},{id:"tursi.sivori",what:{thing:[7.5,5.2],y:1.45,size:[1.1,1.4]},call:"Its twin",text:{title:"The copy",by:"Jean-Baptiste Vuillaume, Paris",lines:["In 1833 Paganini took the Cannon to Vuillaume in Paris for repair. Vuillaume mended it, and made a copy.","Paganini sold the copy to his pupil Camillo Sivori. After Sivori died, his heirs gave it to Genoa. So the two are together again."],note:"Ours is a model."}}]},{room:"hall",title:"Where the city says welcome",lines:["Weddings, guests, speeches: this hall is still at work."],exhibits:[{id:"tursi.hall",what:{vault:[19.3,14.5,2]},call:"The ceiling of the great hall",text:{title:"The great hall",by:"after 1820",lines:["For two hundred and fifty years this vault was white. Then the kings of Savoy took the house and had it painted in grey and gold.","Since the middle of the 1800s it has belonged to the city."],note:"The pictures on this ceiling are ours."}}]},{room:"r1",title:"The mayor\u2019s room",lines:["On most days this door is closed."]}]},{house:7,access:"imagined",title:"A quarrel on the ceiling",line:"Three ceilings by Bernardo Strozzi. The largest lay hidden for almost three hundred years.",today:"Private, but open on some days of the year: the painted rooms and the garden.",rooms:[{room:"ante",title:"Soldiers",lines:["These soldiers were here before Strozzi came."],exhibits:[{id:"lomellino.soldiers",what:{vault:[11.6,14.2,2]},call:"Seven half-moons of soldiers",text:{title:"Soldiers",by:"1590s",lines:["Seven half-moons full of men with pikes. They are a generation older than the rooms on the street.","A visitor waited here, and had time to count them."],note:De}}]},{room:"hall",title:"The New World",lines:["Nobody alive in 1893 could see this. The ceiling lay hidden above another one."],exhibits:[{id:"lomellino.newworld",what:{vault:[10.2,6.7,2]},call:"The New World",text:{title:"Faith lands in the New World",by:"Bernardo Strozzi, 1623 to 1625",lines:["A man with an instrument for reading the stars helps Faith out of a boat. She holds up a golden cup.","Round them are the people who already lived there, at work, hunting and fishing. Some of the scenes are cruel.","A false ceiling hid all of it from the 1700s. In 2004 somebody looked through a small hole, and there it was."],note:"Ours is painted anew. The arrangement is our own."}}]},{room:"l1",title:"The unfinished vault",lines:["Look for the garland. It stops."],exhibits:[{id:"lomellino.astrology",what:{vault:[3,4.1,2]},call:"The garland that stops",text:{title:"Astrology",by:"Bernardo Strozzi, 1625",lines:["A winged woman with a globe of the sky, and an eagle at her feet.","Round her runs a white garland that was never finished. In November 1625 painter and owner were quarrelling over money and time.","Go to 1625: there he is, on the boards, painting it."],note:"The quarrel is recorded. The arrangement of the picture is our own."}}]},{room:"r1",title:"The ship",lines:["Genoa, at the helm."],exhibits:[{id:"lomellino.ship",what:{vault:[18.2,4.1,2]},call:"The woman at the helm",text:{title:"The ship",by:"Bernardo Strozzi, 1623 to 1625",lines:["A woman steers, and a sea creature carries the white and red flag of Genoa.","The records say the owner had the paintings on two ceilings scraped off. Strozzi had to paint them again at his own cost."],note:"Ours is painted anew. The arrangement is our own."}}]}]},{house:5,access:"imagined",title:"Alexander, again and again",line:"A family that liked to see itself beside great conquerors.",today:"",rooms:[{room:"atr",title:"Under the stars",lines:["Eagles on green: the family Spinola."],exhibits:[{id:"spinola5.stars",what:{vault:[12.4,3.4,0]},call:"A battle among the stars",text:{title:"Gherardo Spinola fights the Florentines",by:"the Calvi family",lines:["An ancestor wins a battle, inside a ring of stars: the twelve signs of the sky.","It hangs in the entrance, where every guest had to walk under it."],note:De}}]},{room:"hall",title:"The queen and the conqueror",lines:["The garden and its columns are painted on a flat wall."],exhibits:[{id:"spinola5.amazons",what:{vault:[15,15.5,2]},call:"Alexander meets the Amazons",text:{title:"Alexander and the queen of the Amazons",by:"Andrea Semino",lines:["She has ridden for weeks to see whether he is as great as people say.","Two leaders, two crowds, and not one weapon raised."],note:De}}]},{room:"gal",title:"After the battle",lines:["A ceiling about being merciful."],exhibits:[{id:"spinola5.darius",what:{vault:[15,21.6,2]},call:"The family of Darius",text:{title:"The family of Darius before Alexander",by:"Bernardo Castello, 1592",lines:["The king of Persia has lost, and his family kneels before the winner. Alexander lets them keep their rank.","It was a good picture to have above you when you asked somebody for a favour."],note:De}}]},{room:"sof",title:"The room of Sophonisba",lines:["Look for this house in the little ovals, with its garden climbing the hill."],exhibits:[{id:"spinola5.caesar",what:{vault:[5.8,7.6,2]},call:"A queen, and a lost garden",text:{title:"The room of Sophonisba",by:"Lazzaro Tavarone",lines:["The small ovals show the house itself, and a garden that climbed the hill behind it.","The garden went in the last century, when a tunnel was built. The ceiling remembers it."],note:De}}]},{room:"lep",title:"Antony and Octavian",lines:["Two friends, and then a war between them."],exhibits:[{id:"spinola5.antony",what:{vault:[25.4,5.1,2]},call:"A battle at sea",text:{title:"Antony and Octavian",by:"after the subject of Bernardo Castello",lines:["A family of sea traders looks up and sees ships."],note:"That the house told the story of Antony and Octavian is recorded. The scene in this room is our choice."}}]}]},{house:4,access:"imagined",title:"The golden house",line:"It begins white and small, and ends in a room made of gold.",today:"The Chamber of Commerce works here. You can visit the house on weekdays. A guide can show you the golden gallery.",rooms:[{room:"atr",title:"A thousand small things",lines:["Take your time. Something small sits in every corner of this vault."],exhibits:[{id:"tobia.leda",what:{vault:[16.4,3.4,0]},call:"A thousand small things on white",text:{title:"Leda, Juno, and a thousand small things",by:"Giovanni Battista Castello, called the Bergamasco, about 1560",lines:["Leda and the swan, Juno and her peacocks. Between them run masks, birds and ribbons on white.","Painters had found such walls in buried Roman houses. Everybody wanted them."],note:De}}]},{room:"mid",title:"Two stairs",lines:["Two stairs, left and right. Only one of them goes anywhere."]},{room:"dummy",title:"A false door",lines:["A false door. The stair is here because the other side has one."]},{room:"sal",title:"Parnassus",lines:["People still hold meetings under this."],exhibits:[{id:"tobia.parnassus",what:{vault:[14,19,2]},call:"The hill of the poets",text:{title:"Parnassus",by:"Giovanni Battista Castello, called the Bergamasco",lines:["Apollo with his lyre, the Muses and the winged horse. The scene is painted; the frame round it is stucco, shaped by hand before it dried."],note:"In ours the whole scene is stucco, white on blue."}}]},{room:"daph",title:"Three stories from Ovid",lines:["An office, with a girl turning into a tree above it."],exhibits:[{id:"tobia.daphne",what:{vault:[4.2,6.6,2]},call:"Daphne and two more",text:{title:"Daphne, Argus, Coronis",by:"Giovanni Battista Castello, called the Bergamasco",lines:["Daphne runs from Apollo and turns into a laurel tree. Mercury plays his pipe until all hundred eyes of Argus close.","And a bird tells Apollo what he would rather not have known."],note:De}}]},{room:"log",title:"The musicians",lines:["A loggia that plays, if you look long enough."],exhibits:[{id:"tobia.music",what:{vault:[13.8,5.8,2]},call:"A concert on the ceiling",text:{title:"Apollo and the musicians",by:"Giovanni Battista Castello, called the Bergamasco",lines:["Apollo, three Muses, and six players with lutes, pipes and viols.","We imagine the loggia open to the air, with real musicians playing here."],note:"The second line is our guess. Ours is painted anew."}}]},{room:"hall",title:"The hall",lines:["We found no record of this ceiling. The frames are ours."]},{room:"w1",title:"Dinner in a tent",lines:["The tent is only paint."],exhibits:[{id:"tobia.cupid",what:{vault:[4.1,19,2]},call:"Cupid and Psyche dine",text:{title:"Cupid and Psyche at table",by:"Giovanni Battista Castello, called the Bergamasco",lines:["After all her trials Psyche may sit down with the gods. Over them a painted tent keeps off a painted sun."],note:De}}]},{room:"gold",title:"The golden gallery",lines:["The last room of the house, and the last word in gold."],exhibits:[{id:"tobia.gold",what:{vault:[3.7,32,2]},call:"Venus pleads for her son",text:{title:"The golden gallery",by:"Lorenzo De Ferrari, 1743 to 1744",lines:["Venus asks the gods to help her son Aeneas. The four round pictures show the flight from Troy, Dido, the armour Venus gets for Aeneas, and the death of Turnus.","A bomb of November 1942 cracked this vault."],note:De}},{id:"tobia.table",what:{thing:[3.7,30.4],y:.8,size:[1.9,.9]},call:"The table with the sky in it",text:{title:"The table with the sky in it",by:"1740s",lines:["Look down at the table, and you find the ceiling. Its top is a mirror.","It saves the guest\u2019s neck, and doubles the gold."],note:"The table follows a description. Its shape is ours."}}]}]},{house:3,access:"imagined",title:"Giants, arrows and a far harbour",line:"Each floor of this house tells another story.",today:"It was opened to visitors for the Rolli Days of 2026.",rooms:[{room:"log",title:"Four marble faces",lines:["The master of the house and his wife, beside an emperor and a king."],exhibits:[{id:"lercari.romans",what:{vault:[15.3,2.6,2]},call:"Brave Romans",text:{title:"Brave Romans, and four busts",by:"the busts by Taddeo Carlone",lines:["On the vault: the Horatii and the Curiatii, Curtius, and Horatius at the bridge.","Below them in marble: Franco Lercari and his wife Antonia De Marini, with Charles the Fifth and Philip the Second. He chose his company well."],note:"Ours are made anew, after the subjects."}}]},{room:"hall1",title:"A mother\u2019s boast",lines:["Yellow walls, white ribs: so the photographs show this house. In which room is our guess."],exhibits:[{id:"lercari.niobe",what:{vault:[15.3,29.2,2]},call:"The children of Niobe",text:{title:"The children of Niobe",by:"1500s",lines:["Niobe boasted that she had more children than the mother of Apollo and Diana. So the two gods take their bows.","A strange thing to hang over a dinner. It was meant as advice: do not boast."],note:"Ours is painted anew. The second line is our reading."}}]},{room:"r1",title:"A story from the Bible",lines:["The Calvi brothers painted such rooms here. Which story was where is our guess."]},{room:"r2",title:"The judgement of Solomon",lines:["Two mothers, one child, and a king with a sword."],exhibits:[{id:"lercari.solomon",what:{vault:[26.3,12.2,2]},call:"The wise king",text:{title:"The judgement of Solomon",by:"after the manner of the Calvi family",lines:["Two women say that the child is theirs. The king offers to cut it in two, and watches who cries out."],note:"The Calvi painted stories from the Bible in this house. This one is our guess."}}]},{room:"r3",title:"David plays",lines:["He had his stories in this house."],exhibits:[{id:"lercari.david",what:{vault:[26.3,18.6,2]},call:"David and his harp",text:{title:"David plays the harp",by:"after the manner of the Calvi family",lines:["The king is ill with anger, and only the boy with the harp can calm him."],note:"Scenes from the life of David were painted in this house. Which room they were in is our guess."}}]},{room:"r4",title:"Water from the rock",lines:["Moses strikes the rock. This story is our guess."]},{room:"stl2",title:"The giants on the stairs",lines:["The giants wanted to climb into heaven. Jupiter says no."]},{room:"hall2",title:"A harbour on the Black Sea",lines:["Genoa had houses a very long way from home."],exhibits:[{id:"lercari.trebizond",what:{vault:[15.3,29.2,2]},call:"The warehouse at Trebizond",text:{title:"The Genoese build at Trebizond",by:"Luca Cambiaso",lines:["Masons, ropes and stones, on the shore of the Black Sea. It is a picture of a building site, and its owner was proud of it.","Round it sit the forefathers of the Lercari and keep an eye on the work."],note:De}}]}]},{house:1,access:"imagined",title:"All the gods at dinner",line:"Psyche marries, and the whole of heaven is invited.",today:"The guided walks of the Rolli Days stopped here in 2026.",rooms:[{room:"atr",title:"Two generals",lines:["How should a winner behave? Two answers."],exhibits:[{id:"agostino.scipio",what:{vault:[10.2,3.6,0]},call:"Alexander, and Scipio",text:{title:"Alexander and his horse, Scipio and his prisoner",by:"the brothers Semino",lines:["Alexander tames a horse that nobody could ride. Scipio captures a city, and sets a young woman free to marry the man she loves."],note:De}}]},{room:"hall",title:"The wedding of Psyche",lines:["The grey columns and the landscapes are painted on a flat wall."],exhibits:[{id:"agostino.psyche",what:{vault:[12.4,9.8,2]},call:"The wedding of Psyche",text:{title:"The wedding of Cupid and Psyche",by:"the brothers Semino",lines:["Everybody who is anybody in heaven has come to dinner.","On each wall one half-moon tells what went before. Walk round once, and then look up.","Later a learned club met under it. It called itself the Academy of the Sleeping."],note:De}}]},{room:"l1",title:"The Sabine women",lines:["The villas by the sea were painted later."],exhibits:[{id:"agostino.sabines",what:{vault:[3.4,6.5,2]},call:"The Sabine women",text:{title:"The Sabine women",by:"the brothers Semino",lines:["The first Romans carry off the daughters of their neighbours. Years later the same women step between the two armies and end the war.","Five pictures, with Love in the middle."],note:De}}]},{room:"r1",title:"A quiet room",lines:["We found no record of this room. It stays plain."]},{room:"g1",title:"A quiet room",lines:["We found no record of this room. It stays plain."]},{room:"g2",title:"A quiet room",lines:["We found no record of this room. It stays plain."]}]},{house:2,access:"imagined",title:"Peace burns the weapons",line:"White figures, a painted sky, and a fire that is good news.",today:"",rooms:[{room:"atr",title:"The bridge",lines:["One man against an army."],exhibits:[{id:"pantaleo.horatius",what:{vault:[9.6,3.4,0]},call:"Horatius on the bridge",text:{title:"Horatius and Curtius",by:"1500s",lines:["Horatius holds the bridge alone while his friends break it down behind him. Curtius rides into a burning pit, so that Rome may live."],note:s1}}]},{room:"hall",title:"Peace burns the weapons",lines:["The white figures stand out from the wall. Walk along them and the light changes."],exhibits:[{id:"pantaleo.peace",what:{vault:[12.1,7.2,2]},call:"The fire on the ceiling",text:{title:"Peace burns the weapons",by:"Domenico Piola, with Paolo Brozzi",lines:["In our picture Peace holds a torch to a heap of armour, and a new Augustus looks on.","Two men shared the work. Piola painted the people and the sky. Brozzi painted the stone, and there is no stone."],note:De}},{id:"pantaleo.stucco",what:{thing:[16.9,2.9],y:2.4,size:[1.3,2.6],from:[13.9,3.3]},call:"The white figures",text:{title:"The white figures",by:"stucco",lines:["Lime, sand and marble dust, built up by hand on the wall and smoothed while it was wet.","It costs less than marble, and no crane is needed."],note:"That the hall has such figures is known from photographs. What they show, and the gold, is our guess."}}]},{room:"l1",title:"Coriolanus",lines:["A mother against an army."],exhibits:[{id:"pantaleo.coriolanus",what:{vault:[3.2,4.9,2]},call:"A mother stops a war",text:{title:"The mother of Coriolanus",by:"after the subject of Giovanni Battista Carlone",lines:["He was thrown out of Rome, and comes back with an army. His mother walks out to meet him, and he turns round."],note:De}}]},{room:"r1",title:"The Sibyl",lines:["An emperor looks up."],exhibits:[{id:"pantaleo.sibyl",what:{vault:[20.3,7,2]},call:"A greater king",text:{title:"The Sibyl and Augustus",by:"after the subject of Domenico Piola",lines:["Augustus asks whether anybody will ever be greater than he is. The Sibyl points at the sky: a mother with a child."],note:De}}]}]},{house:6,access:"imagined",title:"Standing up to an emperor",line:"The family Spinola tells its own story.",today:"",rooms:[{room:"atr",title:"Acre",lines:["A harbour in the Holy Land, in the year 1104."],exhibits:[{id:"doria6.acre",what:{vault:[13.4,3.6,0]},call:"The Genoese take Acre",text:{title:"The Genoese take Acre",by:"1500s",lines:["Ships from Genoa and a town with strong walls. Guido Spinola leads, or so his family had it painted."],note:"The subject is recorded upstairs in this house. That it was here is our guess."}}]},{room:"hall",title:"Before the emperor",lines:["The white flags and drums above the fireplace were added in the 1700s."],exhibits:[{id:"doria6.barbarossa",what:{vault:[15.9,8,2]},call:"Two men and an emperor",text:{title:"Oberto Spinola and Caffaro before Barbarossa",by:"Andrea Semino",lines:["The emperor wants obedience and money. The two men from Genoa have come to explain why not.","Caffaro also wrote the first chronicle of the city."],note:"We painted our own version of the same scene. The brown hangings are ours."}}]},{room:"l1",title:"Phaethon",lines:["The gold and white round him came in the 1700s."],exhibits:[{id:"doria6.phaethon",what:{vault:[5.7,8,2]},call:"The boy who fell",text:{title:"The fall of Phaethon",by:"Luca Cambiaso",lines:["He asked his father for the horses of the sun, for one day.","In number 18 Phaethon was still asking, on a ceiling that is lost. Here you see why his father should have said no."],note:De}}]},{room:"r1",title:"The loves of the gods",lines:["Five stories, and not one of them goes well."],exhibits:[{id:"doria6.loves",what:{vault:[26.8,5.3,2]},call:"Five love stories",text:{title:"Five love stories of the gods",by:"1500s",lines:["They were painted for a small room, for people who knew all the stories and liked to guess them."],note:"They are recorded for a small room of this house. Which one is our guess."}}]}]},{house:8,access:"imagined",title:"One house, two cousins",line:"Two doors, two halls, one wall between them.",today:"",rooms:[{room:"atr",title:"The tower",lines:["Two cousins built matching homes behind one front."],exhibits:[{id:"spinola8.embriaco",what:{vault:[8,3.2,0]},call:"A tower on wheels",text:{title:"Guglielmo Embriaco before Jerusalem",by:"Lazzaro Tavarone",lines:["The Genoese took their ships apart and built a tower from the wood, and rolled it up to the walls.","So the story goes, and every child in Genoa knew it."],note:De}}]},{room:"atrm",title:"The tower, again",lines:["The other door. We have told the same story here."]},{room:"hall",title:"A doge to the rescue",lines:["This hall was painted in 1624, one year before the year in which you can visit Strozzi."],exhibits:[{id:"spinola8.doge",what:{vault:[10.9,5.7,2]},call:"A doge frees the Pope",text:{title:"The doge frees the Pope at Nocera",by:"Lazzaro Tavarone, 1624",lines:["In 1385 a doge of the Adorno family sends ships for a Pope who is shut up in a castle."],note:"On the real ceiling the doge welcomes the Pope to Genoa. We have chosen our own scenes."}}]},{room:"hallm",title:"The other half",lines:["This half was done anew in a later century. The pattern is our guess."]},{room:"salm",title:"What the ships brought home",lines:["Ashes, and a green bowl."],exhibits:[{id:"spinola8.ashes",what:{vault:[17.7,20.3,2]},call:"What the ships brought home",text:{title:"The ashes and the green bowl",by:"Lazzaro Tavarone",lines:["The ships bring home the ashes of John the Baptist, and a green bowl that people took for one great emerald.","Both are still shown in the cathedral."],note:"The ashes and the green bowl were painted in the same hall as the siege of Jerusalem. We have given them a room of their own."}}]},{room:"sal",title:"Ships and a shore",lines:["We found no record of this room."]},{room:"sal1",title:"A quiet room",lines:["We found no record of this room."]},{room:"sal1m",title:"The other half",lines:["This half was done anew in a later century. The pattern is our guess."]}]},{house:12,access:"imagined",title:"The hall that came back",line:"One room, lost in 1942 and rebuilt here.",today:"",rooms:[{room:"atr",title:"The oval hall",lines:["An oval hall of 1771 to 1773, by Charles de Wailly and Emanuele Andrea Tagliafichi."]},{room:"hall",title:"The Hall of the Sun",lines:["This room is no longer there. What you see is built from a drawing."],exhibits:[{id:"baldassarre.sun",what:{vault:[11.2,9.8,2]},call:"The Hall of the Sun",text:{title:"The Hall of the Sun",by:"Charles de Wailly and Emanuele Andrea Tagliafichi, 1770s",lines:["Mirrors, columns and gold, set so that the room seems to have no end.","Bombs destroyed it in 1942. A museum can do this too: show what is missing."],note:"We followed de Wailly\u2019s drawing of the long wall. The picture of the sun and the colours are our guess."}},{id:"baldassarre.mirror",what:{thing:[11.2,10.9],y:2.6,size:[2.6,3.4],from:[11.2,6.6]},call:"The room without an end",text:{title:"The room without an end",by:"1770s",lines:["Two mirrors look at each other, and between them the columns go on and on.","Count how many rooms you can see. Only one of them was ever built."],note:"After the same drawing."}}]},{room:"l1",title:"A quiet room",lines:["We found no record of this room."]}]},{house:14,access:"imagined",title:"Gate and court",line:"Only the gate and the court are built here.",today:"Only the gate and the court are built here. The inside is not known to us.",rooms:[]}]};var aa=s=>rs.houses.flatMap(e=>e.rooms).flatMap(e=>e.exhibits??[]).find(e=>e.id===s),oa={year:1893,houses:[{house:18,rooms:[{room:"a2",exhibits:[aa("rosso.a2.rider"),aa("rosso.a2.paolina")]}]}]};var r1={1893:oa,2026:rs},a1=(s,e)=>[{do:"walk.to"},{do:"panel.open",text:`${s.id}@${e}`},...s.what.vault?[]:[{do:"light.to",target:"self",level:1.6,over:.8}],...s.sound?[{do:"sound.play",clip:s.sound,if:{unseen:"self"}}]:[],...s.more??[],{do:"remember",fact:"seen"}],o1=[],l1={},c1={},h1={},la={},u1={};for(let[s,e]of Object.entries(r1))for(let t of e.houses){h1[s+"."+t.house]=t,+s==2026&&t.today&&(u1[t.house]=t.today);for(let n of t.rooms){n.lines&&(c1[`${s}.${t.house}.${n.room}`]=n);for(let i of n.exhibits??[])l1[`${i.id}@${s}`]=i.text,+s==2026&&i.what.vault&&(la[t.house+"."+n.room]??=[]).push(["lectern",...i.what.vault,.62,.46]),o1.push({id:i.id,house:t.house,room:n.room,what:i.what,years:[+s],call:i.call,...i.rest?{rest:i.rest}:{},on:{press:a1(i,s)}})}}var ie=(s,e,t,n,i,r,o={})=>({id:s,k:e,r:t,y:n,h:i,v:r,...o}),$=(s,e,t,n,i=1.4,r=2.7,o=0,f={})=>({k:s,x:e,d:t,a:n,w:i,h:r,n:o,...f}),f1=(s,e)=>({L:[s[0],s[1],1,0,s[2]-s[0],s[3]-s[1]],R:[s[2],s[1],-1,0,s[2]-s[0],s[3]-s[1]],F:[s[0],s[1],0,1,s[3]-s[1],s[2]-s[0]],B:[s[0],s[3],0,-1,s[3]-s[1],s[2]-s[0]]})[e],ha=(s,e)=>{let[t,n,i,r,o,f]=f1(s,e);return{A:o,B:f,seg:(m,h,x,S)=>i?[t+Math.min(i*m,i*x),n+h,t+Math.max(i*m,i*x),n+S]:[t+h,n+Math.min(r*m,r*x),t+S,n+Math.max(r*m,r*x)],in:i?i>0?"+x":"-x":r>0?"+d":"-d",out:i?i>0?"-x":"+x":r>0?"-d":"+d",side:"+"+(i?"d":"x"),anti:"-"+(i?"d":"x")}},si=(s,e,t,n,i,r=0,o={})=>{let f=ha(e,t),m=f.B/2,h=(n+i)/2,x=r?m:0,S=r?0:m;return{k:s,y0:n,y1:i,r:e,segs:[[...f.seg(0,x,f.A-m,x+m),f.in,n,h],[...f.seg(f.A-m,0,f.A,f.B),0,h,h],[...f.seg(0,S,f.A-m,S+m),f.out,h,i]],...o}},wn=(s,e,t,n,i,r,o=0,f={})=>{let m=ha(e,t),h=m.A-r,x=m.B-2*r,S=2*h+x,R=u=>n+(i-n)*u/S,I=(u,a)=>o?[m.B-a,m.B-u]:[u,a],[L,w]=I(0,r),[M,d]=I(r,m.B-r),[b,A]=I(m.B-r,m.B);return{k:s,y0:n,y1:i,r:e,segs:[[...m.seg(0,L,h,w),m.in,n,R(h)],[...m.seg(h,L,m.A,w),0,R(h),R(h)],[...m.seg(h,M,m.A,d),o?m.anti:m.side,R(h),R(h+x)],[...m.seg(h,b,m.A,A),0,R(h+x),R(h+x)],[...m.seg(0,b,h,A),m.out,R(h+x),i]],...f}},Je="#d8c6a0",je="#d9b9a0",He="#e4dccb",Ft="#cfd2c8",as="#b8c0c4",ca="#8a2f2a",xt="#6f8068",br=(s,e)=>s.map(t=>{let n={...t};return n.r&&(n.r=[e-t.r[2],t.r[1],e-t.r[0],t.r[3]]),n.x!==void 0&&(n.x=e-t.x),n.segs&&(n.segs=t.segs.map(i=>[e-i[2],i[1],e-i[0],i[3],i[4]==="+x"?"-x":i[4]==="-x"?"+x":i[4],i[5],i[6]])),n.id&&(n.id=t.id+"m"),n}),Wn={rooms:[ie("atr",0,[6.3,.9,13.7,7.1],.15,4.2,"l",{fl:8,fb:[[0,.24,7,"#2e2e32"]],cl:Je,sc:"battle",note:"The First Crusade: Guglielmo Embriaco and the Genoese. The subject is known, the picture is ours."}),ie("pas",0,[9.9,7.7,13.7,12.9],.15,3.7,"x",{fl:0,cl:Je}),ie("sal",0,[6.3,13.5,13.7,21.7],.15,4,"l",{fl:3,cl:je,sc:"coast",pic:1,ext:"B",fur:"table"}),ie("gar",0,[1,23.5,13.7,37.5],.12,3.4,"o",{garden:1}),ie("hall",1,[4.9,.9,13.7,7.1],6.75,7.9,"c",{fl:11,fb:[[0,.3,7,"#b4aa98"]],fl0:1,fb0:[[0,.34,4,"#6a6a6c"]],hi:[11.9,12.8],cl:He,sc:"king",ext:"F",pic:2,fur:"hall"}),ie("land",1,[9.9,7.7,13.7,12.9],6.75,3.6,"x",{fl:0,cl:Je}),ie("sal1",1,[6.3,13.5,13.7,21.7],6.75,4.2,"c",{fl:3,cl:xt,sc:"summer",pic:1,ext:"B",fur:"sit"})],doors:[$(0,10,.45,"x",2,3.7,1,{main:1}),$(0,11.8,7.4,"x",2.3,3.3,1),$(0,9.6,9,"d",2,3.1,1),$(1,9.6,11.6,"d",1.8,2.8),$(0,11.8,13.2,"x",1.6,2.8),$(0,10,22.6,"x",1.8,2.9,1),$(1,11.8,7.4,"x",1.5,2.8),$(1,11.8,13.2,"x",1.5,2.8)],stairs:[si(0,[.9,7.7,9.3,12.9],"R",.15,6.75)]},Ye=[{n:1,up:1,X:26,Z:4.9,W:24.7,D:28.6,H:16.2,b:1,wing:[0,28.6,6,37.4],name:"Palazzo Agostino Pallavicini",later:"later Cambiaso",text:"Agostino Pallavicini bought the first plot in 1558. Bernardino Cantone directed the work.",cls:"On the lists of 1576, 1588, 1599, 1614 and 1664.",own:1,priv:1,plan:"1622",rooms:[ie("atr",0,[8.2,.9,16.6,11.2],.15,4.7,"l",{fl:0,cl:Je,sc:"king",note:"Stories of Alexander and Scipio, by the brothers Semino. The pictures you see here are ours, on the same subjects."}),ie("g1",0,[.9,.9,7.6,10.4],.15,4.3,"l",{fl:1,cl:He,sc:"trophy",ext:"F",fur:"store"}),ie("g2",0,[17.2,.9,23.8,10.4],.15,4.3,"l",{fl:1,cl:He,sc:"grotesque",ext:"F",fur:"desk"}),ie("hall",1,[6.6,.9,18.2,11.2],7.2,8.5,"c",{fl:6,fb:[[0,.3,7,"#b9b2a4"],[.3,.46,7,"#2e2e32"],[.46,.78,7,"#b9b2a4"],[.78,.86,7,"#2e2e32"]],fl0:1,fb0:[[0,.34,4,"#6a6a6c"]],hi:[12.3,13.25],cl:je,sc:"banquet",ext:"F",pic:2,fur:"hall",note:"The wedding banquet of Psyche, painted by the brothers Semino on the vault of the great hall."}),ie("l1",1,[.9,.9,6,10.4],7.2,4.4,"c",{fl:3,cl:xt,sc:"sabines",ext:"FL",fur:"bed",note:"The rape of the Sabines. The villas on the walls were painted later."}),ie("r1",1,[18.8,.9,23.8,10.4],7.2,4.4,"c",{fl:1,cl:Ft,sc:"coast",ext:"FR",pic:1,fur:"sit"})],courts:[{k:0,o:[6.2,11.9,18.6,27.8],v:[8.9,17,16.3,23.2],nx:3,nd:2,y:.15,h:5.6,up:7.2,uh:4.6,cl:Je,fl:0}],doors:[$(0,12.4,.45,"x",2.2,3.9,1,{main:1}),$(0,12.4,11.55,"x",7.8,4.5,3),$(0,7.9,5.5,"d",1.3,2.5),$(0,16.9,5.5,"d",1.3,2.5),$(0,5.9,13.05,"d",1.8,3.1,1),$(1,5.9,22.95,"d",1.8,3,1),$(1,12.4,11.55,"x",1.6,3),$(1,6.3,5,"d",1.3,2.7),$(1,18.5,5,"d",1.3,2.7)],stairs:[wn(0,[.9,12,5.6,24],"R",.15,7.2,2.1)]},{n:2,up:0,X:1.3,Z:-4.8,W:23.6,D:22.8,H:17,b:1.3,name:"Palazzo Pantaleo Spinola",later:"later Gambaro",text:"Begun in 1558 for Pantaleo Spinola by Bernardo Spazio, and finished by Giovan Pietro Orsolino. The two statues over the door are Prudence and Vigilance.",cls:"On the Rolli lists.",own:1,priv:1,plan:"1622",rooms:[ie("atr",0,[6.5,.9,17.1,8.6],.15,4.7,"l",{fl:0,cl:Je,sc:"sabines",note:"Roman stories, by Giovanni Battista Carlone, came here in the 1600s."}),ie("hall",1,[6.2,.9,17.4,8.6],7,8.9,"c",{fl:11,fb:[[0,.28,7,"#4a4a4e"]],fl0:11,fb0:[[0,.28,4,"#6a6a6c"]],hi:[12.2,13.35],cl:He,sc:"muses",ext:"F",pic:2,fur:"hall"}),ie("l1",1,[.9,.9,5.6,8.6],7,4.3,"c",{fl:1,cl:xt,sc:"sky",ext:"FL",fur:"bed"}),ie("r1",1,[18,.9,22.7,8.6],7,4.3,"c",{fl:1,cl:je,sc:"autumn",ext:"FR",pic:1,fur:"sit"})],courts:[{k:0,o:[6.5,9.2,17.1,21.9],v:[6.5,12,17.1,21.9],nx:3,nd:3,y:.15,h:5.4,up:7,uh:4.4,cl:Je,fl:2,oct:1,niche:1}],doors:[$(0,11.8,.45,"x",2.2,3.9,1,{main:1}),$(0,11.8,8.9,"x",8.4,4.5,3),$(0,6.15,20.6,"d",1.8,3.1,1),$(1,6.15,10.5,"d",1.6,2.9,1),$(1,11.8,8.9,"x",1.6,2.9),$(1,5.9,4.7,"d",1.3,2.7),$(1,17.7,4.7,"d",1.3,2.7)],stairs:[wn(0,[.9,9.4,5.8,21.7],"R",.15,7,2.2,1)]},{n:3,up:1,X:58.5,Z:5,W:29.1,D:45,H:17.4,b:2.35,name:"Palazzo Franco Lercari",later:"later Parodi",text:"Built from 1571 for Franco Lercari. One enters almost at once into the court. The two stone men at the door have cut noses: they tell the revenge of Megollo Lercari.",cls:"In 1576 one of only three houses fit for a pope, an emperor or a king.",priv:1,own:1,plan:"1622",rooms:[ie("rear",0,[10.4,23.9,19.2,37],.15,4.7,"x",{fl:0,cl:Je,bay:[3,4],ext:"B"}),ie("stl",1,[10.4,31.4,19.2,37],6.6,3.9,"l",{fl:0,cl:Je,sc:"giants",ext:"B",note:"The landing of the first great floor."}),ie("hall1",1,[8.4,20.2,22.2,30.6],6.6,5.9,"l",{fl:10,fb:[[0,.34,7,"#8a3f34"]],cl:je,sc:"king",pic:3,ext:"F",fur:"hall",note:"Apollo and Diana shoot the children of Niobe. Luca Cambiaso painted the story in this house."}),ie("r4",1,[22.8,20.6,28.2,30.6],6.6,4,"c",{fl:1,cl:xt,sc:"winter",ext:"R",fur:"bed"}),ie("r3",1,[22.8,14.2,28.2,20],6.6,4,"c",{fl:1,cl:Ft,sc:"autumn",ext:"R",pic:1}),ie("r2",1,[22.8,7.6,28.2,13.6],6.6,4,"c",{fl:1,cl:He,sc:"sky",ext:"R",fur:"sit",pic:1}),ie("r1",1,[22.8,.9,28.2,7],6.6,4,"c",{fl:1,cl:je,sc:"grotesque",ext:"FR",fur:"desk"}),ie("log",1,[8.4,.9,22.2,4],6.6,4.5,"x",{fl:0,cl:Je,bay:[5,1],loggia:1}),ie("stl2",2,[10.4,31.4,19.2,37],13,3.6,"x",{fl:0,cl:Je,ext:"B",note:"Jupiter throws down the giants. Ottavio Semino painted it on this floor."}),ie("hall2",2,[8.4,20.2,22.2,30.6],13,4.6,"c",{fl:3,fb:[[0,.3,7,"#b4aa98"],[.3,.44,7,"#4a6a68"]],cl:He,sc:"trebizond",pic:1,ext:"F",fur:"hall",note:"The building of the Genoese warehouse at Trebizond, by Luca Cambiaso."})],courts:[{k:0,o:[4,.9,24.8,23.2],v:[7.1,4.6,21.5,19.4],nx:5,nd:5,y:.15,h:5.2,cl:Je,fl:4}],doors:[$(0,14.3,.45,"x",2.1,3.8,1,{main:1}),$(0,14.8,23.55,"x",8,4.5,3),$(0,10.2,32.8,"d",2.1,3.1,1),$(1,10.2,35.6,"d",1.9,2.9,1),$(1,10.2,32.8,"d",1.9,2.9,1),$(2,10.2,35.6,"d",1.9,2.9,1),$(1,14.8,31,"x",1.7,2.9),$(2,14.8,31,"x",1.7,2.9),$(1,22.5,25.6,"d",1.3,2.35),$(1,25.5,20.3,"x",1.3,2.35),$(1,25.5,13.9,"x",1.3,2.35),$(1,25.5,7.3,"x",1.3,2.35),$(1,22.5,2.5,"d",1.3,2.35)],stairs:[si(0,[1.4,31.4,10,37],"R",.15,6.6),si(1,[1.4,31.4,10,37],"R",6.6,13)]},{n:4,up:0,X:30.1,Z:-5.05,W:28,D:21.3,H:16.4,b:1.12,name:"Palazzo Tobia Pallavicino",later:"later Carrega, then Cataldi",text:"Built from 1558 to 1561 by the painter and architect Giovanni Battista Castello, il Bergamasco. Today it is the Chamber of Commerce.",cls:"On the Rolli lists.",plan:"1622",own:1,rooms:[ie("atr",0,[8.1,.9,19.9,8],.15,4.9,"l",{fl:0,cl:He,sc:"leda",sc2:"juno",pale:"#efe6d2",note:"Leda and Juno, in two octagons, as in the vault of Castello."}),ie("mid",0,[12.3,8.6,16,11],.15,4.2,"x",{fl:0,cl:He}),ie("dummy",0,[1.1,8.6,2.9,11],4.7,2.6,"x",{fl:0,cl:He}),ie("sal",0,[8.1,11.6,19.9,20.4],.15,4.7,"l",{fl:3,cl:Ft,sc:"sky",ext:"B",pic:1,fur:"sit"}),ie("gar",0,[7.5,22.2,27,33.4],.12,3.4,"o",{garden:1}),ie("daph",0,[.9,.9,7.5,8],.15,4.4,"l",{fl:1,cl:je,sc:"juno",ext:"F",fur:"table",note:"Rooms with the stories of Ovid: Daphne, Mercury and Argus, Apollo and Coronis."}),ie("log",1,[8.1,.9,19.9,7.2],7.4,4.8,"l",{fl:0,cl:He,sc:"muses",ext:"F",pale:"#efe6d2",fur:"busts",note:"Apollo and the Muses, over the loggia on the street."}),ie("ante",1,[20.5,.9,23.9,7.2],7.4,4,"x",{fl:0,cl:He}),ie("cor",1,[12.3,7.8,16,11],7.4,3.8,"x",{fl:0,cl:He}),ie("hall",1,[7.9,11.6,20.1,20.4],7.4,5.2,"c",{fl:3,cl:je,sc:"banquet",ext:"B",pic:2,fur:"hall"}),ie("w1",1,[.9,11.6,7.3,20.4],7.4,4.4,"c",{fl:5,cl:Ft,sc:"spring",ext:"L",pic:3,fur:"sit"}),ie("gold",1,[1,21.9,6.4,33.4],7.4,4.2,"c",{fl:5,cl:"#e8dfc8",sc:"aeneas",ext:"RB",gold:1,b:6.1,note:"The golden gallery, 1734 to 1744. Lorenzo De Ferrari designed it all: stucco, mirrors and the stories of Aeneas."})],doors:[$(0,14,.45,"x",2.2,4,1,{main:1}),$(0,14.1,8.3,"x",3,3.9,1),$(0,16.35,9.8,"d",2.1,3.4,1),$(0,11.95,9.8,"d",2.1,3.4,1),$(0,14.1,11.3,"x",1.7,3),$(0,14.1,21.3,"x",1.9,3.1,1),$(0,7.8,4.4,"d",1.3,2.6),$(1,24.2,2.3,"d",1.6,2.8),$(1,20.2,2.3,"d",1.8,2.9),$(1,14.1,7.5,"x",1.7,2.9),$(1,14.1,11.3,"x",1.7,2.9),$(1,7.6,16,"d",1.4,2.7),$(1,3.8,21.15,"x",1.4,2.7,0,{b:6.1})],stairs:[{k:0,y0:.15,y1:7.4,r:[16.7,.9,27.1,11],segs:[[16.7,8.6,24.5,11,"+x",.15,4.5],[24.5,8.6,27.1,11,0,4.5,4.5],[24.5,3.7,27.1,8.6,"-d",4.5,7.4],[24.5,.9,27.1,3.7,0,7.4,7.4]]},{k:0,y0:.15,y1:4.7,blind:1,r:[2.9,8.6,11.6,11],segs:[[2.9,8.6,11.6,11,"-x",.15,4.7]]}],wing:[0,21.3,7,34.4,13.6,6]},{n:5,up:1,X:92.6,Z:5.2,W:30,D:52,H:18.6,b:1.55,name:"Palazzo Angelo Giovanni Spinola",later:"",text:"Begun in 1558 for Angelo Giovanni Spinola by Giovanni Ponzello. The whole front was painted with heroes, Caesars and victories. A little of the paint can still be seen.",cls:"On the Rolli lists.",priv:1,own:1,plan:"1818",rooms:[ie("atr",0,[8.9,.9,21.1,12],.15,5,"l",{fl:0,cl:je,sc:"battle",note:"Gherardo Spinola fights the Florentines, by Lazzaro Calvi and his brother."}),ie("pas",0,[13.1,12.6,16.9,17.4],.15,4,"b",{fl:0,cl:je}),ie("por",0,[8.9,18,21.1,23],.15,5,"x",{fl:0,cl:je,bay:[3,1]}),ie("crt",0,[9.2,23.6,21.4,45],.12,18.2,"o",{fl:4,cl:"#d9bd94",facade:1}),ie("nym",0,[9.2,45.6,21.4,50.6],.15,5,"x",{fl:2,cl:Je,bay:[3,1],niche:"B"}),ie("lan",0,[1.6,18,8.3,22],.15,4.8,"x",{fl:0,cl:je,bay:[2,1]}),ie("lan1",1,[1.6,18,8.3,22],7.5,4.2,"x",{fl:0,cl:je,bay:[2,1]}),ie("gal",1,[8.9,18,21.1,23],7.5,4.4,"l",{fl:0,cl:He,sc:"grotesque",ext:"B",fur:"busts",pale:"#efe6d2"}),ie("hall",1,[8.9,.9,21.1,16.9],7.5,7,"c",{fl:3,fb:[[0,.4,7,"#b4aa98"],[.4,.58,7,"#b8863c"],[.58,.66,7,"#7a3a30"]],cl:je,sc:"king",ext:"F",fur:"hall",note:"Alexander the Great meets the queen of the Amazons, by Andrea Semino. The painted columns are ours."}),ie("sof",1,[1,.9,8.2,9],7.5,4.8,"c",{fl:1,cl:xt,sc:"garden",ext:"FL",pic:1,fur:"sit",note:"The room of Sophonisba, by Lazzaro Tavarone. It shows this house and its lost garden."}),ie("lep",1,[21.8,.9,29,9],7.5,4.8,"c",{fl:1,cl:Ft,sc:"battle",ext:"FR",pic:1,fur:"bed"})],doors:[$(0,15,.45,"x",2.3,4.1,1,{main:1}),$(0,15,12.3,"x",2.6,3.7,1),$(0,15,17.7,"x",2.6,3.7,1),$(0,15.1,23.3,"x",11.4,4.7,3),$(0,15.3,45.3,"x",11.4,4.7,3),$(0,8.6,20,"d",2,3.5,1),$(0,6.6,22.3,"x",2.4,3.4,1),$(1,3.15,22.3,"x",2.4,3.2,1),$(1,8.6,20,"d",1.6,2.9),$(1,15,17.45,"x",1.8,3.1),$(1,8.55,5,"d"),$(1,21.45,5,"d")],stairs:[si(0,[1.4,22.6,8.4,35.6],"F",.15,7.5,1)]},{n:6,up:0,X:61.7,Z:-4.8,W:31.2,D:23.4,H:13.9,b:1.75,name:"Palazzo Giovanni Battista Spinola",later:"later Doria",text:"Begun about 1563 by Bernardino Cantone and the Bergamasco. French bombs damaged it in May 1684. It was given a taller front.",cls:"On the Rolli lists.",own:1,priv:1,plan:"1622",rooms:[ie("atr",0,[11.7,.9,19.5,9.4],.15,4.5,"l",{fl:0,cl:Je,sc:"grotesque"}),ie("gar",0,[1.5,24.3,29.7,44],.12,3.4,"o",{garden:2,niche:"B"}),ie("hall",1,[8.5,.9,22.7,9.4],6.9,6.6,"c",{fl:3,fb:[[0,.36,7,"#b4aa98"],[.36,.5,7,"#7a3a30"]],fl0:1,fb0:[[0,.34,4,"#6a6a6c"]],cl:je,sc:"king",ext:"F",pic:2,fur:"hall",note:"Oberto Spinola before the emperor Barbarossa, by Andrea Semino."}),ie("l1",1,[.9,.9,7.8,9.4],6.9,4.3,"c",{fl:1,cl:Ft,sc:"phaethon",ext:"FL",fur:"sit",note:"The fall of Phaethon, by Luca Cambiaso."}),ie("r1",1,[23.4,.9,30.3,9.4],6.9,4.3,"c",{fl:1,cl:xt,sc:"sky",ext:"FR",pic:2,fur:"bed"})],courts:[{k:0,o:[8.9,10,22.3,22.5],v:[11.6,12.7,19.6,19.8],nx:3,nd:3,y:.15,h:5.1,up:6.9,uh:4.4,cl:"#d2b880",fl:9,well:1}],doors:[$(0,15.6,.45,"x",2.2,3.8,1,{main:1}),$(0,15.6,9.7,"x",6.6,4.2,3),$(0,8.55,11.15,"d",1.9,3.1,1),$(1,8.55,21.2,"d",1.9,2.9,1),$(0,15.6,23.4,"x",7.4,4.2,3),$(1,15.6,9.7,"x",1.7,2.9),$(1,8.15,5,"d"),$(1,23.05,5,"d")],stairs:[wn(0,[.9,10,8.2,22.3],"R",.15,6.9,2.3)]},{n:7,up:1,X:117.6,Z:5.05,W:21.5,D:62.5,Dx:34.95,H:19.2,b:1.95,name:"Palazzo Nicolosio Lomellino",later:"later Podest\xE0",text:"Built in the 1560s for Nicolosio Lomellino. Marcello Sparzo covered the front with white stucco: winged figures, garlands and arms on pale blue.",cls:"On the Rolli lists.",plan:"1622",own:1,rooms:[ie("atr",0,[6.3,.9,15.2,7.4],.15,5.1,"oval",{fl:4,cl:as,note:"The oval hall, white stucco on blue, by Marcello Sparzo."}),ie("pas",0,[6.3,8,15.2,15.6],.15,4.2,"x",{fl:4,cl:"#d8d4c8",bay:[3,2]}),ie("por",0,[6.3,16.2,15.2,19.4],.15,4.6,"x",{fl:4,cl:"#d8d4c8",bay:[3,1]}),ie("crt",0,[6.3,20,15.2,27.4],.12,18.8,"o",{fl:4,cl:as,facade:2,e:5.33}),ie("crt",0,[6.3,20,15.2,33.8],.12,18.8,"o",{fl:2,cl:as,facade:2,nym:1,b:5.33,note:"Two tritons hold up scrolls in the grotto at the end. Domenico Parodi made it in the 1700s."}),ie("hall",1,[5.65,.9,15.85,8.1],6.75,5.2,"l",{fl:1,cl:"#dcd2bc",ext:"F",e:5.33,note:"The New World, by Bernardo Strozzi, painted in 1623 to 1625."}),ie("hall",1,[5.65,.9,13.35,8.1],6.75,5.2,"l",{fl:3,cl:"#d8cdb4",ext:"F",b:5.33,note:"The New World, by Bernardo Strozzi."}),ie("str",1,[13.85,.9,15.85,8.1],6.75,3.9,"c",{fl:3,cl:"#d2cabb",ext:"F",b:5.33,own0:1}),ie("l1",1,[.8,.9,5.2,5.5],6.75,4.9,"l",{fl:1,cl:"#d8cfba",ext:"FL",note:"Astrology. Strozzi never finished this vault: the white garland is only drawn."}),ie("cab",1,[.8,5.95,5.2,7.6],6.75,3.4,"b",{fl:1,cl:"#d8cfba"}),ie("r1",1,[16.3,.9,20.7,5.5],6.75,4.9,"l",{fl:1,cl:"#d8cfba",ext:"FR",note:"A woman at the helm of a ship, and tritons with the flag of Genoa, by Bernardo Strozzi."}),ie("r2",1,[16.3,6,20.7,11.2],6.75,4.4,"c",{fl:1,cl:"#d8cfba",ext:"R",own0:1}),ie("ante",1,[6.3,8.7,15.2,15.6],6.75,4.9,"l",{fl:1,cl:"#dcd4c0",note:"Soldiers, in seven half-moons, painted in the 1590s."}),ie("log",1,[6.3,16.2,15.2,19.4],6.75,4.2,"x",{fl:4,cl:as,bay:[3,1],open:1}),ie("ter",1,[15.8,16.2,20.4,34.6],6.75,3,"o",{fl:4,cl:Je,rail:"L"}),ie("upg",1,[1,35.2,20.4,62],6.75,3.4,"o",{garden:3,own0:2,cl:"#8f8a78",note:"The garden on the hill, a storey above the street."})],doors:[$(0,10.75,.45,"x",2.1,3.9,1,{main:1}),$(0,10.75,7.7,"x",2.6,3.6,1),$(0,10.75,15.9,"x",2.6,3.6,1),$(0,10.75,19.7,"x",8.2,4.4,3),$(0,5.95,9.15,"d",1.9,3.1,1),$(1,5.95,18.25,"d",1.8,2.9,1),$(1,10.75,8.4,"x",1.6,2.9),$(1,10.75,15.9,"x",1.8,2.9,1),$(1,15.5,17.8,"d",1.5,2.7),$(1,18.1,34.9,"x",3,2.8,1),$(1,5.42,3.1,"d",1.15,2.45),$(1,3.4,5.72,"x",1.1,2.3),$(1,16.07,3.1,"d",1.15,2.45),$(1,13.6,3.1,"d",1.15,2.45,0,{b:5.33}),$(1,18.5,5.75,"x",1.15,2.4)],stairs:[wn(0,[.9,8,5.6,19.4],"R",.15,6.75,2.3)]},{n:8,up:0,X:96.1,Z:-4.65,W:29.1,D:22.6,H:17,b:2.85,name:"Palazzo Lazzaro and Giacomo Spinola",later:"this half later Saluzzo",text:"Begun in 1583. One front, but two houses, made alike for two cousins of the Spinola family.",cls:"On the Rolli lists.",own:1,priv:1,plan:"1622",rooms:[...Wn.rooms,...br(Wn.rooms,29.1).map(s=>s.id==="hallm"?{...s,fl:12,fb:[[0,.34,5]],note:"Doge Antoniotto Adorno frees Pope Urban VI, besieged at Nocera in 1385. Lazzaro Tavarone painted this story here in 1624."}:{...s,note:s.k?s.note:void 0})],doors:[...Wn.doors,...br(Wn.doors,29.1).map(s=>s.main?{...s,main:2}:s)],stairs:[...Wn.stairs,...br(Wn.stairs,29.1)],second:{n:10,name:"Palazzo Lazzaro and Giacomo Spinola",later:"this half later Cattaneo Adorno",text:"The other half of the same building. The Adorno family came in 1609.",cls:"On the Rolli lists."}},{n:9,up:1,X:193.2,Z:5,W:38.5,D:62,H:20,b:2.1,name:"Palazzo Nicol\xF2 Grimaldi",later:"later Doria Tursi",text:"The largest house in the street. Nicol\xF2 Grimaldi, called the Monarch for his many titles, had it begun in 1565 by Domenico and Giovanni Ponzello. The town hall since the 1800s.",cls:"In 1576 one of only three houses fit for a pope, an emperor or a king.",plan:"1818",own:1,rooms:[ie("atr",0,[11.85,.9,26.75,20.7],.15,7.6,"l",{fl:0,cl:He,rise:1.6}),ie("ante",1,[11.5,16.7,27.1,20.7],9.2,4.6,"x",{fl:0,cl:He,bay:[4,1],ext:"B"}),ie("hall",1,[11.5,.9,27.1,16.1],9.2,7,"c",{fl:3,cl:He,ext:"F"}),ie("pag",1,[1,.9,10.8,9],9.2,4.8,"c",{fl:5,cl:He,ext:"FL"}),ie("r1",1,[27.8,.9,37.5,9],9.2,4.8,"c",{fl:3,cl:xt,ext:"FR"})],courts:[{k:0,o:[8.1,21.3,30.5,51.5],v:[12.8,25.5,25.8,47.5],nx:3,nd:5,y:2.7,h:5.7,up:9.2,uh:5,cl:"#d98f6a",fl:4}],doors:[$(0,19.3,.45,"x",2.6,4.9,1,{main:1}),$(0,19.3,21,"x",3.9,4.35,1,{y:2.7}),$(0,14.33,21,"x",3.9,4.35,1,{y:2.7,see:1}),$(0,24.27,21,"x",3.9,4.35,1,{y:2.7,see:1}),$(0,19.3,51.8,"x",4.6,4.7,1),$(1,9.15,51.8,"x",2.2,3.3,1),$(1,29.45,51.8,"x",2.2,3.3,1),$(1,19.3,21,"x",1.8,3.2),$(1,19.3,16.4,"x",1.8,3.2),$(1,11.15,5,"d",1.5,2.45),$(1,27.45,5,"d",1.5,2.45)],stairs:[{k:0,y0:.15,y1:2.7,inroom:"atr",r:[16.8,12.1,21.8,20.7],flat:1,segs:[[16.8,12.1,21.8,20.7,"+d",.15,2.7]]},{k:0,y0:2.7,y1:9.2,r:[7.9,52.1,30.7,59.7],niche:1,segs:[[16.9,52.1,21.7,56.9,"+d",2.7,5.6],[16.9,56.9,21.7,59.7,0,5.6,5.6],[10.4,56.9,16.9,59.7,"-x",5.6,9.2],[7.9,56.9,10.4,59.7,0,9.2,9.2],[7.9,52.1,10.4,56.9,0,9.2,9.2],[21.7,56.9,28.2,59.7,"+x",5.6,9.2],[28.2,56.9,30.7,59.7,0,9.2,9.2],[28.2,52.1,30.7,56.9,0,9.2,9.2]]}]},{n:11,up:1,X:254.7,Z:5.15,W:26.3,D:40.5,H:21.4,b:-9,fb:5.5,name:"Palazzo Luca Grimaldi",later:"the White Palace, Palazzo Bianco",text:"Older than the street: Luca Grimaldi built here between 1530 and 1540, with the entrance on another side. In 1711 Maria Durazzo Brignole Sale had it remade, with a door on the street. The Duchess of Galliera left it to the city.",cls:"On the Rolli lists.",plan:"1818",open:6.25,own:1,rooms:[ie("atr",0,[9,.9,17.6,15.2],.15,6.6,"l",{fl:0,cl:He,rise:1.5}),ie("hall",1,[7.6,.9,18.8,15.2],9,5.6,"c",{fl:5,cl:He,sc:"sky",ext:"F",pic:3,fur:"hall",note:"The subjects hang here. The paint is ours."}),ie("l1",1,[.9,.9,7,15.2],9,4.8,"c",{fl:5,cl:Ft,ext:"FL",pic:3}),ie("r1",1,[19.4,.9,25.4,15.2],9,4.8,"c",{fl:5,cl:xt,ext:"FR",pic:3,fur:"bench"})],courts:[{k:0,o:[6.2,15.8,20.4,39.6],v:[8.9,21.4,17.7,34],nx:3,nd:4,y:2.6,h:5.5,up:9,uh:4.6,cl:He,fl:0}],doors:[$(0,13.3,.45,"x",2.5,4.6,1,{main:1}),$(0,13.3,15.5,"x",2.7,4.2,1,{y:2.6}),$(0,5.9,17.1,"d",1.9,3.1,1),$(1,5.9,28.9,"d",1.9,3,1),$(1,13.3,15.5,"x",1.7,3),$(1,7.3,8,"d"),$(1,19.1,8,"d")],stairs:[{k:0,y0:.15,y1:2.6,inroom:"atr",r:[11.9,9.6,14.7,15.2],flat:1,segs:[[11.9,9.6,14.7,15.2,"+d",.15,2.6]]},wn(0,[.9,16,5.6,30],"R",2.6,9,2.2)]},{n:12,up:0,X:131.1,Z:-4.75,W:22.3,D:16.9,H:16.8,b:2.05,wing:[14.6,16.9,22.3,33],name:"Palazzo Baldassarre Lomellini",later:"later Serra, then Campanella",text:"Begun in 1562 by Giovanni Ponzello. In the 1770s Charles de Wailly and Emanuele Andrea Tagliafichi made the oval hall and the Hall of the Sun. Bombs burned the Hall of the Sun in 1942.",cls:"On the Rolli lists.",own:1,priv:1,plan:"1622 and 1818",rooms:[ie("atr",0,[7.2,.9,15.1,11.2],.15,4.7,"l",{fl:0,cl:Je,sc:"trophy",oval:6.3}),ie("lob",0,[15.8,.9,21.4,2.8],.15,4,"b",{fl:0,cl:Je}),ie("bac",0,[.9,11.8,14,16],.15,4.5,"x",{fl:0,cl:Je,bay:[3,1]}),ie("gar",0,[1,17.8,13.8,31],.12,3.4,"o",{garden:1}),ie("lob1",1,[16.1,.9,21.4,2.8],7.2,3.6,"b",{fl:0,cl:Je,ext:"F"}),ie("hall",1,[6.6,.9,15.7,11.2],7.2,9.1,"c",{fl:12,fb:[[0,.42,5]],fl0:1,fu:6.3,fb0:[[0,.34,4,"#6a6a6c"]],hi:[12.4,13.75],cl:je,sc:"aeneas",ext:"F",sun:[6.3,7.58],pic:2,fur:"hall",note:"Before 1773 the stories of Aeneas. Then the Hall of the Sun, all mirrors and gold, until the bombs of 1942."}),ie("l1",1,[.9,.9,6,11.2],7.2,4.4,"c",{fl:1,cl:xt,sc:"sabines",ext:"FL",fur:"sit",pic:1})],doors:[$(0,11.15,.45,"x",2.1,3.8,1,{main:1}),$(0,15.45,1.95,"d",1.5,3),$(0,17.2,3.1,"x",2.2,3.1,1),$(1,20,3.1,"x",2.2,2.9,1),$(1,15.9,1.95,"d",1.3,2.7),$(0,11.15,11.5,"x",2,3.3,1),$(0,7.4,16.9,"x",8.4,4,3),$(1,6.3,10.15,"d",1.3,2.7)],stairs:[si(0,[15.8,3.4,21.4,15.4],"F",.15,7.2)]},{n:14,up:0,X:156.3,Z:-4.6,W:36.9,D:31,H:12.4,b:5.35,name:"Palazzo delle Torrette",later:"numbers 14 and 16",text:"Not one of the Rolli palaces. Giacomo Viano built it from 1716 for the Doria family, to give their great palace opposite a fine front to look at.",cls:"",priv:1,plan:"",plate:14,rooms:[ie("pas",0,[15,.9,21.9,8],.15,4.4,"l",{fl:4,cl:"#e2d2a0"}),ie("crt",0,[10.4,8.6,26.5,20],.12,12,"o",{fl:4,cl:"#e2c88a",facade:1})],doors:[$(0,18.45,.45,"x",3.4,4.6,1,{main:1}),$(0,18.45,8.3,"x",3.4,4.2,1)],stairs:[]},{n:18,up:0,X:194.8,Z:-4.5,W:26.2,D:33,H:23.2,b:4.1,name:"Palazzo Rodolfo and Francesco Brignole Sale",later:"the Red Palace, Palazzo Rosso",text:"The last great house of the street, built from 1671 to 1677 by Pietro Antonio Corradi for two brothers, with a noble floor for each. Maria Brignole Sale gave it to the city in 1874.",cls:"Too young for the Rolli lists.",plan:"1818",own:1,rooms:[ie("atr",0,[8.6,.9,17.7,13],.15,5,"x",{fl:0,cl:He,bay:[3,4]}),ie("hall1",1,[7.4,.9,18.8,13],7.6,5.2,"c",{fl:3,cl:He,sc:"sky",ext:"F",pic:3,fur:"hall"}),ie("a1",1,[.9,.9,6.8,7],7.6,4.6,"c",{fl:5,cl:xt,ext:"FL",pic:3,sc:"grotesque"}),ie("b1",1,[.9,7.6,6.8,13.2],7.6,4.6,"c",{fl:5,cl:je,ext:"L",pic:3}),ie("c1",1,[.9,13.8,4.7,21],7.6,4.6,"c",{fl:5,cl:Ft,ext:"L",pic:3}),ie("d1",1,[.9,21.6,4.7,29.4],7.6,4.6,"c",{fl:5,cl:ca,ext:"L",pic:3}),ie("e1",1,[19.4,.9,25.3,7],7.6,4.6,"c",{fl:5,cl:xt,ext:"FR",pic:3,fur:"sit"}),ie("f1",1,[19.4,7.6,25.3,13.4],7.6,4.6,"c",{fl:5,cl:Ft,ext:"R",pic:3}),ie("hall2",2,[7.4,.9,18.8,13],15.2,4.9,"c",{fl:0,cl:je,sc:"phaethon",ext:"F",pic:3,fur:"hall",note:"The fall of Phaethon, by Gregorio De Ferrari. It was lost in the war."}),ie("a2",2,[.9,.9,6.8,7],15.2,4.4,"c",{fl:3,cl:xt,sc:"spring",ext:"FL",gild:1,note:"Spring, by Gregorio De Ferrari."}),ie("b2",2,[.9,7.6,6.8,13.2],15.2,4.4,"c",{fl:3,cl:je,sc:"summer",ext:"L",gild:1,note:"Summer, by Gregorio De Ferrari."}),ie("c2",2,[.9,13.8,4.7,21],15.2,4.4,"c",{fl:3,cl:Ft,sc:"autumn",ext:"L",gild:1,note:"Autumn, by Domenico Piola."}),ie("d2",2,[.9,21.6,4.7,29.4],15.2,4.4,"c",{fl:3,cl:ca,sc:"winter",ext:"L",gild:1,note:"Winter, by Domenico Piola."}),ie("e2",2,[19.4,.9,25.3,7],15.2,4.4,"c",{fl:5,cl:He,sc:"ruins",ext:"FR",persp:"B",pers:"ruins",note:"Painted ruins with Diana and Endymion, by Paolo Gerolamo Piola."}),ie("f2",2,[19.4,7.6,25.3,13.4],15.2,4.4,"c",{fl:5,cl:xt,sc:"muses",ext:"R",pic:1,fur:"bed",note:"The liberal arts, by Giovanni Andrea Carlone."})],courts:[{k:0,o:[5.4,13.6,20.8,30],v:[8.6,17.2,17.7,26.2],nx:3,nd:3,y:.15,h:5.9,up:7.6,uh:5,up2:15.2,uh2:4.6,cl:"#c8573c",fl:4}],doors:[$(0,13.15,.45,"x",2.4,4.4,1,{main:1}),$(0,13.15,13.3,"x",8.6,4.9,3),$(0,21.1,15.1,"d",1.9,3.2,1),$(1,21.1,28.3,"d",1.9,3,1),$(1,21.1,15.1,"d",1.9,3,1),$(2,21.1,28.3,"d",1.9,3,1),...[1,2].flatMap(s=>[$(s,13.15,13.3,"x",1.7,2.9),$(s,7.1,4,"d"),$(s,3.8,7.3,"x"),$(s,2.8,13.5,"x"),$(s,2.8,21.3,"x"),$(s,5.05,25.6,"d",1.3),$(s,19.1,4,"d"),$(s,22.4,7.3,"x")])],stairs:[wn(0,[21.4,14,25.3,29.4],"L",.15,7.6,2.2),wn(1,[21.4,14,25.3,29.4],"L",7.6,15.2,2.2)]}];for(let s of Ye)if([1,2,3,5,6,8,12].includes(s.n)){for(let e of s.doors)if(e.k>0&&e.w<2&&e.h<3.05&&e.h>2.2){let t=e.a==="x",n=s.rooms.filter(i=>i.k===e.k&&"cl".includes(i.v)&&(t?e.x>i.r[0]&&e.x<i.r[2]&&Math.min(Math.abs(e.d-i.r[1]),Math.abs(e.d-i.r[3]))<1:e.d>i.r[1]&&e.d<i.r[3]&&Math.min(Math.abs(e.x-i.r[0]),Math.abs(e.x-i.r[2]))<1));n.length&&(e.h=Math.max(2.2,Math.min(e.h,Math.min(...n.map(i=>i.h))*.64-.4)))}}var Ut=(s,e,t)=>s.up?[s.X-e,s.Z+t]:[s.X+e,s.Z-t];var ua=s=>{let e=s.fb??s.b,t=[e+.03,e+s.H/20+.05];return{rope:t,mast:[t[0]-.13,t[1]+.13]}},fa=.5,da=s=>{let e=s.up?s.X-s.W:s.X,t=s.doors.filter(i=>i.main).map(i=>Ut(s,i.x,0)[0]),n=i=>{let r=e+s.W*i;return r-1.9<e+.5?-9:Math.min(...t.map(o=>Math.min(Math.abs(r-1.9-o),Math.abs(r+.2-o)+.6)),9)};return e+s.W*[.78,.72,.84,.66,.9,.94,.58,.5,.42,.35,.28].reduce((i,r)=>n(i)>=2.3||n(i)>=n(r)?i:r)},Mp=Ye.flatMap(s=>s.doors.filter(e=>e.main).map(e=>{let t=e.main===2?{...s,...s.second}:s,[n,i]=Ut(s,e.x,-1.5);return{p:s,n:t.n,x:n,z:i,b:s.up?90:-90,w:e.w,h:e.h,dx:e.x,q:t,open:s.open??s.b+.8}}));var oe=F.stone,Pe=F.plaster,Se="#ddd6c8",Xn="#4e5458",an="#40543f",os="#8b8f8c";function on(s,e=1){let t=ra(s),n=sa(s,[]),i=(A,u,a,l,c,g,_,y=oe,T)=>s.box([A,u,a],[l,c,g],_,y,T),r=(A,u,a,l,c,g,_=[],y=.5,T=Pe,p=0,E=[.8,.55],C=1)=>{let P=_.filter(N=>N[2]>A&&N[0]<u&&N[3]>a&&N[1]<l),v=(N,k,z)=>Math.min(z,Math.max(k,N)),D=[...new Set([A,u,...P.flatMap(N=>[v(N[0],A,u),v(N[2],A,u)])])].sort((N,k)=>N-k),U=[...new Set([a,l,a+.5,l-.6,...P.flatMap(N=>[v(N[1],a,l),v(N[3],a,l)])])].filter(N=>N>=a&&N<=l).sort((N,k)=>N-k),B=N=>N<=a+.01?E[0]:N>=l-.01?E[1]:1;for(let N=0;N<D.length-1;N++)for(let k=0;k<U.length-1;k++){let z=D[N],V=D[N+1],H=U[k],K=U[k+1];if(V-z<.002||K-H<.002)continue;let j=(z+V)/2,O=(H+K)/2;P.some(q=>j>q[0]&&j<q[2]&&O>q[1]&&O<q[3])||s.quad([[z,H,c],[V,H,c],[V,K,c],[z,K,c]],[0,0,C],g,T,[B(H),B(H),B(K),B(K)],y,p)}},o=(A,u,a,l,c,g,_,{w:y=1.05,h:T=.46,out:p=.07,style:E="flat"}={})=>{let C=Math.max(1,Math.round((l-a)/T)),P=(l-a)/C;for(let v=0;v<C;v++){let D=a+v*P,U=D+P,B=[[A,u]];for(let N of _)N[3]>D+.04&&N[1]<U-.04&&(B=B.flatMap(([k,z])=>N[2]<=k||N[0]>=z?[[k,z]]:[[k,N[0]],[N[2],z]].filter(V=>V[1]-V[0]>.1)));for(let[N,k]of B){let z=Math.max(1,Math.round((k-N)/y)),V=(k-N)/z,H=v%2&&z>1?V/2:0;for(let K=0;K<z+(H?1:0);K++){let j=Math.max(N,N+K*V-H)+.012,O=Math.min(k,N+(K+1)*V-H)-.012;if(O-j<.06)continue;let q=D+.012,Q=U-.012,W=G(j,D,c),X=c+p;if(E==="diamond"&&O-j>.25){let te=(j+O)/2,ee=(q+Q)/2,re=c+p*(1.15+.85*W),le=[[[j,q,c],[O,q,c],[te,ee,re],[te,ee,re],[0,-.55,.8]],[[O,q,c],[O,Q,c],[te,ee,re],[te,ee,re],[.5,0,.85]],[[O,Q,c],[j,Q,c],[te,ee,re],[te,ee,re],[0,.55,.8]],[[j,Q,c],[j,q,c],[te,ee,re],[te,ee,re],[-.5,0,.85]]];for(let ve of le)s.quad(ve.slice(0,4),ve[4],g,oe,[.7,.7,1,1],W)}else s.quad([[j+.03,q+.03,X],[O-.03,q+.03,X],[O-.03,Q-.03,X],[j+.03,Q-.03,X]],[0,0,1],g,oe,[1,1,1,1],W),s.quad([[j,q,c],[O,q,c],[O-.03,q+.03,X],[j+.03,q+.03,X]],[0,-.8,.6],g,oe,[.5,.5,.9,.9],W),s.quad([[j+.03,Q-.03,X],[O-.03,Q-.03,X],[O,Q,c],[j,Q,c]],[0,.8,.6],g,oe,[1,1,.6,.6],W),s.quad([[j,q,c],[j+.03,q+.03,X],[j+.03,Q-.03,X],[j,Q,c]],[-.8,0,.6],g,oe,[.5,.9,.9,.5],W),s.quad([[O-.03,q+.03,X],[O,q,c],[O,Q,c],[O-.03,Q-.03,X]],[.8,0,.6],g,oe,[.9,.5,.5,.9],W)}}}},f=(A,u,a,l,c,g,_={})=>{let y=a;for(let[T,p]of c)i((A+u)/2,y+T/2,l+p/2,u-A+(_.turn??1)*p*2,T,p,g,oe,{ao:[1,.55],skip:"-z",seed:_.seed??.4,aux:_.aux??0}),y+=T;return y},m=(A,u,a,l,c,g=oe,_=1,y=8,T=0)=>{let p=[];for(let E=0;E<=5;E++){let C=Math.PI*E/5;p.push([-Math.cos(C)*l*_,Math.max(.002,Math.sin(C)*l)])}t.turn(A,u,a,p,c,g,y)},h=(A,u,a,l,c,g,{h:_=u*.19,out:y=.24,br:T=0,t:p=.09}={})=>{f(A-u/2,A+u/2,a,l,[[.07,y*.5],[.06,y]],g),a+=.13;let E=c==="seg"||c==="arch",C=E?10:2,P=v=>{let D=v/C*2-1;return[A+D*u/2,a+(E?(1-D*D)*_*1.02:(1-Math.abs(D))*_)]};for(let v=0;v<C;v++){let D=P(v),U=P(v+1),B=(v+.5)/C*2-1;if(T&&Math.abs(B)<(E?.3:0))continue;s.quad([[D[0],a,l+.03],[U[0],a,l+.03],[U[0],U[1],l+.03],[D[0],D[1],l+.03]],[0,0,1],g,oe,[.6,.6,.45,.45],.3);let N=Math.hypot(U[0]-D[0],U[1]-D[1]),k=[(D[0]+U[0])/2,(D[1]+U[1])/2];for(let[z,V]of[[0,y],[1,y*1.18]])i(k[0],k[1]+p*(.5+z*.8),l+V/2,N*(T&&!E?.72:1)+.03,p*.8,V,g,oe,{rot:[0,0,Math.atan2(U[1]-D[1],U[0]-D[0])],ao:[1,.6],skip:"-z"})}},x=(A,u,a,l,c,g,_)=>{i(A,u-l*.28,a+g*.36,c,l*.5,g*.72,_,oe,{ao:[1,.5]}),i(A,u-l*.72,a+g*.2,c*.8,l*.42,g*.4,_,oe,{ao:[.8,.5]}),s.rod([A-c/2-.01,u-l*.16,a+g*.72],[A+c/2+.01,u-l*.16,a+g*.72],l*.15,_,oe,8)},S=(A,u,a,l,c,g,_="ion",{out:y=.13,fl:T=0,cap:p=g,aux:E=0}={})=>{let C=a-u,P=c*.62,v=c*.42;i(A,u+v/2,l+y*.68,c*1.28,v,y*1.36,g,oe,{ao:[1,.6],skip:"-z",aux:E}),i(A,u+v+.03,l+y*.6,c*1.12,.06,y*1.2,g,oe,{skip:"-z",aux:E});let D=u+v+.06,U=a-P;if(_==="band"){let B=Math.max(3,Math.round((U-D)/.55));for(let N=0;N<B;N++)i(A,D+(N+.5)*(U-D)/B,l+y*(N%2?.5:.72),c*(N%2?1:1.18),(U-D)/B-.02,y*(N%2?1:1.44),g,oe,{skip:"-z",seed:G(A,N),aux:E})}else if(i(A,(D+U)/2,l+y/2,c,U-D,y,g,oe,{skip:"-z",seed:G(A,u),aux:E}),T)for(let B=0;B<T;B++)i(A+(B-(T-1)/2)*c*.86/T,(D+U)/2,l+y+.012,c*.42/T,U-D-.2,.03,g,oe,{skip:"-z-y+y",seed:.7,aux:E});if(i(A,U+.03,l+y*.62,c*1.1,.05,y*1.24,p,oe,{skip:"-z",aux:E}),_==="ion"){i(A,U+P*.42,l+y*.6,c*1.02,P*.5,y*1.2,p,oe,{skip:"-z",aux:E});for(let B of[-1,1])s.rod([A+B*c*.52,U+P*.42,l],[A+B*c*.52,U+P*.42,l+y*1.55],P*.3,p,oe,9)}else if(_==="cor")for(let B=0;B<2;B++)for(let N=-1;N<=1;N++)i(A+N*c*.36,U+P*(.28+B*.34),l+y*(1.05+B*.2),c*.3,P*.36,.07,p,oe,{rot:[.35,0,0],aux:E});else i(A,U+P*.45,l+y*.62,c*1.16,P*.28,y*1.3,p,oe,{skip:"-z",aux:E});i(A,a-P*.12,l+y*.72,c*1.34,P*.24,y*1.5,p,oe,{skip:"-z",ao:[1,.6],aux:E})},R=ia(s,e),{mask:I,shield:L,statue:w,garland:M,bust:d}=R;return{A:t,K:n,B:i,wall:r,blocks:o,mould:f,ball:m,gable:h,scroll:x,pilaster:S,mask:I,shield:L,statue:w,garland:M,bust:d,grille:([A,u,a,l],c,g=.16)=>{let _=Math.round((a-A)/.15);for(let y=1;y<_;y++){let T=A+(a-A)*y/_;s.rod([T,u,c],[T,u+.15,c+g],.012,"#26231f",F.metal,4),s.rod([T,u+.15,c+g],[T,l,c+g*.5],.012,"#26231f",F.metal,4)}for(let y=u+.45;y<l;y+=.5)i((A+a)/2,y,c+g*.8,a-A,.035,.03,"#26231f",F.metal)},carve:R}}var pa={1:{n:7,base:[6.7,"flat","#aaa598","#8b877d"],wall:"#cfc9bb",tr:Se,fl:[{y:1.75,w:1.15,h:1.9,ped:"seg",gr:1,br:1},{y:4.9,w:1,h:.9,k:"m"},{y:8,w:1.3,h:2.7,ped:"tri",bal:1},{y:12.3,w:1.1,h:1,k:"m"}],ord:[7.2,14.7,.62,"dor"],key:6.72,door:{t:"col",ped:"arch",br:1},par:.9,mo:1,sh:an},2:{n:5,xs:[2.7,8.1,11.8,15.5,20.9],wall:"#c99d4c",tr:"#cfc4ab",soc:1.1,fl:[{y:1.9,w:1.15,h:1.9,ped:"flat",gr:1},{y:5,w:1,h:.85,k:"m"},{y:7.7,w:1.3,h:2.7,ped:"flat"},{y:12.2,w:1.1,h:1.3,k:"m"}],edge:"heroes",bands:[6.6],door:{t:"arch",stat:1},par:.8,up:{b:6.3,h:4.6,glass:1},sh:an},3:{n:7,xs:[2.1,5.7,10.5,14.55,18.6,23.4,27],base:[6.1,"diamond","#8f8676","#7c7466"],wall:"#d2a95a",tr:"#cfc7b4",fl:[{y:1.5,w:1.15,h:2.2,ped:"flat",gr:1},{y:7.5,w:1.25,h:2.5,ped:"tri",only:[0,6]}],logg:1,bands:[6.1,11.95],door:{t:"tel",ped:"tri"},par:0,sh:an},4:{n:7,base:[6.7,"flat","#a88a78","#94796a"],wall:"#b8a08e",tr:Se,fl:[{y:1.7,w:1.15,h:2,ped:"seg",gr:1,br:1},{y:4.95,w:1,h:.85,k:"m"},{y:8,w:1.3,h:2.6,ped:"alt"},{y:12,w:1.1,h:.9,k:"m"},{y:14.7,w:.9,h:.55,k:"f"}],ord:[7.3,14.1,.72,"ion",5],bands:[6.75],balc:[7.35,2,6],door:{t:"col",ped:"tri",arms:1},par:.9,up:{b:5.75,h:4.9,win:1},mo:1,sh:os},5:{n:7,wall:"#cdb791",tr:"#b9ad95",soc:1.2,fl:[{y:1.9,w:1.2,h:2,gr:1,ped:"flat"},{y:5.1,w:1.05,h:.9,k:"m"},{y:8.3,w:1.4,h:2.8,ped:"flat"},{y:13.2,w:1.2,h:1.6,ped:"none"}],mural:[[1.2,6.5],[7.2,12.1],[12.5,16.8]],bands:[6.7,12.2],door:{t:"col",ped:"flat"},par:0,sh:an,mo:1},6:{n:5,wall:"#cdb070",tr:Se,soc:1,fl:[{y:1.9,w:1.25,h:1.9,ped:"flat",gr:1},{y:4.7,w:1,h:.85,k:"m"},{y:7.6,w:1.4,h:2.7,ped:"flat"}],bands:[6.2],door:{t:"col",ped:"tri"},par:0,up:{b:5.15,h:6.4,win:2,pil:1},sh:an},7:{n:5,wall:"#98a9b2",tr:"#e6e0d2",soc:1.1,stucco:1,fl:[{y:1.9,w:1.25,h:1.9,ped:"none",gr:1},{y:4.9,w:1.1,h:.9,k:"m"},{y:7.7,w:1.4,h:2.9,ped:"seg"},{y:13,w:1.25,h:1.9,ped:"none"}],bands:[6.4,12.2],door:{t:"lom"},par:0,mo:1,sh:os},8:{n:8,wall:"#a8a69d",tr:"#cac5b6",soc:1,rb:1,fl:[{y:1.8,w:1.2,h:1.9,ped:"flat",gr:1},{y:4.7,w:1.05,h:.9,k:"m"},{y:7.6,w:1.35,h:2.7,ped:"alt"},{y:11.9,w:1.1,h:1,k:"m"},{y:14.4,w:1,h:.9,k:"f"}],ord:[7.1,13.5,.6,"dor",4,"ends"],mural:[[7.2,11.4]],mg:1,bands:[6.5,13.6],door:{t:"rust",ped:"tri"},par:0,mo:1,sh:an},9:{n:11,xs:[2.3,5.7,9.1,12.5,15.9,19.3,22.7,26.1,29.5,32.9,36.3],wall:"#b9a090",tr:Se,soc:1.4,panel:1,rb2:1,fl:[{y:2.6,w:1.45,h:2.9,ped:"flat",mask:1,gr:1},{y:6.5,w:1.2,h:1,k:"m"},{y:10.6,w:1.5,h:3.1,ped:"alt"},{y:15.3,w:1.2,h:1,k:"m",mask:1}],low:[1.5,8.5,.95,"band"],ord:[10,17.2,.95,"ion",5],pc:"#c99e8c",bands:[8.5],balz:9,door:{t:"col",ped:"arch",br:1,arms:1,stat:2},par:1,mo:2},11:{n:7,wall:"#dcb27a",tr:"#e6d6bc",soc:1.2,fl:[{y:2.3,w:1.4,h:2.6,ped:"flat",gr:1},{y:6.2,w:1.2,h:1.1,k:"m",rail:1},{y:9.9,w:1.5,h:3.1,ped:"seg"},{y:15.2,w:1.3,h:1.7,ped:"none"},{y:18.6,w:1.1,h:.9,k:"m"}],low:[1.2,8.2,.8,"band"],ord:[9,18,.8,"cor"],pc:"#e0c0a4",bands:[8.3,18.1],balc:[9.05,2,4],door:{t:"col",ped:"seg",shell:1},par:.9,mo:1,sh:an},12:{n:5,xs:[2.6,7.4,11.15,14.9,19.7],wall:"#b5a892",tr:"#d6cdb9",base:[4.4,"flat","#9c9282","#857c6e"],stucco:2,fl:[{y:1.7,w:1.2,h:1.9,gr:1,ped:"none"},{y:4.9,w:1,h:.8,k:"m"},{y:8,w:1.35,h:2.7,ped:"alt"},{y:12.4,w:1.1,h:1.6,ped:"none"}],bands:[6.6,11.9],balc:[7.1,0,4,1],door:{t:"arch",ped:"arch",br:1,lie:1},par:0,alt:1,mo:1,sh:os},14:{n:11,wall:"#e3cb84",tr:"#d8945a",soc:1,fl:[{y:1.3,w:1.3,h:2.2,ped:"none",gr:1},{y:5.9,w:1.25,h:2.4,ped:"flat",rail:2},{y:9.7,w:1.1,h:1,k:"m"}],bands:[5],door:{t:"arch"},par:.9,sh:os},18:{n:7,wall:"#a3503c",tr:"#e2d3b6",soc:1.3,rb3:1,fl:[{y:2,w:1.4,h:2.5,ped:"flat",lion:1,gr:1},{y:5.5,w:1.1,h:.9,k:"m"},{y:8.3,w:1.45,h:3,ped:"alt"},{y:12.3,w:1.1,h:.9,k:"m"},{y:15.8,w:1.4,h:2.7,ped:"seg"},{y:19.6,w:1.1,h:1,k:"m"}],ord:[7.6,21.2,.8,"cor"],low:[1.3,6.9,.8,"dor"],pc:"#dcc7a2",bands:[7,14.5],balc:[7.65,2,4],bal2:[15.2,2,4],door:{t:"col",ped:"arch",br:1,lions:1},par:0,mo:2,sh:an}},yr=pa;function ma(s,e){let t=on(s),{A:n,K:i,B:r}=t;for(let M of Ye){let d=pa[M.n],{W:b,D:A,H:u}=M;s.at(M.X,0,M.Z,M.up?2:0,()=>o(M,d,b,A,u))}function o(M,d,b,A,u){A=M.Dx??A;let a=M.fb??M.b,l=(O=a,q=99,Q=null)=>s.when(O,q,9,Q),c=a+u/30+.06,g=M.n*.061,_=d.xs??Array.from({length:d.n},(O,q)=>b*(q+.5)/d.n),y=M.doors.filter(O=>O.main),T=b/d.n,p=[],E=[];l();let C=d.tr,P=d.pc??C;for(let O of y){let q=[O.x-O.w/2,0,O.x+O.w/2,O.h];E.push(q),p.push(()=>x(M,d,O,q))}d.fl.forEach((O,q)=>_.forEach((Q,W)=>{if(O.only&&!O.only.includes(W)||y.some(te=>Math.abs(Q-te.x)<te.w/2+(O.y<5.3?1.15:0)&&O.y<te.h+(O.y<5.3?2.2:.5)))return;let X=[Q-O.w/2,O.y,Q+O.w/2,O.y+O.h];E.push(X),p.push(()=>h(M,d,O,X,W,q))})),d.logg&&(E.push([8.3,6.7,20.8,11.9]),p.push(()=>{for(let X=0;X<5;X++){let te=8.3+2.5*(X+.5),ee=2.5/2-.17;n.fill(te-ee,te+ee,9.9,ee,11.9,0,.5,d.wall,Pe,{n:12,seed:g,back:1,under:C}),n.ring(te,ee,9.9,ee,.2,0,[C],11,{key:1})}for(let X=0;X<=5;X++){let te=8.3+2.5*X;r(te,11.15,-.25,.34,1.5,.5,d.wall,Pe,{seed:g}),X&&X<5?(n.column(te,7.6,-.25,2.35,.15,Se,10),r(te,7.15,-.25,.46,.9,.46,Se),r(te,9.92,-.25,.42,.12,.5,Se)):r(te,8.8,-.25,.34,4.2,.5,d.wall,Pe,{seed:g})}for(let X=0;X<5;X++)n.rail(8.3+2.5*X+.23,8.3+2.5*(X+1)-.23,6.7,-.2,.9,Se,{post:9});for(let X=1;X<5;X++)t.ball(8.3+2.5*X,7.72,.02,0,Se);r((8.3+20.8)/2,6.68,-.25,20.8-8.3,.08,.5,Se)}));let v=E.filter(O=>O[3]-O[1]>0);t.wall(0,b,0,M.n===3?12.3:u,0,d.wall,v,g,Pe,d.stucco===1?1:0),d.base&&t.wall(0,b,0,d.base[0],.014,d.base[3],v,g,oe,0),M.n===3&&I(b,u,d,g,C);let D=O=>[O.x-O.w/2-.62,0,O.x+O.w/2+.62,O.h+.3],U=E.map(O=>[O[0]-.24,O[1]-.16,O[2]+.24,O[3]+.24]),B=y.map(D);if(d.base){let[O,q,Q,W]=d.base;t.blocks(0,b,1.15,O,0,Q,[...U,...B],{style:q,w:q==="diamond"?.62:1.1,h:q==="diamond"?.44:.47,out:.06}),t.blocks(0,b,0,1.1,0,W,[...B,...U],{w:1.5,h:.55,out:.13})}else{let O=d.soc??1;t.blocks(0,b,0,O,0,"#8a867c",[...B],{w:1.7,h:O/2,out:.09});for(let[q,Q]of f(0,b,B))t.mould(q,Q,O,0,[[.07,.12]],"#9a958a",{turn:0})}if(d.rb||d.rb2||d.rb3){let O=d.rb3?.5:.7;for(let q of[O,b-O])t.blocks(q-O,q+O,1.1,d.bands[0]-.1,0,d.rb3?P:d.rb2?d.pc:"#b5b1a6",[...U],{w:1.4,h:.5,out:.1})}if(d.panel){for(let O=0;O<_.length-1;O++);t.blocks(0,b,1.45,8.3,0,"#9da0a0",[...U,...B],{w:1.5,h:.62,out:.05})}let N=[..._.slice(0,-1).map((O,q)=>(O+_[q+1])/2)],k=[d.ord?.[2]*.75||.5,b-(d.ord?.[2]*.75||.5)],z=(O,q)=>{let[Q,W,X,te,ee,re]=O;for(let le of re==="ends"?[...k,b/2]:[k[0],...N,k[1]])y.some(ve=>Math.abs(le-ve.x)<ve.w/2+.75&&Q<ve.h)||t.pilaster(le,Q,W,0,X,P,te,{fl:ee??0,out:.14,cap:C})};d.ord&&z(d.ord),d.low&&z(d.low);for(let O of d.bands??[])t.mould(0,b,O,0,[[.1,.07],[.22,.05],[.08,.16]],C,{turn:0});if(d.key){for(let O=.25;O<b-.3;O+=.5)for(let[q,Q,W,X]of[[0,.16,.4,.05],[-.17,0,.05,.34],[.02,-.13,.34,.05],[.17,-.03,.05,.2],[.05,.05,.2,.05]])r(O+q,d.key+.26+Q,.05,W,X,.05,"#d8d2c4",oe,{skip:"-z"});t.mould(0,b,d.key+.5,0,[[.08,.14]],C,{turn:0})}if(d.balz){let O=y[0];for(let[q,Q]of f(0,b,[[19.3-2.4,0,19.3+2.4,0]]))n.rail(q+.05,Q-.05,d.balz,.2,.95,Se,{post:3.4});r(b/2,d.balz-.05,.18,b,.12,.42,Se,oe,{ao:[1,.5]})}for(let[O,q]of d.mural??[]){let W=f(.35,b-.35,[...U.filter(X=>X[3]>O+.2&&X[1]<q-.2).map(X=>[X[0]-.12,0,X[2]+.12,0]),...B.filter(X=>X[3]>O).map(X=>[X[0]-.5,0,X[2]+.5,0])]);for(let[X,te]of W){if(te-X<.7)continue;let ee=Math.min(te-X,(q-O)*.62),re=(X+te)/2,le=G(re,O)<.5?0:.5,ve=ii("heroes",le+.02,.02,le+.48,.98);s.when(a+.62+.02*re/b,99,3),s.quad([[re-ee/2,O,.012],[re+ee/2,O,.012],[re+ee/2,q,.012],[re-ee/2,q,.012]],[0,0,1],d.mg?"#a8a69d":"#c8a878",d.mg?F.mural:F.mural,[1,1,1,1],ve.map(Ee=>Ee[0]),ve.map(Ee=>Ee[1])),l()}}if(d.edge)for(let O of[.75,b-.75]){let q=ii("heroes",.02,.02,.48,.98);for(let[Q,W]of[[1.4,6.4],[7.1,12],[12.1,16]])s.quad([[O-.6,Q,.012],[O+.6,Q,.012],[O+.6,W,.012],[O-.6,W,.012]],[0,0,1],"#c8a878",F.mural,[1,1,1,1],q.map(X=>X[0]),q.map(X=>X[1]))}if(d.stucco===1){let O=t.carve,q=[.75,...N,b-.75],Q=(W,X,te,ee,re)=>{for(let le=0;le<20;le++){let ve=le/20*2*Math.PI,Ee=(le+1)/20*2*Math.PI;s.rod([W+Math.cos(ve)*te,X+Math.sin(ve)*ee,.06],[W+Math.cos(Ee)*te,X+Math.sin(Ee)*ee,.06],re,C,oe,6)}};for(let W of q)t.statue(W,7.1,.1,3.4,C,"herm"),t.scroll(W,7.1,0,.5,.5,.3,C),r(W,10.55,.14,.85,.14,.34,C,oe,{skip:"-z"}),r(W,10.72,.18,1,.1,.42,C,oe,{skip:"-z"});for(let W of q)O.trophy(W,5.05,.02,W<1||W>b-1?.86:1.02,C);for(let W of _)t.garland(W-1.55,W-.1,12.02,.05,.42,C,13,.085),t.garland(W+.1,W+1.55,12.02,.05,.42,C,13,.085),t.mask(W,11.95,.05,.52,C);s.when(a,5.33,9);for(let W of _)Q(W,11.35,.42,.5,.07),t.bust(W,10.93,.1,.82,C);s.when(a,99,9);for(let[W,X]of q.entries()){let te=X<1||X>b-1?.5:.72;s.sheet((ee,re)=>{let le=ee*2*Math.PI;return[X+Math.cos(le)*te*re,14+Math.sin(le)*.95*re,.025]},20,2,"#8fa0a8",Pe),Q(X,14,te,.95,.085),Q(X,14,te+.14,1.09,.035),O.put(W%2?"woman":"stand",X,13.18,.04,.9,C,{f:W%3?1:-1}),t.garland(X-te*.8,X+te*.8,15.28,.03,.22,C,7,.07);for(let ee of[-1,1])for(let re=0;re<4;re++)t.ball(X+ee*(te+.2),14.9-.22*re,.05,.085-.01*re,C,oe,1.2,7)}for(let W of _){t.shield(W,16.85,.03,.62,C);for(let X of[-1,1])O.put("putto",W+X*.72,16.42,.05,.92,C,{f:X})}for(let W=0;W<_.length-1;W++)t.garland(_[W]+1.02,_[W+1]-1.02,17.05,.03,.5,C,13,.085)}if(d.stucco===2){for(let O of[.7,...N,b-.7]){t.statue(O,7.2,.08,2.9,C,"herm");for(let q=0;q<6;q++)t.ball(O+.08*Math.sin(q*2),14.6-.28*q,.04,.11,C,oe,1,6)}for(let O of _)t.garland(O-1.1,O+1.1,11.85,.02,.38,C,11,.07),Math.abs(O-11.15)>1&&m(O,6.15,C)}p.forEach(O=>O());for(let[O,q,Q,W]of[d.balc,d.bal2].filter(Boolean)){let X=_[q]-1.05,te=_[Q]+1.05,ee=(X+te)/2;r(ee,O-.06,.5,te-X,.14,1,Se,oe,{ao:[1,.45]});for(let re=q;re<=Q;re++)for(let le of[-.62,.62])t.scroll(_[re]+le,O-.13,0,.5,.18,.85,Se);if(W){for(let re=X+.05;re<te;re+=.13)s.rod([re,O,.93],[re,O+.95,.93],.009,"#26231f",F.metal,4);r(ee,O+.96,.93,te-X,.04,.05,"#26231f",F.metal)}else n.rail(X,te,O,.85,.95,Se,{post:2.4});for(let re of[X+.1,te-.1])r(re,O+.47,.45,.16,.94,.8,Se,oe)}let V=O=>{if(t.mould(0,b,O-1,0,[[.1,.08],[.34,.05],[.1,.16],[.24,.12]],C,{turn:0}),t.mould(0,b,O-.22,0,[[.1,.52],[.12,.62],[.07,.7]],C,{turn:0}),d.mo){let q=Math.round(b/(d.mo===2?.72:.62));for(let Q=0;Q<q;Q++){let W=b*(Q+.5)/q;d.mo===2?t.scroll(W,O-.22,0,.5,.2,.5,C):r(W,O-.32,.24,.2,.2,.48,C,oe,{skip:"-z",ao:[.7,.5]})}}},H=d.up,K=a+u/30+.02;H?(l(a,H.b+.62),V(u),l()):M.n!==3&&V(u);let j=O=>{if(d.par){let q=u;d.par>.85&&M.n!==4?n.rail(.1,b-.1,O+.08,-.12,d.par,C,{post:b/d.n}):(r(b/2,O+d.par/2,-.15,b,d.par,.3,d.wall,Pe,{seed:g}),r(b/2,O+d.par+.05,-.15,b+.1,.1,.42,C))}};if(!H)j(u),L(M,b,A,u+.1,d,l);else{l(a,H.b+.64),j(u),L(M,b,A,u+.1,d,()=>{},.64+H.b),l(H.b,99,u);let O=u,q=H.h,Q=[],W=[];if(H.win||H.glass)for(let X of _)for(let[te,ee,re]of H.win===2?[[O+.9,1.4,2.5],[O+4.6,1.1,.9]]:[[O+1.1,H.glass?2.3:1.25,H.glass?2.3:2.4]]){let le=[X-ee/2,te,X+ee/2,te+re];Q.push(le),W.push(()=>h(M,d,{w:ee,h:re,y:te,ped:H.win===2&&re>2?"flat":"none",k:re<1?"m":""},le,0,9))}if(t.wall(0,b,O,O+q,0,d.wall,Q,g,Pe,0,[1,.55]),W.forEach(X=>X()),H.pil)for(let X of[.55,...N,b-.55])for(let te of X<1||X>b-1?[0]:[-.38,.38])t.pilaster(X+te,6.6,O+q-1.1,0,.5,C,"ion",{out:.12});S(M,b,A,O,O+q,d,g),V(O+q),L(M,b,A,O+q+.1,d,()=>{})}if(l(),S(M,b,A,0,u,d,g),d.alt){let Q=u+.5,W=3,X=(15.9-6.4)/W;t.wall(6.4,15.9,u,Q,-1.2,d.wall,[],g);for(let ee=0;ee<W;ee++){let re=6.4+X*(ee+.5),le=X/2-.22;n.fill(re-le,re+le,Q+2.2,le,Q+4.2,-1.2,.4,d.wall,Pe,{n:12,seed:g,back:1,under:C}),n.ring(re,le,Q+2.2,le,.18,-1.2,[C],11,{key:1}),n.rail(re-le,re+le,Q,-1.4,.85,Se,{post:9})}for(let ee=0;ee<=W;ee++)r(6.4+X*ee,Q+2.1,-1.4,.44,4.2,.4,d.wall,Pe,{seed:g});t.mould(6.4-.2,15.9+.2,Q+4.2,-1.2,[[.1,.1],[.1,.3],[.07,.4]],C);let te=Q+4.47;for(let[ee,re,le]of[[1,6.4,15.9]])s.quad([[6.4-.4,te,-.8],[15.9+.4,te,-.8],[15.9-1.5,te+1.3,-3.6],[6.4+1.5,te+1.3,-3.6]],[0,.9,.4],Xn,F.roof,[1,1,1,1],.4,[0,0,3,3]);for(let[ee,re]of[[6.4,-1],[15.9,1]])s.quad([[ee+re*.4,te,-6.4],[ee+re*.4,te,-.8],[ee-re*1.5,te+1.3,-3.6],[ee-re*1.5,te+1.3,-3.6]],[re*.5,.85,0],Xn,F.roof,[1,1,1,1],.4,[0,0,3,3]),s.quad([[ee,u,-1.2],[ee,u,-6],[ee,te,-6],[ee,te,-1.2]],[re,0,0],d.wall,Pe,[.9,.6,.6,.9],g);s.quad([[15.9+.4,te,-6.4],[6.4-.4,te,-6.4],[6.4+1.5,te+1.3,-3.6],[15.9-1.5,te+1.3,-3.6]],[0,.9,-.4],Xn,F.roof,[1,1,1,1],.4,[0,0,3,3])}M.n===9&&w(d),s.when(6.25+.01*M.n,99,3);for(let[O,q]of y.entries()){let Q=O?10:M.n,W=Q===14?[[14,q.x]]:[[Q,q.x]];for(let[X]of W){let te=xr[X],ee=te%4,re=te/4|0,le=ii("signs",ee/4+.02,1-(re+1)/4+.02,(ee+1)/4-.02,1-re/4-.02),ve=q.x+(q.w/2+1.28),Ee=2.25,Ie=.19;s.quad([[ve-Ie,Ee-Ie,.235],[ve+Ie,Ee-Ie,.235],[ve+Ie,Ee+Ie,.235],[ve-Ie,Ee+Ie,.235]],[0,0,1],"#ddd",F.fresco,[1,1,1,1],le.map(_e=>_e[0]),le.map(_e=>_e[1])),r(ve,Ee,.14,.44,.44,.18,"#cfc8ba",oe,{skip:"-z"})}}s.when()}function f(M,d,b){let A=[[M,d]];for(let u of b)A=A.flatMap(([a,l])=>u[2]<=a||u[0]>=l?[[a,l]]:[[a,u[0]],[u[2],l]].filter(c=>c[1]-c[0]>.05));return A}function m(M,d,b){t.shield(M,d,.02,.42,b);for(let A of[-1,1])s.rod([M-A*.5,d-.35,.05],[M+A*.5,d+.4,.05],.03,b,oe,5),t.ball(M+A*.45,d-.02,.03,.14,b,oe,1.2,7)}function h(M,d,b,A,u,a){let[l,c,g,_]=A,y=(l+g)/2,T=g-l,p=d.tr,E=G(y,c,M.n);if(i.reveal(A,0,.32,d.wall,Pe,E),i.glass(l,c,g,_,-.28,E*.98,2,b.h>1.5?5:2,M.n===9?"#6a5b48":"#b9b19e"),b.k,i.trim(A,.02,b.k?.14:.19,p,!b.bal),b.gr&&d.fl.indexOf(b)===0&&t.grille(A,.07),b.br)for(let P of[l-.02,g+.02])t.scroll(P,c-.08,0,.5,.18,.26,p);let C=b.ped==="alt"?u%2?"seg":"tri":b.ped;if(C==="tri"||C==="seg"){r(y,_+.3,.07,T+.5,.24,.12,p,oe,{skip:"-z"});for(let P of[l-.14,g+.14])t.scroll(P,_+.42,0,.46,.14,.2,p);t.gable(y,T+.85,_+.42,0,C,p)}else C==="flat"&&(r(y,_+.28,.06,T+.42,.18,.1,p,oe,{skip:"-z"}),t.mould(y-T/2-.32,y+T/2+.32,_+.37,0,[[.07,.14],[.07,.24]],p));if(b.bal&&n.rail(l-.16,g+.16,c-.92,.16,.9,Se,{post:9}),b.rail){let P="#23211e";for(let v=l-.1;v<=g+.1;v+=.13)s.rod([v,c-.02,.2],[v,c+.75,.2],.009,P,F.metal,4);r(y,c+.76,.2,T+.24,.04,.04,P,F.metal);for(let v of[l-.1,g+.1])r(v,c+.76,.1,.03,.04,.22,P,F.metal);r(y,c-.05,.14,T+.3,.08,.28,p)}b.mask&&t.mask(y,_+.36,.05,.42,p),b.lion&&t.mask(y,_+.52,.1,.46,p,1),d.sh&&!b.gr&&b.h>1.2&&(s.when(6.1+.3*G(M.n,u),99,1),i.shutters([l,c,g,_],.02,d.sh,1),s.when(M.fb??M.b,99,9))}function x(M,d,b,A){if(d.door.t==="lom"){let P={t:"arch",grin:1},v={t:"smooth"},D=U=>({...d,door:U});s.when(M.fb??M.b,5.33,9),x(M,D(P),b,A),s.when(5.33,99,9),x(M,D(v),b,A),s.when(M.fb??M.b,99,9);return}let u=d.door,a=b.x,l=b.w,c=l/2,g=b.h-c,_=Se,y=c+.42;n.fill(a-c,a+c,g,c,b.h,0,.9,d.base?d.base[2]:d.wall,d.base?oe:Pe,{n:16,seed:.3,under:_});for(let P of[-1,1])s.quad([[a+P*c,0,0],[a+P*c,0,-.9],[a+P*c,g,-.9],[a+P*c,g,0]],[-P,0,0],_,oe,[.8,.4,.4,.8],.4);s.quad([[a-c,.03,.3],[a+c,.03,.3],[a+c,.15,-.95],[a-c,.15,-.95]],[0,1,0],"#8f8a80",oe,[1,1,.6,.6],.3),r(a,.05,.45,l+.5,.1,.5,"#9a958a",oe);let T=b.h+.32;n.ring(a,c,g,c,.27,.03,[_],15,{key:1,out:.06});for(let P of[-1,1])r(a+P*(c+.13),g/2,.05,.27,g,.14,_,oe,{skip:"-z"}),r(a+P*(c+.13),g,.07,.36,.12,.2,_,oe,{skip:"-z"});let p=(P,v=.62,D=y+.28)=>{t.mould(a-D,a+D,P,0,[[.14,.26],[.05,.32],[v-.38,.24],[.08,.4],[.11,.52]],_);for(let U=0;U<6;U++){let B=a-D+.2+U*(2*D-.4)/5;for(let N of[-.05,0,.05])r(B+N,P+v*.5,.27,.03,v*.34,.05,_,oe,{skip:"-z"})}return P+v};for(let P of[-1,1]){let v=a+P*(y+.02);if(u.t==="smooth"){let D=a+P*(y+.18);r(D,.35,.42,.74,.7,.78,_,oe),n.turn(D,.7,.44,[[0,.3],[.06,.32],[.12,.27],[.18,.29],[.24,.245],[T-1.55,.215],[T-1.5,.25],[T-1.42,.22],[T-1.22,.3],[T-1.1,.36],[T-1.02,.38]],"#e2dccd",oe,18),r(D,T-.26,.42,.78,.14,.78,_,oe),t.pilaster(D,.7,T,0,.5,_,"dor",{out:.1})}else u.t==="col"?(r(v,.45,.34,.6,.9,.6,_,oe),n.column(v,.9,.36,T-.9,.2,_,14),t.pilaster(v,.9,T,0,.42,_,"dor",{out:.1})):u.t==="tel"?(r(v+P*.1,.6,.36,.72,1.2,.66,"#a59c8a",oe),t.statue(v+P*.1,1.2,.38,T-1.2-.35,"#b8ae9c","hold",P),r(v+P*.1,T-.2,.34,.7,.34,.6,_,oe)):u.t==="rust"?t.pilaster(v,0,T,0,.52,_,"band",{out:.2}):t.pilaster(v,0,T,0,.42,_,"dor",{out:.13})}let E=p(T),C=2*y+.9;if((u.ped==="tri"||u.ped==="arch"||u.ped==="seg")&&t.gable(a,C,E,0,u.ped,_,{out:.5,h:u.ped==="tri"?.75:.62,br:u.br,t:.1}),u.grin&&t.carve.put("grin",a,b.h+.2,.1,.78,_),u.t==="smooth"){let P=E;for(let v of[-1,1]){let D=[];for(let B=0;B<=7;B++){let N=B/7;D.push([a+v*((y+.72)*(1-N)+.52*N),P+.1+.7*Math.sin(N*1.45)])}for(let B=0;B<7;B++){let[N,k]=D[B],[z,V]=D[B+1],H=Math.hypot(z-N,V-k);r((N+z)/2,(k+V)/2,.34,H+.04,.16,.68,_,oe,{rot:[0,0,Math.atan2(V-k,z-N)]}),r((N+z)/2,(k+V)/2+.11,.38,H+.04,.07,.8,_,oe,{rot:[0,0,Math.atan2(V-k,z-N)]}),s.quad([[N,P,.06],[z,P,.06],[z,V,.06],[N,k,.06]],[0,0,1],_,oe,[.7,.7,.5,.5],.4)}s.rod([D[7][0],D[7][1]-.02,0],[D[7][0],D[7][1]-.02,.72],.15,_,oe,12)}t.shield(a,P+.72,.16,.74,_);for(let v of[-1,1])t.carve.put("putto",a+v*.64,P+.1,.34,.92,_,{f:-v})}if((u.arms||u.br&&!u.lions)&&t.shield(a,E+(u.br?.75:.5),.14,u.br?.72:.5,_),u.stat===1)for(let P of[-1,1])t.statue(a+P*(c+.02),E,.28,1.55,_,"stand",P);if(u.stat===2)for(let P of[-1,1])t.statue(a+P*(y-.05),E+.2,.34,1.75,_,"stand",P);if(u.lie)for(let P of[-1,1])t.statue(a+P*.95,E+.5,.2,1.6,_,"lie",-P);if(u.shell)for(let P of[-1,1])for(let v=0;v<7;v++){let D=(v/6-.5)*1.7;r(a+P*(y+1)+Math.sin(D)*.22,2.3+Math.cos(D)*.22,.06,.1,.44,.08,_,oe,{rot:[0,0,-D]})}if(u.lions){t.shield(a,E+.72,.2,.75,_);for(let P of[-1,1]){let v=a+P*.95;t.ball(v,E+.55,.25,.24,_,oe,1,8),t.ball(v+P*.3,E+.38,.22,.27,_,oe,.9,8),t.mask(v-P*.06,E+.92,.2,.42,_,1),s.rod([v-P*.1,E+.5,.4],[v-P*.25,E+.15,.5],.07,_,oe,6)}}if(M.n===9){s.when(6.5,99,3);let P=xr.M,v=P%4,D=P/4|0,U=ii("signs",v/4+.01,1-(D+1)/4+.09,(v+1)/4-.01,1-D/4-.09);s.quad([[a-1.1,T+.12,.345],[a+1.1,T+.12,.345],[a+1.1,T+.44,.345],[a-1.1,T+.44,.345]],[0,0,1],"#ddd",F.fresco,[1,1,1,1],U.map(B=>B[0]),U.map(B=>B[1])),s.when(M.fb??M.b,99,9)}}function S(M,d,b,A,u,a,l){let c=a.wall,g=1,_=(y,T)=>{};for(let y of[0,1]){let T=[],p=[];if(A<1)for(let[E,C]of(g?[1.9,4.9,8.1,12.5,16.4,19.3]:[7.9,12.4]).entries())for(let P=2.5,v=0;P<b-2;P+=g?3.5:4.2,v++){if(M.n===3&&C>10&&P<6)continue;let D=g?[1.5,.9,2.5,1.5,1.9,1][E]:1.9;if(C+D+.9>u)continue;let U=E===2&&g?.62:.55,B=y?[P-U,C,P+U,C+D]:[-P-U,C,-P+U,C+D],N=g&&G(v,E,M.n+y*3)<.3;N||T.push(B),p.push([B,N,E])}s.at(y?d:0,0,0,y?1:3,()=>{let E=M.n===3?4.4:0,C=y?0:-b,P=y?b:0;E?(t.wall(C,P,A,12.3,0,c,T,l,Pe,0,[1,.6]),t.wall(y?E:-b,y?b:-E,12.3,u,0,c,[],l,Pe,0,[1,.6])):t.wall(C,P,A,u,0,c,T,l,Pe,0,[1,.6]);for(let[v,D,U]of p){let B=a.tr,N=(v[0]+v[2])/2;if(D){s.quad([[v[0],v[1],.012],[v[2],v[1],.012],[v[2],v[3],.012],[v[0],v[3],.012]],[0,0,1],"#6f6c62",Pe,[1,1,.7,.7],.3);for(let k of[-.01,.01])r(N+k*20,(v[1]+v[3])/2,.014,.03,v[3]-v[1],.01,"#a8a294",Pe,{skip:"-z"});r(N,v[1]+(v[3]-v[1])*.6,.014,v[2]-v[0],.03,.01,"#a8a294",Pe,{skip:"-z"})}else i.reveal(v,0,.2,c,Pe,.4),i.glass(...v,-.18,G(v[0],v[1]),2,3);g&&(i.trim(v,.015,.13,B,1),U===2&&(r(N,v[3]+.27,.05,v[2]-v[0]+.4,.15,.1,B,oe,{skip:"-z"}),t.mould(v[0]-.3,v[2]+.3,v[3]+.35,0,[[.06,.12],[.06,.2]],B)))}if(g){for(let v of[...a.bands??[6.6],u-.95])v<u&&t.mould(C,P,v,0,[[.1,.06],[.18,.04],[.07,.13]],a.tr,{turn:0});t.blocks(C,P,0,A<1?1.1:.01,0,"#8a867c",[],{w:1.6,h:.55,out:.07});for(let v of y?[.45]:[-.45])t.blocks(v-.45,v+.45,1.15,u-1.1,0,a.pc??a.tr,[],{w:.9,h:.52,out:.05});{let v=y?1.15:-1.15;s.rod([v,.6,.1],[v,u-.9,.1],.055,"#5a4c3c",F.metal,6);for(let D=2;D<u-1;D+=2.6)r(v,D,.07,.2,.05,.1,"#2c2824",F.metal)}for(let v=0;v<9;v++){let D=R(C+1,P-2.5,G(v,M.n,y)),U=1.3+G(v,M.n,7)*(u-5),B=.7+1.5*G(v,3,y),N=.5+1.3*G(v,4,y);p.some(([k])=>D<k[2]+.25&&D+B>k[0]-.25&&U<k[3]+.5&&U+N>k[1]-.25)||s.quad([[D,U,.006],[D+B,U+.1,.006],[D+B*.9,U+N,.006],[D+.12,U+N*.9,.006]],[0,0,1],v%2?"#b3a68e":"#c9b89a",Pe,[1,1,1,1],G(v,y))}}})}if(s.at(0,0,-b,2,()=>t.wall(-d,0,A,u,0,c,M.n===7?[[-20.4,Math.min(6.7,u-.1),-6.3,u]]:M.n===9||M.rooms.some(y=>y.id==="nym")?[[-d+.6,0,-.6,Math.min(6,u)]]:A<1?M.doors.filter(y=>y.k===0&&y.a==="x"&&Math.abs(y.d-b)<1.3).map(y=>[-y.x-y.w/2-.16,0,-y.x+y.w/2+.16,(y.y??.15)+y.h+.2]):[],l,Pe,0,[1,.6])),M.wing&&A<1){let[y,T,p,E]=M.wing,C=M.wing[4]??u,P=M.wing[5]??0;s.at(y,0,0,3,()=>t.wall(-E,-T,P,C,0,c,[],l)),s.at(p,0,0,1,()=>t.wall(T,E,P,C,0,c,[],l)),s.at(0,0,-E,2,()=>t.wall(-p,-y,P,C,0,c,[],l));let v=C+1.1,D=(y+p)/2;for(let U of[-1,1])s.quad([[U<0?y-.3:p+.3,C,-T],[U<0?y-.3:p+.3,C,-E-.3],[D,v,-E+1],[D,v,-T]],[U*.5,.85,0],Xn,F.roof,[1,1,1,1],.3,[0,0,3,3]);s.quad([[p+.3,C,-E-.3],[y-.3,C,-E-.3],[D,v,-E+1],[D,v,-E+1]],[0,.85,-.5],Xn,F.roof,[1,1,1,1],.3,[0,0,2,2]),P&&s.quad([[y,P,-T],[p,P,-T],[p,P,-E],[y,P,-E]],[0,-1,0],"#cfc4ae",Pe,[.5,.5,.5,.5],.3)}}function R(M,d,b){return M+(d-M)*b}function I(M,d,b,A,u){s.quad([[0,12.3,0],[M,12.3,0],[M,12.3,-4.4],[0,12.3,-4.4]],[0,1,0],"#9a8f80",oe,[1,1,.7,.7],.4),t.mould(0,M,12.3-.02,0,[[.1,.3],[.1,.42]],u,{turn:0});let c=[10.5,14.55,18.6].map(g=>[g-.6,12.3+.2,g+.6,12.3+2.9]);t.wall(0,M,12.3,d,-4.4,b.wall,c,A,Pe,0,[.7,.6]);for(let g of c)s.at(0,0,-4.4,0,()=>{i.reveal(g,0,.25,b.wall,Pe,.4),i.glass(...g,-.2,G(g[0],3),2,4),i.trim(g,.02,.14,u,1)});n.rail(8.1,21,12.3+.18,-.1,.95,Se,{post:2.5});for(let g=0;g<6;g++)t.ball(8.2+g*2.55,12.3+1.28,-.1,.13,Se);for(let g of[0,21.1]){let T=2.6666666666666665,p=d-.9,E=12.3+2.75,C=(P,v,D,U,B)=>s.at(D,0,U,v,()=>{let N=P/B,k=N/2-.17;for(let z=0;z<B;z++){let V=N*(z+.5);n.fill(V-k,V+k,E,k*.9,p,0,.4,b.wall,Pe,{n:12,seed:A,back:1,under:u}),n.ring(V,k,E,k*.9,.16,0,[u],11,{key:1}),n.rail(V-k,V+k,12.3+.18,-.2,.9,Se,{post:9})}for(let z=0;z<=B;z++){let V=N*z;r(V,12.3+.62,-.2,.42,.95,.42,Se),n.column(V,12.3+1.1,-.2,E-12.3-1.16,.15,Se,12),r(V,E-.03,-.2,.44,.12,.44,Se),r(V,(E+p)/2,-.2,.34,p-E,.4,b.wall,Pe,{seed:A})}t.mould(0,P,p,0,[[.1,.1],[.14,.2],[.1,.34]],u,{turn:0}),n.rail(.1,P-.1,p+.34,-.15,.85,Se,{post:N});for(let z=0;z<=B;z++)n.turn(N*z,p+1.2,-.15,[[0,.07],[.08,.16],[.28,.19],[.34,.12]],"#a87850",oe,8),i.plant(N*z,p+1.5,-.15,.8,z+D,void 0)});C(8,0,g,0,3),C(4.4,g?3:1,g||g+8,g?-4.4:0,2),C(4.4,g?1:3,g?M:0,g?0:-4.4,2),s.quad([[g,p+.34,0],[g+8,p+.34,0],[g+8,p+.34,-4.4],[g,p+.34,-4.4]],[0,1,0],"#9a8f80",oe,[1,1,1,1],.4),s.quad([[g,p,0],[g+8,p,0],[g+8,p,-4.4],[g,p,-4.4]],[0,-1,0],"#d8ccb4",Pe,[.8,.8,.5,.5],.4)}}function L(M,d,b,A,u){let a=[...(M.courts??[]).map(p=>p.v),...M.rooms.filter(p=>p.id==="crt"||p.id==="ter").map(p=>M.n===7?[p.r[0],p.r[1],p.r[2],b+2]:p.r)],l=M.n===18||M.n===11?"#5b5f60":Xn,c=(p,E,C)=>{let P=[p,E];for(let v=p+1.1;v<E-.5;v+=1.1)P.push(v);for(let v of C)v>p&&v<E&&P.push(v);return[...new Set(P)].sort((v,D)=>v-D)},g=c(-.45,d+.45,a.flatMap(p=>[p[0],p[2]])),_=M.n===3?4.4:0,y=c(_-.55,b+.45,a.flatMap(p=>[p[1],p[3]])),T=(p,E)=>{let C=Math.min(p+.45,d+.45-p,E-_+.55,b+.45-E);for(let P of a){let v=Math.max(P[0]-p,p-P[2],0),D=Math.max(P[1]-E,E-P[3],0);C=Math.min(C,Math.hypot(v,D))}return A+Math.min(C,5.4)*.36};for(let p=0;p<g.length-1;p++)for(let E=0;E<y.length-1;E++){let C=g[p],P=g[p+1],v=y[E],D=y[E+1],U=(C+P)/2,B=(v+D)/2;if(a.some(z=>U>z[0]&&U<z[2]&&B>z[1]&&B<z[3]))continue;let N=.05,k=(z,V)=>[T(z-N,V)-T(z+N,V),2*N,T(z,V+N)-T(z,V-N)];s.quad([[C,T(C,v),-v],[P,T(P,v),-v],[P,T(P,D),-D],[C,T(C,D),-D]],k(U,B),l,F.roof,[1,1,1,1],.35,[v*.95,v*.95,D*.95,D*.95])}for(let[p,E]of[[.28,.3],[.72,.34]]){let C=d*p,P=b*E;if(a.some(D=>C>D[0]-1&&C<D[2]+1&&P>D[1]-1&&P<D[3]+1))continue;let v=T(C,P);r(C,v+.7,-P,.9,2,.7,"#b89a7c",Pe),r(C,v+1.75,-P,1.05,.12,.85,"#8a8274",oe);for(let D of[-.22,.22])r(C+D,v+2,-P,.3,.4,.5,"#a06a4c",F.brick)}}function w(M){for(let d of[0,1]){let b=d?38.5:-14.9,A=b+14.9,u=3,a=(A-b-1)/u;s.when(2.95,99,9),t.wall(b,A,0,1.9,0,"#a7a299",[],.4,oe),t.blocks(b,A,0,1.8,0,"#9da0a0",[],{w:1.4,h:.6,out:.08}),t.mould(b,A,1.9,0,[[.12,.14],[.08,.2]],Se,{turn:0});for(let l=0;l<u;l++){let c=b+.5+a*(l+.5),g=a/2-.62;n.fill(c-g-.02,c+g+.02,5.4,g,8.1,0,.6,"#c9a594",oe,{n:14,back:1,under:Se}),n.ring(c,g,5.4,g,.24,0,[Se],13,{key:1}),n.rail(c-g,c+g,2.1,-.25,.95,Se,{post:9}),t.mask(c,8.05,.08,.34,Se)}for(let l=0;l<=u;l++){let c=b+.5+a*l;r(c,6.7,-.3,1.2,2.8,.6,"#c9a594",oe);for(let g of[-.36,.36])n.column(c+g,2.1,-.12,3.3,.2,Se,12),r(c,5.38,-.2,1.25,.16,.7,Se);r(c,2.4,-.55,1.15,5.9,.2,"#b9a090",Pe)}t.mould(b,A,8.1,0,[[.12,.1],[.3,.06],[.12,.35],[.08,.42]],Se,{turn:0}),n.rail(b+.1,A-.1,8.75,-.12,.9,Se,{post:a}),s.quad([[b,8.7,.1],[A,8.7,.1],[A,8.7,-6],[b,8.7,-6]],[0,1,0],"#8a857a",oe,[1,1,1,1],.4),s.quad([[b,8.05,-.6],[A,8.05,-.6],[A,8.05,-6],[b,8.05,-6]],[0,-1,0],"#d8ccb4",Pe,[.5,.5,.4,.4],.4),t.wall(b,A,0,8.7,-6,"#d0a878",[],.3),s.quad([[b,2,0],[A,2,0],[A,2,-6],[b,2,-6]],[0,1,0],"#888",F.floor,[.9,.9,.5,.5],.5,0),s.at(d?A:b,0,0,d?1:3,()=>{let l=d?0:-6,c=3,g=1.85;t.wall(l,l+6,0,c,0,"#c9a594",[],.4,oe),r(l+3,c+.05,-.25,2*g+.1,.1,.6,Se,oe);for(let _ of[-1,1]){let y=3-g;r(l+3+_*(g+y/2),(c+8.7)/2,-.3,y,8.7-c,.6,"#c9a594",oe),r(l+3+_*(g+.2),5.32,-.28,.5,.16,.7,Se,oe)}n.fill(l+3-g,l+3+g,5.4,g,8.7,0,.6,"#c9a594",oe,{n:14,back:1,under:Se}),n.ring(l+3,g,5.4,g,.24,0,[Se],13,{key:1})})}s.when()}}var ot=F.stone,ga=F.plaster,_t="#ddd6c8",Ct=208.1,kt=228.4,Bt=5.1,Yt=44.5,be=3,ln=5.72;function xa(s,e,t){let{A:n,K:i,B:r}=e,o=kt-Ct,f="#c0a884",m=ln+.22,h=(M,d,b,A,u,a,l,c,g)=>r((M+d)/2,(b+A)/2,(u+a)/2,d-M,A-b,a-u,l,c,g),x=(M,d,b,A,u,a,l=ot,c=.4)=>s.quad([[M,u,A],[d,u,A],[d,u,b],[M,u,b]],[0,1,0],a,l,[1,1,1,1],c);s.when(2.3,99,9),s.at(122.45,0,5.1,2,()=>{let M=[1.35,0,3.55,2.8];e.wall(0,4.85,0,3.5,0,f,[M],.4),r(2.42,3.56,-.12,4.85,.14,.5,_t,ot);for(let[d,b]of[[0,1.1],[3.8,4.85]])e.blocks(d,b,0,.9,0,"#8a867c",[],{w:1.1,h:.45,out:.08});i.reveal(M,0,.3,f,ga,.4),i.trim(M,.03,.22,_t);for(let d of[0,1]){r(1.9+d*1.1,1.4,-.2,1.1,2.8,.08,"#3c4438",F.wood);for(let b of[.72,1.95])r(1.9+d*1.1,b,-.145,.78,b<1?.95:1.1,.03,"#465040",F.wood)}}),s.when(2.3,m,9),s.at(kt,0,Bt+.36,2,()=>{e.wall(0,o,0,3.9,0,"#b9a586",[],.6),r(o/2,3.96,-.14,o,.14,.5,_t,ot),e.blocks(0,o,0,.95,0,"#8a867c",[],{w:1.6,h:.47,out:.08})}),s.when(2.3,3.2,9),s.at(Ct,0,Bt+.36,2,()=>{e.wall(0,2.2,0,3.9,0,"#b9a586",[],.6),r(1.1,3.96,-.14,2.2,.14,.5,_t,ot)}),s.when(2.45,99,0),x(Ct,kt,Bt+.5,Yt,be,"#8f8468"),x(193.3,Ct,11.1,Yt,be,"#8f8468"),s.quad([[193.3,0,11.1],[Ct,0,11.1],[Ct,be,11.1],[193.3,be,11.1]],[0,0,-1],"#a7a299",ot,[.6,.6,.8,.8],.4),h(193.3,kt,be-1,be+4,Yt,Yt+.5,"#a89a80",ga);{let M=tt(91);for(let d=0;d<1500;d++){let b=193.5+M()*34.7,A=be+.05+M()*3.9*(.72+.28*Math.sin(b*.9)),u=.16+.16*M();s.quad([[b-u,A-u*.5,Yt-.05-.12*M()],[b+u,A-u*.3,Yt-.05-.12*M()],[b+u*.8,A+u*.6,Yt-.04],[b-u*.7,A+u*.5,Yt-.04]],[0,.3,-1],["#46582e","#54683a","#3b4c29","#63743f"][d%4],F.cloth,[.8,.8,1,1],M())}}s.when(2.45,ln,0);for(let[M,d,b]of[[211,9,1.1],[215.5,9.6,1],[220,8.8,1.2],[225,9.4,1],[212.5,18,1.5],[223,19,1.6],[201,20,1.5],[217,30,1.8],[207,33,1.7]])s.at(0,be,0,0,()=>t(M,d,b,Math.round(M)));s.when(ln,99,9),s.at(kt,0,Bt,2,()=>{let d=o/6,b=Array.from({length:6},(A,u)=>[d*(u+.5)-1.05,0,d*(u+.5)+1.05,2.35]);e.wall(0,o,0,be,0,"#b3aa98",b,.4,ot);for(let A=0;A<=6;A++){let u=Math.min(o-.3,Math.max(.3,d*A));e.blocks(u-.3,u+.3,0,2.5,0,"#a49c8c",[],{w:.6,h:.5,out:.09})}for(let A of b)i.reveal(A,0,.3,"#a49c8c",ot,.4);e.mould(0,o,2.55,0,[[.1,.1],[.3,.05],[.14,.24]],_t,{turn:0}),n.rail(.1,o-.1,be+.08,-.1,.95,_t,{post:d});for(let A=0;A<=6;A++){let u=Math.min(o-.25,Math.max(.25,d*A));n.turn(u,be+1.02,-.1,[[0,.2],[.05,.1],[.14,.1],[.3,.34],[.46,.42],[.52,.42],[.5,.34]],_t,ot,10)}}),s.when(ln+.13,99,0),x(Ct,kt,Bt+.1,Bt+.5,be,"#8f8468"),s.when(ln,99,0);for(let M=0;M<=6;M++)s.at(kt-Math.min(o-.25,Math.max(.25,o/6*M)),be+1.48,Bt+.1,0,()=>{i.plant(0,0,0,1.9,G(M,71),void 0),i.plant(.06,.02,.04,1.6,G(M,72),void 0)});let S=(M,d,b,A)=>{s.when(M,d,0),s.at(kt,0,Bt,2,()=>{for(let u=0;u<6;u++){let a=o/6*(u+.5);if(r(a,1.17,-.22,2.1,2.34,.06,b,F.wood),A)for(let l of[-.52,.52])r(a+l,1.2,-.18,.8,1.9,.03,b,F.wood);else for(let l=0;l<9;l++)r(a,.18+l*.25,-.18,2.06,.03,.03,"#3c3f41",F.wood)}})};S(ln,6.72,"#4c4032",1),S(6.7,99,"#26282a",0),s.when(ln,99,0);{let d=Math.round((o-.3)/.64),b=(o-.3)/d;for(let A=0;A<d;A++)for(let u=0;u<6;u++)x(Ct+.15+A*b,Ct+.15+(A+1)*b,Bt+.45+u*.64,Bt+.45+(u+1)*.64,be+.02,(A+u)%2?"#4f5254":"#d2ccbe",ot,G(A,u))}let R=(Ct+kt)/2,I=21.5,L=(M,d,b,A)=>h(M,d,be,be+.55,b,A,"#40522c",F.cloth);x(Ct+.1,kt-.1,9.5,Yt-.1,be+.015,"#a59c8a",ot,.6);for(let M of[-1,1])for(let d of[-1,1]){let b=R+M*1,A=R+M*9.2,u=I+d*4.4,a=I+d*11,[l,c]=b<A?[b,A]:[A,b],[g,_]=u<a?[u,a]:[a,u];x(l,c,g,_,be+.05,"#6f7f42",F.cloth,.5),L(l,c,g,g+.4),L(l,c,_-.4,_),L(l,l+.4,g+.4,_-.4),L(c-.4,c,g+.4,_-.4);let y=R+M*1.9,T=I+d*5.2;h(y-.28,y+.28,be,be+1.1,T-.28,T+.28,_t,ot),e.statue(y,be+1.1,T,1.5,"#d8d2c2",M*d>0?"woman":"stand",M,0,{lod:1})}{let d=(b,A)=>{let u=(A+.5)*Math.PI/4;return[R+Math.cos(u)*b,I+Math.sin(u)*b]};for(let b=0;b<8;b++){let[A,u]=d(3.1,b),[a,l]=d(3.1,b+1),[c,g]=d(3.1-.38,b),[_,y]=d(3.1-.38,b+1),T=Math.cos((b+1)*Math.PI/4),p=Math.sin((b+1)*Math.PI/4);s.quad([[a,be,l],[A,be,u],[A,be+.62,u],[a,be+.62,l]],[T,0,p],_t,ot,[.6,.6,1,1],.3),s.quad([[A,be+.62,u],[c,be+.62,g],[_,be+.62,y],[a,be+.62,l]],[0,1,0],_t,ot,[1,1,1,1],.3),s.quad([[c,be,g],[_,be,y],[_,be+.62,y],[c,be+.62,g]],[-T,0,-p],"#8f8a7c",ot,[.5,.5,1,1],.3),s.quad([[R,be+.42,I],[_,be+.42,y],[c,be+.42,g],[R,be+.42,I]],[0,1,0],"#35483f",F.glass,[1,1,1,1],.5)}}h(R-.45,R+.45,be,be+1.7,I-.45,I+.45,_t,ot),h(R-.58,R+.58,be+1.7,be+1.86,I-.58,I+.58,_t,ot),e.statue(R,be+1.86,I,1.25,"#cfc8b6","putto",1,0,{lod:1}),s.when(ln,6.5,0);for(let[M,d,b]of[[223.6,13.2,1.9],[200.5,19,2.1],[224,38,2],[210,39,2]])s.at(0,be,0,0,()=>t(M,d,b,Math.round(M)));s.when(6.48,99,0),w(224.2,13.4,14.5,4.4,7,["#4c6a2c","#5d7c36","#3f5a26","#6f8c40"]),w(200.6,20,12,4.6,8,["#48622f","#58733a","#3b5228","#667f45"]),w(222,38.5,10,3.6,9,["#3f5530","#4d6638","#344829","#5a7342"]);function w(M,d,b,A,u,a){let l=tt(u*131+7),c=be+b*.6,g=b*.42;s.rod([M,be-.1,d],[M+.2,c,d],.32,"#4a3d30",F.wood,9);for(let _=0;_<7;_++){let y=_*.9+l();s.rod([M+.1,be+b*(.25+.05*_),d],[M+Math.cos(y)*A*.7,be+b*(.42+.07*_),d+Math.sin(y)*A*.7],.11,"#4a3d30",F.wood,6)}for(let _=0;_<1500;_++){let y=l()*6.283,T=Math.acos(2*l()-1),p=.72+.3*l(),E=.86+.14*Math.sin(y*3+_%5)+.1*Math.sin(T*5),C=M+Math.cos(y)*Math.sin(T)*A*p*E,P=c+Math.cos(T)*g*p,v=d+Math.sin(y)*Math.sin(T)*A*p*E,D=.3+.28*l(),U=l()*6.283,B=Math.cos(U)*D,N=Math.sin(U)*D,k=(l()-.35)*D;s.quad([[C-B,P,v-N],[C+N*.5,P-k*.8,v-B*.5],[C+B,P+k*.4,v+N],[C-N*.5,P+k,v+B*.5]],[Math.cos(y)*Math.sin(T),Math.cos(T)*.8+.35,Math.sin(y)*Math.sin(T)],a[l()*4|0],F.cloth,Array(4).fill(.55+.45*p*(.5+.5*(P-c+g)/(2*g))),l())}}s.when()}var wt=F.stone,Mn=F.plaster,vr="#ddd6c8",ba="#565b5e";function ya(s,e){let t=on(s),{A:n,K:i,B:r}=t,o=(w,M,d,b,A,u)=>{let a=s.world(w,M,d);e.push([...a,b,A,u])},f=(w,M,d,b,A,u={})=>{let a=M-w,l=Math.max(a<4?1:2,Math.round(a/(u.bay??3))),c=Math.max(1,Math.floor((d-3.6)/(u.fl??3.4))),g=[],_=[],y=G(w,d,b),T=u.tr??"#c4bba6";for(let k=0;k<=c;k++)for(let z=0;z<l;z++){let V=w+a*(z+.5)/l,H=k?3.9+(k-1)*(d-3.9)/c+.5:1.3,K=k?[V-.55,H,V+.55,H+(u.wh??1.8)]:z===(u.door??(a<4?-1:l>>1))?[V-.75,0,V+.75,2.7]:[V-.5,H,V+.5,H+1.4];K[3]>d-.7||(g.push(K),_.push([K,k,z]))}t.wall(w,M,0,d,0,A,g,y,Mn,0);for(let[k,z,V]of _)i.reveal(k,0,.25,A,Mn,y),!z&&k[1]===0?r((k[0]+k[2])/2,1.35,-.22,1.5,2.7,.08,"#4a3a2a",F.wood,{aux:1}):i.glass(...k,-.2,G(k[0],z),2,3),i.trim(k,.01,.12,T,z>0),u.sh&&z&&i.shutters(k,.01,u.sh,1);if(u.band!==0&&(t.mould(w,M,3.6,0,[[.16,.07]],T,{turn:0}),t.mould(w,M,d-.35,0,[[.12,.14],[.1,.3],[.08,.4]],T,{turn:0})),r((w+M)/2,.35,.03,a,.7,.08,"#8a867c",wt,{skip:"-z"}),u.only)return;if(!u.bare)for(let[k,z]of[[w,-1],[M,1]])s.quad([[k,0,0],[k,0,-b],[k,d,-b],[k,d,0]],[z,0,0],A,Mn,[.6,.6,.7,.7],y);s.quad([[w,0,-b],[M,0,-b],[M,d,-b],[w,d,-b]],[0,0,-1],A,Mn,[.6,.6,.7,.7],y);let p=Math.min(a,b)*.18,E=w-.35,C=M+.35,P=.45,v=-b-.35,D=Math.min(a,b)*.5,U=d-.02,B=u.roof??ba,N=(k,z,V)=>s.quad(k,z,B,F.roof,[1,1,1,1],y,[0,0,V,V]);if(a>b)N([[E,U,P],[C,U,P],[C-D,U+p*1.6,(P+v)/2],[E+D,U+p*1.6,(P+v)/2]],[0,.9,.4],D),N([[C,U,v],[E,U,v],[E+D,U+p*1.6,(P+v)/2],[C-D,U+p*1.6,(P+v)/2]],[0,.9,-.4],D),N([[C,U,P],[C,U,v],[C-D,U+p*1.6,(P+v)/2],[C-D,U+p*1.6,(P+v)/2]],[.4,.9,0],D),N([[E,U,v],[E,U,P],[E+D,U+p*1.6,(P+v)/2],[E+D,U+p*1.6,(P+v)/2]],[-.4,.9,0],D);else{let k=(E+C)/2;N([[E,U,P],[C,U,P],[k,U+p*1.6,P-D],[k,U+p*1.6,P-D]],[0,.9,.4],D),N([[C,U,v],[E,U,v],[k,U+p*1.6,v+D],[k,U+p*1.6,v+D]],[0,.9,-.4],D),N([[C,U,P],[C,U,v],[k,U+p*1.6,v+D],[k,U+p*1.6,P-D]],[.4,.9,0],D),N([[E,U,v],[E,U,P],[k,U+p*1.6,P-D],[k,U+p*1.6,v+D]],[-.4,.9,0],D)}a>6&&r(w+a*(.25+.4*y),d+p+.9,-b*.4,.7,2,.6,"#a88a6c",Mn)},m=(w,M,d,b,A=0)=>s.at(w,A,M,d,b),h=["#c9a468","#b9876a","#cfc0a0","#c48f5a","#b8a890","#d2b47a","#a87a62","#c2b08c"],x=(w,M)=>h[G(w,M)*8|0];s.when();for(let[w,M,d]of[[125.5,9,1.5],[130.2,12.5,1.9],[135.8,9.4,1.6],[127.8,18,1.8],[134,20,2]])s.when(-9,99,0),L(w,M,d,w|0);s.when(2.3,99,9),m(139.7,5.1,2,()=>{t.wall(-.12,17.3,0,3.5,0,"#c0a884",[[7.4,0,9.6,2.7]],.4),r(8.6,3.56,-.12,17.5,.14,.5,vr,wt),t.blocks(0,7.1,0,.9,0,"#8a867c",[],{w:1.6,h:.45,out:.08}),t.blocks(9.9,17.3,0,.9,0,"#8a867c",[],{w:1.6,h:.45,out:.08}),i.trim([7.4,0,9.6,2.7],.03,.22,vr);for(let w=0;w<=16;w++)s.rod([7.45+w*.13,.05,-.15],[7.45+w*.13,2.65,-.15],.014,"#26231f",F.metal,4);for(let w of[.3,1.4,2.4])r(8.5,w,-.15,2.2,.05,.03,"#26231f",F.metal)}),s.when(),xa(s,t,L);for(let[w,M,d]of[[58.7,62.4,31],[92.9,95.8,25]])m(M,d,2,()=>f(0,M-w,14+4*G(w),9,x(w,1),{sh:"#40543f"}));for(let[w,M,d]of[[58.2,61.6,-31],[93,96,-25],[193.3,194.7,-29]])m(w,d,0,()=>f(0,M-w,13+4*G(w),9,x(w,2),{sh:"#40543f"}));let S=[[6,14,16,9,.95,2],[31,40,20,10,2.1,2],[44,50,14,8,2.1,2],[72,82,18,11,1.35,2],[104,113,20,10,1.75,2],[160,170,22,12,1.95,2],[178,188,30,10,1.95,2],[8,17,-13,9,1.2,0],[36,47,-12,11,1,0],[70,79,-15,9,1.65,0],[104,113,-11,10,2.6,0],[137,146,-14,9,1.95,0],[163,173,-13,11,5.3,0],[178,188,-19,9,5.3,0],[200,212,-14,12,4,0]];for(let[w,M,d,b,A,u]of S)s.when(-9,A+b/30*.4+.1,9),m(u?M:w,d,u,()=>f(0,M-w,b,8,x(w,d),{roof:G(w,d)<.5?"#9a6248":ba,bay:2.8}));s.when(-9,5.72,9),m(254.7,5.15,2,()=>{f(0,26.3,14,38,"#b8a890",{bay:3.7,fl:4.4,door:-1,wh:2,tr:"#9a948a",bare:1})}),m(254.7,43.15,1,()=>{f(0,38,14,8,"#b8a890",{bay:4.2,fl:4.4,door:5,wh:2,tr:"#9a948a",only:1});for(let[w,M,d]of[[17,2.6,"#8a8272"],[30.5,2,"#8a8272"]])r(w,.22,.36,M,.44,.5,d,wt)}),m(228.4,5.15,3,()=>f(0,38,14,8,"#b8a890",{bay:4.2,fl:4.4,door:-1,wh:2,tr:"#9a948a",only:1}));for(let w=0;w<78;w++){let M=G(w,11)<.5,d=4+G(w,12)*215,b=M?8+G(w,13)*44:-8-G(w,13)*22,A=Ye.find(a=>{let l=a.up?a.X-a.W:a.X;return d>l-2&&d<l+a.W+2&&a.up===(M?1:0)}),u=A?(A.fb??A.b)-.05:M&&d>190?2.3:6;S.some(a=>d>a[0]-2&&d<a[1]+2&&Math.abs(b-a[2]-(M?4:-4))<8)||(s.when(-9,u,0),L(d,b,1.2+.9*G(w,14),w))}for(let w of Ye){if(w.n===11)continue;let M=w.up?w.X-w.W:w.X,d=w.b,b=M+w.W,A=w.Z,u=w.up?1:-1;if(s.when(-9,d-.1+.03,9),G(w.n,3)<.75){r((M+b)/2,1.5/2,A+u*2.4,w.W-1,1.5,.45,"#8f8674",F.block);for(let g=0;g<7;g++)i.plant(M+2+g*w.W/7.5,1.5-.05,A+u*2.4,1.1,G(g,w.n),G(g,w.n)<.5?"#a83a3a":void 0)}w.n;for(let c=0;c<3;c++){let g=A+u*(5+c*3.2);s.when(-9,d-.02,0),r((M+b)/2,.09,g,w.W-5,.18,.9,"#4a3826",F.cloth);for(let _=0;_<8;_++){let y=M+3.2+_*(w.W-6.4)/7;c===2?(s.rod([y,0,g],[y+.05,1.9,g],.03,"#7a5a38",F.wood,5),i.plant(y,.9,g,1.25,G(_,c,w.n),"#5a3a5a")):i.plant(y,.12,g,.9+.3*G(_,c),G(_,c,w.n+1),c?"#c8b060":void 0)}if(c===2)for(let _ of[1.1,1.75])s.rod([M+3,_,g],[b-3,_,g],.02,"#7a5a38",F.wood,4)}let a=.12+.0026*M,l=d+.06;s.when(a,l,0);for(let[c,g]of[[M+.3,.2],[(M+b)/2,.2],[b-.3,.2],[M+.3,9],[b-.3,9]]){let _=A+u*g;s.rod([c,0,_],[c+.03,1.15,_],.035,"#7a5a38",F.wood,5),s.sheet((y,T)=>[c+y*.3,1.13-T*.2,_+.03*Math.sin(y*6)],4,2,"#b0442e",F.cloth,{aux:y=>y*.4})}for(let[c,g,_,y]of[[M+.3,.2,b-.3,.2],[M+.3,.2,M+.3,9],[b-.3,.2,b-.3,9]])s.rod([c,.95,A+u*g],[_,.95,A+u*y],.01,"#e6dcc0",F.cloth,4)}for(let w of Ye){let M=w.fb??w.b,d=w.up?w.X-w.W:w.X,b=w.up?-1:1,A=w.Z+b*1.25,u=w.Z+b*.45,a=w.H,l=M+a/30;s.when(M+.02,l+a/60+.07,9);let c=Math.round(w.W/3.2);for(let T=0;T<=c;T++){let p=d+.3+T*(w.W-.6)/c;if(s.rod([p,0,A],[p+.05,a+1.2,A],.065,"#8a6a44",F.wood,6),T<c)for(let E=2.1+1.9*(T%2);E<a;E+=3.8){let C=d+.3+(T+1)*(w.W-.6)/c;s.rod([p,E-1.9,A],[C,E,A],.045,"#7a5c3a",F.wood,5)}}for(let T=3.9;T<a+1;T+=1.95){for(let p=0;p<c;p++){let E=d+.3+(p+.5)*(w.W-.6)/c;T<5.2&&w.doors.some(C=>C.main&&Math.abs(Ut(w,C.x,0)[0]-E)<2.2)||r(E,T,(A+u)/2+b*0,(w.W-.6)/c-.03,.05,.85,"#a88656",F.wood,{ao:[1,.5]})}s.rod([d,T-.12,A],[d+w.W,T-.12,A],.045,"#7a5c3a",F.wood,5)}let g=da(w),_=ua(w).mast,y=s.cur;s.when(_[0],_[1],0,0,[g,0,A+b*.1]),s.rod([g,0,A+b*.1],[g,a+3.4,A+b*.1],.13,"#7a5a38",F.wood,8),s.rod([g,a+2.2,A],[g-1.9,a+3.5,A+b*fa],.09,"#7a5a38",F.wood,6),s.rod([g+.16,a+3.2,A+b*.1],[g+.16,.3,A+b*.1],.024,"#d9c48f",F.cloth,4),s.when(...y),r(g+.9,.25,A+b*.5,.9,.5,.5,vr,wt);{let T=w.doors.filter(C=>C.main).map(C=>Ut(w,C.x,0)[0]),p=C=>Math.min(...T.map(P=>Math.abs(C-P)-3.1),Math.abs(C-g+.3)-3.5,0),E=Array.from({length:40},(C,P)=>d+4+(w.W-10)*P/39).reduce((C,P)=>p(P)>p(C)+.01?P:C);for(let C=0;C<3;C++)for(let P=0;P<4-C;P++)r(E+(P-(3-C)/2)*.84,.18+.36*C,A+b*(.48+.05*(G(P,C,w.n)-.5)),.8-.06*G(P,C),.36,.45,"#b9b3a4",wt,{rot:[0,.1*(G(P,4,C)-.5),0]})}}let R=(w,M,d,b,A,u,a)=>{s.when(7.5,7.99,3);let l=b+A*u,c="#2e2823";for(let g=0;g<d.length-1;g++){let _=d[g],y=d[g+1]-.35,T=(p,E,C)=>[p,E,C];s.quad([T(w,_,l),T(M,_,l),T(M,y,l),T(w,y,l)],[0,0,-A],a[g%a.length],Mn,[.9,.7,.35,.5],G(g,w));for(let p of[w,(w+M)/2+G(g,w)*2,M])s.quad([T(p,_,b+A*.5),T(p,_,l),T(p,y,l),T(p,y,b+A*.5)],[p===w?1:-1,0,0],c,Mn,[.8,.8,.4,.4],.3);for(let p=0;p<9;p++){let E=w+(M-w)*(p+.5)/9,C=u*(.25+.7*G(p,g,w));r(E,y+.17,l-A*C/2,(M-w)/9-.05,.3,C,g%2?"#6a5c4c":"#5a4c40",wt)}for(let p=0;p<5;p++){let E=w+.6+(M-w-1.2)*p/4,C=G(p,g,9);s.rod([E,y-.1,l],[E+(C-.5)*1.6,y-.2-2.4*C*C,b+A*(.7+2*C)],.09,"#1e1814",F.wood,6)}}for(let g=0;g<7;g++){let _=w+(M-w)*(g+.5)/7,y=d[d.length-1];s.rod([_,y-.3,l],[_+.5*(G(g,4)-.5),y+.9+.8*G(g,5),b+A*1],.08,"#1e1814",F.wood,6)}s.when()};R(229,241.5,[8.9,15,21],5.5,1,5.5,["#8a9a96","#a08a6c"]),R(203,218.5,[7.6,15.2,22.8],-4.9,-1,5.5,["#7a4a3c","#a89a72"]),R(137,147,[7.2,16.5],-5.1,-1,4.5,["#a8905a"]);let I=(w,M,d,b,A,u)=>{for(let a=0;a<A;a++){let l=G(a,w)*6.283,c=Math.sqrt(G(a,M,1)),g=w+Math.cos(l)*c*d/2,_=M+Math.sin(l)*c*b/2,y=1-c,T=.9*y*Math.min(d,b)*.42,p=.16+.34*G(a,7,w);r(g,T+p*.3,_,p*1.5,p*.8,p,u[a%u.length],a%4?wt:F.brick,{rot:[G(a,1)*1.2-.6,l,G(a,2)*1.2-.6]})}s.sheet((a,l)=>{let c=a*6.283;return[w+Math.cos(c)*l*d*.56,.03+.55*Math.min(d,b)*.42*(1-l)**1.3,M+Math.sin(c)*l*b*.56]},18,5,"#a89e8c",wt,{seed:.3,side:-1});for(let a=0;a<5;a++){let l=G(a,w,5)*6.283;s.rod([w-Math.cos(l)*d*.3,.25,M-Math.sin(l)*b*.25],[w+Math.cos(l)*d*.35,.5+.9*G(a,M),M+Math.sin(l)*b*.3],.07,"#2a211a",F.wood,6)}};s.when(7.52,7.93,0),I(214,-3.3,4.6,2,120,["#a3503c","#cfc2a8","#8f8574","#b8aa90"]),I(202,-3.4,3.8,1.9,90,["#a3503c","#cfc2a8","#8f8574"]),I(233,3.9,5.2,2.1,130,["#dcb27a","#cfc2a8","#8f8574","#b39a74"]),I(247,4,3.4,1.5,60,["#dcb27a","#cfc2a8","#8f8574"]),I(142,-3.5,4.6,1.9,100,["#b5a892","#cfc2a8","#8f8574"]),s.when(7.515,7.95,0);for(let w=0;w<260;w++){let M=[[214,-3.2],[203,-3.3],[233,3.6],[246,3.7],[142,-3.3]][w%5],d=G(w,31)*6.283,b=1.6+4.2*G(w,32)**1.6,A=M[0]+Math.cos(d)*b*1.3,u=M[1]+Math.sin(d)*b*.75,a=.05+.13*G(w,8)**2;Math.abs(u)<4.3&&r(A,a*.35,u,a*1.6,a*.8,a*1.2,["#b0a590","#a3503c","#cfc2a8","#8f8574"][w%4],wt,{rot:[.3*G(w,2),w,.3*G(w,3)]})}s.when(7.5,7.97,0);for(let[w,M,d,b,A]of[[18,8.3,1.45,3,[0,1,5,6]],[11,9.9,1.5,3.1,[0,1,5,6]],[18,2,1.4,2.5,[1,5]],[9,10.6,1.5,3.1,[7,8,9,10]],[14,5.9,1.25,2.4,[7,8,9,10]],[12,8,1.35,2.7,[0,4]]]){let u=Ye.find(c=>c.n===w),a=yr[w],l=a.xs??Array.from({length:a.n},(c,g)=>u.W*(g+.5)/a.n);for(let c of A)m(...Ut(u,l[c],-.02),u.up?2:0,()=>{for(let g=0;g<6;g++)G(c,g,w)>.12&&r((G(c,g)-.5)*.14,M+.2+g*(b-.3)/6,M<3?.3:.08,d+.35,(b-.3)/6-.07,.04,["#a88a60","#8f744e","#b89a70"][g%3],F.wood,{rot:[0,0,(G(g,c,3)-.5)*.1]})})}for(let[w,M,d]of[[18,0,26.2],[11,0,26.3],[12,1,16]]){let b=Ye.find(T=>T.n===w),A=b.up?-1:1,u=b.H,a=b.up?b.X-d:b.X+M,l=d-M,c=b.Z+A*1.25,g=b.Z+A*.45,_=Math.round(l/3.2),y=(T,p=0)=>s.when(7.765+T/180,7.985-T/200,p);for(let T=0;T<=_;T++){let p=a+.3+T*(l-.6)/_;for(let E=0;E<u+1;E+=3.9)if(y(E),s.rod([p,E,c],[p,Math.min(u+1.1,E+3.9),c],.055,"#8f7a58",F.wood,6),T<_){let C=a+.3+(T+1)*(l-.6)/_;s.rod([p,E+.1,c],[C,Math.min(u,E+2),c],.035,"#7a6a4c",F.wood,5)}}for(let T=3.9;T<u+1;T+=1.95){y(T);for(let p=0;p<_;p++){let E=a+.3+(p+.5)*(l-.6)/_;T<5.2&&b.doors.some(C=>C.main&&Math.abs(Ut(b,C.x,0)[0]-E)<2.2)||r(E,T,(c+g)/2,(l-.6)/_-.03,.05,.85,"#a88f64",F.wood,{ao:[1,.5]})}s.rod([a,T+.95,c],[a+l,T+.95,c],.035,"#7a6a4c",F.wood,5)}}s.when();for(let[w,[M,d]]of[[2,0],[1,3],[4,1],[3,2],[6,0],[5,3],[6,3],[7,0],[8,1],[7,3],[8,5],[12,0],[14,0],[9,1],[14,5],[9,4],[18,1],[18,4],[11,0],[11,4]].entries()){let b=Ye.find(g=>g.n===M),A=yr[M],u=A.xs??Array.from({length:A.n},(g,_)=>b.W*(_+.5)/A.n),[a,l]=Ut(b,(u[d]+u[d+1])/2,-.12),c=b.up;s.when(6.3+.02*w,99,0),m(a,l,c?2:0,()=>{s.rod([0,4.3+.5,-.3],[0,4.3+.5,1.05],.022,"#22201e",F.metal,6),s.rod([0,4.3-.19,-.3],[0,4.3+.47,.8],.015,"#22201e",F.metal,5);for(let _=0;_<5;_++)s.rod([0,4.3+.25+.16*Math.sin(_*1.3),.25+.16*Math.cos(_*1.3)],[0,4.3+.25+.16*Math.sin(_*1.3+1.3),.25+.16*Math.cos(_*1.3+1.3)],.011,"#22201e",F.metal,4);r(0,4.3+.42,1.02,.34,.05,.34,"#1c1a19",F.metal),r(0,4.3+.5,1.02,.2,.12,.2,"#1c1a19",F.metal),r(0,4.3-.14,1.02,.2,.04,.2,"#1c1a19",F.metal);for(let[_,y]of[[1,1],[1,-1],[-1,1],[-1,-1]])s.rod([_*.14,4.3+.4,1.02+y*.14],[_*.085,4.3-.13,1.02+y*.085],.01,"#1c1a19",F.metal,4);o(0,4.3+.12,1.02,"lantern",6.32+.02*w,99)})}s.when(8.2,99,3),m(174,5,2,()=>{for(let[w,M]of[[-1.5,["#efe9dc","#c0281f"]],[0,["#3a7a4a","#efe9dc","#b8332a"]],[1.5,["#2f4f9a","#e0b840"]]])s.rod([w,8.67,-.05],[w,12.1,2.6],.03,"#8a7a5a",F.metal,6),s.sheet((d,b)=>[w+(d-.5)*.15,11.9-b*1.5-.5*d,2.4-d*1+.06*Math.sin(b*7)],9,7,"#fff",F.cloth,{paint:(d,b)=>M.length===3?M[Math.min(2,d*3|0)]:M[0]==="#efe9dc"?Math.abs(d-.5)<.12||Math.abs(b-.5)<.1?M[1]:M[0]:Math.hypot(d-.5,b-.5)<.3&&Math.hypot(d-.5,b-.5)>.18?M[1]:M[0],aux:(d,b)=>b*.4})});for(let w of[8.5,18.5,60,122,155.5,192,223,226])for(let M of[0,1]){if(G(w,M)<.35)continue;let d=M?4.3:-4.05;Ye.some(b=>b.doors.some(A=>A.main&&b.up===M&&Math.abs(Ut(b,A.x,0)[0]-w)<2.4))||(s.when(8.1,99,0),m(w,d,0,()=>{r(0,.28,0,.62,.56,.62,"#8a5238",wt),i.plant(0,.5,0,2.3,w*7+M,void 0)}))}s.when(8.1,99,0);for(let[w,M]of[[46,0],[115,1],[180,1],[215,0],[249,1]])m(w-1.9,M?3.9:-3.5,M?2:0,()=>{r(0,.75,0,.62,1.3,.05,"#5a1f26",F.metal),r(0,1,.03,.5,.5,.01,"#e8e0cc",wt);for(let d=0;d<5;d++)r(0,.62-d*.07,.03,.42,.025,.01,"#e8dcc4",wt);r(0,.06,0,.6,.06,.4,"#2a2724",F.metal)});s.when();function L(w,M,d,b){let A=tt(b*77+5);s.rod([w,0,M],[w+.15,2.2*d,M],.11*d,"#4a3a2c",F.wood,7);for(let l=0;l<4;l++){let c=l*1.6+A();s.rod([w+.1,1.7*d,M],[w+Math.cos(c)*d*.9,2.9*d,M+Math.sin(c)*d*.9],.05*d,"#4a3a2c",F.wood,5)}let a=b%3===0;for(let l=0;l<260;l++){let c=A()*6.283,g=Math.acos(2*A()-1),_=(.8+.5*A())*d,y=w+Math.cos(c)*Math.sin(g)*_*1.15,T=3.1*d+Math.cos(g)*_*.9,p=M+Math.sin(c)*Math.sin(g)*_*1.1,E=.2+.2*A(),C=A()*6.283,P=Math.cos(C)*E,v=Math.sin(C)*E,D=a&&A()<.07;s.quad([[y-P,T,p-v],[y+v*.5,T-E*.4,p-P*.5],[y+P,T+.05,p+v],[y-v*.5,T+E*.4,p+P*.5]],[Math.cos(c)*Math.sin(g),Math.cos(g)*.7+.35,Math.sin(c)*Math.sin(g)],D?"#d8862a":["#3d4a28","#52602f","#2d3a22","#6a7338","#7a8a5a"][A()*5|0],F.cloth,Array(4).fill(.5+.5*(Math.cos(g)*.5+.5)),A(),0)}}}var va=[["Palazzo Lazzaro Grimaldi",0,0,[3651,-971,3552,-1241,3364,-1182,3410,-1033,3449,-1049,3500,-918]],["Palazzo Gentile",0,0,[3438,-707,3409,-868,3156,-831,3164,-689]],["Chiesa di Santa Maria Maddalena",0,0,[849,-818,920,-850,935,-818,1141,-903,1131,-937,1223,-973,1232,-1024,1227,-1044,1214,-1057,1195,-1064,1170,-1064,1157,-1058,1149,-1090,1124,-1095,865,-996,836,-968,826,-945,834,-926,810,-916]],["Palazzo Clemente della Rovere",0,0,[-1596,-511,-1756,-557,-1759,-486,-1485,-386,-1442,-550,-1437,-593,-1299,-566,-1257,-803,-1345,-821,-1339,-851,-1250,-843,-1228,-1047,-1401,-1082,-1422,-1092,-1454,-870,-1468,-870,-1480,-786,-1526,-574,-1577,-591]],["Museo d'arte orientale Edoardo Chiossone",0,0,[-836,1121,-765,994,-1111,804,-1180,931]],["Chiesa di San Filippo Neri",0,35.98,[5050,1057,5023,941,4780,996,4803,1113]],["Chiesa di San Siro",0,0,[3967,-164,3756,-286,3572,-366,3580,-391,3520,-418,3470,-290,3386,-325,3360,-330,3323,-306,3315,-287,3319,-254,3341,-228,3481,-163,3443,-71,3700,40,3713,10,3879,84]],["Palazzo di Paolo Giustiniani e di Agostino De Franchi",7,0,[2659,-972,2664,-1241,2513,-1228,2508,-982]],["Palazzo De Franchi - Rebisso - Piaggio",7,0,[2461,-795,2474,-934,2353,-952,2319,-831]],["",7,0,[393,2080,430,2265,572,2236,515,1955,318,1994,337,2091]],["",8,0,[401,903,457,1189,644,1143,517,887]],["",8,0,[503,1887,443,1603,298,1633,358,1918]],["",7,0,[741,1481,718,1374,631,1393,624,1362,714,1343,691,1233,480,1277,532,1525]],["",7,0,[818,2185,761,1905,621,1934,678,2213]],["",6,0,[777,1833,718,1549,546,1584,604,1869]],["",2,0,[-1406,525,-1449,603,-1334,666,-1307,617,-1322,609,-1307,580]],["",0,0,[-578,-634,-397,-557,-334,-643,-395,-670,-410,-653,-537,-707]],["",4,0,[2452,-331,2242,-335,2242,-208,2446,-201]],["",0,0,[967,-834,935,-818,920,-850,849,-818,951,-571,1251,-679,1196,-887,1244,-896,1237,-979,1131,-937,1141,-903,1121,-895,1173,-746,1033,-689]],["",0,0,[658,-625,718,-528,708,-475,882,-477,880,-522,900,-524,844,-657,812,-709]],["Palazzo Gio Carlo Brignole",0,0,[2880,-269,2643,-309,2594,-19,2692,-3,2693,-13,2774,-1,2773,11,2831,21]],["",0,0,[-278,-715,-214,-793,-389,-945,-478,-805]],["",3,0,[1257,-546,1251,-660,977,-559,974,-548]],["",4,0,[1547,-404,1553,-592,1293,-609,1305,-425]],["",7,0,[4281,-1016,4338,-1e3,4390,-1149,4340,-1182]],["",5,0,[3269,-204,3337,-392,3237,-428,3168,-238]],["Palazzo Lomellini Doria Lamba",0,0,[4777,1488,4740,1232,4341,1262,4413,1491]],["Palazzo Raggio",5,0,[3857,1710,3706,1982,3892,2086,4063,1835]],["",10,0,[1419,2447,1365,2175,1147,2218,1201,2490]],["",4,0,[828,1298,945,1218,800,1040,702,1107]],["",5,0,[1943,1372,2011,1365,2016,1418,2103,1409,2101,1385,2111,1384,2095,1221,1928,1235]],["",9,0,[2510,2178,2530,2173,2646,1980,2633,1968,2644,1954,2575,1866,2537,1834,2438,1941,2499,2169]],["",8,0,[1032,1682,812,1725,909,2212,1124,2169,1113,2103,1154,2097,1137,2e3,1095,2008]],["",5,0,[2743,1271,2658,1173,2552,1258,2636,1365]],["Scuola Elementare di Stato Giovanni Daneo",5,0,[2301,1181,2441,1161,2432,1097,2494,1087,2507,1152,2600,1136,2602,1157,2649,1145,2637,1073,2735,1061,2728,946,2285,1012]],["",7,0,[1185,1741,1324,1654,1141,1372,1006,1464]],["",8,0,[-159,2108,-141,2100,-83,1864,-190,1834,-265,2080]],["",5,0,[927,1480,856,1400,781,1404,788,1500,855,1495]],["",5,0,[2910,1789,2828,1734,2724,1911,2682,1886,2671,1899,2647,1874,2630,1877,2610,1907,2641,1945,2655,1945,2749,2014]],["",7,0,[1385,2048,1479,1985,1441,1896,1418,1912,1399,1882,1429,1862,1351,1746,1235,1823]],["Chiesa di San Pancrazio",0,0,[4431,-520,4565,-523,4562,-611,4415,-618,4398,-606,4388,-564,4394,-544]],['Palazzo Giacomo Spinola "dei Marmi"',0,0,[-788,-668,-1005,-749,-1040,-654,-1002,-647,-1037,-553,-876,-492]],["",5,0,[2436,1555,2361,1476,2282,1547,2346,1641]],["Ascensore di Castelletto",4,0,[1563,1475,1577,1436,1550,1357,1468,1384,1493,1473,1519,1489]],["",6,0,[-372,1985,-356,1770,-338,1771,-327,1620,-396,1615,-395,1593,-469,1587,-482,1756,-462,1758,-479,1977]],["",7,0,[-1026,2244,-1061,2085,-1120,2096,-1133,2044,-1048,1975,-1025,2004,-935,1948,-967,1904,-897,1861,-933,1812,-1167,2017,-1220,2010,-1224,2020,-1157,2268]],["",5,0,[-740,1714,-714,1713,-696,1734,-647,1692,-648,1653,-571,1659,-558,1516,-670,1507,-857,1671,-785,1753]],["",0,0,[696,882,655,939,698,1010,806,1030,909,1037,903,892,751,897,741,883]],["",3,0,[2405,1818,2467,1807,2519,1753,2466,1697,2484,1677,2443,1626,2372,1697]],["Palazzo dei Fattinanti",6,0,[2059,-983,2105,-1141,1945,-1100,1964,-998]],["Palazzo Cosma Centurione",0,35.67,[5013,744,4669,718,4712,883,5008,876]],["Palazzo Cipriano Pallavicini",0,33.14,[4872,-228,4704,-195,4683,34,4821,61]],["Palazzo Luciano Spinola di Luccoli",0,0,[-1066,141,-1004,155,-1037,291,-824,343,-804,269,-934,240,-926,204,-1003,186,-963,-2,-818,32,-762,-184,-976,-234]],["Palazzo Spinola-Celesia",5,0,[-1117,-535,-1249,-574,-1298,-346,-1156,-324]],["Palazzo Tomaso Spinola",0,0,[-985,-492,-1117,-535,-1156,-324,-1012,-302]],["Palazzo Spinola di Luccoli-Cervetto",6,0,[-852,-447,-985,-492,-1012,-302,-874,-280]],["Palazzo Giorgio Spinola",7,0,[-1055,96,-976,-234,-1303,-291,-1259,-41,-1166,-44,-1156,-97,-1208,-105,-1203,-157,-1070,-135,-1126,79]],["Palazzo Negrone",4.5,0,[-262,46,-555,-258,-729,-87,-674,-36,-619,-90,-561,-31,-613,22,-513,123,-423,34,-339,116]],["Palazzo Paolo Battista e Nicol\xF2 Interiano",4,0,[-404,174,-204,391,-91,287,-132,248,-100,214,-262,46]],["Palazzo Bartolomeo Lomellini",4,0,[4613,2027,4470,1775,4189,1885,4293,2149]],["Palazzo Giacomo Lomellini",0,0,[4980,1862,4852,1632,4733,1629,4558,1805,4685,2033,4766,1991]],["Palazzo Gio Battista Centurione",0,0,[4579,207,4724,239,4728,215,4739,214,4766,74,4545,42]],["Palazzo Giorgio Centurione",8,0,[4500,157,4446,176,4368,188,4399,417,4548,395]],["Palazzo Nicol\xF2 Spinola di San Luca",0,0,[3889,-672,3884,-686,3965,-706,3944,-799,3850,-775,3839,-806,3777,-789,3828,-652]],["",0,0,[3956,-1102,3840,-1e3,3796,-1050,3763,-1038,3699,-995,3777,-789,3839,-806,3813,-874,3953,-941,3947,-974,4015,-1046]],["",7,0,[4142,-887,4188,-992,4125,-1022,4029,-854,4035,-810,4115,-787,4111,-740,4190,-753,4209,-821,4285,-800,4293,-855]],["",7,0,[4333,-1237,4424,-1315,4389,-1359,4243,-1231,4177,-1159,4259,-1129]],["",5,0,[4463,-1019,4379,-1052,4360,-984,4439,-969]],["",7,0,[4534,-631,4593,-737,4461,-774,4423,-645]],["",9,0,[4593,-737,4624,-790,4477,-824,4461,-774]],["",0,0,[4360,-984,4333,-864,4400,-846,4439,-969]],["",8,0,[4517,-1076,4583,-1020,4640,-1092,4585,-1150]],["",0,0,[4624,-790,4655,-846,4749,-979,4665,-1068,4477,-824]],["",3,0,[4239,-1029,4224,-981,4188,-992,4142,-887,4293,-855,4338,-1e3]],["",0,0,[4111,-740,4121,-628,4264,-655,4285,-800,4209,-821,4190,-753]],["",4,0,[3959,-738,4028,-751,4020,-786,3953,-941,3813,-874,3850,-775,3944,-799]],["",9,0,[3763,-1038,3755,-1065,3820,-1102,3805,-1119,3868,-1163,3910,-1216,3750,-1457,3554,-1379,3699,-995]],["",8,0,[4580,-255,4579,-312,4645,-317,4632,-494,4383,-503,4386,-327,4454,-326,4457,-253]],["",7,0,[4797,-304,4862,-359,4848,-392,4796,-412,4800,-433,4736,-444,4736,-434,4657,-434,4662,-320,4675,-239,4802,-277]],["",0,28.43,[4938,8,4956,-41,4977,-34,4989,-64,5034,-49,5109,-271,5005,-354,4899,-228,4853,-27]],["",0,19.12,[4831,367,4909,360,4908,330,4839,313]],["",0,23.87,[4938,8,4892,-13,4873,55,4918,65]],["",0,13.84,[4845,486,4903,491,4907,408,4848,408]],["",0,22.72,[4809,483,4845,486,4848,408,4814,409]],["",0,30.58,[4647,596,4661,659,4967,692,4958,538,4813,519,4818,606]],["",0,34.18,[4932,1300,4923,1225,4895,1092,4803,1113,4809,1148,4799,1150,4838,1331]],["",5,0,[4198,10,4338,46,4430,5,4368,-46,4308,-82,4271,-32,4235,-55]],["",0,31.01,[4809,483,4814,409,4781,409,4785,367,4831,367,4839,313,4589,248,4627,466]],["",7,0,[4457,-253,4454,-326,4386,-327,4388,-179,4505,-168,4504,-253]],["",7,0,[4802,-277,4860,-300,4955,-384,4800,-433,4796,-412,4848,-392,4862,-359,4797,-304]],["",0,35.09,[4724,239,5013,315,5024,250,4992,242,5016,123,4766,74,4739,214,4728,215]],["",0,28.19,[5013,315,5073,329,5091,242,5074,236,5095,139,5016,123,4992,242,5024,250]],["",5.5,0,[4662,-320,4579,-312,4580,-255,4538,-253,4539,-170,4600,-175,4665,-236,4675,-239]],["",0,0,[4281,432,4268,325,4250,328,4257,421,4247,424,4259,497,4269,505,4405,468,4399,417]],["",0,0,[4725,1192,4694,1042,4479,1068,4478,1042,4303,1062,4308,1087,4337,1085,4339,1099,4480,1083,4482,1178,4594,1172,4596,1209]],["Palazzo Lomellini-Dodero",7,0,[4657,900,4609,729,4325,803,4104,841,4188,975,4312,954,4295,884,4343,871,4356,940]],["",7,0,[4176,-167,4147,-204,4081,-115,4115,-93,4109,-84,4151,-56,4179,-98,4142,-127]],["",0,0,[4341,-346,4279,-343,4252,-397,4184,-358,4165,-382,4181,-393,4141,-434,4035,-391,4127,-283,4124,-277,4253,-173,4265,-218,4340,-186]],["",6,0,[4308,-82,4176,-167,4142,-127,4271,-32]],["",0,0,[4480,1083,4339,1099,4337,1085,4308,1087,4303,1062,4689,1021,4671,937,4219,1004,4269,1111,4287,1105,4339,1208,4483,1201]],["",5,0,[4509,500,4566,481,4548,395,4399,417,4405,468,4496,467]],["",5,0,[4169,326,4174,412,4128,415,4139,491,4150,525,4259,497,4247,424,4254,422,4249,312]],["",0,0,[4290,-504,4271,-622,4057,-575,4089,-460]],["",0,0,[4055,310,4059,370,4132,365,4132,310]],["",3,0,[4339,1208,4287,1105,4269,1111,4326,1231,4484,1217,4483,1201]],["",0,0,[4055,310,3924,311,3922,339,3974,335,3976,403,4057,398]],["",6,0,[4111,218,4113,198,4170,203,4187,119,4172,49,4024,20,3960,207]],["",0,0,[4235,314,4222,218,4080,235,4084,309,4167,311,4169,326]],["",4,0,[4372,216,4303,229,4317,319,4268,325,4281,432,4399,417]],["",6,0,[4355,-114,4360,-180,4360,-347,4341,-346,4340,-186,4265,-218,4253,-173]],["",5,0,[4165,723,4156,725,4136,601,4022,590,3920,607,4088,818,4178,803]],["",0,0,[3924,311,4084,309,4080,235,3892,229,3826,387,3914,405]],["",1,0,[4306,722,4374,706,4346,610,4144,651,4156,725,4165,723,4178,803,4318,780]],["",0,0,[4128,415,3906,434,3814,413,3783,482,3889,579,4033,568,4105,576,4110,495,4139,491]],["",6,0,[4122,1078,4084,1019,3977,1028,3932,887,3978,861,3935,800,3888,848,3772,1039,3752,1090,4060,1098]],["",4,0,[2512,-197,2512,-154,2250,-156,2250,-88,2242,-88,2242,-45,2555,-46,2570,-175,2594,-313,2452,-331,2446,-201]],["",8,0,[4123,1263,4057,1268,4054,1170,3890,1146,3888,1183,3864,1183,3863,1210,3904,1205,3908,1271,3966,1271,3963,1325,3898,1312,3892,1325,3849,1317,3848,1348,3996,1374,4142,1380]],["",0,0,[3669,1242,3718,1228,3700,1150,3708,1089,3760,986,3701,904,3664,832,3698,820,3695,768,3593,798,3649,953,3698,1037,3683,1039,3673,1139,3664,1139]],["",2,0,[2210,-376,2221,-525,2060,-553,2063,-576,1942,-583,1947,-376]],["",2,0,[4084,1019,3978,861,3932,887,3977,1028]],["",6,0,[4214,1234,4148,1107,4074,1117,4074,1241]],["",0,0,[3673,1139,3679,1073,3568,1074,3585,1140]],["",7,0,[4139,1262,4161,1391,4139,1394,4134,1491,4296,1485,4218,1255]],["",0,0,[3034,-846,2894,-856,2892,-786,2954,-781,2951,-731,2886,-740,2881,-696,3036,-679]],["",7,0,[3065,-250,3077,-307,3020,-314,3029,-364,3086,-347,3100,-412,2958,-442,2942,-365,2892,-375,2887,-290]],["",0,0,[3421,-665,3419,-546,3614,-553,3619,-570,3687,-571,3679,-464,3796,-455,3771,-598,3752,-651,3634,-641,3630,-681]],["",9,0,[3109,693,3140,705,3163,761,3216,763,3213,754,3334,754,3391,728,3364,659,3148,541,3124,582,3133,606]],["",6,0,[3451,612,3467,580,3509,604,3535,559,3588,588,3643,576,3668,550,3553,480,3124,287,3069,289,3070,374,3121,370,3121,411,3104,472,3107,483,3135,498,3167,430,3437,551,3414,595]],["",0,0,[3077,-307,3086,-347,3029,-364,3020,-314]],["",6,0,[2848,-337,2858,-458,2661,-500,2649,-383]],["",0,0,[3540,-746,3469,-741,3471,-708,3542,-717]],["",4,0,[2649,-383,2645,-350,2847,-312,2848,-337]],["",8,0,[4057,-575,3894,-530,3965,-434,4089,-460]],["",0,0,[2958,-442,2898,-455,2892,-375,2942,-365]],["",5,0,[3520,-418,3368,-439,3358,-396,3492,-340]],["",0,0,[3793,-378,3671,-415,3653,-347,3774,-296]],["",0,0,[3073,-728,3071,-845,3034,-846,3036,-725]],["",0,0,[2863,-504,2874,-579,2814,-591,2804,-515]],["",0,0,[3164,-276,3189,-348,3204,-443,3146,-456,3116,-289]],["",3,0,[3091,-160,3044,-177,3043,-157,2961,-172,2961,57,3060,81]],["",0,0,[3128,-685,3113,-841,3071,-845,3073,-728,3036,-725,3036,-679]],["",0,0,[3724,-743,3666,-935,3580,-905,3598,-795,3588,-794,3597,-726]],["",3,0,[3343,-102,3153,-149,3145,-49,3299,-17]],["",0,0,[3421,-665,3161,-648,3144,-483,3215,-481,3219,-535,3419,-546]],["",0,0,[3614,-553,3219,-535,3215,-481,3458,-464,3603,-463]],["",0,0,[3588,-794,3598,-795,3580,-905,3464,-871,3469,-741,3540,-746,3542,-717,3597,-726]],["",0,0,[3104,-458,3136,-647,2997,-643,2969,-554,3006,-549,3009,-569,3075,-559,3048,-466]],["",0,0,[2814,-591,2874,-579,2884,-658,2690,-704,2675,-536,2804,-515]],["",0,0,[2886,-740,2951,-731,2954,-781,2892,-786,2888,-759,2810,-772,2799,-714,2881,-696]],["",0,0,[3075,-559,3009,-569,3006,-549,2969,-554,2997,-643,2927,-652,2906,-492,3048,-466]],["",3,0,[3164,-145,3183,-233,3168,-238,3181,-274,3116,-289,3091,-160]],["",0,0,[3456,-100,3481,-163,3361,-216,3326,-241,3293,-170]],["",0,0,[2810,-772,2888,-759,2894,-856,2702,-871,2692,-734,2799,-714]],["",0,0,[3828,-652,3863,-555,4053,-599,4028,-751,3959,-738,3965,-706,3884,-686,3889,-672]],["",5.5,0,[3110,-865,3086,-1036,3021,-1029,3026,-985,2926,-983,2924,-1021,2867,-1020,2866,-969,2876,-967,2883,-885]],["",3,0,[2843,-1124,2772,-1119,2773,-1106,2723,-1105,2723,-1139,2778,-1136,2776,-1193,2699,-1194,2697,-1039,2849,-1046]],["",0,0,[2308,-1325,2237,-1296,2e3,-1242,2027,-1120,2168,-1158,2160,-1204,2232,-1195,2228,-1150,2343,-1133,2352,-1221]],["",6,0,[3021,-1029,3086,-1037,3058,-1283,2870,-1272,2871,-1144,2778,-1136,2723,-1139,2723,-1105,2773,-1106,2772,-1119,2843,-1124,2849,-1046,2866,-1047,2868,-1040,3020,-1047]],["",6,0,[2221,-562,2270,-804,2133,-841,2104,-578]],["",7,0,[2064,-577,2099,-849,1958,-888,1941,-584]],["",2,0,[1932,98,2059,98,2059,50,1932,51]],["",0,0,[1764,-379,1908,-374,1916,-896,1794,-926]],["",7,0,[2606,-350,2618,-498,2248,-521,2237,-391]],["",6,0,[2486,-1064,2492,-1223,2391,-1212,2374,-1076]],["",8,0,[1557,-619,1565,-788,1436,-811,1287,-827,1289,-639]],["",0,0,[1577,-399,1727,-384,1754,-938,1633,-973,1608,-842]],["",5,0,[2870,-1272,2700,-1251,2699,-1194,2776,-1193,2778,-1136,2871,-1144]],["Palazzo Jacopo Spinola",6.5,0,[2876,-967,2866,-969,2867,-1022,2698,-1023,2699,-895,2883,-885]],["",0,0,[1568,-827,1581,-905,1469,-934,1466,-919,1329,-939,1325,-953,1284,-955,1287,-863]],["",5,0,[-744,-925,-722,-1312,-955,-1373,-974,-1318,-1e3,-1322,-1012,-1296,-956,-1275,-932,-1334,-887,-1316,-902,-1268,-886,-1263,-908,-1176,-832,-1149,-867,-1042,-998,-1083,-1007,-1043,-1045,-1054,-1055,-1022]],["",0,0,[-1480,-786,-1542,-800,-1569,-665,-1509,-651]],["",0,0,[-1260,-1174,-1356,-1203,-1375,-1106,-1276,-1085]],["",0,0,[-1442,-550,-1307,-517,-1299,-566,-1437,-593]],["",0,0,[-1612,-1090,-1546,-1165,-1617,-1227,-1685,-1150]],["",0,0,[-1590,-535,-1651,-551,-1639,-574,-1702,-594,-1721,-548,-1596,-511]],["",7,0,[-1133,-834,-764,-713,-746,-878,-1086,-988,-1107,-902,-1116,-905]],["",0,0,[-1225,-1075,-1200,-1243,-1342,-1279,-1356,-1203,-1260,-1174,-1276,-1085]],["",0,0,[-1049,-1099,-1043,-1127,-991,-1110,-973,-1169,-1168,-1232,-1181,-1134]],["",0,0,[-1116,-905,-1107,-902,-1086,-988,-1196,-1024,-1212,-862,-1133,-834]],["",0,0,[-1045,-1054,-1007,-1043,-998,-1083,-1181,-1134,-1192,-1065,-1055,-1022]],["",0,0,[-1005,-749,-1194,-819,-1203,-695,-1222,-601,-1155,-584,-1135,-670,-1040,-654]],["",4,0,[2807,1403,2864,1484,2968,1401,2906,1331,2884,1347,2866,1323,2763,1411,2717,1361,2613,1448,2676,1511]],["",0,0,[3056,1093,3273,1032,3174,929,3053,981,3009,897,2894,957,2933,1033,3005,998]],["",0,0,[3501,1450,3479,1532,3494,1549,3493,1569,3645,1607,3652,1588,3695,1600,3701,1575,3510,1535,3530,1458]],["",10,0,[3695,1600,3706,1631,3683,1673,3665,1663,3525,1881,3559,1904,3731,1637,3727,1601,3716,1585,3701,1575]],["",6,0,[3219,1295,3214,1334,3165,1318,3080,1520,3210,1548,3286,1368,3326,1386,3344,1340,3271,1310]],["",6,0,[3485,1279,3559,1264,3342,833,3295,857,3281,837,3236,855,3178,831,3131,884,3340,1046,3422,1305]],["",3,0,[2822,925,2851,1037,2888,1003,2955,1086,3041,1066,3005,998,2933,1033,2894,957,2925,944,2900,903]],["",4,0,[3281,1224,3282,1174,3340,1146,3285,1048,3218,1067,3213,1267,3181,1267,3180,1291,3219,1295,3271,1310,3278,1288,3394,1327,3376,1245]],["",6,0,[3559,1349,3743,1407,3782,1397,3796,1374,3791,1344,3773,1319,3757,1317,3755,1323,3766,1330,3772,1342,3772,1360,3753,1383,3705,1369,3711,1351,3640,1332,3632,1356,3614,1351,3621,1328,3562,1314,3548,1329,3530,1334,3509,1414,3539,1423]],["",1,0,[2987,1559,2939,1481,2878,1536,2896,1587]],["",0,0,[2797,1087,2760,1138,2779,1158,2826,1123]],["",2,0,[1079,-878,967,-834,985,-795,1091,-842]],["",0,0,[2846,1148,2778,1196,2798,1224,2870,1166]],["",2,0,[2575,1866,2628,1805,2594,1773,2537,1834]],["",6,0,[539,-759,510,-818,423,-795,454,-723]],["",1,0,[2470,1385,2444,1328,2403,1345,2437,1410]],["",6,0,[812,-709,730,-840,577,-759,658,-625]],["",5,0,[3109,1526,3023,1650,3037,1663,3121,1601,3158,1537]],["",3,0,[1173,-746,1121,-895,1079,-878,1138,-732]],["",3,0,[2436,1555,2515,1481,2470,1385,2361,1476]],["",5,0,[2906,1331,2840,1260,2717,1361,2763,1411,2866,1323,2884,1347]],["",4,0,[2999,1329,3091,1262,3020,1117,2943,1192,2993,1277,2973,1291]],["",0,0,[819,-477,815,-438,915,-441,917,-525,880,-522,882,-477]],["",2,0,[2729,973,2830,952,2822,925,2871,911,2836,833,2725,867]],["",3,0,[3009,897,3053,981,3100,959,3064,855,2946,763,2917,788,2989,908]],["",2,0,[2547,1748,2602,1694,2554,1642,2569,1618,2512,1558,2443,1626]],["",6,0,[2968,1401,3026,1356,2999,1329,2973,1291,2899,1211,2840,1260]],["",0,0,[2888,1003,2797,1087,2846,1148,2870,1166,2955,1086]],["",7,0,[2602,1694,2704,1589,2758,1549,2772,1559,2864,1484,2807,1403,2676,1511,2569,1618,2554,1642]],["",0,0,[-1112,343,-994,371,-998,394,-876,419,-862,360,-843,368,-836,338,-1037,291,-1004,155,-1066,141]],["",7,0,[103,1087,127,947,-94,969,-203,1071,-159,1134,-75,1075]],["",0,0,[-632,-1081,-526,-1039,-462,-1111,-438,-1102,-400,-1167,-433,-1183,-445,-1172,-545,-1206,-533,-1260,-620,-1285]],["",0,0,[-1234,128,-1197,121,-1117,159,-1126,79,-1070,-135,-1203,-157,-1208,-105,-1156,-97,-1166,-44,-1259,-41]],["",5,0,[-1286,21,-1308,-107,-1350,-100,-1378,-250,-1494,-229,-1495,-237,-1543,-229,-1525,-129,-1456,-145,-1427,-3,-1376,-13,-1366,38]],["",0,0,[-1793,152,-1687,317,-1672,314,-1717,169,-1358,74,-1376,-13,-1427,-3,-1417,45,-1597,81]],["",0,0,[42,1671,116,1641,113,1508,88,1507,89,1381,24,1383,27,1441,-32,1447,-31,1526,25,1522]],["",6,0,[-272,1286,-146,1155,-203,1071,-362,1222]],["",0,0,[249,-275,250,-364,114,-493,59,-434,40,-449,16,-422,0,-433,-16,-421,-54,-456,-64,-443,11,-366,14,-276]],["",8,0,[243,1355,289,1344,297,1391,253,1401,280,1525,356,1508,362,1554,430,1539,354,1177,251,1190,186,1177]],["",0,0,[-54,-456,-16,-421,0,-433,16,-422,40,-449,59,-434,114,-493,-169,-770,-207,-724,-141,-649,-129,-661,-46,-570,-125,-503,-64,-443]],["",0,0,[-1576,291,-1588,223,-1565,215,-1533,349,-1635,370,-1579,452,-1564,445,-1574,423,-1453,406,-1503,198,-1236,127,-1243,67,-1275,76,-1286,21,-1366,38,-1358,74,-1717,169,-1672,314]],["",0,0,[-234,789,-60,703,-44,725,-23,712,16,799,187,676,164,649,203,623,147,504,-126,628,-151,553,-171,538,-299,603,-279,654,-293,660]],["",0,0,[-171,538,-151,553,13,473,12,395,-91,287,-204,391,-185,412,-330,554,-287,595]],["",0,0,[-370,-976,-301,-920,-269,-962,-346,-1015]],["",0,0,[-509,-813,-419,-962,-487,-991,-570,-839]],["",4,0,[-1543,-229,-1556,-301,-1731,-269,-1718,-195]],["",0,0,[-353,687,-325,754,-262,724,-293,660]],["",3,0,[-135,-200,-57,-276,-133,-360,-213,-285]],["",0,0,[-245,-492,-213,-461,-171,-499,-208,-535]],["",0,0,[-22,1182,96,1131,103,1087,-3,1079]],["",0,0,[-57,-276,-29,-304,-51,-383,-78,-411,-133,-360]],["",0,0,[62,1822,118,1810,116,1641,42,1671]],["",0,0,[-410,-653,-395,-670,-334,-643,-301,-688,-501,-773,-537,-707]],["",0,0,[-405,-991,-333,-1112,-411,-1149,-438,-1102,-462,-1111,-526,-1039]],["",0,0,[-51,1279,-78,1402,25,1401,16,1276]],["",0,0,[-185,-815,-37,-980,-154,-1093,-254,-1166,-346,-1015,-269,-962,-301,-920]],["",0,0,[-272,-646,-125,-503,-46,-570,-129,-661,-141,-649,-207,-724]],["",7,0,[354,1177,299,911,185,929,186,1177,251,1190,246,1120,291,1110,306,1185]],["",0,0,[-41,1524,-98,1507,-163,1736,-61,1765,-14,1609,33,1596,25,1522]],["Palazzo Spinola di Luccoli-Balestrino",5,0,[-293,-617,-395,-482,-213,-285,-78,-411,-171,-499,-213,-461,-245,-492,-208,-535]],["",0,0,[-559,977,-497,963,-481,1024,-425,1017,-423,939,-445,898,-526,913]],["",0,0,[121,1333,99,1165,-36,1211,-35,1279,16,1276,24,1383,89,1381,88,1507,113,1508]],["",0,0,[-629,-1041,-648,-661,-612,-639,-527,-786,-582,-813,-487,-991]],["",6,0,[-1494,-229,-1378,-250,-1350,-100,-1308,-107,-1334,-293,-1516,-347]],["",5,0,[241,-422,274,-491,303,-465,349,-548,327,-598,256,-557,166,-677,131,-653,139,-645,63,-580]],["",0,0,[1705,-992,1722,-1076,1637,-1103,1665,-1168,1617,-1198,1538,-1262,1471,-1325,1376,-1214,1491,-1172,1464,-1056]],["",0,0,[560,-802,715,-881,830,-1021,880,-1062,972,-1120,999,-1126,969,-1180,943,-1167,851,-1287,702,-1161,769,-1083,644,-946,563,-1007,530,-944,522,-910]],["",5,0,[206,-1181,116,-1085,214,-985,154,-932,280,-792,352,-812,301,-878,346,-915,351,-903,402,-940,284,-1112,399,-1210,419,-1189,453,-1223,496,-1174,537,-1213,485,-1270,510,-1297,450,-1371]],["",0,0,[383,-825,435,-844,402,-940,351,-903]],["",3,0,[1637,-1103,1722,-1076,1721,-1138,1664,-1162]],["",0,0,[256,-557,327,-598,263,-741,166,-677]],["",6,0,[1223,-1142,1196,-1289,1071,-1231,1106,-1130]],["",7,0,[1037,-1216,970,-1180,1002,-1125,1064,-1153]],["",0,0,[382,-973,441,-1012,390,-1046,359,-1010]],["",6,0,[506,-987,544,-1036,469,-1108,412,-1048]],["",0,0,[435,-844,491,-865,495,-973,441,-1012,382,-973,402,-940]],["",6,0,[1014,-1104,1106,-1130,1071,-1228,1040,-1214,1064,-1153,1002,-1125]],["",0,0,[1256,-1238,1258,-1125,1272,-1106,1464,-1056,1491,-1172,1247,-1260]],["",0,0,[453,-1223,419,-1189,399,-1210,284,-1112,344,-1029,496,-1174]],["",2,0,[1803,-1163,1777,-1269,1816,-1279,1807,-1305,1727,-1288,1755,-1163]],["",5,0,[3619,2253,3712,2103,3655,2066,3674,2036,3526,1948,3495,1991,3645,2081,3562,2218]],["",8,0,[3114,2005,3113,1943,3123,1851,3023,1828,2997,1904,2979,1983]],["",5,0,[3158,1946,3178,2129,3267,2189,3404,1961,3331,1912,3275,1998,3169,1929]],["",4,0,[3293,2207,3442,1986,3404,1961,3377,2014,3267,2189]],["",5,0,[4490,2151,4485,2156,4522,2224,4515,2229,4568,2372,4617,2537,4574,2559,4583,2597,4801,2517,4742,2256,4613,2027,4454,2088]],["",5,0,[3348,2392,3364,2308,3374,2312,3411,2255,3333,2208,3282,2291,3249,2267,3220,2323,3254,2338,3242,2364]],["",1,0,[4131,2112,4105,2154,4245,2189,4123,1873,4144,1842,4156,1796,4145,1768,4051,1745,4023,1807,4063,1835,4047,1861]],["",0,0,[4845,2222,4874,2322,4897,2374,4948,2405,5177,2342,5164,2297,5040,1981,4923,2036,4934,2072,4907,2081,4922,2127,4992,2101,5009,2142,5e3,2146,5012,2213,4982,2222,4979,2211,4968,2214,4955,2163,4841,2192]],["",6,0,[3826,2194,3998,2243,4004,2220,4071,2237,4075,2260,4118,2274,4145,2263,4163,2273,4163,2290,4188,2352,4234,2336,4203,2256,4188,2242,3879,2161,3864,2161,3839,2185,3792,2157,3757,2225,3802,2249]],["",3,0,[1989,1230,1984,1167,1921,1174,1928,1235]],["",0,0,[4903,2085,4870,1993,4808,2030,4843,2102]],["",4,0,[4293,2149,4392,2398,4490,2360,4391,2112]],["",4,0,[3017,2131,3017,2041,2923,2022,2901,2132]],["",2,0,[4023,1807,4037,1783,3909,1706,3894,1730]],["",0,0,[2700,2219,2741,2154,2702,2137,2660,2201]],["",4,0,[2951,1801,2908,1875,2997,1904,3023,1828]],["",6,0,[3275,1998,3331,1912,3228,1842,3170,1928]],["",2,0,[3777,2353,3816,2333,3829,2361,3841,2357,3857,2390,3891,2346,3796,2275,3748,2331]],["",4,0,[2125,1231,2118,1154,1984,1167,1989,1230,2095,1221,2096,1234]],["",5,0,[4872,2184,4843,2102,4808,2030,4792,2040,4766,1991,4685,2033,4783,2202]],["",1,0,[3123,1851,3132,1805,3117,1781,3165,1658,3127,1644,3033,1749,3037,1768,3023,1828]],["",7,0,[1316,2131,1300,2049,1249,2059,1221,1918,1085,1945,1095,2008,1137,2e3,1154,2097,1113,2103,1124,2169]],["",5,0,[-1167,2017,-933,1812,-897,1861,-871,1855,-872,1803,-928,1738,-1220,2010]],["",4,0,[-652,2149,-648,2049,-605,2052,-571,1659,-648,1653,-647,1692,-696,1734,-702,1826,-736,1824,-746,1962,-705,1964,-708,2009,-736,2007,-745,2139]],["",0,0,[108,2315,105,2351,157,2331,137,2228,117,2033,76,2030,-47,2036,-45,2128,56,2121,57,2161,86,2166,84,2207,36,2195,-2,2277]],["",0,0,[873,1586,855,1495,788,1500,795,1588]],["",5,0,[-1002,2034,-914,1977,-935,1948,-1025,2004]],["",3,0,[1564,2254,1507,2076,1429,2101,1486,2279]],["",0,0,[-449,2071,-444,2e3,-523,1994,-528,2066]],["",0,0,[217,1486,188,1336,152,1347,153,1497]],["",2,0,[-1052,2306,-959,2314,-976,2259,-1026,2244,-1057,2250]],["",1,0,[-618,2198,-605,2052,-648,2049,-657,2194]],["",0,0,[193,1792,192,1751,281,1746,275,1541,149,1548,156,1794]],["",4,0,[802,1688,936,1674,932,1643,887,1654,873,1586,795,1588]],["",1,0,[1048,1265,912,1369,1006,1464,1141,1372]],["",0,0,[117,2033,114,1883,-12,1877,-11,1972,70,1974,76,2030]],["",0,0,[-558,1516,-541,1501,-595,1441,-670,1507]],["",6,0,[-658,2200,-652,2149,-745,2139,-748,2196]],["",0,0,[-108,2157,-117,2187,-128,2185,-145,2229,-2,2277,36,2195]],["",5,0,[-589,2323,-572,2204,-657,2194,-658,2200,-711,2197,-722,2312]],["",0,0,[-540,2065,-547,2152,-531,2153,-535,2197,-459,2203,-449,2071]],["",0,0,[-822,1807,-817,1768,-803,1769,-785,1753,-857,1671,-928,1738,-872,1803]],["",8,0,[321,2260,266,2130,255,2014,154,2019,161,2190,185,2302,265,2268,271,2280]],["",4,0,[1023,1619,927,1480,855,1495,887,1654]],["",1,0,[702,-1161,661,-1123,702,-1079,656,-1027,610,-1061,563,-1007,644,-946,769,-1083]],["",1,0,[544,-1036,581,-1075,546,-1111,617,-1178,643,-1160,674,-1184,615,-1246,469,-1108]],["",5,0,[2841,2165,2843,2239,3029,2235,3031,2271,3016,2270,3020,2305,2995,2308,2999,2355,3021,2357,3020,2379,3134,2375,3136,2311,3114,2153]],["",5,0,[3108,2128,3114,2005,3018,1986,3017,2131]],["",0,0,[4141,-434,4114,-466,3986,-438,4035,-391]],["Palazzo Albini",0,0,[1828,1397,1819,869,1932,867,1930,761,1534,769,1532,670,1250,676,1262,1303,1645,1295,1647,1401]],["",0,34.79,[5027,-15,4956,-41,4918,65,4994,79]],["",0,0,[4915,1916,4933,1961,5010,1929,4989,1867]],["",0,0,[-1361,-1181,-1417,-1188,-1424,-1148,-1374,-1134]],["",0,0,[-869,2033,-959,2038,-959,2130,-867,2126]],["",0,0,[-855,701,-894,760,-636,910,-605,853]],["",0,0,[-1283,242,-1274,229,-1286,140,-1335,151,-1320,235]],["",0,0,[2902,792,2899,750,2837,752,2842,788,2800,805,2803,834]],["Palazzo De Franchi - Aymerito - Guala",6,0,[2654,-919,2474,-934,2461,-795,2651,-749]],["Palazzo Pallavicini-Fabiani",7,0,[4964,-586,4941,-562,4884,-588,4834,-458,4962,-392,5132,-598,5082,-637,5055,-599,4997,-644]],["Palazzo Alessandro Saluzzo",0,30.58,[4813,519,4627,505,4647,596,4818,606]],["",3,0,[-1516,-347,-1565,-353,-1550,-270,-1503,-279]],["",1,0,[-1556,-301,-1565,-353,-1745,-333,-1731,-269]],["",2,0,[1964,-998,1953,-931,2042,-910,2059,-983]],["",1,0,[-23,712,-44,725,-60,703,-234,789,-219,824,-87,820,16,799]],["",0,0,[3743,-696,3630,-681,3634,-641,3752,-651]],["",0,0,[3793,-378,3796,-455,3679,-464,3671,-415]],["",0,0,[-1451,1112,-1504,1193,-1472,1214,-1419,1133]],["Palazzo Galliera",0,0,[2728,946,2720,752,2516,756,2515,697,2098,705,2101,603,2060,602,2062,829,2556,807,2565,970]],["",3,0,[3376,1245,3340,1146,3282,1174,3281,1224]],["",0,0,[3422,1305,3405,1358,3470,1344,3485,1279]],["Manena Hostel",0,0,[926,-302,925,-432,810,-431,809,-461,702,-460,702,-479,625,-478,626,-299]],["",4,0,[4565,-523,4668,-514,4677,-573,4562,-611]],["",6,0,[4388,-179,4375,-87,4471,-31,4528,-147,4505,-168]],["",6,0,[4463,42,4347,87,4368,188,4446,176,4500,157]],["",6,0,[4343,146,4325,67,4203,45,4222,153]],["",5,0,[4303,229,4253,235,4268,325,4317,319]],["",0,0,[3601,266,3372,164,3474,-59,3443,-71,3456,-100,3377,-133,3249,180,3317,214,3298,257,3747,447,3879,84,3713,10]],["",6,0,[3281,102,3135,25,3111,111,3249,180]],["",5,0,[3135,25,3153,-149,3091,-160,3060,81,3111,111]],["",5,0,[1898,-1028,1902,-1061,1834,-1070,1828,-1034,1804,-1039,1810,-1097,1753,-1104,1736,-971,1928,-923,1938,-1016]],["",3,0,[1810,-1097,1803,-1163,1755,-1163,1753,-1104]],["",7,0,[1916,-1110,1906,-1162,1803,-1163,1810,-1113]],["",7,0,[1906,-1162,1890,-1300,1777,-1269,1803,-1163]],["",1,0,[1931,551,2109,551,2106,486,1930,490]],["",8,0,[4239,-1029,4259,-1129,4189,-1155,4125,-1022,4188,-992,4224,-981]],["",7,0,[4409,-874,4400,-846,4333,-864,4304,-690,4416,-676,4458,-863]],["",7,0,[4424,-1315,4333,-1237,4426,-1165,4401,-1123,4430,-1106,4419,-1093,4486,-1041,4585,-1150]],["",7,0,[4409,-874,4475,-862,4583,-1020,4517,-1076,4463,-1019,4439,-969]],["",7,0,[4049,-293,3929,-421,3870,-339,4e3,-242]],["",7,0,[4e3,-242,4053,-197,4025,-160,4079,-117,4147,-204,4049,-293]],["",6,0,[4179,-98,4151,-56,4109,-84,4115,-93,4081,-115,4046,-35,4198,10,4235,-55]],["",7,0,[4509,500,4496,467,4405,468,4312,492,4357,648,4580,564,4566,481]],["",5,0,[4609,729,4598,664,4440,707,4456,772]],["",6,0,[4598,664,4580,564,4357,648,4380,725]],["",4,0,[4412,715,4380,725,4374,706,4306,722,4318,780,4423,753]],["",0,0,[-493,1346,-595,1441,-541,1501,-431,1414]],["",0,0,[-294,1372,-325,1339,-272,1286,-362,1222,-493,1346,-431,1414,-417,1405,-402,1420,-369,1388,-340,1415,-366,1442,-270,1515,-153,1388,-241,1313]],["",0,0,[-153,1388,-78,1159,-111,1101,-159,1134,-146,1155,-325,1339,-294,1372,-241,1313]],["Palazzo Spinola di Pellicceria",5,0,[3326,-1170,3153,-1115,3219,-863,3402,-890]],["Palazzo Gerolamo Grimaldi",5.5,0,[2943,261,3067,260,3094,287,3124,287,3116,249,3099,216,3069,191,2589,198,2596,521,2948,487]],["",7,0,[4964,-586,4997,-644,5055,-599,5082,-637,5132,-598,5175,-652,4936,-819,4749,-979,4655,-846,4534,-631,4619,-623,4611,-599,4719,-566,4726,-590,4790,-554,4774,-512,4676,-529,4669,-479,4825,-441,4884,-588,4824,-616,4853,-657]],["Palazzo di Francesco Borsotto",6,0,[2633,-543,2649,-706,2343,-781,2328,-717,2285,-725,2256,-557]],["",7,0,[3760,986,3792,930,3908,766,3825,663,3725,584,3668,550,3643,576,3614,623,3489,687,3458,622,3439,657,3470,749,3510,731,3519,752,3541,741,3551,771,3579,760,3593,798,3695,768,3698,820,3730,876,3701,904]],["",11,0,[3762,1294,3705,1274,3702,1287,3631,1271,3623,1254,3638,1203,3599,1201,3576,1296,3490,1291,3476,1336,3490,1340,3483,1366,3451,1351,3432,1355,3398,1493,3258,1716,3427,1829,3431,1821,3525,1881,3665,1663,3683,1673,3706,1631,3695,1600,3652,1588,3645,1607,3493,1569,3494,1549,3479,1532,3501,1450,3530,1458,3539,1423,3509,1414,3530,1334,3558,1322,3562,1314,3621,1328,3614,1351,3632,1356,3640,1332,3711,1351,3705,1369,3753,1383,3772,1360,3772,1342,3766,1330,3755,1323]],["",7,0,[3133,606,3124,582,3104,472,3025,481,3034,546,2997,551,2999,564,2953,571,2956,581,2922,583,2943,731,3023,794,3125,756,3109,693]],["",6,0,[590,-578,614,-605,539,-759,454,-723,423,-795,302,-750,391,-540,508,-555]],["",0,0,[-5,-1006,156,-1190,-68,-1344,-152,-1215,-180,-1230,-206,-1181]],["",3,0,[-762,288,-550,84,-613,22,-561,-31,-619,-90,-674,-36,-729,-87,-805,-13,-818,32,-963,-2,-1003,186,-926,204,-934,240,-804,269]],["",5,0,[163,-875,42,-994,-139,-803,63,-580,139,-645,131,-653,263,-741]],["",7,0,[2069,2310,2019,2141,1768,2215,1819,2384]],["",6,0,[2207,1710,2158,1547,1933,1615,1982,1778]],["",6,0,[1917,1795,1869,1631,1622,1703,1670,1868]],["",7,0,[2350,2223,2304,2063,2081,2128,2127,2287]],["",3,0,[2291,1999,2222,1771,2039,1826,2108,2055]],["",6,0,[1957,2089,1892,1870,1689,1930,1754,2149]],["",7,0,[3824,2268,3912,2291,3901,2326,3923,2343,3961,2431,4188,2352,4163,2290,4163,2273,4145,2263,4118,2274,4075,2260,4071,2237,4004,2220,3998,2243,3826,2194,3802,2249]],["",6,0,[3381,2155,3540,2254,3645,2081,3495,1991]],["Palazzo Maineri e Massone - Bianco di San Secondo",7,0,[2272,-843,2330,-1086,2142,-1122,2073,-902]]],_r=[["Via Cairoli","pedestrian",0,[4350,1499,4278,1255,4236,1153,4213,1094,4154,993,4056,849,3963,732,3930,697,3841,595,3736,506,3485,372,3173,233]],["Piazza Fontane Marose","pedestrian",0,[-742,-660,-713,-468,-657,-415,-551,-302,-539,-288,-663,-166,-704,-125,-740,-189,-874,-223,-870,-248,-842,-452,-866,-475,-859,-491,-771,-665,-755,-662,-742,-660]],["Piazza del Portello","secondary",0,[191,848,306,808,352,796,560,754,785,723]],["Largo della Zecca","secondary",0,[3537,1445,4066,1571,4181,1583,4262,1582,4297,1580,4343,1579]],["Via Lomellini","pedestrian",0,[4821,1557,4812,1491,4775,1213,4730,1033,4698,916,4684,881,4632,701,4631,686,4595,479,4550,223,4503,28,4506,-3]],["Piazza Fossatello","pedestrian",0,[4506,-3,4559,-91,4622,-172,4669,-214]],["Via di Fossatello","pedestrian",0,[3887,-471,4095,-272,4232,-157,4361,-78,4462,-5,4506,-3]],["Galleria Nino Bixio","secondary",1,[-2209,327,-2033,424,-1849,527,-1487,687,-1219,758,-952,825,-539,877,-395,884,-204,884]],["Vico della Loggia Spinola","footway",0,[-866,-475,-872,-473,-1042,-532,-1194,-579,-1252,-593]],["Vico Testadoro","footway",0,[-738,-901,-1210,-1052]],["Via San Sebastiano","pedestrian",0,[-1181,-1245,-1210,-1052,-1232,-847,-1252,-593,-1274,-499]],["Piazza Rovere","pedestrian",0,[-1425,-530,-1471,-358,-1315,-316,-1274,-499,-1425,-530]],["Piazza Fossatello","pedestrian",0,[4464,27,4503,28,4538,28,4668,52,4669,44,4697,-202,4622,-172,4531,-123,4462,-5,4462,10,4464,27]],["Via Paolo Emilio Bensa","secondary",0,[4694,1560,4821,1557,5322,1565,5348,1567]],["Largo della Zecca","unclassified",0,[4343,1579,4337,1639,4333,1650,4327,1660,4321,1670,4314,1679,4307,1689,4297,1700,4286,1713]],["Via di Vallechiara","residential",0,[4885,2502,4824,2329]],["Via Carlo Targa","unclassified",0,[4213,1769,4201,1779,4189,1790,4181,1801,4176,1812,4170,1826,4166,1841,4163,1858,4160,1882]],["Via dei Macelli di Soziglia","pedestrian",0,[1333,-1864,1282,-1804,1154,-1666,1104,-1608,1036,-1529,995,-1480,841,-1314,654,-1146,598,-1077,529,-992,514,-965,507,-926,508,-887,518,-851]],["Piazza Macelli di Soziglia","pedestrian",0,[654,-1146,663,-1138,655,-1122,691,-1081,654,-1038,598,-1077,558,-1111,618,-1171,654,-1146]],["Piazza del Portello","tertiary",0,[306,808,344,880]],["Piazza dei Cappuccini","tertiary",0,[-1286,2118,-1318,2028,-1348,1960,-1364,1930,-1628,1656]],["Vico di Pellicceria","footway",0,[3685,-958,3507,-902]],["Piazza di Pellicceria","pedestrian",0,[3119,-852,3091,-1044,3082,-1131,3096,-1133,3133,-1140,3213,-852,3214,-844,3135,-834,3122,-840,3119,-852]],["Vico Lavagna","footway",0,[1713,-969,1737,-1076,1745,-1157]],["Vico della Rosa","footway",0,[1248,-1094,1235,-1245,1200,-1329,1144,-1407,1036,-1529]],["Vico dietro il coro della Maddalena","pedestrian",0,[1248,-1094,1262,-986,1273,-847,1269,-676,1274,-626,1274,-522,1281,-405,1283,-2]],["Vico Stella","pedestrian",0,[-3,-44,-4,-78,-7,-174,-8,-245,-10,-308,-45,-397]],["Vico Spada","footway",0,[-161,-804,43,-583,238,-389,277,-374]],["Piazza del Ferro","pedestrian",0,[628,-598,625,-555,611,-533,591,-505,483,-471,409,-449,331,-426,281,-394]],["Via del Portello","footway",0,[271,500,277,56,280,0]],["Vico del Ferro","pedestrian",0,[601,-1,604,-372]],["Vico Inferiore del Ferro","pedestrian",0,[628,-598,549,-777,533,-815,518,-851]],["Piazza Luccoli","pedestrian",0,[87,-1096,199,-988,132,-926,29,-1028,87,-1096]],["Vico Superiore del Ferro","footway",0,[381,-517,319,-677,275,-766,258,-794,132,-926]],["Vico della Chiesa della Maddalena","pedestrian",0,[947,-2,942,-373,943,-551]],["Vico Libarna","footway",0,[1269,-676,943,-551]],["Piazza della Maddalena","pedestrian",0,[943,-551,939,-559,818,-768,753,-892]],["Vico Salvaghi","footway",0,[1545,-3,1559,-391,1570,-602,1582,-804,1606,-945]],["Vico del Duca","footway",0,[1779,-950,1748,-375]],["Vico Angeli","footway",0,[1942,-4,1927,-366,1935,-913]],["Via ai quattro canti di San Francesco","footway",0,[2573,3,2596,-165,2626,-328,2647,-519]],["Via di San Siro","pedestrian",0,[3736,506,3786,388,3859,216,3862,208,3968,-25,3994,-85,3984,-171,3837,-325,3840,-376,3851,-429,3887,-471]],["Vico dell'Argento","footway",0,[4775,1213,4278,1255]],["Via Luccoli","footway",0,[-265,-681,-291,-649,-395,-523,-524,-589,-598,-630]],["Via Rocco Lurago","footway",0,[927,667,933,605,945,71,947,-2]],["Vico San Pasquale","footway",0,[2626,-328,2215,-372]],["Salita di Santa Maria degli Angeli","pedestrian",0,[2839,74,2844,41,2884,-194,2897,-279]],["Piazza Grimaldi","pedestrian",0,[2948,67,2954,-163,2900,-176,2867,36,2865,45,2948,67]],["Vico Morchi","pedestrian",0,[3680,-968,3703,-979]],["Vico dei Migliorini","footway",0,[-606,-618,-598,-630,-500,-795,-403,-970,-253,-1191]],["Vico dell'Arancio","footway",0,[-455,-1259,-283,-1201,-253,-1191,-4,-982]],["Piazza della Cernaia","pedestrian",0,[2500,-949,2337,-975,2317,-980,2334,-1072,2355,-1068,2500,-1052,2500,-949]],["Via della Posta Vecchia","footway",0,[2670,-723,2675,-883,2675,-937,2678,-1031,2684,-1270]],["Salita di Portafico","footway",0,[-171,-793,-403,-970,-647,-1073]],["Piazzetta di San Filippo","pedestrian",0,[5006,913,4698,916]],["Vico Giannini","pedestrian",0,[4683,-1123,4626,-1043,4470,-839,4453,-802,4416,-676]],["Piazza San Pancrazio","pedestrian",0,[4381,-357,4372,-356,4296,-353,4260,-412,4197,-381,4141,-464,4297,-496,4279,-636,4276,-693,4289,-692,4304,-690,4416,-676,4418,-647,4402,-632,4391,-608,4378,-571,4375,-512,4381,-357]],["Vico Gattag\xE0","footway",0,[1582,-804,1273,-847]],["Vico della Galera","footway",0,[1570,-602,1274,-626]],["Vico del Trogoletto","footway",0,[1927,-366,1748,-375,1559,-391]],["Vico del Tempo Buono","footway",0,[2865,-285,2885,-484,2910,-671]],["Vico dei Droghieri","footway",0,[3088,-240,3114,-410,3121,-439,3128,-475,3149,-665]],["Vico di Portanuova","footway",0,[3121,-439,2885,-484,2765,-501,2647,-519]],["Vico del Pelo","pedestrian",0,[3149,-665,3135,-834]],["Piazza di Santa Maria degli Angeli","pedestrian",0,[3088,-240,3083,-176,3037,-185,3036,-165,2884,-194,2875,-196,2886,-283,2897,-279,3088,-240]],["Via delle Vigne","pedestrian",0,[2500,-1052,2503,-1233,2503,-1242,2500,-1309,2483,-1409,2448,-1626,2434,-1752,2423,-1844]],["Piazza della Posta Vecchia","pedestrian",0,[2664,-1247,2503,-1233,2489,-1233,2488,-1242,2481,-1304,2500,-1309,2669,-1353,2670,-1296,2664,-1247]],["Vico del Cambio","footway",0,[2299,-815,2337,-975]],["Vico Cannoni","footway",0,[2121,-863,2086,-566,2239,-542]],["Vico di Portavecchia","footway",0,[2647,-519,2364,-539,2239,-542]],["Salita Inferiore Sant'Anna","footway",0,[73,4381,48,4332,15,4268,0,4232,-26,4079,-49,3948,-70,3805,-85,3585,-78,3440,-78,3323,-65,3239,-60,3184,-42,3089,44,2887,107,2741,140,2683,165,2612,181,2564,187,2514,190,2469,186,2417,175,2345,149,2236,139,2126,127,2013,128,1713,134,1327]],["Salita Inferiore Sant'Anna","residential",0,[134,1327,141,1168,151,941,153,918,191,848]],["Spianata di Castelletto","residential",0,[2030,2690,2150,2603,2223,2520,2261,2472,2302,2410,2368,2290,2403,2219]],["Spianata di Castelletto","residential",0,[2254,1718,1955,1810,1611,1910]],["Via Cesare Crosa di Vergagni","residential",0,[1611,1910,1706,2202,1757,2363,1773,2413,1827,2581]],["Belvedere Luigi Montaldo","pedestrian",0,[1584,1906,1478,1568,1850,1452,2163,1411,2265,1525,2283,1555,2340,1646,2331,1658,2330,1666,2335,1681,2250,1706,2226,1713,2171,1531,1890,1612,1603,1695,1660,1884,1608,1899,1584,1906]],["Piazza dietro i Forni","residential",0,[3253,1591,3333,1435,3383,1353]],["Discesa San Nicolosio","residential",0,[3155,2314,3145,2263,3137,2157,3135,2137,3138,1978,3152,1830,3179,1741]],["Salita alla Spianata di Castelletto","footway",0,[3306,1032,3128,887,2927,737,2899,682,2729,687]],["Vico Notturno","steps",0,[3135,2137,2868,2148]],["Via Antonio Brignole Sale","footway",0,[570,558,601,494,602,71,601,-1]],["Salita di San Gerolamo","footway",0,[1469,2293,1412,2133,870,1339,781,1314]],["Vico del Duca","footway",0,[1748,-375,1747,-163]],["Vico Boccanegra","footway",0,[2215,-372,2239,-542,2274,-735,2299,-815]],["Vico Boccanegra","footway",0,[2228,-87,2224,-182,2218,-209]],["Vico dei Corrieri","footway",0,[1282,-1804,1357,-1741,1453,-1640,1459,-1633,1668,-1396,1716,-1268,1738,-1200,1745,-1157]],["Piazza Inferiore di Pellicceria","pedestrian",0,[3507,-902,3500,-918,3481,-968,3449,-1049,3425,-1039,3410,-1033,3393,-1025,3371,-1010,3400,-901,3402,-890,3406,-877,3409,-868,3444,-874,3515,-886,3507,-902]],["Vico del Rosario","footway",0,[3453,-686,3454,-711,3444,-874]],["Vico della Scienza","footway",0,[3119,-852,2675,-883]],["Vico della Tartaruga","footway",0,[3017,-1035,2970,-1032,2845,-1030,2678,-1031]],["Vico Vignoso","pedestrian",0,[2675,-937,2500,-949]],["Vico Mallone","footway",0,[2463,-1242,2372,-1237,2361,-1132]],["Vico Superiore di Pellicceria","footway",0,[3096,-1133,3088,-1276,3086,-1305]],["Vico dietro il Coro delle Vigne","footway",0,[1460,-1983,1570,-1855,1703,-1713,1764,-1610,1872,-1423,1913,-1236,1916,-1222]],["Piazzetta Cambiaso","pedestrian",0,[2020,-1123,1991,-1241,1916,-1222,1905,-1219,1926,-1100,1931,-1101,2020,-1123]],["Vico della Lepre","footway",0,[1913,-1236,1987,-1255,2231,-1314,2265,-1326,2338,-1353,2483,-1409]],["Vico degli Adorno","footway",0,[4631,686,4797,697,4974,706,5072,735,5279,773,5582,889,5733,939,6025,967]],["Vico di Untoria","footway",0,[4595,479,4906,514,4975,526,5057,544,5306,605,5645,723]],["Vico dei Fregoso","footway",0,[4550,223,4730,259,4922,304,5102,348,5154,359,5354,411,5419,429,5437,433,5435,444,5460,451,5478,456,5485,447,5688,515,5731,535]],["Salita delle Battistine","footway",0,[-1318,2028,-650,1422,-287,1100]],["Salita delle Battistine","steps",0,[-287,1100,-265,1080,-303,1044,-257,998,-254,995]],["Salita alla Spianata di Castelletto","footway",0,[3306,1032,3190,1068,3016,1110,2891,1173,2797,1244,2576,1434,2349,1654,2340,1667,2397,1876,2403,1899,2337,2005]],["Piazza dell'Agnello","pedestrian",0,[4120,-606,4102,-741,4102,-781,4029,-798,4021,-796,4034,-737,4061,-591,4120,-606]],["Via San Luca","pedestrian",0,[3887,-471,3838,-530,3764,-724,3685,-958,3680,-968,3525,-1389,3514,-1417,3448,-1599]],["Vico dell'Agnello","footway",0,[4042,-585,4061,-591,4120,-606,4279,-636]],["Vico Cicala","footway",0,[4289,-692,4288,-721,4314,-869,4411,-1201]],["Vico di San Pancrazio","footway",0,[4361,-78,4371,-198,4372,-356]],["Via Edilio Raggio","residential",0,[4213,1769,4162,1741,4027,1702,3894,1663,3827,1664,3800,1685,3642,1914,3634,1941,3641,1959,3656,1985,3674,1998]],["Via Sant'Agnese","footway",0,[5077,2030,5e3,1858,4953,1767,4880,1622]],["Vico Brignole","footway",0,[2596,-165,2572,-169]],["Vico Mallone","footway",0,[2316,-1110,2124,-1139,2064,-928]],["Piazzetta Boccanegra","pedestrian",0,[2339,-803,2321,-726,2274,-735,2299,-815,2339,-803]],["Vico Calvi","footway",0,[4827,71,4885,-238,4876,-273]],["Vico dei Griffoni","footway",0,[4981,-381,4798,-439,4645,-474]],["Vico Saturno","footway",0,[4655,-319,4645,-474]],["Vico a destra di San Pancrazio","footway",0,[4645,-474,4646,-508,4375,-512]],["Vico a sinistra di San Pancrazio","footway",0,[4402,-632,4596,-614]],["Vico Pinelli","footway",1,[4370,-1322,4173,-1168]],["Piazza Pinelli","pedestrian",0,[3957,-952,4014,-816,4021,-820,4026,-819,4023,-856,4181,-1150,4164,-1160,4152,-1170,3957,-952]],["","footway",0,[4029,-798,4021,-820]],["Spianata di Castelletto","residential",0,[2337,2005,2045,2096,1706,2202]],["Scalinata Lercari","steps",0,[1412,2133,926,2224]],["Scalinata Lercari","footway",0,[926,2224,902,2228,675,2268]],["Vico di San Filippo","footway",0,[5006,913,5240,984,5509,1071,5519,1079,5706,1148]],["Vico chiuso dei Gatti","footway",0,[4730,1033,4695,1036,4485,1057]],["Vico chiuso della Rana","footway",0,[4158,399,3912,425,3821,398,3786,388]],["Vico dell'Orto","footway",0,[4184,19,4187,58,4210,173]],["","footway",0,[-1683,533,-1663,560,-1627,586,-1538,575,-1456,540,-1401,469,-1325,345,-931,520,-1025,673,-1401,469]],["Salita Dinegro","steps",0,[-1315,-316,-1306,-221,-1257,71]],["","footway",1,[-488,1517,-532,1513,-614,1458]],["Piazza dei Cappuccini","pedestrian",0,[-1436,2433,-1432,2260,-1496,2258,-1661,2255,-1665,2428,-1436,2433]],["Viale Giuseppe Alberto Bottaro","residential",0,[-1068,3073,-1030,3102,-983,3121,-962,3168,-929,3441,-940,3682,-950,3765,-910,3818,-861,3818,-830,3778,-759,3274,-730,3180,-718,3138,-714,3070,-677,2963,-654,2880,-606,2822,-580,2773,-467,2347,-375,2097,-296,1784,-255,1564,-332,1509]],["","steps",0,[-332,1509,-488,1517]],["Piazza dei Cappuccini","steps",0,[-1540,2182,-1540,2217,-1518,2217,-1518,2202,-1496,2202,-1496,2258]],["Piazza Don Andrea Gallo","pedestrian",0,[5102,348,5057,544,4975,526,4906,514,4922,304,5102,348]],["Vico del Piombo","steps",0,[4127,1250,4068,1253]],["Vico del Piombo","steps",0,[4057,1108,4140,1089,4213,1094]],["Vico del Piombo","footway",0,[4068,1253,4057,1108]],["Salita della Rondinella","steps",0,[3963,732,3918,765,3832,889,3748,1032,3721,1134,3748,1255,3654,1249,3651,1153,3590,1161,3577,1230,3560,1280,3489,1284,3473,1331]],["Vico alla Casa di Mazzini","footway",0,[4056,849,4097,829,4418,769]],["Salita dei Molini","footway",0,[3748,1255,3801,1347]],["Vico Ombroso","footway",0,[4975,526,4974,706]],["Salita dei Molini","steps",0,[3801,1347,3991,1380,4149,1385,4131,1270,4127,1250]],["Salita di Santa Caterina","pedestrian",0,[-1315,-316,-1471,-358,-1768,-428,-2044,-384]],["Vico della Luna","footway",0,[841,-1314,946,-1187]],["Via della Maddalena","pedestrian",0,[549,-777,725,-865,753,-892]],["Vico del Pepe","footway",0,[1200,-1329,946,-1187]],["","footway",0,[3344,-1192,3154,-1138,3133,-1140]],["Spianata di Castelletto","residential",0,[2112,2310,2115,2441,2097,2507,2080,2562,2037,2646,2030,2690]],["Spianata di Castelletto","residential",0,[1955,1810,2045,2096,2112,2310]],["Piazza del Portello","residential",0,[842,727,695,691,566,672,385,614,366,591,347,586,288,570,231,514]],["Via Caffaro","tertiary",0,[344,880,349,894,416,1216,427,1269,476,1512,485,1560,614,2205,624,2254,629,2276,636,2307,698,2584,705,2611,715,2666,764,2914,773,2955,843,3304,845,3314,930,3688,1003,4011,1070,4330,1076,4357,1080,4378,1089,4419,1147,4694,1212,5006,1218,5033,1275,5301,1279,5327,1295,5396,1299,5415]],["Via al Ponte Calvi","pedestrian",0,[4669,-214,4876,-273,4981,-381,5167,-614,5199,-655,5232,-697]],["Archivolto di Nostra Signora della Guardia","footway",1,[3796,-419,3772,-420,3672,-438]],["Salita San Siro","footway",0,[4506,-3,4462,10,4422,34,4328,61,4184,19]],["Vico di Santa Maria degli Angeli","footway",0,[2886,-283,2865,-285,2626,-328]],["Via della Maddalena","pedestrian",0,[3149,-665,3254,-671,3453,-686,3593,-698,3764,-724]],["Via Giuseppe Garibaldi","pedestrian",0,[2573,3,2561,-5,2234,-4,1942,-4,1744,-4,1545,-3,1283,-2]],["Salita della Torretta","footway",0,[1463,1620,1411,1624,1527,2021,1596,2230,1598,2244,1590,2252,1469,2293]],["Salita della Torretta","footway",0,[1858,1505,1850,1452,1850,1447,1845,1441,1838,1440,1504,1540,1463,1552,1454,1557,1452,1566,1463,1620,1642,2245,1654,2287,1757,2363]],["Via Gaetano Colombo","residential",0,[2403,2219,2337,2005,2270,1770,2254,1718]],["Salita dei Molini","steps",0,[4127,1250,4224,1245,4278,1255]],["","footway",0,[-668,-682,-647,-1073,-613,-1704,-600,-1913,-595,-2038,-591,-2144,-578,-2409,-576,-2517,-575,-2598,-490,-2941,-479,-3098,-477,-3113]],["Piazza del Portello","residential",0,[191,848,235,787,253,761]],["Piazza del Portello","secondary",0,[925,742,886,735,842,727]],["Piazza del Portello","secondary",0,[785,723,581,712,330,743,253,761]],["Piazza Fontane Marose","unclassified",0,[-100,7,-18,-2]],["Piazza della Meridiana","pedestrian",0,[3173,233,3205,163,3134,128,2948,67,2844,41,2662,2,2599,-1,2573,3,2565,89,2574,90,2615,93,2610,154,2606,184,2991,182,3074,179,3131,251,3137,279,3173,233]],["Salita di San Francesco","footway",0,[2729,687,2567,693,2562,313]],["Piazza della Meridiana","pedestrian",0,[2610,154,2615,93,2574,90]],["Piazza del Ferro","pedestrian",0,[628,-598,604,-567,574,-551,381,-517,325,-434,281,-467,251,-407,281,-394,288,-394,329,-393,329,-420,546,-417,546,-390,584,-390,604,-372,621,-373,625,-483,708,-490,705,-535,647,-623,628,-598]],["Spianata di Castelletto","residential",0,[2403,2219,2112,2310]],["Via Luccoli","footway",0,[-265,-681,-171,-793,-161,-804,-4,-982,29,-1028,87,-1096,193,-1193,270,-1257,410,-1376,577,-1532,690,-1629,814,-1708,843,-1721,1035,-1806,1063,-1820,1069,-1811,1157,-1862,1151,-1870,1274,-1934]],["","footway",0,[-1722,1416,-1688,1472,-1659,1526,-1647,1602,-1654,1610]],["","footway",0,[-1213,855,-1172,825,-1119,792,-975,852,-720,1006,-825,1198,-855,1326,-907,1485]],["","footway",0,[-1543,1202,-1562,1142,-1526,1071,-1472,1074,-1418,1087,-1379,1008,-1329,1005,-1317,987,-1286,940,-1260,878,-1213,855]],["Piazzetta Chighizola","pedestrian",0,[270,-1257,142,-1363,74,-1264,193,-1193,270,-1257]],["Salita Pallavicini","footway",0,[-427,-1568,-195,-1448,-81,-1386,74,-1264,193,-1193]],["Via Venticinque Aprile","residential",0,[-704,-682,-635,-1893,-627,-2039,-622,-2119]],["","footway",0,[1570,1578,1540,1483]],["","footway",0,[1540,1483,1519,1418]],["","footway",0,[2270,1770,2337,1750]],["Salita di San Gerolamo","steps",0,[781,1314,711,1193,657,1192]],["","footway",0,[2383,1739,2455,1723]],["","footway",0,[2337,1750,2383,1739]],["Salita di San Gerolamo","residential",0,[1469,2293,1645,2819,1707,2952]],["Salita dell'Oro","footway",0,[4154,993,4698,916]],["Vico della Madonna","footway",0,[5126,-279,4994,96]],["Vico di San Marcellino","footway",0,[5190,48,5284,-214,5126,-279,4981,-381]],["Vico delle Fasciuole","footway",0,[3672,-438,3616,-439,3538,-442,3223,-462,3153,-471,3128,-475]],["Vico Usodimare","footway",0,[514,-965,474,-1001,395,-1054,531,-1193,705,-1359,890,-1513,919,-1538]],["Vico della Speranza","footway",0,[518,-851,400,-808,275,-766]],["Vico dell'Orto","footway",1,[4244,313,4244,322,4254,422]],["Vico chiuso del Leone","footway",1,[4335,93,4366,218,4386,433]],["Piazza delle Fontane Marose","residential",0,[-57,192,-83,74,-100,7,-616,-503,-684,-588,-706,-656]],["Vico dell'Orto","steps",0,[4210,173,4168,211]],["Vico dell'Orto","footway",0,[4168,211,4096,229,3948,216,3862,208]],["","footway",0,[-1771,1252,-1769,1180,-1782,1113,-1784,1063,-1779,1023,-1744,966,-1690,931,-1619,937,-1539,972,-1478,1007,-1435,974,-1407,929,-1395,870,-1404,844,-1413,815,-1457,773,-1526,713,-1590,665,-1638,649,-1669,660,-1670,698,-1644,736,-1609,762,-1573,804,-1569,834,-1596,845,-1649,823,-1686,794,-1731,771,-1761,778,-1803,805,-1829,834]],["Scalinata di San Gerolamo","steps",0,[657,1192,533,1220]],["Via della Concezione","footway",0,[2567,693,2545,755]],["Via Interiano","residential",0,[231,514,170,458,2,314,-20,291,-37,260,-48,226,-57,192]],["","footway",0,[-825,1198,-931,1158,-961,1163,-998,1190,-1017,1212,-1023,1257,-997,1301,-964,1350,-977,1379,-1006,1380,-1038,1358,-1078,1304,-1170,1242,-1215,1234]],["","footway",0,[-1145,1146,-1134,1103,-1141,1076,-1183,1051,-1233,1024,-1229,989,-1171,1004,-1098,1042,-1036,1080,-994,1110,-931,1158]],["Piazza Caricamento","unclassified",0,[4324,-1741,4319,-1723,4323,-1696,4335,-1643,4353,-1599,4373,-1552,4391,-1509,4426,-1438,4511,-1326,4683,-1123,4790,-1012,4888,-932,5100,-790,5232,-697]],["Piazza del Portello","secondary",0,[842,727,785,723]],["Piazza del Portello","residential",0,[253,761,270,732,279,705,282,681,284,644,276,611,264,576,231,514]],["Vico Lavagna","footway",0,[1745,-1157,1698,-1167,1626,-1205,1531,-1293,1525,-1299,1320,-1504,1154,-1666,1035,-1806]],["Viale Padre Santo","unclassified",0,[-1628,1656,-1677,1736,-1744,1852,-1867,2065,-1903,2130]],["Salita dell'Acquedotto","footway",0,[3399,1327,3410,1307,3388,1227]],["Salita di Portafico","footway",0,[-1180,-1254,-851,-1143]],["Vico Inferiore di Testadoro","footway",0,[-500,-795,-265,-681]],["Salita di San Nicolosio","footway",0,[3334,2168,3445,2228,3497,2255,3535,2276]],["Vico Inferiore del Portello","pedestrian",0,[281,-394,277,-374,280,0]],["Vico del Duca","footway",1,[1747,-163,1747,-97]],["","footway",0,[409,-449,381,-517]],["Piazza del Ferro","pedestrian",0,[604,-372,591,-505]],["Salita Dinegro","steps",0,[-1337,172,-1412,187,-1485,210,-1438,412,-1683,533]],["Vico Cicala","footway",1,[4411,-1201,4432,-1244]],["Vico Morchi","footway",0,[3803,-1042,3805,-1044,3862,-1121,3921,-1205,3956,-1245,4074,-1335,4131,-1386,4229,-1461,4255,-1478,4284,-1497]],["Vico Morchi","footway",1,[3703,-979,3803,-1042]],["Via del Campo","pedestrian",0,[6342,505,6277,464,6082,411,5814,324,5566,248,5553,245,5491,228,5404,208,5401,207,5285,173,5202,147,5152,131,4994,96,4827,71,4669,44,4506,-3]],["","footway",0,[-907,1485,-987,1564,-1020,1595,-1105,1676,-1311,1871]],["Salita dell'Acquedotto","footway",0,[3388,1227,3359,1146,3327,1054,3306,1032]],["Salita di San Francesco","steps",0,[2562,313,2574,90]],["Via della Concezione","footway",0,[2543,807,2542,922,1899,1040]],["Vico chiuso dell'Acquidotto","footway",0,[3193,1192,3189,1078,3190,1068]],["","steps",0,[1504,1540,1492,1505,1568,1482,1586,1464,1591,1424,1577,1377,1567,1369,1524,1360,1453,1383,1442,1360,1518,1339,1556,1346,1598,1366,1623,1400,1665,1413]],["","steps",0,[1453,1383,1352,1459]],["Salita di San Nicolosio","pedestrian",0,[3535,2276,3497,2255,3445,2228,3411,2255,3374,2312,3364,2308,3348,2392,3345,2400,3398,2405,3421,2408,3449,2404,3486,2344,3526,2289,3535,2276]],["","footway",0,[1216,1533,1274,1631,1308,1630,1411,1624]],["Via di Vallechiara","pedestrian",0,[4824,2329,4777,2221,4531,1810,4497,1765,4487,1751,4444,1642]],["Galleria Giuseppe Garibaldi","secondary",1,[925,742,1150,803,2504,1168,2735,1227,2992,1297,3537,1445]],["Vico Salvaghi","steps",0,[1606,-945,1619,-1001]],["Via San Sebastiano","pedestrian",0,[-1137,-1496,-1156,-1509,-1345,-1300,-1181,-1245,-1180,-1254,-1165,-1347,-1151,-1438,-1137,-1496]],["Via San Sebastiano","footway",0,[-1345,-1300,-1408,-1225]],["","footway",0,[4934,2419,4919,2417,4906,2410,4896,2401,4887,2389,4827,2222]],["Spianata di Castelletto","residential",0,[1890,1612,1955,1810]],["","steps",0,[2349,1654,2288,1559,2285,1556,2283,1555]],["","footway",0,[-1517,1428,-1512,1465,-1493,1536,-1464,1597,-1472,1641,-1457,1679,-1329,1804,-1310,1835,-1311,1871]],["","footway",0,[-1478,1007,-1524,1015,-1599,1006,-1659,1023,-1682,1064,-1671,1103,-1637,1127,-1612,1154,-1607,1182,-1621,1196,-1635,1212,-1626,1240,-1597,1258]],["","steps",0,[-654,1062,-613,1095]],["","footway",0,[-907,1485,-595,1181,-613,1095]],["","footway",0,[-1213,855,-1188,874,-1146,870]],["","footway",0,[-720,1006,-697,1052,-654,1062]],["","footway",0,[-1311,1871,-1329,1889,-1336,1897]],["","footway",0,[-1371,1467,-1399,1472,-1430,1468,-1464,1442,-1487,1400,-1502,1383,-1549,1379,-1623,1401,-1660,1430,-1688,1472]],["","pedestrian",0,[-1143,1605,-1119,1594,-1109,1561,-1118,1532,-1138,1505,-1167,1490,-1195,1497,-1215,1511,-1218,1548,-1200,1588,-1176,1606,-1143,1605]],["","footway",0,[-987,1564,-1057,1476,-1099,1443,-1159,1426,-1208,1436,-1237,1451,-1264,1465,-1310,1478,-1371,1467,-1427,1420,-1464,1372,-1513,1341,-1542,1300,-1574,1268,-1597,1258]],["","footway",0,[-1513,1341,-1518,1361]],["","footway",0,[-1518,1361,-1517,1428]],["","footway",0,[-1109,1561,-1059,1569,-1020,1595]],["","footway",0,[-1431,1596,-1377,1573,-1282,1553,-1218,1548]],["","footway",0,[-1404,844,-1381,839,-1352,858,-1332,908,-1317,987]],["","footway",0,[-1464,1597,-1431,1596,-1381,1629,-1322,1663,-1271,1686,-1209,1692,-1168,1691,-1105,1676]],["Vico Stella","pedestrian",0,[-37,-284,-8,-245,-7,-174,-4,-78,-23,-86,-127,-199,-37,-284]],["Piazza dei Cappuccini","unclassified",0,[-1931,2215,-1888,2188,-1862,2183,-1774,2192,-1676,2188,-1540,2182,-1503,2168,-1461,2141]],["Piazza della Maddalena","pedestrian",0,[788,-946,947,-565,939,-559,905,-542,851,-663,829,-705,725,-865,788,-946]],["Via della Maddalena","pedestrian",0,[753,-892,788,-946,846,-1009,1001,-1075,1085,-1103,1141,-1115,1205,-1110,1248,-1094,1311,-1075,1619,-1001,1713,-969,1779,-950,1935,-913,2054,-881,2121,-863,2214,-838,2299,-815,2339,-803,2578,-738,2670,-723,2910,-671,3017,-662,3149,-665]],["Via Giuseppe Garibaldi","pedestrian",0,[1283,-2,1201,-3,983,-2,947,-2,601,-1,280,0,0,0]],["Salita delle Battistine","pedestrian",0,[-197,950,-254,995]],["","platform",0,[549,687,324,720,294,728,302,643,300,610,339,624,549,687]],["Largo della Zecca","secondary",0,[4343,1579,4460,1570,4573,1564,4694,1560]],["","footway",0,[2891,1173,2968,1267]],["Piazza del Portello","secondary",0,[-204,884,-70,887,-13,881,81,870,191,848]],["Spianata di Castelletto","residential",0,[2112,2310,1773,2413]],["Vico dell'Agnello","footway",0,[3838,-530,4042,-585]],["","footway",0,[-2206,-563,-1938,-873,-1650,-1206,-1367,-1534,-1096,-1845,-1070,-1880,-881,-2110,-864,-2123,-839,-2125,-785,-2120,-740,-2108,-709,-2087,-686,-2069,-673,-2054,-668,-2036,-698,-1523,-709,-1325,-722,-1101,-738,-901,-752,-692]],["Via Roma","service",0,[-1535,-959,-1753,-711,-1852,-797]],["Via Agostino Bertani","tertiary",0,[-1068,3073,-1064,2778,-1066,2740,-1075,2698,-1186,2385,-1286,2118]],["","footway",0,[-1336,1897,-1364,1930,-1379,1948]],["","service",0,[3641,1959,3531,1908,3518,1908,3509,1919,3465,1987]],["Salita di San Nicolosio","footway",0,[3465,1987,3334,2168]],["","steps",0,[3235,2249,3209,2320]],["Salita di San Nicolosio","steps",0,[3535,2276,3613,2323,3645,2360,3691,2418]],["","footway",0,[307,900,349,894,390,886]],["","footway",0,[1236,5336,1231,5311,1175,5042,1169,5014,1104,4703,1047,4429,1038,4387,1028,4340,961,4020,893,3696,815,3320,813,3310,740,2961,604,2314,593,2261,583,2211,448,1568,438,1520,312,917,307,900,296,897,183,913]],["","footway",0,[1313,5320,1308,5295,1252,5026,1246,4999,1181,4687,1123,4412,1110,4349,1038,4003,893,3312,890,3296,817,2946,808,2904,800,2865,777,2757,765,2700,757,2658,745,2603,675,2268,660,2195,515,1503,465,1261,460,1236,454,1208,390,904]],["Scalinata Lercari","steps",0,[1018,2232,972,2241]],["Scalinata Lercari","footway",0,[972,2241,922,2251,902,2228]],["Via Caffaro","service",0,[624,2254,593,2261,585,2263,469,2290]],["Via Caffaro","service",0,[636,2307,604,2314,598,2315,479,2342]],["","service",0,[322,1593,424,1573,433,1571,448,1568,485,1560]],["","footway",0,[583,2211,614,2205,660,2195]],["","footway",0,[515,1503,476,1512,438,1520]],["","service",0,[630,1225,488,1256,465,1261,427,1269]],["","footway",0,[611,1172,454,1208,416,1216]],["Scalinata di San Gerolamo","footway",0,[533,1220,460,1236]],["","footway",0,[119,920,20,938,-95,951,-166,952,-197,950,-223,940]],["","footway",0,[183,913,153,918,119,920]],["","footway",1,[15,958,-7,1012,-31,1013,-39,1042,-23,1049,-59,1135]],["","footway",0,[20,938,15,958]],["Via Martin Piaggio","tertiary",0,[-1628,1656,-2034,1317]],["","footway",0,[-1461,2141,-1486,2083,-1520,2006]],["","footway",0,[-1520,2006,-1599,1966,-1666,1936,-1744,1852]],["","footway",0,[-1676,2188,-1642,2099,-1580,2039,-1520,2006,-1443,2012,-1430,2010,-1420,2002,-1379,1948]],["","footway",0,[-668,-682,-704,-682]],["","footway",0,[-3,43,-83,74,-181,111]],["","footway",0,[271,500,202,437,-7,262,-3,43,0,0]],["","footway",0,[-181,111,-87,209,-75,283,132,475,189,528,239,646,238,668,219,690,56,794,28,807,-14,817,-84,833,-169,840,-226,839]],["","footway",0,[-752,-692,-753,-679,-755,-662]],["Vico dei Parmigiani","steps",0,[-752,-692,-1232,-847]],["Vico Stella","footway",0,[-45,-397,-291,-649]],["Vico Mallone","footway",0,[2361,-1132,2356,-1105,2355,-1068]],["Vico Mallone","footway",0,[2503,-1242,2488,-1242,2463,-1242]],["Via ai quattro canti di San Francesco","footway",0,[2647,-519,2670,-723]],["Vico Brignole","footway",0,[2510,-176,2224,-182]],["Vico Brignole","footway",1,[2572,-169,2510,-176]],["Vico Boccanegra","footway",0,[2216,-338,2215,-372]],["Vico Boccanegra","footway",1,[2218,-209,2216,-338]],["","footway",0,[357,543,347,586,339,624]],["","footway",0,[271,500,304,528,357,543,570,558]],["Vico Boccanegra","footway",1,[2231,-45,2228,-87]],["Vico Boccanegra","footway",0,[2234,-4,2231,-45]],["Vico del Duca","footway",0,[1747,-97,1744,-4]],["","service",0,[170,458,132,475,85,496,-103,575]],["","footway",0,[239,646,284,644,302,643]],["","footway",0,[570,558,599,640,831,642,927,667,951,669]],["Vico Pinelli","footway",1,[4173,-1168,4164,-1160]],["Via di Sottoripa","footway",0,[4637,-1032,4626,-1043,4613,-1059]],["Vico della Tartaruga","footway",1,[3091,-1044,3017,-1035]],["Archivolto di Nostra Signora della Guardia","footway",0,[3851,-429,3796,-419]],["Vico Mallone","footway",0,[2064,-928,2054,-881]],["Vico Mallone","footway",0,[2356,-1105,2316,-1110]],["","pedestrian",0,[3945,224,3948,216,4033,-11,4074,-121,4025,-160,3993,-186,3984,-171,3842,213,3859,216,3945,224]],["Salita San Siro","steps",0,[4184,19,4033,-11,3968,-25]],["","footway",0,[385,872,352,796,330,743,324,720]],["","footway",0,[-1336,1897,-1654,1610,-2149,1164,-2129,1131,-1935,801,-1920,774,-1776,528]],["Viale Giuseppe Alberto Bottaro","footway",0,[175,2345,159,2351]],["","service",0,[-1186,2385,-1135,2354,-1046,2327,-986,2329,-919,2356,-862,2388,-863,2520]],["","service",0,[-862,2388,-841,2374,-823,2244,-805,2211]],["","footway",0,[5199,-655,5323,-553,5611,-308,5762,-180,5984,7,6187,170,6443,382,6464,412,6471,428,6468,462,6418,564,6307,790,6227,957,6182,1055,6168,1131,6166,1140,6160,1169,6093,1491,6080,1517,6057,1526,5606,1512,5540,1508,5351,1489,4845,1491]],["","footway",0,[4482,1630,4477,1615,4472,1603,4460,1570,4433,1498]],["","footway",0,[4714,1620,4678,1620,4667,1620,4585,1620,4482,1630]],["","footway",0,[4262,1714,4262,1582,4266,1500]],["","footway",0,[4409,1498,4350,1499]],["","footway",0,[4262,1714,4203,1707,3711,1563,3518,1522]],["","footway",0,[4266,1500,4081,1499,3842,1452,3566,1364]],["","footway",0,[4785,1491,4433,1498,4409,1498]],["","footway",0,[5118,1630,5118,1623,4880,1622,4714,1620,4531,1810]],["","footway",0,[4845,1491,4812,1491,4785,1491]],["","pedestrian",0,[-1322,1320,-1472,1214,-1443,1170,-1419,1133,-1377,1095,-1299,1117,-1215,1234,-1220,1258,-1196,1284,-1140,1295,-1132,1320,-1144,1344,-1164,1351,-1322,1320]],["","footway",0,[-1377,1095,-1274,1099,-1224,1136,-1181,1156,-1145,1146]],["","steps",0,[-1322,1320,-1470,1291,-1515,1246,-1543,1202]],["Via Garibaldi","pedestrian",0,[1201,-3,1200,55]],["Vico dietro il Coro delle Vigne","footway",0,[1931,-1101,1945,-1011,1935,-913]],["","footway",0,[4482,1630,4444,1642,4370,1679,4336,1696,4318,1706,4286,1713]],["Vico Saturno","footway",0,[4669,-214,4665,-236]],["Vico chiuso del Leone","footway",0,[4328,61,4333,82,4335,93]],["Vico dell'Orto","footway",0,[4254,422,4255,433]],["Vico dell'Orto","footway",0,[4210,173,4221,196,4240,272,4244,313]],["","footway",0,[-467,2347,-539,2219,-574,2139,-571,2031,-532,1513]],["","pedestrian",0,[126,2376,123,2365,117,2349,102,2355,105,2317,-78,2256,-88,2279,-65,2358,-34,2371,17,2391,25,2406,30,2416,126,2376]],["","steps",0,[-1472,1074,-1494,1087,-1497,1095,-1494,1112,-1480,1125,-1480,1132,-1489,1137,-1500,1131,-1510,1129,-1519,1134,-1520,1147,-1513,1157,-1491,1173]],["Discesa San Nicolosio","residential",0,[3179,1741,3206,1651,3253,1591]],["","service",0,[3894,2115,3918,2078,3941,2042,3961,2034]],["","footway",0,[3941,2042,4053,1877,4080,1838]],["","footway",0,[4080,1838,4086,1826,4084,1814,4078,1800,4068,1788,4060,1782,4048,1772,4042,1769]],["","steps",0,[4042,1769,4007,1747,4027,1702]],["","steps",0,[3334,2168,3274,2260]],["","steps",0,[3274,2260,3235,2249]],["Via Edilio Raggio","residential",0,[3674,1998,3720,2033,3847,2104,3894,2115,3951,2127,4193,2184,4219,2203]],["","service",0,[3961,2034,3986,2028,4001,2035]],["Salita superiore della Rondinella","residential",0,[3253,1591,3129,1629,3035,1699,2935,1781]],["","service",0,[3531,1908,3330,1795]],["Discesa San Nicolosio","pedestrian",0,[3220,2323,3209,2320,3170,2316,3155,2314,3136,2311,3134,2375,3154,2378,3229,2392,3235,2379,3242,2364,3254,2338,3220,2323]],["","footway",0,[3497,2255,3398,2405]],["","steps",0,[3209,2320,3195,2373]],["Discesa San Nicolosio","residential",0,[3154,2367,3155,2314]],["Piazza della Meridiana","pedestrian",0,[3173,233,3044,136,2839,74,2581,22,2573,3]],["Piazza della Meridiana","pedestrian",0,[2574,90,2581,22]],["Piazza di Santa Maria degli Angeli","footway",0,[2886,-283,2897,-279,3088,-240]],["","footway",0,[2254,1718,2250,1706,2211,1578,2181,1474,1858,1505,1570,1578,1519,1594,1557,1723]],["","footway",0,[2283,1555,2211,1578]],["","footway",0,[1890,1612,1858,1505]],["","footway",0,[324,720,332,646,339,624]],["","footway",0,[302,643,332,646]],["","footway",0,[671,911,565,836]],["Salita superiore della Rondinella","residential",0,[2935,1781,2806,1955]],["Salita superiore della Rondinella","residential",0,[2806,1955,2332,2598]],["Salita Inferiore Sant'Anna","residential",0,[141,1168,213,1346]],["Largo della Zecca","pedestrian",0,[4676,1611,4582,1606,4513,1611,4477,1615,4459,1618,4416,1637,4368,1671,4336,1696,4318,1706,4306,1718,4292,1741,4283,1766,4198,1797,4180,1828,4174,1851,4182,1872,4466,1769,4497,1765,4512,1763,4527,1759,4496,1660,4496,1654,4502,1650,4576,1634,4678,1620,4676,1611]],["","footway",0,[-539,-288,-551,-302,-657,-415,-713,-468,-755,-662]],["","footway",0,[-870,-248,-653,-209,-551,-302]],["","footway",0,[-866,-475,-657,-415]],["","footway",0,[-1274,-499,-1315,-316]],["Via Edilio Raggio","residential",0,[4219,2203,4233,2226,4545,3017]],["","footway",0,[-539,-288,-181,111]],["Salita di Santa Caterina","pedestrian",0,[-870,-248,-1315,-316]],["Via Cesare Crosa di Vergagni","footway",0,[1557,1723,1608,1899,1611,1910]],["Via San Sebastiano","pedestrian",0,[-1137,-1496,-1151,-1438,-1165,-1347,-1180,-1254,-1181,-1245]],["Piazza dei Cappuccini","unclassified",0,[-1318,2028,-1412,2102,-1461,2141]],["Piazza dei Cappuccini","unclassified",0,[-1461,2141,-1384,2140,-1286,2118]],["","steps",0,[-1597,1258,-1636,1316,-1683,1358]],["","pedestrian",0,[4073,1750,4060,1782,4044,1821,4063,1835,4047,1861,4053,1877,4064,1912,4091,1873,4097,1863,4123,1873,4144,1842,4153,1820,4156,1796,4145,1768,4130,1762,4073,1750]],["Piazza Inferiore di Pellicceria","footway",0,[3507,-902,3439,-887,3406,-877]],["Piazza Inferiore di Pellicceria","footway",0,[3398,-1009,3373,-999]],["Vico di Pellicceria","footway",0,[3406,-877,3213,-852]],["Piazza Inferiore di Pellicceria","footway",0,[3444,-874,3439,-887,3398,-1009,3393,-1025,3344,-1192]],["","footway",0,[390,904,390,886,385,872,497,841,565,836,797,818,850,814,913,815]],["Via Carlo Targa","unclassified",0,[4160,1882,4164,1899,4591,2979,4637,2996,4858,2934]],["Largo della Zecca","unclassified",0,[4286,1713,4272,1725,4260,1733,4248,1742,4234,1754,4213,1769]],["","footway",0,[4286,1713,4277,1714]],["","footway",0,[4277,1714,4262,1714]],["","footway",0,[4307,1500,4266,1500]],["","footway",0,[4350,1499,4307,1500]],["Via Cairoli","pedestrian",0,[4343,1579,4350,1499]],["Via Giuseppe Garibaldi","pedestrian",0,[0,0,-18,-2]],["Vico Stella","pedestrian",0,[0,0,-3,-44]],["","footway",0,[-3,-44,-412,-486,-606,-618,-670,-661,-668,-682]],["","footway",0,[-704,-682,-753,-679]],["Via Venticinque Aprile","residential",0,[-706,-656,-704,-682]],["Piazza del Portello","secondary",0,[253,761,191,773,78,804,-61,839,-204,884]],["","service",0,[548,624,395,578,366,591]]];var Rt=(s,e,t)=>{let n=ft((s-e)/(t-e));return n*n*(3-2*n)},ls=s=>s<92.4?93:s<97?Re(93,65,Rt(s,92.4,97)):s<250?67:s<352?67+(s-250)*.74:143+75*Rt(s,354,366),Ce=(s,e)=>{let t=-5*Rt(s,325,425);t+=4*Rt(e,Re(16,30,Rt(s,0,20)),52)*(1-Rt(s,262,300)),t-=6*Rt(-e,36,95)*Rt(s,5,45);let n=e-ls(s);return n>0&&(t+=52*(1-Math.exp(-n/(s<90?40:s<250?60:46)))),s<-22&&e>38&&(t+=24*Rt(-s,24,85)*Rt(e,40,84)*(1-Rt(e-ls(s),0,40))),t},wr=[{p:[[2,5],[-9,6],[-12,24],[-62,-24],[-64,-13],[-84,-23],[-88,-48],[-79,-66],[-62,-67],[-58,-60],[-40,-52],[-38,-48],[-20,-28],[-12,-18],[-2,-27],[2,-27]]},{a:6.69,p:[[-10,6],[2,5],[4,26],[29,50],[60,55],[62,62],[92,66],[92,80],[62,84],[44,91],[14,91],[-20,92],[-20,83],[0,80],[23,69],[15,50],[1,37],[-13,27]]},{p:[[26.3,4],[29.2,4],[29.4,54],[26.2,50]],a:6.69},{p:[[255,-34],[259.5,-34],[259,-3],[300,2],[312,8],[320,19],[316,30],[311,18],[258,20],[258,46],[254.9,46]]},{a:6.42,p:[[311,8],[320,18],[335,26],[384,44],[392,62],[412,80],[424,112],[436,126],[438,138],[470,141],[470,160],[438,162],[434,172],[412,174],[352,154],[354,139],[405,138],[426,142],[420,124],[406,98],[394,80],[366,56],[316,29]]}],cs=(s,e,t)=>{let n=!1;for(let i=0,r=t.length-1;i<t.length;r=i++){let o=t[i],f=t[r];o[1]>e!=f[1]>e&&s<(f[0]-o[0])*(e-o[1])/(f[1]-o[1])+o[0]&&(n=!n)}return n};var me=F.stone,Qe=F.plaster,Ke="#ddd6c8",_a="#565b5e",d1=[[-20,-12],[-45,-38],[-72,-55],[-74,-32],[1,0],[-5,16],[10,38],[30,58],[60,60],[85,70],[10,84],[-15,87],[258,1],[275,9],[300,10],[319,22],[345,33],[378,55],[404,92],[424,130],[398,146],[440,152],[460,150],[426,168]],wa=["#c9a468","#b9876a","#cfc0a0","#c48f5a","#b8a890","#d2b47a","#a87a62","#c2b08c","#bfa27a"],Ma=["#d9a860","#c9835a","#e0c48a","#b9684a","#d8b690","#c89a52","#e2d0a4","#c47a5e"],p1=["#40543f","#4a5a4a","#38483c","#5a6450"],m1=s=>{let e=[];for(let t=0;t<s.length;t+=2)e.push([s[t]/10,s[t+1]/10]);return e},g1=[["",5,0,[[313,13],[322,19],[336,27],[330,38],[317,30]],6.41],["",5,0,[[338,28],[358,35],[352,47],[331,38]],6.4],["",4,0,[[360,36],[382,45],[390,62],[372,56],[355,48]],6.415],["",5,0,[[390,64],[408,80],[414,98],[404,92],[388,76]],6.4],["",4,0,[[414,100],[424,124],[418,122],[406,98]],6.41],["gate",3,0,[[-10.5,22.5],[2,22.5],[2,30],[-9,30]],6.685],["",4,0,[[-7,30],[3,31],[14,47],[4,44]],6.68]].map(s=>[s[0],s[1],s[2],s[3].slice().reverse(),s[4]]),Pt=[...va.map((s,e)=>{let t=m1(s[3]),n=t.length,i=t.reduce((x,S)=>x+S[0],0)/n,r=t.reduce((x,S)=>x+S[1],0)/n,o=G(e,3),f=-9,m=99,h=s[0];return i<345&&i>-60&&r>91&&!h&&(f=o<.1?-9:6.7+.012*o),r>60&&r<92&&i>-45&&i<30&&(f=6.7),i<-22&&r>60&&(f=6.705),/Albini/.test(h)&&(f=7.93),/Galliera/.test(h)&&(f=6.7),/Scuola/.test(h)&&(f=7.3),/Ascensore/.test(h)&&(f=7.28),i>345&&i<388&&r>115&&r<176&&(f=7.2),i>388&&r>175&&r<222&&!h&&i<430&&(f=6.7),{i:e,nm:h,L:s[1],h:s[2],r:t,x:i,z:r,b:f,d:m}}),...g1.map((s,e)=>({i:500+e,nm:s[0],L:s[1],h:0,r:s[3],x:s[3][0][0],z:s[3][0][1],b:-9,d:s[4]})),{i:520,nm:"",L:4,h:0,r:[[346,130],[366,134],[372,150],[352,168],[330,172]].reverse(),x:354,z:150,b:-9,d:7.19}];for(let s of Pt){let e=0,t=s.r;for(let o=0;o<t.length;o++){let f=t[o],m=t[(o+1)%t.length];e+=f[0]*m[1]-m[0]*f[1]}e>0&&t.reverse(),s.y=Math.min(...t.map(o=>Ce(...o)))-.3,s.x0=Math.min(...t.map(o=>o[0])),s.x1=Math.max(...t.map(o=>o[0])),s.z0=Math.min(...t.map(o=>o[1])),s.z1=Math.max(...t.map(o=>o[1]));let n=/^Palazzo/.test(s.nm),i=G(s.i,9),r=s.L||(n?4.5:s.z>93&&s.x<345?5+Math.round(i*2):4+Math.round(i*3));s.top=s.y+.3+(s.h?s.h*.72:/Chiesa|church/i.test(s.nm)?17:/Torre/.test(s.nm)?24:/Ascensore/.test(s.nm)?9:r<2?4.6:n?r*4.35+1.2:r*3.35+1.9),s.z>93&&s.x<345&&(s.top+=Math.min(6,(Math.max(...t.map(o=>Ce(...o)))-s.y)*.45)),s.pal=n}for(let s of Ye)for(let e of s.rooms)if(e.garden&&s.n!==7)for(let t of Pt){if(t.d<8||t.b>7.3)continue;let n=0;for(let i=e.r[0]+1;i<e.r[2]-.6;i+=1.5)for(let r=e.r[1]+1;r<e.r[3]-.6;r+=1.5)cs(s.up?s.X-i:s.X+i,s.up?s.Z+r:s.Z-r,t.r)&&n++;n>2&&(t.b=7.35,(globalThis.__late??=[]).push([s.n,t.i,t.nm,n]))}for(let s of Ye)if(s.n===9)for(let e of Pt)cs(s.X+6,s.Z+2.5,e.r)&&(e.built=2.95);var Sa=[[/Negrone/,{c:"#cf9f7c",tr:"#e6dcc6",base:"#b9ab98",ped:1,bal:[1,2],doors:2,at:6.44,old:{c:"#c4a67c",tr:"#b8ab92"}}],[/Nicolò Interiano/,{c:"#c8b394",tr:"#9aa2a4",base:"#a79f90",mural:1}],[/dei Marmi/,{c:"#cfcabf",stripe:1,tr:Ke}],[/Balestrino/,{c:"#a9a69c",tr:"#cbc6b8",base:"#96928a",giant:1,at:6.665,old:{c:"#c9a873",tr:"#b8ab92"}}],[/Gerolamo Grimaldi/,{c:"#e3cf92",tr:"#e6dcc2",base:"#c08a76",ped:1,sh:"#3f6048",crest:1,at:6.3,old:{c:"#d2bd8c",tr:"#c9bda2",base:"#a88a78"}}],[/Gio Carlo/,{c:"#d0a866",tr:"#dcd2ba",base:"#a59a86",ped:1,bal:[1]}],[/Galliera/,{c:"#d8b078",tr:"#e0d6c0"}],[/Lamba/,{c:"#b0543c",tr:"#e0d4b8",ped:1,base:"#a79a86"}],[/Albini/,{c:"#b8b4a8",slab:1}],[/Luciano/,{c:"#c98f62",tr:"#dccfb4",ped:1}],[/Dodero/,{c:"#cfa25e",tr:"#dccfb4"}],[/Bartolomeo Lomellini/,{c:"#b5694c",tr:"#dccfb4",ped:1}],[/Giacomo Lomellini/,{c:"#d5b27a",tr:"#dccfb4",ped:1}],[/Raggio/,{c:"#c9a070",tr:"#dccfb4",ped:1}]];function Ta(s,e,t=null){let n=on(s),{A:i,K:r,B:o}=n,f=[];for(let a of Pt)for(let l=0;l<a.r.length;l++)f.push([a.r[l],a.r[(l+1)%a.r.length],a]);let m=new Map,h=(a,l)=>(a/12|0)*1e3+(l/12|0)+5e5;for(let a of f){let l=Math.ceil(Math.hypot(a[1][0]-a[0][0],a[1][1]-a[0][1])/6);for(let c=0;c<=l;c++){let g=h(Re(a[0][0],a[1][0],c/l)+200,Re(a[0][1],a[1][1],c/l)+200);m.has(g)||m.set(g,new Set),m.get(g).add(a)}}let x=(a,l,c,g)=>{let _=(y,T,p)=>(T[0]-y[0])*(p[1]-y[1])-(T[1]-y[1])*(p[0]-y[0]);return _(a,l,c)*_(a,l,g)<0&&_(c,g,a)*_(c,g,l)<0},S=(a,l,c)=>{let g=Math.ceil(Math.hypot(l[0]-a[0],l[1]-a[1])/6),_=new Set;for(let y=0;y<=g;y++)for(let T of m.get(h(Re(a[0],l[0],y/g)+200,Re(a[1],l[1],y/g)+200))??[])if(!(_.has(T)||T[2].d<9||T[2].b>7.1)&&(_.add(T),x(a,l,T[0],T[1])))return!1;return!0};Pt.forEach((a,l)=>{(t===null||l%2===t)&&R(a)});function R(a){if(jr(a.b))return;let l=a.r,c=l.length,g=G(a.i,1),_=a.z>70&&a.x<345,y=Sa.find(E=>E[0].test(a.nm))?.[1]??{},T=y.c??(_?Ma:wa)[G(a.i,2)*(_?8:9)|0],p=a.top-a.y;if(a.built&&(a={...a,d:a.built}),s.when(a.b,a.d,a.b>6.5&&a.b<6.9?3:9),/Torre di/.test(a.nm)){u(a);return}for(let E=0;E<c;E++){let C=l[E],P=l[(E+1)%c],v=Math.hypot(P[0]-C[0],P[1]-C[1]);if(v<.4)continue;let D=(P[0]-C[0])/v,U=(P[1]-C[1])/v,B=-U,N=D,k=(C[0]+P[0])/2,z=(C[1]+P[1])/2,V=0;{let j=0;for(let O of[.2,.5,.8]){let q=Re(C[0],P[0],O)+B*.7,Q=Re(C[1],P[1],O)+N*.7;for(let W of Pt)if(W!==a&&q>W.x0&&q<W.x1&&Q>W.z0&&Q<W.z1&&W.b<=a.b+.02&&W.d>=a.d-.01&&cs(q,Q,W.r)){j++,V=V?Math.min(V,W.top-a.y):W.top-a.y;break}}j<3&&(V=0)}if(V>=p-.6)continue;let H=0,K=999;for(let j of d1){let O=j[0]-k,q=j[1]-z,Q=Math.hypot(O,q);(O*B+q*N)/Q<.08||Q>150||Q<K&&(!(Q<60)||S([k+B*.4,z+N*.4],j,a))&&(K=Math.min(K,Q))}if(K<46?H=2:(K<120||_&&N<-.2)&&(H=1),!H&&!a.pal&&k>215&&k<300&&Math.abs(z)<60)for(let j of[[200,0],[222,0]]){let O=j[0]-k,q=j[1]-z;(O*B+q*N)/Math.hypot(O,q)>.15&&S([k+B*.4,z+N*.4],j,a)&&(H=1)}if(!a.pal&&!Sa.some(j=>j[0].test(a.nm))&&v>20&&H&&!/^gate$|Scuola|Ascensore/.test(a.nm)){let j=Math.round(v/12.5),O=[0];for(let q=1;q<j;q++)O.push(v*(q+.28*(G(a.i,E,q)-.5))/j);O.push(v);for(let q=0;q<j;q++){let Q=O[q+1]-O[q],W=[C[0]+D*O[q],C[1]+U*O[q]],X=[C[0]+D*O[q+1],C[1]+U*O[q+1]],te={...a,i:a.i+1e3*(q+1)+E*37},ee=(_?Ma:wa)[(G(a.i,2)*(_?8:9)+1+q*(1+(G(a.i,E,5)*3|0))|0)%(_?8:9)];s.face(W[0],a.y,W[1],D,-U,()=>{M(te,Q,p,V,{...y,c:q?ee:T},q?ee:T,H,G(te.i,1),E,W,X),q&&H===2&&s.rod([.02,Ce(...W)-a.y+.2,.1],[.02,p-.4,.1],.055,"#6a5a48",F.metal,6)})}continue}s.face(C[0],a.y,C[1],D,-U,()=>{y.at&&y.old?(s.when(a.b,y.at,3),M(a,v,p,V,{...y,ped:0,giant:0,crest:0,...y.old},y.old.c,H,g,E,C,P),s.when(y.at,a.d,3),M(a,v,p,V,y,T,H,g,E,C,P),s.when(a.b,a.d,a.b>6.5&&a.b<6.9?3:9)):M(a,v,p,V,y,T,H,g,E,C,P)})}A(a,p,y,T,g,_)}function I(a,l,c,g,_,y,T=16){let p=tt(_*991|0);for(let E=0;E<T;E++){let C=p()*6.28,P=Math.sqrt(p())*.24*g,v=(.08+p()*.36)*g,D=(.16+.1*p())*g,U=p()*6.28,B=a+Math.cos(C)*P,N=l+v,k=c+Math.sin(C)*P*.7,z=Math.cos(U),V=Math.sin(U),H=(p()-.3)*.9,K=y&&p()<.4?y:["#3c4a26","#51602f","#2c3a20","#667038"][p()*4|0];s.quad([[B,N,k],[B+z*D*.5-V*D*.3,N+H*D*.5,k+V*D*.5+z*D*.3],[B+z*D,N+H*D*.7,k+V*D],[B+z*D*.5+V*D*.3,N+H*D*.5,k+V*D*.5-z*D*.3]],[z*.4,.8,.45],K,F.cloth,[.6,.9,1,.9],p(),0)}}function L([a,l,c,g],_,y){let T=(c-a)/2;for(let p of[-1,1]){let E=p<0?a-T/2-.03:c+T/2+.03,C=p*(.05+.1*G(a,p,y)),P={rot:[0,C,0],seed:y};o(E,(l+g)/2,.05,T,g-l,.04,_,F.slat,{...P,skip:"-z-y"});for(let v of[l+.05,(l+g)/2,g-.05])o(E,v,.075,T,.085,.02,_,F.wood,{...P,skip:"-z-x+x"});for(let v of[-1,1])o(E+v*(T/2-.03),(l+g)/2,.075,.06,g-l,.02,_,F.wood,{...P,aux:1,skip:"-z-x+x-y+y"})}}function w([a,l,c,g],_,y){let T={seed:G(a,l)};for(let p of[a-_/2,c+_/2])o(p,(l+g)/2,.018,_,g-l,.05,y,me,{...T,skip:"-z-y+y"});o((a+c)/2,g+_/2,.024,c-a+2*_,_,.07,y,me,{...T,skip:"-z"}),o((a+c)/2,l-.05,.07,c-a+2*_+.1,.1,.24,y,me,{...T,skip:"-z",ao:[1,.5]})}if(t!==1)for(let a of Ye){if([7,9,10].includes(a.n)||!a.W)continue;let l=a.up?a.X-a.W:a.X,c=a.up?a.Z+(a.Dx??a.D)+.02:a.Z-a.D-.02,g=Math.round(a.W/3.7),_=["#40543f","#4a5a4a","#8b8f8c","#5a6450"][a.n%4],y=a.W,T=a.n===18?"#dcc7a2":"#cfc4ab";s.when((a.fb??a.b)+a.H/30+.1,99,3),s.at(a.up?l:l+a.W,0,c,a.up?0:2,()=>{let p=Ce(l+y/2,c+(a.up?2:-2));for(let E=0;E<g;E++)for(let[C,[P,v,D]]of[[2.1,1.7,1.1],[5.3,.9,1],[8.3,2.5,1.25],[12.4,1.5,1.15],[16,1.7,1.15],[19.5,1,1.1]].entries()){if(P+v>a.H-.7||P<p+.8&&C)continue;let U=y*(E+.5)/g,B=[U-D/2,P,U+D/2,P+v],N=G(E,C,a.n);N<.06||a.doors.some(k=>k.k===0&&k.a==="x"&&Math.abs(k.d-a.D)<1.3&&Math.abs(y-U-k.x)<(k.w+D)/2+.35&&P<k.h+.7)||(s.quad([[B[0],B[1],.015],[B[2],B[1],.015],[B[2],B[3],.015],[B[0],B[3],.015]],[0,0,1],N<.3&&C?_:"#111",N<.3&&C?F.slat:F.glass,[.85,.85,.45,.45],N,[-.5,.5,.5,-.5]),w(B,.14,T),C>1&&C!==5&&N>.3&&L(B,_,N))}for(let E of[6.6,11.8])E<a.H-3&&n.mould(0,y,E,0,[[.1,.06],[.08,.14]],T,{turn:0});n.mould(0,y,a.H-.4,0,[[.12,.1],[.12,.24],[.1,.4]],T,{turn:.3});for(let E of[.5,y-.5])s.rod([E,p,.1],[E,a.H-.4,.1],.06,"#6a5a48",F.metal,6)})}function M(a,l,c,g,_,y,T,p,E,C,P){let v=Ce(...C)-a.y,D=Ce(...P)-a.y,U=Y=>Re(v,D,Y/l),B=Math.max(v,D),N=a.pal,k=_.tr??(G(a.i,4)<.5?"#c4bba6":"#d8cdb4"),z=N?5:3.6+.7*G(a.i,21),V=c-B,H=Math.max(0,Math.round((V-z-.5)/(N?4.7:3.05+.55*G(a.i,22)))),K=N?0:G(a.i,23)*5|0,j=N?1.3:.84+.3*G(a.i,24),O=H?(V-z-.6)/H:0,q=N?4.1:3+.4*p,Q=l<2.2?0:Math.max(1,Math.round((l-.6)/q)),W=Y=>.3+(l-.6)*(Y+.5)/Q,X=s.cur.slice(),te=T===2,ee=te&&!N&&l>4,re=[],le=[];if(/^gate$/.test(a.nm)&&l>8&&P[1]<28&&C[1]<28){b(l,c,y);return}let ve=_.sh??p1[G(a.i,6)*4|0],Ee=(Y,J)=>0;for(let Y=0;Y<=H;Y++)for(let J=0;J<Q;J++){let se=W(J),ue=B+(Y?z+(Y-1)*O:0),ce=j,fe=!N&&Y&&T===2&&(K===1?Y===1:K===2?Y<H&&J===Q>>1:K===3?Y===2&&J%2===0:0),xe=N?Y===1||Y===3?2.5:1.3:fe?2.35:Y===H&&H>2?K===4?.8:1.2:Y===1?1.95:1.65;if(!(Y&&(ue+.8+xe>c-.55||ue+.4<g))&&!(!Y&&g)&&!(Y&&G(a.i,E,J,Y)<(T?.03:.15)))if(Y){let ae=ue+(N?.9:fe?.12:.78),pe=[se-ce/2,ae,se+ce/2,ae+xe];T===2?(re.push(pe),le.push(()=>{Ge(pe,Y,J),fe&&Ie(se,ae,ce)})):le.push(()=>et(pe,Y,J))}else if(T===2){let ae=N?(_.doors===2?J===Q>>2||J===Q-1-(Q>>2):J===Q>>1)&&l>12:J%3===(G(a.i,E)*3|0),pe=U(se);if(ae){let de=N?2.6:1.25,Oe=N?4.1:2.75,Xe=[se-de/2,pe-.3,se+de/2,pe+Oe];re.push(Xe),le.push(()=>ut(Xe,se,pe,de,Oe))}else if(ee&&G(a.i,E,J,7)<.8){let de=[se-1.02,pe-.3,se+1.02,pe+2.95];re.push(de),le.push(()=>ds(de,se,pe,J))}else{let de=[se-.55,B+1.5,se+.55,B+(N?3.4:2.9)];re.push(de),le.push(()=>{r.reveal(de,0,.25,y,Qe,p),_e(de,-.2,J),w(de,.14,k),ze(de)})}}else T===1&&G(J,E,a.i)<.8&&le.push(()=>{let ae=U(se);s.quad([[se-.8,ae,.03],[se+.8,ae,.03],[se+.8,ae+2.7,.03],[se-.8,ae+2.7,.03]],[0,0,1],G(J,a.i)<.5?"#3a332a":"#5a4a38",F.wood,[.5,.5,.7,.7],p)})}if(_.stripe)for(let Y=Math.max(0,g),J=0;Y<c-.01;Y+=.62,J++)n.wall(0,l,Y,Math.min(c,Y+.62),0,J%2?"#4a4c4c":"#d6d0c2",re,G(J,a.i),me,0,[1,1]);else _.slab?n.wall(0,l,g,c,0,y,re,p,me,0):n.wall(0,l,Math.max(0,g),c,0,y,re,p,Qe,0);if(_.base&&T&&!g&&(n.wall(0,l,0,B+z-.3,.02,_.base,re.map(Y=>[Y[0]-.1,Y[1],Y[2]+.1,Y[3]+.1]),p,me,0),T===2&&n.blocks&&n.blocks(0,l,B,B+z-.35,.02,_.base,re.map(Y=>[Y[0]-.22,Y[1]-.2,Y[2]+.22,Y[3]+.22]),{w:1.3,h:.52,out:.07})),le.forEach(Y=>Y()),T&&!_.slab&&(H&&!g&&(T===2?n.mould(0,l,B+z-.25,0,[[.12,.05],[.1,.14]],k,{turn:0}):o(l/2,B+z-.15,.05,l,.22,.1,k,me,{skip:"-z"})),T===2?n.mould(0,l,c-.42,0,[[.12,.1],[.12,.24],[.1,.38]],k,{turn:.3}):o(l/2,c-.16,.14,l,.32,.28,k,me,{skip:"-z",ao:[1,.5]}),g||o(l/2,B*.5+.35,.03,l,B+.7,.07,"#8a867c",me,{skip:"-z"}),T===2&&!N&&l>6&&G(a.i,E,8)<.55))for(let Y of[.14,l-.14])for(let J=B+.6,se=0;J<c-.6;J+=.5,se++)s.quad([[Y-.14-se%2*.1,J,.012],[Y+.14+se%2*.1,J,.012],[Y+.14+se%2*.1,J+.46,.012],[Y-.14-se%2*.1,J+.46,.012]].map(ue=>[ft(ue[0],0,l),ue[1],ue[2]]),[0,0,1],k,Qe,[1,1,1,1],G(se,Y));if(_.stripe&&T&&l>14){let Y=B+z+.75;for(let J=0;J<Q-1;J++){let se=(W(J)+W(J+1))/2;s.quad([[se-.5,Y,.03],[se+.5,Y,.03],[se+.5,Y+2,.03],[se-.5,Y+2,.03]],[0,0,1],"#77736b",me,[.6,.6,.4,.4],.3),i.ring(se,.5,Y+2,.5,.16,.14,["#d8d2c4","#55585a"],9),o(se,Y-.06,.14,1.25,.14,.34,Ke,me,{skip:"-z"});for(let ue of[-1,1])o(se+ue*.58,Y+1,.06,.14,2,.12,Ke,me,{skip:"-z"});n.statue(se,Y+.02,.13,1.95,"#d8d2c4",["stand","hold"][J%2],J%2?1:-1)}}if(_.giant&&T===2&&l>14){let Y=Q+1;for(let J=0;J<Y;J++)n.pilaster(.45+(l-.9)*J/(Y-1),B+z+.1,c-.45,0,.72,"#c3beb0","cor",{out:.2,fl:4})}if(_.mural&&T&&l>9&&d(l,B+z,c,Q,W,O),_.crest&&T===2&&l>20&&ui(l,c,k),N&&T===2&&_.bal)for(let Y of _.bal){let J=B+z+(Y-1)*O+.55;for(let se of _.doors===2?[W(Q>>2),W(Q-1-(Q>>2))]:[W(Q>>1)]){o(se,J,.5,3.4,.16,1,Ke,me,{ao:[1,.4]});for(let ue of[-1.3,-.45,.45,1.3])n.scroll(se+ue,J-.06,0,.6,.22,.7,Ke);i.rail(se-1.65,se+1.65,J+.08,.88,.95,Ke,{post:1.65});for(let ue of[-1,1])o(se+ue*1.6,J+.55,.46,.18,.95,.8,Ke,me)}}if(T===2&&l>7&&G(a.i,E,12)<.8){let Y=ft(W(0)+q/2,.5,l-.5),J=U(Y)+3.9;s.when(Math.max(6.3,X[0]),X[1],0),hi(Y,J),s.cur=X}s.cur=X;function Ie(Y,J,se){let ue=s.cur.slice();s.when(Math.max(6.35,ue[0]),ue[1],3);let ce=se+1;o(Y,J-.06,.36,ce,.1,.74,"#b9b2a2",me,{skip:"-z",ao:[1,.45]});for(let ae of[-1,1])o(Y+ae*(ce/2-.22),J-.24,.24,.12,.26,.42,"#a59e8e",me,{skip:"-z",ao:[1,.45]});let fe="#22201e";for(let ae of[.08,.92])s.rod([Y-ce/2+.04,J+ae,.69],[Y+ce/2-.04,J+ae,.69],.014,fe,F.metal,4);for(let ae of[-1,1])for(let pe of[.08,.92])s.rod([Y+ae*(ce/2-.04),J+pe,.02],[Y+ae*(ce/2-.04),J+pe,.69],.014,fe,F.metal,4);let xe=Math.round(ce/.17);for(let ae=0;ae<=xe;ae++)o(Y-ce/2+.04+(ce-.08)*ae/xe,J+.5,.69,.016,.84,.016,fe,F.metal,{skip:"+y-y-z"});if(G(Y,J,a.i)<.5)for(let ae of[-.3,.25])I(Y+ae*ce*.6,J+.92,.66,.7,G(Y,ae,J)+2,["#b03c3c","#c98a86","#c8703a"][G(Y,J)*3|0],12);s.cur=ue}function _e(Y,J,se){let[ue,ce,fe,xe]=Y;s.quad([[ue,ce,J],[fe,ce,J],[fe,xe,J],[ue,xe,J]],[0,0,1],"#111",F.glass,[1,1,.55,.55],G(ue,ce,a.i),[-.5,.5,.5,-.5]);let ae="#c9c2b2",pe={skip:"-z",ao:.8,seed:.4};o((ue+fe)/2,(ce+xe)/2,J+.03,.08,xe-ce,.06,ae,F.wood,pe);for(let de of[ue+.04,fe-.04])o(de,(ce+xe)/2,J+.03,.08,xe-ce,.06,ae,F.wood,pe);for(let de=1;de<3;de++)o((ue+fe)/2,ce+(xe-ce)*de/3,J+.025,fe-ue,.04,.04,ae,F.wood,pe)}function ze(Y){for(let J=1;J<6;J++){let se=Re(Y[0],Y[2],J/6);o(se,(Y[1]+Y[3])/2,-.04,.022,Y[3]-Y[1],.022,"#26231f",F.metal,{skip:"+y-y-z"})}for(let J=1;J<3;J++)o((Y[0]+Y[2])/2,Re(Y[1],Y[3],J/3),-.04,Y[2]-Y[0],.022,.03,"#26231f",F.metal,{skip:"-z"})}function Ge(Y,J,se){let[ue,ce,fe,xe]=Y,ae=G(a.i,E,se,J);if(r.reveal(Y,0,.22,y,Qe,p),_e(Y,-.18,se),w(Y,N?.17:.12,k),N&&_.ped&&xe-ce>2?n.gable((ue+fe)/2,fe-ue+.75,xe+.24,0,se%2?"seg":"tri",k):!N&&G(a.i,11)<.5&&s.quad([[ue-.16,xe+.14,.03],[fe+.16,xe+.14,.03],[(ue+fe)/2+.03,xe+.42,.03],[(ue+fe)/2-.03,xe+.42,.03]],[0,0,1],k,Qe,[1,1,.8,.8],p),J&&!(N&&!_.sh)){let pe=s.cur.slice();if(ae<.9)if(s.when(Math.max(6.15,pe[0]),pe[1],3),ae<.22){let de=(fe-ue)/2;for(let Oe of[-1,1])o((ue+fe)/2+Oe*de/2,(ce+xe)/2,-.03,de-.02,xe-ce,.05,ve,F.slat,{skip:"-z",seed:ae})}else L(Y,ve,ae);s.cur=pe}if(!N&&ae>.86){o((ue+fe)/2,ce+.06,.17,fe-ue,.15,.2,"#7a4a34",F.wood);for(let pe of[-.28,0,.28])I((ue+fe)/2+pe,ce+.1,.18,.75,ae+pe+1,["#b03c3c","#c98a86","#c8703a"][(ae*99|0)%3])}else if(!N&&ae>.79&&J>1){s.rod([ue-.35,ce-.28,.5],[fe+.35,ce-.28,.5],.008,"#5a564c",F.metal,3);for(let pe of[ue-.35,fe+.35])s.rod([pe,ce-.25,0],[pe,ce-.28,.5],.01,"#2a2725",F.metal,4);for(let pe=0;pe<4;pe++){let de=ue-.28+pe*.42,Oe=.45+.35*G(pe,ae),Xe=["#d9d4c6","#8f9ca6","#c9bfa8","#a8604e"][(pe+(ae*50|0))%4];s.sheet((it,fi)=>[de+it*.36,ce-.28-fi*Oe,.5+.03*Math.sin(it*6+pe)*fi],4,2,Xe,F.cloth,{aux:(it,fi)=>fi*.5})}}}function et(Y,J,se){let[ue,ce,fe,xe]=Y,ae=G(a.i,E,se,J),pe=.02;if(T){s.quad([[ue,ce,pe],[fe,ce,pe],[fe,xe,pe],[ue,xe,pe]],[0,0,1],"#111",F.glass,[.9,.9,.5,.5],ae,[-.5,.5,.5,-.5]);for(let[de,Oe]of[[ce-.14,.13],[xe,.14]])s.quad([[ue-.15,de,.06],[fe+.15,de,.06],[fe+.15,de+Oe,.06],[ue-.15,de+Oe,.06]],[0,.3,1],k,me,[1,1,1,1],ae);if(!N||_.sh){let de=s.cur.slice();s.when(Math.max(6.15,de[0]),de[1],3);let Oe=(fe-ue)/2;for(let Xe of[-1,1]){let it=Xe<0?ue-Oe/2:fe+Oe/2;s.quad([[it-Oe/2,ce,pe+.03],[it+Oe/2,ce,pe+.03],[it+Oe/2,xe,pe+.03],[it-Oe/2,xe,pe+.03]],[0,0,1],ve,F.slat,[.9,.9,.7,.7],ae)}s.cur=de}}else s.quad([[ue,ce,pe],[fe,ce,pe],[fe,xe,pe],[ue,xe,pe]],[0,0,1],ae<.35?ve:"#2a2a28",ae<.35?F.slat:F.stone,[.9,.9,.5,.5],ae)}function ut(Y,J,se,ue,ce){if(r.reveal(Y,0,.45,N?k:y,N?me:Qe,p),N){o(J,se+ce/2,-.4,ue,ce,.08,"#4a3626",F.wood,{aux:1});for(let fe of[-1,1])for(let xe of[.24,.62])o(J+fe*ue*.25,se+ce*xe,-.34,ue*.36,ce*.3,.05,"#54402c",F.wood,{aux:1});for(let fe of[-1,1])o(J+fe*(ue/2+.42),se+.3,.3,.62,.6,.6,Ke,me),i.column(J+fe*(ue/2+.42),se+.6,.3,ce-.5,.2,Ke,12);n.mould(J-ue/2-.8,J+ue/2+.8,se+ce+.12,0,[[.2,.5],[.28,.44],[.14,.66]],Ke),n.gable(J,ue+1.5,se+ce+.74,0,"seg",Ke,{h:.7,out:.6,br:1}),n.shield(J,se+ce+1.35,.1,.55,Ke)}else{o(J,se+ce/2,-.36,ue,ce,.07,["#4a3a2a","#3d4a3c","#5a3a2a","#3a3f48"][G(Sn(J),a.i)*4|0],F.wood,{aux:1});for(let fe of[-1,1])for(let xe of[.22,.62])o(J+fe*ue*.25,se+ce*xe,-.31,ue*.38,ce*.3,.04,"#54432f",F.wood,{aux:1});r.trim([Y[0],se,Y[2],Y[3]],.02,.2,Ke),o(J,se+.05,.12,ue+.5,.14,.5,"#a8a294",me)}}function Sn(Y){return Math.round(Y*10)}function ds(Y,J,se,ue){let ce=G(a.i,E,ue,5),fe=s.cur.slice(),xe=["#3b4a40","#5a2f28","#2f3c4a","#4a3a2a","#6a5a3a"][ce*5|0],ae=Y[2]-Y[0],pe=(de,Oe)=>s.when(Math.max(de,fe[0]),Math.min(Oe,fe[1]),3);r.reveal(Y,0,.35,y,Qe,p),r.trim([Y[0],se,Y[2],Y[3]],.02,.18,Ke),pe(-9,6.5),o(J,se+1.5,-1.3,ae,3,.06,"#2a231b",F.wood,{ao:[.5,.3]});for(let de of[-1,1])s.quad([[J+de*ae/2,se,-.35],[J+de*ae/2,se,-1.3],[J+de*ae/2,se+2.95,-1.3],[J+de*ae/2,se+2.95,-.35]],[-de,0,0],"#4a4034",Qe,[.5,.3,.3,.4],ce);if(ce<.6){o(J-.35,se+.5,-.15,ae-.7,1,.35,"#9a9284",me),o(J-.35,se+1.04,-.1,ae-.6,.1,.5,"#b0a898",me),o(J-.35,se+2.5,.42,ae-.66,.05,.95,"#5a4530",F.wood,{rot:[.5,0,0]});for(let de=0;de<4;de++)o(J-.85+de*.33,se+1.18,-.05,.2,.18,.2,["#b8863a","#8a4a2e","#9a9a5a","#c8b888"][(de+(ce*40|0))%4],F.cloth,{rot:[.2,de,.1]})}else for(let de=0;de<7;de++)o(Y[0]+(de+.5)*ae/7,se+1.47,-.2,ae/7-.015,2.94,.05,de%2?"#5f5340":"#574b3a",F.wood,{aux:1,ao:[.9,.6]});pe(6.5,99),o(J,se+.3,-.12,ae,.6,.1,xe,F.wood),o(J,se+2.72,-.1,ae,.46,.14,xe,F.wood),s.quad([[Y[0],se+.6,-.16],[Y[2],se+.6,-.16],[Y[2],se+2.5,-.16],[Y[0],se+2.5,-.16]],[0,0,1],"#111",F.glass,[1,1,.55,.55],.2+.3*ce,[-.5,.5,.5,-.5]);for(let de of[-ae/2+.05,-ae/6,ae/6,ae/2-.05])o(J+de,se+1.5,-.1,.07,2.2,.08,xe,F.wood);if(o(J,se+3.22,.07,ae+.5,.42,.1,xe,F.wood,{ao:[1,.7]}),o(J,se+3.22,.125,ae+.34,.24,.01,["#d8c48a","#e0d6c0"][ce*9%2|0],F.wood),G(ce,3)<.5){let Oe=["#a8452f","#3f5a48","#b88a3a","#6a7f8c"][G(ce,4)*4|0];s.when(Math.max(6.75,fe[0]),fe[1],3),s.sheet((Xe,it)=>[J+(Xe-.5)*(ae+.4),se+3.02-.75*it-.05*Math.sin(it*3.14),.1+1.25*it],10,4,Oe,F.awning,{paint:Xe=>Math.floor(Xe*10+1e-4)%2?"#d8cfba":Oe,seed:ce}),s.sheet((Xe,it)=>[J+(Xe-.5)*(ae+.4),se+2.27-it*.2,1.35],10,1,Oe,F.cloth,{paint:Xe=>Math.floor(Xe*10+1e-4)%2?"#d8cfba":Oe,aux:(Xe,it)=>it*.3})}else if(ce<.75){s.when(Math.max(6.75,fe[0]),fe[1],3);for(let de=0;de<3;de++){let Oe=J-.6+de*.6;o(Oe,se+.18,.42,.5,.38,.42,"#97784d",F.wood);for(let Xe=0;Xe<6;Xe++)o(Oe-.15+Xe%3*.15,se+.42,.32+(Xe/3|0)*.16,.11,.11,.11,["#d9781f","#93332a","#c9a63a","#6f7f3a","#8a5a7a"][(de+(ce*30|0))%5],F.cloth,{rot:[.5,Xe*.7,.6],skip:"-y"})}}s.cur=fe}function hi(Y,J){let[se,ue,ce]=s.world(Y,J+.12,1);s.rod([Y,J+.5,-.15],[Y,J+.5,1.05],.022,"#22201e",F.metal,6),s.rod([Y,J,.02],[Y,J+.47,.8],.015,"#22201e",F.metal,5),o(Y,J+.42,1,.34,.05,.34,"#1c1a19",F.metal),o(Y,J+.5,1,.2,.12,.2,"#1c1a19",F.metal),o(Y,J-.14,1,.2,.04,.2,"#1c1a19",F.metal);for(let[fe,xe]of[[1,1],[1,-1],[-1,1],[-1,-1]])s.rod([Y+fe*.14,J+.4,1+xe*.14],[Y+fe*.085,J-.13,1+xe*.085],.01,"#1c1a19",F.metal,4);e.push([se,ue,ce,"lantern",Math.max(6.32,X[0]),X[1]])}function ui(Y,J,se){for(let ae=0;ae<14;ae++){let pe=(ae+.5)/14*2-1,de=.5+1.5*Math.cos(pe*1.45)**1.5;o(Y/2+pe*7/2,J+de/2,.1,7/14+.01,de,.5,_.c,Qe,{seed:p}),o(Y/2+pe*7/2,J+de+.06,.12,7/14+.06,.13,.62,se,me)}i.rail(.3,Y/2-7/2,J,.1,.95,se,{}),i.rail(Y/2+7/2,Y-.3,J,.1,.95,se,{});let fe=J-3.4,xe=W(1)+q/2;s.quad([[xe-.8,fe-.7,.03],[xe+.8,fe-.7,.03],[xe+.8,fe+.9,.03],[xe-.8,fe+.9,.03]],[0,0,1],"#e8dcc0",Qe,[1,1,1,1],.3);for(let ae=0;ae<9;ae++){let pe=Math.PI*(1.1+.8*ae/8);s.rod([xe,fe+.7,.04],[xe+Math.cos(pe)*1.1*Math.min(1,.7/Math.abs(Math.cos(pe)+.001)),fe+.7+Math.sin(pe)*1.25,.04],.012,"#6a4a3a",F.wood,3)}s.rod([xe,fe+.7,.03],[xe,fe+.25,.5],.018,"#2a2624",F.metal,4)}}function d(a,l,c,g,_,y){for(let T=0;T<=g;T++){let p=T===0?.55:T===g?a-.55:(_(T-1)+_(T))/2;for(let E=0;E<2;E++){let C=l+.55+E*y*1,P=Math.min(2.7,y-1);if(C+P>c-.7)continue;s.quad([[p-.55,C,.025],[p+.55,C,.025],[p+.55,C+P,.025],[p-.55,C+P,.025]],[0,0,1],"#7f8f96",Qe,[1,1,1,1],.4),s.quad([[p-.47,C+.08,.03],[p+.47,C+.08,.03],[p+.47,C+P-.08,.03],[p-.47,C+P-.08,.03]],[0,0,1],["#c9a47a","#a86a50"][(T+E)%2],Qe,[1,1,.8,.8],.6);let v=["#e2c9a4","#8a4a3a","#4a6a7c","#c98f4a"],D=(B,N,k,z,V)=>s.quad([[p+B-N/2,C+k,.034],[p+B+N/2,C+k,.034],[p+B+N*.35,C+k+z,.034],[p+B-N*.35,C+k+z,.034]],[0,0,1],V,Qe,[.8,.8,1,1],.5),U=P/2.7;D(0,.5,.2*U,1.1*U,v[1+(T+E)%3]),D(.02,.36,1.2*U,.55*U,v[1+(T+E+1)%3]),D(.03,.2,1.75*U,.28*U,v[0]),D(-.25,.1,.95*U,.8*U,v[0]),D(.28,.1,1.1*U,.75*U,v[0]),D(-.12,.12,.15*U,.2*U,v[0]),D(.12,.12,.15*U,.2*U,v[0])}}}function b(a,l,c){let g="#b8b0a0",_=(a-1.4)/3;n.wall(0,a,5.4,l,0,c,[],.4,Qe,0);for(let y=0;y<4;y++){let T=.35+y*(a-.7)/3;o(T,2.7,-.1,.7,5.4,.7,g,me)}for(let y=0;y<3;y++){let T=.7+y*(a-.7)/3,p=T+(a-.7)/3-.7;i.fill(T,p,3.2,(p-T)/2,5.4,.25,1.6,g,me,{n:12,seed:.4}),i.ring((T+p)/2,(p-T)/2,3.2,(p-T)/2,.3,.25,["#8a8478","#cfc8b8"],11),s.quad([[T,0,-1.3],[p,0,-1.3],[p,5,-1.3],[T,5,-1.3]],[0,0,1],"#6a6458",F.block,[.5,.5,.3,.3],.3),n.mask((T+p)/2,1.75,-1.28,.5,"#a8a090"),s.rod([(T+p)/2,1.6,-1.05],[(T+p)/2,.75,-.75],.025,"#a8c0c8",F.glass,5),o((T+p)/2,.35,-.35,p-T,.7,.18,g,me),s.quad([[T,.6,-1.25],[p,.6,-1.25],[p,.6,-.42],[T,.6,-.42]],[0,1,0],"#1a2426",F.glass,[1,1,1,1],.9,0)}n.mould(0,a,5.3,.25,[[.15,.1],[.2,.25],[.12,.35]],g);for(let y=0;y<3;y++){let T=[1.5+y*(a-3)/2-.55,7,1.5+y*(a-3)/2+.55,8.8];s.quad([[T[0],T[1],.02],[T[2],T[1],.02],[T[2],T[3],.02],[T[0],T[3],.02]],[0,0,1],"#111",F.glass,[1,1,.5,.5],.7,[-.5,.5,.5,-.5]),r.trim(T,.02,.14,Ke,1)}}function A(a,l,c,g,_,y){let T=a.r,p=T.length,E=0,C=1,P=0;for(let _e=0;_e<p;_e++){let ze=T[_e],Ge=T[(_e+1)%p],et=Math.hypot(Ge[0]-ze[0],Ge[1]-ze[1]);et>E&&(E=et,C=(Ge[0]-ze[0])/et,P=(Ge[1]-ze[1])/et)}let v=T.map(_e=>[_e[0]*C+_e[1]*P,-_e[0]*P+_e[1]*C]),D=Math.min(...v.map(_e=>_e[0])),U=Math.max(...v.map(_e=>_e[0])),B=Math.min(...v.map(_e=>_e[1])),N=Math.max(...v.map(_e=>_e[1])),k=(U-D)/2,z=(N-B)/2,V=(D+U)/2,H=(B+N)/2,K=a.y+l,j=c.slab||G(a.i,13)<(y?.45:.12)&&!a.pal,O=Math.min(k,z,5.5)*.96,q=(k-O)/k,Q=(z-O)/z,W=j?0:O*.52,X=1+.35/Math.min(k,z),te=(_e,ze,Ge,et)=>{let ut=V+(_e[0]-V)*ze,Sn=H+(_e[1]-H)*Ge;return[ut*C-Sn*P,et,ut*P+Sn*C]},ee=a.b>6&&y&&G(a.i,14)<.5?"#8a5040":G(a.i,15)<.2?"#9a6248":_a;if(!j)for(let _e=0;_e<p;_e++){let ze=v[_e],Ge=v[(_e+1)%p],et=te(ze,X,X,K),ut=te(Ge,X,X,K),Sn=te(Ge,q,Q,K+W),ds=te(ze,q,Q,K+W),hi=ut[0]-et[0],ui=ut[2]-et[2],Y=Math.hypot(hi,ui)||1;s.quad([et,ut,Sn,ds],[-ui/Y*.45,.9,hi/Y*.45],ee,F.roof,[1,1,1,1],_,[0,0,O*1.1,O*1.1])}let re=j?1:q,le=j?1:Q,ve=te([V,H],1,1,K+W);for(let _e=0;_e<p;_e++){let ze=te(v[_e],re,le,K+W),Ge=te(v[(_e+1)%p],re,le,K+W);s.quad([ze,Ge,ve,ve],[0,1,0],j?"#9a6a52":ee,j?me:F.roof,[1,1,1,1],_,0)}if(E<5)return;let Ee=G(a.i,16),Ie=te([V+(Ee-.5)*k*.6,H],1,1,0);if(o(Ie[0],K+W+.7,Ie[2],.8,1.6,.6,"#a88a6c",Qe,{rot:[0,Math.atan2(-P,C),0]}),o(Ie[0],K+W+1.55,Ie[2],1,.1,.8,"#8a867c",me,{rot:[0,Math.atan2(-P,C),0]}),j&&E>7){let _e=s.cur.slice();for(let ze=0;ze<p;ze++){let Ge=T[ze],et=T[(ze+1)%p],ut=Math.hypot(et[0]-Ge[0],et[1]-Ge[1]);ut<1||s.face(Ge[0],K,Ge[1],(et[0]-Ge[0])/ut,-(et[1]-Ge[1])/ut,()=>{o(ut/2,.5,-.1,ut,1,.2,g,Qe,{ao:[1,.7]})})}if(y)for(let ze=0;ze<3;ze++){let Ge=te([V+(G(ze,a.i)-.5)*k*1.2,H+(G(ze,a.i,2)-.5)*z*1.2],1,1,K);I(Ge[0],K+.5,Ge[2],3.2,G(ze,a.i,3),ze%2?"#a83a3a":void 0,12)}s.cur=_e}else Ee<.3&&k>6&&!a.pal&&s.face(ve[0],K+W,ve[2],C,-P,()=>{o(0,1.1,0,3.4,2.4,3,g,Qe,{seed:_}),o(0,2.4,0,3.9,.16,3.5,_a,me),o(.3,1.1,1.51,.9,1.5,.04,"#2a2a28",me)})}function u(a){s.when(6.62,99,9);let l=Ce(a.x,a.z),c="#d9d2c2";i.turn(a.x,l-2,a.z,[[0,3.1],[2.6,3.1],[2.8,2.7],[11,2.6],[11.2,3],[11.5,3],[11.6,2.6],[19,2.5],[19.2,3.3],[19.6,3.4]],c,Qe,8);for(let g=0;g<8;g++){let _=(g+.5)*Math.PI/4;s.face(a.x+Math.sin(_)*2.42,l,a.z+Math.cos(_)*2.42,Math.cos(_),Math.sin(_),()=>{for(let y of[3,7.5,12,15.5])(g+y|0)%2||(o(0,y+.7,.05,.8,1.7,.06,"#2a2c2c",me),o(0,y+1.65,.07,1.1,.16,.12,Ke,me));for(let y=0;y<5;y++)o(-1.1+y*.55,18,.75,.09,.8,.09,Ke,me);o(0,18.45,.75,2.6,.12,.18,Ke,me)})}i.turn(a.x,l+17.6,a.z,[[0,1.7],[3.2,1.6],[3.3,2],[3.6,2],[3.7,1.7],[4.6,1.3],[5.3,.5],[5.9,.1]],c,me,12),i.turn(a.x,l+21.2,a.z,[[0,1.75],[.9,1.35],[1.6,.55],[2.3,.06]],"#6a7478",me,12)}}function Aa(s,e){let t=on(s),{A:n,K:i,B:r}=t,o="#b3ac9c",f=(d,b,A,u,a,l,c,g,_,y={})=>{let T=Ce(d+A*3,b+u*3);s.when(a,99,9),s.face(d,T,b,u,A,()=>{let p=l/2;n.fill(-p,p,c-p,p,g,0,1.2,o,me,{n:22,seed:.4});for(let P of[-1,1])t.wall(P<0?-p-_:p,P<0?-p:p+_,-1,g,0,o,[],.3,F.block);n.ring(0,p,c-p,p,.75,0,["#cfc8b6","#bdb5a2"],21,{key:1,out:.12});for(let P of[-1,1]){r(P*(p+.38),(c-p)/2,.05,.76,c-p,.12,"#c4bcaa",me);for(let v=0;v<9;v++)r(P*(p+1.5),.55+v*1.05,.13,1.5,.96,.26,v%2?"#c4bcaa":"#aaa292",me)}if(t.mould(-p-_,p+_,g-.05,0,[[.3,.25],[.25,.5],[.18,.7]],"#cfc8b6"),n.rail(-p-_,p+_,g+.65,.3,1.05,"#d2cbba",{post:3.4}),y.stat)for(let P of[-1,1])r(P*(p+1.5),g+1.2,.35,1.3,1.1,1,"#cfc8b6",me),t.statue(P*(p+1.5),g+1.75,.35,2.6,"#d6cfbe");r(0,c+1.05,.12,l*.9,.72,.12,"#d9d2c0",me);for(let P=0;P<23;P++)r(-l*.4+P*l*.8/22,c+1.05,.19,P%3?.16:.1,.3,.02,"#4a4640",me);let E=16,C=44;for(let P=0;P<E;P++){let v=Math.PI*P/E,D=Math.PI*(P+1)/E,U=(N,k)=>[Math.cos(N)*p,c-p+Math.sin(N)*p,k],B=(v+D)/2;for(let N=0;N<4;N++){let k=-N*C/4,z=-(N+1)*C/4,V=H=>.75*Math.exp(H/13)+.05;s.quad([U(v,k),U(D,k),U(D,z),U(v,z)],[-Math.cos(B),-Math.sin(B),0],"#8a8274",F.block,[V(k),V(k),V(z),V(z)],.3)}}for(let P of[-1,1])for(let v=0;v<4;v++){let D=-v*C/4,U=-(v+1)*C/4,B=N=>.75*Math.exp(N/13)+.05;s.quad([[P*p,-1,D],[P*p,-1,U],[P*p,c-p,U],[P*p,c-p,D]],[-P,0,0],"#7f786a",F.block,[B(D),B(U),B(U),B(D)],.3),r(P*(p-.6),.1,-C/2,1.2,.25,C,"#8a8678",me,{ao:[.5,.3]})}r(0,c/2,-C,l,c,.1,"#0c0c0c",me,{ao:.1});for(let P=0;P<7;P++)for(let v of[-1,1]){let D=-3-P*6;r(v*(p-1.5),c-1.5,D,.16,.12,1.3,"#ffdca0",F.glass,{ao:.2});let U=s.world(v*(p-1.5),c-1.6,D);P<3&&e.push([...U,"bulb",Math.max(7.3,a),99])}}),s.when()};f(93.2,74.2,-.966,-.259,7.33,10.5,8.2,12.4,6.5,{stat:1}),f(-21.5,88.2,1,0,7.34,9,7.4,11.5,5),f(355,144.6,.97,.243,7.35,10.5,8.2,11.2,5,{stat:1});for(let[d,b,A,u,a,l,c]of[[93.2,74.2,-.966,-.259,24,7,-9]])s.when(c,7.33,9),s.face(d,Ce(d-3,b),b,u,A,()=>{t.wall(-a/2,a/2,-1,l,0,"#a39a88",[],.3,F.block),r(0,l+.1,0,a,.25,.8,Ke,me),n.ring(0,1.6,2.6,1.6,.35,0,["#b8b0a0"],9),r(0,1.6,-.05,3.1,3.4,.2,"#6a6458",me)});s.when();let m=(d,b,A,u,a,l=-9,c=99)=>{let g=Math.hypot(A-d,u-b);s.when(l,c,0);let _=Math.min(Ce(d,b),Ce(A,u))-.6;s.face(d,_,b,(A-d)/g,-(u-b)/g,()=>{t.wall(0,g,0,a,0,"#9a9180",[],G(d),F.block),r(g/2,a+.08,-.15,g,.2,.7,"#b5ad9c",me)})};m(62,90.5,40,94.5,4.2),m(88,86,62,90.5,4.6),m(36,94.5,13,95,3.6),m(13,95,-20,97,3.4);{let d=tt(77),b=(a,l,c,g)=>{let _=99;for(let y of Pt)l>y.x0-.5&&a<y.x1+.5&&g>y.z0-.5&&c<y.z1+.5&&(_=Math.min(_,y.b));return _},A=["#8d8570","#9a917c","#7f7864"],u=["#6d6a3a","#7a7442","#5f6636","#86794a"];s.when(-9,99,0);for(let a=0;a<9;a++)for(let l=-28;l<338;l+=5.5){let c=N=>ls(N)+9+a*9.5+2.4*Math.sin(N*.045+a*1.9)+1.2*Math.sin(N*.13+a),g=l+5.5,_=c(l),y=c(g);if(Ce(l,_)<8||G(l,a)<.1)continue;let T=(2.3+.7*G(a,3))*(a>3?.8:1),p=Ce(l,_),E=Ce(g,y),C=(N,k,z)=>{let V=0;for(;V<14&&Ce(N,k+V)<z;)V+=.25;return V},P=C(l,_,p+T),v=C(g,y,E+T);if(P>13.5||v>13.5)continue;let D=b(l,g,Math.min(_,y),Math.max(_+P,y+v));if(D<0)continue;s.when(-9,D,0);let U=A[G(l,a,2)*3|0],B=u[G(l,a,4)*4|0];s.quad([[l,p-.6,_],[g,E-.6,y],[g,E+T,y],[l,p+T,_]],[0,0,-1],U,F.block,[.6,.6,1,1],G(l,a)),s.quad([[l,p+T,_],[g,E+T,y],[g,E+T+.05,y+v],[l,p+T+.05,_+P]],[0,1,0],B,F.cloth,[1,1,.8,.8],.5);for(let N=0;N<9;N++){let k=(N+.5)/9,z=Re(l,g,k),V=Re(_,y,k)+.5+N%3*Math.max(.9,P*.28),H=Re(p,E,k)+T,K=.32+.3*d();if(!(V-Re(_,y,k)>Math.min(P,v)-.2))for(let j=0;j<5;j++){let O=d()*6.283,q=K*(.7+.5*d());s.quad([[z-Math.cos(O)*q,H+.1+.25*j*K,V-Math.sin(O)*q],[z,H-.05,V],[z+Math.cos(O)*q,H+.15+.3*j*K,V+Math.sin(O)*q],[z,H+.5*K+.35*j*K,V]],[0,.5,-.8],["#4d5a2c","#66703a","#3c4a26","#7c8446"][(j+N)%4],F.cloth,[.7,.6,1,1],d())}}}s.when()}let h=tt(41),x=[];for(let d=0;d<900&&x.length<150;d++){let b=-130+h()*470,A=50+h()*150;Ce(b,A)<7.5||Pt.some(u=>b>u.x0-2.5&&b<u.x1+2.5&&A>u.z0-2.5&&A<u.z1+2.5)||x.some(u=>Math.hypot(u[0]-b,u[1]-A)<5)||x.push([b,A])}x.forEach(([d,b],A)=>{let u=Ce(d,b);S(d,u,b,1.5+1.3*G(A,5),A,120)});function S(d,b,A,u,a,l){let c=tt(a*77+5),g=a%5===0;s.rod([d,b-.5,A],[d+.15,b+(g?1:2.2*u),A],.12*u,"#4a3a2c",F.wood,6);for(let _=0;_<l;_++){let y=c()*6.283,T=Math.acos(2*c()-1),p=(.75+.5*c())*u,E=Math.cos(y)*Math.sin(T),C=Math.sin(y)*Math.sin(T),P=Math.cos(T),v=d+E*p*(g?.45:1.2),D=b+(g?3.4*u+P*p*3:3.1*u+P*p*.95),U=A+C*p*(g?.45:1.15),B=(.34+.3*c())*u*.75,N=c()*6.283,k=Math.cos(N)*B,z=Math.sin(N)*B;s.quad([[v-k,D,U-z],[v+z*.5,D-B*.4,U-k*.5],[v+k,D+.05,U+z],[v-z*.5,D+B*.4,U+k*.5]],[E,P*.7+.35,C],g?["#26331f","#2f3e26"][_%2]:["#3d4a28","#52602f","#2d3a22","#6a7338","#5f6b34"][c()*5|0],F.cloth,Array(4).fill(.45+.55*(P*.5+.5)),c(),0)}}{let d=Ce(168,140)-4;s.when(-9,6.69,9),s.face(118,d,146,1,0,()=>{t.wall(0,96,0,17,0,"#8f887a",[],.3,F.block),r(48,17.3,-4,96,.8,9,"#8f887a",me);for(let b=0;b<24;b++)r(2+b*4,18.6,-.4,1.8,1.7,.8,"#8f887a",me);for(let b of[6,46,88]){r(b,10,-3,11,24,11,"#857e70",F.block);for(let A=0;A<4;A++)r(b-4+A*2.7,22.7,2.4,1.5,1.4,.6,"#857e70",me)}for(let b=0;b<9;b++)r(12+b*9.3,11,.02,.5,1.4,.06,"#1f1c1a",me)})}{let d=Ce(185,150);s.when(6.72,99,9),s.face(150,d-6,147,1,0,()=>{t.wall(0,84,0,7.2,0,"#a89c88",[],.3,F.block),n.rail(0,84,7.2,-.2,1.05,Ke,{gap:1,post:5,n:4})}),s.when()}let R=(d,b,A=7.9,u=99)=>{s.when(A,u,0),n.turn(d,Ce(d,b),b,[[0,.14],[.08,.14],[.1,.1],[.7,.09],[.78,.13],[.88,.06]],"#4a4a48",me,8)};for(let d=0;d<8;d++)R(-79+d*2.3,-64.2);for(let d=0;d<7;d++)R(-20.8+.1*d,82.6+d*1.6);for(let d=0;d<9;d++)R(469.5,142+d*2.1);let I=(d,b,A,u=6.75,a=99)=>{s.when(u,a,0),s.face(d,Ce(d,b),b,Math.cos(A),Math.sin(A),()=>{for(let l=0;l<4;l++)r(0,.46,-.18+l*.13,1.8,.04,.1,"#6a4a30",F.wood);for(let l=0;l<3;l++)r(0,.62+l*.14,-.27-l*.02,1.8,.1,.03,"#6a4a30",F.wood);for(let l of[-.75,.75])r(l,.23,0,.06,.46,.45,"#22201e",F.metal),r(l,.7,-.3,.05,.5,.05,"#22201e",F.metal)})},L=(d,b,A,u,a=6.72,l=99)=>{s.when(a,l,0);let c=Ce(d,b);S(d,c,b,A,u*5+1,260),s.sheet((g,_)=>[d+Math.cos(g*6.283)*_*.85,c+.03,b+Math.sin(g*6.283)*_*.85],12,1,"#4a3a28",F.cloth,{side:-1})};for(let[d,b,A]of[[38,77,1],[48,76,2],[58,75,3],[41,66,4],[374,160,5],[388,163,6],[402,166,7],[446,158,9]])L(d,b,1.7,A);for(let[d,b,A]of[[43,76.4,3.3],[53,75.4,3.3],[-58,-44,2.35],[-66,-30,.4],[381,162,.2],[395,165,.2],[283,16.6,3.14]])I(d,b,A);let w=(d,b)=>{let A=Ce(d,b);s.when(6.72,99,0),n.turn(d,A,b,[[0,.2],[.25,.2],[.35,.12],[.9,.1],[1,.07],[3.3,.05],[3.4,.11]],"#26282a",me,8),r(d,A+3.95,b,.44,.06,.44,"#1c1a19",F.metal),r(d,A+4.04,b,.22,.14,.22,"#1c1a19",F.metal),r(d,A+3.42,b,.22,.05,.22,"#1c1a19",F.metal);for(let[u,a]of[[1,1],[1,-1],[-1,1],[-1,-1]])s.rod([d+u*.19,A+3.92,b+a*.19],[d+u*.1,A+3.45,b+a*.1],.012,"#1c1a19",F.metal,4);e.push([d,A+3.7,b,"lantern",6.74,99])};for(let[d,b]of[[-27.2,-23.5],[-48.9,-43.9],[-70,-36],[-73.6,-57],[34,64],[54,68],[76,66],[18,86],[272,9],[296,10.5],[377.5,142.3],[398.6,142.3],[424,145.5],[440,145]])w(d,b);let M=(d,b,A,u,a,l)=>{s.when(u,a,0),s.face(d,Ce(d,b),b,Math.cos(A),Math.sin(A),()=>{r(0,.95,0,2.6,.1,1.3,"#7a5c3a",F.wood);for(let c of[-.65,.65]){r(0,1.25,c,2.6,.5,.06,"#6a4e30",F.wood);for(let g=0;g<14;g++){let _=g/14*6.283,y=(g+1)/14*6.283;s.rod([.1+Math.cos(_)*.72,.74+Math.sin(_)*.72,c*1.22],[.1+Math.cos(y)*.72,.74+Math.sin(y)*.72,c*1.22],.055,"#4a3826",F.wood,5),g%2&&s.rod([.1,.74,c*1.22],[.1+Math.cos(_)*.7,.74+Math.sin(_)*.7,c*1.22],.03,"#5a4430",F.wood,4)}s.rod([1.3,.95,c*.8],[3.1,.32,c*.6],.05,"#6a4e30",F.wood,5)}for(let c=0;c<l;c++){let g=-.9+c%3*.85,_=(c/3|0)*.6-.3;s.rod([g,1.35,_-.28],[g,1.35,_+.28],.3,["#8a6a44","#7a5a38"][c%2],F.wood,10)}})};M(-70,-64,.15,-9,7.9,6),M(-77,-63.4,3,-9,6.5,5),M(-19,86,1.4,6.72,7.3,6),M(466,148,1.5,-9,7.9,5),M(467,155,1.7,-9,7.9,6),M(257,-32,.1,-9,7.9,4),s.when(-9,6.69,9),n.turn(-62,0,-40,[[0,1.3],[.25,1.3],[.3,1],[.95,.98],[1,1.12],[1.1,1.12]],"#a8a090",me,8);for(let d of[-.95,.95])s.rod([-62+d,1,-40],[-62+d,2.7,-40],.05,"#26231f",F.metal,5);s.rod([-62.95,2.7,-40],[-61.05,2.7,-40],.05,"#26231f",F.metal,5),s.when()}var x1=[3.3,4.05],b1=[6.72,7.44],y1=[8.5,99];var we=(s,e,t,n,i,r={})=>[s,e,t,n,i,r],ht=(s,e,t,n,i={})=>[we(t[0],t[1],s-.42,e,1,{talk:1,c:.2,...i}),we(n[0],n[1],s+.42,e,3,{talk:1,c:.2,...i})],t3=[[x1,{1:[we("bearer","#b0a898",8.3,20.6,3,{w:1,c:.4}),we("maid","#b8b0a8",16.6,19.6,1,{w:1,c:.35})],2:[we("servant","#a8b0b8",8.8,17.9,3,{w:1,c:.35}),...ht(13,16,["seller","#b0a890"],["porter","#b0b0a8"])],3:[we("porter","#b0b0a8",9,16.6,2,{w:1,c:.35}),we("bearer","#b8a890",19.1,10.2,1,{w:1,c:.4}),we("maid","#a8b0b8",18.8,15.2,1,{w:1,c:.4}),...ht(12.2,9.5,["noble","#a8a8b8"],["owner","#b0a8a0"])],5:[we("bearer","#a8b0a8",11.6,28.3,3,{w:1,c:.4}),we("maid","#b8b0b0",11.5,38.9,3,{w:1,c:.3}),we("porter","#b0a8a0",19,33.6,1,{w:1,c:.35}),...ht(15.6,36,["noble","#b0a8a8"],["priest","#b0b0b0"])],6:[we("maid","#b8a8a0",13.9,15.4,1.2,{w:1,c:.35}),we("porter","#a8a8b0",19.5,16.6,1,{w:1,c:.35})],9:[we("bearer","",10.8,33.4,3,{w:1,c:.4}),we("servant","#b0a8b8",10.9,41.6,3,{w:1,c:.35}),...ht(18,34,["owner","#a8a8b0"],["noble","#b0a8a0"]),we("maid","#a8b0b0",22.8,39,2.6)],8:[we("maid","#b0b0a8",7,20,2)]}],[b1,{1:[we("boy","#a8a8b0",8.3,20.6,3,{w:1,c:.35}),we("nurse","#b0b8b8",16.5,18.2,1,{w:1,c:.35})],2:[we("nurse","#b8b0a8",8.5,18.2,3,{w:1,c:.35}),we("boy","",14.9,18.2,1,{w:1,c:.3})],3:[we("porter","#a8a8b0",9,17.2,2,{w:1,c:.35}),...ht(13.2,11,["gent","#a8b0a8"],["clerk93","#b0a8a0"]),we("boy","#b0a8a0",19.1,10.1,1,{w:1,c:.35}),we("lady","#b8c0c0",16.4,6.6,.4)],5:[we("porter","#a8b0a8",11.3,28.2,3,{w:1,c:.35}),...ht(15,34.5,["lady","#b8b0c0"],["gent","#a8a8b0"]),we("girl93","#c0b8a8",17.6,31.5,1.4,{c:.3}),we("nurse","#b0b0b8",17,30.6,1.9)],6:[we("nurse","#b0b8b0",11.5,15.9,3,{w:1,c:.35}),we("gent","#b0a8a0",17.6,15,3.2)],9:[...ht(17.2,33,["gent","#a8a8b8"],["gentv","#b0a8a0"]),...ht(21.5,41,["clerk93","#a8b0b0"],["curate",""]),we("usher","#b0b0b8",23.4,35.2,1,{w:1,c:.35}),we("clerk93","#b8b0a0",15.6,43.5,.3)],11:[...ht(13.4,27.5,["gent","#a8b0a8"],["lady","#b8b0b8"]),we("usher","#a8a8b8",15.5,31,1,{w:1,c:.35})],18:[...ht(13.2,20.6,["lady","#b0b8c0"],["gent","#b0a8a8"]),we("porter","#a8a8b0",10.7,22.3,3,{w:1,c:.35})]}],[y1,{1:[we("clerk","#a8a8b0",10.4,20.2,.4)],3:[...ht(13,11,["now1","#b0c0c0"],["now2","#a8b0a8"]),we("nonno","",16.6,8.4,2)],5:[...ht(15,34,["clerk","#a8a8b0"],["clerk","#b8b0a8"]),we("now1","#c0b0a8",17.5,30,2)],9:[...ht(17.2,33,["now1","#b8c0b8"],["now2","#a8a8b8"]),we("nonna","#b8b0b8",20.6,38,2),we("nonno","#b0b0a8",21.5,38.2,2),we("kid","",19.5,36,2.3),we("girl","#c0b8a8",22.6,31,.2,{c:.4,w:1})],11:[...ht(13.3,27,["now2","#b0b0a8"],["now1","#b8b8c8"]),we("nonna","",14.9,24.6,2)],18:[...ht(13.2,20.4,["now1","#c0b8b0"],["now2",""]),we("nonno","#a8b0b0",12,24.2,2,{n:-.15})]}]];var ne=Math.PI,ri=[3.3,4.05],ai=[6.72,7.44],oi=[8.5,99],Ne=F.wood,ge=F.cloth,nt=F.stone,ye=F.metal,cn={lemon:["#d8b83a","#c8a42e","#e0c858"],orange:["#c8702a","#d8823a","#b85f22"],green:["#5f7a34","#6f8a3e","#4a6428"],red:["#a8382a","#b84a34","#8f2c24"],white:["#dcd6c4","#e8e2d2","#cfc6b0"],brown:["#7a5a38","#8a6a44","#6a4c30"],plum:["#5a3a4c","#6a4658","#4a3040"],fish:["#9aa4a8","#b0b8b8","#7f8c92"]},Mr=Math.atan2(-.711,-.703),Ea=Math.atan2(.973,.232),v1=[...[[-47.5,-41.5,-.66,"stall","lemon"],[-51.5,-45,-.66,"stall","green"],[-55.5,-48.6,-.66,"stall","fish"],[-46,-18.5,2.48,"bench3","white"],[-50.6,-22.6,2.48,"bench3","brown"],[-71,-50.5,.6,"stall","plum"],[-77,-45,1.5,"hens"],[-58.2,-55.2,.9,"barrels"],[-79.5,-33,1.9,"sacks"],[-25.5,2,2.48,"bench3","red"],[-69,-29,2.9,"trough"],[-36,-38.4,-.6,"barrels"],[-20,-17.7,.75,"hand","sacks"],[-23.5,-5.6,-2.4,"hand","lemon"],[-30.2,-13,2.48,"stall","red"],[-71.5,-33.2,ne,"stall","orange"]].map(s=>[ri,...s]),...[[264,17.6,ne,"stall","green"],[271,17.9,ne,"barrels"],[288,2.6,.1,"sacks"],[303,16.6,ne,"stall","lemon"],[380,141.2,0,"stall","green"],[402,140.8,0,"barrels"],[394.5,140.6,0,"sacks"],[417,171,ne,"trough"],[373,141.4,0,"hens"],[286,8.6,.9,"hand","green"],[300.5,11,-1.3,"stall","orange"],[409,151,.3,"hand","barrels"],[386,154.5,ne,"stall","red"],[276,1.8,.1,"barrels"]].map(s=>[ri,...s]),...[[-47.5,-41.5,-.66,"stall","orange",1],[-51.5,-45,-.66,"stall","green",1],[-55.5,-48.6,-.66,"stall","fish",1],[-71,-50.5,.6,"stall","lemon",1],[-46.6,-19,2.48,"cafe"],[-50.4,-22.2,2.48,"cafe"],[-53.6,-25.2,2.48,"cafe"],[-77,-45,1.5,"flowers"],[-79.5,-33,1.9,"kiosk"],[-58.2,-55.2,.9,"barrels"],[-26.4,1,2.48,"flowers"],[-20.5,7.4,2.48,"crates","lemon"],[-36,-38.4,-.6,"crates","brown"],[-60,-22.5,2.9,"seat"],[-20,-17.7,.75,"hand","sacks"],[-23.5,-5.6,-2.4,"hand","orange"],[-70.5,-30.6,ne,"stall","green",1]].map(s=>[ai,...s]),...[[264,17.6,ne,"stall","green",1],[271,17.9,ne,"cafe"],[276.5,17.9,ne,"cafe"],[303,16.6,ne,"flowers"],[288,2.6,.1,"crates","orange"],[375,141.2,0,"stall","red",1],[380,141.2,0,"stall","lemon",1],[385,141.2,0,"stall","green",1],[431,168,3.6,"kiosk"],[417,171,ne,"cafe"],[411.5,171.2,ne,"cafe"],[402,140.8,0,"barrels"],[394.5,140.6,0,"crates","brown"],[424,171,ne,"flowers"],[287,9.4,.9,"hand","lemon"],[300.5,11,-1.3,"stall","green",1],[409,151,.3,"hand","barrels"],[386,154.5,ne,"stall","orange",1],[276,1.8,.1,"crates","green"],[282.5,17.7,ne,"cafe"]].map(s=>[ai,...s]),...[[-44.4,-20.4,2.48,"cafe3"],[-47.8,-23.3,2.48,"cafe3"],[-51.2,-26.2,2.48,"cafe3"],[-41,-17.5,2.48,"cafe3"],[-36.4,-38.2,-.66,"scooters"],[-45.4,-44.6,-.66,"scooters"],[-79.5,-33,1.9,"news"],[-71,-58.5,.5,"bikes"],[-22.5,5.8,2.48,"plants"],[-28.5,-.2,2.48,"plants"],[-57.6,-55.4,.9,"bins"],...[[14,0],[19,3],[25.9,1,1],[41.6,4]].map(([s,e,t])=>[-10-.711*s+.703*-4.75,.7-.703*s-.711*-4.75,Mr+.05*Math.sin(s*7),"car",e,t]),...[[20.5,5],[26.9,0]].map(([s,e])=>[-10-.711*s+.703*4.75,.7-.703*s-.711*4.75,Mr+ne,"car",e]),[-40.7,-32.2,Mr,"works"]].map(s=>[oi,...s]),...[[264,17.4,ne,"cafe3"],[269,17.5,ne,"cafe3"],[303,16.4,ne,"scooters"],[290,3,.1,"plants"],[374,141.6,0,"scooters"],[383,141.6,0,"scooters"],[431,168,3.6,"news"],[417,170.4,ne,"cafe3"],[411.5,170.6,ne,"cafe3"],[394.5,140.8,0,"bins"],[274.5,17.5,ne,"cafe3"],[280,17.5,ne,"cafe3"],[276,2,.1,"bikes"],...[[375,2],[380,4],[386.9,0,1],[391.7,3],[398.3,1]].map(([s,e,t])=>[s,153.6+.236*(s-374),Ea+.05*Math.sin(s*5),"car",e,t]),...[[418.5,5],[423.5,2],[430.5,0]].map(([s,e])=>[s,147.95+.058*(s-418.5),-ne/2-.058,"car",e]),[388,145.6,Ea+ne,"bus"]].map(s=>[oi,...s])];function Pa(s,e){let t=on(s),{B:n,A:i}=t,r=(u,a,l,c,g,_=nt,y=8)=>i.turn(u,a,l,c,g,_,y),o=(u,a,l,c,g=Ne,_=5)=>s.rod(u,a,l,c,g,_),f=(u,a,l,c,g,_,y,T=.045)=>{for(let p=0;p<y;p++){let E=G(u,l,p,1),C=G(u,l,p,2),P=1-Math.max(Math.abs(E*2-1),Math.abs(C*2-1));t.ball(u+(E-.5)*c,a+P*T*2.2,l+(C-.5)*g,T*(.85+.3*G(p,3)),_[p%_.length],ge,1,5)}},m=(u,a,l,c,g={})=>{let _=g.w??.46,y=.34,T=.2;for(let p of[-1,1]){for(let E=0;E<3;E++)n(u,a+.04+.065*E,l+p*y/2,_,.055,.016,"#a98a5c",Ne);n(u+p*_/2,a+.1,l,.016,.19,y,"#98784c",Ne)}n(u,a+.06,l,_-.02,.03,y-.02,"#8a6c44",Ne,{ao:.6}),c&&f(u,a+.13,l,_*.86,y*.82,c,g.n??15,g.r??.046)},h=(u,a,l,c,g,_=12)=>{r(u,a,l,[[0,c*.72],[.06,c*.8],[.2,c],[.23,c*1.05],[.2,c*.9]],"#9a7a4a",ge,10),g&&f(u,a+.2,l,c*1.5,c*1.5,g,_,.044)},x=(u,a,l=1,c="#7a5a38")=>{r(u,0,a,[[0,.25*l],[.22*l,.31*l],[.45*l,.33*l],[.68*l,.31*l],[.9*l,.25*l],[.885*l,.22*l],[.885*l,.001]],c,Ne,12);for(let g of[.1,.28,.62,.8])r(u,g*l,a,[[-.02,.29*l+.045*Math.sin(g*3.3)*l],[.02,.295*l+.045*Math.sin(g*3.3)*l]],"#3a3632",ye,12)},S=(u,a,l,c="#b8a680")=>{s.sheet((g,_)=>{let y=g*2*ne,T=_*ne,p=Math.sin(T)**.6;return[u+Math.cos(y)*p*.24*l*(1+.1*Math.cos(y*3+u)),.34*l-.34*l*Math.cos(T),a+Math.sin(y)*p*.2*l]},9,6,c,ge,{ao:(g,_)=>.55+.45*_}),r(u,.66*l,a,[[0,.06*l],[.05,.035*l],[.11*l,.09*l]],c,ge,6)},R=(u,a,l,c="#5a4030",g=0)=>s.face(u,0,a,Math.cos(l),Math.sin(l),()=>{let _=g?ye:Ne,y=g?.011:.016;for(let T of[-1,1])o([T*.18,0,.18],[T*.17,.45,.16],y,c,_),o([T*.18,0,-.19],[T*.17,.88,-.22],y,c,_);n(0,.455,0,.4,.03,.38,g?c:"#a88a58",g?ye:ge);for(let T of g?[.62,.72,.82]:[.66,.8])n(0,T,-.205,.36,g?.03:.06,.018,c,_)}),I=(u,a,l,c="#d8d2c4")=>{r(u,0,a,[[0,.2],[.03,.19],[.05,.03],[.7,.025],[.71,.1]],l,ye,8),r(u,.715,a,[[0,.33],[.03,.335],[.031,.001]],c,nt,14)},L=(u,a)=>{r(u,.747,a,[[0,.055],[.008,.06],[.01,.02],[.045,.032],[.044,.026]],"#ece8de",nt,7)},w=(u,a,l,c,g,_=-a/2)=>{let y=Math.round(u/.36);for(let T=0;T<y;T++){let p=-u/2+u*T/y,E=-u/2+u*(T+1)/y,C=g[T%g.length],P=(v,D)=>[v,Re(c,l,D)-.05*Math.sin(D*ne)-.02*Math.sin(v*3),_+a*D];for(let v of[1,-1])s.sheet((D,U)=>P(Re(p,E,D),U),1,3,C,F.awning,{side:v,ao:v>0?1:.62});for(let v of[1,-1])s.quad([P(p,1),P(E,1),[E,l-.2,_+a],[(p+E)/2,l-.25,_+a]].map(D=>D),[0,0,v],C,F.awning,[1,1,.9,.9])}},M={stall(u,a){let g=a?"#6a5238":"#5f4a32";for(let T of[-1,1])o([T*2.7/2,0,-1.25/2],[T*2.7/2,2.45,-1.25/2],.032,g),o([T*2.7/2,0,1.25/2+.1],[T*2.7/2,2.12,1.25/2+.1],.032,g);n(0,.8,.05,2.7-.1,.05,1.25-.15,"#8a6c48",Ne);for(let T of[-1,1])for(let p of[-1,1])n(T*(2.7/2-.25),.4,p*.36+.05,.07,.78,.07,g,Ne);s.sheet((T,p)=>[(T-.5)*(2.7-.12),.8-.52*p,1.25/2-.02+.03*Math.sin(T*26)*p],22,2,a?"#c8c0ac":"#a89878",ge,{side:-1,ao:(T,p)=>1-.35*p}),w(2.7+.35,1.25+.55,2.12,2.5,a?["#c8bfa8","#8f4a3a"]:["#b8ab8c","#a89a7a","#b0a284"],-1.25/2-.1);let _=cn[u],y=Object.values(cn);if(u==="fish")for(let T=0;T<4;T++){n(-1+.66*T,.85,.1,.6,.05,.72,"#9a8460",Ne);for(let p=0;p<8;p++){let E=-1.22+.66*T+.14*(p%4),C=-.1+.36*(p>>2);s.sheet((P,v)=>{let D=P*2*ne,U=v*2-1,B=.03*Math.sqrt(Math.max(0,1-U*U))+(v>.9?.022:0);return[E+Math.cos(D)*B+.05*U*U,.895+Math.sin(D)*B*.8,C+U*.15]},6,6,_[(T+p)%3],ye)}}else for(let T=0;T<5;T++)for(let p=0;p<2;p++){let E=T<3?_:y[(T*2+p+Math.round(G(u.length,T)*5))%7];s.face(-1.02+.51*T,.83+.1*(1-p),-.14+.4*p,1,0,()=>m(0,0,0,E))}for(let T=0;T<3;T++)m(-1.1+.9*T,0,1.25/2+.34,T%2?y[(T+2)%7]:_);if(h(1.25,0,1.25/2+.38,.22,_),a){n(.35,1.2,-.3,.02,.55,.02,"#8a7a5a",ye),n(.35,1.46,-.3,.5,.02,.02,"#8a7a5a",ye);for(let T of[-1,1])o([.35+T*.24,1.46,-.3],[.35+T*.24,1.16,-.3],.004,"#8a7a5a",ye,3),r(.35+T*.24,1.13,-.3,[[0,.03],[.02,.1],[.03,.1]],"#b89a4a",ye,9)}},bench3(u){n(0,.62,0,2.4,.05,.62,"#8a6c48",Ne);for(let l of[-1,1])for(let c of[-1,1])o([l*1.05,0,c*.24],[l*.98,.62,c*.2],.03,"#5f4a32");if(s.sheet((l,c)=>[(l-.5)*2.4*.9,.655+.012*Math.sin(l*20),(c-.5)*.56],10,2,"#b8ab8c",ge,{side:-1}),u==="white"||u==="red")for(let l=0;l<6;l++){let c=["#7a3a34","#4a5a78","#c8b890","#5f6a44","#a8803c","#6a4a5c"][l];r(0,0,0,[[0,0]],c),o([-.95+.34*l,.72+0*l,-.18],[-.95+.34*l,.72,.2],.075,c,ge,9),l%2&&o([-.8+.34*l,.86,-.18],[-.8+.34*l,.86,.2],.07,["#8f8470","#4a4038","#b05a3a"][l>>1],ge,9)}else for(let l=0;l<9;l++)r(-.95+.24*l,.66,-.1+.2*(l%2),[[0,.05],[.05,.09],[.14,.1],[.2,.05],[.24,.06],[.235,.045]],["#a8643c","#b87848","#8f5430"][l%3],nt,9)},hens(){for(let u=0;u<2;u++){let a=-.55+1.1*u;n(a,.03,0,.9,.05,.6,"#8a6c48",Ne),n(a,.56,0,.9,.04,.6,"#8a6c48",Ne);for(let l=0;l<9;l++)for(let c of[-1,1])o([a-.42+.105*l,.05,c*.28],[a-.42+.105*l,.55,c*.28],.009,"#a98a5c",Ne,4);for(let l=0;l<3;l++){let c=a-.26+.26*l,g=["#a86a3a","#d8cfb8","#5a3a2c"][(l+u)%3];t.ball(c,.2,0,.115,g,ge,.9,7),t.ball(c+.07,.32,.06,.05,g,ge,1,6),t.ball(c+.08,.375,.07,.018,"#b8382a",ge,1,4),o([c-.09,.24,-.04],[c-.19,.34,-.08],.03,g,ge,4)}}},barrels(){x(-.7,0),x(0,-.12,1,"#6a4e32"),x(.68,.05,.9),s.rod([-.3,.28,.62],[.45,.28,.5],.26,"#8a6a44",Ne,12),n(.1,.03,.9,.9,.05,.08,"#6a5238",Ne)},sacks(){S(-.6,0,1),S(-.05,.1,1.05,"#a8946c"),S(.5,-.05,.95),S(.2,.5,.8,"#c0b08c"),h(-.5,0,.55,.24,cn.brown,14)},trough(){let u="#a8a090";n(0,.3,0,2.5,.6,.14,u,nt,{rot:[0,0,0]});for(let a of[-1,1])n(0,.3,a*.42,2.5,.6,.14,u,nt),n(a*1.18,.3,0,.14,.6,.9,u,nt);n(0,.46,0,2.3,.03,.8,"#4a6068",F.glass,{ao:.9}),n(0,.9,-.62,.5,1.8,.26,u,nt),n(0,1.86,-.62,.66,.12,.36,"#bdb5a4",nt),t.mask(0,1.3,-.47,.2,"#bdb5a4",1,{lod:1}),o([0,1.22,-.42],[0,1.17,-.22],.016,"#3a3632",ye),s.sheet((a,l)=>[(a-.5)*.02,Re(1.17,.47,l*l),-.22+.16*l],2,5,"#b8c8c8",F.glass,{})},cafe(){for(let u of[-.85,.85])I(u,0,"#2a2826"),L(u-.12,.05),L(u+.14,-.08),R(u-.62,.02,ne/2,"#4a3024"),R(u+.6,.04,-ne/2,"#4a3024")},cafe3(){for(let u of[-.9,.9])for(let a of[-.55,.55])u>0&&a>0||(n(u,.72,a,.68,.03,.68,"#e0dcd2",ge),o([u,0,a],[u,.72,a],.025,"#6a6c6e",ye),n(u,.01,a,.44,.02,.44,"#6a6c6e",ye),L(u-.1,a+.05),L(u+.12,a-.1),R(u-.62,a,ne/2,"#7a6a58",1),R(u+.62,a,-ne/2,"#7a6a58",1));o([0,0,0],[0,2.55,0],.03,"#c8c4b8",ye,7),n(0,.05,0,.6,.1,.6,"#8a8a88",nt);for(let u=0;u<8;u++){let a=u/8*2*ne,l=(u+1)/8*2*ne,c=(_,y,T)=>[Math.cos(_)*y,T,Math.sin(_)*y],g=u%2?"#e4ddcc":"#dcd3be";for(let _ of[1,-1])s.quad(_>0?[c(l,1.75,2.18),c(a,1.75,2.18),[0,2.66,0],[0,2.66,0]]:[c(a,1.75,2.18),c(l,1.75,2.18),[0,2.66,0],[0,2.66,0]],[Math.cos((a+l)/2)*.25*_,_,Math.sin((a+l)/2)*.25*_],g,F.awning,_>0?[1,1,1,1]:[.72,.72,.6,.6]);for(let _ of[1,-1])s.quad([c(a,1.75,2.18),c(l,1.75,2.18),c(l,1.76,2.02),c(a,1.76,2.02)],[Math.cos((a+l)/2)*_,0,Math.sin((a+l)/2)*_],g,F.awning)}},flowers(){let u=[["#c84a5a","#d8707a"],["#e0d8c8","#f0ead8"],["#d8a83a","#e0c060"],["#8a5a9a","#a87ab0"],["#c8603a","#d88050"]];for(let a=0;a<3;a++)n(0,.1+.19*a,.42-.34*a,2.1,.05,.32,"#7a5c3c",Ne);for(let a=0;a<3;a++)for(let l of[-1,0,1]){let c=.075+.19*a;n(l*.98,c/2,.42-.34*a,.05,c,.28,"#6a4e32",Ne)}for(let a=0;a<15;a++){let l=a/5|0,c=-.84+.42*(a%5),g=.42-.34*l,_=.13+.19*l,y=u[(a*2+l)%5];r(c,_,g,[[0,.085],[.17,.115],[.18,.1]],a%3?"#8a8c88":"#a8643c",a%3?ye:nt,8);for(let T=0;T<11;T++){let p=G(a,T)*6.28,E=.13*Math.sqrt(G(T,a)),C=_+.26+.14*G(a,T,3);t.ball(c+Math.cos(p)*E,C,g+Math.sin(p)*E,.03,T%4?y[T%2]:"#5a6a34",ge,.8,4)}for(let T=0;T<4;T++)n(c+.08*Math.cos(T*1.6),_+.22,g+.08*Math.sin(T*1.6),.02,.16,.02,"#4a5a2c",ge)}},kiosk(){let u="#34463c";for(let a=0;a<6;a++){let l=a/6*2*ne,c=(a+1)/6*2*ne,g=(T,p,E)=>[Math.cos(T)*p,E,Math.sin(T)*p],_=[Math.cos((l+c)/2),0,Math.sin((l+c)/2)],y=(T,p,E,C,P,v=Ne)=>s.quad([g(c,T,p),g(l,T,p),g(l,E,C),g(c,E,C)],_,P,v);if(y(.8,0,.8,.95,u),y(.84,.95,.84,1,"#4a5c50"),a===1)y(.6,1,.6,2.1,"#1c1a18");else{y(.78,1,.78,2.1,"#c8bfa8",ge);for(let T=0;T<4;T++)for(let p=0;p<2;p++){let E=Re(l,c,.28+.44*p),C=1.14+.24*T,P=Math.cos((l+c)/2),v=Math.sin((l+c)/2),D=g(E,.79,C);n(D[0]*1+P*0,C,D[2],.02,.2,.26,G(a,T,p)<.5?"#e8e0cc":"#d8ccb0",ge,{rot:[0,-(l+c)/2,0]})}}y(.8,2.1,.84,2.28,"#3a4c42"),y(1.02,2.28,.1,2.86,"#5a6a5c",ye)}r(0,2.82,0,[[0,.12],[.08,.14],[.16,.05],[.34,.02]],"#3a4c42",ye,8)},crates(u){for(let a=0;a<4;a++)m(-.8+.53*a,0,0,a%2?null:cn[u]);m(-.5,.21,0,cn[u]),m(.1,.21,.02,cn.green),h(.75,0,.42,.2,cn[u])},seat(){for(let u=0;u<4;u++)n(0,.46,-.18+u*.13,1.8,.04,.1,"#5f4630",Ne);for(let u of[-.75,.75])n(u,.23,0,.06,.46,.45,"#22201e",ye),n(u,.7,-.3,.05,.5,.05,"#22201e",ye);for(let u=0;u<3;u++)n(0,.62+u*.14,-.27-u*.02,1.8,.1,.03,"#5f4630",Ne)},scooters(){let u=["#b8bab8","#7a2a28","#2c3a4c","#d8d2c4","#3a3c3a","#8a9a8c"];for(let a=0;a<6;a++){let l=-2.2+.88*a,c=s.world(l,0,0),g=s.world(0,0,0);s.at(0,Ce(c[0],c[2])-Ce(g[0],g[2]),0,0,()=>{let _=u[(a*5+1)%6],y=T=>{for(let E of[1])r(0,0,0,[[0,0]],_);let p=10;for(let E=0;E<p;E++){let C=E/p*2*ne,P=(E+1)/p*2*ne;o([l,.23+Math.cos(C)*.185,T+Math.sin(C)*.185],[l,.23+Math.cos(P)*.185,T+Math.sin(P)*.185],.055,"#22211f",ge,5)}t.ball(l,.23,T,.1,"#9a9c9c",ye,1,6)};y(.62),y(-.55),s.sheet((T,p)=>{let E=T*2*ne;return[l+Math.cos(E)*(.14+.03*Math.sin(p*ne)),.5+.16*Math.sin(E)+.12*p*(1-p)*2,Re(-.85,.02,p)]},8,4,_,ye),n(l,.3,.17,.32,.05,.44,"#3a3a38",ye),s.quad([[l-.2,.32,.38],[l+.2,.32,.38],[l+.17,.95,.46],[l-.17,.95,.46]],[0,0,-1],_,ye),s.quad([[l+.2,.32,.4],[l-.2,.32,.4],[l-.17,.95,.48],[l+.17,.95,.48]],[0,.1,1],_,ye),o([l,.3,.56],[l,1.02,.42],.03,"#4a4a48",ye),o([l-.32,1.04,.36],[l+.32,1.04,.36],.018,"#2a2a28",ye),t.ball(l,.98,.47,.085,"#d8dcd8",ye,1,7),n(l,.74,-.36,.27,.09,.68,"#2a2826",ge),a%3===0&&n(l,.95,-.78,.36,.3,.34,"#3a3c3c",ye);for(let T of[-1,1])o([l+T*.28,1.06,.38],[l+T*.36,1.24,.4],.008,"#2a2a28",ye,4)})}},news(){n(0,1.35,0,3.4,2.5,1.5,"#3f5148",ge),n(0,2.68,0,3.9,.14,2,"#4d6056",ge),n(0,1.55,.765,2.3,1.5,.03,"#1f1d1b",ge);for(let u=0;u<12;u++)n(-1.02+.186*u,1,.84,.15,.22,.03,["#d8d0c0","#b85040","#4a6a88","#d8b048","#8a9a70"][u%5],ge,{rot:[-.4,0,0]});for(let u=0;u<10;u++)n(-1+.22*u,1.34,.8,.17,.24,.02,["#4a6a88","#e0d8c8","#a84838","#d0a848"][u%4],ge);n(0,.84,.88,2.4,.04,.36,"#5a6c60",ge);for(let u of[-1,1])for(let a=0;a<6;a++)n(u*1.4,.9+.28*a,.79,.34,.24,.02,["#e0d8c8","#b85040","#5a7a98"][(a+(u>0?1:0))%3],ge)},bikes(){for(let u=0;u<4;u++){let a=-1.2+.75*u,l=["#a83a2c","#3a5a6a","#d0ccc0","#4a6a44"][u],c=g=>{for(let _=0;_<14;_++){let y=_/14*2*ne,T=(_+1)/14*2*ne;o([a,.34+Math.cos(y)*.33,g+Math.sin(y)*.33],[a,.34+Math.cos(T)*.33,g+Math.sin(T)*.33],.014,"#262422",ye,4)}for(let _=0;_<6;_++)o([a,.34,g],[a,.34+Math.cos(_)*.32,g+Math.sin(_)*.32],.003,"#a8aaaa",ye,3)};c(.52),c(-.52);for(let[g,_]of[[[.3,-.02],[.74,-.16]],[[.3,-.02],[.72,.4]],[[.72,-.15],[.76,.38]],[[.3,-.02],[.34,-.52]],[[.72,-.15],[.34,-.52]],[[.94,.34],[.34,.52]]])o([a,g[0],g[1]],[a,_[0],_[1]],.017,l,ye);o([a,.72,-.15],[a,.88,-.2],.012,"#8a8c8c",ye),n(a,.91,-.21,.12,.05,.24,"#2a2624",ge),o([a-.25,.98,.3],[a+.25,.98,.3],.012,"#2a2826",ye),i.arc?.(),o([a+.25,0,-.3],[a+.25,.72,-.3],.02,"#8a8c8a",ye),o([a-0,.72,-.3],[a+.25,.72,-.3],.02,"#8a8c8a",ye)}},hand(u){for(let a of[-1,1]){for(let c=0;c<14;c++){let g=c/14*2*ne,_=(c+1)/14*2*ne;o([a*.66,.52+Math.cos(g)*.5,Math.sin(g)*.5-.15],[a*.66,.52+Math.cos(_)*.5,Math.sin(_)*.5-.15],.034,"#4a3826",Ne,5),c%2&&o([a*.66,.52,-.15],[a*.66,.52+Math.cos(g)*.48,Math.sin(g)*.48-.15],.019,"#6a5034",Ne,4)}o([a*.58,.52,-.15],[a*.74,.52,-.15],.07,"#4a3826",Ne,7),o([a*.4,.7,-1.05],[a*.34,.46,1.85],.032,"#7a5c3a",Ne,6);for(let c=0;c<6;c++)o([a*.5,.72,-.95+.36*c],[a*.54,1.06,-.97+.37*c],.016,"#7a5c3a",Ne,4);o([a*.545,1.06,-1],[a*.545,1.06,.92],.02,"#6a4e30",Ne,5)}o([-.36,.47,1.75],[.36,.47,1.75],.022,"#6a4e30",Ne,5);for(let a=0;a<7;a++)n(-.45+.15*a,.735,-.05,.14,.03,1.95,a%2?"#8a6a44":"#9a7a50",Ne);for(let a of[-1,1])o([a*.36,.6,.95],[a*.36,0,1.05],.024,"#6a4e30",Ne,5);if(u==="sacks")for(let a=0;a<5;a++)s.face(0,.75,0,1,0,()=>S(-.24+.48*(a%2),-.66+.52*(a>>1),.92,["#b8a680","#a8946c","#c0b090"][a%3]));else if(u==="barrels")for(let a=0;a<2;a++)s.face(0,.75,0,1,0,()=>x(0,-.55+.8*a,.86,["#7a5a38","#6a4c30"][a]));else for(let a=0;a<4;a++)s.face(0,.75,0,1,0,()=>h(-.25+.5*(a%2),0,-.58+.62*(a>>1),.235,cn[u]??["#d8b83a","#c8a030","#a8b050"],16))},works(){for(let[u,a]of[[-1.1,-1.1],[1.1,-1.1],[-1.1,1.1],[1.1,1.1]])r(u,0,a,[[0,.17],[.03,.17],[.031,.12],[.28,.075]],"#c8552c",ge,8),r(u,0,a,[[.28,.075],[.42,.05]],"#e8e4da",ge,8),r(u,0,a,[[.42,.05],[.62,.022],[.621,.001]],"#c8552c",ge,8);r(0,.015,0,[[0,.34],[.012,.34],[.013,.28],[.006,.27],[.006,.001]],"#2a2826",ye,16),n(.72,.07,0,.66,.1,.66,"#5a5650",ye),n(-.55,.16,.5,.44,.26,.24,"#a83a2c",ye),o([-.33,.3,.5],[-.77,.3,.5],.012,"#8a8c8a",ye)},bus(){let u=(a,l,c,g)=>n(a,.006,l,c,.012,g,"#b08a2c",nt,{skip:"-y"});for(let[a,l]of[[-.95,[[-.24,0,.11,1.7],[0,-.8,.5,.14],[0,0,.5,.14],[0,.8,.5,.14],[.22,-.4,.11,.66],[.22,.4,.11,.66]]],[0,[[-.24,-.05,.11,1.6],[.24,-.05,.11,1.6],[0,.8,.5,.14]]],[.95,[[0,-.8,.5,.14],[0,0,.5,.14],[0,.8,.5,.14],[-.24,-.4,.11,.66],[.24,.4,.11,.66]]]])for(let[c,g,_,y]of l)u(a+c,g,_,y)},car(u=0,a){let l=["#dcdad2","#8e9294","#2c3a4c","#7a2826","#3a3c3c","#5c6a5c"][u],c="#1b1b1a",g=(v,D)=>{let U=D*(v.length-1),B=Math.min(v.length-2,U|0),N=U-B;return v[B].map((k,z)=>Re(k,v[B+1][z],N))},_=(v,D)=>Math.sign(v)*Math.abs(v)**D,y=[1,.9,1.05,.87,.96,1.08][u],T=[[-2.02,.55,.6],[-2,.8,.76],[-1.92,1,.84],[-1.4,1.04,.88],[-.4,1.02,.89],[.6,1,.885],[1.1,.97,.87],[1.6,.9,.82],[1.92,.76,.74],[2.04,.52,.58]],p=(v,D)=>{let[U,B,N]=g(T,D),k=v*ne;return[-_(Math.cos(k),.3)*N,.25+(B-.25)*Math.sin(k)**.42,U*y]},E=[[-1.93,1,.62,.76],[-1.72,1.46,.6,.78],[-1,1.575,.62,.79],[-.1,1.57,.62,.79],[.42,1.46,.6,.78],[1.22,.98,.64,.76]],C=(v=0)=>(D,U)=>{let[B,N,k,z]=g(E,U),V=D*ne,H=Math.sin(V)**.45;return[-_(Math.cos(V),.42)*Re(z,k,H)*(1+v),.95+(N-.95)*H+v,B*y]};s.sheet(p,14,18,l,ge,{ao:(v,D)=>.55+.45*Math.min(1,Math.sin(v*ne)*1.4)}),s.sheet(C(),12,12,"#2c3436",F.glass);let P=C(.012);s.sheet((v,D)=>P(.26+.48*v,.21+.56*D),8,7,l,ge);for(let[v,D]of[[.02,.2],[.43,.45],[.78,.99]])for(let U of[0,1])for(let N=0;N<4;N++){let k=z=>P(U?1-(.1+.17*z/4):.1+.17*z/4,Re(v,D,z/4));o(k(N),k(N+1),.026,l,ge,5)}n(0,.006,0,1.52,.008,3.5*y,"#121213",nt,{ao:.4}),n(0,.42,2*y,1.42,.24,.1,c,ge),n(0,.62,2.02*y,.8,.1,.05,c,ge),n(0,.44,-1.98*y,1.42,.24,.1,c,ge),n(0,.27,0,1.5,.12,3.5*y,c,ge,{ao:.3});for(let v of[-1,1])n(v*.868,.36,0,.03,.1,1.75,c,ge);n(0,.44,2.055*y,.5,.11,.01,"#dcdad2",ge),n(0,.66,-2.02*y,.5,.11,.02,"#dcdad2",ge);for(let v of[-1,1]){n(v*.58,.76,1.93*y,.26,.1,.07,"#e4e6e2",F.glass),n(v*.7,.92,-1.96*y,.12,.26,.06,"#8a2018",ge),n(v*.95,1.08,.74*y,.16,.12,.08,l,ge),o([v*.66,1.01,.74*y],[v*.9,1.06,.74*y],.022,c,ge,5),o([v*.895,.84,-.12],[v*.898,.84,.06],.012,c,ge,4);{let B=C(.018),N=v>0?.91:.09,k=z=>{let V=B(N,z);return[V[0],V[1]-.02,V[2]]};for(let z=0;z<7;z++)o(k(.06+.88*z/7),k(.06+.88*(z+1)/7),.011,c,ge,4);for(let z of[.22,.44,.6,.76]){let V=H=>B(v>0?.91-.15*H/3:.09+.15*H/3,z);for(let H=0;H<3;H++)o(V(H),V(H+1),.015,c,ge,4)}}o([v*.893,.34,.42],[v*.888,.97,.46],.006,c,ge,3),o([v*.893,.34,-.46],[v*.888,.99,-.48],.006,c,ge,3);for(let D of[-1.24*y,1.26*y]){let U=(B,N,k)=>s.sheet((z,V)=>{let H=z*2*ne,[K,j]=g(B,V);return[v*(.832+j),.315+Math.cos(H)*K,D+Math.sin(H)*K]},14,B.length-1,N,k,{side:v});U([[.4,.055],[.36,.068],[.31,.05]],"#1a1a19",ge),U([[.315,-.1],[.312,.045],[.285,.068],[.215,.066]],"#232221",ge),U([[.215,.062],[.19,.04],[.07,.052],[.001,.06]],"#9a9c9c",ye);for(let B=0;B<5;B++){let N=B*1.257;o([v*.899,.315+Math.cos(N)*.06,D+Math.sin(N)*.06],[v*.887,.315+Math.cos(N)*.17,D+Math.sin(N)*.17],.016,"#5a5c5c",ye,4)}}}a&&n(0,1.65,-.45,.42,.13,.14,"#e8e2c8",ye)},plants(){for(let u=0;u<3;u++){let a=-1.1+1.1*u;n(a,.28,0,.86,.54,.44,"#8a8a84",nt);for(let l=0;l<46;l++){let c=G(u,l)*.8-.4,g=G(l,u)*.36-.18,_=.55+.45*G(u,l,2)*(1-Math.abs(c)),y=.07+.05*G(l,3),T=G(l,5)*6.28;s.quad([[a+c-Math.cos(T)*y,_,g-Math.sin(T)*y],[a+c,_-.05,g],[a+c+Math.cos(T)*y,_+.02,g+Math.sin(T)*y],[a+c,_+.09,g+.02]],[Math.cos(T)*.3,.8,Math.sin(T)*.3],["#4d5a2c","#66703a","#3c4a26","#5a6a34"][l%4],ge,[.7,.6,1,1],G(l))}}},bins(){for(let u=0;u<4;u++){let a=-1.1+.74*u,l=["#4a5a48","#c8a83a","#3a5a7a","#5a5c5a"][u],c=s.world(a,0,0),g=s.world(0,0,0);s.at(0,Ce(c[0],c[2])-Ce(g[0],g[2]),0,0,()=>{n(a,.58,0,.56,.86,.62,l,ye,{ao:[.7,1]}),n(a,1.05,.02,.6,.1,.7,l,ye);for(let _ of[-1,1])t.ball(a+_*.22,.1,-.24,.09,"#262422",ge,1,6)})}}};if(e)return M;for(let[[u,a],l,c,g,_,...y]of v1)s.when(u,a,0),s.face(l,Ce(l,c),c,Math.cos(g),Math.sin(g),()=>M[_](...y));let d=(u,a,l,c,g,_,y=nt,T=.012)=>s.face(u,Ce(u,a),a,Math.cos(l),Math.sin(l),()=>n(0,T/2,0,c,T,g,_,y,{skip:"-y"})),b=(u,a,l,c=.28,g=.07,_="#b3ada0")=>{s.when(a,l,0);for(let y=0;y<u.length-1;y++){let[T,p]=u[y],[E,C]=u[y+1],P=Math.hypot(E-T,C-p),v=Math.max(1,Math.round(P/1.35)),D=Math.atan2(-(C-p),E-T);for(let U=0;U<v;U++){let B=(U+.5)/v,N=Re(T,E,B),k=Re(p,C,B);d(N,k,D,P/v-.02,c,["#b3ada0","#a59f92","#bbb5a8"][G(y,U,v)*3|0],nt,g*(.9+.2*G(U,y)))}}},A=(u,a,l)=>{s.when(a,l,0);for(let c=0;c<u.length-1;c++){let[g,_]=u[c],[y,T]=u[c+1],p=Math.hypot(y-g,T-_),E=Math.max(1,Math.round(p/.9)),C=Math.atan2(-(T-_),y-g);for(let P=0;P<E;P++){let v=(P+.5)/E;d(Re(g,y,v),Re(_,T,v),C,p/E-.015,.34,["#7f7a70","#8d877c","#747068"][G(c,P,7)*3|0],nt,.008)}}};b([[-8.5,16.5],[-15,11],[-30.5,-4],[-46,-19.5+0],[-55,-28.5]].map(([u,a])=>[u+2.6,a-2.6]),6.5,99),b([[-10.5,-20.5],[-20.5,-30.5],[-36.5,-47.5]].map(([u,a])=>[u-2.3,a+2.3]),6.5,99),b([[-80.5,-25.5],[-82.3,-44],[-83,-49],[-77,-62]].map(([u,a])=>[u+2.4,a]),6.5,99),A([[-4,1],[-16,-8],[-30,-19],[-45,-32],[-58,-43],[-69,-57]],2,6.6),A([[-8.5,16.5],[-15,11],[-30.5,-4],[-46,-19.5],[-55,-28.5]].map(([u,a])=>[u+2.9,a-2.9]),6.6,99),b([[259.5,17.4],[309,16.2]],6.5,99),b([[261,3.6],[294,5.2],[300,9]],6.5,99),b([[372,159],[412,170.6],[432,169]],6.9,8.5),b([[372,142.6],[411,142.8]],6.9,8.5),b([[366,143.2],[411,143.2],[414,146],[440,147.5],[469,149.4]],8.5,99),b([[353,149.9],[374,155.3],[402,161.7],[414,163.6],[429,163.6]],8.5,99),b([[439,160.7],[469,158.7]],8.5,99),s.when(6.7,99,0);for(let[u,a]of[[-24,-9],[-41,-29],[-57,-39],[-66,-52],[-33,-27],[-12,3],[270,10],[291,11],[392,149],[408,160],[425,154],[40,-.2],[88,.3],[132,-.3],[190,.2],[233,-.1]]){let l=Ce(u,a);r(u,l,a,[[0,.29],[.014,.29],[.0145,.24],[.01,.23],[.01,.001]],"#5a5650",ye,16)}for(let[u,a,l]of[[-20,5,.78],[-38,-13.2,.78],[-49.6,-24.8,.78],[-26,-34.6,.78],[268,16.7,0],[390,163,.2],[60,-3.1,0],[110,3.1,0],[165,-3.1,0],[215,3.1,0]]){d(u,a,l,.62,.42,"#4a4744",ye,.012);for(let c=0;c<5;c++)d(u+Math.cos(l)*(-.24+.12*c),a-Math.sin(l)*(-.24+.12*c),l,.05,.34,"#1d1b1a",ye,.016)}s.when()}var Ca=(s,e)=>Math.atan2(s,e),ke=2.48,qn=-.66;var hn=(s,e,t,n)=>n.map(([i,r],o)=>{let f=o<2?-1:1,m=o%2?-1:1,h=f*.85+(o%2?-.62:.6),x=Math.cos(t),S=Math.sin(t);return[i,r,s+h*x+.02*S,e-h*S+.02*x,t+(o%2?ne/2:-ne/2),{sit:1,c:.3+.25*(o%2)}]}),Ot=(s,e,t,n)=>n.map(([i,r],o)=>{let[f,m,h]=[[-.9,-.55,-1],[-.9,-.55,1],[.9,-.55,-1],[.9,-.55,1],[-.9,.55,-1],[-.9,.55,1]][o],x=f+h*.62,S=Math.cos(t),R=Math.sin(t);return[i,r,s+x*S+m*R,e-x*R+m*S,t-h*ne/2,{sit:1,c:.3+.2*(o%2)}]}),Be=(s,e,t,n)=>n.map(([i,r,o],f)=>{let m=n.length,h=t+f/m*2*ne,x=m<3?.52:.6+.16*(m-3);return[i,r??0,s+Math.sin(h)*x,e+Math.cos(h)*x,h+ne,{c:.18+.14*(f%2),talk:1,...o}]}),Le=(s,e,t,n,i)=>{let r=Math.cos(t),o=Math.sin(t);return[s+n*r+i*o,e-n*o+i*r]},We=(s,e,t,n,i)=>[...n.map(([r,o,f],m)=>[r,o,...Le(s,e,t,f,-.98),t,{c:.45,n:.16,w:1}]),...i.map(([r,o,f,m])=>[r,o,...Le(s,e,t,f,1.62),t+ne,{c:.3,n:.12,...m}])],Sr=(s,e,t,n,i,r=[-16,-2.5],o=[-25,-17])=>[...Be(...r,.5,s),...Be(...o,1.3,e),...Be(268.5,9.2,.2,t),...Be(293,11.3,1,n),i],c3=[[ri,[...Sr([["noble","#a8a8b8"],["owner","#b8b0a0"]],[["carrier","#b0a890"],["porter","#a8b0a8"],["bearer","#b8a8a0"]],[["dame","#b0b8b8"],["maid","#c0b0a0"]],[["porter","#b0a8a8"],["seller","#b8b8a8"]],["carrier","#a8a090",-20.5,-9.5,2.2,{yoke:1}]),...We(-47.5,-41.5,qn,[["seller",0,.2]],[["maid","#c8b0a0",-.7,{basket:1}],["servant","#a8b0c0",.5]]),...We(-51.5,-45,qn,[["seller","#b8c0c8",-.3]],[["widow",0,-.2],["dame","#b8c0a8",.9]]),...We(-55.5,-48.6,qn,[["carrier","#b8b0a0",.1]],[["maid","#a8b0a0",-.6,{basket:1}],["priest","#b8a890",.5]]),...We(-71,-50.5,.6,[["seller","#c0a8a0",.1]],[["maid","#d0c0a8",.3,{basket:1}],["page","#a8b8a8",-.6]]),["seller","#a8a090",...Le(-46,-18.5,ke,0,-.85),ke,{c:.5,w:1}],["dame","#c8a8a0",...Le(-46,-18.5,ke,-.3,1),ke+ne,{c:.5}],["maid",0,...Le(-46,-18.5,ke,.5,1.15),ke+ne,{}],["seller","#b8a080",...Le(-50.6,-22.6,ke,.1,-.85),ke,{c:.5,w:1}],["servant",0,...Le(-50.6,-22.6,ke,-.2,1),ke+ne,{c:.4}],["widow","#c8c8c8",...Le(-25.5,2,ke,0,-.85),ke,{w:1}],["dame","#b0a8c0",...Le(-25.5,2,ke,.2,1.05),ke+ne,{c:.4}],["carrier","#a8a8a0",...Le(-79.5,-33,1.9,.1,1.1),1.9+ne,{w:1,c:.6}],["carrier",0,-70.2,-27.6,2.6,{yoke:1}],["maid","#b8a898",-67.6,-27.4,3.4,{c:.5,w:1}],["drover","#c8b8a0",-61,-32.6,1.2,{c:.2}],...Be(-58,-34,.3,[["noble","#a8b0c0"],["noble"],["priest","#b8b0a8"]]),...Be(-65.5,-46.5,1.1,[["carrier","#c0b0a0"],["bearer"],["bearer","#b0b8c0"]]),...Be(-44,-31,.8,[["dame"],["widow","#c0b8c0"]]),...Be(-74.6,-38.2,.2,[["servant","#b8a8a0"],["maid","#a8a8b8"]]),["priest","#a89880",-83.2,-40.5,1.4,{c:.5}],["priest","#a89880",-32.6,-31.4,-.5,{c:.55}],["grinder","#8a8070",-10.2,-17.4,.1,{sit:0,c:.55}],["mason","#a8a090",-61.5,-54,-.3,{w:1,c:.6}],...We(264,17.6,ne,[["seller",0,0]],[["maid","#b8c0a8",-.3,{basket:1}],["priest",0,.7]]),...We(303,16.6,ne,[["seller","#b8b0a0",0]],[["servant","#c0a8a0",.1]]),["carrier","#b8a890",288,4,ne,{w:1,c:.5}],...Be(279,12.4,.4,[["noble","#b8a8a8"],["dame","#a8b8c0"]]),...We(-30.2,-13,2.48,[["seller","#a8b8a8",0]],[["maid","#c0a8a8",-.4,{basket:1}],["servant","#b8b0c0",.6]]),...We(-71.5,-33.2,ne,[["seller","#c0b0b8",.1]],[["widow","#b0b0b8",0]]),["porter","#b0a898",...Le(-20,-17.7,.75,0,2.15),.75+ne,{c:.3}],["seller","#b8a8a0",...Le(-23.5,-5.6,-2.4,1.05,0),-2.4-ne/2,{w:1,c:.45}],...We(300.5,11,-1.3,[["seller","#a8b0b8",0]],[["dame","#c0b0a0",-.4],["maid","#b0b8a8",.5,{basket:1}]]),["carrier","#a8a898",...Le(286,8.6,.9,1.05,0),.9-ne/2,{w:1,c:.5}],["maid","#c8b0a8",...Le(286,8.6,.9,-1.1,-.2),.9+ne/2,{basket:1}],["porter","#b8b0a0",276.3,3.3,ne,{w:1,c:.5}],["servant","#a8a8b8",283.5,15.2,2.4,{}],["page","#b8a898",278.6,14.3,1.9,{}],["priest","#a8a098",260.4,15,.9,{c:.5}],...We(386,154.5,ne,[["seller","#b0a8b0",0]],[["maid","#a8b8b8",.2,{basket:1}]]),["porter","#a8a8a0",...Le(409,151,.3,0,2.15),.3+ne,{c:.3}],["widow","#8a847c",75.5,4.15,ne+.3,{c:.85}],["carrier","#8a8070",79.9,4.2,ne-.2,{c:.8}],["servant","#b8a898",76.3,3.2,-.7,{c:.7}],["priest","#a89880",254.8,10.6,.5,{c:.5}],["priest","#a89880",255.6,11.4,-2.4,{c:.4}],["drover","#b0a890",-66.9,-31.6,-2,{c:.5}],...We(380,141.2,0,[["seller","#b8a8a0",0]],[["maid","#b0b8c0",-.4,{basket:1}],["widow",0,.5]]),["drover","#c0b098",419.2,168.2,.4,{c:.4}],["maid","#c8b8a8",415.6,169.4,.2,{c:.5,w:1}],["carrier","#b0a898",400.8,142.6,ne,{w:1,c:.6}],["carrier",0,395.4,142.2,ne,{w:1,c:.6}],...Be(398,157.4,.5,[["carrier","#c0b8a8"],["mason","#a8a8a0"],["seller"]]),...Be(388,151,.2,[["maid","#b8c0c8"],["widow"]]),["mason2","#b8b0a0",409,161,1,{c:.5}],["maid","#c0a8a0",-73.5,-54.8,.6,{basket:1}]]],[ai,[...Sr([["gent","#b0a8a8"],["lady","#a8b8c0"]],[["clerk93","#a8b0a8"],["gent","#b8b0a8"],["curate",""]],[["lady","#c0b0b0"],["girl93","#c8c0b0"]],[["gent","#a8a8b8"],["coachman","#b0a8a0"]],["mezzaro","#c0b8b0",-20.5,-9.5,2.2,{basket:1}]),...We(-47.5,-41.5,qn,[["market","#b0b8c8",.2]],[["mezzaro","#d0c8c0",-.7],["lady","#b8a8b8",.5]]),...We(-51.5,-45,qn,[["market",0,-.3]],[["nurse","#b8b8c8",-.4],["girl93","#d8c0b8",.25],["clerk93","#a8b0c0",1.1]]),...We(-55.5,-48.6,qn,[["carter","#b8c0c0",.1]],[["mezzaro","#b8c0d0",-.5],["lady","#c8b890",.6]]),...We(-71,-50.5,.6,[["market","#c8a8a0",0]],[["mezzaro",0,.3],["boy","#a8a890",-.7]]),...hn(-46.6,-19,ke,[["gent","#a8b0c0"],["gent"],["lady","#c8b0b8"],["gent","#b8a890"]]),...hn(-50.4,-22.2,ke,[["gent","#b0a8a0"],["clerk93"],["lady","#a8b8c8"],["lady","#c8c0a0"]]),...hn(-53.6,-25.2,ke,[["gent","#a8a8b0"],["lady","#b8c8b0"]]),["usher","#b8b0a8",...Le(-48.6,-20.5,ke,0,-.9),ke,{c:.8}],["market","#d0b8b8",...Le(-77,-45,1.5,.2,-.9),1.5,{w:1,c:.45}],["lady","#c8b0a0",...Le(-77,-45,1.5,-.2,1.3),1.5+ne,{c:.5}],["gent","#a8b0b8",-79.5+1.5,-33-.1,-1.5,{c:.7}],["clerk93","#b8b8a8",-78.4,-31.2,-2.2,{c:.6}],["boy","#b8a890",-63.5,-37.4,1,{c:.95,paper:1}],["market","#a8b0a8",...Le(-26.4,1,ke,0,-.9),ke,{w:1,c:.4}],["gent","#c0b0a0",...Le(-26.4,1,ke,.1,1.3),ke+ne,{c:.5}],["carter","#c0b0a0",-58.8,-53.6,2.6,{w:1,c:.6}],["carter","#a8b0b8",-56.6,-53.2,-2.2,{w:1,c:.6,sack:1}],["carter",0,-36.6,-36.8,2.6,{w:1,c:.5}],["coachman","#b0a8a0",-34.6,-17.9,2.2,{c:.2}],["coachman","#a8a8b0",-33.4,-18.4,-2.6,{c:.3}],["nurse","#c0b8c8",...Le(-60,-22.5,2.9,-.4,.02),2.9,{sit:1}],["nurse",0,...Le(-60,-22.5,2.9,.35,.02),2.9,{sit:1}],["girl93","#c8b8a0",-60.8,-25,.5,{c:.5}],["boy","#a8b8c0",-59.9,-25.4,-.9,{c:.5}],...Be(-57,-35,.3,[["gent","#b8a8a0"],["lady","#a8b8a8"],["gent"]]),...Be(-43,-30.6,.8,[["curate"],["lady","#a8a8b0"]]),...Be(-67,-43,1.1,[["gent","#a8b0b8"],["clerk93","#c0b8a8"],["gent","#c8b8a0"]]),...Be(-73,-27.6,.2,[["lady","#c8a8a8"],["lady","#b8c0c8"]]),...We(264,17.6,ne,[["market","#b8a890",0]],[["mezzaro","#c0c0c8",-.4],["nurse","#c8c0b8",.6]]),...hn(271,17.9,ne,[["gent"],["gent","#b0b0c0"],["lady","#c0b0a8"],["gent","#c0b098"]]),...hn(276.5,17.9,ne,[["clerk93"],["clerk93","#b8a8a8"]]),["market","#c8b0b0",...Le(303,16.6,ne,0,-0),ne,{c:.4}],["carter","#a8a898",288,4.1,ne,{w:1,c:.5}],...Be(280,7.5,.4,[["lady","#b0b8a8"],["gent","#a8a098"]]),...We(-70.5,-30.6,ne,[["market","#b0b8a8",0]],[["mezzaro","#c8c0c8",.3]]),["carter","#a8b0a8",...Le(-20,-17.7,.75,0,2.15),.75+ne,{c:.3}],["market","#c0b0a8",...Le(-23.5,-5.6,-2.4,1.05,0),-2.4-ne/2,{w:1,c:.45}],["lady","#b8b0c8",...Le(-23.5,-5.6,-2.4,-1.15,-.2),-2.4+ne/2,{c:.4}],...We(300.5,11,-1.3,[["market","#b8a8b0",0]],[["mezzaro","#c8b8c0",-.4],["nurse","#b0b8c0",.5]]),["carter","#a8a898",...Le(287,9.4,.9,1.05,0),.9-ne/2,{w:1,c:.5}],["mezzaro","#d0c8c0",...Le(287,9.4,.9,-1.1,-.2),.9+ne/2,{basket:1}],...hn(282.5,17.7,ne,[["gent","#a8a8b8"],["lady","#b8c0a8"],["gent"],["clerk93","#b8b0a8"]]),["usher","#b8b0a8",279.4,16.4,-.3,{c:.8}],["clerk93","#b0a8a0",278.6,14.3,1.9,{}],["curate","",260.4,15,.9,{c:.5}],["boy","#b0a898",290.5,6.2,-.6,{c:.95,paper:1}],...We(386,154.5,ne,[["market","#a8a8b8",0]],[["lady","#a8c0c0",.2]]),["carter","#b0a898",...Le(409,151,.3,0,2.15),.3+ne,{c:.3}],...We(375,141.2,0,[["market","#a8b8c0",.2]],[["mezzaro","#c8b8a8",-.5],["lady","#b8a8a8",.6]]),...We(380,141.2,0,[["market","#c8b8a0",0]],[["nurse","#a8b0b8",.1],["boy",0,.7]]),...We(385,141.2,0,[["carter","#b8a8a0",0]],[["mezzaro","#a8b0a8",-.3],["clerk93","#b8b0a0",.7]]),...hn(417,171,ne,[["gent","#b8b8c0"],["gent"],["lady","#c8b8b0"],["gent","#a8a090"]]),...hn(411.5,171.2,ne,[["lady","#b0b8c8"],["gent","#c0b0a8"]]),["market","#b0a8b8",...Le(424,171,ne,.1,-0),ne,{c:.4}],["carter","#a8b0b0",402.3,142.4,ne,{w:1,c:.6}],["carter","#c0b098",394.8,142,ne,{w:1,c:.6}],["boy","#c0a890",407.5,156.6,2.4,{c:.95,paper:1}],["gent","#a8a8b8",429.6,166.6,.7,{c:.6}],...Be(398,157.4,.5,[["gent","#c0b8b0"],["lady","#a8b0b8"],["lady","#c8b898"]]),...Be(420,158,1,[["clerk93","#a8b0a8"],["gent","#b0a8b0"]]),...Be(388,151,.2,[["mezzaro","#c0c8c8"],["mezzaro","#d0c0b8"]])]],[oi,[...Sr([["now1","#a8c0c0"],["kid","#c8b8a8"],["now2","#a8a8b0"]],[["girl","#b8b0c8"],["girl","#c8b8a8"],["now2","#b0b8a8"]],[["nonno","#b0b0a8"],["nonna","#b8a8b0"]],[["clerk","#a8b0b8"],["now1","#c0a8a0"]],["crew","#b8b0a0",-41.5,-32.8,.9,{w:1,c:.4}],[-13.2,7.4],[-20.2,-22.8]),...Ot(-44.4,-20.4,ke,[["now1","#a8b8c8"],["now2"],["girl","#c8b0b8"],["clerk","#a8a8b0"]]),...Ot(-47.8,-23.3,ke,[["nonno","#b8b0a8"],["nonna"],["now1","#c8a8a0"],["now2","#a8b8a0"],["girl","#b0b8d8"],["girl"]]),...Ot(-51.2,-26.2,ke,[["clerk"],["now1","#b8b0c0"],["now2","#c8c0b0"]]),...Ot(-41,-17.5,ke,[["now2","#98a8b8"],["now1","#d0b8a8"],["nonna","#b8a8b8"],["nonno"]]),["clerk","#b0b0b0",-45.2,-25,2.6,{c:.85}],...Be(-58,-36,.3,[["girl","#a8c0c8"],["girl","#d0a8b0"],["now2","#b8c0a0"],["now2","#a8a8c0"],["girl","#c8c0a8"]]),["now1","#b8c8b0",-66,-43,.9,{c:.9}],...[[-63.9,-41.6],[-63.2,-42.6],[-63,-43.9],[-63.8,-44.9],[-62,-42],[-61.8,-43.4],[-62.4,-45.2],[-60.9,-42.6]].map(([s,e],t)=>[["nonno","nonna","now1","now2","girl","nonna","now2","now1"][t],["#c8b8a0","#a8b0c0","#d0b0a8","#98a8a8","#c0c8a8","#c8a8b0","#b8b0a0","#a8b8d0"][t],s,e,Ca(-66-s,-43-e),{c:t%3?0:.5,n:.05}]),["crew","#c8b8a0",-37.6,-36.9,2.5,{w:1,c:.4}],["now2","#a8a098",-44,-42.9,2.4,{c:.3}],["now1","#c8c0a8",-77.8,-33.5,-1.5,{c:.6}],["clerk","#a8b0c0",-77.9,-31.6,-1.7,{c:.7}],["now1","#b0a8c0",-74,-50,1,{}],["kid","#c8a8a0",-73.2,-49.4,1.4,{}],["kid2","#a8b8c8",-72.6,-51,.4,{}],...Be(-34,-30,.8,[["now1","#a8b8b0"],["nonna","#c8c0b8"]]),...Be(-72,-29,.2,[["girl","#b8c8c0"],["now2","#c0a890"],["girl","#c8b8d0"]]),...Be(-23.5,-12.5,.6,[["clerk","#b0b8b8"],["clerk","#98a0b0"]]),...Ot(264,17.4,ne,[["now1"],["now2","#a8b0a8"],["nonna","#b8b8a8"],["nonno","#a8a8b8"]]),...Ot(269,17.5,ne,[["girl","#c8b0a0"],["girl","#a8b0c8"]]),["clerk","#a8a8a8",266.5,15.6,.2,{c:.8}],...Be(281,8,.4,[["now2","#b0a898"],["now1","#a8c0b8"]]),...Ot(417,170.4,ne,[["now2"],["now1","#b8c0c0"],["girl","#c8a8a8"],["clerk","#a8b0b0"]]),...Ot(411.5,170.6,ne,[["nonno"],["nonno","#b0a8a0"],["nonna","#a8b8c0"]]),["now2","#b8a8a0",429.6,166.6,.7,{c:.6}],["crew",0,374.8,143.2,ne,{w:1,c:.4}],...Be(403.5,141.2,.5,[["girl","#a8c0b0"],["girl","#c0a8c0"],["girl","#c8c0b0"],["now2","#a8b0b8"]]),...Be(421,142.6,1,[["now1","#c0b0a8"],["clerk","#a8b0b8"]]),...Be(389,140.8,.2,[["nonna","#b8c0c8"],["nonno","#c0b8a8"]]),["now1","#a8c0a8",407.2,142.4,.1,{}],["kid2","#d0b8a8",407.9,142.3,-.1,{}],...Ot(274.5,17.5,ne,[["now2","#b0b8c0"],["girl","#c8a8b0"],["clerk"],["now1","#a8b8a8"]]),...Ot(280,17.5,ne,[["nonna","#c0b8b0"],["nonno","#b0a8a0"],["now1"],["now2","#a8a8c0"],["girl","#d0c0a8"]]),["now1","#c8b0a0",286,9.2,-.4,{c:.95}],...[[285.1,10.9],[286.3,11.3],[287.5,10.8],[284.6,12.1],[286.9,12.4]].map(([s,e],t)=>[["nonno","girl","now2","nonna","now1"][t],["#b8a8a8","#a8b8c8","#c8b8a0","#b0b0c0","#a8c0b0"][t],s,e,Ca(286-s,9.2-e),{c:t%2?0:.45}])]]],Ra=(s,e)=>{let t=[[-74,-39.2],[-64,-40.3],[-55,-40],[-49.5,-37.5],[-48,-34],[-52,-32.9],[-58,-33],[-64,-33.9],[-70,-35],[-74.6,-37]],n=[[s[0],t,.8,60,{loop:1},s[1]]];for(let i=0;i<5;i++)for(let r of[0,1])n.push([e[(i+r)%2],t,.8,60-(1.5+i*1.05)/.8,{loop:1,lat:.36*(r*2-1)},["#c8b8a0","#a8b8c0","#d0b0a8","#b0b8a0","#b8b0c8"][(i*2+r)%5]]);return n},h3=[[ri,[["servant",[[-60,-58],[-61,-48],[-52,-37],[-40,-28.5],[-30,-25]],1.15,10,{basket:1}],["carrier",[[-82,-44],[-72,-43.5],[-60,-38.6],[-48,-28]],.95,60,{yoke:1}],["dame",[[-76,-57],[-69.5,-54.5],[-63,-50.5],[-57.6,-43],[-50,-36]],.8,100,{},"#b8a8c0"],["page",[[-62,-29],[-52,-30.5],[-42,-23.5],[-33,-10]],1.1,130,{}],["priest",[[-76,-26],[-77,-38],[-79.5,-50]],.8,20,{}],["bearer",[[276,16],[271,8],[259.5,4]],1,70,{}],["carrier",[[373,146],[386,147.6],[403,146],[418,152],[434,152]],.95,30,{sack:1},"#a8a8a0"],["maid",[[432,136],[431.5,147],[424,163],[420,166]],.85,90,{basket:1},"#b8c0c8"],["priest",[[440,155],[450,154.5],[464,155]],.9,120,{}]]],[ai,[["clerk93",[[-60,-58],[-61,-48],[-52,-37],[-40,-28.5],[-30,-25]],1.25,10,{},"#a8b0b8"],["lady",[[-82,-44],[-72,-43.5],[-60,-38.6],[-48,-28]],.85,60,{par:1},"#c8b8b0"],["gent",[[-76,-57],[-69.5,-54.5],[-63,-50.5],[-57.6,-43],[-50,-36]],.95,100,{},"#b8b0a8"],["carter",[[-62,-29],[-52,-30.5],[-42,-23.5],[-33,-10]],1,130,{sack:1}],["mezzaro",[[-76,-26],[-77,-38],[-79.5,-50]],.8,20,{},"#c8c0c8"],["boy",[[276,15],[271,8],[259.5,4]],1.2,70,{}],["gent",[[373,146],[386,147.6],[403,146],[418,152],[434,152]],.95,30,{},"#a8a8a0"],["mezzaro",[[432,136],[431.5,147],[424,163],[420,167]],.85,90,{},"#b8c0c8"],["clerk93",[[440,155],[450,154.5],[464,155]],1.2,120,{}],...Ra(["nurse","#9a98a8"],["girl93","boy"])]],[oi,[["now2",[[-60,-58],[-61,-48],[-52,-37],[-40,-28.5],[-30,-25]],1.15,10,{},"#a8b8b0"],["girl",[[-82,-44],[-72,-46.5],[-60,-39],[-48,-28]],1.1,60,{},"#d0b0a8"],["clerk",[[-76,-57],[-69.5,-54.5],[-63,-50.5],[-57.6,-45],[-50,-36]],1.25,100,{}],["crew",[[-62,-29],[-54,-32.5],[-42,-27.5],[-33,-12]],1.05,130,{sack:1},"#c0b8a0"],["nonna",[[-76,-26],[-77,-38],[-79.5,-50]],.7,20,{}],["now1",[[276,15],[271,8],[259.5,4]],1,70,{},"#b0a8b8"],["now1",[[387,140],[400,139.9],[406.5,140.6],[408,144],[408,162],[409,167.5]],1.05,30,{},"#c0b8a8"],["girl",[[432,136],[428,141],[412,142],[408.6,146],[408.6,163],[404,167.3]],1.1,90,{}],["clerk",[[441,142.6],[452,143.2],[464,144]],1.2,120,{},"#a8a8b8"],...Ra(["now1","#c8a860"],["kid","kid2"])]]],Tr=(s,e,t,n,i)=>{let r=[];for(let o=0;o<22;o++){let f=6+o*11.2+4*G(i,o),m=o%2?1:-1,[h,x,S]=s[(o*7+(o>>2))%s.length];r.push([h,f,Math.min(252,f+17+9*G(i,o,2)),m*(3.05+.95*G(i,o,3)),x,Math.round(180*G(i,o,4)),n[o*3%n.length],S])}return r},u3=[[ri,Tr([["noble",.85],["maid",1,{basket:1}],["servant",1.15],["dame",.8],["carrier",1,{sack:1}],["widow",.75],["priest",.8],["seller",.9,{basket:1}],["carrier",.95,{yoke:1}],["page",1.1],["priest",.8]],0,0,[0,"#b8c0a8","#c8b0a0","#a8b0c0","#c0b8b0"],11),[[11,-3.95,.4,[["maid","#c8b8a8"],["servant"]]],[33,4,1.2,[["priest","#a89880"],["widow"]]],[50,-3.95,.3,[["noble","#b8a8a0"],["noble","#a8a8b8"],["servant","#b8b8a0"]]],[61.5,4.05,1.5,[["carrier","#a8a090"],["maid"]]],[90,-3.95,.9,[["dame","#c0a8b0"],["maid","#b0b8a8"]]],[115,4,.2,[["noble"],["priest","#a8a098"]]],[139,-3.95,1.6,[["servant","#a8b8b0"],["page"]]],[158,4,.5,[["dame","#a8b0b8"],["dame","#c8b8a0"],["page","#c0a8a0"]]],[193.9,-3.9,1.5,[["seller","#a8a090"],["maid","#b8a8b0"]]],[208,3.9,1.2,[["noble","#b0b0a8"],["noble","#c0a8a8"]]],[226,-3.9,.7,[["carrier"],["maid","#a8b0a0"]]],[247,3.95,.2,[["widow","#b8b0b8"],["priest"]]]]],[ai,Tr([["gent",.95],["lady",.85],["clerk93",1.2],["mezzaro",.8],["carter",1,{sack:1}],["nurse",.85],["gent",.9],["lady",.85,{par:1}],["curate",.8],["boy",1.15],["clerk93",1.15]],0,0,[0,"#b8c0c8","#c8b8a0","#a8b0c0","#c0b0b0"],23),[[11,-3.95,.4,[["mezzaro","#c8c0c0"],["mezzaro"]]],[39.6,4,1.2,[["gent","#a8b0b8"],["lady","#c0b0a8"]]],[60,-3.95,.3,[["clerk93","#b8b0a8"],["gent","#a8a8b8"],["clerk93"]]],[86,4.05,1.5,[["nurse","#b8b8c0"],["girl93"],["boy","#a8a898"]]],[112,-3.95,.9,[["lady","#c0a8b0"],["lady","#b0b8a8"]]],[131,4,.2,[["gent"],["curate","#a8a098"]]],[152,-3.95,1.6,[["gent","#a8b8b0"],["lady","#c8c0b0"]]],[163,4,.5,[["clerk93","#a8b0b8"],["clerk93","#c8b8a0"],["gent","#c0a8a0"]]],[188,4,1.5,[["carter","#a8a090"],["mezzaro","#b8a8b0"]]],[214,4.05,1.2,[["gent","#b0b0a8"],["gent","#c0a8a8"]]],[241,-3.9,.7,[["lady"],["nurse","#a8b0a0"],["girl93","#c8a8b0"]]],[250,3.95,.2,[["curate","#b8b0b8"],["mezzaro","#a8b0b8"]]]]],[oi,Tr([["now1",1],["now2",1.05],["girl",1.1],["nonno",.75],["clerk",1.2],["now2",1],["nonna",.75],["girl",1.05],["crew",1.05,{sack:1}],["now1",.95]],0,0,[0,"#b8c0c8","#c8b8a0","#a8b0c0","#d0b0a8","#a8c0b0"],37),[[11,-3.9,.4,[["now1","#c8c0c0"],["now2"]]],[39.6,3.9,1.2,[["girl","#a8b0c8"],["girl","#c0b0a8"],["now2","#b0c0a8"]]],[70,-3.9,.3,[["nonno","#b8b0a8"],["nonna","#a8a8b8"]]],[95,-3.9,1.5,[["now1","#b8b8c0"],["clerk"]]],[112,3.9,.9,[["now2","#c0a8b0"],["now1","#b0b8a8"],["girl"]]],[131,-3.9,.2,[["clerk"],["clerk","#a8a098"]]],[149,3.9,1.6,[["nonna","#a8b8b0"],["nonna","#c8c0b0"]]],[190,3.9,1.5,[["crew","#a8a090"],["now2","#b8a8b0"]]],[212,3.9,1.2,[["now1","#b0b0a8"],["now2","#c0a8a8"],["girl","#a8b8c0"]]],[250,3.9,.2,[["girl","#b8b0b8"],["girl","#a8b0b8"]]]]]];var Ar=new ei(new Uint8Array([127,200,127,148]),1,1,1);Ar.format=ts;Ar.needsUpdate=!0;var Ia=()=>({t:Ar,a:new Z(-1e4,-1e4,-1e4),s:new Z(2e4,2e4,2e4)});var li=()=>({value:Array.from({length:10},()=>new Dt)}),Da=()=>({uSn:{value:0},uSi:{value:0},uSa:li(),uSb:li(),uSc:li(),uSd:li(),uSe:li()});var _1={tN:{value:null},tS:{value:null},tF:{value:null},tOwn:{value:null},uRes:{value:new Ze(1,1)},uT:{value:0},uWet:{value:0},uLamp:{value:0},uStorm:{value:0},uSun:{value:new Z(0,1,0)},uSunC:{value:new Ue},uTop:{value:new Ue},uMid:{value:new Ue},uLow:{value:new Ue},uU:{value:0},uSoot:{value:0},uFade:{value:0},uNight:{value:0},uDay:{value:1},uIn:{value:0},uKa:{value:new Z},uHit:{value:Array.from({length:8},()=>new Dt(0,-99,0,0))},uAir:{value:new Ue},tV:{value:Ia().t},uVa:{value:new Z(0,0,0)},uVs:{value:new Z(1,1,1)},uVon:{value:0},...Da(),uFeet:{value:Array.from({length:12},()=>new Z(0,-99,0))}};function La(s=512){let e=new Uint8Array(s*s*4),t=tt(11),n=(h,x)=>{let S=new Float32Array(h*h).map(()=>t());return(R,I)=>{R*=h/s,I*=h/s;let L=Math.floor(R),w=Math.floor(I),M=u=>u*u*(3-2*u),d=M(R-L),b=M(I-w),A=(u,a)=>S[(w+a)%h*h+(L+u)%h];return(A(0,0)*(1-d)+A(1,0)*d)*(1-b)+(A(0,1)*(1-d)+A(1,1)*d)*b}},i=h=>{let x=h.map(S=>n(S));return(S,R)=>{let I=0,L=1,w=0;for(let M of x)I+=M(S,R)*L,w+=L,L*=.55;return I/w}},r=i([5,11,23,47,97,193]),o=i([32,64,128,256]),f=i([4,9,19,40]),m=i([128,256,512]);for(let h=0,x=0;h<s;h++)for(let S=0;S<s;S++,x+=4){let R=I=>ft((I-.5)*2.1+.5)*255;e[x]=R(r(S,h)),e[x+1]=R(o(S,h)),e[x+2]=R(f(S,h)),e[x+3]=R(m(S,h))}return[e,w1()]}function w1(){let e=new Uint8Array(1048576),t=tt(5);for(let n=0;n<3600;n++){let i=t()*512,r=t()*512,o=11+t()*19,f=3.6+t()*4.6,m=(t()-.5)*1.5,h=Math.cos(m),x=Math.sin(m),S=t()*255|0,R=t()*6;for(let I=-o|0;I<=o;I++)for(let L=-o|0;L<=o;L++){let w=(L*h+I*x)/o,M=(I*h-L*x)/f+.25*w*w;if(Math.abs(w)>1||Math.abs(M)>1-.3*w*w)continue;let d=(((r+I|0)+512)%512*512+((i+L|0)+512)%512)*4;e[d]=S,e[d+1]=ft(110+60*Math.sin(M*7+R)+60*Math.abs(M)**3+22*w,0,255),e[d+3]=255}}return e}var M1=`uniform float uU;varying float vA;
vec3 live(vec3 p){float m=floor(aT.w),r=fract(aT.w)/.9,d=m>.5&&m<1.5?.13:m>2.5?.14:.075,a=clamp((uU-aT.x-r*.05)/d,0.,1.),b=clamp((aT.y-uU-r*.05)/d,0.,1.),k=min(a,b);k=k*k*(3.-2.*k);vA=1.;
 if(m>8.5){float L=min((uU-aT.x)*30.,(aT.y-uU)*60.)-.6*r;vA=1.;if(L<=aT.z+.02)return vec3(aP.x,-60.,aP.y);p.y=min(p.y,L);return p;}if(m>4.5&&m<5.5){p.y-=aT.z*(1.-k);return p;}if(k<=0.)return vec3(aP.x,-60.,aP.y);if(m<.5){p=vec3(mix(aP.x,p.x,mix(.7,1.,k)),aT.z+(p.y-aT.z)*k,mix(aP.y,p.z,mix(.7,1.,k)));}else if(m<1.5)p.y+=8.*(1.-k)*(1.-k);else if(m<3.5){vA=k;if(k<=.001)return vec3(aP.x,-60.,aP.y);}else p.y=aT.z+(p.y-aT.z)*k;return p;}
`,x3="varying vec4 vK;varying vec3 vW,vN0,vO,vNl;"+M1;var un=-170,ci=506,Kt=-125,hs=235,S1=[[26.3,4,29.4,54],[58.7,4.5,62.4,30],[58.4,-30,61.5,-4],[92.5,4.5,96.5,24],[93.1,-24,96.1,-4],[125.2,-30,131.2,-4],[193.2,-28,195,-4],[221.3,-34,228.5,-4],[254.5,4,258.5,60]];function Na(s){let e=s?2:4,t=Math.round((ci-un)*e),n=Math.round((hs-Kt)*e),i=new Uint8Array(t*n*4),r=document.createElement("canvas");r.width=t,r.height=n;let o=r.getContext("2d",{willReadFrequently:!0}),f=(l,c=1)=>{o.beginPath();for(let[g,_]of l)o.lineTo((g-un)*e,(_-Kt)*e);c&&o.closePath()},m=l=>{let c=l*32+8;return`rgb(${c},${c},${c})`},h=(l,c)=>{f(l),o.fillStyle=m(c),o.fill()},x=([l,c,g,_],y)=>{o.fillStyle=m(y),o.fillRect((l-un)*e,(c-Kt)*e,(g-l)*e,(_-c)*e)},S=(l,c,g)=>{let _=[];for(let y=0;y<l.length;y+=2)_.push([l[y]/10,l[y+1]/10]);f(_,0),o.strokeStyle=m(g),o.lineWidth=c*e,o.lineJoin=o.lineCap="round",o.stroke()},R=/secondary|unclassified|residential|tertiary|primary/;[0,1,2,3].forEach(l=>{x([un,Kt,ci,hs],0);let c=[1,4,6.9,9][l],g=[1,1,2,3][l];x([un,Kt,ci,l?-5.2:-32],1),x([un,Kt,1,28],1),l>1&&(x([-46,0,30,97],1),x([0,50,97,97],1)),x([300,Kt,ci,hs],1);for(let y of _r)y[2]||S(y[3],R.test(y[1])?8:3.4,l?1:0);for(let y of wr)(!y.a||c>=y.a||y.a===6.42)&&h(y.p,y.a===6.42&&l<2?1:g);if(l&&x([-9,-5.2,262,5.2],g),l)for(let y of S1)x(y,l===3?3:1);if(l===0)for(let y of wr.slice(0,1))h(y.p,1);if(l>1)for(let y of _r)!y[2]&&R.test(y[1])&&!/Garibaldi|Marose/.test(y[0])&&!(l===2&&/Zecca|Targa/.test(y[0]))&&S(y[3],y[1]==="secondary"?8.5:6,l===3?4:5);if(l===3){S([-100,7,-616,-503,-706,-656],6,4),h([[352,139],[366,143.2],[411,143.2],[414,146],[440,147.5],[470,149.5],[470,158.6],[439,160.6],[434,163.5],[414,163.5],[402,161.6],[374,155.2],[352,149.5]],4);for(let[y,T,p,E,C]of[[24,60,.8,.6,7],[84,71,.1,1,8]])for(let P=0;P<C;P++){let v=y+p*P*1.05,D=T+E*P*1.05;f([[v-E*1.4,D+p*1.4],[v+E*1.4,D-p*1.4]],0),o.strokeStyle=m(6),o.lineCap="butt",o.lineWidth=.5*e,o.stroke()}}for(let y of Pt)c>=y.b&&c<y.d&&h(y.r,7);for(let y of Ye)if(c>(y.fb??y.b)+.3){let T=y.up?y.X-y.W:y.X;x(y.up?[T,y.Z+.3,T+y.W,y.Z+(y.Dx??y.D)]:[T,y.Z-y.D,T+y.W,y.Z-.3],7)}let _=o.getImageData(0,0,t,n).data;for(let y=0;y<t*n;y++)i[y*4+l]=_[y*4]});let I=document.createElement("canvas"),L=2;I.width=Math.round((ci-un)*L),I.height=Math.round((hs-Kt)*L);let w=I.getContext("2d",{willReadFrequently:!0});w.fillStyle="#000",w.fillRect(0,0,I.width,I.height),w.fillStyle="#fff";let M=l=>{w.beginPath();for(let[c,g]of l)w.lineTo((c-un)*L,(g-Kt)*L);w.closePath(),w.fill()};for(let l of Pt)l.d>90&&M(l.r);for(let l of Ye){let c=l.up?l.X-l.W:l.X;M(l.up?[[c,l.Z],[c+l.W,l.Z],[c+l.W,l.Z+(l.Dx??l.D)],[c,l.Z+(l.Dx??l.D)]]:[[c,l.Z],[c+l.W,l.Z],[c+l.W,l.Z-l.D],[c,l.Z-l.D]])}let d=w.getImageData(0,0,I.width,I.height).data,b=I.width,A=I.height,u=new Float32Array(b*A);for(let l=0;l<b*A;l++)u[l]=d[l*4];for(let l=0;l<2;l++)for(let c of[1,b]){let g=new Float32Array(b*A);for(let _=3*b;_<b*A-3*b;_++)g[_]=(u[_-2*c]+2*u[_-c]+2*u[_]+2*u[_+c]+u[_+2*c])/8;u=g}let a=new Uint8Array(b*A*4);for(let l=0;l<b*A;l++)a[l*4]=u[l],a[l*4+3]=255;return[[i,t,n],[a,b,A]]}var Er=[{surveyor:{n:7593,m:45414,p:0,nn:45558,c:75930,si:106302,sw:136674,ix:167046},surveyor_:{n:2073,m:12372,p:257874,nn:270312,c:278604,si:286896,sw:295188,ix:303480},owner:{n:7736,m:46272,p:328224,nn:374640,c:405584,si:436528,sw:467472,ix:498416},owner_:{n:2125,m:12684,p:590960,nn:603710,c:612210,si:620710,sw:629210,ix:637710},mason:{n:6302,m:37590,p:663078,nn:700890,c:726098,si:751306,sw:776514,ix:801722},mason_:{n:1655,m:9816,p:876902,nn:886832,c:893452,si:900072,sw:906692,ix:913312},mason2:{n:6113,m:36534,p:932944,nn:969622,c:994074,si:1018526,sw:1042978,ix:1067430},mason2_:{n:1605,m:9528,p:1140498,nn:1150128,c:1156548,si:1162968,sw:1169388,ix:1175808},drover:{n:5965,m:35670,p:1194864,nn:1230654,c:1254514,si:1278374,sw:1302234,ix:1326094},drover_:{n:1529,m:9096,p:1397434,nn:1406608,c:1412724,si:1418840,sw:1424956,ix:1431072},seller:{n:6930,m:41478,p:1449264,nn:1490844,c:1518564,si:1546284,sw:1574004,ix:1601724},seller_:{n:1909,m:11376,p:1684680,nn:1696134,c:1703770,si:1711406,sw:1719042,ix:1726678},carrier:{n:5957,m:35610,p:1749430,nn:1785172,c:1809e3,si:1832828,sw:1856656,ix:1880484},carrier_:{n:1563,m:9276,p:1951704,nn:1961082,c:1967334,si:1973586,sw:1979838,ix:1986090},priest:{n:8003,m:48030,p:2004642,nn:2052660,c:2084672,si:2116684,sw:2148696,ix:2180708},priest_:{n:2040,m:12180,p:2276768,nn:2289008,c:2297168,si:2305328,sw:2313488,ix:2321648}},{noble:{n:9047,m:54354,p:0,nn:54282,c:90470,si:126658,sw:162846,ix:199034},noble_:{n:2304,m:13860,p:307742,nn:321566,c:330782,si:339998,sw:349214,ix:358430},guest:{n:9451,m:56544,p:386150,nn:442856,c:480660,si:518464,sw:556268,ix:594072},guest_:{n:2513,m:15012,p:707160,nn:722238,c:732290,si:742342,sw:752394,ix:762446},dame:{n:8576,m:51516,p:792470,nn:843926,c:878230,si:912534,sw:946838,ix:981142},dame_:{n:2132,m:12786,p:1084174,nn:1096966,c:1105494,si:1114022,sw:1122550,ix:1131078},widow:{n:8891,m:53280,p:1156650,nn:1209996,c:1245560,si:1281124,sw:1316688,ix:1352252},widow_:{n:2330,m:13914,p:1458812,nn:1472792,c:1482112,si:1491432,sw:1500752,ix:1510072},maid:{n:6990,m:41838,p:1537900,nn:1579840,c:1607800,si:1635760,sw:1663720,ix:1691680},maid_:{n:1897,m:11304,p:1775356,nn:1786738,c:1794326,si:1801914,sw:1809502,ix:1817090},servant:{n:7461,m:44688,p:1839698,nn:1884464,c:1914308,si:1944152,sw:1973996,ix:2003840},servant_:{n:1869,m:11184,p:2093216,nn:2104430,c:2111906,si:2119382,sw:2126858,ix:2134334},bearer:{n:7750,m:46464,p:2156702,nn:2203202,c:2234202,si:2265202,sw:2296202,ix:2327202},bearer_:{n:1940,m:11580,p:2420130,nn:2431770,c:2439530,si:2447290,sw:2455050,ix:2462810},porter:{n:7971,m:47754,p:2485970,nn:2533796,c:2565680,si:2597564,sw:2629448,ix:2661332},porter_:{n:2005,m:11988,p:2756840,nn:2768870,c:2776890,si:2784910,sw:2792930,ix:2800950},centurione:{n:8958,m:53832,p:2824926,nn:2878674,c:2914506,si:2950338,sw:2986170,ix:3022002},centurione_:{n:2294,m:13800,p:3129666,nn:3143430,c:3152606,si:3161782,sw:3170958,ix:3180134},strozzi:{n:8614,m:51690,p:3207734,nn:3259418,c:3293874,si:3328330,sw:3362786,ix:3397242},strozzi_:{n:2225,m:13296,p:3500622,nn:3513972,c:3522872,si:3531772,sw:3540672,ix:3549572},grinder:{n:6284,m:37482,p:3576164,nn:3613868,c:3639004,si:3664140,sw:3689276,ix:3714412},grinder_:{n:1691,m:10056,p:3789376,nn:3799522,c:3806286,si:3813050,sw:3819814,ix:3826578},lime:{n:6193,m:36990,p:3846690,nn:3883848,c:3908620,si:3933392,sw:3958164,ix:3982936},lime_:{n:1621,m:9624,p:4056916,nn:4066642,c:4073126,si:4079610,sw:4086094,ix:4092578},page:{n:7636,m:45708,p:4111826,nn:4157642,c:4188186,si:4218730,sw:4249274,ix:4279818},page_:{n:1940,m:11580,p:4371234,nn:4382874,c:4390634,si:4398394,sw:4406154,ix:4413914},baron:{n:6918,m:41358,p:4437074,nn:4478582,c:4506254,si:4533926,sw:4561598,ix:4589270},baron_:{n:1851,m:11022,p:4671986,nn:4683092,c:4690496,si:4697900,sw:4705304,ix:4712708},baroness:{n:9659,m:57582,p:4734752,nn:4792706,c:4831342,si:4869978,sw:4908614,ix:4947250},baroness_:{n:2660,m:15732,p:5062414,nn:5078374,c:5089014,si:5099654,sw:5110294,ix:5120934},footman:{n:6500,m:38850,p:5152398,nn:5191398,c:5217398,si:5243398,sw:5269398,ix:5295398},footman_:{n:1729,m:10296,p:5373098,nn:5383472,c:5390388,si:5397304,sw:5404220,ix:5411136},worker:{n:6697,m:39978,p:5431728,nn:5471910,c:5498698,si:5525486,sw:5552274,ix:5579062},worker_:{n:1750,m:10392,p:5659018,nn:5669518,c:5676518,si:5683518,sw:5690518,ix:5697518}},{dandy:{n:6114,m:36546,p:0,nn:36684,c:61140,si:85596,sw:110052,ix:134508},dandy_:{n:1602,m:9504,p:207600,nn:217212,c:223620,si:230028,sw:236436,ix:242844},muslin:{n:7582,m:45378,p:261852,nn:307344,c:337672,si:368e3,sw:398328,ix:428656},muslin_:{n:2068,m:12300,p:519412,nn:531820,c:540092,si:548364,sw:556636,ix:564908},mezzaro:{n:8050,m:48168,p:589508,nn:637808,c:670008,si:702208,sw:734408,ix:766608},mezzaro_:{n:2252,m:13422,p:862944,nn:876456,c:885464,si:894472,sw:903480,ix:912488},gent:{n:6310,m:37722,p:939332,nn:977192,c:1002432,si:1027672,sw:1052912,ix:1078152},gent_:{n:1669,m:9912,p:1153596,nn:1163610,c:1170286,si:1176962,sw:1183638,ix:1190314},clerk93:{n:6076,m:36330,p:1210138,nn:1246594,c:1270898,si:1295202,sw:1319506,ix:1343810},clerk93_:{n:1575,m:9348,p:1416470,nn:1425920,c:1432220,si:1438520,sw:1444820,ix:1451120},lady:{n:6562,m:39246,p:1469816,nn:1509188,c:1535436,si:1561684,sw:1587932,ix:1614180},lady_:{n:1787,m:10644,p:1692672,nn:1703394,c:1710542,si:1717690,sw:1724838,ix:1731986},girl93:{n:7277,m:43554,p:1753274,nn:1796936,c:1826044,si:1855152,sw:1884260,ix:1913368},girl93_:{n:2018,m:12012,p:2000476,nn:2012584,c:2020656,si:2028728,sw:2036800,ix:2044872},boy:{n:5875,m:35118,p:2068896,nn:2104146,c:2127646,si:2151146,sw:2174646,ix:2198146},boy_:{n:1494,m:8856,p:2268382,nn:2277346,c:2283322,si:2289298,sw:2295274,ix:2301250},carter:{n:5953,m:35586,p:2318962,nn:2354680,c:2378492,si:2402304,sw:2426116,ix:2449928},carter_:{n:1565,m:9288,p:2521100,nn:2530490,c:2536750,si:2543010,sw:2549270,ix:2555530},coachman:{n:6161,m:36810,p:2574106,nn:2611072,c:2635716,si:2660360,sw:2685004,ix:2709648},coachman_:{n:1598,m:9504,p:2783268,nn:2792856,c:2799248,si:2805640,sw:2812032,ix:2818424},market:{n:8503,m:50886,p:2837432,nn:2888450,c:2922462,si:2956474,sw:2990486,ix:3024498},market_:{n:2427,m:14484,p:3126270,nn:3140832,c:3150540,si:3160248,sw:3169956,ix:3179664},nurse:{n:7164,m:42870,p:3208632,nn:3251616,c:3280272,si:3308928,sw:3337584,ix:3366240},nurse_:{n:1919,m:11412,p:3451980,nn:3463494,c:3471170,si:3478846,sw:3486522,ix:3494198},usher:{n:6147,m:36726,p:3517022,nn:3553904,c:3578492,si:3603080,sw:3627668,ix:3652256},usher_:{n:1608,m:9552,p:3725708,nn:3735356,c:3741788,si:3748220,sw:3754652,ix:3761084},curate:{n:6214,m:37158,p:3780188,nn:3817472,c:3842328,si:3867184,sw:3892040,ix:3916896},curate_:{n:1652,m:9816,p:3991212,nn:4001124,c:4007732,si:4014340,sw:4020948,ix:4027556},man42:{n:5891,m:35238,p:4047188,nn:4082534,c:4106098,si:4129662,sw:4153226,ix:4176790},man42_:{n:1546,m:9168,p:4247266,nn:4256542,c:4262726,si:4268910,sw:4275094,ix:4281278},woman42:{n:5992,m:35886,p:4299614,nn:4335566,c:4359534,si:4383502,sw:4407470,ix:4431438},woman42_:{n:1579,m:9408,p:4503210,nn:4512684,c:4519e3,si:4525316,sw:4531632,ix:4537948},work42:{n:5650,m:33774,p:4556764,nn:4590664,c:4613264,si:4635864,sw:4658464,ix:4681064},work42_:{n:1428,m:8472,p:4748612,nn:4757180,c:4762892,si:4768604,sw:4774316,ix:4780028},gentv:{n:6057,m:36258,p:4796972,nn:4833314,c:4857542,si:4881770,sw:4905998,ix:4930226},gentv_:{n:1581,m:9408,p:5002742,nn:5012228,c:5018552,si:5024876,sw:5031200,ix:5037524},ladyv:{n:7189,m:43050,p:5056340,nn:5099474,c:5128230,si:5156986,sw:5185742,ix:5214498},ladyv_:{n:1991,m:11880,p:5300598,nn:5312544,c:5320508,si:5328472,sw:5336436,ix:5344400}},{now1:{n:6194,m:37074,p:0,nn:37164,c:61940,si:86716,sw:111492,ix:136268},now1_:{n:1648,m:9816,p:210416,nn:220304,c:226896,si:233488,sw:240080,ix:246672},now2:{n:5952,m:35562,p:266304,nn:302016,c:325824,si:349632,sw:373440,ix:397248},now2_:{n:1530,m:9108,p:468372,nn:477552,c:483672,si:489792,sw:495912,ix:502032},clerk:{n:5624,m:33618,p:520248,nn:553992,c:576488,si:598984,sw:621480,ix:643976},clerk_:{n:1439,m:8544,p:711212,nn:719846,c:725602,si:731358,sw:737114,ix:742870},girl:{n:5437,m:32526,p:759958,nn:792580,c:814328,si:836076,sw:857824,ix:879572},girl_:{n:1388,m:8256,p:944624,nn:952952,c:958504,si:964056,sw:969608,ix:975160},nonno:{n:5839,m:34890,p:991672,nn:1026706,c:1050062,si:1073418,sw:1096774,ix:1120130},nonno_:{n:1509,m:8952,p:1189910,nn:1198964,c:1205e3,si:1211036,sw:1217072,ix:1223108},nonna:{n:5417,m:32442,p:1241012,nn:1273514,c:1295182,si:1316850,sw:1338518,ix:1360186},nonna_:{n:1358,m:8076,p:1425070,nn:1433218,c:1438650,si:1444082,sw:1449514,ix:1454946},kid:{n:5853,m:34998,p:1471098,nn:1506216,c:1529628,si:1553040,sw:1576452,ix:1599864},kid_:{n:1498,m:8892,p:1669860,nn:1678848,c:1684840,si:1690832,sw:1696824,ix:1702816},kid2:{n:5951,m:35622,p:1720600,nn:1756306,c:1780110,si:1803914,sw:1827718,ix:1851522},kid2_:{n:1540,m:9156,p:1922766,nn:1932006,c:1938166,si:1944326,sw:1950486,ix:1956646},crew:{n:5709,m:34146,p:1974958,nn:2009212,c:2032048,si:2054884,sw:2077720,ix:2100556},crew_:{n:1442,m:8556,p:2168848,nn:2177500,c:2183268,si:2189036,sw:2194804,ix:2200572},bride:{n:6441,m:38514,p:2217684,nn:2256330,c:2282094,si:2307858,sw:2333622,ix:2359386},bride_:{n:1696,m:10104,p:2436414,nn:2446590,c:2453374,si:2460158,sw:2466942,ix:2473726}}];var C3=Er.flatMap(s=>Object.keys(s));function Fa(s,e){let t={},n=(i,r,o,f)=>{let m=new i(o),h=f*m.BYTES_PER_ELEMENT,x=new Uint8Array(m.buffer),S=x.length/h;for(let R=0;R<h;R++)for(let I=0,L=r+R*S;I<S;I++)x[I*h+R]=e[L+I];if(m.BYTES_PER_ELEMENT===2)for(let R=0;R<o;R++){let I=m[R]&65535;m[R]=I>>>1^-(I&1)}for(let R=f;R<o;R++)m[R]+=m[R-f];return m};for(let[i,r]of Object.entries(Er[s])){let o=r.n,f=n(Int16Array,r.p,o*3,3),m=new Float32Array(o*3);for(let x=0;x<o*3;x++)m[x]=f[x]/2e3;let h=n(Uint16Array,r.ix,r.m,3);for(let x=0;x<r.m;x+=3)h[x+1]+=h[x],h[x+2]+=h[x+1];t[i]={p:m,N:n(Int8Array,r.nn,o*4,4),C:n(Uint8Array,r.c,o*4,4),si:n(Uint8Array,r.si,o*4,4),sw:n(Uint8Array,r.sw,o*4,4),ix:h}}return t}function us(s){let e=new DataView(s.buffer,s.byteOffset).getUint32(0,!0),t=new Uint8Array(e),n=new Uint16Array(1846+768*8).fill(1024),i=4,r=0,o=4294967295,f=0,m=0,h=0,x=0,S=0,R=0;i++;for(let d=0;d<4;d++)r=(r<<8|s[i++])>>>0;let I=d=>{let b=n[d],A=(o>>>11)*b;return r<A?(o=A,n[d]=b+(2048-b>>>5),o<16777216&&(o=o*256,r=(r<<8|s[i++])>>>0),0):(o-=A,r-=A,n[d]=b-(b>>>5),o<16777216&&(o=o*256,r=(r<<8|s[i++])>>>0),1)},L=(d,b)=>{let A=1;for(let u=0;u<b;u++)A=A<<1|I(d+A);return A-(1<<b)},w=(d,b)=>{let A=1,u=0;for(let a=0;a<b;a++){let l=I(d+A);A=A<<1|l,u|=l<<a}return u},M=d=>I(d)?I(d+1)?16+L(d+258,8):8+L(d+130,3):L(d+2,3);for(;f<e;){if(!I(m*16)){let A=1846+768*(f?t[f-1]>>>5:0),u=1;if(m>=7){let a=t[f-h-1];do{let l=a>>>7&1;a<<=1;let c=I(A+(1+l<<8)+u);if(u=u<<1|c,l!==c)break}while(u<256)}for(;u<256;)u=u<<1|I(A+u);t[f++]=u,m=m<4?0:m<10?m-3:m-6;continue}let d;if(I(192+m)){if(I(204+m)){let A;I(216+m)?(I(228+m)?(A=R,R=S):A=S,S=x):A=x,x=h,h=A}else if(!I(240+m*16)){m=m<7?9:11,t[f]=t[f-h-1],f++;continue}d=M(1332),m=m<7?8:11}else{R=S,S=x,x=h,d=M(818),m=m<7?7:10;let A=L(432+Math.min(d,3)*64,6);if(A<4)h=A;else{let u=(A>>1)-1;if(h=(2|A&1)<<u,A<14)h+=w(688+h-A-1,u);else{let a=0;for(let l=0;l<u-4;l++)o=o>>>1,r>=o?(r-=o,a=a<<1|1):a<<=1,o<16777216&&(o=o*256,r=(r<<8|s[i++])>>>0);if(h=h+a*16+w(802,4)>>>0,h===4294967295)break}}}if(d+=2,h>=f)throw Error("broken data");let b=h+1;for(;d&&f<e;d--)t[f]=t[f-b],f++}if(f!==e)throw Error("broken data");return t}globalThis.document??={createElement:()=>new OffscreenCanvas(1,1)};var fs=new kn,T1=async s=>{for(let e=0;;e++)try{let t=await fetch(s);if(!t.ok)throw Error(s+" "+t.status);return new Uint8Array(await t.arrayBuffer())}catch(t){if(e>2)throw t;await new Promise(n=>setTimeout(n,600*(e+1)))}},A1={street:[302e3,1573200],town:[1074e3,2949e3]},Ua=(s,e,t=null)=>{let n=new ss(A1[s][e]*(t===null?1:.56)|0),i=[],r;s==="street"?(ma(n),ya(n,i),r=n.build(fs,18,fs)):(Ta(n,i,t),t!==0&&(Aa(n,i),Pa(n)),r=n.build(fs,32,fs,null,!0));let o=r.children[0].geometry.attributes,f=Qr(o.aT.array,o.aP.array,o.aK.array),m={p:o.position.array,n:o.normal.data.array,c:o.color.data.array,...f},h=r.children.map(x=>{let S=x.geometry.boundingBox;return{i:x.geometry.index.array,b:[...S.min.toArray(),...S.max.toArray()],u:x.userData}});postMessage({job:s,part:t===1?"0b":e,A:m,M:h,lamps:i},[...Object.values(m).map(x=>x.buffer),...h.map(x=>x.i.buffer)])},ka=Promise.resolve();onmessage=({data:s})=>{let e=s.url?T1(s.url):null;e?.catch(()=>{}),ka=ka.then(()=>E1(s,e))};var E1=async({job:s,small:e,raw:t,part:n,until:i,half:r},o)=>{try{if(s==="street"||s==="town"){let f=us(new Uint8Array(t));na(f),s==="street"&&postMessage({job:"clay",B:f},[f.buffer]),hr(i),Ua(s,0,r),r!==1&&(hr(1/0),Ua(s,1))}else if(s==="land"){let f=La();postMessage({job:"noise",n:f},f.map(h=>h.buffer));let m=Na(e);postMessage({job:s,g:m},m.map(h=>h[0].buffer))}else if(s==="folk"){let f=Fa(n,us(t?new Uint8Array(t):await o));postMessage({job:s,part:n,o:f},Object.values(f).flatMap(m=>Object.values(m).map(h=>h.buffer)))}else if(s==="raw"){let f=us(await o);postMessage({job:s,B:f},[f.buffer])}}catch(f){postMessage({job:s,part:n,bad:String(f?.stack??f)})}};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
