(()=>{var Si=0,Gs=1;var Es=1;var Cs=100;var Rs=204,Ps=205;var Hs=0,Ws=1,Xs=2,Wn=3,qs=4,Ys=5,Ks=6,Zs=7,Fr=0;var Js=300;var Ti=1e3,En=1001,Is=1002,Ai=1003;var qi=1006;var $s=1008;var js=1009;var Ur=1015;var Yi=1023;var Xn=2300,Ei=2301,wi=2302,Ds=2400,Ls=2401,Ns=2402;var Qs="",bt="srgb",Fs="srgb-linear",Us="linear",Mi="srgb";var on=7680;var ks=519;var Ci=35044;var Hn=2e3,Os=2001;var ln=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}},nt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var b1=Math.PI/180,Ca=180/Math.PI;function Kt(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(nt[s&255]+nt[s>>8&255]+nt[s>>16&255]+nt[s>>24&255]+"-"+nt[e&255]+nt[e>>8&255]+"-"+nt[e>>16&15|64]+nt[e>>24&255]+"-"+nt[t&63|128]+nt[t>>8&255]+"-"+nt[t>>16&255]+nt[t>>24&255]+nt[n&255]+nt[n>>8&255]+nt[n>>16&255]+nt[n>>24&255]).toLowerCase()}function Se(s,e,t){return Math.max(e,Math.min(t,s))}function Ra(s,e){return(s%e+e)%e}function as(s,e,t){return(1-t)*s+t*e}function Et(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Ne(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var Ke=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Se(this.x,e.x,t.x),this.y=Se(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Se(this.x,e,t),this.y=Se(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Se(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Se(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},St=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,h){let d=n[i+0],c=n[i+1],m=n[i+2],w=n[i+3],E=r[o+0],I=r[o+1],L=r[o+2],_=r[o+3];if(h===0){e[t+0]=d,e[t+1]=c,e[t+2]=m,e[t+3]=w;return}if(h===1){e[t+0]=E,e[t+1]=I,e[t+2]=L,e[t+3]=_;return}if(w!==_||d!==E||c!==I||m!==L){let R=1-h,x=d*E+c*I+m*L+w*_,y=x>=0?1:-1,P=1-x*x;if(P>Number.EPSILON){let a=Math.sqrt(P),l=Math.atan2(a,x*y);R=Math.sin(R*l)/a,h=Math.sin(h*l)/a}let p=h*y;if(d=d*R+E*p,c=c*R+I*p,m=m*R+L*p,w=w*R+_*p,R===1-h){let a=1/Math.sqrt(d*d+c*c+m*m+w*w);d*=a,c*=a,m*=a,w*=a}}e[t]=d,e[t+1]=c,e[t+2]=m,e[t+3]=w}static multiplyQuaternionsFlat(e,t,n,i,r,o){let h=n[i],d=n[i+1],c=n[i+2],m=n[i+3],w=r[o],E=r[o+1],I=r[o+2],L=r[o+3];return e[t]=h*L+m*w+d*I-c*E,e[t+1]=d*L+m*E+c*w-h*I,e[t+2]=c*L+m*I+h*E-d*w,e[t+3]=m*L-h*w-d*E-c*I,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,o=e._order,h=Math.cos,d=Math.sin,c=h(n/2),m=h(i/2),w=h(r/2),E=d(n/2),I=d(i/2),L=d(r/2);switch(o){case"XYZ":this._x=E*m*w+c*I*L,this._y=c*I*w-E*m*L,this._z=c*m*L+E*I*w,this._w=c*m*w-E*I*L;break;case"YXZ":this._x=E*m*w+c*I*L,this._y=c*I*w-E*m*L,this._z=c*m*L-E*I*w,this._w=c*m*w+E*I*L;break;case"ZXY":this._x=E*m*w-c*I*L,this._y=c*I*w+E*m*L,this._z=c*m*L+E*I*w,this._w=c*m*w-E*I*L;break;case"ZYX":this._x=E*m*w-c*I*L,this._y=c*I*w+E*m*L,this._z=c*m*L-E*I*w,this._w=c*m*w+E*I*L;break;case"YZX":this._x=E*m*w+c*I*L,this._y=c*I*w+E*m*L,this._z=c*m*L-E*I*w,this._w=c*m*w-E*I*L;break;case"XZY":this._x=E*m*w-c*I*L,this._y=c*I*w-E*m*L,this._z=c*m*L+E*I*w,this._w=c*m*w+E*I*L;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],h=t[5],d=t[9],c=t[2],m=t[6],w=t[10],E=n+h+w;if(E>0){let I=.5/Math.sqrt(E+1);this._w=.25/I,this._x=(m-d)*I,this._y=(r-c)*I,this._z=(o-i)*I}else if(n>h&&n>w){let I=2*Math.sqrt(1+n-h-w);this._w=(m-d)/I,this._x=.25*I,this._y=(i+o)/I,this._z=(r+c)/I}else if(h>w){let I=2*Math.sqrt(1+h-n-w);this._w=(r-c)/I,this._x=(i+o)/I,this._y=.25*I,this._z=(d+m)/I}else{let I=2*Math.sqrt(1+w-n-h);this._w=(o-i)/I,this._x=(r+c)/I,this._y=(d+m)/I,this._z=.25*I}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Se(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,h=t._x,d=t._y,c=t._z,m=t._w;return this._x=n*m+o*h+i*c-r*d,this._y=i*m+o*d+r*h-n*c,this._z=r*m+o*c+n*d-i*h,this._w=o*m-n*h-i*d-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,r=this._z,o=this._w,h=o*e._w+n*e._x+i*e._y+r*e._z;if(h<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,h=-h):this.copy(e),h>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let d=1-h*h;if(d<=Number.EPSILON){let I=1-t;return this._w=I*o+t*this._w,this._x=I*n+t*this._x,this._y=I*i+t*this._y,this._z=I*r+t*this._z,this.normalize(),this}let c=Math.sqrt(d),m=Math.atan2(c,h),w=Math.sin((1-t)*m)/c,E=Math.sin(t*m)/c;return this._w=o*w+this._w*E,this._x=n*w+this._x*E,this._y=i*w+this._y*E,this._z=r*w+this._z*E,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Z=class s{constructor(e=0,t=0,n=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(vr.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(vr.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,h=e.z,d=e.w,c=2*(o*i-h*n),m=2*(h*t-r*i),w=2*(r*n-o*t);return this.x=t+d*c+o*w-h*m,this.y=n+d*m+h*c-r*w,this.z=i+d*w+r*m-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Se(this.x,e.x,t.x),this.y=Se(this.y,e.y,t.y),this.z=Se(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Se(this.x,e,t),this.y=Se(this.y,e,t),this.z=Se(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Se(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,o=t.x,h=t.y,d=t.z;return this.x=i*d-r*h,this.y=r*o-n*d,this.z=n*h-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return os.copy(this).projectOnVector(e),this.sub(os)}reflect(e){return this.sub(os.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Se(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},os=new Z,vr=new St,we=class s{constructor(e,t,n,i,r,o,h,d,c){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,h,d,c)}set(e,t,n,i,r,o,h,d,c){let m=this.elements;return m[0]=e,m[1]=i,m[2]=h,m[3]=t,m[4]=r,m[5]=d,m[6]=n,m[7]=o,m[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],h=n[3],d=n[6],c=n[1],m=n[4],w=n[7],E=n[2],I=n[5],L=n[8],_=i[0],R=i[3],x=i[6],y=i[1],P=i[4],p=i[7],a=i[2],l=i[5],u=i[8];return r[0]=o*_+h*y+d*a,r[3]=o*R+h*P+d*l,r[6]=o*x+h*p+d*u,r[1]=c*_+m*y+w*a,r[4]=c*R+m*P+w*l,r[7]=c*x+m*p+w*u,r[2]=E*_+I*y+L*a,r[5]=E*R+I*P+L*l,r[8]=E*x+I*p+L*u,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],h=e[5],d=e[6],c=e[7],m=e[8];return t*o*m-t*h*c-n*r*m+n*h*d+i*r*c-i*o*d}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],h=e[5],d=e[6],c=e[7],m=e[8],w=m*o-h*c,E=h*d-m*r,I=c*r-o*d,L=t*w+n*E+i*I;if(L===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/L;return e[0]=w*_,e[1]=(i*c-m*n)*_,e[2]=(h*n-i*o)*_,e[3]=E*_,e[4]=(m*t-i*d)*_,e[5]=(i*r-h*t)*_,e[6]=I*_,e[7]=(n*d-c*t)*_,e[8]=(o*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,h){let d=Math.cos(r),c=Math.sin(r);return this.set(n*d,n*c,-n*(d*o+c*h)+o+e,-i*c,i*d,-i*(-c*o+d*h)+h+t,0,0,1),this}scale(e,t){return this.premultiply(ls.makeScale(e,t)),this}rotate(e){return this.premultiply(ls.makeRotation(-e)),this}translate(e,t){return this.premultiply(ls.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ls=new we;function kr(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Bs(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}var _r={};function zs(s){s in _r||(_r[s]=!0,console.warn(s))}var wr=new we().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Mr=new we().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Pa(){let s={enabled:!0,workingColorSpace:Fs,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Mi&&(i.r=Bt(i.r),i.g=Bt(i.g),i.b=Bt(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Mi&&(i.r=Cn(i.r),i.g=Cn(i.g),i.b=Cn(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Qs?Us:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return zs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return zs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Fs]:{primaries:e,whitePoint:n,transfer:Us,toXYZ:wr,fromXYZ:Mr,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:bt},outputColorSpaceConfig:{drawingBufferColorSpace:bt}},[bt]:{primaries:e,whitePoint:n,transfer:Mi,toXYZ:wr,fromXYZ:Mr,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:bt}}}),s}var xt=Pa();function Bt(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Cn(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var xn,Ri=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{xn===void 0&&(xn=Bs("canvas")),xn.width=e.width,xn.height=e.height;let i=xn.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=xn}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Bs("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Bt(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Bt(t[n]/255)*255):t[n]=Bt(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Ia=0,Pi=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ia++}),this.uuid=Kt(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,h=i.length;o<h;o++)i[o].isDataTexture?r.push(cs(i[o].image)):r.push(cs(i[o]))}else r=cs(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function cs(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Ri.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Da=0,hs=new Z,cn=class s extends ln{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=En,i=En,r=qi,o=$s,h=Yi,d=js,c=s.DEFAULT_ANISOTROPY,m=Qs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Da++}),this.uuid=Kt(),this.name="",this.source=new Pi(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=h,this.internalFormat=null,this.type=d,this.offset=new Ke(0,0),this.repeat=new Ke(1,1),this.center=new Ke(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new we,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(hs).x}get height(){return this.source.getSize(hs).y}get depth(){return this.source.getSize(hs).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Js)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ti:e.x=e.x-Math.floor(e.x);break;case En:e.x=e.x<0?0:1;break;case Is:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ti:e.y=e.y-Math.floor(e.y);break;case En:e.y=e.y<0?0:1;break;case Is:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};cn.DEFAULT_IMAGE=null;cn.DEFAULT_MAPPING=Js;cn.DEFAULT_ANISOTROPY=1;var Ct=class s{constructor(e=0,t=0,n=0,i=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,d=e.elements,c=d[0],m=d[4],w=d[8],E=d[1],I=d[5],L=d[9],_=d[2],R=d[6],x=d[10];if(Math.abs(m-E)<.01&&Math.abs(w-_)<.01&&Math.abs(L-R)<.01){if(Math.abs(m+E)<.1&&Math.abs(w+_)<.1&&Math.abs(L+R)<.1&&Math.abs(c+I+x-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let P=(c+1)/2,p=(I+1)/2,a=(x+1)/2,l=(m+E)/4,u=(w+_)/4,g=(L+R)/4;return P>p&&P>a?P<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(P),i=l/n,r=u/n):p>a?p<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(p),n=l/i,r=g/i):a<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(a),n=u/r,i=g/r),this.set(n,i,r,t),this}let y=Math.sqrt((R-L)*(R-L)+(w-_)*(w-_)+(E-m)*(E-m));return Math.abs(y)<.001&&(y=1),this.x=(R-L)/y,this.y=(w-_)/y,this.z=(E-m)/y,this.w=Math.acos((c+I+x-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Se(this.x,e.x,t.x),this.y=Se(this.y,e.y,t.y),this.z=Se(this.z,e.z,t.z),this.w=Se(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Se(this.x,e,t),this.y=Se(this.y,e,t),this.z=Se(this.z,e,t),this.w=Se(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Se(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};var qn=class extends cn{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Ai,this.minFilter=Ai,this.wrapR=En,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Rt=class{constructor(e=new Z(1/0,1/0,1/0),t=new Z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(vt.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(vt.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=vt.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,h=r.count;o<h;o++)e.isMesh===!0?e.getVertexPosition(o,vt):vt.fromBufferAttribute(r,o),vt.applyMatrix4(e.matrixWorld),this.expandByPoint(vt);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ri.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ri.copy(n.boundingBox)),ri.applyMatrix4(e.matrixWorld),this.union(ri)}let i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,vt),vt.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Bn),ai.subVectors(this.max,Bn),bn.subVectors(e.a,Bn),yn.subVectors(e.b,Bn),vn.subVectors(e.c,Bn),Gt.subVectors(yn,bn),Ht.subVectors(vn,yn),sn.subVectors(bn,vn);let t=[0,-Gt.z,Gt.y,0,-Ht.z,Ht.y,0,-sn.z,sn.y,Gt.z,0,-Gt.x,Ht.z,0,-Ht.x,sn.z,0,-sn.x,-Gt.y,Gt.x,0,-Ht.y,Ht.x,0,-sn.y,sn.x,0];return!us(t,bn,yn,vn,ai)||(t=[1,0,0,0,1,0,0,0,1],!us(t,bn,yn,vn,ai))?!1:(oi.crossVectors(Gt,Ht),t=[oi.x,oi.y,oi.z],us(t,bn,yn,vn,ai))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,vt).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(vt).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Nt[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Nt[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Nt[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Nt[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Nt[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Nt[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Nt[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Nt[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Nt),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Nt=[new Z,new Z,new Z,new Z,new Z,new Z,new Z,new Z],vt=new Z,ri=new Rt,bn=new Z,yn=new Z,vn=new Z,Gt=new Z,Ht=new Z,sn=new Z,Bn=new Z,ai=new Z,oi=new Z,rn=new Z;function us(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){rn.fromArray(s,r);let h=i.x*Math.abs(rn.x)+i.y*Math.abs(rn.y)+i.z*Math.abs(rn.z),d=e.dot(rn),c=t.dot(rn),m=n.dot(rn);if(Math.max(-Math.max(d,c,m),Math.min(d,c,m))>h)return!1}return!0}var La=new Rt,zn=new Z,fs=new Z,hn=class{constructor(e=new Z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):La.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;zn.subVectors(e,this.center);let t=zn.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(zn,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(fs.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(zn.copy(e.center).add(fs)),this.expandByPoint(zn.copy(e.center).sub(fs))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ft=new Z,ds=new Z,li=new Z,Wt=new Z,ps=new Z,ci=new Z,ms=new Z,Ii=class{constructor(e=new Z,t=new Z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ft)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ft.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ft.copy(this.origin).addScaledVector(this.direction,t),Ft.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){ds.copy(e).add(t).multiplyScalar(.5),li.copy(t).sub(e).normalize(),Wt.copy(this.origin).sub(ds);let r=e.distanceTo(t)*.5,o=-this.direction.dot(li),h=Wt.dot(this.direction),d=-Wt.dot(li),c=Wt.lengthSq(),m=Math.abs(1-o*o),w,E,I,L;if(m>0)if(w=o*d-h,E=o*h-d,L=r*m,w>=0)if(E>=-L)if(E<=L){let _=1/m;w*=_,E*=_,I=w*(w+o*E+2*h)+E*(o*w+E+2*d)+c}else E=r,w=Math.max(0,-(o*E+h)),I=-w*w+E*(E+2*d)+c;else E=-r,w=Math.max(0,-(o*E+h)),I=-w*w+E*(E+2*d)+c;else E<=-L?(w=Math.max(0,-(-o*r+h)),E=w>0?-r:Math.min(Math.max(-r,-d),r),I=-w*w+E*(E+2*d)+c):E<=L?(w=0,E=Math.min(Math.max(-r,-d),r),I=E*(E+2*d)+c):(w=Math.max(0,-(o*r+h)),E=w>0?r:Math.min(Math.max(-r,-d),r),I=-w*w+E*(E+2*d)+c);else E=o>0?-r:r,w=Math.max(0,-(o*E+h)),I=-w*w+E*(E+2*d)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,w),i&&i.copy(ds).addScaledVector(li,E),I}intersectSphere(e,t){Ft.subVectors(e.center,this.origin);let n=Ft.dot(this.direction),i=Ft.dot(Ft)-n*n,r=e.radius*e.radius;if(i>r)return null;let o=Math.sqrt(r-i),h=n-o,d=n+o;return d<0?null:h<0?this.at(d,t):this.at(h,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,h,d,c=1/this.direction.x,m=1/this.direction.y,w=1/this.direction.z,E=this.origin;return c>=0?(n=(e.min.x-E.x)*c,i=(e.max.x-E.x)*c):(n=(e.max.x-E.x)*c,i=(e.min.x-E.x)*c),m>=0?(r=(e.min.y-E.y)*m,o=(e.max.y-E.y)*m):(r=(e.max.y-E.y)*m,o=(e.min.y-E.y)*m),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),w>=0?(h=(e.min.z-E.z)*w,d=(e.max.z-E.z)*w):(h=(e.max.z-E.z)*w,d=(e.min.z-E.z)*w),n>d||h>i)||((h>n||n!==n)&&(n=h),(d<i||i!==i)&&(i=d),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Ft)!==null}intersectTriangle(e,t,n,i,r){ps.subVectors(t,e),ci.subVectors(n,e),ms.crossVectors(ps,ci);let o=this.direction.dot(ms),h;if(o>0){if(i)return null;h=1}else if(o<0)h=-1,o=-o;else return null;Wt.subVectors(this.origin,e);let d=h*this.direction.dot(ci.crossVectors(Wt,ci));if(d<0)return null;let c=h*this.direction.dot(ps.cross(Wt));if(c<0||d+c>o)return null;let m=-h*Wt.dot(ms);return m<0?null:this.at(m/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Mt=class s{constructor(e,t,n,i,r,o,h,d,c,m,w,E,I,L,_,R){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,h,d,c,m,w,E,I,L,_,R)}set(e,t,n,i,r,o,h,d,c,m,w,E,I,L,_,R){let x=this.elements;return x[0]=e,x[4]=t,x[8]=n,x[12]=i,x[1]=r,x[5]=o,x[9]=h,x[13]=d,x[2]=c,x[6]=m,x[10]=w,x[14]=E,x[3]=I,x[7]=L,x[11]=_,x[15]=R,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/_n.setFromMatrixColumn(e,0).length(),r=1/_n.setFromMatrixColumn(e,1).length(),o=1/_n.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),h=Math.sin(n),d=Math.cos(i),c=Math.sin(i),m=Math.cos(r),w=Math.sin(r);if(e.order==="XYZ"){let E=o*m,I=o*w,L=h*m,_=h*w;t[0]=d*m,t[4]=-d*w,t[8]=c,t[1]=I+L*c,t[5]=E-_*c,t[9]=-h*d,t[2]=_-E*c,t[6]=L+I*c,t[10]=o*d}else if(e.order==="YXZ"){let E=d*m,I=d*w,L=c*m,_=c*w;t[0]=E+_*h,t[4]=L*h-I,t[8]=o*c,t[1]=o*w,t[5]=o*m,t[9]=-h,t[2]=I*h-L,t[6]=_+E*h,t[10]=o*d}else if(e.order==="ZXY"){let E=d*m,I=d*w,L=c*m,_=c*w;t[0]=E-_*h,t[4]=-o*w,t[8]=L+I*h,t[1]=I+L*h,t[5]=o*m,t[9]=_-E*h,t[2]=-o*c,t[6]=h,t[10]=o*d}else if(e.order==="ZYX"){let E=o*m,I=o*w,L=h*m,_=h*w;t[0]=d*m,t[4]=L*c-I,t[8]=E*c+_,t[1]=d*w,t[5]=_*c+E,t[9]=I*c-L,t[2]=-c,t[6]=h*d,t[10]=o*d}else if(e.order==="YZX"){let E=o*d,I=o*c,L=h*d,_=h*c;t[0]=d*m,t[4]=_-E*w,t[8]=L*w+I,t[1]=w,t[5]=o*m,t[9]=-h*m,t[2]=-c*m,t[6]=I*w+L,t[10]=E-_*w}else if(e.order==="XZY"){let E=o*d,I=o*c,L=h*d,_=h*c;t[0]=d*m,t[4]=-w,t[8]=c*m,t[1]=E*w+_,t[5]=o*m,t[9]=I*w-L,t[2]=L*w-I,t[6]=h*m,t[10]=_*w+E}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Na,e,Fa)}lookAt(e,t,n){let i=this.elements;return ft.subVectors(e,t),ft.lengthSq()===0&&(ft.z=1),ft.normalize(),Xt.crossVectors(n,ft),Xt.lengthSq()===0&&(Math.abs(n.z)===1?ft.x+=1e-4:ft.z+=1e-4,ft.normalize(),Xt.crossVectors(n,ft)),Xt.normalize(),hi.crossVectors(ft,Xt),i[0]=Xt.x,i[4]=hi.x,i[8]=ft.x,i[1]=Xt.y,i[5]=hi.y,i[9]=ft.y,i[2]=Xt.z,i[6]=hi.z,i[10]=ft.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],h=n[4],d=n[8],c=n[12],m=n[1],w=n[5],E=n[9],I=n[13],L=n[2],_=n[6],R=n[10],x=n[14],y=n[3],P=n[7],p=n[11],a=n[15],l=i[0],u=i[4],g=i[8],M=i[12],v=i[1],T=i[5],f=i[9],S=i[13],A=i[2],C=i[6],b=i[10],D=i[14],U=i[3],O=i[7],N=i[11],k=i[15];return r[0]=o*l+h*v+d*A+c*U,r[4]=o*u+h*T+d*C+c*O,r[8]=o*g+h*f+d*b+c*N,r[12]=o*M+h*S+d*D+c*k,r[1]=m*l+w*v+E*A+I*U,r[5]=m*u+w*T+E*C+I*O,r[9]=m*g+w*f+E*b+I*N,r[13]=m*M+w*S+E*D+I*k,r[2]=L*l+_*v+R*A+x*U,r[6]=L*u+_*T+R*C+x*O,r[10]=L*g+_*f+R*b+x*N,r[14]=L*M+_*S+R*D+x*k,r[3]=y*l+P*v+p*A+a*U,r[7]=y*u+P*T+p*C+a*O,r[11]=y*g+P*f+p*b+a*N,r[15]=y*M+P*S+p*D+a*k,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],h=e[5],d=e[9],c=e[13],m=e[2],w=e[6],E=e[10],I=e[14],L=e[3],_=e[7],R=e[11],x=e[15];return L*(+r*d*w-i*c*w-r*h*E+n*c*E+i*h*I-n*d*I)+_*(+t*d*I-t*c*E+r*o*E-i*o*I+i*c*m-r*d*m)+R*(+t*c*w-t*h*I-r*o*w+n*o*I+r*h*m-n*c*m)+x*(-i*h*m-t*d*w+t*h*E+i*o*w-n*o*E+n*d*m)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],h=e[5],d=e[6],c=e[7],m=e[8],w=e[9],E=e[10],I=e[11],L=e[12],_=e[13],R=e[14],x=e[15],y=w*R*c-_*E*c+_*d*I-h*R*I-w*d*x+h*E*x,P=L*E*c-m*R*c-L*d*I+o*R*I+m*d*x-o*E*x,p=m*_*c-L*w*c+L*h*I-o*_*I-m*h*x+o*w*x,a=L*w*d-m*_*d-L*h*E+o*_*E+m*h*R-o*w*R,l=t*y+n*P+i*p+r*a;if(l===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let u=1/l;return e[0]=y*u,e[1]=(_*E*r-w*R*r-_*i*I+n*R*I+w*i*x-n*E*x)*u,e[2]=(h*R*r-_*d*r+_*i*c-n*R*c-h*i*x+n*d*x)*u,e[3]=(w*d*r-h*E*r-w*i*c+n*E*c+h*i*I-n*d*I)*u,e[4]=P*u,e[5]=(m*R*r-L*E*r+L*i*I-t*R*I-m*i*x+t*E*x)*u,e[6]=(L*d*r-o*R*r-L*i*c+t*R*c+o*i*x-t*d*x)*u,e[7]=(o*E*r-m*d*r+m*i*c-t*E*c-o*i*I+t*d*I)*u,e[8]=p*u,e[9]=(L*w*r-m*_*r-L*n*I+t*_*I+m*n*x-t*w*x)*u,e[10]=(o*_*r-L*h*r+L*n*c-t*_*c-o*n*x+t*h*x)*u,e[11]=(m*h*r-o*w*r-m*n*c+t*w*c+o*n*I-t*h*I)*u,e[12]=a*u,e[13]=(m*_*i-L*w*i+L*n*E-t*_*E-m*n*R+t*w*R)*u,e[14]=(L*h*i-o*_*i-L*n*d+t*_*d+o*n*R-t*h*R)*u,e[15]=(o*w*i-m*h*i+m*n*d-t*w*d-o*n*E+t*h*E)*u,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,h=e.y,d=e.z,c=r*o,m=r*h;return this.set(c*o+n,c*h-i*d,c*d+i*h,0,c*h+i*d,m*h+n,m*d-i*o,0,c*d-i*h,m*d+i*o,r*d*d+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,o=t._y,h=t._z,d=t._w,c=r+r,m=o+o,w=h+h,E=r*c,I=r*m,L=r*w,_=o*m,R=o*w,x=h*w,y=d*c,P=d*m,p=d*w,a=n.x,l=n.y,u=n.z;return i[0]=(1-(_+x))*a,i[1]=(I+p)*a,i[2]=(L-P)*a,i[3]=0,i[4]=(I-p)*l,i[5]=(1-(E+x))*l,i[6]=(R+y)*l,i[7]=0,i[8]=(L+P)*u,i[9]=(R-y)*u,i[10]=(1-(E+_))*u,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,r=_n.set(i[0],i[1],i[2]).length(),o=_n.set(i[4],i[5],i[6]).length(),h=_n.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],_t.copy(this);let c=1/r,m=1/o,w=1/h;return _t.elements[0]*=c,_t.elements[1]*=c,_t.elements[2]*=c,_t.elements[4]*=m,_t.elements[5]*=m,_t.elements[6]*=m,_t.elements[8]*=w,_t.elements[9]*=w,_t.elements[10]*=w,t.setFromRotationMatrix(_t),n.x=r,n.y=o,n.z=h,this}makePerspective(e,t,n,i,r,o,h=Hn,d=!1){let c=this.elements,m=2*r/(t-e),w=2*r/(n-i),E=(t+e)/(t-e),I=(n+i)/(n-i),L,_;if(d)L=r/(o-r),_=o*r/(o-r);else if(h===Hn)L=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(h===Os)L=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+h);return c[0]=m,c[4]=0,c[8]=E,c[12]=0,c[1]=0,c[5]=w,c[9]=I,c[13]=0,c[2]=0,c[6]=0,c[10]=L,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,o,h=Hn,d=!1){let c=this.elements,m=2/(t-e),w=2/(n-i),E=-(t+e)/(t-e),I=-(n+i)/(n-i),L,_;if(d)L=1/(o-r),_=o/(o-r);else if(h===Hn)L=-2/(o-r),_=-(o+r)/(o-r);else if(h===Os)L=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+h);return c[0]=m,c[4]=0,c[8]=0,c[12]=E,c[1]=0,c[5]=w,c[9]=0,c[13]=I,c[2]=0,c[6]=0,c[10]=L,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},_n=new Z,_t=new Mt,Na=new Z(0,0,0),Fa=new Z(1,1,1),Xt=new Z,hi=new Z,ft=new Z,Sr=new Mt,Tr=new St,Zt=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],o=i[4],h=i[8],d=i[1],c=i[5],m=i[9],w=i[2],E=i[6],I=i[10];switch(t){case"XYZ":this._y=Math.asin(Se(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-m,I),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(E,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Se(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(h,I),this._z=Math.atan2(d,c)):(this._y=Math.atan2(-w,r),this._z=0);break;case"ZXY":this._x=Math.asin(Se(E,-1,1)),Math.abs(E)<.9999999?(this._y=Math.atan2(-w,I),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(d,r));break;case"ZYX":this._y=Math.asin(-Se(w,-1,1)),Math.abs(w)<.9999999?(this._x=Math.atan2(E,I),this._z=Math.atan2(d,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Se(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-m,c),this._y=Math.atan2(-w,r)):(this._x=0,this._y=Math.atan2(h,I));break;case"XZY":this._z=Math.asin(-Se(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(E,c),this._y=Math.atan2(h,r)):(this._x=Math.atan2(-m,I),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Sr.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Sr,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Tr.setFromEuler(this),this.setFromQuaternion(Tr,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Zt.DEFAULT_ORDER="XYZ";var Di=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Ua=0,Ar=new Z,wn=new St,Ut=new Mt,ui=new Z,Vn=new Z,ka=new Z,Oa=new St,Er=new Z(1,0,0),Cr=new Z(0,1,0),Rr=new Z(0,0,1),Pr={type:"added"},Ba={type:"removed"},Mn={type:"childadded",child:null},gs={type:"childremoved",child:null},zt=class s extends ln{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ua++}),this.uuid=Kt(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new Z,t=new Zt,n=new St,i=new Z(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Mt},normalMatrix:{value:new we}}),this.matrix=new Mt,this.matrixWorld=new Mt,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Di,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return wn.setFromAxisAngle(e,t),this.quaternion.multiply(wn),this}rotateOnWorldAxis(e,t){return wn.setFromAxisAngle(e,t),this.quaternion.premultiply(wn),this}rotateX(e){return this.rotateOnAxis(Er,e)}rotateY(e){return this.rotateOnAxis(Cr,e)}rotateZ(e){return this.rotateOnAxis(Rr,e)}translateOnAxis(e,t){return Ar.copy(e).applyQuaternion(this.quaternion),this.position.add(Ar.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Er,e)}translateY(e){return this.translateOnAxis(Cr,e)}translateZ(e){return this.translateOnAxis(Rr,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ut.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ui.copy(e):ui.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Vn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ut.lookAt(Vn,ui,this.up):Ut.lookAt(ui,Vn,this.up),this.quaternion.setFromRotationMatrix(Ut),i&&(Ut.extractRotation(i.matrixWorld),wn.setFromRotationMatrix(Ut),this.quaternion.premultiply(wn.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Pr),Mn.child=e,this.dispatchEvent(Mn),Mn.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ba),gs.child=e,this.dispatchEvent(gs),gs.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ut.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ut.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ut),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Pr),Mn.child=e,this.dispatchEvent(Mn),Mn.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vn,e,ka),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vn,Oa,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(h=>({...h,boundingBox:h.boundingBox?h.boundingBox.toJSON():void 0,boundingSphere:h.boundingSphere?h.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(h=>({...h})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(h,d){return h[d.uuid]===void 0&&(h[d.uuid]=d.toJSON(e)),d.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let h=this.geometry.parameters;if(h!==void 0&&h.shapes!==void 0){let d=h.shapes;if(Array.isArray(d))for(let c=0,m=d.length;c<m;c++){let w=d[c];r(e.shapes,w)}else r(e.shapes,d)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let h=[];for(let d=0,c=this.material.length;d<c;d++)h.push(r(e.materials,this.material[d]));i.material=h}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let h=0;h<this.children.length;h++)i.children.push(this.children[h].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let h=0;h<this.animations.length;h++){let d=this.animations[h];i.animations.push(r(e.animations,d))}}if(t){let h=o(e.geometries),d=o(e.materials),c=o(e.textures),m=o(e.images),w=o(e.shapes),E=o(e.skeletons),I=o(e.animations),L=o(e.nodes);h.length>0&&(n.geometries=h),d.length>0&&(n.materials=d),c.length>0&&(n.textures=c),m.length>0&&(n.images=m),w.length>0&&(n.shapes=w),E.length>0&&(n.skeletons=E),I.length>0&&(n.animations=I),L.length>0&&(n.nodes=L)}return n.object=i,n;function o(h){let d=[];for(let c in h){let m=h[c];delete m.metadata,d.push(m)}return d}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};zt.DEFAULT_UP=new Z(0,1,0);zt.DEFAULT_MATRIX_AUTO_UPDATE=!0;zt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var wt=new Z,kt=new Z,xs=new Z,Ot=new Z,Sn=new Z,Tn=new Z,Ir=new Z,bs=new Z,ys=new Z,vs=new Z,_s=new Ct,ws=new Ct,Ms=new Ct,Yt=class s{constructor(e=new Z,t=new Z,n=new Z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),wt.subVectors(e,t),i.cross(wt);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){wt.subVectors(i,t),kt.subVectors(n,t),xs.subVectors(e,t);let o=wt.dot(wt),h=wt.dot(kt),d=wt.dot(xs),c=kt.dot(kt),m=kt.dot(xs),w=o*c-h*h;if(w===0)return r.set(0,0,0),null;let E=1/w,I=(c*d-h*m)*E,L=(o*m-h*d)*E;return r.set(1-I-L,L,I)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Ot)===null?!1:Ot.x>=0&&Ot.y>=0&&Ot.x+Ot.y<=1}static getInterpolation(e,t,n,i,r,o,h,d){return this.getBarycoord(e,t,n,i,Ot)===null?(d.x=0,d.y=0,"z"in d&&(d.z=0),"w"in d&&(d.w=0),null):(d.setScalar(0),d.addScaledVector(r,Ot.x),d.addScaledVector(o,Ot.y),d.addScaledVector(h,Ot.z),d)}static getInterpolatedAttribute(e,t,n,i,r,o){return _s.setScalar(0),ws.setScalar(0),Ms.setScalar(0),_s.fromBufferAttribute(e,t),ws.fromBufferAttribute(e,n),Ms.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(_s,r.x),o.addScaledVector(ws,r.y),o.addScaledVector(Ms,r.z),o}static isFrontFacing(e,t,n,i){return wt.subVectors(n,t),kt.subVectors(e,t),wt.cross(kt).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return wt.subVectors(this.c,this.b),kt.subVectors(this.a,this.b),wt.cross(kt).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,o,h;Sn.subVectors(i,n),Tn.subVectors(r,n),bs.subVectors(e,n);let d=Sn.dot(bs),c=Tn.dot(bs);if(d<=0&&c<=0)return t.copy(n);ys.subVectors(e,i);let m=Sn.dot(ys),w=Tn.dot(ys);if(m>=0&&w<=m)return t.copy(i);let E=d*w-m*c;if(E<=0&&d>=0&&m<=0)return o=d/(d-m),t.copy(n).addScaledVector(Sn,o);vs.subVectors(e,r);let I=Sn.dot(vs),L=Tn.dot(vs);if(L>=0&&I<=L)return t.copy(r);let _=I*c-d*L;if(_<=0&&c>=0&&L<=0)return h=c/(c-L),t.copy(n).addScaledVector(Tn,h);let R=m*L-I*w;if(R<=0&&w-m>=0&&I-L>=0)return Ir.subVectors(r,i),h=(w-m)/(w-m+(I-L)),t.copy(i).addScaledVector(Ir,h);let x=1/(R+_+E);return o=_*x,h=E*x,t.copy(n).addScaledVector(Sn,o).addScaledVector(Tn,h)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Or={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},qt={h:0,s:0,l:0},fi={h:0,s:0,l:0};function Ss(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var Fe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=bt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,xt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=xt.workingColorSpace){return this.r=e,this.g=t,this.b=n,xt.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=xt.workingColorSpace){if(e=Ra(e,1),t=Se(t,0,1),n=Se(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Ss(o,r,e+1/3),this.g=Ss(o,r,e),this.b=Ss(o,r,e-1/3)}return xt.colorSpaceToWorking(this,i),this}setStyle(e,t=bt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=i[1],h=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=bt){let n=Or[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Bt(e.r),this.g=Bt(e.g),this.b=Bt(e.b),this}copyLinearToSRGB(e){return this.r=Cn(e.r),this.g=Cn(e.g),this.b=Cn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=bt){return xt.workingToColorSpace(it.copy(this),e),Math.round(Se(it.r*255,0,255))*65536+Math.round(Se(it.g*255,0,255))*256+Math.round(Se(it.b*255,0,255))}getHexString(e=bt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=xt.workingColorSpace){xt.workingToColorSpace(it.copy(this),t);let n=it.r,i=it.g,r=it.b,o=Math.max(n,i,r),h=Math.min(n,i,r),d,c,m=(h+o)/2;if(h===o)d=0,c=0;else{let w=o-h;switch(c=m<=.5?w/(o+h):w/(2-o-h),o){case n:d=(i-r)/w+(i<r?6:0);break;case i:d=(r-n)/w+2;break;case r:d=(n-i)/w+4;break}d/=6}return e.h=d,e.s=c,e.l=m,e}getRGB(e,t=xt.workingColorSpace){return xt.workingToColorSpace(it.copy(this),t),e.r=it.r,e.g=it.g,e.b=it.b,e}getStyle(e=bt){xt.workingToColorSpace(it.copy(this),e);let t=it.r,n=it.g,i=it.b;return e!==bt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(qt),this.setHSL(qt.h+e,qt.s+t,qt.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(qt),e.getHSL(fi);let n=as(qt.h,fi.h,t),i=as(qt.s,fi.s,t),r=as(qt.l,fi.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},it=new Fe;Fe.NAMES=Or;var za=0,Li=class extends ln{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:za++}),this.uuid=Kt(),this.name="",this.type="Material",this.blending=Es,this.side=Si,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Rs,this.blendDst=Ps,this.blendEquation=Cs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Fe(0,0,0),this.blendAlpha=0,this.depthFunc=Wn,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ks,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=on,this.stencilZFail=on,this.stencilZPass=on,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Es&&(n.blending=this.blending),this.side!==Si&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Rs&&(n.blendSrc=this.blendSrc),this.blendDst!==Ps&&(n.blendDst=this.blendDst),this.blendEquation!==Cs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Wn&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ks&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==on&&(n.stencilFail=this.stencilFail),this.stencilZFail!==on&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==on&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let h in r){let d=r[h];delete d.metadata,o.push(d)}return o}if(t){let r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Rn=class extends Li{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zt,this.combine=Fr,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Xe=new Z,di=new Ke,Va=0,st=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Va++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ci,this.updateRanges=[],this.gpuType=Ur,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)di.fromBufferAttribute(this,t),di.applyMatrix3(e),this.setXY(t,di.x,di.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Xe.fromBufferAttribute(this,t),Xe.applyMatrix3(e),this.setXYZ(t,Xe.x,Xe.y,Xe.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Xe.fromBufferAttribute(this,t),Xe.applyMatrix4(e),this.setXYZ(t,Xe.x,Xe.y,Xe.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Xe.fromBufferAttribute(this,t),Xe.applyNormalMatrix(e),this.setXYZ(t,Xe.x,Xe.y,Xe.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Xe.fromBufferAttribute(this,t),Xe.transformDirection(e),this.setXYZ(t,Xe.x,Xe.y,Xe.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Et(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ne(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Et(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ne(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Et(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ne(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Et(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ne(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Et(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ne(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Ne(t,this.array),n=Ne(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=Ne(t,this.array),n=Ne(n,this.array),i=Ne(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=Ne(t,this.array),n=Ne(n,this.array),i=Ne(i,this.array),r=Ne(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ci&&(e.usage=this.usage),e}};var Ni=class extends st{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Fi=class extends st{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ui=class extends st{constructor(e,t,n){super(new Float32Array(e),t,n)}},Ga=0,gt=new Mt,Ts=new zt,An=new Z,dt=new Rt,Gn=new Rt,Je=new Z,un=class s extends ln{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ga++}),this.uuid=Kt(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(kr(e)?Fi:Ni)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new we().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return gt.makeRotationFromQuaternion(e),this.applyMatrix4(gt),this}rotateX(e){return gt.makeRotationX(e),this.applyMatrix4(gt),this}rotateY(e){return gt.makeRotationY(e),this.applyMatrix4(gt),this}rotateZ(e){return gt.makeRotationZ(e),this.applyMatrix4(gt),this}translate(e,t,n){return gt.makeTranslation(e,t,n),this.applyMatrix4(gt),this}scale(e,t,n){return gt.makeScale(e,t,n),this.applyMatrix4(gt),this}lookAt(e){return Ts.lookAt(e),Ts.updateMatrix(),this.applyMatrix4(Ts.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(An).negate(),this.translate(An.x,An.y,An.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ui(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Rt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Z(-1/0,-1/0,-1/0),new Z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];dt.setFromBufferAttribute(r),this.morphTargetsRelative?(Je.addVectors(this.boundingBox.min,dt.min),this.boundingBox.expandByPoint(Je),Je.addVectors(this.boundingBox.max,dt.max),this.boundingBox.expandByPoint(Je)):(this.boundingBox.expandByPoint(dt.min),this.boundingBox.expandByPoint(dt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new hn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Z,1/0);return}if(e){let n=this.boundingSphere.center;if(dt.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let h=t[r];Gn.setFromBufferAttribute(h),this.morphTargetsRelative?(Je.addVectors(dt.min,Gn.min),dt.expandByPoint(Je),Je.addVectors(dt.max,Gn.max),dt.expandByPoint(Je)):(dt.expandByPoint(Gn.min),dt.expandByPoint(Gn.max))}dt.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)Je.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Je));if(t)for(let r=0,o=t.length;r<o;r++){let h=t[r],d=this.morphTargetsRelative;for(let c=0,m=h.count;c<m;c++)Je.fromBufferAttribute(h,c),d&&(An.fromBufferAttribute(e,c),Je.add(An)),i=Math.max(i,n.distanceToSquared(Je))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new st(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),h=[],d=[];for(let g=0;g<n.count;g++)h[g]=new Z,d[g]=new Z;let c=new Z,m=new Z,w=new Z,E=new Ke,I=new Ke,L=new Ke,_=new Z,R=new Z;function x(g,M,v){c.fromBufferAttribute(n,g),m.fromBufferAttribute(n,M),w.fromBufferAttribute(n,v),E.fromBufferAttribute(r,g),I.fromBufferAttribute(r,M),L.fromBufferAttribute(r,v),m.sub(c),w.sub(c),I.sub(E),L.sub(E);let T=1/(I.x*L.y-L.x*I.y);isFinite(T)&&(_.copy(m).multiplyScalar(L.y).addScaledVector(w,-I.y).multiplyScalar(T),R.copy(w).multiplyScalar(I.x).addScaledVector(m,-L.x).multiplyScalar(T),h[g].add(_),h[M].add(_),h[v].add(_),d[g].add(R),d[M].add(R),d[v].add(R))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let g=0,M=y.length;g<M;++g){let v=y[g],T=v.start,f=v.count;for(let S=T,A=T+f;S<A;S+=3)x(e.getX(S+0),e.getX(S+1),e.getX(S+2))}let P=new Z,p=new Z,a=new Z,l=new Z;function u(g){a.fromBufferAttribute(i,g),l.copy(a);let M=h[g];P.copy(M),P.sub(a.multiplyScalar(a.dot(M))).normalize(),p.crossVectors(l,M);let T=p.dot(d[g])<0?-1:1;o.setXYZW(g,P.x,P.y,P.z,T)}for(let g=0,M=y.length;g<M;++g){let v=y[g],T=v.start,f=v.count;for(let S=T,A=T+f;S<A;S+=3)u(e.getX(S+0)),u(e.getX(S+1)),u(e.getX(S+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new st(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let E=0,I=n.count;E<I;E++)n.setXYZ(E,0,0,0);let i=new Z,r=new Z,o=new Z,h=new Z,d=new Z,c=new Z,m=new Z,w=new Z;if(e)for(let E=0,I=e.count;E<I;E+=3){let L=e.getX(E+0),_=e.getX(E+1),R=e.getX(E+2);i.fromBufferAttribute(t,L),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,R),m.subVectors(o,r),w.subVectors(i,r),m.cross(w),h.fromBufferAttribute(n,L),d.fromBufferAttribute(n,_),c.fromBufferAttribute(n,R),h.add(m),d.add(m),c.add(m),n.setXYZ(L,h.x,h.y,h.z),n.setXYZ(_,d.x,d.y,d.z),n.setXYZ(R,c.x,c.y,c.z)}else for(let E=0,I=t.count;E<I;E+=3)i.fromBufferAttribute(t,E+0),r.fromBufferAttribute(t,E+1),o.fromBufferAttribute(t,E+2),m.subVectors(o,r),w.subVectors(i,r),m.cross(w),n.setXYZ(E+0,m.x,m.y,m.z),n.setXYZ(E+1,m.x,m.y,m.z),n.setXYZ(E+2,m.x,m.y,m.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Je.fromBufferAttribute(e,t),Je.normalize(),e.setXYZ(t,Je.x,Je.y,Je.z)}toNonIndexed(){function e(h,d){let c=h.array,m=h.itemSize,w=h.normalized,E=new c.constructor(d.length*m),I=0,L=0;for(let _=0,R=d.length;_<R;_++){h.isInterleavedBufferAttribute?I=d[_]*h.data.stride+h.offset:I=d[_]*m;for(let x=0;x<m;x++)E[L++]=c[I++]}return new st(E,m,w)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let h in i){let d=i[h],c=e(d,n);t.setAttribute(h,c)}let r=this.morphAttributes;for(let h in r){let d=[],c=r[h];for(let m=0,w=c.length;m<w;m++){let E=c[m],I=e(E,n);d.push(I)}t.morphAttributes[h]=d}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let h=0,d=o.length;h<d;h++){let c=o[h];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let d=this.parameters;for(let c in d)d[c]!==void 0&&(e[c]=d[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let d in n){let c=n[d];e.data.attributes[d]=c.toJSON(e.data)}let i={},r=!1;for(let d in this.morphAttributes){let c=this.morphAttributes[d],m=[];for(let w=0,E=c.length;w<E;w++){let I=c[w];m.push(I.toJSON(e.data))}m.length>0&&(i[d]=m,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let h=this.boundingSphere;return h!==null&&(e.data.boundingSphere=h.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let c in i){let m=i[c];this.setAttribute(c,m.clone(t))}let r=e.morphAttributes;for(let c in r){let m=[],w=r[c];for(let E=0,I=w.length;E<I;E++)m.push(w[E].clone(t));this.morphAttributes[c]=m}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,m=o.length;c<m;c++){let w=o[c];this.addGroup(w.start,w.count,w.materialIndex)}let h=e.boundingBox;h!==null&&(this.boundingBox=h.clone());let d=e.boundingSphere;return d!==null&&(this.boundingSphere=d.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Dr=new Mt,an=new Ii,pi=new hn,Lr=new Z,mi=new Z,gi=new Z,xi=new Z,As=new Z,bi=new Z,Nr=new Z,yi=new Z,Pn=class extends zt{constructor(e=new un,t=new Rn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let h=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let h=this.morphTargetInfluences;if(r&&h){bi.set(0,0,0);for(let d=0,c=r.length;d<c;d++){let m=h[d],w=r[d];m!==0&&(As.fromBufferAttribute(w,e),o?bi.addScaledVector(As,m):bi.addScaledVector(As.sub(t),m))}t.add(bi)}return t}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),pi.copy(n.boundingSphere),pi.applyMatrix4(r),an.copy(e.ray).recast(e.near),!(pi.containsPoint(an.origin)===!1&&(an.intersectSphere(pi,Lr)===null||an.origin.distanceToSquared(Lr)>(e.far-e.near)**2))&&(Dr.copy(r).invert(),an.copy(e.ray).applyMatrix4(Dr),!(n.boundingBox!==null&&an.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,an)))}_computeIntersections(e,t,n){let i,r=this.geometry,o=this.material,h=r.index,d=r.attributes.position,c=r.attributes.uv,m=r.attributes.uv1,w=r.attributes.normal,E=r.groups,I=r.drawRange;if(h!==null)if(Array.isArray(o))for(let L=0,_=E.length;L<_;L++){let R=E[L],x=o[R.materialIndex],y=Math.max(R.start,I.start),P=Math.min(h.count,Math.min(R.start+R.count,I.start+I.count));for(let p=y,a=P;p<a;p+=3){let l=h.getX(p),u=h.getX(p+1),g=h.getX(p+2);i=vi(this,x,e,n,c,m,w,l,u,g),i&&(i.faceIndex=Math.floor(p/3),i.face.materialIndex=R.materialIndex,t.push(i))}}else{let L=Math.max(0,I.start),_=Math.min(h.count,I.start+I.count);for(let R=L,x=_;R<x;R+=3){let y=h.getX(R),P=h.getX(R+1),p=h.getX(R+2);i=vi(this,o,e,n,c,m,w,y,P,p),i&&(i.faceIndex=Math.floor(R/3),t.push(i))}}else if(d!==void 0)if(Array.isArray(o))for(let L=0,_=E.length;L<_;L++){let R=E[L],x=o[R.materialIndex],y=Math.max(R.start,I.start),P=Math.min(d.count,Math.min(R.start+R.count,I.start+I.count));for(let p=y,a=P;p<a;p+=3){let l=p,u=p+1,g=p+2;i=vi(this,x,e,n,c,m,w,l,u,g),i&&(i.faceIndex=Math.floor(p/3),i.face.materialIndex=R.materialIndex,t.push(i))}}else{let L=Math.max(0,I.start),_=Math.min(d.count,I.start+I.count);for(let R=L,x=_;R<x;R+=3){let y=R,P=R+1,p=R+2;i=vi(this,o,e,n,c,m,w,y,P,p),i&&(i.faceIndex=Math.floor(R/3),t.push(i))}}}};function Ha(s,e,t,n,i,r,o,h){let d;if(e.side===Gs?d=n.intersectTriangle(o,r,i,!0,h):d=n.intersectTriangle(i,r,o,e.side===Si,h),d===null)return null;yi.copy(h),yi.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(yi);return c<t.near||c>t.far?null:{distance:c,point:yi.clone(),object:s}}function vi(s,e,t,n,i,r,o,h,d,c){s.getVertexPosition(h,mi),s.getVertexPosition(d,gi),s.getVertexPosition(c,xi);let m=Ha(s,e,t,n,mi,gi,xi,Nr);if(m){let w=new Z;Yt.getBarycoord(Nr,mi,gi,xi,w),i&&(m.uv=Yt.getInterpolatedAttribute(i,h,d,c,w,new Ke)),r&&(m.uv1=Yt.getInterpolatedAttribute(r,h,d,c,w,new Ke)),o&&(m.normal=Yt.getInterpolatedAttribute(o,h,d,c,w,new Z),m.normal.dot(n.direction)>0&&m.normal.multiplyScalar(-1));let E={a:h,b:d,c,normal:new Z,materialIndex:0};Yt.getNormal(mi,gi,xi,E.normal),m.face=E,m.barycoord=w}return m}function Br(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function at(s){let e={};for(let t=0;t<s.length;t++){let n=Br(s[t]);for(let i in n)e[i]=n[i]}return e}var Yn=class extends zt{constructor(){super(),this.isGroup=!0,this.type="Group"}};var In=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ci,this.updateRanges=[],this.version=0,this.uuid=Kt()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Kt()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Kt()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},rt=new Z,Dn=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)rt.fromBufferAttribute(this,t),rt.applyMatrix4(e),this.setXYZ(t,rt.x,rt.y,rt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)rt.fromBufferAttribute(this,t),rt.applyNormalMatrix(e),this.setXYZ(t,rt.x,rt.y,rt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)rt.fromBufferAttribute(this,t),rt.transformDirection(e),this.setXYZ(t,rt.x,rt.y,rt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Et(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ne(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Ne(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Ne(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Ne(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Ne(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Et(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Et(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Et(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Et(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ne(t,this.array),n=Ne(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ne(t,this.array),n=Ne(n,this.array),i=Ne(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ne(t,this.array),n=Ne(n,this.array),i=Ne(i,this.array),r=Ne(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new st(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};function _i(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function Wa(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}var fn=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let h=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===h)break;if(r=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=r)){let h=t[1];e<h&&(n=2,r=h);for(let d=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===d)break;if(i=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let h=n+o>>>1;e<t[h]?o=h:n=h+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ki=class extends fn{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ds,endingEnd:Ds}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,o=e+1,h=i[r],d=i[o];if(h===void 0)switch(this.getSettings_().endingStart){case Ls:r=e,h=2*t-n;break;case Ns:r=i.length-2,h=t+i[r]-i[r+1];break;default:r=e,h=n}if(d===void 0)switch(this.getSettings_().endingEnd){case Ls:o=e,d=2*n-t;break;case Ns:o=1,d=n+i[1]-i[0];break;default:o=e-1,d=t}let c=(n-t)*.5,m=this.valueSize;this._weightPrev=c/(t-h),this._weightNext=c/(d-n),this._offsetPrev=r*m,this._offsetNext=o*m}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,h=this.valueSize,d=e*h,c=d-h,m=this._offsetPrev,w=this._offsetNext,E=this._weightPrev,I=this._weightNext,L=(n-t)/(i-t),_=L*L,R=_*L,x=-E*R+2*E*_-E*L,y=(1+E)*R+(-1.5-2*E)*_+(-.5+E)*L+1,P=(-1-I)*R+(1.5+I)*_+.5*L,p=I*R-I*_;for(let a=0;a!==h;++a)r[a]=x*o[m+a]+y*o[c+a]+P*o[d+a]+p*o[w+a];return r}},Oi=class extends fn{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,h=this.valueSize,d=e*h,c=d-h,m=(n-t)/(i-t),w=1-m;for(let E=0;E!==h;++E)r[E]=o[c+E]*w+o[d+E]*m;return r}},Bi=class extends fn{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},pt=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=_i(t,this.TimeBufferType),this.values=_i(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:_i(e.times,Array),values:_i(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Bi(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Oi(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ki(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Xn:t=this.InterpolantFactoryMethodDiscrete;break;case Ei:t=this.InterpolantFactoryMethodLinear;break;case wi:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Xn;case this.InterpolantFactoryMethodLinear:return Ei;case this.InterpolantFactoryMethodSmooth:return wi}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let h=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*h,o*h)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let h=0;h!==r;h++){let d=n[h];if(typeof d=="number"&&isNaN(d)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,h,d),e=!1;break}if(o!==null&&o>d){console.error("THREE.KeyframeTrack: Out of order keys.",this,h,d,o),e=!1;break}o=d}if(i!==void 0&&Wa(i))for(let h=0,d=i.length;h!==d;++h){let c=i[h];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,h,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===wi,r=e.length-1,o=1;for(let h=1;h<r;++h){let d=!1,c=e[h],m=e[h+1];if(c!==m&&(h!==1||c!==e[0]))if(i)d=!0;else{let w=h*n,E=w-n,I=w+n;for(let L=0;L!==n;++L){let _=t[w+L];if(_!==t[E+L]||_!==t[I+L]){d=!0;break}}}if(d){if(h!==o){e[o]=e[h];let w=h*n,E=o*n;for(let I=0;I!==n;++I)t[E+I]=t[w+I]}++o}}if(r>0){e[o]=e[r];for(let h=r*n,d=o*n,c=0;c!==n;++c)t[d+c]=t[h+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};pt.prototype.ValueTypeName="";pt.prototype.TimeBufferType=Float32Array;pt.prototype.ValueBufferType=Float32Array;pt.prototype.DefaultInterpolation=Ei;var Jt=class extends pt{constructor(e,t,n){super(e,t,n)}};Jt.prototype.ValueTypeName="bool";Jt.prototype.ValueBufferType=Array;Jt.prototype.DefaultInterpolation=Xn;Jt.prototype.InterpolantFactoryMethodLinear=void 0;Jt.prototype.InterpolantFactoryMethodSmooth=void 0;var zi=class extends pt{constructor(e,t,n,i){super(e,t,n,i)}};zi.prototype.ValueTypeName="color";var Vi=class extends pt{constructor(e,t,n,i){super(e,t,n,i)}};Vi.prototype.ValueTypeName="number";var Gi=class extends fn{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,h=this.valueSize,d=(n-t)/(i-t),c=e*h;for(let m=c+h;c!==m;c+=4)St.slerpFlat(r,0,o,c-h,o,c,d);return r}},Kn=class extends pt{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new Gi(this.times,this.values,this.getValueSize(),e)}};Kn.prototype.ValueTypeName="quaternion";Kn.prototype.InterpolantFactoryMethodSmooth=void 0;var $t=class extends pt{constructor(e,t,n){super(e,t,n)}};$t.prototype.ValueTypeName="string";$t.prototype.ValueBufferType=Array;$t.prototype.DefaultInterpolation=Xn;$t.prototype.InterpolantFactoryMethodLinear=void 0;$t.prototype.InterpolantFactoryMethodSmooth=void 0;var Hi=class extends pt{constructor(e,t,n,i){super(e,t,n,i)}};Hi.prototype.ValueTypeName="vector";var Wi=class{constructor(e,t,n){let i=this,r=!1,o=0,h=0,d,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(m){h++,r===!1&&i.onStart!==void 0&&i.onStart(m,o,h),r=!0},this.itemEnd=function(m){o++,i.onProgress!==void 0&&i.onProgress(m,o,h),o===h&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(m){i.onError!==void 0&&i.onError(m)},this.resolveURL=function(m){return d?d(m):m},this.setURLModifier=function(m){return d=m,this},this.addHandler=function(m,w){return c.push(m,w),this},this.removeHandler=function(m){let w=c.indexOf(m);return w!==-1&&c.splice(w,2),this},this.getHandler=function(m){for(let w=0,E=c.length;w<E;w+=2){let I=c[w],L=c[w+1];if(I.global&&(I.lastIndex=0),I.test(m))return L}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},zr=new Wi,Xi=class{constructor(e){this.manager=e!==void 0?e:zr,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Xi.DEFAULT_MATERIAL_NAME="__DEFAULT";var er="\\[\\]\\.:\\/",Xa=new RegExp("["+er+"]","g"),tr="[^"+er+"]",qa="[^"+er.replace("\\.","")+"]",Ya=/((?:WC+[\/:])*)/.source.replace("WC",tr),Ka=/(WCOD+)?/.source.replace("WCOD",qa),Za=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",tr),Ja=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",tr),$a=new RegExp("^"+Ya+Ka+Za+Ja+"$"),ja=["material","materials","bones","map"],Vs=class{constructor(e,t,n){let i=n||ze.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ze=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Xa,"")}static parseTrackName(e){let t=$a.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);ja.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let h=r[o];if(h.name===t||h.uuid===t)return h;let d=n(h.children);if(d)return d}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let m=0;m<e.length;m++)if(e[m].name===c){c=m;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[i];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let h=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?h=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(h=this.Versioning.MatrixWorldNeedsUpdate);let d=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}d=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(d=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(d=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[d],this.setValue=this.SetterByBindingTypeAndVersioning[d][h]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ze.Composite=Vs;ze.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ze.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ze.prototype.GetterByBindingType=[ze.prototype._getValue_direct,ze.prototype._getValue_array,ze.prototype._getValue_arrayElement,ze.prototype._getValue_toArray];ze.prototype.SetterByBindingTypeAndVersioning=[[ze.prototype._setValue_direct,ze.prototype._setValue_direct_setNeedsUpdate,ze.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_array,ze.prototype._setValue_array_setNeedsUpdate,ze.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_arrayElement,ze.prototype._setValue_arrayElement_setNeedsUpdate,ze.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_fromArray,ze.prototype._setValue_fromArray_setNeedsUpdate,ze.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var y1=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");var ao=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,oo=`#ifdef USE_ALPHAHASH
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
#endif`,lo=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,co=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ho=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,uo=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,fo=`#ifdef USE_AOMAP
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
#endif`,po=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,mo=`#ifdef USE_BATCHING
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
#endif`,go=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,xo=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,bo=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,yo=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,vo=`#ifdef USE_IRIDESCENCE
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
#endif`,_o=`#ifdef USE_BUMPMAP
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
#endif`,wo=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Mo=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,So=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,To=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ao=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Eo=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Co=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ro=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Po=`#define PI 3.141592653589793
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
} // validated`,Io=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Do=`vec3 transformedNormal = objectNormal;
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
#endif`,Lo=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,No=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Fo=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Uo=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ko="gl_FragColor = linearToOutputTexel( gl_FragColor );",Oo=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Bo=`#ifdef USE_ENVMAP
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
#endif`,zo=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Vo=`#ifdef USE_ENVMAP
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
#endif`,Go=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ho=`#ifdef USE_ENVMAP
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
#endif`,Wo=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Xo=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,qo=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Yo=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ko=`#ifdef USE_GRADIENTMAP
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
}`,Zo=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Jo=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,$o=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,jo=`uniform bool receiveShadow;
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
#endif`,Qo=`#ifdef USE_ENVMAP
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
#endif`,el=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,tl=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,nl=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,il=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,sl=`PhysicalMaterial material;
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
#endif`,rl=`struct PhysicalMaterial {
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
}`,al=`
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
#endif`,ol=`#if defined( RE_IndirectDiffuse )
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
#endif`,ll=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,cl=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,hl=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ul=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fl=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,dl=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,pl=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ml=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,gl=`#if defined( USE_POINTS_UV )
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
#endif`,xl=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,bl=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,yl=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,vl=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,_l=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wl=`#ifdef USE_MORPHTARGETS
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
#endif`,Ml=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sl=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Tl=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Al=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,El=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cl=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Rl=`#ifdef USE_NORMALMAP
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
#endif`,Pl=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Il=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Dl=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ll=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Nl=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Fl=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ul=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,kl=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ol=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Bl=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,zl=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Vl=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Gl=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Hl=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Wl=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Xl=`float getShadowMask() {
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
}`,ql=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Yl=`#ifdef USE_SKINNING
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
#endif`,Kl=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Zl=`#ifdef USE_SKINNING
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
#endif`,Jl=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,$l=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,jl=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ql=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ec=`#ifdef USE_TRANSMISSION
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
#endif`,tc=`#ifdef USE_TRANSMISSION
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
#endif`,nc=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ic=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sc=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rc=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ac=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,oc=`uniform sampler2D t2D;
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
}`,lc=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cc=`#ifdef ENVMAP_TYPE_CUBE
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
}`,hc=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,uc=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fc=`#include <common>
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
}`,dc=`#if DEPTH_PACKING == 3200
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
}`,pc=`#define DISTANCE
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
}`,mc=`#define DISTANCE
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
}`,gc=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,xc=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bc=`uniform float scale;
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
}`,yc=`uniform vec3 diffuse;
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
}`,vc=`#include <common>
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
}`,_c=`uniform vec3 diffuse;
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
}`,wc=`#define LAMBERT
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
}`,Mc=`#define LAMBERT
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
}`,Sc=`#define MATCAP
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
}`,Tc=`#define MATCAP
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
}`,Ac=`#define NORMAL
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
}`,Ec=`#define NORMAL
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
}`,Cc=`#define PHONG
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
}`,Rc=`#define PHONG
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
}`,Pc=`#define STANDARD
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
}`,Ic=`#define STANDARD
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
}`,Dc=`#define TOON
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
}`,Lc=`#define TOON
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
}`,Nc=`uniform float size;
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
}`,Fc=`uniform vec3 diffuse;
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
}`,Uc=`#include <common>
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
}`,kc=`uniform vec3 color;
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
}`,Oc=`uniform float rotation;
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
}`,Bc=`uniform vec3 diffuse;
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
}`,Me={alphahash_fragment:ao,alphahash_pars_fragment:oo,alphamap_fragment:lo,alphamap_pars_fragment:co,alphatest_fragment:ho,alphatest_pars_fragment:uo,aomap_fragment:fo,aomap_pars_fragment:po,batching_pars_vertex:mo,batching_vertex:go,begin_vertex:xo,beginnormal_vertex:bo,bsdfs:yo,iridescence_fragment:vo,bumpmap_pars_fragment:_o,clipping_planes_fragment:wo,clipping_planes_pars_fragment:Mo,clipping_planes_pars_vertex:So,clipping_planes_vertex:To,color_fragment:Ao,color_pars_fragment:Eo,color_pars_vertex:Co,color_vertex:Ro,common:Po,cube_uv_reflection_fragment:Io,defaultnormal_vertex:Do,displacementmap_pars_vertex:Lo,displacementmap_vertex:No,emissivemap_fragment:Fo,emissivemap_pars_fragment:Uo,colorspace_fragment:ko,colorspace_pars_fragment:Oo,envmap_fragment:Bo,envmap_common_pars_fragment:zo,envmap_pars_fragment:Vo,envmap_pars_vertex:Go,envmap_physical_pars_fragment:Qo,envmap_vertex:Ho,fog_vertex:Wo,fog_pars_vertex:Xo,fog_fragment:qo,fog_pars_fragment:Yo,gradientmap_pars_fragment:Ko,lightmap_pars_fragment:Zo,lights_lambert_fragment:Jo,lights_lambert_pars_fragment:$o,lights_pars_begin:jo,lights_toon_fragment:el,lights_toon_pars_fragment:tl,lights_phong_fragment:nl,lights_phong_pars_fragment:il,lights_physical_fragment:sl,lights_physical_pars_fragment:rl,lights_fragment_begin:al,lights_fragment_maps:ol,lights_fragment_end:ll,logdepthbuf_fragment:cl,logdepthbuf_pars_fragment:hl,logdepthbuf_pars_vertex:ul,logdepthbuf_vertex:fl,map_fragment:dl,map_pars_fragment:pl,map_particle_fragment:ml,map_particle_pars_fragment:gl,metalnessmap_fragment:xl,metalnessmap_pars_fragment:bl,morphinstance_vertex:yl,morphcolor_vertex:vl,morphnormal_vertex:_l,morphtarget_pars_vertex:wl,morphtarget_vertex:Ml,normal_fragment_begin:Sl,normal_fragment_maps:Tl,normal_pars_fragment:Al,normal_pars_vertex:El,normal_vertex:Cl,normalmap_pars_fragment:Rl,clearcoat_normal_fragment_begin:Pl,clearcoat_normal_fragment_maps:Il,clearcoat_pars_fragment:Dl,iridescence_pars_fragment:Ll,opaque_fragment:Nl,packing:Fl,premultiplied_alpha_fragment:Ul,project_vertex:kl,dithering_fragment:Ol,dithering_pars_fragment:Bl,roughnessmap_fragment:zl,roughnessmap_pars_fragment:Vl,shadowmap_pars_fragment:Gl,shadowmap_pars_vertex:Hl,shadowmap_vertex:Wl,shadowmask_pars_fragment:Xl,skinbase_vertex:ql,skinning_pars_vertex:Yl,skinning_vertex:Kl,skinnormal_vertex:Zl,specularmap_fragment:Jl,specularmap_pars_fragment:$l,tonemapping_fragment:jl,tonemapping_pars_fragment:Ql,transmission_fragment:ec,transmission_pars_fragment:tc,uv_pars_fragment:nc,uv_pars_vertex:ic,uv_vertex:sc,worldpos_vertex:rc,background_vert:ac,background_frag:oc,backgroundCube_vert:lc,backgroundCube_frag:cc,cube_vert:hc,cube_frag:uc,depth_vert:fc,depth_frag:dc,distanceRGBA_vert:pc,distanceRGBA_frag:mc,equirect_vert:gc,equirect_frag:xc,linedashed_vert:bc,linedashed_frag:yc,meshbasic_vert:vc,meshbasic_frag:_c,meshlambert_vert:wc,meshlambert_frag:Mc,meshmatcap_vert:Sc,meshmatcap_frag:Tc,meshnormal_vert:Ac,meshnormal_frag:Ec,meshphong_vert:Cc,meshphong_frag:Rc,meshphysical_vert:Pc,meshphysical_frag:Ic,meshtoon_vert:Dc,meshtoon_frag:Lc,points_vert:Nc,points_frag:Fc,shadow_vert:Uc,shadow_frag:kc,sprite_vert:Oc,sprite_frag:Bc},ce={common:{diffuse:{value:new Fe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new we},alphaMap:{value:null},alphaMapTransform:{value:new we},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new we}},envmap:{envMap:{value:null},envMapRotation:{value:new we},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new we}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new we}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new we},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new we},normalScale:{value:new Ke(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new we},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new we}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new we}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new we}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Fe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Fe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new we},alphaTest:{value:0},uvTransform:{value:new we}},sprite:{diffuse:{value:new Fe(16777215)},opacity:{value:1},center:{value:new Ke(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new we},alphaMap:{value:null},alphaMapTransform:{value:new we},alphaTest:{value:0}}},Vr={basic:{uniforms:at([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.fog]),vertexShader:Me.meshbasic_vert,fragmentShader:Me.meshbasic_frag},lambert:{uniforms:at([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new Fe(0)}}]),vertexShader:Me.meshlambert_vert,fragmentShader:Me.meshlambert_frag},phong:{uniforms:at([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new Fe(0)},specular:{value:new Fe(1118481)},shininess:{value:30}}]),vertexShader:Me.meshphong_vert,fragmentShader:Me.meshphong_frag},standard:{uniforms:at([ce.common,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.roughnessmap,ce.metalnessmap,ce.fog,ce.lights,{emissive:{value:new Fe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Me.meshphysical_vert,fragmentShader:Me.meshphysical_frag},toon:{uniforms:at([ce.common,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.gradientmap,ce.fog,ce.lights,{emissive:{value:new Fe(0)}}]),vertexShader:Me.meshtoon_vert,fragmentShader:Me.meshtoon_frag},matcap:{uniforms:at([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,{matcap:{value:null}}]),vertexShader:Me.meshmatcap_vert,fragmentShader:Me.meshmatcap_frag},points:{uniforms:at([ce.points,ce.fog]),vertexShader:Me.points_vert,fragmentShader:Me.points_frag},dashed:{uniforms:at([ce.common,ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Me.linedashed_vert,fragmentShader:Me.linedashed_frag},depth:{uniforms:at([ce.common,ce.displacementmap]),vertexShader:Me.depth_vert,fragmentShader:Me.depth_frag},normal:{uniforms:at([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,{opacity:{value:1}}]),vertexShader:Me.meshnormal_vert,fragmentShader:Me.meshnormal_frag},sprite:{uniforms:at([ce.sprite,ce.fog]),vertexShader:Me.sprite_vert,fragmentShader:Me.sprite_frag},background:{uniforms:{uvTransform:{value:new we},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Me.background_vert,fragmentShader:Me.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new we}},vertexShader:Me.backgroundCube_vert,fragmentShader:Me.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Me.cube_vert,fragmentShader:Me.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Me.equirect_vert,fragmentShader:Me.equirect_frag},distanceRGBA:{uniforms:at([ce.common,ce.displacementmap,{referencePosition:{value:new Z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Me.distanceRGBA_vert,fragmentShader:Me.distanceRGBA_frag},shadow:{uniforms:at([ce.lights,ce.fog,{color:{value:new Fe(0)},opacity:{value:1}}]),vertexShader:Me.shadow_vert,fragmentShader:Me.shadow_frag}};Vr.physical={uniforms:at([Vr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new we},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new we},clearcoatNormalScale:{value:new Ke(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new we},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new we},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new we},sheen:{value:0},sheenColor:{value:new Fe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new we},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new we},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new we},transmissionSamplerSize:{value:new Ke},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new we},attenuationDistance:{value:0},attenuationColor:{value:new Fe(0)},specularColor:{value:new Fe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new we},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new we},anisotropyVector:{value:new Ke},anisotropyMap:{value:null},anisotropyMapTransform:{value:new we}}]),vertexShader:Me.meshphysical_vert,fragmentShader:Me.meshphysical_frag};var dn=(1+Math.sqrt(5))/2,Ln=1/dn,M2=[new Z(-dn,Ln,0),new Z(dn,Ln,0),new Z(-Ln,0,dn),new Z(Ln,0,dn),new Z(0,dn,-Ln),new Z(0,dn,Ln),new Z(-1,1,-1),new Z(1,1,-1),new Z(-1,1,1),new Z(1,1,1)];var S2=new Float32Array(16),T2=new Float32Array(9),A2=new Float32Array(4);var E2={[Hs]:Ws,[Xs]:Ks,[qs]:Zs,[Wn]:Ys,[Ws]:Hs,[Ks]:Xs,[Zs]:qs,[Ys]:Wn};var ct=(s,e=0,t=1)=>Math.min(t,Math.max(e,s)),Ce=(s,e,t)=>s+(e-s)*t;var G=(...s)=>{let e=2166136261;for(let t of s)e=Math.imul(e^Math.round(t*1e3),16777619),e^=e>>>13;return e=Math.imul(e,1540483477),((e^e>>>15)>>>0)/4294967296},ht=s=>()=>{s|=0,s=s+1831565813|0;let e=Math.imul(s^s>>>15,1|s);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296};var F={plaster:0,stone:1,wood:2,roof:3,metal:5,cloth:6,glass:7,mirror:7.2,slat:9,awning:10,brick:11,block:12,gilt:13,day:14,fresco:15,floor:16,mural:17,plate:18},ut=new Fe,zc=new Zt,Vc=new St,Pt=new Z,Gc=[1,0,-1,0],Hc=[0,1,0,-1],Zi=class{constructor(e,t=256){this.C=e,this.b=new e(t),this.length=0}room(e){if(this.length+e>this.b.length){let t=this.b;this.b=new this.C(Math.max(t.length*2,this.length+e)),this.b.set(t)}return this.b}push(...e){let t=e.length;if(this.length+t>this.b.length){let r=this.b;this.b=new this.C(Math.max(r.length*2,this.length+t)),this.b.set(r)}let n=this.b,i=this.length;for(let r=0;r<t;r++)n[i++]=e[r];this.length=i}done(){return this.b.slice(0,this.length)}},Gr=new Map,Hr=s=>{if(typeof s!="string"){ut.set(s);return}let e=Gr.get(s);e?(ut.r=e[0],ut.g=e[1],ut.b=e[2]):(ut.set(s),Gr.set(s,e=[ut.r,ut.g,ut.b]))},Nn=1/0,nr=s=>{Nn=s},Wr=s=>s>Nn;function Xr(s,e,t){let n=e.length/2,i=2048,r=new Uint32Array(n*2),o=(w,E)=>{let I=w.map(([u,g])=>[new Uint32Array(u.buffer,u.byteOffset,u.length),g]),L=65536,_=L-1,R=new Int32Array(L).fill(-1),x=0,y=[],P=u=>{let g=2166136261;for(let[M,v]of I)for(let T=u*v,f=T+v;T<f;T++)g=Math.imul(g^M[T],16777619),g^=g>>>15;return g},p=(u,g)=>{for(let[M,v]of I)for(let T=0;T<v;T++)if(M[u*v+T]!==M[g*v+T])return!1;return!0},a=-1,l=0;for(let u=0;u<n;u++){if(a>=0&&p(u,a)){r[u*2+E]=l,a=u;continue}let g=P(u)&_;for(;R[g]>=0&&!p(u,y[R[g]]);)g=g+1&_;if(R[g]<0)if(R[g]=x++,y.push(u),x*2>L){L*=2,_=L-1,R=new Int32Array(L).fill(-1);for(let M=0;M<x;M++){let v=P(y[M])&_;for(;R[v]>=0;)v=v+1&_;R[v]=M}l=x-1}else l=R[g];else l=R[g];r[u*2+E]=l,a=u}return y},h=o([[s,4],[e,2]],0),d=o([[t,4]],1),c=new Float32Array(Math.ceil(h.length/(i/2))*i*4),m=new Float32Array(Math.ceil(d.length/i)*i*4);return h.forEach((w,E)=>{for(let I=0;I<4;I++)c[E*8+I]=s[w*4+I];c[E*8+4]=e[w*2],c[E*8+5]=e[w*2+1]}),d.forEach((w,E)=>{for(let I=0;I<4;I++)m[E*4+I]=t[w*4+I]}),{ix:r,tt:c,kk:m}}var Ji=class{constructor(e=0){this.cur=[-9,99,0,null],this.piv=null,this.own=null,this.fresh(e),this.f=[0,0,0,1,0]}fresh(e=0){let t=(n,i)=>new Zi(n,Math.max(256,e*i));this.a=t(Float32Array,2),this.n=t(Float32Array,3),this.c=t(Float32Array,3),this.k=t(Float32Array,4),this.t=t(Float64Array,4),this.p=t(Float64Array,3),this.i=new Zi(Uint32Array,Math.max(256,Math.ceil(e*1.55)))}when(e=-9,t=99,n=0,i=null,r=null){return this.cur=[e,t,n,i],this.piv=r,this}idle(){if(Nn===1/0)return!1;let[e,,t,n]=this.cur;return(t===9?e-(n??0)/30:e)>Nn}at(e,t,n,i,r){this.face(e,t,n,Gc[i%4],Hc[i%4],r)}face(e,t,n,i,r,o){let h=this.f,[d,c]=this.turn(e,n);this.f=[h[0]+d,h[1]+t,h[2]+c,h[3]*i-h[4]*r,h[4]*i+h[3]*r],o(),this.f=h}turn(e,t){let n=this.f[3],i=this.f[4];return[e*n+t*i,-e*i+t*n]}world(e,t,n){let[i,r]=this.turn(e,n);return[i+this.f[0],t+this.f[1],r+this.f[2]]}quad(e,t,n,i,r=[1,1,1,1],o=.5,h=0){let d=this.p.length/3,[c,m,w,E]=this.cur,I=this.f,L=I[1],_=this.piv??this.own??[(e[0][0]+e[2][0])/2,Math.min(e[0][1],e[1][1],e[2][1],e[3][1]),(e[0][2]+e[2][2])/2],[R,x]=this.turn(_[0],_[2]),y=R+I[0],P=_[1]+L,p=x+I[2],a=w+.9*G(y,P,p),l=w===9;Hr(n);let u=l?c-(E??0)/30:c;if(u>Nn)return;let g=I[3],M=I[4],v=Array.isArray(t[0]),T=l?P:E??P,f=Array.isArray(o),S=Array.isArray(h),A=this.t.room(16),C=this.a.room(8),b=this.p.room(12),D=this.n.room(12),U=this.c.room(12),O=this.k.room(16),N=this.t.length,k=this.a.length,z=this.p.length,V=this.k.length,H=this.c.length;for(let K=0;K<4;K++){let j=e[K],B=v?t[K]:t;A[N++]=u,A[N++]=m,A[N++]=T,A[N++]=a,C[k++]=y,C[k++]=p;let q=j[0]*g+j[2]*M,Q=-j[0]*M+j[2]*g,W=B[0]*g+B[2]*M,X=-B[0]*M+B[2]*g,te=Math.hypot(W,B[1],X);te>1e-5?(D[z]=W/te,D[z+1]=B[1]/te,D[z+2]=X/te):(D[z]=0,D[z+1]=1,D[z+2]=0),b[z++]=q+I[0],b[z++]=j[1]+L,b[z++]=Q+I[2],U[H++]=ut.r,U[H++]=ut.g,U[H++]=ut.b,O[V++]=i,O[V++]=r[K],O[V++]=f?o[K]:o,O[V++]=S?h[K]:h}this.t.length=N,this.a.length=k,this.p.length=this.n.length=z,this.c.length=H,this.k.length=V,this.i.push(d,d+1,d+2,d,d+2,d+3)}clay(e,t,n,i,{aux:r=0,flip:o=!1,own:h=[0,0,0],seed:d=.5}={}){let c=this.p.length/3,m=e.p.length/3,[w,E,I,L]=this.cur,_=this.f,R=this.world(...h),x=this.piv?this.world(...this.piv):R,y=I===9,P=I+.9*G(...x);if((y?w-(L??0)/30:w)>Nn)return;let p=[0,0,0],a=[0,0,0],l=[0,0,0],u=.004;Hr(n);for(let M=0;M<m;M++){p[0]=e.p[M*3],p[1]=e.p[M*3+1],p[2]=e.p[M*3+2],t(p,a,0);let[v,T]=this.turn(a[0],a[2]);this.t.push(y?w-(L??0)/30:w,E,y?x[1]:L??x[1],P),this.a.push(x[0],x[2]),this.p.push(v+_[0],a[1]+_[1],T+_[2]),p[0]+=e.n[M*3]*u,p[1]+=e.n[M*3+1]*u,p[2]+=e.n[M*3+2]*u,t(p,l,0);let[f,S]=this.turn(l[0]-a[0],l[2]-a[2]),A=l[1]-a[1],C=Math.hypot(f,A,S)||1;this.n.push(f/C,A/C,S/C),this.c.push(ut.r,ut.g,ut.b),this.k.push(i,e.ao[M],d,r)}let g=e.i;for(let M=0;M<g.length;M+=3)o?this.i.push(c+g[M],c+g[M+2],c+g[M+1]):this.i.push(c+g[M],c+g[M+1],c+g[M+2])}box([e,t,n],[i,r,o],h,d=F.wood,{rot:c,ao:m=1,seed:w,aux:E=0,skip:I=""}={}){if(this.idle())return;let L=c?Vc.setFromEuler(zc.set(...c)):null,_=(a,l,u)=>(Pt.set(a*i/2,l*r/2,u*o/2),L&&Pt.applyQuaternion(L),[Pt.x+e,Pt.y+t,Pt.z+n]),R=(a,l,u)=>(Pt.set(a,l,u),L&&Pt.applyQuaternion(L),[Pt.x,Pt.y,Pt.z]),x=w??G(e,t,n),[y,P]=Array.isArray(m)?m:[m,m],p=[["+z",[[-1,-1,1],[1,-1,1],[1,1,1],[-1,1,1]],[0,0,1]],["-z",[[1,-1,-1],[-1,-1,-1],[-1,1,-1],[1,1,-1]],[0,0,-1]],["+x",[[1,-1,1],[1,-1,-1],[1,1,-1],[1,1,1]],[1,0,0]],["-x",[[-1,-1,-1],[-1,-1,1],[-1,1,1],[-1,1,-1]],[-1,0,0]],["+y",[[-1,1,1],[1,1,1],[1,1,-1],[-1,1,-1]],[0,1,0]],["-y",[[-1,-1,-1],[1,-1,-1],[1,-1,1],[-1,-1,1]],[0,-1,0]]];this.own=[e,t-r/2,n];for(let[a,l,u]of p)I.includes(a)||this.quad(l.map(g=>_(...g)),R(...u),h,d,l.map(g=>g[1]>0?y:P),x,E);this.own=null}rod(e,t,n,i,r=F.metal,o=6,h=1){if(this.idle())return;let d=new Z(...e),c=new Z(...t).sub(d),m=c.length();c.normalize();let w=Math.abs(c.y)>.9?new Z(1,0,0):new Z(0,1,0),E=new Z().crossVectors(c,w).normalize(),I=new Z().crossVectors(c,E),L=G(...e);this.own=e[1]<=t[1]?e:t;for(let _=0;_<o;_++){let R=p=>{let a=p/o*6.2832;return[E.x*Math.cos(a)+I.x*Math.sin(a),E.y*Math.cos(a)+I.y*Math.sin(a),E.z*Math.cos(a)+I.z*Math.sin(a)]},x=R(_),y=R(_+1),P=(p,a)=>[e[0]+p[0]*n+c.x*a,e[1]+p[1]*n+c.y*a,e[2]+p[2]*n+c.z*a];this.quad([P(x,0),P(y,0),P(y,m),P(x,m)],[x,y,y,x],i,r,[h,h,h,h],L)}this.own=null}sheet(e,t,n,i,r,{ao:o=1,seed:h=.5,aux:d=()=>0,paint:c,side:m=1}={}){if(this.idle())return;this.own=e(.5,0);let w=(L,_)=>e(L/t,_/n),E=.001,I=(L,_)=>{let R=L/t,x=_/n,y=e(R+E,x),P=e(R-E,x),p=e(R,x+E),a=e(R,x-E),l=[y[0]-P[0],y[1]-P[1],y[2]-P[2]],u=[p[0]-a[0],p[1]-a[1],p[2]-a[2]];return[(l[1]*u[2]-l[2]*u[1])*m*1e4,(l[2]*u[0]-l[0]*u[2])*m*1e4,(l[0]*u[1]-l[1]*u[0])*m*1e4]};for(let L=0;L<t;L++)for(let _=0;_<n;_++){let R=[[L,_],[L+1,_],[L+1,_+1],[L,_+1]],x=y=>typeof o=="function"?o(...y):o;this.quad(R.map(y=>w(...y)),R.map(y=>I(...y)),c?c(L/t,_/n):i,r,R.map(y=>x([y[0]/t,y[1]/n])),typeof h=="function"?R.map(y=>h(y[0]/t,y[1]/n)):h,R.map(y=>d(y[0]/t,y[1]/n)))}this.own=null}build(e,t=0,n=null,i=null,r=!1){for(let _ of["t","a","p","n","c","k","i"])this[_]=this[_].done();let o=new un,h=new Int8Array(this.n.length/3*4),d=new Uint16Array(this.c.length/3*4);for(let _=0,R=0;_<this.n.length;_+=3,R+=4)for(let x=0;x<3;x++)h[R+x]=Math.round(this.n[_+x]*127),d[R+x]=Math.min(65535,Math.round(this.c[_+x]*65535));o.setAttribute("position",new st(Float32Array.from(this.p),3)),o.setAttribute("normal",new Dn(new In(h,4),3,0,!0)),o.setAttribute("color",new Dn(new In(d,4),3,0,!0)),o.setAttribute("aK",new st(this.k,4)),o.setAttribute("aT",new st(Float32Array.from(this.t),4)),o.setAttribute("aP",new st(this.a,2));let c=this.p,m=this.i,w=this.t;this.fresh();let E=_=>{let R=o;if(t){R=new un;for(let p in o.attributes)R.setAttribute(p,o.attributes[p]);let y=new Rt,P=new Z;for(let p of _)y.expandByPoint(P.fromBufferAttribute(o.attributes.position,p));R.boundingBox=y,R.boundingSphere=y.getBoundingSphere(new hn)}R.setIndex(Array.isArray(_)?_:new st(c.length/3>65535?_:Uint16Array.from(_),1));let x=new Pn(R,e);return x.castShadow=x.receiveShadow=!0,n&&(x.customDepthMaterial=n),x.frustumCulled=!!t,x};if(!t)return E(m);let I=new Map;for(let _=0;_<m.length;_+=3){let R=r?Math.floor((c[m[_]*3]+400)/t)*65536+Math.floor((c[m[_]*3+2]+400)/t)*256+(w[m[_]*4+1]<90?1+Math.floor(w[m[_]*4+1]+2):0)*2+(w[m[_]*4]>0?1:0):i===null?(Math.floor(c[m[_]*3]/t)*64+(c[m[_]*3+2]>0?1:0)+(w[m[_]*4+1]<90?2+2*Math.floor(w[m[_]*4+1]+2):0))*2+([0,1,2].every(x=>Math.abs(c[m[_+x]*3+2])>10.5&&c[m[_+x]*3+1]<15.5)?1:0):Math.floor(c[m[_]*3]/t)*4096+Math.floor((c[m[_]*3+2]+80)/t)*8+(Math.min(c[m[_]*3+1],c[m[_+1]*3+1],c[m[_+2]*3+1])>i?1:0);I.has(R)||I.set(R,[]),I.get(R).push(m[_],m[_+1],m[_+2])}let L=new Yn;for(let[_,R]of I){let x=E(R),y=99,P=-9;if(i===null)for(let p of R){let a=w[p*4],l=w[p*4+1];a<y&&(y=a),l>P&&(P=l)}else y=-99,P=99;x.userData.t=[y-.15,P+.7],x.userData.up=i!==null&&(_%8+8)%8===1,L.add(x)}return L}};var ir={stand0:{n:3793,m:23040,p:0,nn:22758,ix:37930},stand1:{n:1295,m:7860,p:84010,nn:91780,ix:96960},woman0:{n:4775,m:28980,p:112680,nn:141330,ix:160430},woman1:{n:1655,m:10080,p:218390,nn:228320,ix:234940},hold0:{n:3573,m:21564,p:255100,nn:276538,ix:290830},hold1:{n:1209,m:7332,p:333958,nn:341212,ix:346048},lie0:{n:3598,m:21828,p:360712,nn:382300,ix:396692},lie1:{n:1443,m:8760,p:440348,nn:449006,ix:454778},herm0:{n:3089,m:18660,p:472298,nn:490832,ix:503188},herm1:{n:1088,m:6612,p:540508,nn:547036,ix:551388},youth0:{n:3426,m:20748,p:564612,nn:585168,ix:598872},youth1:{n:1431,m:8616,p:640368,nn:648954,ix:654678},putto0:{n:3170,m:19086,p:671910,nn:690930,ix:703610},putto1:{n:1268,m:7620,p:741782,nn:749390,ix:754462},busto0:{n:2897,m:17460,p:769702,nn:787084,ix:798672},busto1:{n:972,m:5880,p:833592,nn:839424,ix:843312},bustd0:{n:2371,m:14232,p:855072,nn:869298,ix:878782},bustd1:{n:818,m:4896,p:907246,nn:912154,ix:915426},mask0:{n:2462,m:14760,p:925218,nn:939990,ix:949838},mask1:{n:729,m:4344,p:979358,nn:983732,ix:986648},grin0:{n:2465,m:14904,p:995336,nn:1010126,ix:1019986},grin1:{n:753,m:4560,p:1049794,nn:1054312,ix:1057324},lion0:{n:3616,m:21798,p:1066444,nn:1088140,ix:1102604},lion1:{n:1031,m:6258,p:1146200,nn:1152386,ix:1156510},arms0:{n:4008,m:24192,p:1169026,nn:1193074,ix:1209106},arms1:{n:1048,m:6372,p:1257490,nn:1263778,ix:1267970},trophy0:{n:3098,m:18708,p:1280714,nn:1299302,ix:1311694},trophy1:{n:944,m:5676,p:1349110,nn:1354774,ix:1358550},fruit0:{n:1647,m:9366,p:1369902,nn:1379784,ix:1386372},fruit1:{n:508,m:2754,p:1405104,nn:1408152,ix:1410184},triton0:{n:7313,m:43956,p:1415692,nn:1459570,ix:1488822},triton1:{n:2558,m:15360,p:1576734,nn:1592082,ix:1602314},scrollb0:{n:2319,m:14316,p:1633034,nn:1646948,ix:1656224},scrollb1:{n:850,m:5304,p:1684856,nn:1689956,ix:1693356},shell0:{n:2284,m:16068,p:1703964,nn:1717668,ix:1726804},shell1:{n:622,m:3768,p:1758940,nn:1762672,ix:1765160}};var sr=F.stone,Fn=Math.PI,Wc=(s,e)=>s.map((t,n)=>t-e[n]),qr=s=>{let e=Math.hypot(...s)||1;return s.map(t=>t/e)},Yr=new Map,U2=Object.keys(ir).filter(s=>s.endsWith("0")).map(s=>s.slice(0,-1));function Kr(s){let e=(t,n,i,r)=>{let o=new t(i),h=r*o.BYTES_PER_ELEMENT,d=new Uint8Array(o.buffer),c=d.length/h;for(let m=0;m<h;m++)for(let w=0,E=n+m*c;w<c;w++)d[w*h+m]=s[E+w];if(o.BYTES_PER_ELEMENT===2)for(let m=0;m<i;m++){let w=o[m]&65535;o[m]=w>>>1^-(w&1)}for(let m=r;m<i;m++)o[m]+=o[m-r];return o};for(let[t,n]of Object.entries(ir)){let i=n.n,r=e(Int16Array,n.p,i*3,3),o=new Float32Array(i*3),h=e(Int8Array,n.nn,i*4,4),d=new Float32Array(i*3),c=new Float32Array(i),m=e(Uint16Array,n.ix,n.m,3);for(let w=0;w<i*3;w++)o[w]=r[w]/2e3;for(let w=0;w<i;w++){for(let E=0;E<3;E++)d[w*3+E]=h[w*4+E]/120;c[w]=h[w*4+3]/124}for(let w=0;w<n.m;w+=3)m[w+1]+=m[w],m[w+2]+=m[w+1];Yr.set(t,{p:o,n:d,ao:c,i:m})}}var rr=(s,e=1)=>Yr.get(s+e);function Zr(s,e=1){let t=(n,i,r,o,h,d,{f:c=1,aux:m=0,lod:w=e,turn:E=0,kind:I=sr,map:L,sy:_=h}={})=>{let R=Math.cos(E),x=Math.sin(E);s.clay(rr(n,w),L??((y,P)=>{let p=y[0]*c*h,a=y[2]*h;P[0]=i+p*R+a*x,P[1]=r+y[1]*_,P[2]=o-p*x+a*R}),d,I,{aux:m,flip:c<0,own:[i,r,o],seed:G(i,r,o)})};return{put:t,mask:(n,i,r,o,h,d=0,c={})=>t(d?"lion":"mask",n,i,r,o*(d?1.1:.92),h,c),statue:(n,i,r,o,h,d="stand",c=1,m=0,w={})=>{let E=d==="stand"&&G(n,i)<.45?"woman":d;t(E,n,i,r+(E==="lie"?.05*o:0),o/(E==="hold"?1.75:E==="lie"?1.55:E==="putto"?1:1.8),h,{f:c,aux:m,...w})},bust:(n,i,r,o,h,d={})=>t(G(n,r,i)<.5?"busto":"bustd",n,i,r,o,h,d),shield:(n,i,r,o,h,d={})=>t("arms",n,i,r,o*1.02,h,d),trophy:(n,i,r,o,h,d={})=>t("trophy",n,i,r,o,h,d),garland:(n,i,r,o,h,d,c=11,m=.07,w={})=>{let E=Math.hypot(i-n,h*1.6),I=Math.max(1,Math.round(E/(m*6.6))),L=rr("fruit",w.lod??e),_=x=>[n+(i-n)*x,r-h*Math.sin(x*Fn)],R=x=>{let y=i-n,P=-h*Fn*Math.cos(x*Fn),p=Math.hypot(y,P)||1;return[y/p,P/p]};for(let x=0;x<I;x++)s.clay(L,(y,P,p)=>{let a=ct((x+ct(y[0]/6))/I),l=_(a),u=R(a),g=p?1:m*(.62+.58*Math.sin(a*Fn));p?(P[0]=y[0]*u[0]-y[1]*u[1],P[1]=y[0]*u[1]+y[1]*u[0],P[2]=y[2]):(P[0]=l[0]-y[1]*g*u[1],P[1]=l[1]+y[1]*g*u[0],P[2]=o+.03+y[2]*g)},d,sr,{aux:w.aux??0,own:[(n+i)/2,r-h,o],seed:G(n,x,r),nmap:1,flip:i<n})},swag:(n,i,r,o,h,d={})=>{let c=Wc(i,n),m=Math.hypot(...c),w=Math.max(1,Math.round(m/(o*6.6))),E=rr("fruit",d.lod??e),I=qr([c[2],0,-c[0]]),L=qr(c);for(let _=0;_<w;_++)s.clay(E,(R,x)=>{let y=ct((_+ct(R[0]/6))/w),P=o*(.62+.58*Math.sin(y*Fn));for(let p=0;p<3;p++)x[p]=n[p]+c[p]*y+I[p]*(R[2]-.3)*P+(p===1?R[1]*P-r*Math.sin(y*Fn):0)},h,sr,{aux:d.aux??0,own:n,seed:G(n[0],_,n[2])})}}}var ar=-3.2;function Jr(s,e){let t=-9,n=99,i=0,r=(f,S=99,A=i,C,b)=>s.when(Math.max(f,t),Math.min(S,n),A,C,b),o=()=>s.when(t,n,i),h=(f=-9,S=99,A=0)=>{t=f,n=S,i=A,o()},d=(f,S,A,C,b,D,U,O=F.plaster)=>{let N=[...new Set([f,S,...D.flatMap(V=>[V[0],V[2]])])].sort((V,H)=>V-H),k=[...new Set([0,.45,1.2,A-.55,A,...D.flatMap(V=>[V[1],V[3]])])].filter(V=>V>=0&&V<=A).sort((V,H)=>V-H),z=V=>V<.01?.45:V>A-.01?.35:1;for(let V=0;V<N.length-1;V++)for(let H=0;H<k.length-1;H++){let K=(N[V]+N[V+1])/2,j=(k[H]+k[H+1])/2;D.some(B=>K>B[0]&&K<B[2]&&j>B[1]&&j<B[3])||s.quad([[N[V],k[H],C],[N[V+1],k[H],C],[N[V+1],k[H+1],C],[N[V],k[H+1],C]],[0,0,1],b,O,[z(k[H]),z(k[H]),z(k[H+1]),z(k[H+1])],U)}},c=([f,S,A,C],b,D,U,O,N)=>{s.quad([[f,S,b],[f,S,b-D],[f,C,b-D],[f,C,b]].reverse(),[1,0,0],U,O,[.95*.8,.42*.8,.42,.95].reverse(),N),s.quad([[A,S,b],[A,S,b-D],[A,C,b-D],[A,C,b]],[-1,0,0],U,O,[.95,.42,.42*.8,.95*.8],N),s.quad([[f,C,b],[f,C,b-D],[A,C,b-D],[A,C,b]],[0,-1,0],U,O,[.6,.25,.25,.6],N),s.quad([[f,S,b],[A,S,b],[A,S,b-D],[f,S,b-D]],[0,1,0],U,O,[.95,.95,.42,.42],N)},m=([f,S,A,C],b,D,U,O)=>{let N=G(f,S),k={seed:N};for(let z of[f-D/2,A+D/2])s.box([z,(S+C)/2,b+.018],[D,C-S,.05],U,F.stone,k);s.box([(f+A)/2,C+D/2,b+.024],[A-f+2*D,D,.07],U,F.stone,k),O&&s.box([(f+A)/2,S-.05,b+.07],[A-f+2*D+.1,.1,.24],U,F.stone,{seed:N,ao:[1,.5]})},w=(f,S,A,C,b,D,U=2,O=3,N="#cfc8b8")=>{let k=A-f,z=C-S,V=.055,H=[-.5,.5];s.quad([[f,S,b],[A,S,b],[A,C,b],[f,C,b]],[0,0,1],"#111",F.glass,[1,1,.55,.55],D,[H[0],H[1],H[1],H[0]]);let K={ao:[.55,.95],seed:D};for(let j of[f+V/2,A-V/2])s.box([j,(S+C)/2,b+.03],[V,z,.06],N,F.wood,K);for(let j of[S+V/2,C-V/2])s.box([(f+A)/2,j,b+.03],[k,V,.06],N,F.wood,K);for(let j=1;j<U;j++)s.box([f+k*j/U,(S+C)/2,b+.032],[j*2===U?.075:.028,z,.05],N,F.wood,K);for(let j=1;j<O;j++)s.box([(f+A)/2,S+z*j/O,b+.028],[k,.026,.035],N,F.wood,K)},E=([f,S,A,C],b,D,U=1)=>{for(let O of[-1,1]){let N=(A-f)/2,k=O<0?f-N/2-.03:A+N/2+.03,z=O*(.06+.1*G(f,O)*U),V={rot:[0,z,0],seed:G(f,S,O)};s.box([k,(S+C)/2,b+.055],[N,C-S,.035],D,F.slat,V);for(let H of[S+.05,(S+C)/2,C-.05])s.box([k,H,b+.075],[N,.085,.03],D,F.wood,V);for(let H of[-1,1])s.box([k+H*(N/2-.035),(S+C)/2,b+.075],[.07,C-S,.03],D,F.wood,{...V,aux:1})}},I=(f,S,A)=>{s.rod([f,S+.42,A-.18],[f,S+.42,A+.62],.016,"#22201e"),s.rod([f,S,A-.18],[f,S+.4,A+.4],.011,"#22201e"),s.rod([f,S+.42,A+.6],[f,S+.3,A+.6],.008,"#22201e"),s.box([f,S+.27,A+.6],[.2,.03,.2],"#1c1a19",F.metal),s.box([f,S+.3,A+.6],[.11,.05,.11],"#1c1a19",F.metal),s.box([f,S-.02,A+.6],[.13,.025,.13],"#1c1a19",F.metal);for(let[C,b]of[[1,1],[1,-1],[-1,1],[-1,-1]])s.rod([f+C*.085,S+.26,A+.6+b*.085],[f+C*.058,S-.01,A+.6+b*.058],.007,"#1c1a19",F.metal,4);e.push([f,S+.12,A+.6,"lantern",s.cur[0],s.cur[1]])},L=(f,S,A,C,b,D)=>{let U=ht(b*991|0);for(let O=0;O<95*C;O++){let N=U()*6.28,k=Math.sqrt(U())*.26*C,z=U()*.42*C,V=.07+.06*U(),H=f+Math.cos(N)*k,K=S+z,j=A+Math.sin(N)*k*.7,B=U()*6.28,q=(U()-.2)*1.2,Q=Math.cos(B),W=Math.sin(B),X=D&&U()<.25?D:["#3c4a26","#51602f","#2c3a20","#667038"][U()*4|0];s.quad([[H,K,j],[H+Q*V*.5-W*V*.35,K+q*V*.5,j+W*V*.5+Q*V*.35],[H+Q*V,K+q*V*.7,j+W*V],[H+Q*V*.5+W*V*.35,K+q*V*.5,j+W*V*.5-Q*V*.35]],[Q*.4,.8,.45],X,F.cloth,[.55+z,.9,1,.9].map(te=>Math.min(1,te)),U(),0)}},_=(f,S,A,C,b)=>{for(let U=0;U<12;U++){let O=U/12*6.283,N=(U+1)/12*6.283,k=(V,H,K)=>[f+Math.cos(V)*H*A,K*A,S+Math.sin(V)*H*A],z=V=>[Math.cos(V),.1,Math.sin(V)];s.quad([k(N,.13,0),k(O,.13,0),k(O,.19,.34),k(N,.19,.34)],[z(N),z(O),z(O),z(N)],"#8a5238",F.stone,[.4,.4,1,1],C),s.quad([k(N,.21,.32),k(O,.21,.32),k(O,.21,.38),k(N,.21,.38)],[z(N),z(O),z(O),z(N)],"#94593c",F.stone,[.8,.8,1,1],C)}L(f,.34*A,S,1.25*A,C,b)},R=(f,S,A)=>{let C=G(f,S),b=ar+(A.z??0),D=A.fl[0]+A.fl.slice(1).reduce((W,X)=>W+X,0),U=A.c,O=A.t??"#a89f8c",N=A.s,k=[],z=[],V=0,H=A.b??Math.max(2,Math.round(S/2.3)),K=W=>f+S*(W+.5)/H;A.fl.forEach((W,X)=>{for(let te=0;te<H;te++){let ee=K(te);if(X){let re=W>2.7?1.62:1.35,oe=V+(A.bal===X&&te===(A.bi??1)?.06:.78),ye=[ee-.48,oe,ee+.48,V+.78+re];k.push(ye),z.push(()=>{if(c(ye,b,.2,U,F.plaster,C),m(ye,b,.12,O,1),w(...ye,b-.15,G(ee,X,C),2,oe<V+.5?4:3),N&&E(ye,b,N),A.bal===X&&te===(A.bi??1)){s.box([ee,V-.02,b+.42],[1.9,.1,.86],O,F.stone,{ao:[1,.55]});for(let Pe of[-1,1])s.box([ee+Pe*.7,V-.18,b+.24],[.1,.24,.44],O,F.stone,{ao:.7});for(let Pe=0;Pe<=15;Pe++)s.rod([ee-1.9/2+.04+Pe*(1.9-.08)/15,V+.03,b+.81],[ee-1.9/2+.04+Pe*(1.9-.08)/15,V+.95,b+.81],.008,"#1d1b1a",F.metal,4);s.box([ee,V+.96,b+.81],[1.9,.03,.045],"#1d1b1a",F.metal);for(let Pe of[-1,1]){s.box([ee+Pe*(1.9/2-.02),V+.96,b+.42],[.03,.03,.8],"#1d1b1a",F.metal);for(let ve=1;ve<5;ve++)s.rod([ee+Pe*(1.9/2-.02),V+.03,b+.81-ve*.17],[ee+Pe*(1.9/2-.02),V+.95,b+.81-ve*.17],.008,"#1d1b1a",F.metal,4)}L(ee-.55,V+.1,b+.66,1,C*77,"#a83a3a"),L(ee+.6,V+.1,b+.66,.85,C*99,"#b8604a")}else if(G(ee,X)<.32){s.box([ee,oe+.09,b+.13],[.82,.16,.18],"#7a4a34",F.wood);for(let Ae of[-.25,0,.25])L(ee+Ae,oe+.13,b+.14,.6,G(ee,Ae)*999,["#b03c3c","#c98a86","#c8703a"][Ae*4+1|0])}})}else{let re=A.g[te]??"w";if(re==="d"){let oe=[ee-.52,0,ee+.52,2.25];k.push(oe),z.push(()=>{c(oe,b,.26,U,F.plaster,C),m(oe,b,.15,O),s.box([ee,1.12,b-.22],[1.04,2.24,.06],A.d??"#3f3a2c",F.wood,{aux:1,ao:[.6,.8]});for(let[ye,Ae,Pe,ve]of[[-.24,.62,.36,.8],[.24,.62,.36,.8],[-.24,1.6,.36,.86],[.24,1.6,.36,.86]])s.box([ee+ye,Ae,b-.175],[Pe,ve,.03],A.d??"#3f3a2c",F.wood,{aux:1,ao:.8});s.box([ee,.06,b+.12],[1.34,.12,.42],O,F.stone,{ao:[1,.4]}),s.box([ee+.06,1.08,b-.14],[.03,.12,.05],"#7a6233",F.metal)})}else if(re==="s"){let oe=[ee-.95,.55,ee+.95,2.45];k.push(oe),z.push(()=>{c(oe,b,.2,"#4a4438",F.wood,C),s.box([ee,.29,b+.02],[2.1,.56,.08],A.d??"#3b4a40",F.wood,{ao:[1,.5]}),s.box([ee,2.68,b+.07],[2.3,.44,.12],A.d??"#3b4a40",F.wood),s.box([ee,2.93,b+.12],[2.4,.07,.24],A.d??"#3b4a40",F.wood);for(let Ae of[-1,1])s.box([ee+Ae*1.03,1.45,b+.04],[.16,2.2,.1],A.d??"#3b4a40",F.wood,{aux:1});w(oe[0],oe[1],oe[2],oe[3],b-.16,.2+.3*G(ee),3,1,A.d??"#3b4a40");let ye=2.55+.4*G(ee);r(-9,ye);for(let Ae=0;Ae<8;Ae++)s.box([oe[0]+.119+Ae*.2375,1.5,b-.05],[.232,1.9,.05],Ae%2?"#5f5340":"#574b3a",F.wood,{aux:1,ao:[.8,.6]});for(let Ae of[1,2.05])s.box([ee,Ae,b-.015],[1.86,.12,.03],"#4f4434",F.wood);o()})}else if(re!=="."){let oe=[ee-.45,1.05,ee+.45,2.35];k.push(oe),z.push(()=>{c(oe,b,.2,U,F.plaster,C),m(oe,b,.12,O,1),w(...oe,b-.15,G(ee,X),2,3);for(let ye=1;ye<6;ye++)s.rod([oe[0]+.9*ye/6,oe[1],b-.03],[oe[0]+.9*ye/6,oe[3],b-.03],.009,"#25221f",F.metal,4)})}}}V+=W}),d(f,f+S,D,b,U,k,C),z.forEach(W=>W()),s.box([f+S/2,A.fl[0]-.02,b+.035],[S,.16,.09],O,F.stone,{ao:[1,.55]}),s.box([f+S/2,.28,b+.03],[S,.56,.07],"#8a8272",F.stone,{ao:[1,.5]});for(let[W,X]of[[0,.1],[1,.2],[2,.32]])s.box([f+S/2,D-.02+W*.09,b+X/2],[S,.09,X+.04],O,F.stone,{ao:.7});s.rod([f,D+.27,b+.46],[f+S,D+.27,b+.46],.055,"#5a5348",F.metal,8),s.rod([f+.16,D+.2,b+.4],[f+.16,D-.35,b+.07],.04,"#5a5348",F.metal,6),s.rod([f+.16,D-.35,b+.07],[f+.16,.3,b+.07],.04,"#5a5348",F.metal,6);for(let W=1;W<D;W+=1.7)s.box([f+.16,W,b+.05],[.13,.03,.09],"#4a443b",F.metal);let j=3.4,B=1.55,q=Math.hypot(j+.5,B+.2),Q=A.r??"#9a6248";s.quad([[f,D+.24,b+.5],[f+S,D+.24,b+.5],[f+S,D+.24+B,b-j],[f,D+.24+B,b-j]],[0,.92,.39],Q,F.roof,[1,1,1,1],C,[0,0,q,q]),s.quad([[f,D+.16,b+.48],[f+S,D+.16,b+.48],[f+S,D+.22,b],[f,D+.22,b]],[0,-1,0],"#5a4a3a",F.wood,[.6,.6,.2,.2],C);for(let W=.1;W<S;W+=.21)for(let te=0;te<5;te++){let ee=Math.PI*te/5,re=Math.PI*(te+1)/5,oe=(ye,Ae,Pe)=>[f+W+Math.cos(ye)*.085,D+.21+Pe+Math.sin(ye)*.06,b+Ae];s.quad([oe(ee,.56,0),oe(ee,.2,.13),oe(re,.2,.13),oe(re,.56,0)],[Math.cos((ee+re)/2),Math.sin((ee+re)/2),.3],Q,F.stone,[1,1,1,1],G(f,W))}if(S>4){let W=f+S*(.25+.5*C);s.box([W,D+1.7,b-1.8],[.62,1.6,.5],"#8d5a45",F.brick),s.box([W,D+2.52,b-1.8],[.74,.1,.62],O,F.stone);for(let X of[-.16,.16])s.rod([W+X,D+2.55,b-1.8],[W+X,D+2.86,b-1.8],.085,"#9a6248",F.stone,8)}for(let[W,X]of[[f,-1],[f+S,1]])s.quad(X>0?[[W,0,b],[W,0,b-j],[W,D+.24+B,b-j],[W,D,b]]:[[W,0,b-j],[W,0,b],[W,D,b],[W,D+.24+B,b-j]],[X,0,0],U,F.plaster,[.8,.5,.8,.8],C);return A.lamp&&!A.z&&(r(1.35+.5*C),I(f+S*A.lamp,2.75,b),o()),D},x=(f,S,A,C=f*10|0)=>{s.rod([f,0,S],[f+.08,2.3*A,S],.075*A,"#4a4034",F.wood,8);let b=ht(C);for(let D=0;D<420;D++){let U=b()*6.283,O=Math.acos(2*b()-1),N=(.75+.35*b())*A,k=f+Math.cos(U)*Math.sin(O)*N*1.1,z=2.75*A+Math.cos(O)*N*.85,V=S+Math.sin(U)*Math.sin(O)*N*.8,H=.16+.14*b(),K=b()*6.283,j=Math.cos(K)*H,B=Math.sin(K)*H;s.quad([[k-j,z-B,V],[k+B*.4,z-j*.4,V+.05],[k+j,z+B,V],[k-B*.4,z+j*.4,V-.05]],[Math.cos(U)*Math.sin(O),Math.cos(O)*.8+.2,.45],["#3d4a28","#52602f","#2d3a22","#6a7338"][b()*4|0],F.cloth,Array(4).fill(.45+.55*(Math.cos(O)*.5+.5)),b(),0)}},y=(f,S,A)=>{let C=ar+.75;s.rod([f,A,C],[S,A,C],.006,"#6a6558",F.metal,3);for(let D of[f,S])s.rod([D,A,ar],[D,A,C],.012,"#2a2725",F.metal,4);let b=f+.3;for(let[D,U,O]of[[.62,.82,"#b9b4a6"],[.5,.62,"#7d8c98"],[.72,.95,"#c2bba9"],[.42,.6,"#94564a"],[.6,.8,"#aeb2ae"],[.5,.7,"#c0b795"]]){if(b+D>S)break;let N=b;s.sheet((k,z)=>[N+k*D*(1-.06*z),A-z*U-.03*Math.sin(k*3.14),C+.045*Math.sin(k*7+N*3)*z+.02*Math.sin(k*17)*z],10,6,O,F.cloth,{aux:(k,z)=>z*z,seed:G(N)}),b+=D+.18}},P=[],p=[],a=(f,S,A,C,b,D)=>{p.push([f,S/2+.05,A,b,D])},l=(f,S,A,C,b=-9,D=99,U=-1.75,O={})=>{a(f,S,U,1.15,b,D),r(b,D);for(let H of[-1,1])s.rod([f+H*S/2,0,U+1.15/2],[f+H*S/2,2.12,U+1.15/2],.024,"#5a4632",F.wood,6),s.rod([f+H*S/2,0,U-1.15/2],[f+H*S/2,2.62,U-1.15/2],.024,"#5a4632",F.wood,6);s.rod([f-S/2,2.62,U-1.15/2],[f+S/2,2.62,U-1.15/2],.02,"#5a4632",F.wood,5),s.rod([f-S/2,2.12,U+1.15/2],[f+S/2,2.12,U+1.15/2],.02,"#5a4632",F.wood,5);let k=Math.round(S/.2),z=H=>!O.plain&&Math.floor(H*k+1e-4)%2?"#b9ae98":A;s.sheet((H,K)=>[f+(H-.5)*(S+.3),2.68-.56*K-.05*Math.sin(K*3.14)-.028*Math.sin(H*3.14*3)**2*K,U-1.15/2-.08+K*(1.15+.42)],k*2,8,A,F.awning,{paint:z,seed:C,ao:1}),s.sheet((H,K)=>[f+(H-.5)*(S+.3),2.12-.028*Math.sin(H*3.14*3)**2-K*(.17+.05*Math.abs(Math.sin(H*k*3.1416/2))),U+1.15/2+.34+.02*Math.sin(H*40)*K],k*4,2,A,F.cloth,{paint:z,seed:C,aux:(H,K)=>K*.25}),s.box([f,.78,U],[S-.1,.04,1.15-.1],"#6d5337",F.wood,{ao:[1,.3]});for(let H of[-1,0,1])for(let K of[-1,1])s.box([f+H*(S/2-.15),.38,U+K*.42],[.06,.76,.06],"#5d4830",F.wood,{aux:1,ao:[.6,.6]});s.sheet((H,K)=>[f+(H-.5)*(S-.08),.8-K*.62,U+1.15/2-.03+.018*Math.sin(H*46)*K],Math.round(S*22),3,"#4e5a4a",F.cloth,{ao:.95,seed:C});let V=Math.floor((S-.2)/.52);for(let H=0;H<V;H++)for(let K of[0,1])P.push([f+(H-(V-1)/2)*.52,.84+K*.13,U+.26-K*.44,.3-K*.02,C*10+H+K*7,b,D]);O.bulb!==0&&e.push([f,2.05,U+.05,"bulb",b,D]),o()},u=[],g=(f,S,A,C,b,D)=>{let O="#8f7347";for(let N=0;N<14;N++){let k=N/14*6.283,z=(N+1)/14*6.283,V=(K,j,B)=>[f+Math.cos(K)*C*j,S+B,A+Math.sin(K)*C*j],H=K=>[Math.cos(K),.1,Math.sin(K)];for(let K=0;K<4;K++)s.quad([V(z,.78+.055*K,b*K/4),V(k,.78+.055*K,b*K/4),V(k,.8+.055*K+.03,b*(K+1)/4),V(z,.8+.055*K+.03,b*(K+1)/4)],[H(z),H(k),H(k),H(z)],(N+K)%2?O:"#7b6239",F.cloth,[.7,.7,1,1],D);s.rod(V(k,1.02,b),V(z,1.02,b),.014,O,F.wood,5)}u.push([f,S+b*.72,A,C*.8,D,s.cur[0],s.cur[1]])},M=(f,S,A,C)=>{a(f,1.7,S,.7,A,C),r(A,C),s.box([f,.76,S],[1.7,.045,.66],"#7a6040",F.wood,{ao:[1,.3]});for(let b of[-1,1])for(let D of[-1,1])s.rod([f+b*.72+D*0,0,S+D*.27],[f+b*.66,.74,S+D*.16],.026,"#5d4830",F.wood,6);g(f-.52,.785,S,.25,.17,.11),g(f+.03,.785,S+.02,.25,.17,.12),g(f+.56,.785,S-.01,.24,.17,.62),g(f+1.25,0,S+.05,.28,.3,.14),o()},v=(f,S,A,C,b={})=>{let D=b.g??s,U=.48,O=.34,N=.17,k="#97784d",z=Math.cos(C),V=Math.sin(C),H=(j,B,q)=>[f+j,S+B*z-q*V,A+B*V+q*z],K={rot:[C,0,0]};D.box(H(0,.008,0),[U,.014,O],k,F.wood,K);for(let j of[.045,.125])for(let B of[-1,1])D.box(H(0,j,B*O/2),[U,.055,.012],k,F.wood,K),D.box(H(B*U/2,j,0),[.012,.055,O],k,F.wood,K);for(let j of[-1,1])for(let B of[-1,1])D.box(H(j*(U/2-.015),N/2,B*(O/2-.012)),[.026,N,.02],k,F.wood,K)};return{G:r,all:o,era:h,wall:d,reveal:c,trim:m,glass:w,shutters:E,lantern:I,plant:L,pot:_,house:R,tree:x,wash:y,stall:l,basket:g,trestle:M,crate:v,fill:()=>{let f=[],S=["#d9781f","#d06a1a","#e08a2a"],A=["#93332a","#a8552f","#7e2a24"],C=["#c9a63a","#d3b551","#b99a35"],b=["#6f7f3a","#87904a","#5f7034"];return P.forEach(([D,U,O,N,k,z,V],H)=>{r(z,V),v(D,U,O,N),o();let K=G(k)<.55?S:[A,C,b][G(k,2)*3|0],j=.036+.006*G(k,3),B=Math.cos(N),q=Math.sin(N);for(let Q=0;Q<6;Q++)for(let W=0;W<4;W++)for(let X=0;X<2;X++){if(X&&(Q>4||W>2||G(k,Q,W,5)<.24))continue;let te=(Q-2.5+X*.5+.2*(G(k,Q,W)-.5))*.075,ee=(W-1.5+X*.5+.2*(G(k,W,Q)-.5))*.079,re=.095+X*.055+.012*G(Q,W,k);f.push([D+te,U+re*B-ee*q,O+re*q+ee*B,j*(.88+.24*G(k,X,W,Q)),K[G(Q,W,X,k)*3|0],z,V])}}),u.forEach(([D,U,O,N,k,z,V])=>{let H=k<.5?S:C;for(let K=0;K<34;K++){let j=Math.sqrt((K+.5)/34),B=K*2.4;f.push([D+Math.cos(B)*j*N,U+.075*(1-j*j)+.012*G(K,k),O+Math.sin(B)*j*N,.038+.006*G(K,k,2),H[G(K,k,3)*3|0],z,V])}}),f},stalls:p}}var or=(s,e,t,n,i=14)=>Array.from({length:i+1},(r,o)=>{let h=o/i;if(n<=e*1.02){let L=Math.PI*(1-h);return[s+Math.cos(L)*e,t+Math.sin(L)*n]}let d=(e*e+n*n)/(2*e),c=d-e,m=Math.acos(c/d),w=h<.5?h*2:2-h*2,E=Math.PI-m*w,I=c+Math.cos(E)*d;return[s+(h<.5?I:-I),t+Math.sin(E)*d]}),$r=s=>{let e=(c,m,w,E,I,L,_,R,x=0,y=1)=>s.quad([c,m,w,E],[0,0,y],I,L,_,R,x),t=(c,m,w,E,I,L,_,R,x,{n:y=14,seed:P=.5,back:p=0,under:a=R,ukind:l=F.stone,aux:u=0}={})=>{let g=or((c+m)/2,(m-c)/2,w,E,y);for(let M=0;M<y;M++){let[v,T]=g[M],[f,S]=g[M+1];e([v,T,L],[f,S,L],[f,I,L],[v,I,L],R,x,[.85,.85,1,1],P,u),p&&e([v,T,L-_],[f,S,L-_],[f,I,L-_],[v,I,L-_],R,x,[.4,.4,.4,.4],P,u,-1);let A=S-T,C=v-f,b=Math.hypot(A,C)||1;s.quad([[v,T,L],[f,S,L],[f,S,L-_],[v,T,L-_]],[A/b,C/b,0],a,l,[.75,.75,.4,.4],P)}},n=(c,m,w,E,I,L,_,R=15,{out:x=.05,key:y=0,kind:P=F.stone}={})=>{let p=or(c,m,w,E,R*2),a=or(c,m+I,w,E+I,R*2);for(let l=0;l<R;l++){let u=_[l%_.length],g=G(l,c),M=y&&l===R>>1,v=M?x+.05:x,T=M?1.35:1,f=[p[2*l],p[2*l+1],p[2*l+2]],S=[a[2*l],a[2*l+1],a[2*l+2]].map((A,C)=>[f[C][0]+(A[0]-f[C][0])*T,f[C][1]+(A[1]-f[C][1])*T]);for(let A=0;A<2;A++)s.quad([[...f[A],L+v],[...f[A+1],L+v],[...S[A+1],L+v],[...S[A],L+v]],[0,0,1],u,P,[1,1,1,1],g),s.quad([[...S[A],L+v],[...S[A+1],L+v],[...S[A+1],L],[...S[A],L]],[S[A+1][1]-S[A][1]>0?-.5:.5,.8,.2],u,P,[1,1,.6,.6],g),s.quad([[...f[A],L],[...f[A+1],L],[...f[A+1],L+v],[...f[A],L+v]],[0,-1,.2],u,P,[.5,.5,.7,.7],g)}},i=(c,m,w,E,I,L=F.stone,_=8,R=G(c,w))=>{for(let x=0;x<E.length-1;x++){let[y,P]=E[x],[p,a]=E[x+1],l=(P-a)/Math.max(.02,p-y);for(let u=0;u<_;u++){let g=(f,S,A)=>[c+Math.cos(f)*S,m+A,w+Math.sin(f)*S],M=u/_*6.2832,v=(u+1)/_*6.2832,T=f=>{let S=Math.hypot(1,l);return[Math.cos(f)/S,l/S,Math.sin(f)/S]};s.quad([g(v,P,y),g(M,P,y),g(M,a,p),g(v,a,p)],[T(v),T(M),T(M),T(v)],I,L,[.9,.9,1,1],R)}}},r=(c,m,w,E,I,L,_=8)=>i(c,m,w,[[0,I*1.6],[.06*E**.5,I*1.6],[.1*E**.5,I*1.05],[E*.5,I],[E-.16*E**.5,I*.9],[E-.12*E**.5,I*1.1],[E-.02,I*1.7],[E,I*1.7]],L,F.stone,_),o=(c,m,w,E,I,L=6,_=1)=>i(c,m,w,[[0,.075*_],[.1*E,.075*_],[.14*E,.045*_],[.34*E,.085*_],[.62*E,.038*_],[.86*E,.05*_],[.9*E,.075*_],[E,.075*_]],I,F.stone,L);return{front:e,fill:t,ring:n,turn:i,column:r,baluster:o,rail:(c,m,w,E,I,L,{gap:_=.27,n:R=6,post:x=2.9,s:y=1}={})=>{s.box([(c+m)/2,w+.06,E],[m-c,.12,.26*y],L,F.stone),s.box([(c+m)/2,w+I-.06,E],[m-c,.13,.3*y],L,F.stone,{ao:[1,.6]});let P=Math.max(1,Math.round((m-c)/x));for(let a=0;a<=P;a++)s.box([c+(m-c)*a/P,w+I/2,E],[.24*y,I,.27*y],L,F.stone);let p=Math.round((m-c)/_);for(let a=0;a<p;a++){let l=c+(a+.5)*(m-c)/p;Array.from({length:P+1},(u,g)=>Math.abs(l-c-(m-c)*g/P)).some(u=>u<.17*y)||o(l,w+.12,E,I-.24,L,R,y)}},gothic:([c,m,w,E],I,L,_,{pale:R="#cfc6b4",big:x=1}={})=>{let y=(w-c)/L,P=(c+w)/2,p=y/2-.035,a=E-y*.95;for(let l=0;l<L;l++){let u=c+y*(l+.5);if(t(u-p,u+p,a,y*.72,E+.02,I-.07,.1,R,F.stone,{n:8,seed:G(u)}),s.box([u-y/2+.0175,(a+E)/2,I-.07],[.036,E-a,.02],R,F.stone),l){let g=c+y*l;r(g,m,I-.12,a-m,.045+.01*y,R,7)}}for(let l of[-1,1])s.box([l<0?c+.03:w-.03,(m+a)/2,I-.12],[.07,a-m,.1],R,F.stone);x&&n(P,(w-c)/2+.02,E-.3*(w-c)*.5,(w-c)*.62,.24,I,_,11,{out:.035}),s.box([P,m-.06,I+.06],[w-c+.36,.12,.2],R,F.stone,{ao:[1,.5]})}}};var Xc=["sky","phaethon","muses","battle","banquet","sabines","trebizond","king","newworld","spring","summer","autumn","winter","leda","juno","garden","ruins","grotesque","gold","tapestry","man","lady","doge","saint","coast","bible","still","giants","aeneas","trophy","heroes","signs","quad","stucco","coffer","damask","leather","festoon","paper","silk"],qc=Object.fromEntries(Xc.map((s,e)=>[s,e])),lr=8,Yc=5,Zn=(s,e=0,t=0,n=1,i=1)=>{let r=qc[s],o=r%lr,h=r/lr|0,d=.004,c=(m,w)=>[(o+d+(1-2*d)*m)/lr,1-(h+d*2+(1-4*d)*(1-w))/Yc];return[c(e,t),c(n,t),c(n,i),c(e,i)]};var cr={1:0,2:1,3:2,4:3,5:4,6:5,7:6,8:7,9:8,10:9,11:10,12:11,14:12,16:13,18:14,M:15};var Ie="We painted our own version of the same scene.",Kc="The subject is recorded in this house. That it was in this room is our guess.",$i={year:2026,title:"The street as one museum",line:"Three palaces of this street already form a museum. Imagine the others opening their doors too.",houses:[{house:18,access:"museum",title:"The Red Palace",line:"A house for two brothers, and a museum since 1874.",today:"A museum, open to all, up to a terrace on the roof.",rooms:[{room:"atr",title:"The entrance",lines:["The Red Palace is the last great house of the street. It came after the lists of houses for guests."]},{room:"court",title:"The court",lines:["The red of the walls gave the house its name."]},{room:"hall1",title:"Air round every picture",lines:["Franco Albini cleared these rooms in the 1950s: white floors, grey walls, air round every picture."],exhibits:[{id:"rosso.hall1.cleo",what:{picture:"cleo"},call:"The death of Cleopatra",text:{title:"The death of Cleopatra",by:"after the subject of Guercino",lines:["A queen chooses a snake rather than a Roman triumph.","The bed, the curtain, the pale skin: everything else is left out, so that one looks at one thing."],note:Ie}},{id:"rosso.hall1.judith",what:{picture:"judith"},call:"Judith",text:{title:"Judith",by:"after the subject of Paolo Veronese",lines:["Judith went into the camp of the enemy with only her maid. They came back with the head of its general.","Look at her face, not at the sword. She is already thinking of the way home."],note:Ie}},{id:"rosso.hall1.shep",what:{picture:"shep"},call:"The piper",text:{title:"The piper",by:"after the subject of Bernardo Strozzi",lines:["Strozzi painted saints for a living, and people from the street with the same care.","The stand is one iron rod, in the manner of Albini. You can walk round it."],note:Ie}}]},{room:"a1",title:"Faces without names",lines:["Each of these small rooms has its own colour. The colours are our choice.","The pictures of this room are made up. Real museums have such rooms too: \u201CPortrait of a man\u201D, and nothing more."]},{room:"b1",title:"What a museum leaves out",lines:["A museum has to choose. Go back to 1893: how many pictures fit on one wall?"]},{room:"c1",title:"A kitchen",lines:["One of the best loved pictures of this house shows neither a saint nor a noble."],exhibits:[{id:"rosso.c1.cook",what:{picture:"cook"},call:"The cook",text:{title:"The cook",by:"after the subject of Bernardo Strozzi, 1620s",lines:["She plucks a goose and looks up, as if you had just come into her kitchen.","Strozzi painted her in the years when he worked at number 7. Soon afterwards he left Genoa for Venice."],note:Ie}}]},{room:"d1",title:"The coast",lines:["The sea, a few steps from the sea."]},{room:"e1",title:"A room of the 1950s",lines:["Leather, steel and white blinds: here the museum itself is the thing to look at."],exhibits:[{id:"rosso.e1.albini",what:{thing:[22.4,3.8],y:.55,size:[2.8,1.1]},call:"The chairs of a museum",text:{title:"A modern room in an old house",by:"after the work of Franco Albini, 1950s",lines:["After the war Albini did not pretend that nothing had happened. He set steel, glass and leather beside the old walls, and hid nothing.","Museums all over the world learned from these rooms."],note:"How these four chairs stand is our guess."}}]},{room:"f1",title:"One picture, one rod",lines:["One picture, one iron rod. You can walk round it."]},{room:"hall2",title:"A lost ceiling",lines:["The vault is white. It was not always so."],exhibits:[{id:"rosso.hall2.phaethon",what:{vault:[13.1,11.5,2]},call:"The ceiling that is gone",text:{title:"Phaethon and the chariot of the sun, lost",by:"Gregorio De Ferrari, 1680s",lines:["Phaethon asked his father for the chariot of the sun, for one day. It ended badly, for the boy and for the ceiling.","Bombs of the Second World War destroyed the painting. The city left the vault white.","In 1893 it is still there. Change the year and look up again."],note:"In 1893 you see our own picture, and in it he is already falling."}},{id:"rosso.hall2.geronima",what:{picture:"lady2"},call:"Geronima and her daughter",text:{title:"Geronima Sale Brignole with her daughter Aurelia",by:"Anthony van Dyck, 1627",lines:["A mother in black and a small girl dressed like a great lady.","It was paid for together with the portraits of the young rider and his wife, which hang in the next room."],note:"Ours is painted anew, and smaller."}}]},{room:"a2",title:"Spring",lines:["Four rooms, four seasons. The year begins here."],exhibits:[{id:"rosso.a2.spring",what:{vault:[4.1,5.6,2]},call:"Spring, on the ceiling",text:{title:"Spring",by:"Gregorio De Ferrari, 1686 to 1687",lines:["Venus disarms Mars. When love wins over war, things begin to grow.","Look for the place where the paint stops and the plaster begins. The children on the edge are real stucco, and help to fool you."],note:Ie}},{id:"rosso.a2.rider",what:{picture:"rider"},call:"The young rider",rest:.5,sound:"hooves",text:{title:"Anton Giulio Brignole Sale on horseback",by:"Anthony van Dyck, 1627",lines:["He is twenty-two and only just a nobleman, and he is painted with the bearing of a ruler.","The real picture is almost three metres high. Its companion shows his wife, Paolina Adorno.","In 1874 Maria Brignole Sale gave it to the city."],note:"Ours is painted anew, and smaller."}},{id:"rosso.a2.paolina",what:{picture:"lady1"},call:"Paolina Adorno",rest:.4,more:[{do:"light.to",target:"rosso.a2.rider",level:.9,over:1.4,if:{seen:"rosso.a2.rider"}}],text:{title:"Paolina Adorno Brignole Sale",by:"Anthony van Dyck, 1627",lines:["The wife of the young rider, painted in the same year, as his companion.","The family accounts record the payment: 747 lire for this portrait, his, and the one of Geronima with her daughter."],note:"Ours is painted anew, and smaller."}}]},{room:"b2",title:"Summer",lines:["The corn is ripe and the cold winds are driven out."],exhibits:[{id:"rosso.b2.summer",what:{vault:[3.9,11.8,2]},call:"Summer, on the ceiling",text:{title:"Summer",by:"Gregorio De Ferrari, 1686 to 1687",lines:["Apollo, the sun, stands in the middle with the lion, the sign of July and August.","Ceres brings golden corn, and Aura, the soft wind, drives the winds of winter away."],note:Ie}}]},{room:"c2",title:"Autumn",lines:["Goats and panthers look over the painted edge."],exhibits:[{id:"rosso.c2.autumn",what:{vault:[3.6,19.6,2]},call:"Autumn, on the ceiling",text:{title:"Autumn",by:"Domenico Piola, 1687 to 1688",lines:["Bacchus finds Ariadne, who was left alone on an island. Wine, grapes and a wedding.","Piola was the father-in-law of Gregorio De Ferrari, who painted the two rooms before this one."],note:Ie}},{id:"rosso.c2.mirror",what:{thing:[1,17.4],y:1.7,size:[1.4,2.3],from:[3.4,17.4]},call:"The great mirror",text:{title:"The great mirror",by:"about 1700",lines:["Stand before it, and the painted autumn stands behind you.","In a room this narrow a mirror was worth more than a picture. It gave light, and it gave space."],note:"Its shape is our guess."}}]},{room:"d2",title:"Winter",lines:["The ruins on the walls are painted too."],exhibits:[{id:"rosso.d2.winter",what:{vault:[2.1,28,2]},call:"Winter, on the ceiling",text:{title:"Winter",by:"Domenico Piola, 1687 to 1688",lines:["A fire in a bowl, winds tied in knots, and people who lean on a rail that is only paint.","The year ends at the end of the row of rooms. Turn round, and through the doors you see spring."],note:Ie}}]},{room:"e2",title:"A room that pretends to be a ruin",lines:["Everything has fallen down here, and every stone of it is paint."],exhibits:[{id:"rosso.e2.diana",what:{vault:[22.1,5.6,2]},call:"Diana and the sleeper",text:{title:"Diana comes down to Endymion",by:"Paolo Gerolamo Piola",lines:["The goddess of the moon loves a shepherd who will never wake up.","Round her the painter broke the walls open. To live among ruins was the newest fashion, and quite safe."],note:Ie}}]},{room:"f2",title:"The liberal arts",lines:["A bedroom under all that a noble should have learned."],exhibits:[{id:"rosso.f2.arts",what:{vault:[21.5,12,2]},call:"The arts, on the ceiling",text:{title:"The liberal arts",by:"Giovanni Andrea Carlone, 1691 to 1692",lines:["The women in the clouds stand for what a free man was expected to study: grammar, numbers, music, the stars and more."],note:"Ours is painted anew. The bed under it is our guess."}}]}]},{house:11,access:"museum",title:"The White Palace",line:"Few pictures, far apart. Take a chair and look.",today:"A museum, open to all. From here one goes on to number 9.",rooms:[{room:"atr",title:"The entrance",lines:["Bombs opened this house in 1942. After the war Franco Albini made it a museum of slate, iron and grey light."]},{room:"hall",title:"A garden above Genoa",lines:["The pictures hang on iron rods, far apart. One may take a chair and sit in front of one."],exhibits:[{id:"bianco.albaro",what:{picture:"party"},call:"The garden party",rest:.5,text:{title:"Entertainment in a garden of Albaro",by:"Alessandro Magnasco, about 1740",lines:["Nobles, ladies and priests talk, play and look about, very small, along the lower edge.","Three quarters of the picture is the view from the villa: fields, walls and hills in the evening.","Look for a ragged boy who climbs over the broken wall. He was not invited."],note:"Ours is painted anew, and smaller. The museum\u2019s own list places the original in number 9."}},{id:"bianco.mars",what:{picture:"mars"},call:"Venus and Mars",text:{title:"Venus and Mars",by:"after the subject of Peter Paul Rubens",lines:["Rubens knew this street well. In 1622 he printed a book of its palaces, so that others could learn to build like this.","War takes off his armour and has a drink. It will not last."],note:Ie}},{id:"bianco.chair",what:{thing:[13.3,7.6],y:.5,size:[2.9,1]},call:"Chairs for looking",text:{title:"Chairs for looking",by:"after the work of Franco Albini, 1950s",lines:["Albini\u2019s idea was simple: fewer pictures, more time. So he gave the visitors folding chairs.","Sit down in front of one picture, and it changes."],note:"Where they stand is our guess."}}]},{room:"l1",title:"One picture, two answers",lines:["Some questions stay open, even in a museum."],exhibits:[{id:"bianco.ecce",what:{picture:"ecce"},call:"Who painted this?",rest:.5,text:{title:"Ecce Homo",by:"attributed to Caravaggio",lines:["\u201CHere is the man.\u201D Pilate shows Christ to the crowd, and that means to you.","In 1921 the museum listed it as a copy. In 1954 Roberto Longhi published it as a Caravaggio. Not everybody agrees, to this day.","Nobody has found a paper that says how it came into the collection."],note:Ie}},{id:"bianco.annun",what:{picture:"annun"},call:"The angel comes to Mary",text:{title:"The Annunciation",by:"made for this room",lines:["An angel with a lily, a woman with a book. For hundreds of years everybody knew at once what this was."],note:"We made up this picture after the way such scenes were painted."}}]},{room:"r1",title:"Seven parts, three cities",lines:["An altarpiece that was taken apart. In 2005 all its parts met again in Genoa, for three months."],exhibits:[{id:"bianco.cervara",what:{picture:"poly"},call:"The altarpiece of the Cervara",rest:.5,text:{title:"The altarpiece of the Cervara",by:"Gerard David, commissioned in 1506",lines:["Vincenzo Sauli ordered it from a painter in Bruges, for an abbey on the coast near Genoa. Mary gives the child a grape.","It had seven parts. Four are in this museum, two in New York, and one in Paris."],note:Ie}}]}]},{house:9,access:"museum",title:"The town hall",line:"Dark below, light above, and two violins upstairs.",today:"The town hall. The violins and the coins belong to the museum, which one enters through number 11.",rooms:[{room:"atr",title:"Out of the dark",lines:["Dark below, light above: one climbs from the street into the court."]},{room:"court",title:"The court on the hill",lines:["Marble from Carrara, slate, and pink stone from Finale."]},{room:"stair",title:"The stairs",lines:["One flight goes up and parts in two."]},{room:"ante",title:"Honest measures",lines:["These measures helped the Republic keep an eye on its merchants."],exhibits:[{id:"tursi.vault",what:{vault:[13.1,18.7,3]},call:"A ceiling nobody painted",text:{title:"White plaster",by:"1565 to 1575",lines:["Look up. The largest house of the street has the barest ceilings.","Nicol\xF2 Grimaldi was banker to the king of Spain. In 1575 the king stopped paying, and the work here stopped too."]}},{id:"tursi.measures",what:{thing:[15.9,17.25],y:1,size:[1.9,1.3]},call:"The measures of the Republic",text:{title:"The measures of the Republic",by:"Genoa",lines:["With these the Republic checked how much oil and grain a merchant really sold.","Every town had its own measures. Whoever traded between two towns had to be good at sums."],note:"The pieces in the case are ours."}},{id:"tursi.jars",what:{thing:[13.1,17.25],y:1,size:[1.9,1.3]},call:"Jars from a pharmacy",text:{title:"Jars from a pharmacy",by:"Liguria",lines:["Syrups, powders and roots, each in its own blue and white jar. The name on the jar told the boy which one to fetch."],note:"The pieces in the case are ours."}},{id:"tursi.coins",what:{thing:[25.5,17.25],y:1,size:[1.9,1.3]},call:"Coins struck in Genoa",text:{title:"Coins struck in Genoa",by:"the mint of the Republic",lines:["A city that lent money to kings also made its own.","The museum keeps the coins here, in the house of a banker who ran out of them."],note:"The pieces in the case are ours."}}]},{room:"pag",title:"Two violins",lines:["One is old and was played by Paganini. The other was made to be its twin."],exhibits:[{id:"tursi.cannone",what:{thing:[4.5,5.2],y:1.45,size:[1.1,1.4]},call:"Paganini\u2019s cannon",rest:.5,text:{title:"The Cannon",by:"Bartolomeo Giuseppe Guarneri, Cremona, 1743",lines:["Nicol\xF2 Paganini called it his cannon, because it was so loud.","It was probably given to him in Livorno in 1802. He left it to Genoa, the city where he was born."],note:"Ours is a model."}},{id:"tursi.sivori",what:{thing:[7.5,5.2],y:1.45,size:[1.1,1.4]},call:"Its twin",text:{title:"The copy",by:"Jean-Baptiste Vuillaume, Paris",lines:["In 1833 Paganini took the Cannon to Vuillaume in Paris for repair. Vuillaume mended it, and made a copy.","Paganini sold the copy to his pupil Camillo Sivori. After Sivori died, his heirs gave it to Genoa. So the two are together again."],note:"Ours is a model."}}]},{room:"hall",title:"Where the city says welcome",lines:["Weddings, guests, speeches: this hall is still at work."],exhibits:[{id:"tursi.hall",what:{vault:[19.3,14.5,2]},call:"The ceiling of the great hall",text:{title:"The great hall",by:"after 1820",lines:["For two hundred and fifty years this vault was white. Then the kings of Savoy took the house and had it painted in grey and gold.","Since the middle of the 1800s it has belonged to the city."],note:"The pictures on this ceiling are ours."}}]},{room:"r1",title:"The mayor\u2019s room",lines:["On most days this door is closed."]}]},{house:7,access:"imagined",title:"A quarrel on the ceiling",line:"Three ceilings by Bernardo Strozzi. The largest lay hidden for almost three hundred years.",today:"Private, but open on some days of the year: the painted rooms and the garden.",rooms:[{room:"ante",title:"Soldiers",lines:["These soldiers were here before Strozzi came."],exhibits:[{id:"lomellino.soldiers",what:{vault:[11.6,14.2,2]},call:"Seven half-moons of soldiers",text:{title:"Soldiers",by:"1590s",lines:["Seven half-moons full of men with pikes. They are a generation older than the rooms on the street.","A visitor waited here, and had time to count them."],note:Ie}}]},{room:"hall",title:"The New World",lines:["Nobody alive in 1893 could see this. The ceiling lay hidden above another one."],exhibits:[{id:"lomellino.newworld",what:{vault:[10.2,6.7,2]},call:"The New World",text:{title:"Faith lands in the New World",by:"Bernardo Strozzi, 1623 to 1625",lines:["A man with an instrument for reading the stars helps Faith out of a boat. She holds up a golden cup.","Round them are the people who already lived there, at work, hunting and fishing. Some of the scenes are cruel.","A false ceiling hid all of it from the 1700s. In 2004 somebody looked through a small hole, and there it was."],note:"Ours is painted anew. The arrangement is our own."}}]},{room:"l1",title:"The unfinished vault",lines:["Look for the garland. It stops."],exhibits:[{id:"lomellino.astrology",what:{vault:[3,4.1,2]},call:"The garland that stops",text:{title:"Astrology",by:"Bernardo Strozzi, 1625",lines:["A winged woman with a globe of the sky, and an eagle at her feet.","Round her runs a white garland that was never finished. In November 1625 painter and owner were quarrelling over money and time.","Go to 1625: there he is, on the boards, painting it."],note:"The quarrel is recorded. The arrangement of the picture is our own."}}]},{room:"r1",title:"The ship",lines:["Genoa, at the helm."],exhibits:[{id:"lomellino.ship",what:{vault:[18.2,4.1,2]},call:"The woman at the helm",text:{title:"The ship",by:"Bernardo Strozzi, 1623 to 1625",lines:["A woman steers, and a sea creature carries the white and red flag of Genoa.","The records say the owner had the paintings on two ceilings scraped off. Strozzi had to paint them again at his own cost."],note:"Ours is painted anew. The arrangement is our own."}}]}]},{house:5,access:"imagined",title:"Alexander, again and again",line:"A family that liked to see itself beside great conquerors.",today:"",rooms:[{room:"atr",title:"Under the stars",lines:["Eagles on green: the family Spinola."],exhibits:[{id:"spinola5.stars",what:{vault:[12.4,3.4,0]},call:"A battle among the stars",text:{title:"Gherardo Spinola fights the Florentines",by:"the Calvi family",lines:["An ancestor wins a battle, inside a ring of stars: the twelve signs of the sky.","It hangs in the entrance, where every guest had to walk under it."],note:Ie}}]},{room:"hall",title:"The queen and the conqueror",lines:["The garden and its columns are painted on a flat wall."],exhibits:[{id:"spinola5.amazons",what:{vault:[15,15.5,2]},call:"Alexander meets the Amazons",text:{title:"Alexander and the queen of the Amazons",by:"Andrea Semino",lines:["She has ridden for weeks to see whether he is as great as people say.","Two leaders, two crowds, and not one weapon raised."],note:Ie}}]},{room:"gal",title:"After the battle",lines:["A ceiling about being merciful."],exhibits:[{id:"spinola5.darius",what:{vault:[15,21.6,2]},call:"The family of Darius",text:{title:"The family of Darius before Alexander",by:"Bernardo Castello, 1592",lines:["The king of Persia has lost, and his family kneels before the winner. Alexander lets them keep their rank.","It was a good picture to have above you when you asked somebody for a favour."],note:Ie}}]},{room:"sof",title:"The room of Sophonisba",lines:["Look for this house in the little ovals, with its garden climbing the hill."],exhibits:[{id:"spinola5.caesar",what:{vault:[5.8,7.6,2]},call:"A queen, and a lost garden",text:{title:"The room of Sophonisba",by:"Lazzaro Tavarone",lines:["The small ovals show the house itself, and a garden that climbed the hill behind it.","The garden went in the last century, when a tunnel was built. The ceiling remembers it."],note:Ie}}]},{room:"lep",title:"Antony and Octavian",lines:["Two friends, and then a war between them."],exhibits:[{id:"spinola5.antony",what:{vault:[25.4,5.1,2]},call:"A battle at sea",text:{title:"Antony and Octavian",by:"after the subject of Bernardo Castello",lines:["A family of sea traders looks up and sees ships."],note:"That the house told the story of Antony and Octavian is recorded. The scene in this room is our choice."}}]}]},{house:4,access:"imagined",title:"The golden house",line:"It begins white and small, and ends in a room made of gold.",today:"The Chamber of Commerce works here. You can visit the house on weekdays. A guide can show you the golden gallery.",rooms:[{room:"atr",title:"A thousand small things",lines:["Take your time. Something small sits in every corner of this vault."],exhibits:[{id:"tobia.leda",what:{vault:[16.4,3.4,0]},call:"A thousand small things on white",text:{title:"Leda, Juno, and a thousand small things",by:"Giovanni Battista Castello, called the Bergamasco, about 1560",lines:["Leda and the swan, Juno and her peacocks. Between them run masks, birds and ribbons on white.","Painters had found such walls in buried Roman houses. Everybody wanted them."],note:Ie}}]},{room:"mid",title:"Two stairs",lines:["Two stairs, left and right. Only one of them goes anywhere."]},{room:"dummy",title:"A false door",lines:["A false door. The stair is here because the other side has one."]},{room:"sal",title:"Parnassus",lines:["People still hold meetings under this."],exhibits:[{id:"tobia.parnassus",what:{vault:[14,19,2]},call:"The hill of the poets",text:{title:"Parnassus",by:"Giovanni Battista Castello, called the Bergamasco",lines:["Apollo with his lyre, the Muses and the winged horse. The scene is painted; the frame round it is stucco, shaped by hand before it dried."],note:"In ours the whole scene is stucco, white on blue."}}]},{room:"daph",title:"Three stories from Ovid",lines:["An office, with a girl turning into a tree above it."],exhibits:[{id:"tobia.daphne",what:{vault:[4.2,6.6,2]},call:"Daphne and two more",text:{title:"Daphne, Argus, Coronis",by:"Giovanni Battista Castello, called the Bergamasco",lines:["Daphne runs from Apollo and turns into a laurel tree. Mercury plays his pipe until all hundred eyes of Argus close.","And a bird tells Apollo what he would rather not have known."],note:Ie}}]},{room:"log",title:"The musicians",lines:["A loggia that plays, if you look long enough."],exhibits:[{id:"tobia.music",what:{vault:[13.8,5.8,2]},call:"A concert on the ceiling",text:{title:"Apollo and the musicians",by:"Giovanni Battista Castello, called the Bergamasco",lines:["Apollo, three Muses, and six players with lutes, pipes and viols.","We imagine the loggia open to the air, with real musicians playing here."],note:"The second line is our guess. Ours is painted anew."}}]},{room:"hall",title:"The hall",lines:["We found no record of this ceiling. The frames are ours."]},{room:"w1",title:"Dinner in a tent",lines:["The tent is only paint."],exhibits:[{id:"tobia.cupid",what:{vault:[4.1,19,2]},call:"Cupid and Psyche dine",text:{title:"Cupid and Psyche at table",by:"Giovanni Battista Castello, called the Bergamasco",lines:["After all her trials Psyche may sit down with the gods. Over them a painted tent keeps off a painted sun."],note:Ie}}]},{room:"gold",title:"The golden gallery",lines:["The last room of the house, and the last word in gold."],exhibits:[{id:"tobia.gold",what:{vault:[3.7,32,2]},call:"Venus pleads for her son",text:{title:"The golden gallery",by:"Lorenzo De Ferrari, 1743 to 1744",lines:["Venus asks the gods to help her son Aeneas. The four round pictures show the flight from Troy, Dido, the armour Venus gets for Aeneas, and the death of Turnus.","A bomb of November 1942 cracked this vault."],note:Ie}},{id:"tobia.table",what:{thing:[3.7,30.4],y:.8,size:[1.9,.9]},call:"The table with the sky in it",text:{title:"The table with the sky in it",by:"1740s",lines:["Look down at the table, and you find the ceiling. Its top is a mirror.","It saves the guest\u2019s neck, and doubles the gold."],note:"The table follows a description. Its shape is ours."}}]}]},{house:3,access:"imagined",title:"Giants, arrows and a far harbour",line:"Each floor of this house tells another story.",today:"It was opened to visitors for the Rolli Days of 2026.",rooms:[{room:"log",title:"Four marble faces",lines:["The master of the house and his wife, beside an emperor and a king."],exhibits:[{id:"lercari.romans",what:{vault:[15.3,2.6,2]},call:"Brave Romans",text:{title:"Brave Romans, and four busts",by:"the busts by Taddeo Carlone",lines:["On the vault: the Horatii and the Curiatii, Curtius, and Horatius at the bridge.","Below them in marble: Franco Lercari and his wife Antonia De Marini, with Charles the Fifth and Philip the Second. He chose his company well."],note:"Ours are made anew, after the subjects."}}]},{room:"hall1",title:"A mother\u2019s boast",lines:["Yellow walls, white ribs: so the photographs show this house. In which room is our guess."],exhibits:[{id:"lercari.niobe",what:{vault:[15.3,29.2,2]},call:"The children of Niobe",text:{title:"The children of Niobe",by:"1500s",lines:["Niobe boasted that she had more children than the mother of Apollo and Diana. So the two gods take their bows.","A strange thing to hang over a dinner. It was meant as advice: do not boast."],note:"Ours is painted anew. The second line is our reading."}}]},{room:"r1",title:"A story from the Bible",lines:["The Calvi brothers painted such rooms here. Which story was where is our guess."]},{room:"r2",title:"The judgement of Solomon",lines:["Two mothers, one child, and a king with a sword."],exhibits:[{id:"lercari.solomon",what:{vault:[26.3,12.2,2]},call:"The wise king",text:{title:"The judgement of Solomon",by:"after the manner of the Calvi family",lines:["Two women say that the child is theirs. The king offers to cut it in two, and watches who cries out."],note:"The Calvi painted stories from the Bible in this house. This one is our guess."}}]},{room:"r3",title:"David plays",lines:["He had his stories in this house."],exhibits:[{id:"lercari.david",what:{vault:[26.3,18.6,2]},call:"David and his harp",text:{title:"David plays the harp",by:"after the manner of the Calvi family",lines:["The king is ill with anger, and only the boy with the harp can calm him."],note:"Scenes from the life of David were painted in this house. Which room they were in is our guess."}}]},{room:"r4",title:"Water from the rock",lines:["Moses strikes the rock. This story is our guess."]},{room:"stl2",title:"The giants on the stairs",lines:["The giants wanted to climb into heaven. Jupiter says no."]},{room:"hall2",title:"A harbour on the Black Sea",lines:["Genoa had houses a very long way from home."],exhibits:[{id:"lercari.trebizond",what:{vault:[15.3,29.2,2]},call:"The warehouse at Trebizond",text:{title:"The Genoese build at Trebizond",by:"Luca Cambiaso",lines:["Masons, ropes and stones, on the shore of the Black Sea. It is a picture of a building site, and its owner was proud of it.","Round it sit the forefathers of the Lercari and keep an eye on the work."],note:Ie}}]}]},{house:1,access:"imagined",title:"All the gods at dinner",line:"Psyche marries, and the whole of heaven is invited.",today:"The guided walks of the Rolli Days stopped here in 2026.",rooms:[{room:"atr",title:"Two generals",lines:["How should a winner behave? Two answers."],exhibits:[{id:"agostino.scipio",what:{vault:[10.2,3.6,0]},call:"Alexander, and Scipio",text:{title:"Alexander and his horse, Scipio and his prisoner",by:"the brothers Semino",lines:["Alexander tames a horse that nobody could ride. Scipio captures a city, and sets a young woman free to marry the man she loves."],note:Ie}}]},{room:"hall",title:"The wedding of Psyche",lines:["The grey columns and the landscapes are painted on a flat wall."],exhibits:[{id:"agostino.psyche",what:{vault:[12.4,9.8,2]},call:"The wedding of Psyche",text:{title:"The wedding of Cupid and Psyche",by:"the brothers Semino",lines:["Everybody who is anybody in heaven has come to dinner.","On each wall one half-moon tells what went before. Walk round once, and then look up.","Later a learned club met under it. It called itself the Academy of the Sleeping."],note:Ie}}]},{room:"l1",title:"The Sabine women",lines:["The villas by the sea were painted later."],exhibits:[{id:"agostino.sabines",what:{vault:[3.4,6.5,2]},call:"The Sabine women",text:{title:"The Sabine women",by:"the brothers Semino",lines:["The first Romans carry off the daughters of their neighbours. Years later the same women step between the two armies and end the war.","Five pictures, with Love in the middle."],note:Ie}}]},{room:"r1",title:"A quiet room",lines:["We found no record of this room. It stays plain."]},{room:"g1",title:"A quiet room",lines:["We found no record of this room. It stays plain."]},{room:"g2",title:"A quiet room",lines:["We found no record of this room. It stays plain."]}]},{house:2,access:"imagined",title:"Peace burns the weapons",line:"White figures, a painted sky, and a fire that is good news.",today:"",rooms:[{room:"atr",title:"The bridge",lines:["One man against an army."],exhibits:[{id:"pantaleo.horatius",what:{vault:[9.6,3.4,0]},call:"Horatius on the bridge",text:{title:"Horatius and Curtius",by:"1500s",lines:["Horatius holds the bridge alone while his friends break it down behind him. Curtius rides into a burning pit, so that Rome may live."],note:Kc}}]},{room:"hall",title:"Peace burns the weapons",lines:["The white figures stand out from the wall. Walk along them and the light changes."],exhibits:[{id:"pantaleo.peace",what:{vault:[12.1,7.2,2]},call:"The fire on the ceiling",text:{title:"Peace burns the weapons",by:"Domenico Piola, with Paolo Brozzi",lines:["In our picture Peace holds a torch to a heap of armour, and a new Augustus looks on.","Two men shared the work. Piola painted the people and the sky. Brozzi painted the stone, and there is no stone."],note:Ie}},{id:"pantaleo.stucco",what:{thing:[16.9,2.9],y:2.4,size:[1.3,2.6],from:[13.9,3.3]},call:"The white figures",text:{title:"The white figures",by:"stucco",lines:["Lime, sand and marble dust, built up by hand on the wall and smoothed while it was wet.","It costs less than marble, and no crane is needed."],note:"That the hall has such figures is known from photographs. What they show, and the gold, is our guess."}}]},{room:"l1",title:"Coriolanus",lines:["A mother against an army."],exhibits:[{id:"pantaleo.coriolanus",what:{vault:[3.2,4.9,2]},call:"A mother stops a war",text:{title:"The mother of Coriolanus",by:"after the subject of Giovanni Battista Carlone",lines:["He was thrown out of Rome, and comes back with an army. His mother walks out to meet him, and he turns round."],note:Ie}}]},{room:"r1",title:"The Sibyl",lines:["An emperor looks up."],exhibits:[{id:"pantaleo.sibyl",what:{vault:[20.3,7,2]},call:"A greater king",text:{title:"The Sibyl and Augustus",by:"after the subject of Domenico Piola",lines:["Augustus asks whether anybody will ever be greater than he is. The Sibyl points at the sky: a mother with a child."],note:Ie}}]}]},{house:6,access:"imagined",title:"Standing up to an emperor",line:"The family Spinola tells its own story.",today:"",rooms:[{room:"atr",title:"Acre",lines:["A harbour in the Holy Land, in the year 1104."],exhibits:[{id:"doria6.acre",what:{vault:[13.4,3.6,0]},call:"The Genoese take Acre",text:{title:"The Genoese take Acre",by:"1500s",lines:["Ships from Genoa and a town with strong walls. Guido Spinola leads, or so his family had it painted."],note:"The subject is recorded upstairs in this house. That it was here is our guess."}}]},{room:"hall",title:"Before the emperor",lines:["The white flags and drums above the fireplace were added in the 1700s."],exhibits:[{id:"doria6.barbarossa",what:{vault:[15.9,8,2]},call:"Two men and an emperor",text:{title:"Oberto Spinola and Caffaro before Barbarossa",by:"Andrea Semino",lines:["The emperor wants obedience and money. The two men from Genoa have come to explain why not.","Caffaro also wrote the first chronicle of the city."],note:"We painted our own version of the same scene. The brown hangings are ours."}}]},{room:"l1",title:"Phaethon",lines:["The gold and white round him came in the 1700s."],exhibits:[{id:"doria6.phaethon",what:{vault:[5.7,8,2]},call:"The boy who fell",text:{title:"The fall of Phaethon",by:"Luca Cambiaso",lines:["He asked his father for the horses of the sun, for one day.","In number 18 Phaethon was still asking, on a ceiling that is lost. Here you see why his father should have said no."],note:Ie}}]},{room:"r1",title:"The loves of the gods",lines:["Five stories, and not one of them goes well."],exhibits:[{id:"doria6.loves",what:{vault:[26.8,5.3,2]},call:"Five love stories",text:{title:"Five love stories of the gods",by:"1500s",lines:["They were painted for a small room, for people who knew all the stories and liked to guess them."],note:"They are recorded for a small room of this house. Which one is our guess."}}]}]},{house:8,access:"imagined",title:"One house, two cousins",line:"Two doors, two halls, one wall between them.",today:"",rooms:[{room:"atr",title:"The tower",lines:["Two cousins built matching homes behind one front."],exhibits:[{id:"spinola8.embriaco",what:{vault:[8,3.2,0]},call:"A tower on wheels",text:{title:"Guglielmo Embriaco before Jerusalem",by:"Lazzaro Tavarone",lines:["The Genoese took their ships apart and built a tower from the wood, and rolled it up to the walls.","So the story goes, and every child in Genoa knew it."],note:Ie}}]},{room:"atrm",title:"The tower, again",lines:["The other door. We have told the same story here."]},{room:"hall",title:"A doge to the rescue",lines:["This hall was painted in 1624, one year before the year in which you can visit Strozzi."],exhibits:[{id:"spinola8.doge",what:{vault:[10.9,5.7,2]},call:"A doge frees the Pope",text:{title:"The doge frees the Pope at Nocera",by:"Lazzaro Tavarone, 1624",lines:["In 1385 a doge of the Adorno family sends ships for a Pope who is shut up in a castle."],note:"On the real ceiling the doge welcomes the Pope to Genoa. We have chosen our own scenes."}}]},{room:"hallm",title:"The other half",lines:["This half was done anew in a later century. The pattern is our guess."]},{room:"salm",title:"What the ships brought home",lines:["Ashes, and a green bowl."],exhibits:[{id:"spinola8.ashes",what:{vault:[17.7,20.3,2]},call:"What the ships brought home",text:{title:"The ashes and the green bowl",by:"Lazzaro Tavarone",lines:["The ships bring home the ashes of John the Baptist, and a green bowl that people took for one great emerald.","Both are still shown in the cathedral."],note:"The ashes and the green bowl were painted in the same hall as the siege of Jerusalem. We have given them a room of their own."}}]},{room:"sal",title:"Ships and a shore",lines:["We found no record of this room."]},{room:"sal1",title:"A quiet room",lines:["We found no record of this room."]},{room:"sal1m",title:"The other half",lines:["This half was done anew in a later century. The pattern is our guess."]}]},{house:12,access:"imagined",title:"The hall that came back",line:"One room, lost in 1942 and rebuilt here.",today:"",rooms:[{room:"atr",title:"The oval hall",lines:["An oval hall of 1771 to 1773, by Charles de Wailly and Emanuele Andrea Tagliafichi."]},{room:"hall",title:"The Hall of the Sun",lines:["This room is no longer there. What you see is built from a drawing."],exhibits:[{id:"baldassarre.sun",what:{vault:[11.2,9.8,2]},call:"The Hall of the Sun",text:{title:"The Hall of the Sun",by:"Charles de Wailly and Emanuele Andrea Tagliafichi, 1770s",lines:["Mirrors, columns and gold, set so that the room seems to have no end.","Bombs destroyed it in 1942. A museum can do this too: show what is missing."],note:"We followed de Wailly\u2019s drawing of the long wall. The picture of the sun and the colours are our guess."}},{id:"baldassarre.mirror",what:{thing:[11.2,10.9],y:2.6,size:[2.6,3.4],from:[11.2,6.6]},call:"The room without an end",text:{title:"The room without an end",by:"1770s",lines:["Two mirrors look at each other, and between them the columns go on and on.","Count how many rooms you can see. Only one of them was ever built."],note:"After the same drawing."}}]},{room:"l1",title:"A quiet room",lines:["We found no record of this room."]}]},{house:14,access:"imagined",title:"Gate and court",line:"Only the gate and the court are built here.",today:"Only the gate and the court are built here. The inside is not known to us.",rooms:[]}]};var jr=s=>$i.houses.flatMap(e=>e.rooms).flatMap(e=>e.exhibits??[]).find(e=>e.id===s),Qr={year:1893,houses:[{house:18,rooms:[{room:"a2",exhibits:[jr("rosso.a2.rider"),jr("rosso.a2.paolina")]}]}]};var Zc={1893:Qr,2026:$i},Jc=(s,e)=>[{do:"walk.to"},{do:"panel.open",text:`${s.id}@${e}`},...s.what.vault?[]:[{do:"light.to",target:"self",level:1.6,over:.8}],...s.sound?[{do:"sound.play",clip:s.sound,if:{unseen:"self"}}]:[],...s.more??[],{do:"remember",fact:"seen"}],$c=[],jc={},Qc={},e1={},ea={},t1={};for(let[s,e]of Object.entries(Zc))for(let t of e.houses){e1[s+"."+t.house]=t,+s==2026&&t.today&&(t1[t.house]=t.today);for(let n of t.rooms){n.lines&&(Qc[`${s}.${t.house}.${n.room}`]=n);for(let i of n.exhibits??[])jc[`${i.id}@${s}`]=i.text,+s==2026&&i.what.vault&&(ea[t.house+"."+n.room]??=[]).push(["lectern",...i.what.vault,.62,.46]),$c.push({id:i.id,house:t.house,room:n.room,what:i.what,years:[+s],call:i.call,...i.rest?{rest:i.rest}:{},on:{press:Jc(i,s)}})}}var ie=(s,e,t,n,i,r,o={})=>({id:s,k:e,r:t,y:n,h:i,v:r,...o}),$=(s,e,t,n,i=1.4,r=2.7,o=0,h={})=>({k:s,x:e,d:t,a:n,w:i,h:r,n:o,...h}),n1=(s,e)=>({L:[s[0],s[1],1,0,s[2]-s[0],s[3]-s[1]],R:[s[2],s[1],-1,0,s[2]-s[0],s[3]-s[1]],F:[s[0],s[1],0,1,s[3]-s[1],s[2]-s[0]],B:[s[0],s[3],0,-1,s[3]-s[1],s[2]-s[0]]})[e],na=(s,e)=>{let[t,n,i,r,o,h]=n1(s,e);return{A:o,B:h,seg:(d,c,m,w)=>i?[t+Math.min(i*d,i*m),n+c,t+Math.max(i*d,i*m),n+w]:[t+c,n+Math.min(r*d,r*m),t+w,n+Math.max(r*d,r*m)],in:i?i>0?"+x":"-x":r>0?"+d":"-d",out:i?i>0?"-x":"+x":r>0?"-d":"+d",side:"+"+(i?"d":"x"),anti:"-"+(i?"d":"x")}},Jn=(s,e,t,n,i,r=0,o={})=>{let h=na(e,t),d=h.B/2,c=(n+i)/2,m=r?d:0,w=r?0:d;return{k:s,y0:n,y1:i,r:e,segs:[[...h.seg(0,m,h.A-d,m+d),h.in,n,c],[...h.seg(h.A-d,0,h.A,h.B),0,c,c],[...h.seg(0,w,h.A-d,w+d),h.out,c,i]],...o}},pn=(s,e,t,n,i,r,o=0,h={})=>{let d=na(e,t),c=d.A-r,m=d.B-2*r,w=2*c+m,E=p=>n+(i-n)*p/w,I=(p,a)=>o?[d.B-a,d.B-p]:[p,a],[L,_]=I(0,r),[R,x]=I(r,d.B-r),[y,P]=I(d.B-r,d.B);return{k:s,y0:n,y1:i,r:e,segs:[[...d.seg(0,L,c,_),d.in,n,E(c)],[...d.seg(c,L,d.A,_),0,E(c),E(c)],[...d.seg(c,R,d.A,x),o?d.anti:d.side,E(c),E(c+m)],[...d.seg(c,y,d.A,P),0,E(c+m),E(c+m)],[...d.seg(0,y,c,P),d.out,E(c+m),i]],...h}},Ze="#d8c6a0",$e="#d9b9a0",Ge="#e4dccb",It="#cfd2c8",ji="#b8c0c4",ta="#8a2f2a",mt="#6f8068",hr=(s,e)=>s.map(t=>{let n={...t};return n.r&&(n.r=[e-t.r[2],t.r[1],e-t.r[0],t.r[3]]),n.x!==void 0&&(n.x=e-t.x),n.segs&&(n.segs=t.segs.map(i=>[e-i[2],i[1],e-i[0],i[3],i[4]==="+x"?"-x":i[4]==="-x"?"+x":i[4],i[5],i[6]])),n.id&&(n.id=t.id+"m"),n}),Un={rooms:[ie("atr",0,[6.3,.9,13.7,7.1],.15,4.2,"l",{fl:8,fb:[[0,.24,7,"#2e2e32"]],cl:Ze,sc:"battle",note:"The First Crusade: Guglielmo Embriaco and the Genoese. The subject is known, the picture is ours."}),ie("pas",0,[9.9,7.7,13.7,12.9],.15,3.7,"x",{fl:0,cl:Ze}),ie("sal",0,[6.3,13.5,13.7,21.7],.15,4,"l",{fl:3,cl:$e,sc:"coast",pic:1,ext:"B",fur:"table"}),ie("gar",0,[1,23.5,13.7,37.5],.12,3.4,"o",{garden:1}),ie("hall",1,[4.9,.9,13.7,7.1],6.75,7.9,"c",{fl:11,fb:[[0,.3,7,"#b4aa98"]],fl0:1,fb0:[[0,.34,4,"#6a6a6c"]],hi:[11.9,12.8],cl:Ge,sc:"king",ext:"F",pic:2,fur:"hall"}),ie("land",1,[9.9,7.7,13.7,12.9],6.75,3.6,"x",{fl:0,cl:Ze}),ie("sal1",1,[6.3,13.5,13.7,21.7],6.75,4.2,"c",{fl:3,cl:mt,sc:"summer",pic:1,ext:"B",fur:"sit"})],doors:[$(0,10,.45,"x",2,3.7,1,{main:1}),$(0,11.8,7.4,"x",2.3,3.3,1),$(0,9.6,9,"d",2,3.1,1),$(1,9.6,11.6,"d",1.8,2.8),$(0,11.8,13.2,"x",1.6,2.8),$(0,10,22.6,"x",1.8,2.9,1),$(1,11.8,7.4,"x",1.5,2.8),$(1,11.8,13.2,"x",1.5,2.8)],stairs:[Jn(0,[.9,7.7,9.3,12.9],"R",.15,6.75)]},qe=[{n:1,up:1,X:26,Z:4.9,W:24.7,D:28.6,H:16.2,b:1,wing:[0,28.6,6,37.4],name:"Palazzo Agostino Pallavicini",later:"later Cambiaso",text:"Agostino Pallavicini bought the first plot in 1558. Bernardino Cantone directed the work.",cls:"On the lists of 1576, 1588, 1599, 1614 and 1664.",own:1,priv:1,plan:"1622",rooms:[ie("atr",0,[8.2,.9,16.6,11.2],.15,4.7,"l",{fl:0,cl:Ze,sc:"king",note:"Stories of Alexander and Scipio, by the brothers Semino. The pictures you see here are ours, on the same subjects."}),ie("g1",0,[.9,.9,7.6,10.4],.15,4.3,"l",{fl:1,cl:Ge,sc:"trophy",ext:"F",fur:"store"}),ie("g2",0,[17.2,.9,23.8,10.4],.15,4.3,"l",{fl:1,cl:Ge,sc:"grotesque",ext:"F",fur:"desk"}),ie("hall",1,[6.6,.9,18.2,11.2],7.2,8.5,"c",{fl:6,fb:[[0,.3,7,"#b9b2a4"],[.3,.46,7,"#2e2e32"],[.46,.78,7,"#b9b2a4"],[.78,.86,7,"#2e2e32"]],fl0:1,fb0:[[0,.34,4,"#6a6a6c"]],hi:[12.3,13.25],cl:$e,sc:"banquet",ext:"F",pic:2,fur:"hall",note:"The wedding banquet of Psyche, painted by the brothers Semino on the vault of the great hall."}),ie("l1",1,[.9,.9,6,10.4],7.2,4.4,"c",{fl:3,cl:mt,sc:"sabines",ext:"FL",fur:"bed",note:"The rape of the Sabines. The villas on the walls were painted later."}),ie("r1",1,[18.8,.9,23.8,10.4],7.2,4.4,"c",{fl:1,cl:It,sc:"coast",ext:"FR",pic:1,fur:"sit"})],courts:[{k:0,o:[6.2,11.9,18.6,27.8],v:[8.9,17,16.3,23.2],nx:3,nd:2,y:.15,h:5.6,up:7.2,uh:4.6,cl:Ze,fl:0}],doors:[$(0,12.4,.45,"x",2.2,3.9,1,{main:1}),$(0,12.4,11.55,"x",7.8,4.5,3),$(0,7.9,5.5,"d",1.3,2.5),$(0,16.9,5.5,"d",1.3,2.5),$(0,5.9,13.05,"d",1.8,3.1,1),$(1,5.9,22.95,"d",1.8,3,1),$(1,12.4,11.55,"x",1.6,3),$(1,6.3,5,"d",1.3,2.7),$(1,18.5,5,"d",1.3,2.7)],stairs:[pn(0,[.9,12,5.6,24],"R",.15,7.2,2.1)]},{n:2,up:0,X:1.3,Z:-4.8,W:23.6,D:22.8,H:17,b:1.3,name:"Palazzo Pantaleo Spinola",later:"later Gambaro",text:"Begun in 1558 for Pantaleo Spinola by Bernardo Spazio, and finished by Giovan Pietro Orsolino. The two statues over the door are Prudence and Vigilance.",cls:"On the Rolli lists.",own:1,priv:1,plan:"1622",rooms:[ie("atr",0,[6.5,.9,17.1,8.6],.15,4.7,"l",{fl:0,cl:Ze,sc:"sabines",note:"Roman stories, by Giovanni Battista Carlone, came here in the 1600s."}),ie("hall",1,[6.2,.9,17.4,8.6],7,8.9,"c",{fl:11,fb:[[0,.28,7,"#4a4a4e"]],fl0:11,fb0:[[0,.28,4,"#6a6a6c"]],hi:[12.2,13.35],cl:Ge,sc:"muses",ext:"F",pic:2,fur:"hall"}),ie("l1",1,[.9,.9,5.6,8.6],7,4.3,"c",{fl:1,cl:mt,sc:"sky",ext:"FL",fur:"bed"}),ie("r1",1,[18,.9,22.7,8.6],7,4.3,"c",{fl:1,cl:$e,sc:"autumn",ext:"FR",pic:1,fur:"sit"})],courts:[{k:0,o:[6.5,9.2,17.1,21.9],v:[6.5,12,17.1,21.9],nx:3,nd:3,y:.15,h:5.4,up:7,uh:4.4,cl:Ze,fl:2,oct:1,niche:1}],doors:[$(0,11.8,.45,"x",2.2,3.9,1,{main:1}),$(0,11.8,8.9,"x",8.4,4.5,3),$(0,6.15,20.6,"d",1.8,3.1,1),$(1,6.15,10.5,"d",1.6,2.9,1),$(1,11.8,8.9,"x",1.6,2.9),$(1,5.9,4.7,"d",1.3,2.7),$(1,17.7,4.7,"d",1.3,2.7)],stairs:[pn(0,[.9,9.4,5.8,21.7],"R",.15,7,2.2,1)]},{n:3,up:1,X:58.5,Z:5,W:29.1,D:45,H:17.4,b:2.35,name:"Palazzo Franco Lercari",later:"later Parodi",text:"Built from 1571 for Franco Lercari. One enters almost at once into the court. The two stone men at the door have cut noses: they tell the revenge of Megollo Lercari.",cls:"In 1576 one of only three houses fit for a pope, an emperor or a king.",priv:1,own:1,plan:"1622",rooms:[ie("rear",0,[10.4,23.9,19.2,37],.15,4.7,"x",{fl:0,cl:Ze,bay:[3,4],ext:"B"}),ie("stl",1,[10.4,31.4,19.2,37],6.6,3.9,"l",{fl:0,cl:Ze,sc:"giants",ext:"B",note:"The landing of the first great floor."}),ie("hall1",1,[8.4,20.2,22.2,30.6],6.6,5.9,"l",{fl:10,fb:[[0,.34,7,"#8a3f34"]],cl:$e,sc:"king",pic:3,ext:"F",fur:"hall",note:"Apollo and Diana shoot the children of Niobe. Luca Cambiaso painted the story in this house."}),ie("r4",1,[22.8,20.6,28.2,30.6],6.6,4,"c",{fl:1,cl:mt,sc:"winter",ext:"R",fur:"bed"}),ie("r3",1,[22.8,14.2,28.2,20],6.6,4,"c",{fl:1,cl:It,sc:"autumn",ext:"R",pic:1}),ie("r2",1,[22.8,7.6,28.2,13.6],6.6,4,"c",{fl:1,cl:Ge,sc:"sky",ext:"R",fur:"sit",pic:1}),ie("r1",1,[22.8,.9,28.2,7],6.6,4,"c",{fl:1,cl:$e,sc:"grotesque",ext:"FR",fur:"desk"}),ie("log",1,[8.4,.9,22.2,4],6.6,4.5,"x",{fl:0,cl:Ze,bay:[5,1],loggia:1}),ie("stl2",2,[10.4,31.4,19.2,37],13,3.6,"x",{fl:0,cl:Ze,ext:"B",note:"Jupiter throws down the giants. Ottavio Semino painted it on this floor."}),ie("hall2",2,[8.4,20.2,22.2,30.6],13,4.6,"c",{fl:3,fb:[[0,.3,7,"#b4aa98"],[.3,.44,7,"#4a6a68"]],cl:Ge,sc:"trebizond",pic:1,ext:"F",fur:"hall",note:"The building of the Genoese warehouse at Trebizond, by Luca Cambiaso."})],courts:[{k:0,o:[4,.9,24.8,23.2],v:[7.1,4.6,21.5,19.4],nx:5,nd:5,y:.15,h:5.2,cl:Ze,fl:4}],doors:[$(0,14.3,.45,"x",2.1,3.8,1,{main:1}),$(0,14.8,23.55,"x",8,4.5,3),$(0,10.2,32.8,"d",2.1,3.1,1),$(1,10.2,35.6,"d",1.9,2.9,1),$(1,10.2,32.8,"d",1.9,2.9,1),$(2,10.2,35.6,"d",1.9,2.9,1),$(1,14.8,31,"x",1.7,2.9),$(2,14.8,31,"x",1.7,2.9),$(1,22.5,25.6,"d",1.3,2.35),$(1,25.5,20.3,"x",1.3,2.35),$(1,25.5,13.9,"x",1.3,2.35),$(1,25.5,7.3,"x",1.3,2.35),$(1,22.5,2.5,"d",1.3,2.35)],stairs:[Jn(0,[1.4,31.4,10,37],"R",.15,6.6),Jn(1,[1.4,31.4,10,37],"R",6.6,13)]},{n:4,up:0,X:30.1,Z:-5.05,W:28,D:21.3,H:16.4,b:1.12,name:"Palazzo Tobia Pallavicino",later:"later Carrega, then Cataldi",text:"Built from 1558 to 1561 by the painter and architect Giovanni Battista Castello, il Bergamasco. Today it is the Chamber of Commerce.",cls:"On the Rolli lists.",plan:"1622",own:1,rooms:[ie("atr",0,[8.1,.9,19.9,8],.15,4.9,"l",{fl:0,cl:Ge,sc:"leda",sc2:"juno",pale:"#efe6d2",note:"Leda and Juno, in two octagons, as in the vault of Castello."}),ie("mid",0,[12.3,8.6,16,11],.15,4.2,"x",{fl:0,cl:Ge}),ie("dummy",0,[1.1,8.6,2.9,11],4.7,2.6,"x",{fl:0,cl:Ge}),ie("sal",0,[8.1,11.6,19.9,20.4],.15,4.7,"l",{fl:3,cl:It,sc:"sky",ext:"B",pic:1,fur:"sit"}),ie("gar",0,[7.5,22.2,27,33.4],.12,3.4,"o",{garden:1}),ie("daph",0,[.9,.9,7.5,8],.15,4.4,"l",{fl:1,cl:$e,sc:"juno",ext:"F",fur:"table",note:"Rooms with the stories of Ovid: Daphne, Mercury and Argus, Apollo and Coronis."}),ie("log",1,[8.1,.9,19.9,7.2],7.4,4.8,"l",{fl:0,cl:Ge,sc:"muses",ext:"F",pale:"#efe6d2",fur:"busts",note:"Apollo and the Muses, over the loggia on the street."}),ie("ante",1,[20.5,.9,23.9,7.2],7.4,4,"x",{fl:0,cl:Ge}),ie("cor",1,[12.3,7.8,16,11],7.4,3.8,"x",{fl:0,cl:Ge}),ie("hall",1,[7.9,11.6,20.1,20.4],7.4,5.2,"c",{fl:3,cl:$e,sc:"banquet",ext:"B",pic:2,fur:"hall"}),ie("w1",1,[.9,11.6,7.3,20.4],7.4,4.4,"c",{fl:5,cl:It,sc:"spring",ext:"L",pic:3,fur:"sit"}),ie("gold",1,[1,21.9,6.4,33.4],7.4,4.2,"c",{fl:5,cl:"#e8dfc8",sc:"aeneas",ext:"RB",gold:1,b:6.1,note:"The golden gallery, 1734 to 1744. Lorenzo De Ferrari designed it all: stucco, mirrors and the stories of Aeneas."})],doors:[$(0,14,.45,"x",2.2,4,1,{main:1}),$(0,14.1,8.3,"x",3,3.9,1),$(0,16.35,9.8,"d",2.1,3.4,1),$(0,11.95,9.8,"d",2.1,3.4,1),$(0,14.1,11.3,"x",1.7,3),$(0,14.1,21.3,"x",1.9,3.1,1),$(0,7.8,4.4,"d",1.3,2.6),$(1,24.2,2.3,"d",1.6,2.8),$(1,20.2,2.3,"d",1.8,2.9),$(1,14.1,7.5,"x",1.7,2.9),$(1,14.1,11.3,"x",1.7,2.9),$(1,7.6,16,"d",1.4,2.7),$(1,3.8,21.15,"x",1.4,2.7,0,{b:6.1})],stairs:[{k:0,y0:.15,y1:7.4,r:[16.7,.9,27.1,11],segs:[[16.7,8.6,24.5,11,"+x",.15,4.5],[24.5,8.6,27.1,11,0,4.5,4.5],[24.5,3.7,27.1,8.6,"-d",4.5,7.4],[24.5,.9,27.1,3.7,0,7.4,7.4]]},{k:0,y0:.15,y1:4.7,blind:1,r:[2.9,8.6,11.6,11],segs:[[2.9,8.6,11.6,11,"-x",.15,4.7]]}],wing:[0,21.3,7,34.4,13.6,6]},{n:5,up:1,X:92.6,Z:5.2,W:30,D:52,H:18.6,b:1.55,name:"Palazzo Angelo Giovanni Spinola",later:"",text:"Begun in 1558 for Angelo Giovanni Spinola by Giovanni Ponzello. The whole front was painted with heroes, Caesars and victories. A little of the paint can still be seen.",cls:"On the Rolli lists.",priv:1,own:1,plan:"1818",rooms:[ie("atr",0,[8.9,.9,21.1,12],.15,5,"l",{fl:0,cl:$e,sc:"battle",note:"Gherardo Spinola fights the Florentines, by Lazzaro Calvi and his brother."}),ie("pas",0,[13.1,12.6,16.9,17.4],.15,4,"b",{fl:0,cl:$e}),ie("por",0,[8.9,18,21.1,23],.15,5,"x",{fl:0,cl:$e,bay:[3,1]}),ie("crt",0,[9.2,23.6,21.4,45],.12,18.2,"o",{fl:4,cl:"#d9bd94",facade:1}),ie("nym",0,[9.2,45.6,21.4,50.6],.15,5,"x",{fl:2,cl:Ze,bay:[3,1],niche:"B"}),ie("lan",0,[1.6,18,8.3,22],.15,4.8,"x",{fl:0,cl:$e,bay:[2,1]}),ie("lan1",1,[1.6,18,8.3,22],7.5,4.2,"x",{fl:0,cl:$e,bay:[2,1]}),ie("gal",1,[8.9,18,21.1,23],7.5,4.4,"l",{fl:0,cl:Ge,sc:"grotesque",ext:"B",fur:"busts",pale:"#efe6d2"}),ie("hall",1,[8.9,.9,21.1,16.9],7.5,7,"c",{fl:3,fb:[[0,.4,7,"#b4aa98"],[.4,.58,7,"#b8863c"],[.58,.66,7,"#7a3a30"]],cl:$e,sc:"king",ext:"F",fur:"hall",note:"Alexander the Great meets the queen of the Amazons, by Andrea Semino. The painted columns are ours."}),ie("sof",1,[1,.9,8.2,9],7.5,4.8,"c",{fl:1,cl:mt,sc:"garden",ext:"FL",pic:1,fur:"sit",note:"The room of Sophonisba, by Lazzaro Tavarone. It shows this house and its lost garden."}),ie("lep",1,[21.8,.9,29,9],7.5,4.8,"c",{fl:1,cl:It,sc:"battle",ext:"FR",pic:1,fur:"bed"})],doors:[$(0,15,.45,"x",2.3,4.1,1,{main:1}),$(0,15,12.3,"x",2.6,3.7,1),$(0,15,17.7,"x",2.6,3.7,1),$(0,15.1,23.3,"x",11.4,4.7,3),$(0,15.3,45.3,"x",11.4,4.7,3),$(0,8.6,20,"d",2,3.5,1),$(0,6.6,22.3,"x",2.4,3.4,1),$(1,3.15,22.3,"x",2.4,3.2,1),$(1,8.6,20,"d",1.6,2.9),$(1,15,17.45,"x",1.8,3.1),$(1,8.55,5,"d"),$(1,21.45,5,"d")],stairs:[Jn(0,[1.4,22.6,8.4,35.6],"F",.15,7.5,1)]},{n:6,up:0,X:61.7,Z:-4.8,W:31.2,D:23.4,H:13.9,b:1.75,name:"Palazzo Giovanni Battista Spinola",later:"later Doria",text:"Begun about 1563 by Bernardino Cantone and the Bergamasco. French bombs damaged it in May 1684. It was given a taller front.",cls:"On the Rolli lists.",own:1,priv:1,plan:"1622",rooms:[ie("atr",0,[11.7,.9,19.5,9.4],.15,4.5,"l",{fl:0,cl:Ze,sc:"grotesque"}),ie("gar",0,[1.5,24.3,29.7,44],.12,3.4,"o",{garden:2,niche:"B"}),ie("hall",1,[8.5,.9,22.7,9.4],6.9,6.6,"c",{fl:3,fb:[[0,.36,7,"#b4aa98"],[.36,.5,7,"#7a3a30"]],fl0:1,fb0:[[0,.34,4,"#6a6a6c"]],cl:$e,sc:"king",ext:"F",pic:2,fur:"hall",note:"Oberto Spinola before the emperor Barbarossa, by Andrea Semino."}),ie("l1",1,[.9,.9,7.8,9.4],6.9,4.3,"c",{fl:1,cl:It,sc:"phaethon",ext:"FL",fur:"sit",note:"The fall of Phaethon, by Luca Cambiaso."}),ie("r1",1,[23.4,.9,30.3,9.4],6.9,4.3,"c",{fl:1,cl:mt,sc:"sky",ext:"FR",pic:2,fur:"bed"})],courts:[{k:0,o:[8.9,10,22.3,22.5],v:[11.6,12.7,19.6,19.8],nx:3,nd:3,y:.15,h:5.1,up:6.9,uh:4.4,cl:"#d2b880",fl:9,well:1}],doors:[$(0,15.6,.45,"x",2.2,3.8,1,{main:1}),$(0,15.6,9.7,"x",6.6,4.2,3),$(0,8.55,11.15,"d",1.9,3.1,1),$(1,8.55,21.2,"d",1.9,2.9,1),$(0,15.6,23.4,"x",7.4,4.2,3),$(1,15.6,9.7,"x",1.7,2.9),$(1,8.15,5,"d"),$(1,23.05,5,"d")],stairs:[pn(0,[.9,10,8.2,22.3],"R",.15,6.9,2.3)]},{n:7,up:1,X:117.6,Z:5.05,W:21.5,D:62.5,Dx:34.95,H:19.2,b:1.95,name:"Palazzo Nicolosio Lomellino",later:"later Podest\xE0",text:"Built in the 1560s for Nicolosio Lomellino. Marcello Sparzo covered the front with white stucco: winged figures, garlands and arms on pale blue.",cls:"On the Rolli lists.",plan:"1622",own:1,rooms:[ie("atr",0,[6.3,.9,15.2,7.4],.15,5.1,"oval",{fl:4,cl:ji,note:"The oval hall, white stucco on blue, by Marcello Sparzo."}),ie("pas",0,[6.3,8,15.2,15.6],.15,4.2,"x",{fl:4,cl:"#d8d4c8",bay:[3,2]}),ie("por",0,[6.3,16.2,15.2,19.4],.15,4.6,"x",{fl:4,cl:"#d8d4c8",bay:[3,1]}),ie("crt",0,[6.3,20,15.2,27.4],.12,18.8,"o",{fl:4,cl:ji,facade:2,e:5.33}),ie("crt",0,[6.3,20,15.2,33.8],.12,18.8,"o",{fl:2,cl:ji,facade:2,nym:1,b:5.33,note:"Two tritons hold up scrolls in the grotto at the end. Domenico Parodi made it in the 1700s."}),ie("hall",1,[5.65,.9,15.85,8.1],6.75,5.2,"l",{fl:1,cl:"#dcd2bc",ext:"F",e:5.33,note:"The New World, by Bernardo Strozzi, painted in 1623 to 1625."}),ie("hall",1,[5.65,.9,13.35,8.1],6.75,5.2,"l",{fl:3,cl:"#d8cdb4",ext:"F",b:5.33,note:"The New World, by Bernardo Strozzi."}),ie("str",1,[13.85,.9,15.85,8.1],6.75,3.9,"c",{fl:3,cl:"#d2cabb",ext:"F",b:5.33,own0:1}),ie("l1",1,[.8,.9,5.2,5.5],6.75,4.9,"l",{fl:1,cl:"#d8cfba",ext:"FL",note:"Astrology. Strozzi never finished this vault: the white garland is only drawn."}),ie("cab",1,[.8,5.95,5.2,7.6],6.75,3.4,"b",{fl:1,cl:"#d8cfba"}),ie("r1",1,[16.3,.9,20.7,5.5],6.75,4.9,"l",{fl:1,cl:"#d8cfba",ext:"FR",note:"A woman at the helm of a ship, and tritons with the flag of Genoa, by Bernardo Strozzi."}),ie("r2",1,[16.3,6,20.7,11.2],6.75,4.4,"c",{fl:1,cl:"#d8cfba",ext:"R",own0:1}),ie("ante",1,[6.3,8.7,15.2,15.6],6.75,4.9,"l",{fl:1,cl:"#dcd4c0",note:"Soldiers, in seven half-moons, painted in the 1590s."}),ie("log",1,[6.3,16.2,15.2,19.4],6.75,4.2,"x",{fl:4,cl:ji,bay:[3,1],open:1}),ie("ter",1,[15.8,16.2,20.4,34.6],6.75,3,"o",{fl:4,cl:Ze,rail:"L"}),ie("upg",1,[1,35.2,20.4,62],6.75,3.4,"o",{garden:3,own0:2,cl:"#8f8a78",note:"The garden on the hill, a storey above the street."})],doors:[$(0,10.75,.45,"x",2.1,3.9,1,{main:1}),$(0,10.75,7.7,"x",2.6,3.6,1),$(0,10.75,15.9,"x",2.6,3.6,1),$(0,10.75,19.7,"x",8.2,4.4,3),$(0,5.95,9.15,"d",1.9,3.1,1),$(1,5.95,18.25,"d",1.8,2.9,1),$(1,10.75,8.4,"x",1.6,2.9),$(1,10.75,15.9,"x",1.8,2.9,1),$(1,15.5,17.8,"d",1.5,2.7),$(1,18.1,34.9,"x",3,2.8,1),$(1,5.42,3.1,"d",1.15,2.45),$(1,3.4,5.72,"x",1.1,2.3),$(1,16.07,3.1,"d",1.15,2.45),$(1,13.6,3.1,"d",1.15,2.45,0,{b:5.33}),$(1,18.5,5.75,"x",1.15,2.4)],stairs:[pn(0,[.9,8,5.6,19.4],"R",.15,6.75,2.3)]},{n:8,up:0,X:96.1,Z:-4.65,W:29.1,D:22.6,H:17,b:2.85,name:"Palazzo Lazzaro and Giacomo Spinola",later:"this half later Saluzzo",text:"Begun in 1583. One front, but two houses, made alike for two cousins of the Spinola family.",cls:"On the Rolli lists.",own:1,priv:1,plan:"1622",rooms:[...Un.rooms,...hr(Un.rooms,29.1).map(s=>s.id==="hallm"?{...s,fl:12,fb:[[0,.34,5]],note:"Doge Antoniotto Adorno frees Pope Urban VI, besieged at Nocera in 1385. Lazzaro Tavarone painted this story here in 1624."}:{...s,note:s.k?s.note:void 0})],doors:[...Un.doors,...hr(Un.doors,29.1).map(s=>s.main?{...s,main:2}:s)],stairs:[...Un.stairs,...hr(Un.stairs,29.1)],second:{n:10,name:"Palazzo Lazzaro and Giacomo Spinola",later:"this half later Cattaneo Adorno",text:"The other half of the same building. The Adorno family came in 1609.",cls:"On the Rolli lists."}},{n:9,up:1,X:193.2,Z:5,W:38.5,D:62,H:20,b:2.1,name:"Palazzo Nicol\xF2 Grimaldi",later:"later Doria Tursi",text:"The largest house in the street. Nicol\xF2 Grimaldi, called the Monarch for his many titles, had it begun in 1565 by Domenico and Giovanni Ponzello. The town hall since the 1800s.",cls:"In 1576 one of only three houses fit for a pope, an emperor or a king.",plan:"1818",own:1,rooms:[ie("atr",0,[11.85,.9,26.75,20.7],.15,7.6,"l",{fl:0,cl:Ge,rise:1.6}),ie("ante",1,[11.5,16.7,27.1,20.7],9.2,4.6,"x",{fl:0,cl:Ge,bay:[4,1],ext:"B"}),ie("hall",1,[11.5,.9,27.1,16.1],9.2,7,"c",{fl:3,cl:Ge,ext:"F"}),ie("pag",1,[1,.9,10.8,9],9.2,4.8,"c",{fl:5,cl:Ge,ext:"FL"}),ie("r1",1,[27.8,.9,37.5,9],9.2,4.8,"c",{fl:3,cl:mt,ext:"FR"})],courts:[{k:0,o:[8.1,21.3,30.5,51.5],v:[12.8,25.5,25.8,47.5],nx:3,nd:5,y:2.7,h:5.7,up:9.2,uh:5,cl:"#d98f6a",fl:4}],doors:[$(0,19.3,.45,"x",2.6,4.9,1,{main:1}),$(0,19.3,21,"x",3.9,4.35,1,{y:2.7}),$(0,14.33,21,"x",3.9,4.35,1,{y:2.7,see:1}),$(0,24.27,21,"x",3.9,4.35,1,{y:2.7,see:1}),$(0,19.3,51.8,"x",4.6,4.7,1),$(1,9.15,51.8,"x",2.2,3.3,1),$(1,29.45,51.8,"x",2.2,3.3,1),$(1,19.3,21,"x",1.8,3.2),$(1,19.3,16.4,"x",1.8,3.2),$(1,11.15,5,"d",1.5,2.45),$(1,27.45,5,"d",1.5,2.45)],stairs:[{k:0,y0:.15,y1:2.7,inroom:"atr",r:[16.8,12.1,21.8,20.7],flat:1,segs:[[16.8,12.1,21.8,20.7,"+d",.15,2.7]]},{k:0,y0:2.7,y1:9.2,r:[7.9,52.1,30.7,59.7],niche:1,segs:[[16.9,52.1,21.7,56.9,"+d",2.7,5.6],[16.9,56.9,21.7,59.7,0,5.6,5.6],[10.4,56.9,16.9,59.7,"-x",5.6,9.2],[7.9,56.9,10.4,59.7,0,9.2,9.2],[7.9,52.1,10.4,56.9,0,9.2,9.2],[21.7,56.9,28.2,59.7,"+x",5.6,9.2],[28.2,56.9,30.7,59.7,0,9.2,9.2],[28.2,52.1,30.7,56.9,0,9.2,9.2]]}]},{n:11,up:1,X:254.7,Z:5.15,W:26.3,D:40.5,H:21.4,b:-9,fb:5.5,name:"Palazzo Luca Grimaldi",later:"the White Palace, Palazzo Bianco",text:"Older than the street: Luca Grimaldi built here between 1530 and 1540, with the entrance on another side. In 1711 Maria Durazzo Brignole Sale had it remade, with a door on the street. The Duchess of Galliera left it to the city.",cls:"On the Rolli lists.",plan:"1818",open:6.25,own:1,rooms:[ie("atr",0,[9,.9,17.6,15.2],.15,6.6,"l",{fl:0,cl:Ge,rise:1.5}),ie("hall",1,[7.6,.9,18.8,15.2],9,5.6,"c",{fl:5,cl:Ge,sc:"sky",ext:"F",pic:3,fur:"hall",note:"The subjects hang here. The paint is ours."}),ie("l1",1,[.9,.9,7,15.2],9,4.8,"c",{fl:5,cl:It,ext:"FL",pic:3}),ie("r1",1,[19.4,.9,25.4,15.2],9,4.8,"c",{fl:5,cl:mt,ext:"FR",pic:3,fur:"bench"})],courts:[{k:0,o:[6.2,15.8,20.4,39.6],v:[8.9,21.4,17.7,34],nx:3,nd:4,y:2.6,h:5.5,up:9,uh:4.6,cl:Ge,fl:0}],doors:[$(0,13.3,.45,"x",2.5,4.6,1,{main:1}),$(0,13.3,15.5,"x",2.7,4.2,1,{y:2.6}),$(0,5.9,17.1,"d",1.9,3.1,1),$(1,5.9,28.9,"d",1.9,3,1),$(1,13.3,15.5,"x",1.7,3),$(1,7.3,8,"d"),$(1,19.1,8,"d")],stairs:[{k:0,y0:.15,y1:2.6,inroom:"atr",r:[11.9,9.6,14.7,15.2],flat:1,segs:[[11.9,9.6,14.7,15.2,"+d",.15,2.6]]},pn(0,[.9,16,5.6,30],"R",2.6,9,2.2)]},{n:12,up:0,X:131.1,Z:-4.75,W:22.3,D:16.9,H:16.8,b:2.05,wing:[14.6,16.9,22.3,33],name:"Palazzo Baldassarre Lomellini",later:"later Serra, then Campanella",text:"Begun in 1562 by Giovanni Ponzello. In the 1770s Charles de Wailly and Emanuele Andrea Tagliafichi made the oval hall and the Hall of the Sun. Bombs burned the Hall of the Sun in 1942.",cls:"On the Rolli lists.",own:1,priv:1,plan:"1622 and 1818",rooms:[ie("atr",0,[7.2,.9,15.1,11.2],.15,4.7,"l",{fl:0,cl:Ze,sc:"trophy",oval:6.3}),ie("lob",0,[15.8,.9,21.4,2.8],.15,4,"b",{fl:0,cl:Ze}),ie("bac",0,[.9,11.8,14,16],.15,4.5,"x",{fl:0,cl:Ze,bay:[3,1]}),ie("gar",0,[1,17.8,13.8,31],.12,3.4,"o",{garden:1}),ie("lob1",1,[16.1,.9,21.4,2.8],7.2,3.6,"b",{fl:0,cl:Ze,ext:"F"}),ie("hall",1,[6.6,.9,15.7,11.2],7.2,9.1,"c",{fl:12,fb:[[0,.42,5]],fl0:1,fu:6.3,fb0:[[0,.34,4,"#6a6a6c"]],hi:[12.4,13.75],cl:$e,sc:"aeneas",ext:"F",sun:[6.3,7.58],pic:2,fur:"hall",note:"Before 1773 the stories of Aeneas. Then the Hall of the Sun, all mirrors and gold, until the bombs of 1942."}),ie("l1",1,[.9,.9,6,11.2],7.2,4.4,"c",{fl:1,cl:mt,sc:"sabines",ext:"FL",fur:"sit",pic:1})],doors:[$(0,11.15,.45,"x",2.1,3.8,1,{main:1}),$(0,15.45,1.95,"d",1.5,3),$(0,17.2,3.1,"x",2.2,3.1,1),$(1,20,3.1,"x",2.2,2.9,1),$(1,15.9,1.95,"d",1.3,2.7),$(0,11.15,11.5,"x",2,3.3,1),$(0,7.4,16.9,"x",8.4,4,3),$(1,6.3,10.15,"d",1.3,2.7)],stairs:[Jn(0,[15.8,3.4,21.4,15.4],"F",.15,7.2)]},{n:14,up:0,X:156.3,Z:-4.6,W:36.9,D:31,H:12.4,b:5.35,name:"Palazzo delle Torrette",later:"numbers 14 and 16",text:"Not one of the Rolli palaces. Giacomo Viano built it from 1716 for the Doria family, to give their great palace opposite a fine front to look at.",cls:"",priv:1,plan:"",plate:14,rooms:[ie("pas",0,[15,.9,21.9,8],.15,4.4,"l",{fl:4,cl:"#e2d2a0"}),ie("crt",0,[10.4,8.6,26.5,20],.12,12,"o",{fl:4,cl:"#e2c88a",facade:1})],doors:[$(0,18.45,.45,"x",3.4,4.6,1,{main:1}),$(0,18.45,8.3,"x",3.4,4.2,1)],stairs:[]},{n:18,up:0,X:194.8,Z:-4.5,W:26.2,D:33,H:23.2,b:4.1,name:"Palazzo Rodolfo and Francesco Brignole Sale",later:"the Red Palace, Palazzo Rosso",text:"The last great house of the street, built from 1671 to 1677 by Pietro Antonio Corradi for two brothers, with a noble floor for each. Maria Brignole Sale gave it to the city in 1874.",cls:"Too young for the Rolli lists.",plan:"1818",own:1,rooms:[ie("atr",0,[8.6,.9,17.7,13],.15,5,"x",{fl:0,cl:Ge,bay:[3,4]}),ie("hall1",1,[7.4,.9,18.8,13],7.6,5.2,"c",{fl:3,cl:Ge,sc:"sky",ext:"F",pic:3,fur:"hall"}),ie("a1",1,[.9,.9,6.8,7],7.6,4.6,"c",{fl:5,cl:mt,ext:"FL",pic:3,sc:"grotesque"}),ie("b1",1,[.9,7.6,6.8,13.2],7.6,4.6,"c",{fl:5,cl:$e,ext:"L",pic:3}),ie("c1",1,[.9,13.8,4.7,21],7.6,4.6,"c",{fl:5,cl:It,ext:"L",pic:3}),ie("d1",1,[.9,21.6,4.7,29.4],7.6,4.6,"c",{fl:5,cl:ta,ext:"L",pic:3}),ie("e1",1,[19.4,.9,25.3,7],7.6,4.6,"c",{fl:5,cl:mt,ext:"FR",pic:3,fur:"sit"}),ie("f1",1,[19.4,7.6,25.3,13.4],7.6,4.6,"c",{fl:5,cl:It,ext:"R",pic:3}),ie("hall2",2,[7.4,.9,18.8,13],15.2,4.9,"c",{fl:0,cl:$e,sc:"phaethon",ext:"F",pic:3,fur:"hall",note:"The fall of Phaethon, by Gregorio De Ferrari. It was lost in the war."}),ie("a2",2,[.9,.9,6.8,7],15.2,4.4,"c",{fl:3,cl:mt,sc:"spring",ext:"FL",gild:1,note:"Spring, by Gregorio De Ferrari."}),ie("b2",2,[.9,7.6,6.8,13.2],15.2,4.4,"c",{fl:3,cl:$e,sc:"summer",ext:"L",gild:1,note:"Summer, by Gregorio De Ferrari."}),ie("c2",2,[.9,13.8,4.7,21],15.2,4.4,"c",{fl:3,cl:It,sc:"autumn",ext:"L",gild:1,note:"Autumn, by Domenico Piola."}),ie("d2",2,[.9,21.6,4.7,29.4],15.2,4.4,"c",{fl:3,cl:ta,sc:"winter",ext:"L",gild:1,note:"Winter, by Domenico Piola."}),ie("e2",2,[19.4,.9,25.3,7],15.2,4.4,"c",{fl:5,cl:Ge,sc:"ruins",ext:"FR",persp:"B",pers:"ruins",note:"Painted ruins with Diana and Endymion, by Paolo Gerolamo Piola."}),ie("f2",2,[19.4,7.6,25.3,13.4],15.2,4.4,"c",{fl:5,cl:mt,sc:"muses",ext:"R",pic:1,fur:"bed",note:"The liberal arts, by Giovanni Andrea Carlone."})],courts:[{k:0,o:[5.4,13.6,20.8,30],v:[8.6,17.2,17.7,26.2],nx:3,nd:3,y:.15,h:5.9,up:7.6,uh:5,up2:15.2,uh2:4.6,cl:"#c8573c",fl:4}],doors:[$(0,13.15,.45,"x",2.4,4.4,1,{main:1}),$(0,13.15,13.3,"x",8.6,4.9,3),$(0,21.1,15.1,"d",1.9,3.2,1),$(1,21.1,28.3,"d",1.9,3,1),$(1,21.1,15.1,"d",1.9,3,1),$(2,21.1,28.3,"d",1.9,3,1),...[1,2].flatMap(s=>[$(s,13.15,13.3,"x",1.7,2.9),$(s,7.1,4,"d"),$(s,3.8,7.3,"x"),$(s,2.8,13.5,"x"),$(s,2.8,21.3,"x"),$(s,5.05,25.6,"d",1.3),$(s,19.1,4,"d"),$(s,22.4,7.3,"x")])],stairs:[pn(0,[21.4,14,25.3,29.4],"L",.15,7.6,2.2),pn(1,[21.4,14,25.3,29.4],"L",7.6,15.2,2.2)]}];for(let s of qe)if([1,2,3,5,6,8,12].includes(s.n)){for(let e of s.doors)if(e.k>0&&e.w<2&&e.h<3.05&&e.h>2.2){let t=e.a==="x",n=s.rooms.filter(i=>i.k===e.k&&"cl".includes(i.v)&&(t?e.x>i.r[0]&&e.x<i.r[2]&&Math.min(Math.abs(e.d-i.r[1]),Math.abs(e.d-i.r[3]))<1:e.d>i.r[1]&&e.d<i.r[3]&&Math.min(Math.abs(e.x-i.r[0]),Math.abs(e.x-i.r[2]))<1));n.length&&(e.h=Math.max(2.2,Math.min(e.h,Math.min(...n.map(i=>i.h))*.64-.4)))}}var Dt=(s,e,t)=>s.up?[s.X-e,s.Z+t]:[s.X+e,s.Z-t];var ia=s=>{let e=s.fb??s.b,t=[e+.03,e+s.H/20+.05];return{rope:t,mast:[t[0]-.13,t[1]+.13]}},sa=.5,ra=s=>{let e=s.up?s.X-s.W:s.X,t=s.doors.filter(i=>i.main).map(i=>Dt(s,i.x,0)[0]),n=i=>{let r=e+s.W*i;return r-1.9<e+.5?-9:Math.min(...t.map(o=>Math.min(Math.abs(r-1.9-o),Math.abs(r+.2-o)+.6)),9)};return e+s.W*[.78,.72,.84,.66,.9,.94,.58,.5,.42,.35,.28].reduce((i,r)=>n(i)>=2.3||n(i)>=n(r)?i:r)},dp=qe.flatMap(s=>s.doors.filter(e=>e.main).map(e=>{let t=e.main===2?{...s,...s.second}:s,[n,i]=Dt(s,e.x,-1.5);return{p:s,n:t.n,x:n,z:i,b:s.up?90:-90,w:e.w,h:e.h,dx:e.x,q:t,open:s.open??s.b+.8}}));var he=F.stone,Re=F.plaster,Te="#ddd6c8",kn="#4e5458",jt="#40543f",Qi="#8b8f8c";function Qt(s,e=1){let t=$r(s),n=Jr(s,[]),i=(P,p,a,l,u,g,M,v=he,T)=>s.box([P,p,a],[l,u,g],M,v,T),r=(P,p,a,l,u,g,M=[],v=.5,T=Re,f=0,S=[.8,.55],A=1)=>{let C=M.filter(N=>N[2]>P&&N[0]<p&&N[3]>a&&N[1]<l),b=(N,k,z)=>Math.min(z,Math.max(k,N)),D=[...new Set([P,p,...C.flatMap(N=>[b(N[0],P,p),b(N[2],P,p)])])].sort((N,k)=>N-k),U=[...new Set([a,l,a+.5,l-.6,...C.flatMap(N=>[b(N[1],a,l),b(N[3],a,l)])])].filter(N=>N>=a&&N<=l).sort((N,k)=>N-k),O=N=>N<=a+.01?S[0]:N>=l-.01?S[1]:1;for(let N=0;N<D.length-1;N++)for(let k=0;k<U.length-1;k++){let z=D[N],V=D[N+1],H=U[k],K=U[k+1];if(V-z<.002||K-H<.002)continue;let j=(z+V)/2,B=(H+K)/2;C.some(q=>j>q[0]&&j<q[2]&&B>q[1]&&B<q[3])||s.quad([[z,H,u],[V,H,u],[V,K,u],[z,K,u]],[0,0,A],g,T,[O(H),O(H),O(K),O(K)],v,f)}},o=(P,p,a,l,u,g,M,{w:v=1.05,h:T=.46,out:f=.07,style:S="flat"}={})=>{let A=Math.max(1,Math.round((l-a)/T)),C=(l-a)/A;for(let b=0;b<A;b++){let D=a+b*C,U=D+C,O=[[P,p]];for(let N of M)N[3]>D+.04&&N[1]<U-.04&&(O=O.flatMap(([k,z])=>N[2]<=k||N[0]>=z?[[k,z]]:[[k,N[0]],[N[2],z]].filter(V=>V[1]-V[0]>.1)));for(let[N,k]of O){let z=Math.max(1,Math.round((k-N)/v)),V=(k-N)/z,H=b%2&&z>1?V/2:0;for(let K=0;K<z+(H?1:0);K++){let j=Math.max(N,N+K*V-H)+.012,B=Math.min(k,N+(K+1)*V-H)-.012;if(B-j<.06)continue;let q=D+.012,Q=U-.012,W=G(j,D,u),X=u+f;if(S==="diamond"&&B-j>.25){let te=(j+B)/2,ee=(q+Q)/2,re=u+f*(1.15+.85*W),oe=[[[j,q,u],[B,q,u],[te,ee,re],[te,ee,re],[0,-.55,.8]],[[B,q,u],[B,Q,u],[te,ee,re],[te,ee,re],[.5,0,.85]],[[B,Q,u],[j,Q,u],[te,ee,re],[te,ee,re],[0,.55,.8]],[[j,Q,u],[j,q,u],[te,ee,re],[te,ee,re],[-.5,0,.85]]];for(let ye of oe)s.quad(ye.slice(0,4),ye[4],g,he,[.7,.7,1,1],W)}else s.quad([[j+.03,q+.03,X],[B-.03,q+.03,X],[B-.03,Q-.03,X],[j+.03,Q-.03,X]],[0,0,1],g,he,[1,1,1,1],W),s.quad([[j,q,u],[B,q,u],[B-.03,q+.03,X],[j+.03,q+.03,X]],[0,-.8,.6],g,he,[.5,.5,.9,.9],W),s.quad([[j+.03,Q-.03,X],[B-.03,Q-.03,X],[B,Q,u],[j,Q,u]],[0,.8,.6],g,he,[1,1,.6,.6],W),s.quad([[j,q,u],[j+.03,q+.03,X],[j+.03,Q-.03,X],[j,Q,u]],[-.8,0,.6],g,he,[.5,.9,.9,.5],W),s.quad([[B-.03,q+.03,X],[B,q,u],[B,Q,u],[B-.03,Q-.03,X]],[.8,0,.6],g,he,[.9,.5,.5,.9],W)}}}},h=(P,p,a,l,u,g,M={})=>{let v=a;for(let[T,f]of u)i((P+p)/2,v+T/2,l+f/2,p-P+(M.turn??1)*f*2,T,f,g,he,{ao:[1,.55],skip:"-z",seed:M.seed??.4,aux:M.aux??0}),v+=T;return v},d=(P,p,a,l,u,g=he,M=1,v=8,T=0)=>{let f=[];for(let S=0;S<=5;S++){let A=Math.PI*S/5;f.push([-Math.cos(A)*l*M,Math.max(.002,Math.sin(A)*l)])}t.turn(P,p,a,f,u,g,v)},c=(P,p,a,l,u,g,{h:M=p*.19,out:v=.24,br:T=0,t:f=.09}={})=>{h(P-p/2,P+p/2,a,l,[[.07,v*.5],[.06,v]],g),a+=.13;let S=u==="seg"||u==="arch",A=S?10:2,C=b=>{let D=b/A*2-1;return[P+D*p/2,a+(S?(1-D*D)*M*1.02:(1-Math.abs(D))*M)]};for(let b=0;b<A;b++){let D=C(b),U=C(b+1),O=(b+.5)/A*2-1;if(T&&Math.abs(O)<(S?.3:0))continue;s.quad([[D[0],a,l+.03],[U[0],a,l+.03],[U[0],U[1],l+.03],[D[0],D[1],l+.03]],[0,0,1],g,he,[.6,.6,.45,.45],.3);let N=Math.hypot(U[0]-D[0],U[1]-D[1]),k=[(D[0]+U[0])/2,(D[1]+U[1])/2];for(let[z,V]of[[0,v],[1,v*1.18]])i(k[0],k[1]+f*(.5+z*.8),l+V/2,N*(T&&!S?.72:1)+.03,f*.8,V,g,he,{rot:[0,0,Math.atan2(U[1]-D[1],U[0]-D[0])],ao:[1,.6],skip:"-z"})}},m=(P,p,a,l,u,g,M)=>{i(P,p-l*.28,a+g*.36,u,l*.5,g*.72,M,he,{ao:[1,.5]}),i(P,p-l*.72,a+g*.2,u*.8,l*.42,g*.4,M,he,{ao:[.8,.5]}),s.rod([P-u/2-.01,p-l*.16,a+g*.72],[P+u/2+.01,p-l*.16,a+g*.72],l*.15,M,he,8)},w=(P,p,a,l,u,g,M="ion",{out:v=.13,fl:T=0,cap:f=g,aux:S=0}={})=>{let A=a-p,C=u*.62,b=u*.42;i(P,p+b/2,l+v*.68,u*1.28,b,v*1.36,g,he,{ao:[1,.6],skip:"-z",aux:S}),i(P,p+b+.03,l+v*.6,u*1.12,.06,v*1.2,g,he,{skip:"-z",aux:S});let D=p+b+.06,U=a-C;if(M==="band"){let O=Math.max(3,Math.round((U-D)/.55));for(let N=0;N<O;N++)i(P,D+(N+.5)*(U-D)/O,l+v*(N%2?.5:.72),u*(N%2?1:1.18),(U-D)/O-.02,v*(N%2?1:1.44),g,he,{skip:"-z",seed:G(P,N),aux:S})}else if(i(P,(D+U)/2,l+v/2,u,U-D,v,g,he,{skip:"-z",seed:G(P,p),aux:S}),T)for(let O=0;O<T;O++)i(P+(O-(T-1)/2)*u*.86/T,(D+U)/2,l+v+.012,u*.42/T,U-D-.2,.03,g,he,{skip:"-z-y+y",seed:.7,aux:S});if(i(P,U+.03,l+v*.62,u*1.1,.05,v*1.24,f,he,{skip:"-z",aux:S}),M==="ion"){i(P,U+C*.42,l+v*.6,u*1.02,C*.5,v*1.2,f,he,{skip:"-z",aux:S});for(let O of[-1,1])s.rod([P+O*u*.52,U+C*.42,l],[P+O*u*.52,U+C*.42,l+v*1.55],C*.3,f,he,9)}else if(M==="cor")for(let O=0;O<2;O++)for(let N=-1;N<=1;N++)i(P+N*u*.36,U+C*(.28+O*.34),l+v*(1.05+O*.2),u*.3,C*.36,.07,f,he,{rot:[.35,0,0],aux:S});else i(P,U+C*.45,l+v*.62,u*1.16,C*.28,v*1.3,f,he,{skip:"-z",aux:S});i(P,a-C*.12,l+v*.72,u*1.34,C*.24,v*1.5,f,he,{skip:"-z",ao:[1,.6],aux:S})},E=Zr(s,e),{mask:I,shield:L,statue:_,garland:R,bust:x}=E;return{A:t,K:n,B:i,wall:r,blocks:o,mould:h,ball:d,gable:c,scroll:m,pilaster:w,mask:I,shield:L,statue:_,garland:R,bust:x,grille:([P,p,a,l],u,g=.16)=>{let M=Math.round((a-P)/.15);for(let v=1;v<M;v++){let T=P+(a-P)*v/M;s.rod([T,p,u],[T,p+.15,u+g],.012,"#26231f",F.metal,4),s.rod([T,p+.15,u+g],[T,l,u+g*.5],.012,"#26231f",F.metal,4)}for(let v=p+.45;v<l;v+=.5)i((P+a)/2,v,u+g*.8,a-P,.035,.03,"#26231f",F.metal)},carve:E}}var aa={1:{n:7,base:[6.7,"flat","#aaa598","#8b877d"],wall:"#cfc9bb",tr:Te,fl:[{y:1.75,w:1.15,h:1.9,ped:"seg",gr:1,br:1},{y:4.9,w:1,h:.9,k:"m"},{y:8,w:1.3,h:2.7,ped:"tri",bal:1},{y:12.3,w:1.1,h:1,k:"m"}],ord:[7.2,14.7,.62,"dor"],key:6.72,door:{t:"col",ped:"arch",br:1},par:.9,mo:1,sh:jt},2:{n:5,xs:[2.7,8.1,11.8,15.5,20.9],wall:"#c99d4c",tr:"#cfc4ab",soc:1.1,fl:[{y:1.9,w:1.15,h:1.9,ped:"flat",gr:1},{y:5,w:1,h:.85,k:"m"},{y:7.7,w:1.3,h:2.7,ped:"flat"},{y:12.2,w:1.1,h:1.3,k:"m"}],edge:"heroes",bands:[6.6],door:{t:"arch",stat:1},par:.8,up:{b:6.3,h:4.6,glass:1},sh:jt},3:{n:7,xs:[2.1,5.7,10.5,14.55,18.6,23.4,27],base:[6.1,"diamond","#8f8676","#7c7466"],wall:"#d2a95a",tr:"#cfc7b4",fl:[{y:1.5,w:1.15,h:2.2,ped:"flat",gr:1},{y:7.5,w:1.25,h:2.5,ped:"tri",only:[0,6]}],logg:1,bands:[6.1,11.95],door:{t:"tel",ped:"tri"},par:0,sh:jt},4:{n:7,base:[6.7,"flat","#a88a78","#94796a"],wall:"#b8a08e",tr:Te,fl:[{y:1.7,w:1.15,h:2,ped:"seg",gr:1,br:1},{y:4.95,w:1,h:.85,k:"m"},{y:8,w:1.3,h:2.6,ped:"alt"},{y:12,w:1.1,h:.9,k:"m"},{y:14.7,w:.9,h:.55,k:"f"}],ord:[7.3,14.1,.72,"ion",5],bands:[6.75],balc:[7.35,2,6],door:{t:"col",ped:"tri",arms:1},par:.9,up:{b:5.75,h:4.9,win:1},mo:1,sh:Qi},5:{n:7,wall:"#cdb791",tr:"#b9ad95",soc:1.2,fl:[{y:1.9,w:1.2,h:2,gr:1,ped:"flat"},{y:5.1,w:1.05,h:.9,k:"m"},{y:8.3,w:1.4,h:2.8,ped:"flat"},{y:13.2,w:1.2,h:1.6,ped:"none"}],mural:[[1.2,6.5],[7.2,12.1],[12.5,16.8]],bands:[6.7,12.2],door:{t:"col",ped:"flat"},par:0,sh:jt,mo:1},6:{n:5,wall:"#cdb070",tr:Te,soc:1,fl:[{y:1.9,w:1.25,h:1.9,ped:"flat",gr:1},{y:4.7,w:1,h:.85,k:"m"},{y:7.6,w:1.4,h:2.7,ped:"flat"}],bands:[6.2],door:{t:"col",ped:"tri"},par:0,up:{b:5.15,h:6.4,win:2,pil:1},sh:jt},7:{n:5,wall:"#98a9b2",tr:"#e6e0d2",soc:1.1,stucco:1,fl:[{y:1.9,w:1.25,h:1.9,ped:"none",gr:1},{y:4.9,w:1.1,h:.9,k:"m"},{y:7.7,w:1.4,h:2.9,ped:"seg"},{y:13,w:1.25,h:1.9,ped:"none"}],bands:[6.4,12.2],door:{t:"lom"},par:0,mo:1,sh:Qi},8:{n:8,wall:"#a8a69d",tr:"#cac5b6",soc:1,rb:1,fl:[{y:1.8,w:1.2,h:1.9,ped:"flat",gr:1},{y:4.7,w:1.05,h:.9,k:"m"},{y:7.6,w:1.35,h:2.7,ped:"alt"},{y:11.9,w:1.1,h:1,k:"m"},{y:14.4,w:1,h:.9,k:"f"}],ord:[7.1,13.5,.6,"dor",4,"ends"],mural:[[7.2,11.4]],mg:1,bands:[6.5,13.6],door:{t:"rust",ped:"tri"},par:0,mo:1,sh:jt},9:{n:11,xs:[2.3,5.7,9.1,12.5,15.9,19.3,22.7,26.1,29.5,32.9,36.3],wall:"#b9a090",tr:Te,soc:1.4,panel:1,rb2:1,fl:[{y:2.6,w:1.45,h:2.9,ped:"flat",mask:1,gr:1},{y:6.5,w:1.2,h:1,k:"m"},{y:10.6,w:1.5,h:3.1,ped:"alt"},{y:15.3,w:1.2,h:1,k:"m",mask:1}],low:[1.5,8.5,.95,"band"],ord:[10,17.2,.95,"ion",5],pc:"#c99e8c",bands:[8.5],balz:9,door:{t:"col",ped:"arch",br:1,arms:1,stat:2},par:1,mo:2},11:{n:7,wall:"#dcb27a",tr:"#e6d6bc",soc:1.2,fl:[{y:2.3,w:1.4,h:2.6,ped:"flat",gr:1},{y:6.2,w:1.2,h:1.1,k:"m",rail:1},{y:9.9,w:1.5,h:3.1,ped:"seg"},{y:15.2,w:1.3,h:1.7,ped:"none"},{y:18.6,w:1.1,h:.9,k:"m"}],low:[1.2,8.2,.8,"band"],ord:[9,18,.8,"cor"],pc:"#e0c0a4",bands:[8.3,18.1],balc:[9.05,2,4],door:{t:"col",ped:"seg",shell:1},par:.9,mo:1,sh:jt},12:{n:5,xs:[2.6,7.4,11.15,14.9,19.7],wall:"#b5a892",tr:"#d6cdb9",base:[4.4,"flat","#9c9282","#857c6e"],stucco:2,fl:[{y:1.7,w:1.2,h:1.9,gr:1,ped:"none"},{y:4.9,w:1,h:.8,k:"m"},{y:8,w:1.35,h:2.7,ped:"alt"},{y:12.4,w:1.1,h:1.6,ped:"none"}],bands:[6.6,11.9],balc:[7.1,0,4,1],door:{t:"arch",ped:"arch",br:1,lie:1},par:0,alt:1,mo:1,sh:Qi},14:{n:11,wall:"#e3cb84",tr:"#d8945a",soc:1,fl:[{y:1.3,w:1.3,h:2.2,ped:"none",gr:1},{y:5.9,w:1.25,h:2.4,ped:"flat",rail:2},{y:9.7,w:1.1,h:1,k:"m"}],bands:[5],door:{t:"arch"},par:.9,sh:Qi},18:{n:7,wall:"#a3503c",tr:"#e2d3b6",soc:1.3,rb3:1,fl:[{y:2,w:1.4,h:2.5,ped:"flat",lion:1,gr:1},{y:5.5,w:1.1,h:.9,k:"m"},{y:8.3,w:1.45,h:3,ped:"alt"},{y:12.3,w:1.1,h:.9,k:"m"},{y:15.8,w:1.4,h:2.7,ped:"seg"},{y:19.6,w:1.1,h:1,k:"m"}],ord:[7.6,21.2,.8,"cor"],low:[1.3,6.9,.8,"dor"],pc:"#dcc7a2",bands:[7,14.5],balc:[7.65,2,4],bal2:[15.2,2,4],door:{t:"col",ped:"arch",br:1,lions:1},par:0,mo:2,sh:jt}},ur=aa;function oa(s,e){let t=Qt(s),{A:n,K:i,B:r}=t;for(let R of qe){let x=aa[R.n],{W:y,D:P,H:p}=R;s.at(R.X,0,R.Z,R.up?2:0,()=>o(R,x,y,P,p))}function o(R,x,y,P,p){P=R.Dx??P;let a=R.fb??R.b,l=(B=a,q=99,Q=null)=>s.when(B,q,9,Q),u=a+p/30+.06,g=R.n*.061,M=x.xs??Array.from({length:x.n},(B,q)=>y*(q+.5)/x.n),v=R.doors.filter(B=>B.main),T=y/x.n,f=[],S=[];l();let A=x.tr,C=x.pc??A;for(let B of v){let q=[B.x-B.w/2,0,B.x+B.w/2,B.h];S.push(q),f.push(()=>m(R,x,B,q))}x.fl.forEach((B,q)=>M.forEach((Q,W)=>{if(B.only&&!B.only.includes(W)||v.some(te=>Math.abs(Q-te.x)<te.w/2+(B.y<5.3?1.15:0)&&B.y<te.h+(B.y<5.3?2.2:.5)))return;let X=[Q-B.w/2,B.y,Q+B.w/2,B.y+B.h];S.push(X),f.push(()=>c(R,x,B,X,W,q))})),x.logg&&(S.push([8.3,6.7,20.8,11.9]),f.push(()=>{for(let X=0;X<5;X++){let te=8.3+2.5*(X+.5),ee=2.5/2-.17;n.fill(te-ee,te+ee,9.9,ee,11.9,0,.5,x.wall,Re,{n:12,seed:g,back:1,under:A}),n.ring(te,ee,9.9,ee,.2,0,[A],11,{key:1})}for(let X=0;X<=5;X++){let te=8.3+2.5*X;r(te,11.15,-.25,.34,1.5,.5,x.wall,Re,{seed:g}),X&&X<5?(n.column(te,7.6,-.25,2.35,.15,Te,10),r(te,7.15,-.25,.46,.9,.46,Te),r(te,9.92,-.25,.42,.12,.5,Te)):r(te,8.8,-.25,.34,4.2,.5,x.wall,Re,{seed:g})}for(let X=0;X<5;X++)n.rail(8.3+2.5*X+.23,8.3+2.5*(X+1)-.23,6.7,-.2,.9,Te,{post:9});for(let X=1;X<5;X++)t.ball(8.3+2.5*X,7.72,.02,0,Te);r((8.3+20.8)/2,6.68,-.25,20.8-8.3,.08,.5,Te)}));let b=S.filter(B=>B[3]-B[1]>0);t.wall(0,y,0,R.n===3?12.3:p,0,x.wall,b,g,Re,x.stucco===1?1:0),x.base&&t.wall(0,y,0,x.base[0],.014,x.base[3],b,g,he,0),R.n===3&&I(y,p,x,g,A);let D=B=>[B.x-B.w/2-.62,0,B.x+B.w/2+.62,B.h+.3],U=S.map(B=>[B[0]-.24,B[1]-.16,B[2]+.24,B[3]+.24]),O=v.map(D);if(x.base){let[B,q,Q,W]=x.base;t.blocks(0,y,1.15,B,0,Q,[...U,...O],{style:q,w:q==="diamond"?.62:1.1,h:q==="diamond"?.44:.47,out:.06}),t.blocks(0,y,0,1.1,0,W,[...O,...U],{w:1.5,h:.55,out:.13})}else{let B=x.soc??1;t.blocks(0,y,0,B,0,"#8a867c",[...O],{w:1.7,h:B/2,out:.09});for(let[q,Q]of h(0,y,O))t.mould(q,Q,B,0,[[.07,.12]],"#9a958a",{turn:0})}if(x.rb||x.rb2||x.rb3){let B=x.rb3?.5:.7;for(let q of[B,y-B])t.blocks(q-B,q+B,1.1,x.bands[0]-.1,0,x.rb3?C:x.rb2?x.pc:"#b5b1a6",[...U],{w:1.4,h:.5,out:.1})}if(x.panel){for(let B=0;B<M.length-1;B++);t.blocks(0,y,1.45,8.3,0,"#9da0a0",[...U,...O],{w:1.5,h:.62,out:.05})}let N=[...M.slice(0,-1).map((B,q)=>(B+M[q+1])/2)],k=[x.ord?.[2]*.75||.5,y-(x.ord?.[2]*.75||.5)],z=(B,q)=>{let[Q,W,X,te,ee,re]=B;for(let oe of re==="ends"?[...k,y/2]:[k[0],...N,k[1]])v.some(ye=>Math.abs(oe-ye.x)<ye.w/2+.75&&Q<ye.h)||t.pilaster(oe,Q,W,0,X,C,te,{fl:ee??0,out:.14,cap:A})};x.ord&&z(x.ord),x.low&&z(x.low);for(let B of x.bands??[])t.mould(0,y,B,0,[[.1,.07],[.22,.05],[.08,.16]],A,{turn:0});if(x.key){for(let B=.25;B<y-.3;B+=.5)for(let[q,Q,W,X]of[[0,.16,.4,.05],[-.17,0,.05,.34],[.02,-.13,.34,.05],[.17,-.03,.05,.2],[.05,.05,.2,.05]])r(B+q,x.key+.26+Q,.05,W,X,.05,"#d8d2c4",he,{skip:"-z"});t.mould(0,y,x.key+.5,0,[[.08,.14]],A,{turn:0})}if(x.balz){let B=v[0];for(let[q,Q]of h(0,y,[[19.3-2.4,0,19.3+2.4,0]]))n.rail(q+.05,Q-.05,x.balz,.2,.95,Te,{post:3.4});r(y/2,x.balz-.05,.18,y,.12,.42,Te,he,{ao:[1,.5]})}for(let[B,q]of x.mural??[]){let W=h(.35,y-.35,[...U.filter(X=>X[3]>B+.2&&X[1]<q-.2).map(X=>[X[0]-.12,0,X[2]+.12,0]),...O.filter(X=>X[3]>B).map(X=>[X[0]-.5,0,X[2]+.5,0])]);for(let[X,te]of W){if(te-X<.7)continue;let ee=Math.min(te-X,(q-B)*.62),re=(X+te)/2,oe=G(re,B)<.5?0:.5,ye=Zn("heroes",oe+.02,.02,oe+.48,.98);s.when(a+.62+.02*re/y,99,3),s.quad([[re-ee/2,B,.012],[re+ee/2,B,.012],[re+ee/2,q,.012],[re-ee/2,q,.012]],[0,0,1],x.mg?"#a8a69d":"#c8a878",x.mg?F.mural:F.mural,[1,1,1,1],ye.map(Ae=>Ae[0]),ye.map(Ae=>Ae[1])),l()}}if(x.edge)for(let B of[.75,y-.75]){let q=Zn("heroes",.02,.02,.48,.98);for(let[Q,W]of[[1.4,6.4],[7.1,12],[12.1,16]])s.quad([[B-.6,Q,.012],[B+.6,Q,.012],[B+.6,W,.012],[B-.6,W,.012]],[0,0,1],"#c8a878",F.mural,[1,1,1,1],q.map(X=>X[0]),q.map(X=>X[1]))}if(x.stucco===1){let B=t.carve,q=[.75,...N,y-.75],Q=(W,X,te,ee,re)=>{for(let oe=0;oe<20;oe++){let ye=oe/20*2*Math.PI,Ae=(oe+1)/20*2*Math.PI;s.rod([W+Math.cos(ye)*te,X+Math.sin(ye)*ee,.06],[W+Math.cos(Ae)*te,X+Math.sin(Ae)*ee,.06],re,A,he,6)}};for(let W of q)t.statue(W,7.1,.1,3.4,A,"herm"),t.scroll(W,7.1,0,.5,.5,.3,A),r(W,10.55,.14,.85,.14,.34,A,he,{skip:"-z"}),r(W,10.72,.18,1,.1,.42,A,he,{skip:"-z"});for(let W of q)B.trophy(W,5.05,.02,W<1||W>y-1?.86:1.02,A);for(let W of M)t.garland(W-1.55,W-.1,12.02,.05,.42,A,13,.085),t.garland(W+.1,W+1.55,12.02,.05,.42,A,13,.085),t.mask(W,11.95,.05,.52,A);s.when(a,5.33,9);for(let W of M)Q(W,11.35,.42,.5,.07),t.bust(W,10.93,.1,.82,A);s.when(a,99,9);for(let[W,X]of q.entries()){let te=X<1||X>y-1?.5:.72;s.sheet((ee,re)=>{let oe=ee*2*Math.PI;return[X+Math.cos(oe)*te*re,14+Math.sin(oe)*.95*re,.025]},20,2,"#8fa0a8",Re),Q(X,14,te,.95,.085),Q(X,14,te+.14,1.09,.035),B.put(W%2?"woman":"stand",X,13.18,.04,.9,A,{f:W%3?1:-1}),t.garland(X-te*.8,X+te*.8,15.28,.03,.22,A,7,.07);for(let ee of[-1,1])for(let re=0;re<4;re++)t.ball(X+ee*(te+.2),14.9-.22*re,.05,.085-.01*re,A,he,1.2,7)}for(let W of M){t.shield(W,16.85,.03,.62,A);for(let X of[-1,1])B.put("putto",W+X*.72,16.42,.05,.92,A,{f:X})}for(let W=0;W<M.length-1;W++)t.garland(M[W]+1.02,M[W+1]-1.02,17.05,.03,.5,A,13,.085)}if(x.stucco===2){for(let B of[.7,...N,y-.7]){t.statue(B,7.2,.08,2.9,A,"herm");for(let q=0;q<6;q++)t.ball(B+.08*Math.sin(q*2),14.6-.28*q,.04,.11,A,he,1,6)}for(let B of M)t.garland(B-1.1,B+1.1,11.85,.02,.38,A,11,.07),Math.abs(B-11.15)>1&&d(B,6.15,A)}f.forEach(B=>B());for(let[B,q,Q,W]of[x.balc,x.bal2].filter(Boolean)){let X=M[q]-1.05,te=M[Q]+1.05,ee=(X+te)/2;r(ee,B-.06,.5,te-X,.14,1,Te,he,{ao:[1,.45]});for(let re=q;re<=Q;re++)for(let oe of[-.62,.62])t.scroll(M[re]+oe,B-.13,0,.5,.18,.85,Te);if(W){for(let re=X+.05;re<te;re+=.13)s.rod([re,B,.93],[re,B+.95,.93],.009,"#26231f",F.metal,4);r(ee,B+.96,.93,te-X,.04,.05,"#26231f",F.metal)}else n.rail(X,te,B,.85,.95,Te,{post:2.4});for(let re of[X+.1,te-.1])r(re,B+.47,.45,.16,.94,.8,Te,he)}let V=B=>{if(t.mould(0,y,B-1,0,[[.1,.08],[.34,.05],[.1,.16],[.24,.12]],A,{turn:0}),t.mould(0,y,B-.22,0,[[.1,.52],[.12,.62],[.07,.7]],A,{turn:0}),x.mo){let q=Math.round(y/(x.mo===2?.72:.62));for(let Q=0;Q<q;Q++){let W=y*(Q+.5)/q;x.mo===2?t.scroll(W,B-.22,0,.5,.2,.5,A):r(W,B-.32,.24,.2,.2,.48,A,he,{skip:"-z",ao:[.7,.5]})}}},H=x.up,K=a+p/30+.02;H?(l(a,H.b+.62),V(p),l()):R.n!==3&&V(p);let j=B=>{if(x.par){let q=p;x.par>.85&&R.n!==4?n.rail(.1,y-.1,B+.08,-.12,x.par,A,{post:y/x.n}):(r(y/2,B+x.par/2,-.15,y,x.par,.3,x.wall,Re,{seed:g}),r(y/2,B+x.par+.05,-.15,y+.1,.1,.42,A))}};if(!H)j(p),L(R,y,P,p+.1,x,l);else{l(a,H.b+.64),j(p),L(R,y,P,p+.1,x,()=>{},.64+H.b),l(H.b,99,p);let B=p,q=H.h,Q=[],W=[];if(H.win||H.glass)for(let X of M)for(let[te,ee,re]of H.win===2?[[B+.9,1.4,2.5],[B+4.6,1.1,.9]]:[[B+1.1,H.glass?2.3:1.25,H.glass?2.3:2.4]]){let oe=[X-ee/2,te,X+ee/2,te+re];Q.push(oe),W.push(()=>c(R,x,{w:ee,h:re,y:te,ped:H.win===2&&re>2?"flat":"none",k:re<1?"m":""},oe,0,9))}if(t.wall(0,y,B,B+q,0,x.wall,Q,g,Re,0,[1,.55]),W.forEach(X=>X()),H.pil)for(let X of[.55,...N,y-.55])for(let te of X<1||X>y-1?[0]:[-.38,.38])t.pilaster(X+te,6.6,B+q-1.1,0,.5,A,"ion",{out:.12});w(R,y,P,B,B+q,x,g),V(B+q),L(R,y,P,B+q+.1,x,()=>{})}if(l(),w(R,y,P,0,p,x,g),x.alt){let Q=p+.5,W=3,X=(15.9-6.4)/W;t.wall(6.4,15.9,p,Q,-1.2,x.wall,[],g);for(let ee=0;ee<W;ee++){let re=6.4+X*(ee+.5),oe=X/2-.22;n.fill(re-oe,re+oe,Q+2.2,oe,Q+4.2,-1.2,.4,x.wall,Re,{n:12,seed:g,back:1,under:A}),n.ring(re,oe,Q+2.2,oe,.18,-1.2,[A],11,{key:1}),n.rail(re-oe,re+oe,Q,-1.4,.85,Te,{post:9})}for(let ee=0;ee<=W;ee++)r(6.4+X*ee,Q+2.1,-1.4,.44,4.2,.4,x.wall,Re,{seed:g});t.mould(6.4-.2,15.9+.2,Q+4.2,-1.2,[[.1,.1],[.1,.3],[.07,.4]],A);let te=Q+4.47;for(let[ee,re,oe]of[[1,6.4,15.9]])s.quad([[6.4-.4,te,-.8],[15.9+.4,te,-.8],[15.9-1.5,te+1.3,-3.6],[6.4+1.5,te+1.3,-3.6]],[0,.9,.4],kn,F.roof,[1,1,1,1],.4,[0,0,3,3]);for(let[ee,re]of[[6.4,-1],[15.9,1]])s.quad([[ee+re*.4,te,-6.4],[ee+re*.4,te,-.8],[ee-re*1.5,te+1.3,-3.6],[ee-re*1.5,te+1.3,-3.6]],[re*.5,.85,0],kn,F.roof,[1,1,1,1],.4,[0,0,3,3]),s.quad([[ee,p,-1.2],[ee,p,-6],[ee,te,-6],[ee,te,-1.2]],[re,0,0],x.wall,Re,[.9,.6,.6,.9],g);s.quad([[15.9+.4,te,-6.4],[6.4-.4,te,-6.4],[6.4+1.5,te+1.3,-3.6],[15.9-1.5,te+1.3,-3.6]],[0,.9,-.4],kn,F.roof,[1,1,1,1],.4,[0,0,3,3])}R.n===9&&_(x),s.when(6.25+.01*R.n,99,3);for(let[B,q]of v.entries()){let Q=B?10:R.n,W=Q===14?[[14,q.x]]:[[Q,q.x]];for(let[X]of W){let te=cr[X],ee=te%4,re=te/4|0,oe=Zn("signs",ee/4+.02,1-(re+1)/4+.02,(ee+1)/4-.02,1-re/4-.02),ye=q.x+(q.w/2+1.28),Ae=2.25,Pe=.19;s.quad([[ye-Pe,Ae-Pe,.235],[ye+Pe,Ae-Pe,.235],[ye+Pe,Ae+Pe,.235],[ye-Pe,Ae+Pe,.235]],[0,0,1],"#ddd",F.fresco,[1,1,1,1],oe.map(ve=>ve[0]),oe.map(ve=>ve[1])),r(ye,Ae,.14,.44,.44,.18,"#cfc8ba",he,{skip:"-z"})}}s.when()}function h(R,x,y){let P=[[R,x]];for(let p of y)P=P.flatMap(([a,l])=>p[2]<=a||p[0]>=l?[[a,l]]:[[a,p[0]],[p[2],l]].filter(u=>u[1]-u[0]>.05));return P}function d(R,x,y){t.shield(R,x,.02,.42,y);for(let P of[-1,1])s.rod([R-P*.5,x-.35,.05],[R+P*.5,x+.4,.05],.03,y,he,5),t.ball(R+P*.45,x-.02,.03,.14,y,he,1.2,7)}function c(R,x,y,P,p,a){let[l,u,g,M]=P,v=(l+g)/2,T=g-l,f=x.tr,S=G(v,u,R.n);if(i.reveal(P,0,.32,x.wall,Re,S),i.glass(l,u,g,M,-.28,S*.98,2,y.h>1.5?5:2,R.n===9?"#6a5b48":"#b9b19e"),y.k,i.trim(P,.02,y.k?.14:.19,f,!y.bal),y.gr&&x.fl.indexOf(y)===0&&t.grille(P,.07),y.br)for(let C of[l-.02,g+.02])t.scroll(C,u-.08,0,.5,.18,.26,f);let A=y.ped==="alt"?p%2?"seg":"tri":y.ped;if(A==="tri"||A==="seg"){r(v,M+.3,.07,T+.5,.24,.12,f,he,{skip:"-z"});for(let C of[l-.14,g+.14])t.scroll(C,M+.42,0,.46,.14,.2,f);t.gable(v,T+.85,M+.42,0,A,f)}else A==="flat"&&(r(v,M+.28,.06,T+.42,.18,.1,f,he,{skip:"-z"}),t.mould(v-T/2-.32,v+T/2+.32,M+.37,0,[[.07,.14],[.07,.24]],f));if(y.bal&&n.rail(l-.16,g+.16,u-.92,.16,.9,Te,{post:9}),y.rail){let C="#23211e";for(let b=l-.1;b<=g+.1;b+=.13)s.rod([b,u-.02,.2],[b,u+.75,.2],.009,C,F.metal,4);r(v,u+.76,.2,T+.24,.04,.04,C,F.metal);for(let b of[l-.1,g+.1])r(b,u+.76,.1,.03,.04,.22,C,F.metal);r(v,u-.05,.14,T+.3,.08,.28,f)}y.mask&&t.mask(v,M+.36,.05,.42,f),y.lion&&t.mask(v,M+.52,.1,.46,f,1),x.sh&&!y.gr&&y.h>1.2&&(s.when(6.1+.3*G(R.n,p),99,1),i.shutters([l,u,g,M],.02,x.sh,1),s.when(R.fb??R.b,99,9))}function m(R,x,y,P){if(x.door.t==="lom"){let C={t:"arch",grin:1},b={t:"smooth"},D=U=>({...x,door:U});s.when(R.fb??R.b,5.33,9),m(R,D(C),y,P),s.when(5.33,99,9),m(R,D(b),y,P),s.when(R.fb??R.b,99,9);return}let p=x.door,a=y.x,l=y.w,u=l/2,g=y.h-u,M=Te,v=u+.42;n.fill(a-u,a+u,g,u,y.h,0,.9,x.base?x.base[2]:x.wall,x.base?he:Re,{n:16,seed:.3,under:M});for(let C of[-1,1])s.quad([[a+C*u,0,0],[a+C*u,0,-.9],[a+C*u,g,-.9],[a+C*u,g,0]],[-C,0,0],M,he,[.8,.4,.4,.8],.4);s.quad([[a-u,.03,.3],[a+u,.03,.3],[a+u,.15,-.95],[a-u,.15,-.95]],[0,1,0],"#8f8a80",he,[1,1,.6,.6],.3),r(a,.05,.45,l+.5,.1,.5,"#9a958a",he);let T=y.h+.32;n.ring(a,u,g,u,.27,.03,[M],15,{key:1,out:.06});for(let C of[-1,1])r(a+C*(u+.13),g/2,.05,.27,g,.14,M,he,{skip:"-z"}),r(a+C*(u+.13),g,.07,.36,.12,.2,M,he,{skip:"-z"});let f=(C,b=.62,D=v+.28)=>{t.mould(a-D,a+D,C,0,[[.14,.26],[.05,.32],[b-.38,.24],[.08,.4],[.11,.52]],M);for(let U=0;U<6;U++){let O=a-D+.2+U*(2*D-.4)/5;for(let N of[-.05,0,.05])r(O+N,C+b*.5,.27,.03,b*.34,.05,M,he,{skip:"-z"})}return C+b};for(let C of[-1,1]){let b=a+C*(v+.02);if(p.t==="smooth"){let D=a+C*(v+.18);r(D,.35,.42,.74,.7,.78,M,he),n.turn(D,.7,.44,[[0,.3],[.06,.32],[.12,.27],[.18,.29],[.24,.245],[T-1.55,.215],[T-1.5,.25],[T-1.42,.22],[T-1.22,.3],[T-1.1,.36],[T-1.02,.38]],"#e2dccd",he,18),r(D,T-.26,.42,.78,.14,.78,M,he),t.pilaster(D,.7,T,0,.5,M,"dor",{out:.1})}else p.t==="col"?(r(b,.45,.34,.6,.9,.6,M,he),n.column(b,.9,.36,T-.9,.2,M,14),t.pilaster(b,.9,T,0,.42,M,"dor",{out:.1})):p.t==="tel"?(r(b+C*.1,.6,.36,.72,1.2,.66,"#a59c8a",he),t.statue(b+C*.1,1.2,.38,T-1.2-.35,"#b8ae9c","hold",C),r(b+C*.1,T-.2,.34,.7,.34,.6,M,he)):p.t==="rust"?t.pilaster(b,0,T,0,.52,M,"band",{out:.2}):t.pilaster(b,0,T,0,.42,M,"dor",{out:.13})}let S=f(T),A=2*v+.9;if((p.ped==="tri"||p.ped==="arch"||p.ped==="seg")&&t.gable(a,A,S,0,p.ped,M,{out:.5,h:p.ped==="tri"?.75:.62,br:p.br,t:.1}),p.grin&&t.carve.put("grin",a,y.h+.2,.1,.78,M),p.t==="smooth"){let C=S;for(let b of[-1,1]){let D=[];for(let O=0;O<=7;O++){let N=O/7;D.push([a+b*((v+.72)*(1-N)+.52*N),C+.1+.7*Math.sin(N*1.45)])}for(let O=0;O<7;O++){let[N,k]=D[O],[z,V]=D[O+1],H=Math.hypot(z-N,V-k);r((N+z)/2,(k+V)/2,.34,H+.04,.16,.68,M,he,{rot:[0,0,Math.atan2(V-k,z-N)]}),r((N+z)/2,(k+V)/2+.11,.38,H+.04,.07,.8,M,he,{rot:[0,0,Math.atan2(V-k,z-N)]}),s.quad([[N,C,.06],[z,C,.06],[z,V,.06],[N,k,.06]],[0,0,1],M,he,[.7,.7,.5,.5],.4)}s.rod([D[7][0],D[7][1]-.02,0],[D[7][0],D[7][1]-.02,.72],.15,M,he,12)}t.shield(a,C+.72,.16,.74,M);for(let b of[-1,1])t.carve.put("putto",a+b*.64,C+.1,.34,.92,M,{f:-b})}if((p.arms||p.br&&!p.lions)&&t.shield(a,S+(p.br?.75:.5),.14,p.br?.72:.5,M),p.stat===1)for(let C of[-1,1])t.statue(a+C*(u+.02),S,.28,1.55,M,"stand",C);if(p.stat===2)for(let C of[-1,1])t.statue(a+C*(v-.05),S+.2,.34,1.75,M,"stand",C);if(p.lie)for(let C of[-1,1])t.statue(a+C*.95,S+.5,.2,1.6,M,"lie",-C);if(p.shell)for(let C of[-1,1])for(let b=0;b<7;b++){let D=(b/6-.5)*1.7;r(a+C*(v+1)+Math.sin(D)*.22,2.3+Math.cos(D)*.22,.06,.1,.44,.08,M,he,{rot:[0,0,-D]})}if(p.lions){t.shield(a,S+.72,.2,.75,M);for(let C of[-1,1]){let b=a+C*.95;t.ball(b,S+.55,.25,.24,M,he,1,8),t.ball(b+C*.3,S+.38,.22,.27,M,he,.9,8),t.mask(b-C*.06,S+.92,.2,.42,M,1),s.rod([b-C*.1,S+.5,.4],[b-C*.25,S+.15,.5],.07,M,he,6)}}if(R.n===9){s.when(6.5,99,3);let C=cr.M,b=C%4,D=C/4|0,U=Zn("signs",b/4+.01,1-(D+1)/4+.09,(b+1)/4-.01,1-D/4-.09);s.quad([[a-1.1,T+.12,.345],[a+1.1,T+.12,.345],[a+1.1,T+.44,.345],[a-1.1,T+.44,.345]],[0,0,1],"#ddd",F.fresco,[1,1,1,1],U.map(O=>O[0]),U.map(O=>O[1])),s.when(R.fb??R.b,99,9)}}function w(R,x,y,P,p,a,l){let u=a.wall,g=1,M=(v,T)=>{};for(let v of[0,1]){let T=[],f=[];if(P<1)for(let[S,A]of(g?[1.9,4.9,8.1,12.5,16.4,19.3]:[7.9,12.4]).entries())for(let C=2.5,b=0;C<y-2;C+=g?3.5:4.2,b++){if(R.n===3&&A>10&&C<6)continue;let D=g?[1.5,.9,2.5,1.5,1.9,1][S]:1.9;if(A+D+.9>p)continue;let U=S===2&&g?.62:.55,O=v?[C-U,A,C+U,A+D]:[-C-U,A,-C+U,A+D],N=g&&G(b,S,R.n+v*3)<.3;N||T.push(O),f.push([O,N,S])}s.at(v?x:0,0,0,v?1:3,()=>{let S=R.n===3?4.4:0,A=v?0:-y,C=v?y:0;S?(t.wall(A,C,P,12.3,0,u,T,l,Re,0,[1,.6]),t.wall(v?S:-y,v?y:-S,12.3,p,0,u,[],l,Re,0,[1,.6])):t.wall(A,C,P,p,0,u,T,l,Re,0,[1,.6]);for(let[b,D,U]of f){let O=a.tr,N=(b[0]+b[2])/2;if(D){s.quad([[b[0],b[1],.012],[b[2],b[1],.012],[b[2],b[3],.012],[b[0],b[3],.012]],[0,0,1],"#6f6c62",Re,[1,1,.7,.7],.3);for(let k of[-.01,.01])r(N+k*20,(b[1]+b[3])/2,.014,.03,b[3]-b[1],.01,"#a8a294",Re,{skip:"-z"});r(N,b[1]+(b[3]-b[1])*.6,.014,b[2]-b[0],.03,.01,"#a8a294",Re,{skip:"-z"})}else i.reveal(b,0,.2,u,Re,.4),i.glass(...b,-.18,G(b[0],b[1]),2,3);g&&(i.trim(b,.015,.13,O,1),U===2&&(r(N,b[3]+.27,.05,b[2]-b[0]+.4,.15,.1,O,he,{skip:"-z"}),t.mould(b[0]-.3,b[2]+.3,b[3]+.35,0,[[.06,.12],[.06,.2]],O)))}if(g){for(let b of[...a.bands??[6.6],p-.95])b<p&&t.mould(A,C,b,0,[[.1,.06],[.18,.04],[.07,.13]],a.tr,{turn:0});t.blocks(A,C,0,P<1?1.1:.01,0,"#8a867c",[],{w:1.6,h:.55,out:.07});for(let b of v?[.45]:[-.45])t.blocks(b-.45,b+.45,1.15,p-1.1,0,a.pc??a.tr,[],{w:.9,h:.52,out:.05});{let b=v?1.15:-1.15;s.rod([b,.6,.1],[b,p-.9,.1],.055,"#5a4c3c",F.metal,6);for(let D=2;D<p-1;D+=2.6)r(b,D,.07,.2,.05,.1,"#2c2824",F.metal)}for(let b=0;b<9;b++){let D=E(A+1,C-2.5,G(b,R.n,v)),U=1.3+G(b,R.n,7)*(p-5),O=.7+1.5*G(b,3,v),N=.5+1.3*G(b,4,v);f.some(([k])=>D<k[2]+.25&&D+O>k[0]-.25&&U<k[3]+.5&&U+N>k[1]-.25)||s.quad([[D,U,.006],[D+O,U+.1,.006],[D+O*.9,U+N,.006],[D+.12,U+N*.9,.006]],[0,0,1],b%2?"#b3a68e":"#c9b89a",Re,[1,1,1,1],G(b,v))}}})}if(s.at(0,0,-y,2,()=>t.wall(-x,0,P,p,0,u,R.n===7?[[-20.4,Math.min(6.7,p-.1),-6.3,p]]:R.n===9||R.rooms.some(v=>v.id==="nym")?[[-x+.6,0,-.6,Math.min(6,p)]]:P<1?R.doors.filter(v=>v.k===0&&v.a==="x"&&Math.abs(v.d-y)<1.3).map(v=>[-v.x-v.w/2-.16,0,-v.x+v.w/2+.16,(v.y??.15)+v.h+.2]):[],l,Re,0,[1,.6])),R.wing&&P<1){let[v,T,f,S]=R.wing,A=R.wing[4]??p,C=R.wing[5]??0;s.at(v,0,0,3,()=>t.wall(-S,-T,C,A,0,u,[],l)),s.at(f,0,0,1,()=>t.wall(T,S,C,A,0,u,[],l)),s.at(0,0,-S,2,()=>t.wall(-f,-v,C,A,0,u,[],l));let b=A+1.1,D=(v+f)/2;for(let U of[-1,1])s.quad([[U<0?v-.3:f+.3,A,-T],[U<0?v-.3:f+.3,A,-S-.3],[D,b,-S+1],[D,b,-T]],[U*.5,.85,0],kn,F.roof,[1,1,1,1],.3,[0,0,3,3]);s.quad([[f+.3,A,-S-.3],[v-.3,A,-S-.3],[D,b,-S+1],[D,b,-S+1]],[0,.85,-.5],kn,F.roof,[1,1,1,1],.3,[0,0,2,2]),C&&s.quad([[v,C,-T],[f,C,-T],[f,C,-S],[v,C,-S]],[0,-1,0],"#cfc4ae",Re,[.5,.5,.5,.5],.3)}}function E(R,x,y){return R+(x-R)*y}function I(R,x,y,P,p){s.quad([[0,12.3,0],[R,12.3,0],[R,12.3,-4.4],[0,12.3,-4.4]],[0,1,0],"#9a8f80",he,[1,1,.7,.7],.4),t.mould(0,R,12.3-.02,0,[[.1,.3],[.1,.42]],p,{turn:0});let u=[10.5,14.55,18.6].map(g=>[g-.6,12.3+.2,g+.6,12.3+2.9]);t.wall(0,R,12.3,x,-4.4,y.wall,u,P,Re,0,[.7,.6]);for(let g of u)s.at(0,0,-4.4,0,()=>{i.reveal(g,0,.25,y.wall,Re,.4),i.glass(...g,-.2,G(g[0],3),2,4),i.trim(g,.02,.14,p,1)});n.rail(8.1,21,12.3+.18,-.1,.95,Te,{post:2.5});for(let g=0;g<6;g++)t.ball(8.2+g*2.55,12.3+1.28,-.1,.13,Te);for(let g of[0,21.1]){let T=2.6666666666666665,f=x-.9,S=12.3+2.75,A=(C,b,D,U,O)=>s.at(D,0,U,b,()=>{let N=C/O,k=N/2-.17;for(let z=0;z<O;z++){let V=N*(z+.5);n.fill(V-k,V+k,S,k*.9,f,0,.4,y.wall,Re,{n:12,seed:P,back:1,under:p}),n.ring(V,k,S,k*.9,.16,0,[p],11,{key:1}),n.rail(V-k,V+k,12.3+.18,-.2,.9,Te,{post:9})}for(let z=0;z<=O;z++){let V=N*z;r(V,12.3+.62,-.2,.42,.95,.42,Te),n.column(V,12.3+1.1,-.2,S-12.3-1.16,.15,Te,12),r(V,S-.03,-.2,.44,.12,.44,Te),r(V,(S+f)/2,-.2,.34,f-S,.4,y.wall,Re,{seed:P})}t.mould(0,C,f,0,[[.1,.1],[.14,.2],[.1,.34]],p,{turn:0}),n.rail(.1,C-.1,f+.34,-.15,.85,Te,{post:N});for(let z=0;z<=O;z++)n.turn(N*z,f+1.2,-.15,[[0,.07],[.08,.16],[.28,.19],[.34,.12]],"#a87850",he,8),i.plant(N*z,f+1.5,-.15,.8,z+D,void 0)});A(8,0,g,0,3),A(4.4,g?3:1,g||g+8,g?-4.4:0,2),A(4.4,g?1:3,g?R:0,g?0:-4.4,2),s.quad([[g,f+.34,0],[g+8,f+.34,0],[g+8,f+.34,-4.4],[g,f+.34,-4.4]],[0,1,0],"#9a8f80",he,[1,1,1,1],.4),s.quad([[g,f,0],[g+8,f,0],[g+8,f,-4.4],[g,f,-4.4]],[0,-1,0],"#d8ccb4",Re,[.8,.8,.5,.5],.4)}}function L(R,x,y,P,p){let a=[...(R.courts??[]).map(f=>f.v),...R.rooms.filter(f=>f.id==="crt"||f.id==="ter").map(f=>R.n===7?[f.r[0],f.r[1],f.r[2],y+2]:f.r)],l=R.n===18||R.n===11?"#5b5f60":kn,u=(f,S,A)=>{let C=[f,S];for(let b=f+1.1;b<S-.5;b+=1.1)C.push(b);for(let b of A)b>f&&b<S&&C.push(b);return[...new Set(C)].sort((b,D)=>b-D)},g=u(-.45,x+.45,a.flatMap(f=>[f[0],f[2]])),M=R.n===3?4.4:0,v=u(M-.55,y+.45,a.flatMap(f=>[f[1],f[3]])),T=(f,S)=>{let A=Math.min(f+.45,x+.45-f,S-M+.55,y+.45-S);for(let C of a){let b=Math.max(C[0]-f,f-C[2],0),D=Math.max(C[1]-S,S-C[3],0);A=Math.min(A,Math.hypot(b,D))}return P+Math.min(A,5.4)*.36};for(let f=0;f<g.length-1;f++)for(let S=0;S<v.length-1;S++){let A=g[f],C=g[f+1],b=v[S],D=v[S+1],U=(A+C)/2,O=(b+D)/2;if(a.some(z=>U>z[0]&&U<z[2]&&O>z[1]&&O<z[3]))continue;let N=.05,k=(z,V)=>[T(z-N,V)-T(z+N,V),2*N,T(z,V+N)-T(z,V-N)];s.quad([[A,T(A,b),-b],[C,T(C,b),-b],[C,T(C,D),-D],[A,T(A,D),-D]],k(U,O),l,F.roof,[1,1,1,1],.35,[b*.95,b*.95,D*.95,D*.95])}for(let[f,S]of[[.28,.3],[.72,.34]]){let A=x*f,C=y*S;if(a.some(D=>A>D[0]-1&&A<D[2]+1&&C>D[1]-1&&C<D[3]+1))continue;let b=T(A,C);r(A,b+.7,-C,.9,2,.7,"#b89a7c",Re),r(A,b+1.75,-C,1.05,.12,.85,"#8a8274",he);for(let D of[-.22,.22])r(A+D,b+2,-C,.3,.4,.5,"#a06a4c",F.brick)}}function _(R){for(let x of[0,1]){let y=x?38.5:-14.9,P=y+14.9,p=3,a=(P-y-1)/p;s.when(2.95,99,9),t.wall(y,P,0,1.9,0,"#a7a299",[],.4,he),t.blocks(y,P,0,1.8,0,"#9da0a0",[],{w:1.4,h:.6,out:.08}),t.mould(y,P,1.9,0,[[.12,.14],[.08,.2]],Te,{turn:0});for(let l=0;l<p;l++){let u=y+.5+a*(l+.5),g=a/2-.62;n.fill(u-g-.02,u+g+.02,5.4,g,8.1,0,.6,"#c9a594",he,{n:14,back:1,under:Te}),n.ring(u,g,5.4,g,.24,0,[Te],13,{key:1}),n.rail(u-g,u+g,2.1,-.25,.95,Te,{post:9}),t.mask(u,8.05,.08,.34,Te)}for(let l=0;l<=p;l++){let u=y+.5+a*l;r(u,6.7,-.3,1.2,2.8,.6,"#c9a594",he);for(let g of[-.36,.36])n.column(u+g,2.1,-.12,3.3,.2,Te,12),r(u,5.38,-.2,1.25,.16,.7,Te);r(u,2.4,-.55,1.15,5.9,.2,"#b9a090",Re)}t.mould(y,P,8.1,0,[[.12,.1],[.3,.06],[.12,.35],[.08,.42]],Te,{turn:0}),n.rail(y+.1,P-.1,8.75,-.12,.9,Te,{post:a}),s.quad([[y,8.7,.1],[P,8.7,.1],[P,8.7,-6],[y,8.7,-6]],[0,1,0],"#8a857a",he,[1,1,1,1],.4),s.quad([[y,8.05,-.6],[P,8.05,-.6],[P,8.05,-6],[y,8.05,-6]],[0,-1,0],"#d8ccb4",Re,[.5,.5,.4,.4],.4),t.wall(y,P,0,8.7,-6,"#d0a878",[],.3),s.quad([[y,2,0],[P,2,0],[P,2,-6],[y,2,-6]],[0,1,0],"#888",F.floor,[.9,.9,.5,.5],.5,0),s.at(x?P:y,0,0,x?1:3,()=>{t.wall(x?0:-6,x?6:0,0,8.7,0,"#c9a594",[],.4)})}s.when()}}var yt=F.stone,mn=F.plaster,fr="#ddd6c8",la="#565b5e";function ca(s,e){let t=Qt(s),{A:n,K:i,B:r}=t,o=(_,R,x,y,P,p)=>{let a=s.world(_,R,x);e.push([...a,y,P,p])},h=(_,R,x,y,P,p={})=>{let a=R-_,l=Math.max(a<4?1:2,Math.round(a/(p.bay??3))),u=Math.max(1,Math.floor((x-3.6)/(p.fl??3.4))),g=[],M=[],v=G(_,x,y),T=p.tr??"#c4bba6";for(let k=0;k<=u;k++)for(let z=0;z<l;z++){let V=_+a*(z+.5)/l,H=k?3.9+(k-1)*(x-3.9)/u+.5:1.3,K=k?[V-.55,H,V+.55,H+(p.wh??1.8)]:z===(p.door??(a<4?-1:l>>1))?[V-.75,0,V+.75,2.7]:[V-.5,H,V+.5,H+1.4];K[3]>x-.7||(g.push(K),M.push([K,k,z]))}t.wall(_,R,0,x,0,P,g,v,mn,0);for(let[k,z,V]of M)i.reveal(k,0,.25,P,mn,v),!z&&k[1]===0?r((k[0]+k[2])/2,1.35,-.22,1.5,2.7,.08,"#4a3a2a",F.wood,{aux:1}):i.glass(...k,-.2,G(k[0],z),2,3),i.trim(k,.01,.12,T,z>0),p.sh&&z&&i.shutters(k,.01,p.sh,1);if(p.band!==0&&(t.mould(_,R,3.6,0,[[.16,.07]],T,{turn:0}),t.mould(_,R,x-.35,0,[[.12,.14],[.1,.3],[.08,.4]],T,{turn:0})),r((_+R)/2,.35,.03,a,.7,.08,"#8a867c",yt,{skip:"-z"}),p.only)return;if(!p.bare)for(let[k,z]of[[_,-1],[R,1]])s.quad([[k,0,0],[k,0,-y],[k,x,-y],[k,x,0]],[z,0,0],P,mn,[.6,.6,.7,.7],v);s.quad([[_,0,-y],[R,0,-y],[R,x,-y],[_,x,-y]],[0,0,-1],P,mn,[.6,.6,.7,.7],v);let f=Math.min(a,y)*.18,S=_-.35,A=R+.35,C=.45,b=-y-.35,D=Math.min(a,y)*.5,U=x-.02,O=p.roof??la,N=(k,z,V)=>s.quad(k,z,O,F.roof,[1,1,1,1],v,[0,0,V,V]);if(a>y)N([[S,U,C],[A,U,C],[A-D,U+f*1.6,(C+b)/2],[S+D,U+f*1.6,(C+b)/2]],[0,.9,.4],D),N([[A,U,b],[S,U,b],[S+D,U+f*1.6,(C+b)/2],[A-D,U+f*1.6,(C+b)/2]],[0,.9,-.4],D),N([[A,U,C],[A,U,b],[A-D,U+f*1.6,(C+b)/2],[A-D,U+f*1.6,(C+b)/2]],[.4,.9,0],D),N([[S,U,b],[S,U,C],[S+D,U+f*1.6,(C+b)/2],[S+D,U+f*1.6,(C+b)/2]],[-.4,.9,0],D);else{let k=(S+A)/2;N([[S,U,C],[A,U,C],[k,U+f*1.6,C-D],[k,U+f*1.6,C-D]],[0,.9,.4],D),N([[A,U,b],[S,U,b],[k,U+f*1.6,b+D],[k,U+f*1.6,b+D]],[0,.9,-.4],D),N([[A,U,C],[A,U,b],[k,U+f*1.6,b+D],[k,U+f*1.6,C-D]],[.4,.9,0],D),N([[S,U,b],[S,U,C],[k,U+f*1.6,C-D],[k,U+f*1.6,b+D]],[-.4,.9,0],D)}a>6&&r(_+a*(.25+.4*v),x+f+.9,-y*.4,.7,2,.6,"#a88a6c",mn)},d=(_,R,x,y,P=0)=>s.at(_,P,R,x,y),c=["#c9a468","#b9876a","#cfc0a0","#c48f5a","#b8a890","#d2b47a","#a87a62","#c2b08c"],m=(_,R)=>c[G(_,R)*8|0];s.when();for(let[_,R,x]of[[125.5,9,1.5],[130.2,12.5,1.9],[135.8,9.4,1.6],[127.8,18,1.8],[134,20,2]])s.when(-9,99,0),L(_,R,x,_|0);s.when(2.3,99,9),d(139.7,5.1,2,()=>{t.wall(0,17.3,0,3.5,0,"#c0a884",[[7.4,0,9.6,2.7]],.4),r(8.65,3.56,-.12,17.5,.14,.5,fr,yt),t.blocks(0,7.1,0,.9,0,"#8a867c",[],{w:1.6,h:.45,out:.08}),t.blocks(9.9,17.3,0,.9,0,"#8a867c",[],{w:1.6,h:.45,out:.08}),i.trim([7.4,0,9.6,2.7],.03,.22,fr);for(let _=0;_<=16;_++)s.rod([7.45+_*.13,.05,-.15],[7.45+_*.13,2.65,-.15],.014,"#26231f",F.metal,4);for(let _ of[.3,1.4,2.4])r(8.5,_,-.15,2.2,.05,.03,"#26231f",F.metal)}),s.when();for(let[_,R,x]of[[58.7,62.4,31],[92.9,95.8,25]])d(R,x,2,()=>h(0,R-_,14+4*G(_),9,m(_,1),{sh:"#40543f"}));for(let[_,R,x]of[[58.2,61.6,-31],[93,96,-25],[193.3,194.7,-29]])d(_,x,0,()=>h(0,R-_,13+4*G(_),9,m(_,2),{sh:"#40543f"}));let w=[[6,14,16,9,.95,2],[31,40,20,10,2.1,2],[44,50,14,8,2.1,2],[72,82,18,11,1.35,2],[104,113,20,10,1.75,2],[160,170,22,12,1.95,2],[178,188,30,10,1.95,2],[8,17,-13,9,1.2,0],[36,47,-12,11,1,0],[70,79,-15,9,1.65,0],[104,113,-11,10,2.6,0],[137,146,-14,9,1.95,0],[163,173,-13,11,5.3,0],[178,188,-19,9,5.3,0],[200,212,-14,12,4,0]];for(let[_,R,x,y,P,p]of w)s.when(-9,P+y/30*.4+.1,9),d(p?R:_,x,p,()=>h(0,R-_,y,8,m(_,x),{roof:G(_,x)<.5?"#9a6248":la,bay:2.8}));s.when(-9,5.72,9),d(254.7,5.15,2,()=>{h(0,26.3,14,38,"#b8a890",{bay:3.7,fl:4.4,door:-1,wh:2,tr:"#9a948a",bare:1})}),d(254.7,43.15,1,()=>{h(0,38,14,8,"#b8a890",{bay:4.2,fl:4.4,door:5,wh:2,tr:"#9a948a",only:1});for(let[_,R,x]of[[17,2.6,"#8a8272"],[30.5,2,"#8a8272"]])r(_,.22,.36,R,.44,.5,x,yt)}),d(228.4,5.15,3,()=>h(0,38,14,8,"#b8a890",{bay:4.2,fl:4.4,door:-1,wh:2,tr:"#9a948a",only:1}));for(let _=0;_<78;_++){let R=G(_,11)<.5,x=4+G(_,12)*215,y=R?8+G(_,13)*44:-8-G(_,13)*22,P=qe.find(a=>{let l=a.up?a.X-a.W:a.X;return x>l-2&&x<l+a.W+2&&a.up===(R?1:0)}),p=P?(P.fb??P.b)-.05:6;w.some(a=>x>a[0]-2&&x<a[1]+2&&Math.abs(y-a[2]-(R?4:-4))<8)||(s.when(-9,p,0),L(x,y,1.2+.9*G(_,14),_))}for(let _ of qe){if(_.n===11)continue;let R=_.up?_.X-_.W:_.X,x=_.b,y=R+_.W,P=_.Z,p=_.up?1:-1;if(s.when(-9,x-.1+.03,9),G(_.n,3)<.75){r((R+y)/2,1.5/2,P+p*2.4,_.W-1,1.5,.45,"#8f8674",F.block);for(let g=0;g<7;g++)i.plant(R+2+g*_.W/7.5,1.5-.05,P+p*2.4,1.1,G(g,_.n),G(g,_.n)<.5?"#a83a3a":void 0)}_.n;for(let u=0;u<3;u++){let g=P+p*(5+u*3.2);s.when(-9,x-.02,0),r((R+y)/2,.09,g,_.W-5,.18,.9,"#4a3826",F.cloth);for(let M=0;M<8;M++){let v=R+3.2+M*(_.W-6.4)/7;u===2?(s.rod([v,0,g],[v+.05,1.9,g],.03,"#7a5a38",F.wood,5),i.plant(v,.9,g,1.25,G(M,u,_.n),"#5a3a5a")):i.plant(v,.12,g,.9+.3*G(M,u),G(M,u,_.n+1),u?"#c8b060":void 0)}if(u===2)for(let M of[1.1,1.75])s.rod([R+3,M,g],[y-3,M,g],.02,"#7a5a38",F.wood,4)}let a=.12+.0026*R,l=x+.06;s.when(a,l,0);for(let[u,g]of[[R+.3,.2],[(R+y)/2,.2],[y-.3,.2],[R+.3,9],[y-.3,9]]){let M=P+p*g;s.rod([u,0,M],[u+.03,1.15,M],.035,"#7a5a38",F.wood,5),s.sheet((v,T)=>[u+v*.3,1.13-T*.2,M+.03*Math.sin(v*6)],4,2,"#b0442e",F.cloth,{aux:v=>v*.4})}for(let[u,g,M,v]of[[R+.3,.2,y-.3,.2],[R+.3,.2,R+.3,9],[y-.3,.2,y-.3,9]])s.rod([u,.95,P+p*g],[M,.95,P+p*v],.01,"#e6dcc0",F.cloth,4)}for(let _ of qe){let R=_.fb??_.b,x=_.up?_.X-_.W:_.X,y=_.up?-1:1,P=_.Z+y*1.25,p=_.Z+y*.45,a=_.H,l=R+a/30;s.when(R+.02,l+a/60+.07,9);let u=Math.round(_.W/3.2);for(let T=0;T<=u;T++){let f=x+.3+T*(_.W-.6)/u;if(s.rod([f,0,P],[f+.05,a+1.2,P],.065,"#8a6a44",F.wood,6),T<u)for(let S=2.1+1.9*(T%2);S<a;S+=3.8){let A=x+.3+(T+1)*(_.W-.6)/u;s.rod([f,S-1.9,P],[A,S,P],.045,"#7a5c3a",F.wood,5)}}for(let T=3.9;T<a+1;T+=1.95){for(let f=0;f<u;f++){let S=x+.3+(f+.5)*(_.W-.6)/u;T<5.2&&_.doors.some(A=>A.main&&Math.abs(Dt(_,A.x,0)[0]-S)<2.2)||r(S,T,(P+p)/2+y*0,(_.W-.6)/u-.03,.05,.85,"#a88656",F.wood,{ao:[1,.5]})}s.rod([x,T-.12,P],[x+_.W,T-.12,P],.045,"#7a5c3a",F.wood,5)}let g=ra(_),M=ia(_).mast,v=s.cur;s.when(M[0],M[1],0,0,[g,0,P+y*.1]),s.rod([g,0,P+y*.1],[g,a+3.4,P+y*.1],.13,"#7a5a38",F.wood,8),s.rod([g,a+2.2,P],[g-1.9,a+3.5,P+y*sa],.09,"#7a5a38",F.wood,6),s.rod([g+.16,a+3.2,P+y*.1],[g+.16,.3,P+y*.1],.024,"#d9c48f",F.cloth,4),s.when(...v),r(g+.9,.25,P+y*.5,.9,.5,.5,fr,yt);{let T=_.doors.filter(A=>A.main).map(A=>Dt(_,A.x,0)[0]),f=A=>Math.min(...T.map(C=>Math.abs(A-C)-3.1),Math.abs(A-g+.3)-3.5,0),S=Array.from({length:40},(A,C)=>x+4+(_.W-10)*C/39).reduce((A,C)=>f(C)>f(A)+.01?C:A);for(let A=0;A<3;A++)for(let C=0;C<4-A;C++)r(S+(C-(3-A)/2)*.84,.18+.36*A,P+y*(.48+.05*(G(C,A,_.n)-.5)),.8-.06*G(C,A),.36,.45,"#b9b3a4",yt,{rot:[0,.1*(G(C,4,A)-.5),0]})}}let E=(_,R,x,y,P,p,a)=>{s.when(7.5,7.99,3);let l=y+P*p,u="#2e2823";for(let g=0;g<x.length-1;g++){let M=x[g],v=x[g+1]-.35,T=(f,S,A)=>[f,S,A];s.quad([T(_,M,l),T(R,M,l),T(R,v,l),T(_,v,l)],[0,0,-P],a[g%a.length],mn,[.9,.7,.35,.5],G(g,_));for(let f of[_,(_+R)/2+G(g,_)*2,R])s.quad([T(f,M,y+P*.5),T(f,M,l),T(f,v,l),T(f,v,y+P*.5)],[f===_?1:-1,0,0],u,mn,[.8,.8,.4,.4],.3);for(let f=0;f<9;f++){let S=_+(R-_)*(f+.5)/9,A=p*(.25+.7*G(f,g,_));r(S,v+.17,l-P*A/2,(R-_)/9-.05,.3,A,g%2?"#6a5c4c":"#5a4c40",yt)}for(let f=0;f<5;f++){let S=_+.6+(R-_-1.2)*f/4,A=G(f,g,9);s.rod([S,v-.1,l],[S+(A-.5)*1.6,v-.2-2.4*A*A,y+P*(.7+2*A)],.09,"#1e1814",F.wood,6)}}for(let g=0;g<7;g++){let M=_+(R-_)*(g+.5)/7,v=x[x.length-1];s.rod([M,v-.3,l],[M+.5*(G(g,4)-.5),v+.9+.8*G(g,5),y+P*1],.08,"#1e1814",F.wood,6)}s.when()};E(229,241.5,[8.9,15,21],5.5,1,5.5,["#8a9a96","#a08a6c"]),E(203,218.5,[7.6,15.2,22.8],-4.9,-1,5.5,["#7a4a3c","#a89a72"]),E(137,147,[7.2,16.5],-5.1,-1,4.5,["#a8905a"]);let I=(_,R,x,y,P,p)=>{for(let a=0;a<P;a++){let l=G(a,_)*6.283,u=Math.sqrt(G(a,R,1)),g=_+Math.cos(l)*u*x/2,M=R+Math.sin(l)*u*y/2,v=1-u,T=.9*v*Math.min(x,y)*.42,f=.16+.34*G(a,7,_);r(g,T+f*.3,M,f*1.5,f*.8,f,p[a%p.length],a%4?yt:F.brick,{rot:[G(a,1)*1.2-.6,l,G(a,2)*1.2-.6]})}s.sheet((a,l)=>{let u=a*6.283;return[_+Math.cos(u)*l*x*.56,.03+.55*Math.min(x,y)*.42*(1-l)**1.3,R+Math.sin(u)*l*y*.56]},18,5,"#a89e8c",yt,{seed:.3,side:-1});for(let a=0;a<5;a++){let l=G(a,_,5)*6.283;s.rod([_-Math.cos(l)*x*.3,.25,R-Math.sin(l)*y*.25],[_+Math.cos(l)*x*.35,.5+.9*G(a,R),R+Math.sin(l)*y*.3],.07,"#2a211a",F.wood,6)}};s.when(7.52,7.93,0),I(214,-3.3,4.6,2,120,["#a3503c","#cfc2a8","#8f8574","#b8aa90"]),I(202,-3.4,3.8,1.9,90,["#a3503c","#cfc2a8","#8f8574"]),I(233,3.9,5.2,2.1,130,["#dcb27a","#cfc2a8","#8f8574","#b39a74"]),I(247,4,3.4,1.5,60,["#dcb27a","#cfc2a8","#8f8574"]),I(142,-3.5,4.6,1.9,100,["#b5a892","#cfc2a8","#8f8574"]),s.when(7.515,7.95,0);for(let _=0;_<260;_++){let R=[[214,-3.2],[203,-3.3],[233,3.6],[246,3.7],[142,-3.3]][_%5],x=G(_,31)*6.283,y=1.6+4.2*G(_,32)**1.6,P=R[0]+Math.cos(x)*y*1.3,p=R[1]+Math.sin(x)*y*.75,a=.05+.13*G(_,8)**2;Math.abs(p)<4.3&&r(P,a*.35,p,a*1.6,a*.8,a*1.2,["#b0a590","#a3503c","#cfc2a8","#8f8574"][_%4],yt,{rot:[.3*G(_,2),_,.3*G(_,3)]})}s.when(7.5,7.97,0);for(let[_,R,x,y,P]of[[18,8.3,1.45,3,[0,1,5,6]],[11,9.9,1.5,3.1,[0,1,5,6]],[18,2,1.4,2.5,[1,5]],[9,10.6,1.5,3.1,[7,8,9,10]],[14,5.9,1.25,2.4,[7,8,9,10]],[12,8,1.35,2.7,[0,4]]]){let p=qe.find(u=>u.n===_),a=ur[_],l=a.xs??Array.from({length:a.n},(u,g)=>p.W*(g+.5)/a.n);for(let u of P)d(...Dt(p,l[u],-.02),p.up?2:0,()=>{for(let g=0;g<6;g++)G(u,g,_)>.12&&r((G(u,g)-.5)*.14,R+.2+g*(y-.3)/6,R<3?.3:.08,x+.35,(y-.3)/6-.07,.04,["#a88a60","#8f744e","#b89a70"][g%3],F.wood,{rot:[0,0,(G(g,u,3)-.5)*.1]})})}for(let[_,R,x]of[[18,0,26.2],[11,0,26.3],[12,1,16]]){let y=qe.find(T=>T.n===_),P=y.up?-1:1,p=y.H,a=y.up?y.X-x:y.X+R,l=x-R,u=y.Z+P*1.25,g=y.Z+P*.45,M=Math.round(l/3.2),v=(T,f=0)=>s.when(7.765+T/180,7.985-T/200,f);for(let T=0;T<=M;T++){let f=a+.3+T*(l-.6)/M;for(let S=0;S<p+1;S+=3.9)if(v(S),s.rod([f,S,u],[f,Math.min(p+1.1,S+3.9),u],.055,"#8f7a58",F.wood,6),T<M){let A=a+.3+(T+1)*(l-.6)/M;s.rod([f,S+.1,u],[A,Math.min(p,S+2),u],.035,"#7a6a4c",F.wood,5)}}for(let T=3.9;T<p+1;T+=1.95){v(T);for(let f=0;f<M;f++){let S=a+.3+(f+.5)*(l-.6)/M;T<5.2&&y.doors.some(A=>A.main&&Math.abs(Dt(y,A.x,0)[0]-S)<2.2)||r(S,T,(u+g)/2,(l-.6)/M-.03,.05,.85,"#a88f64",F.wood,{ao:[1,.5]})}s.rod([a,T+.95,u],[a+l,T+.95,u],.035,"#7a6a4c",F.wood,5)}}s.when();for(let[_,[R,x]]of[[2,0],[1,3],[4,1],[3,2],[6,0],[5,3],[6,3],[7,0],[8,1],[7,3],[8,5],[12,0],[14,0],[9,1],[14,5],[9,4],[18,1],[18,4],[11,0],[11,4]].entries()){let y=qe.find(g=>g.n===R),P=ur[R],p=P.xs??Array.from({length:P.n},(g,M)=>y.W*(M+.5)/P.n),[a,l]=Dt(y,(p[x]+p[x+1])/2,-.12),u=y.up;s.when(6.3+.02*_,99,0),d(a,l,u?2:0,()=>{s.rod([0,4.3+.5,-.3],[0,4.3+.5,1.05],.022,"#22201e",F.metal,6),s.rod([0,4.3-.19,-.3],[0,4.3+.47,.8],.015,"#22201e",F.metal,5);for(let M=0;M<5;M++)s.rod([0,4.3+.25+.16*Math.sin(M*1.3),.25+.16*Math.cos(M*1.3)],[0,4.3+.25+.16*Math.sin(M*1.3+1.3),.25+.16*Math.cos(M*1.3+1.3)],.011,"#22201e",F.metal,4);r(0,4.3+.42,1.02,.34,.05,.34,"#1c1a19",F.metal),r(0,4.3+.5,1.02,.2,.12,.2,"#1c1a19",F.metal),r(0,4.3-.14,1.02,.2,.04,.2,"#1c1a19",F.metal);for(let[M,v]of[[1,1],[1,-1],[-1,1],[-1,-1]])s.rod([M*.14,4.3+.4,1.02+v*.14],[M*.085,4.3-.13,1.02+v*.085],.01,"#1c1a19",F.metal,4);o(0,4.3+.12,1.02,"lantern",6.32+.02*_,99)})}s.when(8.2,99,3),d(174,5,2,()=>{for(let[_,R]of[[-1.5,["#efe9dc","#c0281f"]],[0,["#3a7a4a","#efe9dc","#b8332a"]],[1.5,["#2f4f9a","#e0b840"]]])s.rod([_,8.67,-.05],[_,12.1,2.6],.03,"#8a7a5a",F.metal,6),s.sheet((x,y)=>[_+(x-.5)*.15,11.9-y*1.5-.5*x,2.4-x*1+.06*Math.sin(y*7)],9,7,"#fff",F.cloth,{paint:(x,y)=>R.length===3?R[Math.min(2,x*3|0)]:R[0]==="#efe9dc"?Math.abs(x-.5)<.12||Math.abs(y-.5)<.1?R[1]:R[0]:Math.hypot(x-.5,y-.5)<.3&&Math.hypot(x-.5,y-.5)>.18?R[1]:R[0],aux:(x,y)=>y*.4})});for(let _ of[8.5,18.5,60,122,155.5,192,223,226])for(let R of[0,1]){if(G(_,R)<.35)continue;let x=R?4.3:-4.05;qe.some(y=>y.doors.some(P=>P.main&&y.up===R&&Math.abs(Dt(y,P.x,0)[0]-_)<2.4))||(s.when(8.1,99,0),d(_,x,0,()=>{r(0,.28,0,.62,.56,.62,"#8a5238",yt),i.plant(0,.5,0,2.3,_*7+R,void 0)}))}s.when(8.1,99,0);for(let[_,R]of[[46,0],[115,1],[180,1],[215,0],[249,1]])d(_-1.9,R?3.9:-3.5,R?2:0,()=>{r(0,.75,0,.62,1.3,.05,"#5a1f26",F.metal),r(0,1,.03,.5,.5,.01,"#e8e0cc",yt);for(let x=0;x<5;x++)r(0,.62-x*.07,.03,.42,.025,.01,"#e8dcc4",yt);r(0,.06,0,.6,.06,.4,"#2a2724",F.metal)});s.when();function L(_,R,x,y){let P=ht(y*77+5);s.rod([_,0,R],[_+.15,2.2*x,R],.11*x,"#4a3a2c",F.wood,7);for(let l=0;l<4;l++){let u=l*1.6+P();s.rod([_+.1,1.7*x,R],[_+Math.cos(u)*x*.9,2.9*x,R+Math.sin(u)*x*.9],.05*x,"#4a3a2c",F.wood,5)}let a=y%3===0;for(let l=0;l<260;l++){let u=P()*6.283,g=Math.acos(2*P()-1),M=(.8+.5*P())*x,v=_+Math.cos(u)*Math.sin(g)*M*1.15,T=3.1*x+Math.cos(g)*M*.9,f=R+Math.sin(u)*Math.sin(g)*M*1.1,S=.2+.2*P(),A=P()*6.283,C=Math.cos(A)*S,b=Math.sin(A)*S,D=a&&P()<.07;s.quad([[v-C,T,f-b],[v+b*.5,T-S*.4,f-C*.5],[v+C,T+.05,f+b],[v-b*.5,T+S*.4,f+C*.5]],[Math.cos(u)*Math.sin(g),Math.cos(g)*.7+.35,Math.sin(u)*Math.sin(g)],D?"#d8862a":["#3d4a28","#52602f","#2d3a22","#6a7338","#7a8a5a"][P()*5|0],F.cloth,Array(4).fill(.5+.5*(Math.cos(g)*.5+.5)),P(),0)}}}var ha=[["Palazzo Lazzaro Grimaldi",0,0,[3651,-971,3552,-1241,3364,-1182,3410,-1033,3449,-1049,3500,-918]],["Palazzo Gentile",0,0,[3438,-707,3409,-868,3156,-831,3164,-689]],["Chiesa di Santa Maria Maddalena",0,0,[849,-818,920,-850,935,-818,1141,-903,1131,-937,1223,-973,1232,-1024,1227,-1044,1214,-1057,1195,-1064,1170,-1064,1157,-1058,1149,-1090,1124,-1095,865,-996,836,-968,826,-945,834,-926,810,-916]],["Palazzo Clemente della Rovere",0,0,[-1596,-511,-1756,-557,-1759,-486,-1485,-386,-1442,-550,-1437,-593,-1299,-566,-1257,-803,-1345,-821,-1339,-851,-1250,-843,-1228,-1047,-1401,-1082,-1422,-1092,-1454,-870,-1468,-870,-1480,-786,-1526,-574,-1577,-591]],["Museo d'arte orientale Edoardo Chiossone",0,0,[-836,1121,-765,994,-1111,804,-1180,931]],["Chiesa di San Filippo Neri",0,35.98,[5050,1057,5023,941,4780,996,4803,1113]],["Chiesa di San Siro",0,0,[3967,-164,3756,-286,3572,-366,3580,-391,3520,-418,3470,-290,3386,-325,3360,-330,3323,-306,3315,-287,3319,-254,3341,-228,3481,-163,3443,-71,3700,40,3713,10,3879,84]],["Palazzo di Paolo Giustiniani e di Agostino De Franchi",7,0,[2659,-972,2664,-1241,2513,-1228,2508,-982]],["Palazzo De Franchi - Rebisso - Piaggio",7,0,[2461,-795,2474,-934,2353,-952,2319,-831]],["",7,0,[393,2080,430,2265,572,2236,515,1955,318,1994,337,2091]],["",8,0,[401,903,457,1189,644,1143,517,887]],["",8,0,[503,1887,443,1603,298,1633,358,1918]],["",7,0,[741,1481,718,1374,631,1393,624,1362,714,1343,691,1233,480,1277,532,1525]],["",7,0,[818,2185,761,1905,621,1934,678,2213]],["",6,0,[777,1833,718,1549,546,1584,604,1869]],["",2,0,[-1406,525,-1449,603,-1334,666,-1307,617,-1322,609,-1307,580]],["",0,0,[-578,-634,-397,-557,-334,-643,-395,-670,-410,-653,-537,-707]],["",4,0,[2452,-331,2242,-335,2242,-208,2446,-201]],["",0,0,[967,-834,935,-818,920,-850,849,-818,951,-571,1251,-679,1196,-887,1244,-896,1237,-979,1131,-937,1141,-903,1121,-895,1173,-746,1033,-689]],["",0,0,[658,-625,718,-528,708,-475,882,-477,880,-522,900,-524,844,-657,812,-709]],["Palazzo Gio Carlo Brignole",0,0,[2880,-269,2643,-309,2594,-19,2692,-3,2693,-13,2774,-1,2773,11,2831,21]],["",0,0,[-278,-715,-214,-793,-389,-945,-478,-805]],["",3,0,[1257,-546,1251,-660,977,-559,974,-548]],["",4,0,[1547,-404,1553,-592,1293,-609,1305,-425]],["",7,0,[4281,-1016,4338,-1e3,4390,-1149,4340,-1182]],["",5,0,[3269,-204,3337,-392,3237,-428,3168,-238]],["Palazzo Lomellini Doria Lamba",0,0,[4777,1488,4740,1232,4341,1262,4413,1491]],["Palazzo Raggio",5,0,[3857,1710,3706,1982,3892,2086,4063,1835]],["",10,0,[1419,2447,1365,2175,1147,2218,1201,2490]],["",4,0,[828,1298,945,1218,800,1040,702,1107]],["",5,0,[1943,1372,2011,1365,2016,1418,2103,1409,2101,1385,2111,1384,2095,1221,1928,1235]],["",9,0,[2510,2178,2530,2173,2646,1980,2633,1968,2644,1954,2575,1866,2537,1834,2438,1941,2499,2169]],["",8,0,[1032,1682,812,1725,909,2212,1124,2169,1113,2103,1154,2097,1137,2e3,1095,2008]],["",5,0,[2743,1271,2658,1173,2552,1258,2636,1365]],["Scuola Elementare di Stato Giovanni Daneo",5,0,[2301,1181,2441,1161,2432,1097,2494,1087,2507,1152,2600,1136,2602,1157,2649,1145,2637,1073,2735,1061,2728,946,2285,1012]],["",7,0,[1185,1741,1324,1654,1141,1372,1006,1464]],["",8,0,[-159,2108,-141,2100,-83,1864,-190,1834,-265,2080]],["",5,0,[927,1480,856,1400,781,1404,788,1500,855,1495]],["",5,0,[2910,1789,2828,1734,2724,1911,2682,1886,2671,1899,2647,1874,2630,1877,2610,1907,2641,1945,2655,1945,2749,2014]],["",7,0,[1385,2048,1479,1985,1441,1896,1418,1912,1399,1882,1429,1862,1351,1746,1235,1823]],["Chiesa di San Pancrazio",0,0,[4431,-520,4565,-523,4562,-611,4415,-618,4398,-606,4388,-564,4394,-544]],['Palazzo Giacomo Spinola "dei Marmi"',0,0,[-788,-668,-1005,-749,-1040,-654,-1002,-647,-1037,-553,-876,-492]],["",5,0,[2436,1555,2361,1476,2282,1547,2346,1641]],["Ascensore di Castelletto",4,0,[1563,1475,1577,1436,1550,1357,1468,1384,1493,1473,1519,1489]],["",6,0,[-372,1985,-356,1770,-338,1771,-327,1620,-396,1615,-395,1593,-469,1587,-482,1756,-462,1758,-479,1977]],["",7,0,[-1026,2244,-1061,2085,-1120,2096,-1133,2044,-1048,1975,-1025,2004,-935,1948,-967,1904,-897,1861,-933,1812,-1167,2017,-1220,2010,-1224,2020,-1157,2268]],["",5,0,[-740,1714,-714,1713,-696,1734,-647,1692,-648,1653,-571,1659,-558,1516,-670,1507,-857,1671,-785,1753]],["",0,0,[696,882,655,939,698,1010,806,1030,909,1037,903,892,751,897,741,883]],["",3,0,[2405,1818,2467,1807,2519,1753,2466,1697,2484,1677,2443,1626,2372,1697]],["Palazzo dei Fattinanti",6,0,[2059,-983,2105,-1141,1945,-1100,1964,-998]],["Palazzo Cosma Centurione",0,35.67,[5013,744,4669,718,4712,883,5008,876]],["Palazzo Cipriano Pallavicini",0,33.14,[4872,-228,4704,-195,4683,34,4821,61]],["Palazzo Luciano Spinola di Luccoli",0,0,[-1066,141,-1004,155,-1037,291,-824,343,-804,269,-934,240,-926,204,-1003,186,-963,-2,-818,32,-762,-184,-976,-234]],["Palazzo Spinola-Celesia",5,0,[-1117,-535,-1249,-574,-1298,-346,-1156,-324]],["Palazzo Tomaso Spinola",0,0,[-985,-492,-1117,-535,-1156,-324,-1012,-302]],["Palazzo Spinola di Luccoli-Cervetto",6,0,[-852,-447,-985,-492,-1012,-302,-874,-280]],["Palazzo Giorgio Spinola",7,0,[-1055,96,-976,-234,-1303,-291,-1259,-41,-1166,-44,-1156,-97,-1208,-105,-1203,-157,-1070,-135,-1126,79]],["Palazzo Negrone",4.5,0,[-262,46,-555,-258,-729,-87,-674,-36,-619,-90,-561,-31,-613,22,-513,123,-423,34,-339,116]],["Palazzo Paolo Battista e Nicol\xF2 Interiano",4,0,[-404,174,-204,391,-91,287,-132,248,-100,214,-262,46]],["Palazzo Bartolomeo Lomellini",4,0,[4613,2027,4470,1775,4189,1885,4293,2149]],["Palazzo Giacomo Lomellini",0,0,[4980,1862,4852,1632,4733,1629,4558,1805,4685,2033,4766,1991]],["Palazzo Gio Battista Centurione",0,0,[4579,207,4724,239,4728,215,4739,214,4766,74,4545,42]],["Palazzo Giorgio Centurione",8,0,[4500,157,4446,176,4368,188,4399,417,4548,395]],["Palazzo Nicol\xF2 Spinola di San Luca",0,0,[3889,-672,3884,-686,3965,-706,3944,-799,3850,-775,3839,-806,3777,-789,3828,-652]],["",0,0,[3956,-1102,3840,-1e3,3796,-1050,3763,-1038,3699,-995,3777,-789,3839,-806,3813,-874,3953,-941,3947,-974,4015,-1046]],["",7,0,[4142,-887,4188,-992,4125,-1022,4029,-854,4035,-810,4115,-787,4111,-740,4190,-753,4209,-821,4285,-800,4293,-855]],["",7,0,[4333,-1237,4424,-1315,4389,-1359,4243,-1231,4177,-1159,4259,-1129]],["",5,0,[4463,-1019,4379,-1052,4360,-984,4439,-969]],["",7,0,[4534,-631,4593,-737,4461,-774,4423,-645]],["",9,0,[4593,-737,4624,-790,4477,-824,4461,-774]],["",0,0,[4360,-984,4333,-864,4400,-846,4439,-969]],["",8,0,[4517,-1076,4583,-1020,4640,-1092,4585,-1150]],["",0,0,[4624,-790,4655,-846,4749,-979,4665,-1068,4477,-824]],["",3,0,[4239,-1029,4224,-981,4188,-992,4142,-887,4293,-855,4338,-1e3]],["",0,0,[4111,-740,4121,-628,4264,-655,4285,-800,4209,-821,4190,-753]],["",4,0,[3959,-738,4028,-751,4020,-786,3953,-941,3813,-874,3850,-775,3944,-799]],["",9,0,[3763,-1038,3755,-1065,3820,-1102,3805,-1119,3868,-1163,3910,-1216,3750,-1457,3554,-1379,3699,-995]],["",8,0,[4580,-255,4579,-312,4645,-317,4632,-494,4383,-503,4386,-327,4454,-326,4457,-253]],["",7,0,[4797,-304,4862,-359,4848,-392,4796,-412,4800,-433,4736,-444,4736,-434,4657,-434,4662,-320,4675,-239,4802,-277]],["",0,28.43,[4938,8,4956,-41,4977,-34,4989,-64,5034,-49,5109,-271,5005,-354,4899,-228,4853,-27]],["",0,19.12,[4831,367,4909,360,4908,330,4839,313]],["",0,23.87,[4938,8,4892,-13,4873,55,4918,65]],["",0,13.84,[4845,486,4903,491,4907,408,4848,408]],["",0,22.72,[4809,483,4845,486,4848,408,4814,409]],["",0,30.58,[4647,596,4661,659,4967,692,4958,538,4813,519,4818,606]],["",0,34.18,[4932,1300,4923,1225,4895,1092,4803,1113,4809,1148,4799,1150,4838,1331]],["",5,0,[4198,10,4338,46,4430,5,4368,-46,4308,-82,4271,-32,4235,-55]],["",0,31.01,[4809,483,4814,409,4781,409,4785,367,4831,367,4839,313,4589,248,4627,466]],["",7,0,[4457,-253,4454,-326,4386,-327,4388,-179,4505,-168,4504,-253]],["",7,0,[4802,-277,4860,-300,4955,-384,4800,-433,4796,-412,4848,-392,4862,-359,4797,-304]],["",0,35.09,[4724,239,5013,315,5024,250,4992,242,5016,123,4766,74,4739,214,4728,215]],["",0,28.19,[5013,315,5073,329,5091,242,5074,236,5095,139,5016,123,4992,242,5024,250]],["",5.5,0,[4662,-320,4579,-312,4580,-255,4538,-253,4539,-170,4600,-175,4665,-236,4675,-239]],["",0,0,[4281,432,4268,325,4250,328,4257,421,4247,424,4259,497,4269,505,4405,468,4399,417]],["",0,0,[4725,1192,4694,1042,4479,1068,4478,1042,4303,1062,4308,1087,4337,1085,4339,1099,4480,1083,4482,1178,4594,1172,4596,1209]],["Palazzo Lomellini-Dodero",7,0,[4657,900,4609,729,4325,803,4104,841,4188,975,4312,954,4295,884,4343,871,4356,940]],["",7,0,[4176,-167,4147,-204,4081,-115,4115,-93,4109,-84,4151,-56,4179,-98,4142,-127]],["",0,0,[4341,-346,4279,-343,4252,-397,4184,-358,4165,-382,4181,-393,4141,-434,4035,-391,4127,-283,4124,-277,4253,-173,4265,-218,4340,-186]],["",6,0,[4308,-82,4176,-167,4142,-127,4271,-32]],["",0,0,[4480,1083,4339,1099,4337,1085,4308,1087,4303,1062,4689,1021,4671,937,4219,1004,4269,1111,4287,1105,4339,1208,4483,1201]],["",5,0,[4509,500,4566,481,4548,395,4399,417,4405,468,4496,467]],["",5,0,[4169,326,4174,412,4128,415,4139,491,4150,525,4259,497,4247,424,4254,422,4249,312]],["",0,0,[4290,-504,4271,-622,4057,-575,4089,-460]],["",0,0,[4055,310,4059,370,4132,365,4132,310]],["",3,0,[4339,1208,4287,1105,4269,1111,4326,1231,4484,1217,4483,1201]],["",0,0,[4055,310,3924,311,3922,339,3974,335,3976,403,4057,398]],["",6,0,[4111,218,4113,198,4170,203,4187,119,4172,49,4024,20,3960,207]],["",0,0,[4235,314,4222,218,4080,235,4084,309,4167,311,4169,326]],["",4,0,[4372,216,4303,229,4317,319,4268,325,4281,432,4399,417]],["",6,0,[4355,-114,4360,-180,4360,-347,4341,-346,4340,-186,4265,-218,4253,-173]],["",5,0,[4165,723,4156,725,4136,601,4022,590,3920,607,4088,818,4178,803]],["",0,0,[3924,311,4084,309,4080,235,3892,229,3826,387,3914,405]],["",1,0,[4306,722,4374,706,4346,610,4144,651,4156,725,4165,723,4178,803,4318,780]],["",0,0,[4128,415,3906,434,3814,413,3783,482,3889,579,4033,568,4105,576,4110,495,4139,491]],["",6,0,[4122,1078,4084,1019,3977,1028,3932,887,3978,861,3935,800,3888,848,3772,1039,3752,1090,4060,1098]],["",4,0,[2512,-197,2512,-154,2250,-156,2250,-88,2242,-88,2242,-45,2555,-46,2570,-175,2594,-313,2452,-331,2446,-201]],["",8,0,[4123,1263,4057,1268,4054,1170,3890,1146,3888,1183,3864,1183,3863,1210,3904,1205,3908,1271,3966,1271,3963,1325,3898,1312,3892,1325,3849,1317,3848,1348,3996,1374,4142,1380]],["",0,0,[3669,1242,3718,1228,3700,1150,3708,1089,3760,986,3701,904,3664,832,3698,820,3695,768,3593,798,3649,953,3698,1037,3683,1039,3673,1139,3664,1139]],["",2,0,[2210,-376,2221,-525,2060,-553,2063,-576,1942,-583,1947,-376]],["",2,0,[4084,1019,3978,861,3932,887,3977,1028]],["",6,0,[4214,1234,4148,1107,4074,1117,4074,1241]],["",0,0,[3673,1139,3679,1073,3568,1074,3585,1140]],["",7,0,[4139,1262,4161,1391,4139,1394,4134,1491,4296,1485,4218,1255]],["",0,0,[3034,-846,2894,-856,2892,-786,2954,-781,2951,-731,2886,-740,2881,-696,3036,-679]],["",7,0,[3065,-250,3077,-307,3020,-314,3029,-364,3086,-347,3100,-412,2958,-442,2942,-365,2892,-375,2887,-290]],["",0,0,[3421,-665,3419,-546,3614,-553,3619,-570,3687,-571,3679,-464,3796,-455,3771,-598,3752,-651,3634,-641,3630,-681]],["",9,0,[3109,693,3140,705,3163,761,3216,763,3213,754,3334,754,3391,728,3364,659,3148,541,3124,582,3133,606]],["",6,0,[3451,612,3467,580,3509,604,3535,559,3588,588,3643,576,3668,550,3553,480,3124,287,3069,289,3070,374,3121,370,3121,411,3104,472,3107,483,3135,498,3167,430,3437,551,3414,595]],["",0,0,[3077,-307,3086,-347,3029,-364,3020,-314]],["",6,0,[2848,-337,2858,-458,2661,-500,2649,-383]],["",0,0,[3540,-746,3469,-741,3471,-708,3542,-717]],["",4,0,[2649,-383,2645,-350,2847,-312,2848,-337]],["",8,0,[4057,-575,3894,-530,3965,-434,4089,-460]],["",0,0,[2958,-442,2898,-455,2892,-375,2942,-365]],["",5,0,[3520,-418,3368,-439,3358,-396,3492,-340]],["",0,0,[3793,-378,3671,-415,3653,-347,3774,-296]],["",0,0,[3073,-728,3071,-845,3034,-846,3036,-725]],["",0,0,[2863,-504,2874,-579,2814,-591,2804,-515]],["",0,0,[3164,-276,3189,-348,3204,-443,3146,-456,3116,-289]],["",3,0,[3091,-160,3044,-177,3043,-157,2961,-172,2961,57,3060,81]],["",0,0,[3128,-685,3113,-841,3071,-845,3073,-728,3036,-725,3036,-679]],["",0,0,[3724,-743,3666,-935,3580,-905,3598,-795,3588,-794,3597,-726]],["",3,0,[3343,-102,3153,-149,3145,-49,3299,-17]],["",0,0,[3421,-665,3161,-648,3144,-483,3215,-481,3219,-535,3419,-546]],["",0,0,[3614,-553,3219,-535,3215,-481,3458,-464,3603,-463]],["",0,0,[3588,-794,3598,-795,3580,-905,3464,-871,3469,-741,3540,-746,3542,-717,3597,-726]],["",0,0,[3104,-458,3136,-647,2997,-643,2969,-554,3006,-549,3009,-569,3075,-559,3048,-466]],["",0,0,[2814,-591,2874,-579,2884,-658,2690,-704,2675,-536,2804,-515]],["",0,0,[2886,-740,2951,-731,2954,-781,2892,-786,2888,-759,2810,-772,2799,-714,2881,-696]],["",0,0,[3075,-559,3009,-569,3006,-549,2969,-554,2997,-643,2927,-652,2906,-492,3048,-466]],["",3,0,[3164,-145,3183,-233,3168,-238,3181,-274,3116,-289,3091,-160]],["",0,0,[3456,-100,3481,-163,3361,-216,3326,-241,3293,-170]],["",0,0,[2810,-772,2888,-759,2894,-856,2702,-871,2692,-734,2799,-714]],["",0,0,[3828,-652,3863,-555,4053,-599,4028,-751,3959,-738,3965,-706,3884,-686,3889,-672]],["",5.5,0,[3110,-865,3086,-1036,3021,-1029,3026,-985,2926,-983,2924,-1021,2867,-1020,2866,-969,2876,-967,2883,-885]],["",3,0,[2843,-1124,2772,-1119,2773,-1106,2723,-1105,2723,-1139,2778,-1136,2776,-1193,2699,-1194,2697,-1039,2849,-1046]],["",0,0,[2308,-1325,2237,-1296,2e3,-1242,2027,-1120,2168,-1158,2160,-1204,2232,-1195,2228,-1150,2343,-1133,2352,-1221]],["",6,0,[3021,-1029,3086,-1037,3058,-1283,2870,-1272,2871,-1144,2778,-1136,2723,-1139,2723,-1105,2773,-1106,2772,-1119,2843,-1124,2849,-1046,2866,-1047,2868,-1040,3020,-1047]],["",6,0,[2221,-562,2270,-804,2133,-841,2104,-578]],["",7,0,[2064,-577,2099,-849,1958,-888,1941,-584]],["",2,0,[1932,98,2059,98,2059,50,1932,51]],["",0,0,[1764,-379,1908,-374,1916,-896,1794,-926]],["",7,0,[2606,-350,2618,-498,2248,-521,2237,-391]],["",6,0,[2486,-1064,2492,-1223,2391,-1212,2374,-1076]],["",8,0,[1557,-619,1565,-788,1436,-811,1287,-827,1289,-639]],["",0,0,[1577,-399,1727,-384,1754,-938,1633,-973,1608,-842]],["",5,0,[2870,-1272,2700,-1251,2699,-1194,2776,-1193,2778,-1136,2871,-1144]],["Palazzo Jacopo Spinola",6.5,0,[2876,-967,2866,-969,2867,-1022,2698,-1023,2699,-895,2883,-885]],["",0,0,[1568,-827,1581,-905,1469,-934,1466,-919,1329,-939,1325,-953,1284,-955,1287,-863]],["",5,0,[-744,-925,-722,-1312,-955,-1373,-974,-1318,-1e3,-1322,-1012,-1296,-956,-1275,-932,-1334,-887,-1316,-902,-1268,-886,-1263,-908,-1176,-832,-1149,-867,-1042,-998,-1083,-1007,-1043,-1045,-1054,-1055,-1022]],["",0,0,[-1480,-786,-1542,-800,-1569,-665,-1509,-651]],["",0,0,[-1260,-1174,-1356,-1203,-1375,-1106,-1276,-1085]],["",0,0,[-1442,-550,-1307,-517,-1299,-566,-1437,-593]],["",0,0,[-1612,-1090,-1546,-1165,-1617,-1227,-1685,-1150]],["",0,0,[-1590,-535,-1651,-551,-1639,-574,-1702,-594,-1721,-548,-1596,-511]],["",7,0,[-1133,-834,-764,-713,-746,-878,-1086,-988,-1107,-902,-1116,-905]],["",0,0,[-1225,-1075,-1200,-1243,-1342,-1279,-1356,-1203,-1260,-1174,-1276,-1085]],["",0,0,[-1049,-1099,-1043,-1127,-991,-1110,-973,-1169,-1168,-1232,-1181,-1134]],["",0,0,[-1116,-905,-1107,-902,-1086,-988,-1196,-1024,-1212,-862,-1133,-834]],["",0,0,[-1045,-1054,-1007,-1043,-998,-1083,-1181,-1134,-1192,-1065,-1055,-1022]],["",0,0,[-1005,-749,-1194,-819,-1203,-695,-1222,-601,-1155,-584,-1135,-670,-1040,-654]],["",4,0,[2807,1403,2864,1484,2968,1401,2906,1331,2884,1347,2866,1323,2763,1411,2717,1361,2613,1448,2676,1511]],["",0,0,[3056,1093,3273,1032,3174,929,3053,981,3009,897,2894,957,2933,1033,3005,998]],["",0,0,[3501,1450,3479,1532,3494,1549,3493,1569,3645,1607,3652,1588,3695,1600,3701,1575,3510,1535,3530,1458]],["",10,0,[3695,1600,3706,1631,3683,1673,3665,1663,3525,1881,3559,1904,3731,1637,3727,1601,3716,1585,3701,1575]],["",6,0,[3219,1295,3214,1334,3165,1318,3080,1520,3210,1548,3286,1368,3326,1386,3344,1340,3271,1310]],["",6,0,[3485,1279,3559,1264,3342,833,3295,857,3281,837,3236,855,3178,831,3131,884,3340,1046,3422,1305]],["",3,0,[2822,925,2851,1037,2888,1003,2955,1086,3041,1066,3005,998,2933,1033,2894,957,2925,944,2900,903]],["",4,0,[3281,1224,3282,1174,3340,1146,3285,1048,3218,1067,3213,1267,3181,1267,3180,1291,3219,1295,3271,1310,3278,1288,3394,1327,3376,1245]],["",6,0,[3559,1349,3743,1407,3782,1397,3796,1374,3791,1344,3773,1319,3757,1317,3755,1323,3766,1330,3772,1342,3772,1360,3753,1383,3705,1369,3711,1351,3640,1332,3632,1356,3614,1351,3621,1328,3562,1314,3548,1329,3530,1334,3509,1414,3539,1423]],["",1,0,[2987,1559,2939,1481,2878,1536,2896,1587]],["",0,0,[2797,1087,2760,1138,2779,1158,2826,1123]],["",2,0,[1079,-878,967,-834,985,-795,1091,-842]],["",0,0,[2846,1148,2778,1196,2798,1224,2870,1166]],["",2,0,[2575,1866,2628,1805,2594,1773,2537,1834]],["",6,0,[539,-759,510,-818,423,-795,454,-723]],["",1,0,[2470,1385,2444,1328,2403,1345,2437,1410]],["",6,0,[812,-709,730,-840,577,-759,658,-625]],["",5,0,[3109,1526,3023,1650,3037,1663,3121,1601,3158,1537]],["",3,0,[1173,-746,1121,-895,1079,-878,1138,-732]],["",3,0,[2436,1555,2515,1481,2470,1385,2361,1476]],["",5,0,[2906,1331,2840,1260,2717,1361,2763,1411,2866,1323,2884,1347]],["",4,0,[2999,1329,3091,1262,3020,1117,2943,1192,2993,1277,2973,1291]],["",0,0,[819,-477,815,-438,915,-441,917,-525,880,-522,882,-477]],["",2,0,[2729,973,2830,952,2822,925,2871,911,2836,833,2725,867]],["",3,0,[3009,897,3053,981,3100,959,3064,855,2946,763,2917,788,2989,908]],["",2,0,[2547,1748,2602,1694,2554,1642,2569,1618,2512,1558,2443,1626]],["",6,0,[2968,1401,3026,1356,2999,1329,2973,1291,2899,1211,2840,1260]],["",0,0,[2888,1003,2797,1087,2846,1148,2870,1166,2955,1086]],["",7,0,[2602,1694,2704,1589,2758,1549,2772,1559,2864,1484,2807,1403,2676,1511,2569,1618,2554,1642]],["",0,0,[-1112,343,-994,371,-998,394,-876,419,-862,360,-843,368,-836,338,-1037,291,-1004,155,-1066,141]],["",7,0,[103,1087,127,947,-94,969,-203,1071,-159,1134,-75,1075]],["",0,0,[-632,-1081,-526,-1039,-462,-1111,-438,-1102,-400,-1167,-433,-1183,-445,-1172,-545,-1206,-533,-1260,-620,-1285]],["",0,0,[-1234,128,-1197,121,-1117,159,-1126,79,-1070,-135,-1203,-157,-1208,-105,-1156,-97,-1166,-44,-1259,-41]],["",5,0,[-1286,21,-1308,-107,-1350,-100,-1378,-250,-1494,-229,-1495,-237,-1543,-229,-1525,-129,-1456,-145,-1427,-3,-1376,-13,-1366,38]],["",0,0,[-1793,152,-1687,317,-1672,314,-1717,169,-1358,74,-1376,-13,-1427,-3,-1417,45,-1597,81]],["",0,0,[42,1671,116,1641,113,1508,88,1507,89,1381,24,1383,27,1441,-32,1447,-31,1526,25,1522]],["",6,0,[-272,1286,-146,1155,-203,1071,-362,1222]],["",0,0,[249,-275,250,-364,114,-493,59,-434,40,-449,16,-422,0,-433,-16,-421,-54,-456,-64,-443,11,-366,14,-276]],["",8,0,[243,1355,289,1344,297,1391,253,1401,280,1525,356,1508,362,1554,430,1539,354,1177,251,1190,186,1177]],["",0,0,[-54,-456,-16,-421,0,-433,16,-422,40,-449,59,-434,114,-493,-169,-770,-207,-724,-141,-649,-129,-661,-46,-570,-125,-503,-64,-443]],["",0,0,[-1576,291,-1588,223,-1565,215,-1533,349,-1635,370,-1579,452,-1564,445,-1574,423,-1453,406,-1503,198,-1236,127,-1243,67,-1275,76,-1286,21,-1366,38,-1358,74,-1717,169,-1672,314]],["",0,0,[-234,789,-60,703,-44,725,-23,712,16,799,187,676,164,649,203,623,147,504,-126,628,-151,553,-171,538,-299,603,-279,654,-293,660]],["",0,0,[-171,538,-151,553,13,473,12,395,-91,287,-204,391,-185,412,-330,554,-287,595]],["",0,0,[-370,-976,-301,-920,-269,-962,-346,-1015]],["",0,0,[-509,-813,-419,-962,-487,-991,-570,-839]],["",4,0,[-1543,-229,-1556,-301,-1731,-269,-1718,-195]],["",0,0,[-353,687,-325,754,-262,724,-293,660]],["",3,0,[-135,-200,-57,-276,-133,-360,-213,-285]],["",0,0,[-245,-492,-213,-461,-171,-499,-208,-535]],["",0,0,[-22,1182,96,1131,103,1087,-3,1079]],["",0,0,[-57,-276,-29,-304,-51,-383,-78,-411,-133,-360]],["",0,0,[62,1822,118,1810,116,1641,42,1671]],["",0,0,[-410,-653,-395,-670,-334,-643,-301,-688,-501,-773,-537,-707]],["",0,0,[-405,-991,-333,-1112,-411,-1149,-438,-1102,-462,-1111,-526,-1039]],["",0,0,[-51,1279,-78,1402,25,1401,16,1276]],["",0,0,[-185,-815,-37,-980,-154,-1093,-254,-1166,-346,-1015,-269,-962,-301,-920]],["",0,0,[-272,-646,-125,-503,-46,-570,-129,-661,-141,-649,-207,-724]],["",7,0,[354,1177,299,911,185,929,186,1177,251,1190,246,1120,291,1110,306,1185]],["",0,0,[-41,1524,-98,1507,-163,1736,-61,1765,-14,1609,33,1596,25,1522]],["Palazzo Spinola di Luccoli-Balestrino",5,0,[-293,-617,-395,-482,-213,-285,-78,-411,-171,-499,-213,-461,-245,-492,-208,-535]],["",0,0,[-559,977,-497,963,-481,1024,-425,1017,-423,939,-445,898,-526,913]],["",0,0,[121,1333,99,1165,-36,1211,-35,1279,16,1276,24,1383,89,1381,88,1507,113,1508]],["",0,0,[-629,-1041,-648,-661,-612,-639,-527,-786,-582,-813,-487,-991]],["",6,0,[-1494,-229,-1378,-250,-1350,-100,-1308,-107,-1334,-293,-1516,-347]],["",5,0,[241,-422,274,-491,303,-465,349,-548,327,-598,256,-557,166,-677,131,-653,139,-645,63,-580]],["",0,0,[1705,-992,1722,-1076,1637,-1103,1665,-1168,1617,-1198,1538,-1262,1471,-1325,1376,-1214,1491,-1172,1464,-1056]],["",0,0,[560,-802,715,-881,830,-1021,880,-1062,972,-1120,999,-1126,969,-1180,943,-1167,851,-1287,702,-1161,769,-1083,644,-946,563,-1007,530,-944,522,-910]],["",5,0,[206,-1181,116,-1085,214,-985,154,-932,280,-792,352,-812,301,-878,346,-915,351,-903,402,-940,284,-1112,399,-1210,419,-1189,453,-1223,496,-1174,537,-1213,485,-1270,510,-1297,450,-1371]],["",0,0,[383,-825,435,-844,402,-940,351,-903]],["",3,0,[1637,-1103,1722,-1076,1721,-1138,1664,-1162]],["",0,0,[256,-557,327,-598,263,-741,166,-677]],["",6,0,[1223,-1142,1196,-1289,1071,-1231,1106,-1130]],["",7,0,[1037,-1216,970,-1180,1002,-1125,1064,-1153]],["",0,0,[382,-973,441,-1012,390,-1046,359,-1010]],["",6,0,[506,-987,544,-1036,469,-1108,412,-1048]],["",0,0,[435,-844,491,-865,495,-973,441,-1012,382,-973,402,-940]],["",6,0,[1014,-1104,1106,-1130,1071,-1228,1040,-1214,1064,-1153,1002,-1125]],["",0,0,[1256,-1238,1258,-1125,1272,-1106,1464,-1056,1491,-1172,1247,-1260]],["",0,0,[453,-1223,419,-1189,399,-1210,284,-1112,344,-1029,496,-1174]],["",2,0,[1803,-1163,1777,-1269,1816,-1279,1807,-1305,1727,-1288,1755,-1163]],["",5,0,[3619,2253,3712,2103,3655,2066,3674,2036,3526,1948,3495,1991,3645,2081,3562,2218]],["",8,0,[3114,2005,3113,1943,3123,1851,3023,1828,2997,1904,2979,1983]],["",5,0,[3158,1946,3178,2129,3267,2189,3404,1961,3331,1912,3275,1998,3169,1929]],["",4,0,[3293,2207,3442,1986,3404,1961,3377,2014,3267,2189]],["",5,0,[4490,2151,4485,2156,4522,2224,4515,2229,4568,2372,4617,2537,4574,2559,4583,2597,4801,2517,4742,2256,4613,2027,4454,2088]],["",5,0,[3348,2392,3364,2308,3374,2312,3411,2255,3333,2208,3282,2291,3249,2267,3220,2323,3254,2338,3242,2364]],["",1,0,[4131,2112,4105,2154,4245,2189,4123,1873,4144,1842,4156,1796,4145,1768,4051,1745,4023,1807,4063,1835,4047,1861]],["",0,0,[4845,2222,4874,2322,4897,2374,4948,2405,5177,2342,5164,2297,5040,1981,4923,2036,4934,2072,4907,2081,4922,2127,4992,2101,5009,2142,5e3,2146,5012,2213,4982,2222,4979,2211,4968,2214,4955,2163,4841,2192]],["",6,0,[3826,2194,3998,2243,4004,2220,4071,2237,4075,2260,4118,2274,4145,2263,4163,2273,4163,2290,4188,2352,4234,2336,4203,2256,4188,2242,3879,2161,3864,2161,3839,2185,3792,2157,3757,2225,3802,2249]],["",3,0,[1989,1230,1984,1167,1921,1174,1928,1235]],["",0,0,[4903,2085,4870,1993,4808,2030,4843,2102]],["",4,0,[4293,2149,4392,2398,4490,2360,4391,2112]],["",4,0,[3017,2131,3017,2041,2923,2022,2901,2132]],["",2,0,[4023,1807,4037,1783,3909,1706,3894,1730]],["",0,0,[2700,2219,2741,2154,2702,2137,2660,2201]],["",4,0,[2951,1801,2908,1875,2997,1904,3023,1828]],["",6,0,[3275,1998,3331,1912,3228,1842,3170,1928]],["",2,0,[3777,2353,3816,2333,3829,2361,3841,2357,3857,2390,3891,2346,3796,2275,3748,2331]],["",4,0,[2125,1231,2118,1154,1984,1167,1989,1230,2095,1221,2096,1234]],["",5,0,[4872,2184,4843,2102,4808,2030,4792,2040,4766,1991,4685,2033,4783,2202]],["",1,0,[3123,1851,3132,1805,3117,1781,3165,1658,3127,1644,3033,1749,3037,1768,3023,1828]],["",7,0,[1316,2131,1300,2049,1249,2059,1221,1918,1085,1945,1095,2008,1137,2e3,1154,2097,1113,2103,1124,2169]],["",5,0,[-1167,2017,-933,1812,-897,1861,-871,1855,-872,1803,-928,1738,-1220,2010]],["",4,0,[-652,2149,-648,2049,-605,2052,-571,1659,-648,1653,-647,1692,-696,1734,-702,1826,-736,1824,-746,1962,-705,1964,-708,2009,-736,2007,-745,2139]],["",0,0,[108,2315,105,2351,157,2331,137,2228,117,2033,76,2030,-47,2036,-45,2128,56,2121,57,2161,86,2166,84,2207,36,2195,-2,2277]],["",0,0,[873,1586,855,1495,788,1500,795,1588]],["",5,0,[-1002,2034,-914,1977,-935,1948,-1025,2004]],["",3,0,[1564,2254,1507,2076,1429,2101,1486,2279]],["",0,0,[-449,2071,-444,2e3,-523,1994,-528,2066]],["",0,0,[217,1486,188,1336,152,1347,153,1497]],["",2,0,[-1052,2306,-959,2314,-976,2259,-1026,2244,-1057,2250]],["",1,0,[-618,2198,-605,2052,-648,2049,-657,2194]],["",0,0,[193,1792,192,1751,281,1746,275,1541,149,1548,156,1794]],["",4,0,[802,1688,936,1674,932,1643,887,1654,873,1586,795,1588]],["",1,0,[1048,1265,912,1369,1006,1464,1141,1372]],["",0,0,[117,2033,114,1883,-12,1877,-11,1972,70,1974,76,2030]],["",0,0,[-558,1516,-541,1501,-595,1441,-670,1507]],["",6,0,[-658,2200,-652,2149,-745,2139,-748,2196]],["",0,0,[-108,2157,-117,2187,-128,2185,-145,2229,-2,2277,36,2195]],["",5,0,[-589,2323,-572,2204,-657,2194,-658,2200,-711,2197,-722,2312]],["",0,0,[-540,2065,-547,2152,-531,2153,-535,2197,-459,2203,-449,2071]],["",0,0,[-822,1807,-817,1768,-803,1769,-785,1753,-857,1671,-928,1738,-872,1803]],["",8,0,[321,2260,266,2130,255,2014,154,2019,161,2190,185,2302,265,2268,271,2280]],["",4,0,[1023,1619,927,1480,855,1495,887,1654]],["",1,0,[702,-1161,661,-1123,702,-1079,656,-1027,610,-1061,563,-1007,644,-946,769,-1083]],["",1,0,[544,-1036,581,-1075,546,-1111,617,-1178,643,-1160,674,-1184,615,-1246,469,-1108]],["",5,0,[2841,2165,2843,2239,3029,2235,3031,2271,3016,2270,3020,2305,2995,2308,2999,2355,3021,2357,3020,2379,3134,2375,3136,2311,3114,2153]],["",5,0,[3108,2128,3114,2005,3018,1986,3017,2131]],["",0,0,[4141,-434,4114,-466,3986,-438,4035,-391]],["Palazzo Albini",0,0,[1828,1397,1819,869,1932,867,1930,761,1534,769,1532,670,1250,676,1262,1303,1645,1295,1647,1401]],["",0,34.79,[5027,-15,4956,-41,4918,65,4994,79]],["",0,0,[4915,1916,4933,1961,5010,1929,4989,1867]],["",0,0,[-1361,-1181,-1417,-1188,-1424,-1148,-1374,-1134]],["",0,0,[-869,2033,-959,2038,-959,2130,-867,2126]],["",0,0,[-855,701,-894,760,-636,910,-605,853]],["",0,0,[-1283,242,-1274,229,-1286,140,-1335,151,-1320,235]],["",0,0,[2902,792,2899,750,2837,752,2842,788,2800,805,2803,834]],["Palazzo De Franchi - Aymerito - Guala",6,0,[2654,-919,2474,-934,2461,-795,2651,-749]],["Palazzo Pallavicini-Fabiani",7,0,[4964,-586,4941,-562,4884,-588,4834,-458,4962,-392,5132,-598,5082,-637,5055,-599,4997,-644]],["Palazzo Alessandro Saluzzo",0,30.58,[4813,519,4627,505,4647,596,4818,606]],["",3,0,[-1516,-347,-1565,-353,-1550,-270,-1503,-279]],["",1,0,[-1556,-301,-1565,-353,-1745,-333,-1731,-269]],["",2,0,[1964,-998,1953,-931,2042,-910,2059,-983]],["",1,0,[-23,712,-44,725,-60,703,-234,789,-219,824,-87,820,16,799]],["",0,0,[3743,-696,3630,-681,3634,-641,3752,-651]],["",0,0,[3793,-378,3796,-455,3679,-464,3671,-415]],["",0,0,[-1451,1112,-1504,1193,-1472,1214,-1419,1133]],["Palazzo Galliera",0,0,[2728,946,2720,752,2516,756,2515,697,2098,705,2101,603,2060,602,2062,829,2556,807,2565,970]],["",3,0,[3376,1245,3340,1146,3282,1174,3281,1224]],["",0,0,[3422,1305,3405,1358,3470,1344,3485,1279]],["Manena Hostel",0,0,[926,-302,925,-432,810,-431,809,-461,702,-460,702,-479,625,-478,626,-299]],["",4,0,[4565,-523,4668,-514,4677,-573,4562,-611]],["",6,0,[4388,-179,4375,-87,4471,-31,4528,-147,4505,-168]],["",6,0,[4463,42,4347,87,4368,188,4446,176,4500,157]],["",6,0,[4343,146,4325,67,4203,45,4222,153]],["",5,0,[4303,229,4253,235,4268,325,4317,319]],["",0,0,[3601,266,3372,164,3474,-59,3443,-71,3456,-100,3377,-133,3249,180,3317,214,3298,257,3747,447,3879,84,3713,10]],["",6,0,[3281,102,3135,25,3111,111,3249,180]],["",5,0,[3135,25,3153,-149,3091,-160,3060,81,3111,111]],["",5,0,[1898,-1028,1902,-1061,1834,-1070,1828,-1034,1804,-1039,1810,-1097,1753,-1104,1736,-971,1928,-923,1938,-1016]],["",3,0,[1810,-1097,1803,-1163,1755,-1163,1753,-1104]],["",7,0,[1916,-1110,1906,-1162,1803,-1163,1810,-1113]],["",7,0,[1906,-1162,1890,-1300,1777,-1269,1803,-1163]],["",1,0,[1931,551,2109,551,2106,486,1930,490]],["",8,0,[4239,-1029,4259,-1129,4189,-1155,4125,-1022,4188,-992,4224,-981]],["",7,0,[4409,-874,4400,-846,4333,-864,4304,-690,4416,-676,4458,-863]],["",7,0,[4424,-1315,4333,-1237,4426,-1165,4401,-1123,4430,-1106,4419,-1093,4486,-1041,4585,-1150]],["",7,0,[4409,-874,4475,-862,4583,-1020,4517,-1076,4463,-1019,4439,-969]],["",7,0,[4049,-293,3929,-421,3870,-339,4e3,-242]],["",7,0,[4e3,-242,4053,-197,4025,-160,4079,-117,4147,-204,4049,-293]],["",6,0,[4179,-98,4151,-56,4109,-84,4115,-93,4081,-115,4046,-35,4198,10,4235,-55]],["",7,0,[4509,500,4496,467,4405,468,4312,492,4357,648,4580,564,4566,481]],["",5,0,[4609,729,4598,664,4440,707,4456,772]],["",6,0,[4598,664,4580,564,4357,648,4380,725]],["",4,0,[4412,715,4380,725,4374,706,4306,722,4318,780,4423,753]],["",0,0,[-493,1346,-595,1441,-541,1501,-431,1414]],["",0,0,[-294,1372,-325,1339,-272,1286,-362,1222,-493,1346,-431,1414,-417,1405,-402,1420,-369,1388,-340,1415,-366,1442,-270,1515,-153,1388,-241,1313]],["",0,0,[-153,1388,-78,1159,-111,1101,-159,1134,-146,1155,-325,1339,-294,1372,-241,1313]],["Palazzo Spinola di Pellicceria",5,0,[3326,-1170,3153,-1115,3219,-863,3402,-890]],["Palazzo Gerolamo Grimaldi",5.5,0,[2943,261,3067,260,3094,287,3124,287,3116,249,3099,216,3069,191,2589,198,2596,521,2948,487]],["",7,0,[4964,-586,4997,-644,5055,-599,5082,-637,5132,-598,5175,-652,4936,-819,4749,-979,4655,-846,4534,-631,4619,-623,4611,-599,4719,-566,4726,-590,4790,-554,4774,-512,4676,-529,4669,-479,4825,-441,4884,-588,4824,-616,4853,-657]],["Palazzo di Francesco Borsotto",6,0,[2633,-543,2649,-706,2343,-781,2328,-717,2285,-725,2256,-557]],["",7,0,[3760,986,3792,930,3908,766,3825,663,3725,584,3668,550,3643,576,3614,623,3489,687,3458,622,3439,657,3470,749,3510,731,3519,752,3541,741,3551,771,3579,760,3593,798,3695,768,3698,820,3730,876,3701,904]],["",11,0,[3762,1294,3705,1274,3702,1287,3631,1271,3623,1254,3638,1203,3599,1201,3576,1296,3490,1291,3476,1336,3490,1340,3483,1366,3451,1351,3432,1355,3398,1493,3258,1716,3427,1829,3431,1821,3525,1881,3665,1663,3683,1673,3706,1631,3695,1600,3652,1588,3645,1607,3493,1569,3494,1549,3479,1532,3501,1450,3530,1458,3539,1423,3509,1414,3530,1334,3558,1322,3562,1314,3621,1328,3614,1351,3632,1356,3640,1332,3711,1351,3705,1369,3753,1383,3772,1360,3772,1342,3766,1330,3755,1323]],["",7,0,[3133,606,3124,582,3104,472,3025,481,3034,546,2997,551,2999,564,2953,571,2956,581,2922,583,2943,731,3023,794,3125,756,3109,693]],["",6,0,[590,-578,614,-605,539,-759,454,-723,423,-795,302,-750,391,-540,508,-555]],["",0,0,[-5,-1006,156,-1190,-68,-1344,-152,-1215,-180,-1230,-206,-1181]],["",3,0,[-762,288,-550,84,-613,22,-561,-31,-619,-90,-674,-36,-729,-87,-805,-13,-818,32,-963,-2,-1003,186,-926,204,-934,240,-804,269]],["",5,0,[163,-875,42,-994,-139,-803,63,-580,139,-645,131,-653,263,-741]],["",7,0,[2069,2310,2019,2141,1768,2215,1819,2384]],["",6,0,[2207,1710,2158,1547,1933,1615,1982,1778]],["",6,0,[1917,1795,1869,1631,1622,1703,1670,1868]],["",7,0,[2350,2223,2304,2063,2081,2128,2127,2287]],["",3,0,[2291,1999,2222,1771,2039,1826,2108,2055]],["",6,0,[1957,2089,1892,1870,1689,1930,1754,2149]],["",7,0,[3824,2268,3912,2291,3901,2326,3923,2343,3961,2431,4188,2352,4163,2290,4163,2273,4145,2263,4118,2274,4075,2260,4071,2237,4004,2220,3998,2243,3826,2194,3802,2249]],["",6,0,[3381,2155,3540,2254,3645,2081,3495,1991]],["Palazzo Maineri e Massone - Bianco di San Secondo",7,0,[2272,-843,2330,-1086,2142,-1122,2073,-902]]],dr=[["Via Cairoli","pedestrian",0,[4350,1499,4278,1255,4236,1153,4213,1094,4154,993,4056,849,3963,732,3930,697,3841,595,3736,506,3485,372,3173,233]],["Piazza Fontane Marose","pedestrian",0,[-742,-660,-713,-468,-657,-415,-551,-302,-539,-288,-663,-166,-704,-125,-740,-189,-874,-223,-870,-248,-842,-452,-866,-475,-859,-491,-771,-665,-755,-662,-742,-660]],["Piazza del Portello","secondary",0,[191,848,306,808,352,796,560,754,785,723]],["Largo della Zecca","secondary",0,[3537,1445,4066,1571,4181,1583,4262,1582,4297,1580,4343,1579]],["Via Lomellini","pedestrian",0,[4821,1557,4812,1491,4775,1213,4730,1033,4698,916,4684,881,4632,701,4631,686,4595,479,4550,223,4503,28,4506,-3]],["Piazza Fossatello","pedestrian",0,[4506,-3,4559,-91,4622,-172,4669,-214]],["Via di Fossatello","pedestrian",0,[3887,-471,4095,-272,4232,-157,4361,-78,4462,-5,4506,-3]],["Galleria Nino Bixio","secondary",1,[-2209,327,-2033,424,-1849,527,-1487,687,-1219,758,-952,825,-539,877,-395,884,-204,884]],["Vico della Loggia Spinola","footway",0,[-866,-475,-872,-473,-1042,-532,-1194,-579,-1252,-593]],["Vico Testadoro","footway",0,[-738,-901,-1210,-1052]],["Via San Sebastiano","pedestrian",0,[-1181,-1245,-1210,-1052,-1232,-847,-1252,-593,-1274,-499]],["Piazza Rovere","pedestrian",0,[-1425,-530,-1471,-358,-1315,-316,-1274,-499,-1425,-530]],["Piazza Fossatello","pedestrian",0,[4464,27,4503,28,4538,28,4668,52,4669,44,4697,-202,4622,-172,4531,-123,4462,-5,4462,10,4464,27]],["Via Paolo Emilio Bensa","secondary",0,[4694,1560,4821,1557,5322,1565,5348,1567]],["Largo della Zecca","unclassified",0,[4343,1579,4337,1639,4333,1650,4327,1660,4321,1670,4314,1679,4307,1689,4297,1700,4286,1713]],["Via di Vallechiara","residential",0,[4885,2502,4824,2329]],["Via Carlo Targa","unclassified",0,[4213,1769,4201,1779,4189,1790,4181,1801,4176,1812,4170,1826,4166,1841,4163,1858,4160,1882]],["Via dei Macelli di Soziglia","pedestrian",0,[1333,-1864,1282,-1804,1154,-1666,1104,-1608,1036,-1529,995,-1480,841,-1314,654,-1146,598,-1077,529,-992,514,-965,507,-926,508,-887,518,-851]],["Piazza Macelli di Soziglia","pedestrian",0,[654,-1146,663,-1138,655,-1122,691,-1081,654,-1038,598,-1077,558,-1111,618,-1171,654,-1146]],["Piazza del Portello","tertiary",0,[306,808,344,880]],["Piazza dei Cappuccini","tertiary",0,[-1286,2118,-1318,2028,-1348,1960,-1364,1930,-1628,1656]],["Vico di Pellicceria","footway",0,[3685,-958,3507,-902]],["Piazza di Pellicceria","pedestrian",0,[3119,-852,3091,-1044,3082,-1131,3096,-1133,3133,-1140,3213,-852,3214,-844,3135,-834,3122,-840,3119,-852]],["Vico Lavagna","footway",0,[1713,-969,1737,-1076,1745,-1157]],["Vico della Rosa","footway",0,[1248,-1094,1235,-1245,1200,-1329,1144,-1407,1036,-1529]],["Vico dietro il coro della Maddalena","pedestrian",0,[1248,-1094,1262,-986,1273,-847,1269,-676,1274,-626,1274,-522,1281,-405,1283,-2]],["Vico Stella","pedestrian",0,[-3,-44,-4,-78,-7,-174,-8,-245,-10,-308,-45,-397]],["Vico Spada","footway",0,[-161,-804,43,-583,238,-389,277,-374]],["Piazza del Ferro","pedestrian",0,[628,-598,625,-555,611,-533,591,-505,483,-471,409,-449,331,-426,281,-394]],["Via del Portello","footway",0,[271,500,277,56,280,0]],["Vico del Ferro","pedestrian",0,[601,-1,604,-372]],["Vico Inferiore del Ferro","pedestrian",0,[628,-598,549,-777,533,-815,518,-851]],["Piazza Luccoli","pedestrian",0,[87,-1096,199,-988,132,-926,29,-1028,87,-1096]],["Vico Superiore del Ferro","footway",0,[381,-517,319,-677,275,-766,258,-794,132,-926]],["Vico della Chiesa della Maddalena","pedestrian",0,[947,-2,942,-373,943,-551]],["Vico Libarna","footway",0,[1269,-676,943,-551]],["Piazza della Maddalena","pedestrian",0,[943,-551,939,-559,818,-768,753,-892]],["Vico Salvaghi","footway",0,[1545,-3,1559,-391,1570,-602,1582,-804,1606,-945]],["Vico del Duca","footway",0,[1779,-950,1748,-375]],["Vico Angeli","footway",0,[1942,-4,1927,-366,1935,-913]],["Via ai quattro canti di San Francesco","footway",0,[2573,3,2596,-165,2626,-328,2647,-519]],["Via di San Siro","pedestrian",0,[3736,506,3786,388,3859,216,3862,208,3968,-25,3994,-85,3984,-171,3837,-325,3840,-376,3851,-429,3887,-471]],["Vico dell'Argento","footway",0,[4775,1213,4278,1255]],["Via Luccoli","footway",0,[-265,-681,-291,-649,-395,-523,-524,-589,-598,-630]],["Via Rocco Lurago","footway",0,[927,667,933,605,945,71,947,-2]],["Vico San Pasquale","footway",0,[2626,-328,2215,-372]],["Salita di Santa Maria degli Angeli","pedestrian",0,[2839,74,2844,41,2884,-194,2897,-279]],["Piazza Grimaldi","pedestrian",0,[2948,67,2954,-163,2900,-176,2867,36,2865,45,2948,67]],["Vico Morchi","pedestrian",0,[3680,-968,3703,-979]],["Vico dei Migliorini","footway",0,[-606,-618,-598,-630,-500,-795,-403,-970,-253,-1191]],["Vico dell'Arancio","footway",0,[-455,-1259,-283,-1201,-253,-1191,-4,-982]],["Piazza della Cernaia","pedestrian",0,[2500,-949,2337,-975,2317,-980,2334,-1072,2355,-1068,2500,-1052,2500,-949]],["Via della Posta Vecchia","footway",0,[2670,-723,2675,-883,2675,-937,2678,-1031,2684,-1270]],["Salita di Portafico","footway",0,[-171,-793,-403,-970,-647,-1073]],["Piazzetta di San Filippo","pedestrian",0,[5006,913,4698,916]],["Vico Giannini","pedestrian",0,[4683,-1123,4626,-1043,4470,-839,4453,-802,4416,-676]],["Piazza San Pancrazio","pedestrian",0,[4381,-357,4372,-356,4296,-353,4260,-412,4197,-381,4141,-464,4297,-496,4279,-636,4276,-693,4289,-692,4304,-690,4416,-676,4418,-647,4402,-632,4391,-608,4378,-571,4375,-512,4381,-357]],["Vico Gattag\xE0","footway",0,[1582,-804,1273,-847]],["Vico della Galera","footway",0,[1570,-602,1274,-626]],["Vico del Trogoletto","footway",0,[1927,-366,1748,-375,1559,-391]],["Vico del Tempo Buono","footway",0,[2865,-285,2885,-484,2910,-671]],["Vico dei Droghieri","footway",0,[3088,-240,3114,-410,3121,-439,3128,-475,3149,-665]],["Vico di Portanuova","footway",0,[3121,-439,2885,-484,2765,-501,2647,-519]],["Vico del Pelo","pedestrian",0,[3149,-665,3135,-834]],["Piazza di Santa Maria degli Angeli","pedestrian",0,[3088,-240,3083,-176,3037,-185,3036,-165,2884,-194,2875,-196,2886,-283,2897,-279,3088,-240]],["Via delle Vigne","pedestrian",0,[2500,-1052,2503,-1233,2503,-1242,2500,-1309,2483,-1409,2448,-1626,2434,-1752,2423,-1844]],["Piazza della Posta Vecchia","pedestrian",0,[2664,-1247,2503,-1233,2489,-1233,2488,-1242,2481,-1304,2500,-1309,2669,-1353,2670,-1296,2664,-1247]],["Vico del Cambio","footway",0,[2299,-815,2337,-975]],["Vico Cannoni","footway",0,[2121,-863,2086,-566,2239,-542]],["Vico di Portavecchia","footway",0,[2647,-519,2364,-539,2239,-542]],["Salita Inferiore Sant'Anna","footway",0,[73,4381,48,4332,15,4268,0,4232,-26,4079,-49,3948,-70,3805,-85,3585,-78,3440,-78,3323,-65,3239,-60,3184,-42,3089,44,2887,107,2741,140,2683,165,2612,181,2564,187,2514,190,2469,186,2417,175,2345,149,2236,139,2126,127,2013,128,1713,134,1327]],["Salita Inferiore Sant'Anna","residential",0,[134,1327,141,1168,151,941,153,918,191,848]],["Spianata di Castelletto","residential",0,[2030,2690,2150,2603,2223,2520,2261,2472,2302,2410,2368,2290,2403,2219]],["Spianata di Castelletto","residential",0,[2254,1718,1955,1810,1611,1910]],["Via Cesare Crosa di Vergagni","residential",0,[1611,1910,1706,2202,1757,2363,1773,2413,1827,2581]],["Belvedere Luigi Montaldo","pedestrian",0,[1584,1906,1478,1568,1850,1452,2163,1411,2265,1525,2283,1555,2340,1646,2331,1658,2330,1666,2335,1681,2250,1706,2226,1713,2171,1531,1890,1612,1603,1695,1660,1884,1608,1899,1584,1906]],["Piazza dietro i Forni","residential",0,[3253,1591,3333,1435,3383,1353]],["Discesa San Nicolosio","residential",0,[3155,2314,3145,2263,3137,2157,3135,2137,3138,1978,3152,1830,3179,1741]],["Salita alla Spianata di Castelletto","footway",0,[3306,1032,3128,887,2927,737,2899,682,2729,687]],["Vico Notturno","steps",0,[3135,2137,2868,2148]],["Via Antonio Brignole Sale","footway",0,[570,558,601,494,602,71,601,-1]],["Salita di San Gerolamo","footway",0,[1469,2293,1412,2133,870,1339,781,1314]],["Vico del Duca","footway",0,[1748,-375,1747,-163]],["Vico Boccanegra","footway",0,[2215,-372,2239,-542,2274,-735,2299,-815]],["Vico Boccanegra","footway",0,[2228,-87,2224,-182,2218,-209]],["Vico dei Corrieri","footway",0,[1282,-1804,1357,-1741,1453,-1640,1459,-1633,1668,-1396,1716,-1268,1738,-1200,1745,-1157]],["Piazza Inferiore di Pellicceria","pedestrian",0,[3507,-902,3500,-918,3481,-968,3449,-1049,3425,-1039,3410,-1033,3393,-1025,3371,-1010,3400,-901,3402,-890,3406,-877,3409,-868,3444,-874,3515,-886,3507,-902]],["Vico del Rosario","footway",0,[3453,-686,3454,-711,3444,-874]],["Vico della Scienza","footway",0,[3119,-852,2675,-883]],["Vico della Tartaruga","footway",0,[3017,-1035,2970,-1032,2845,-1030,2678,-1031]],["Vico Vignoso","pedestrian",0,[2675,-937,2500,-949]],["Vico Mallone","footway",0,[2463,-1242,2372,-1237,2361,-1132]],["Vico Superiore di Pellicceria","footway",0,[3096,-1133,3088,-1276,3086,-1305]],["Vico dietro il Coro delle Vigne","footway",0,[1460,-1983,1570,-1855,1703,-1713,1764,-1610,1872,-1423,1913,-1236,1916,-1222]],["Piazzetta Cambiaso","pedestrian",0,[2020,-1123,1991,-1241,1916,-1222,1905,-1219,1926,-1100,1931,-1101,2020,-1123]],["Vico della Lepre","footway",0,[1913,-1236,1987,-1255,2231,-1314,2265,-1326,2338,-1353,2483,-1409]],["Vico degli Adorno","footway",0,[4631,686,4797,697,4974,706,5072,735,5279,773,5582,889,5733,939,6025,967]],["Vico di Untoria","footway",0,[4595,479,4906,514,4975,526,5057,544,5306,605,5645,723]],["Vico dei Fregoso","footway",0,[4550,223,4730,259,4922,304,5102,348,5154,359,5354,411,5419,429,5437,433,5435,444,5460,451,5478,456,5485,447,5688,515,5731,535]],["Salita delle Battistine","footway",0,[-1318,2028,-650,1422,-287,1100]],["Salita delle Battistine","steps",0,[-287,1100,-265,1080,-303,1044,-257,998,-254,995]],["Salita alla Spianata di Castelletto","footway",0,[3306,1032,3190,1068,3016,1110,2891,1173,2797,1244,2576,1434,2349,1654,2340,1667,2397,1876,2403,1899,2337,2005]],["Piazza dell'Agnello","pedestrian",0,[4120,-606,4102,-741,4102,-781,4029,-798,4021,-796,4034,-737,4061,-591,4120,-606]],["Via San Luca","pedestrian",0,[3887,-471,3838,-530,3764,-724,3685,-958,3680,-968,3525,-1389,3514,-1417,3448,-1599]],["Vico dell'Agnello","footway",0,[4042,-585,4061,-591,4120,-606,4279,-636]],["Vico Cicala","footway",0,[4289,-692,4288,-721,4314,-869,4411,-1201]],["Vico di San Pancrazio","footway",0,[4361,-78,4371,-198,4372,-356]],["Via Edilio Raggio","residential",0,[4213,1769,4162,1741,4027,1702,3894,1663,3827,1664,3800,1685,3642,1914,3634,1941,3641,1959,3656,1985,3674,1998]],["Via Sant'Agnese","footway",0,[5077,2030,5e3,1858,4953,1767,4880,1622]],["Vico Brignole","footway",0,[2596,-165,2572,-169]],["Vico Mallone","footway",0,[2316,-1110,2124,-1139,2064,-928]],["Piazzetta Boccanegra","pedestrian",0,[2339,-803,2321,-726,2274,-735,2299,-815,2339,-803]],["Vico Calvi","footway",0,[4827,71,4885,-238,4876,-273]],["Vico dei Griffoni","footway",0,[4981,-381,4798,-439,4645,-474]],["Vico Saturno","footway",0,[4655,-319,4645,-474]],["Vico a destra di San Pancrazio","footway",0,[4645,-474,4646,-508,4375,-512]],["Vico a sinistra di San Pancrazio","footway",0,[4402,-632,4596,-614]],["Vico Pinelli","footway",1,[4370,-1322,4173,-1168]],["Piazza Pinelli","pedestrian",0,[3957,-952,4014,-816,4021,-820,4026,-819,4023,-856,4181,-1150,4164,-1160,4152,-1170,3957,-952]],["","footway",0,[4029,-798,4021,-820]],["Spianata di Castelletto","residential",0,[2337,2005,2045,2096,1706,2202]],["Scalinata Lercari","steps",0,[1412,2133,926,2224]],["Scalinata Lercari","footway",0,[926,2224,902,2228,675,2268]],["Vico di San Filippo","footway",0,[5006,913,5240,984,5509,1071,5519,1079,5706,1148]],["Vico chiuso dei Gatti","footway",0,[4730,1033,4695,1036,4485,1057]],["Vico chiuso della Rana","footway",0,[4158,399,3912,425,3821,398,3786,388]],["Vico dell'Orto","footway",0,[4184,19,4187,58,4210,173]],["","footway",0,[-1683,533,-1663,560,-1627,586,-1538,575,-1456,540,-1401,469,-1325,345,-931,520,-1025,673,-1401,469]],["Salita Dinegro","steps",0,[-1315,-316,-1306,-221,-1257,71]],["","footway",1,[-488,1517,-532,1513,-614,1458]],["Piazza dei Cappuccini","pedestrian",0,[-1436,2433,-1432,2260,-1496,2258,-1661,2255,-1665,2428,-1436,2433]],["Viale Giuseppe Alberto Bottaro","residential",0,[-1068,3073,-1030,3102,-983,3121,-962,3168,-929,3441,-940,3682,-950,3765,-910,3818,-861,3818,-830,3778,-759,3274,-730,3180,-718,3138,-714,3070,-677,2963,-654,2880,-606,2822,-580,2773,-467,2347,-375,2097,-296,1784,-255,1564,-332,1509]],["","steps",0,[-332,1509,-488,1517]],["Piazza dei Cappuccini","steps",0,[-1540,2182,-1540,2217,-1518,2217,-1518,2202,-1496,2202,-1496,2258]],["Piazza Don Andrea Gallo","pedestrian",0,[5102,348,5057,544,4975,526,4906,514,4922,304,5102,348]],["Vico del Piombo","steps",0,[4127,1250,4068,1253]],["Vico del Piombo","steps",0,[4057,1108,4140,1089,4213,1094]],["Vico del Piombo","footway",0,[4068,1253,4057,1108]],["Salita della Rondinella","steps",0,[3963,732,3918,765,3832,889,3748,1032,3721,1134,3748,1255,3654,1249,3651,1153,3590,1161,3577,1230,3560,1280,3489,1284,3473,1331]],["Vico alla Casa di Mazzini","footway",0,[4056,849,4097,829,4418,769]],["Salita dei Molini","footway",0,[3748,1255,3801,1347]],["Vico Ombroso","footway",0,[4975,526,4974,706]],["Salita dei Molini","steps",0,[3801,1347,3991,1380,4149,1385,4131,1270,4127,1250]],["Salita di Santa Caterina","pedestrian",0,[-1315,-316,-1471,-358,-1768,-428,-2044,-384]],["Vico della Luna","footway",0,[841,-1314,946,-1187]],["Via della Maddalena","pedestrian",0,[549,-777,725,-865,753,-892]],["Vico del Pepe","footway",0,[1200,-1329,946,-1187]],["","footway",0,[3344,-1192,3154,-1138,3133,-1140]],["Spianata di Castelletto","residential",0,[2112,2310,2115,2441,2097,2507,2080,2562,2037,2646,2030,2690]],["Spianata di Castelletto","residential",0,[1955,1810,2045,2096,2112,2310]],["Piazza del Portello","residential",0,[842,727,695,691,566,672,385,614,366,591,347,586,288,570,231,514]],["Via Caffaro","tertiary",0,[344,880,349,894,416,1216,427,1269,476,1512,485,1560,614,2205,624,2254,629,2276,636,2307,698,2584,705,2611,715,2666,764,2914,773,2955,843,3304,845,3314,930,3688,1003,4011,1070,4330,1076,4357,1080,4378,1089,4419,1147,4694,1212,5006,1218,5033,1275,5301,1279,5327,1295,5396,1299,5415]],["Via al Ponte Calvi","pedestrian",0,[4669,-214,4876,-273,4981,-381,5167,-614,5199,-655,5232,-697]],["Archivolto di Nostra Signora della Guardia","footway",1,[3796,-419,3772,-420,3672,-438]],["Salita San Siro","footway",0,[4506,-3,4462,10,4422,34,4328,61,4184,19]],["Vico di Santa Maria degli Angeli","footway",0,[2886,-283,2865,-285,2626,-328]],["Via della Maddalena","pedestrian",0,[3149,-665,3254,-671,3453,-686,3593,-698,3764,-724]],["Via Giuseppe Garibaldi","pedestrian",0,[2573,3,2561,-5,2234,-4,1942,-4,1744,-4,1545,-3,1283,-2]],["Salita della Torretta","footway",0,[1463,1620,1411,1624,1527,2021,1596,2230,1598,2244,1590,2252,1469,2293]],["Salita della Torretta","footway",0,[1858,1505,1850,1452,1850,1447,1845,1441,1838,1440,1504,1540,1463,1552,1454,1557,1452,1566,1463,1620,1642,2245,1654,2287,1757,2363]],["Via Gaetano Colombo","residential",0,[2403,2219,2337,2005,2270,1770,2254,1718]],["Salita dei Molini","steps",0,[4127,1250,4224,1245,4278,1255]],["","footway",0,[-668,-682,-647,-1073,-613,-1704,-600,-1913,-595,-2038,-591,-2144,-578,-2409,-576,-2517,-575,-2598,-490,-2941,-479,-3098,-477,-3113]],["Piazza del Portello","residential",0,[191,848,235,787,253,761]],["Piazza del Portello","secondary",0,[925,742,886,735,842,727]],["Piazza del Portello","secondary",0,[785,723,581,712,330,743,253,761]],["Piazza Fontane Marose","unclassified",0,[-100,7,-18,-2]],["Piazza della Meridiana","pedestrian",0,[3173,233,3205,163,3134,128,2948,67,2844,41,2662,2,2599,-1,2573,3,2565,89,2574,90,2615,93,2610,154,2606,184,2991,182,3074,179,3131,251,3137,279,3173,233]],["Salita di San Francesco","footway",0,[2729,687,2567,693,2562,313]],["Piazza della Meridiana","pedestrian",0,[2610,154,2615,93,2574,90]],["Piazza del Ferro","pedestrian",0,[628,-598,604,-567,574,-551,381,-517,325,-434,281,-467,251,-407,281,-394,288,-394,329,-393,329,-420,546,-417,546,-390,584,-390,604,-372,621,-373,625,-483,708,-490,705,-535,647,-623,628,-598]],["Spianata di Castelletto","residential",0,[2403,2219,2112,2310]],["Via Luccoli","footway",0,[-265,-681,-171,-793,-161,-804,-4,-982,29,-1028,87,-1096,193,-1193,270,-1257,410,-1376,577,-1532,690,-1629,814,-1708,843,-1721,1035,-1806,1063,-1820,1069,-1811,1157,-1862,1151,-1870,1274,-1934]],["","footway",0,[-1722,1416,-1688,1472,-1659,1526,-1647,1602,-1654,1610]],["","footway",0,[-1213,855,-1172,825,-1119,792,-975,852,-720,1006,-825,1198,-855,1326,-907,1485]],["","footway",0,[-1543,1202,-1562,1142,-1526,1071,-1472,1074,-1418,1087,-1379,1008,-1329,1005,-1317,987,-1286,940,-1260,878,-1213,855]],["Piazzetta Chighizola","pedestrian",0,[270,-1257,142,-1363,74,-1264,193,-1193,270,-1257]],["Salita Pallavicini","footway",0,[-427,-1568,-195,-1448,-81,-1386,74,-1264,193,-1193]],["Via Venticinque Aprile","residential",0,[-704,-682,-635,-1893,-627,-2039,-622,-2119]],["","footway",0,[1570,1578,1540,1483]],["","footway",0,[1540,1483,1519,1418]],["","footway",0,[2270,1770,2337,1750]],["Salita di San Gerolamo","steps",0,[781,1314,711,1193,657,1192]],["","footway",0,[2383,1739,2455,1723]],["","footway",0,[2337,1750,2383,1739]],["Salita di San Gerolamo","residential",0,[1469,2293,1645,2819,1707,2952]],["Salita dell'Oro","footway",0,[4154,993,4698,916]],["Vico della Madonna","footway",0,[5126,-279,4994,96]],["Vico di San Marcellino","footway",0,[5190,48,5284,-214,5126,-279,4981,-381]],["Vico delle Fasciuole","footway",0,[3672,-438,3616,-439,3538,-442,3223,-462,3153,-471,3128,-475]],["Vico Usodimare","footway",0,[514,-965,474,-1001,395,-1054,531,-1193,705,-1359,890,-1513,919,-1538]],["Vico della Speranza","footway",0,[518,-851,400,-808,275,-766]],["Vico dell'Orto","footway",1,[4244,313,4244,322,4254,422]],["Vico chiuso del Leone","footway",1,[4335,93,4366,218,4386,433]],["Piazza delle Fontane Marose","residential",0,[-57,192,-83,74,-100,7,-616,-503,-684,-588,-706,-656]],["Vico dell'Orto","steps",0,[4210,173,4168,211]],["Vico dell'Orto","footway",0,[4168,211,4096,229,3948,216,3862,208]],["","footway",0,[-1771,1252,-1769,1180,-1782,1113,-1784,1063,-1779,1023,-1744,966,-1690,931,-1619,937,-1539,972,-1478,1007,-1435,974,-1407,929,-1395,870,-1404,844,-1413,815,-1457,773,-1526,713,-1590,665,-1638,649,-1669,660,-1670,698,-1644,736,-1609,762,-1573,804,-1569,834,-1596,845,-1649,823,-1686,794,-1731,771,-1761,778,-1803,805,-1829,834]],["Scalinata di San Gerolamo","steps",0,[657,1192,533,1220]],["Via della Concezione","footway",0,[2567,693,2545,755]],["Via Interiano","residential",0,[231,514,170,458,2,314,-20,291,-37,260,-48,226,-57,192]],["","footway",0,[-825,1198,-931,1158,-961,1163,-998,1190,-1017,1212,-1023,1257,-997,1301,-964,1350,-977,1379,-1006,1380,-1038,1358,-1078,1304,-1170,1242,-1215,1234]],["","footway",0,[-1145,1146,-1134,1103,-1141,1076,-1183,1051,-1233,1024,-1229,989,-1171,1004,-1098,1042,-1036,1080,-994,1110,-931,1158]],["Piazza Caricamento","unclassified",0,[4324,-1741,4319,-1723,4323,-1696,4335,-1643,4353,-1599,4373,-1552,4391,-1509,4426,-1438,4511,-1326,4683,-1123,4790,-1012,4888,-932,5100,-790,5232,-697]],["Piazza del Portello","secondary",0,[842,727,785,723]],["Piazza del Portello","residential",0,[253,761,270,732,279,705,282,681,284,644,276,611,264,576,231,514]],["Vico Lavagna","footway",0,[1745,-1157,1698,-1167,1626,-1205,1531,-1293,1525,-1299,1320,-1504,1154,-1666,1035,-1806]],["Viale Padre Santo","unclassified",0,[-1628,1656,-1677,1736,-1744,1852,-1867,2065,-1903,2130]],["Salita dell'Acquedotto","footway",0,[3399,1327,3410,1307,3388,1227]],["Salita di Portafico","footway",0,[-1180,-1254,-851,-1143]],["Vico Inferiore di Testadoro","footway",0,[-500,-795,-265,-681]],["Salita di San Nicolosio","footway",0,[3334,2168,3445,2228,3497,2255,3535,2276]],["Vico Inferiore del Portello","pedestrian",0,[281,-394,277,-374,280,0]],["Vico del Duca","footway",1,[1747,-163,1747,-97]],["","footway",0,[409,-449,381,-517]],["Piazza del Ferro","pedestrian",0,[604,-372,591,-505]],["Salita Dinegro","steps",0,[-1337,172,-1412,187,-1485,210,-1438,412,-1683,533]],["Vico Cicala","footway",1,[4411,-1201,4432,-1244]],["Vico Morchi","footway",0,[3803,-1042,3805,-1044,3862,-1121,3921,-1205,3956,-1245,4074,-1335,4131,-1386,4229,-1461,4255,-1478,4284,-1497]],["Vico Morchi","footway",1,[3703,-979,3803,-1042]],["Via del Campo","pedestrian",0,[6342,505,6277,464,6082,411,5814,324,5566,248,5553,245,5491,228,5404,208,5401,207,5285,173,5202,147,5152,131,4994,96,4827,71,4669,44,4506,-3]],["","footway",0,[-907,1485,-987,1564,-1020,1595,-1105,1676,-1311,1871]],["Salita dell'Acquedotto","footway",0,[3388,1227,3359,1146,3327,1054,3306,1032]],["Salita di San Francesco","steps",0,[2562,313,2574,90]],["Via della Concezione","footway",0,[2543,807,2542,922,1899,1040]],["Vico chiuso dell'Acquidotto","footway",0,[3193,1192,3189,1078,3190,1068]],["","steps",0,[1504,1540,1492,1505,1568,1482,1586,1464,1591,1424,1577,1377,1567,1369,1524,1360,1453,1383,1442,1360,1518,1339,1556,1346,1598,1366,1623,1400,1665,1413]],["","steps",0,[1453,1383,1352,1459]],["Salita di San Nicolosio","pedestrian",0,[3535,2276,3497,2255,3445,2228,3411,2255,3374,2312,3364,2308,3348,2392,3345,2400,3398,2405,3421,2408,3449,2404,3486,2344,3526,2289,3535,2276]],["","footway",0,[1216,1533,1274,1631,1308,1630,1411,1624]],["Via di Vallechiara","pedestrian",0,[4824,2329,4777,2221,4531,1810,4497,1765,4487,1751,4444,1642]],["Galleria Giuseppe Garibaldi","secondary",1,[925,742,1150,803,2504,1168,2735,1227,2992,1297,3537,1445]],["Vico Salvaghi","steps",0,[1606,-945,1619,-1001]],["Via San Sebastiano","pedestrian",0,[-1137,-1496,-1156,-1509,-1345,-1300,-1181,-1245,-1180,-1254,-1165,-1347,-1151,-1438,-1137,-1496]],["Via San Sebastiano","footway",0,[-1345,-1300,-1408,-1225]],["","footway",0,[4934,2419,4919,2417,4906,2410,4896,2401,4887,2389,4827,2222]],["Spianata di Castelletto","residential",0,[1890,1612,1955,1810]],["","steps",0,[2349,1654,2288,1559,2285,1556,2283,1555]],["","footway",0,[-1517,1428,-1512,1465,-1493,1536,-1464,1597,-1472,1641,-1457,1679,-1329,1804,-1310,1835,-1311,1871]],["","footway",0,[-1478,1007,-1524,1015,-1599,1006,-1659,1023,-1682,1064,-1671,1103,-1637,1127,-1612,1154,-1607,1182,-1621,1196,-1635,1212,-1626,1240,-1597,1258]],["","steps",0,[-654,1062,-613,1095]],["","footway",0,[-907,1485,-595,1181,-613,1095]],["","footway",0,[-1213,855,-1188,874,-1146,870]],["","footway",0,[-720,1006,-697,1052,-654,1062]],["","footway",0,[-1311,1871,-1329,1889,-1336,1897]],["","footway",0,[-1371,1467,-1399,1472,-1430,1468,-1464,1442,-1487,1400,-1502,1383,-1549,1379,-1623,1401,-1660,1430,-1688,1472]],["","pedestrian",0,[-1143,1605,-1119,1594,-1109,1561,-1118,1532,-1138,1505,-1167,1490,-1195,1497,-1215,1511,-1218,1548,-1200,1588,-1176,1606,-1143,1605]],["","footway",0,[-987,1564,-1057,1476,-1099,1443,-1159,1426,-1208,1436,-1237,1451,-1264,1465,-1310,1478,-1371,1467,-1427,1420,-1464,1372,-1513,1341,-1542,1300,-1574,1268,-1597,1258]],["","footway",0,[-1513,1341,-1518,1361]],["","footway",0,[-1518,1361,-1517,1428]],["","footway",0,[-1109,1561,-1059,1569,-1020,1595]],["","footway",0,[-1431,1596,-1377,1573,-1282,1553,-1218,1548]],["","footway",0,[-1404,844,-1381,839,-1352,858,-1332,908,-1317,987]],["","footway",0,[-1464,1597,-1431,1596,-1381,1629,-1322,1663,-1271,1686,-1209,1692,-1168,1691,-1105,1676]],["Vico Stella","pedestrian",0,[-37,-284,-8,-245,-7,-174,-4,-78,-23,-86,-127,-199,-37,-284]],["Piazza dei Cappuccini","unclassified",0,[-1931,2215,-1888,2188,-1862,2183,-1774,2192,-1676,2188,-1540,2182,-1503,2168,-1461,2141]],["Piazza della Maddalena","pedestrian",0,[788,-946,947,-565,939,-559,905,-542,851,-663,829,-705,725,-865,788,-946]],["Via della Maddalena","pedestrian",0,[753,-892,788,-946,846,-1009,1001,-1075,1085,-1103,1141,-1115,1205,-1110,1248,-1094,1311,-1075,1619,-1001,1713,-969,1779,-950,1935,-913,2054,-881,2121,-863,2214,-838,2299,-815,2339,-803,2578,-738,2670,-723,2910,-671,3017,-662,3149,-665]],["Via Giuseppe Garibaldi","pedestrian",0,[1283,-2,1201,-3,983,-2,947,-2,601,-1,280,0,0,0]],["Salita delle Battistine","pedestrian",0,[-197,950,-254,995]],["","platform",0,[549,687,324,720,294,728,302,643,300,610,339,624,549,687]],["Largo della Zecca","secondary",0,[4343,1579,4460,1570,4573,1564,4694,1560]],["","footway",0,[2891,1173,2968,1267]],["Piazza del Portello","secondary",0,[-204,884,-70,887,-13,881,81,870,191,848]],["Spianata di Castelletto","residential",0,[2112,2310,1773,2413]],["Vico dell'Agnello","footway",0,[3838,-530,4042,-585]],["","footway",0,[-2206,-563,-1938,-873,-1650,-1206,-1367,-1534,-1096,-1845,-1070,-1880,-881,-2110,-864,-2123,-839,-2125,-785,-2120,-740,-2108,-709,-2087,-686,-2069,-673,-2054,-668,-2036,-698,-1523,-709,-1325,-722,-1101,-738,-901,-752,-692]],["Via Roma","service",0,[-1535,-959,-1753,-711,-1852,-797]],["Via Agostino Bertani","tertiary",0,[-1068,3073,-1064,2778,-1066,2740,-1075,2698,-1186,2385,-1286,2118]],["","footway",0,[-1336,1897,-1364,1930,-1379,1948]],["","service",0,[3641,1959,3531,1908,3518,1908,3509,1919,3465,1987]],["Salita di San Nicolosio","footway",0,[3465,1987,3334,2168]],["","steps",0,[3235,2249,3209,2320]],["Salita di San Nicolosio","steps",0,[3535,2276,3613,2323,3645,2360,3691,2418]],["","footway",0,[307,900,349,894,390,886]],["","footway",0,[1236,5336,1231,5311,1175,5042,1169,5014,1104,4703,1047,4429,1038,4387,1028,4340,961,4020,893,3696,815,3320,813,3310,740,2961,604,2314,593,2261,583,2211,448,1568,438,1520,312,917,307,900,296,897,183,913]],["","footway",0,[1313,5320,1308,5295,1252,5026,1246,4999,1181,4687,1123,4412,1110,4349,1038,4003,893,3312,890,3296,817,2946,808,2904,800,2865,777,2757,765,2700,757,2658,745,2603,675,2268,660,2195,515,1503,465,1261,460,1236,454,1208,390,904]],["Scalinata Lercari","steps",0,[1018,2232,972,2241]],["Scalinata Lercari","footway",0,[972,2241,922,2251,902,2228]],["Via Caffaro","service",0,[624,2254,593,2261,585,2263,469,2290]],["Via Caffaro","service",0,[636,2307,604,2314,598,2315,479,2342]],["","service",0,[322,1593,424,1573,433,1571,448,1568,485,1560]],["","footway",0,[583,2211,614,2205,660,2195]],["","footway",0,[515,1503,476,1512,438,1520]],["","service",0,[630,1225,488,1256,465,1261,427,1269]],["","footway",0,[611,1172,454,1208,416,1216]],["Scalinata di San Gerolamo","footway",0,[533,1220,460,1236]],["","footway",0,[119,920,20,938,-95,951,-166,952,-197,950,-223,940]],["","footway",0,[183,913,153,918,119,920]],["","footway",1,[15,958,-7,1012,-31,1013,-39,1042,-23,1049,-59,1135]],["","footway",0,[20,938,15,958]],["Via Martin Piaggio","tertiary",0,[-1628,1656,-2034,1317]],["","footway",0,[-1461,2141,-1486,2083,-1520,2006]],["","footway",0,[-1520,2006,-1599,1966,-1666,1936,-1744,1852]],["","footway",0,[-1676,2188,-1642,2099,-1580,2039,-1520,2006,-1443,2012,-1430,2010,-1420,2002,-1379,1948]],["","footway",0,[-668,-682,-704,-682]],["","footway",0,[-3,43,-83,74,-181,111]],["","footway",0,[271,500,202,437,-7,262,-3,43,0,0]],["","footway",0,[-181,111,-87,209,-75,283,132,475,189,528,239,646,238,668,219,690,56,794,28,807,-14,817,-84,833,-169,840,-226,839]],["","footway",0,[-752,-692,-753,-679,-755,-662]],["Vico dei Parmigiani","steps",0,[-752,-692,-1232,-847]],["Vico Stella","footway",0,[-45,-397,-291,-649]],["Vico Mallone","footway",0,[2361,-1132,2356,-1105,2355,-1068]],["Vico Mallone","footway",0,[2503,-1242,2488,-1242,2463,-1242]],["Via ai quattro canti di San Francesco","footway",0,[2647,-519,2670,-723]],["Vico Brignole","footway",0,[2510,-176,2224,-182]],["Vico Brignole","footway",1,[2572,-169,2510,-176]],["Vico Boccanegra","footway",0,[2216,-338,2215,-372]],["Vico Boccanegra","footway",1,[2218,-209,2216,-338]],["","footway",0,[357,543,347,586,339,624]],["","footway",0,[271,500,304,528,357,543,570,558]],["Vico Boccanegra","footway",1,[2231,-45,2228,-87]],["Vico Boccanegra","footway",0,[2234,-4,2231,-45]],["Vico del Duca","footway",0,[1747,-97,1744,-4]],["","service",0,[170,458,132,475,85,496,-103,575]],["","footway",0,[239,646,284,644,302,643]],["","footway",0,[570,558,599,640,831,642,927,667,951,669]],["Vico Pinelli","footway",1,[4173,-1168,4164,-1160]],["Via di Sottoripa","footway",0,[4637,-1032,4626,-1043,4613,-1059]],["Vico della Tartaruga","footway",1,[3091,-1044,3017,-1035]],["Archivolto di Nostra Signora della Guardia","footway",0,[3851,-429,3796,-419]],["Vico Mallone","footway",0,[2064,-928,2054,-881]],["Vico Mallone","footway",0,[2356,-1105,2316,-1110]],["","pedestrian",0,[3945,224,3948,216,4033,-11,4074,-121,4025,-160,3993,-186,3984,-171,3842,213,3859,216,3945,224]],["Salita San Siro","steps",0,[4184,19,4033,-11,3968,-25]],["","footway",0,[385,872,352,796,330,743,324,720]],["","footway",0,[-1336,1897,-1654,1610,-2149,1164,-2129,1131,-1935,801,-1920,774,-1776,528]],["Viale Giuseppe Alberto Bottaro","footway",0,[175,2345,159,2351]],["","service",0,[-1186,2385,-1135,2354,-1046,2327,-986,2329,-919,2356,-862,2388,-863,2520]],["","service",0,[-862,2388,-841,2374,-823,2244,-805,2211]],["","footway",0,[5199,-655,5323,-553,5611,-308,5762,-180,5984,7,6187,170,6443,382,6464,412,6471,428,6468,462,6418,564,6307,790,6227,957,6182,1055,6168,1131,6166,1140,6160,1169,6093,1491,6080,1517,6057,1526,5606,1512,5540,1508,5351,1489,4845,1491]],["","footway",0,[4482,1630,4477,1615,4472,1603,4460,1570,4433,1498]],["","footway",0,[4714,1620,4678,1620,4667,1620,4585,1620,4482,1630]],["","footway",0,[4262,1714,4262,1582,4266,1500]],["","footway",0,[4409,1498,4350,1499]],["","footway",0,[4262,1714,4203,1707,3711,1563,3518,1522]],["","footway",0,[4266,1500,4081,1499,3842,1452,3566,1364]],["","footway",0,[4785,1491,4433,1498,4409,1498]],["","footway",0,[5118,1630,5118,1623,4880,1622,4714,1620,4531,1810]],["","footway",0,[4845,1491,4812,1491,4785,1491]],["","pedestrian",0,[-1322,1320,-1472,1214,-1443,1170,-1419,1133,-1377,1095,-1299,1117,-1215,1234,-1220,1258,-1196,1284,-1140,1295,-1132,1320,-1144,1344,-1164,1351,-1322,1320]],["","footway",0,[-1377,1095,-1274,1099,-1224,1136,-1181,1156,-1145,1146]],["","steps",0,[-1322,1320,-1470,1291,-1515,1246,-1543,1202]],["Via Garibaldi","pedestrian",0,[1201,-3,1200,55]],["Vico dietro il Coro delle Vigne","footway",0,[1931,-1101,1945,-1011,1935,-913]],["","footway",0,[4482,1630,4444,1642,4370,1679,4336,1696,4318,1706,4286,1713]],["Vico Saturno","footway",0,[4669,-214,4665,-236]],["Vico chiuso del Leone","footway",0,[4328,61,4333,82,4335,93]],["Vico dell'Orto","footway",0,[4254,422,4255,433]],["Vico dell'Orto","footway",0,[4210,173,4221,196,4240,272,4244,313]],["","footway",0,[-467,2347,-539,2219,-574,2139,-571,2031,-532,1513]],["","pedestrian",0,[126,2376,123,2365,117,2349,102,2355,105,2317,-78,2256,-88,2279,-65,2358,-34,2371,17,2391,25,2406,30,2416,126,2376]],["","steps",0,[-1472,1074,-1494,1087,-1497,1095,-1494,1112,-1480,1125,-1480,1132,-1489,1137,-1500,1131,-1510,1129,-1519,1134,-1520,1147,-1513,1157,-1491,1173]],["Discesa San Nicolosio","residential",0,[3179,1741,3206,1651,3253,1591]],["","service",0,[3894,2115,3918,2078,3941,2042,3961,2034]],["","footway",0,[3941,2042,4053,1877,4080,1838]],["","footway",0,[4080,1838,4086,1826,4084,1814,4078,1800,4068,1788,4060,1782,4048,1772,4042,1769]],["","steps",0,[4042,1769,4007,1747,4027,1702]],["","steps",0,[3334,2168,3274,2260]],["","steps",0,[3274,2260,3235,2249]],["Via Edilio Raggio","residential",0,[3674,1998,3720,2033,3847,2104,3894,2115,3951,2127,4193,2184,4219,2203]],["","service",0,[3961,2034,3986,2028,4001,2035]],["Salita superiore della Rondinella","residential",0,[3253,1591,3129,1629,3035,1699,2935,1781]],["","service",0,[3531,1908,3330,1795]],["Discesa San Nicolosio","pedestrian",0,[3220,2323,3209,2320,3170,2316,3155,2314,3136,2311,3134,2375,3154,2378,3229,2392,3235,2379,3242,2364,3254,2338,3220,2323]],["","footway",0,[3497,2255,3398,2405]],["","steps",0,[3209,2320,3195,2373]],["Discesa San Nicolosio","residential",0,[3154,2367,3155,2314]],["Piazza della Meridiana","pedestrian",0,[3173,233,3044,136,2839,74,2581,22,2573,3]],["Piazza della Meridiana","pedestrian",0,[2574,90,2581,22]],["Piazza di Santa Maria degli Angeli","footway",0,[2886,-283,2897,-279,3088,-240]],["","footway",0,[2254,1718,2250,1706,2211,1578,2181,1474,1858,1505,1570,1578,1519,1594,1557,1723]],["","footway",0,[2283,1555,2211,1578]],["","footway",0,[1890,1612,1858,1505]],["","footway",0,[324,720,332,646,339,624]],["","footway",0,[302,643,332,646]],["","footway",0,[671,911,565,836]],["Salita superiore della Rondinella","residential",0,[2935,1781,2806,1955]],["Salita superiore della Rondinella","residential",0,[2806,1955,2332,2598]],["Salita Inferiore Sant'Anna","residential",0,[141,1168,213,1346]],["Largo della Zecca","pedestrian",0,[4676,1611,4582,1606,4513,1611,4477,1615,4459,1618,4416,1637,4368,1671,4336,1696,4318,1706,4306,1718,4292,1741,4283,1766,4198,1797,4180,1828,4174,1851,4182,1872,4466,1769,4497,1765,4512,1763,4527,1759,4496,1660,4496,1654,4502,1650,4576,1634,4678,1620,4676,1611]],["","footway",0,[-539,-288,-551,-302,-657,-415,-713,-468,-755,-662]],["","footway",0,[-870,-248,-653,-209,-551,-302]],["","footway",0,[-866,-475,-657,-415]],["","footway",0,[-1274,-499,-1315,-316]],["Via Edilio Raggio","residential",0,[4219,2203,4233,2226,4545,3017]],["","footway",0,[-539,-288,-181,111]],["Salita di Santa Caterina","pedestrian",0,[-870,-248,-1315,-316]],["Via Cesare Crosa di Vergagni","footway",0,[1557,1723,1608,1899,1611,1910]],["Via San Sebastiano","pedestrian",0,[-1137,-1496,-1151,-1438,-1165,-1347,-1180,-1254,-1181,-1245]],["Piazza dei Cappuccini","unclassified",0,[-1318,2028,-1412,2102,-1461,2141]],["Piazza dei Cappuccini","unclassified",0,[-1461,2141,-1384,2140,-1286,2118]],["","steps",0,[-1597,1258,-1636,1316,-1683,1358]],["","pedestrian",0,[4073,1750,4060,1782,4044,1821,4063,1835,4047,1861,4053,1877,4064,1912,4091,1873,4097,1863,4123,1873,4144,1842,4153,1820,4156,1796,4145,1768,4130,1762,4073,1750]],["Piazza Inferiore di Pellicceria","footway",0,[3507,-902,3439,-887,3406,-877]],["Piazza Inferiore di Pellicceria","footway",0,[3398,-1009,3373,-999]],["Vico di Pellicceria","footway",0,[3406,-877,3213,-852]],["Piazza Inferiore di Pellicceria","footway",0,[3444,-874,3439,-887,3398,-1009,3393,-1025,3344,-1192]],["","footway",0,[390,904,390,886,385,872,497,841,565,836,797,818,850,814,913,815]],["Via Carlo Targa","unclassified",0,[4160,1882,4164,1899,4591,2979,4637,2996,4858,2934]],["Largo della Zecca","unclassified",0,[4286,1713,4272,1725,4260,1733,4248,1742,4234,1754,4213,1769]],["","footway",0,[4286,1713,4277,1714]],["","footway",0,[4277,1714,4262,1714]],["","footway",0,[4307,1500,4266,1500]],["","footway",0,[4350,1499,4307,1500]],["Via Cairoli","pedestrian",0,[4343,1579,4350,1499]],["Via Giuseppe Garibaldi","pedestrian",0,[0,0,-18,-2]],["Vico Stella","pedestrian",0,[0,0,-3,-44]],["","footway",0,[-3,-44,-412,-486,-606,-618,-670,-661,-668,-682]],["","footway",0,[-704,-682,-753,-679]],["Via Venticinque Aprile","residential",0,[-706,-656,-704,-682]],["Piazza del Portello","secondary",0,[253,761,191,773,78,804,-61,839,-204,884]],["","service",0,[548,624,395,578,366,591]]];var Tt=(s,e,t)=>{let n=ct((s-e)/(t-e));return n*n*(3-2*n)},es=s=>s<92.4?93:s<97?Ce(93,65,Tt(s,92.4,97)):s<250?67:s<352?67+(s-250)*.74:143+75*Tt(s,354,366),Ee=(s,e)=>{let t=-5*Tt(s,325,425);t+=4*Tt(e,Ce(16,30,Tt(s,0,20)),52)*(1-Tt(s,262,300)),t-=6*Tt(-e,36,95)*Tt(s,5,45);let n=e-es(s);return n>0&&(t+=52*(1-Math.exp(-n/(s<90?40:s<250?60:46)))),s<-22&&e>38&&(t+=24*Tt(-s,24,85)*Tt(e,40,84)*(1-Tt(e-es(s),0,40))),t},pr=[{p:[[2,5],[-9,6],[-12,24],[-62,-24],[-64,-13],[-84,-23],[-88,-48],[-79,-66],[-62,-67],[-58,-60],[-40,-52],[-38,-48],[-20,-28],[-12,-18],[-2,-27],[2,-27]]},{a:6.69,p:[[-10,6],[2,5],[4,26],[29,50],[60,55],[62,62],[92,66],[92,80],[62,84],[44,91],[14,91],[-20,92],[-20,83],[0,80],[23,69],[15,50],[1,37],[-13,27]]},{p:[[26.3,4],[29.2,4],[29.4,54],[26.2,50]],a:6.69},{p:[[255,-34],[259.5,-34],[259,-3],[300,2],[312,8],[320,19],[316,30],[311,18],[258,20],[258,46],[254.9,46]]},{a:6.42,p:[[311,8],[320,18],[335,26],[384,44],[392,62],[412,80],[424,112],[436,126],[438,138],[470,141],[470,160],[438,162],[434,172],[412,174],[352,154],[354,139],[405,138],[426,142],[420,124],[406,98],[394,80],[366,56],[316,29]]}],ts=(s,e,t)=>{let n=!1;for(let i=0,r=t.length-1;i<t.length;r=i++){let o=t[i],h=t[r];o[1]>e!=h[1]>e&&s<(h[0]-o[0])*(e-o[1])/(h[1]-o[1])+o[0]&&(n=!n)}return n};var me=F.stone,je=F.plaster,Ye="#ddd6c8",ua="#565b5e",i1=[[-20,-12],[-45,-38],[-72,-55],[-74,-32],[1,0],[-5,16],[10,38],[30,58],[60,60],[85,70],[10,84],[-15,87],[258,1],[275,9],[300,10],[319,22],[345,33],[378,55],[404,92],[424,130],[398,146],[440,152],[460,150],[426,168]],fa=["#c9a468","#b9876a","#cfc0a0","#c48f5a","#b8a890","#d2b47a","#a87a62","#c2b08c","#bfa27a"],da=["#d9a860","#c9835a","#e0c48a","#b9684a","#d8b690","#c89a52","#e2d0a4","#c47a5e"],s1=["#40543f","#4a5a4a","#38483c","#5a6450"],r1=s=>{let e=[];for(let t=0;t<s.length;t+=2)e.push([s[t]/10,s[t+1]/10]);return e},a1=[["",5,0,[[313,13],[322,19],[336,27],[330,38],[317,30]],6.41],["",5,0,[[338,28],[358,35],[352,47],[331,38]],6.4],["",4,0,[[360,36],[382,45],[390,62],[372,56],[355,48]],6.415],["",5,0,[[390,64],[408,80],[414,98],[404,92],[388,76]],6.4],["",4,0,[[414,100],[424,124],[418,122],[406,98]],6.41],["gate",3,0,[[-10.5,22.5],[2,22.5],[2,30],[-9,30]],6.685],["",4,0,[[-7,30],[3,31],[14,47],[4,44]],6.68]].map(s=>[s[0],s[1],s[2],s[3].slice().reverse(),s[4]]),At=[...ha.map((s,e)=>{let t=r1(s[3]),n=t.length,i=t.reduce((m,w)=>m+w[0],0)/n,r=t.reduce((m,w)=>m+w[1],0)/n,o=G(e,3),h=-9,d=99,c=s[0];return i<345&&i>-60&&r>91&&!c&&(h=o<.1?-9:6.7+.012*o),r>60&&r<92&&i>-45&&i<30&&(h=6.7),i<-22&&r>60&&(h=6.705),/Albini/.test(c)&&(h=7.93),/Galliera/.test(c)&&(h=6.7),/Scuola/.test(c)&&(h=7.3),/Ascensore/.test(c)&&(h=7.28),i>345&&i<388&&r>115&&r<176&&(h=7.2),i>388&&r>175&&r<222&&!c&&i<430&&(h=6.7),{i:e,nm:c,L:s[1],h:s[2],r:t,x:i,z:r,b:h,d}}),...a1.map((s,e)=>({i:500+e,nm:s[0],L:s[1],h:0,r:s[3],x:s[3][0][0],z:s[3][0][1],b:-9,d:s[4]})),{i:520,nm:"",L:4,h:0,r:[[346,130],[366,134],[372,150],[352,168],[330,172]].reverse(),x:354,z:150,b:-9,d:7.19}];for(let s of At){let e=0,t=s.r;for(let o=0;o<t.length;o++){let h=t[o],d=t[(o+1)%t.length];e+=h[0]*d[1]-d[0]*h[1]}e>0&&t.reverse(),s.y=Math.min(...t.map(o=>Ee(...o)))-.3,s.x0=Math.min(...t.map(o=>o[0])),s.x1=Math.max(...t.map(o=>o[0])),s.z0=Math.min(...t.map(o=>o[1])),s.z1=Math.max(...t.map(o=>o[1]));let n=/^Palazzo/.test(s.nm),i=G(s.i,9),r=s.L||(n?4.5:s.z>93&&s.x<345?5+Math.round(i*2):4+Math.round(i*3));s.top=s.y+.3+(s.h?s.h*.72:/Chiesa|church/i.test(s.nm)?17:/Torre/.test(s.nm)?24:/Ascensore/.test(s.nm)?9:r<2?4.6:n?r*4.35+1.2:r*3.35+1.9),s.z>93&&s.x<345&&(s.top+=Math.min(6,(Math.max(...t.map(o=>Ee(...o)))-s.y)*.45)),s.pal=n}for(let s of qe)for(let e of s.rooms)if(e.garden&&s.n!==7)for(let t of At){if(t.d<8||t.b>7.3)continue;let n=0;for(let i=e.r[0]+1;i<e.r[2]-.6;i+=1.5)for(let r=e.r[1]+1;r<e.r[3]-.6;r+=1.5)ts(s.up?s.X-i:s.X+i,s.up?s.Z+r:s.Z-r,t.r)&&n++;n>2&&(t.b=7.35,(globalThis.__late??=[]).push([s.n,t.i,t.nm,n]))}for(let s of qe)if(s.n===9)for(let e of At)ts(s.X+6,s.Z+2.5,e.r)&&(e.built=2.95);var pa=[[/Negrone/,{c:"#cf9f7c",tr:"#e6dcc6",base:"#b9ab98",ped:1,bal:[1,2],doors:2,at:6.44,old:{c:"#c4a67c",tr:"#b8ab92"}}],[/Nicolò Interiano/,{c:"#c8b394",tr:"#9aa2a4",base:"#a79f90",mural:1}],[/dei Marmi/,{c:"#cfcabf",stripe:1,tr:Ye}],[/Balestrino/,{c:"#a9a69c",tr:"#cbc6b8",base:"#96928a",giant:1,at:6.665,old:{c:"#c9a873",tr:"#b8ab92"}}],[/Gerolamo Grimaldi/,{c:"#e3cf92",tr:"#e6dcc2",base:"#c08a76",ped:1,sh:"#3f6048",crest:1,at:6.3,old:{c:"#d2bd8c",tr:"#c9bda2",base:"#a88a78"}}],[/Gio Carlo/,{c:"#d0a866",tr:"#dcd2ba",base:"#a59a86",ped:1,bal:[1]}],[/Galliera/,{c:"#d8b078",tr:"#e0d6c0"}],[/Lamba/,{c:"#b0543c",tr:"#e0d4b8",ped:1,base:"#a79a86"}],[/Albini/,{c:"#b8b4a8",slab:1}],[/Luciano/,{c:"#c98f62",tr:"#dccfb4",ped:1}],[/Dodero/,{c:"#cfa25e",tr:"#dccfb4"}],[/Bartolomeo Lomellini/,{c:"#b5694c",tr:"#dccfb4",ped:1}],[/Giacomo Lomellini/,{c:"#d5b27a",tr:"#dccfb4",ped:1}],[/Raggio/,{c:"#c9a070",tr:"#dccfb4",ped:1}]];function ma(s,e,t=null){let n=Qt(s),{A:i,K:r,B:o}=n,h=[];for(let a of At)for(let l=0;l<a.r.length;l++)h.push([a.r[l],a.r[(l+1)%a.r.length],a]);let d=new Map,c=(a,l)=>(a/12|0)*1e3+(l/12|0)+5e5;for(let a of h){let l=Math.ceil(Math.hypot(a[1][0]-a[0][0],a[1][1]-a[0][1])/6);for(let u=0;u<=l;u++){let g=c(Ce(a[0][0],a[1][0],u/l)+200,Ce(a[0][1],a[1][1],u/l)+200);d.has(g)||d.set(g,new Set),d.get(g).add(a)}}let m=(a,l,u,g)=>{let M=(v,T,f)=>(T[0]-v[0])*(f[1]-v[1])-(T[1]-v[1])*(f[0]-v[0]);return M(a,l,u)*M(a,l,g)<0&&M(u,g,a)*M(u,g,l)<0},w=(a,l,u)=>{let g=Math.ceil(Math.hypot(l[0]-a[0],l[1]-a[1])/6),M=new Set;for(let v=0;v<=g;v++)for(let T of d.get(c(Ce(a[0],l[0],v/g)+200,Ce(a[1],l[1],v/g)+200))??[])if(!(M.has(T)||T[2].d<9||T[2].b>7.1)&&(M.add(T),m(a,l,T[0],T[1])))return!1;return!0};At.forEach((a,l)=>{(t===null||l%2===t)&&E(a)});function E(a){if(Wr(a.b))return;let l=a.r,u=l.length,g=G(a.i,1),M=a.z>70&&a.x<345,v=pa.find(S=>S[0].test(a.nm))?.[1]??{},T=v.c??(M?da:fa)[G(a.i,2)*(M?8:9)|0],f=a.top-a.y;if(a.built&&(a={...a,d:a.built}),s.when(a.b,a.d,a.b>6.5&&a.b<6.9?3:9),/Torre di/.test(a.nm)){p(a);return}for(let S=0;S<u;S++){let A=l[S],C=l[(S+1)%u],b=Math.hypot(C[0]-A[0],C[1]-A[1]);if(b<.4)continue;let D=(C[0]-A[0])/b,U=(C[1]-A[1])/b,O=-U,N=D,k=(A[0]+C[0])/2,z=(A[1]+C[1])/2,V=0;{let j=0;for(let B of[.2,.5,.8]){let q=Ce(A[0],C[0],B)+O*.7,Q=Ce(A[1],C[1],B)+N*.7;for(let W of At)if(W!==a&&q>W.x0&&q<W.x1&&Q>W.z0&&Q<W.z1&&W.b<=a.b+.02&&W.d>=a.d-.01&&ts(q,Q,W.r)){j++,V=V?Math.min(V,W.top-a.y):W.top-a.y;break}}j<3&&(V=0)}if(V>=f-.6)continue;let H=0,K=999;for(let j of i1){let B=j[0]-k,q=j[1]-z,Q=Math.hypot(B,q);(B*O+q*N)/Q<.08||Q>150||Q<K&&(!(Q<60)||w([k+O*.4,z+N*.4],j,a))&&(K=Math.min(K,Q))}if(K<46?H=2:(K<120||M&&N<-.2)&&(H=1),!H&&!a.pal&&k>215&&k<300&&Math.abs(z)<60)for(let j of[[200,0],[222,0]]){let B=j[0]-k,q=j[1]-z;(B*O+q*N)/Math.hypot(B,q)>.15&&w([k+O*.4,z+N*.4],j,a)&&(H=1)}if(!a.pal&&!pa.some(j=>j[0].test(a.nm))&&b>20&&H&&!/^gate$|Scuola|Ascensore/.test(a.nm)){let j=Math.round(b/12.5),B=[0];for(let q=1;q<j;q++)B.push(b*(q+.28*(G(a.i,S,q)-.5))/j);B.push(b);for(let q=0;q<j;q++){let Q=B[q+1]-B[q],W=[A[0]+D*B[q],A[1]+U*B[q]],X=[A[0]+D*B[q+1],A[1]+U*B[q+1]],te={...a,i:a.i+1e3*(q+1)+S*37},ee=(M?da:fa)[(G(a.i,2)*(M?8:9)+1+q*(1+(G(a.i,S,5)*3|0))|0)%(M?8:9)];s.face(W[0],a.y,W[1],D,-U,()=>{R(te,Q,f,V,{...v,c:q?ee:T},q?ee:T,H,G(te.i,1),S,W,X),q&&H===2&&s.rod([.02,Ee(...W)-a.y+.2,.1],[.02,f-.4,.1],.055,"#6a5a48",F.metal,6)})}continue}s.face(A[0],a.y,A[1],D,-U,()=>{v.at&&v.old?(s.when(a.b,v.at,3),R(a,b,f,V,{...v,ped:0,giant:0,crest:0,...v.old},v.old.c,H,g,S,A,C),s.when(v.at,a.d,3),R(a,b,f,V,v,T,H,g,S,A,C),s.when(a.b,a.d,a.b>6.5&&a.b<6.9?3:9)):R(a,b,f,V,v,T,H,g,S,A,C)})}P(a,f,v,T,g,M)}function I(a,l,u,g,M,v,T=16){let f=ht(M*991|0);for(let S=0;S<T;S++){let A=f()*6.28,C=Math.sqrt(f())*.24*g,b=(.08+f()*.36)*g,D=(.16+.1*f())*g,U=f()*6.28,O=a+Math.cos(A)*C,N=l+b,k=u+Math.sin(A)*C*.7,z=Math.cos(U),V=Math.sin(U),H=(f()-.3)*.9,K=v&&f()<.4?v:["#3c4a26","#51602f","#2c3a20","#667038"][f()*4|0];s.quad([[O,N,k],[O+z*D*.5-V*D*.3,N+H*D*.5,k+V*D*.5+z*D*.3],[O+z*D,N+H*D*.7,k+V*D],[O+z*D*.5+V*D*.3,N+H*D*.5,k+V*D*.5-z*D*.3]],[z*.4,.8,.45],K,F.cloth,[.6,.9,1,.9],f(),0)}}function L([a,l,u,g],M,v){let T=(u-a)/2;for(let f of[-1,1]){let S=f<0?a-T/2-.03:u+T/2+.03,A=f*(.05+.1*G(a,f,v)),C={rot:[0,A,0],seed:v};o(S,(l+g)/2,.05,T,g-l,.04,M,F.slat,{...C,skip:"-z-y"});for(let b of[l+.05,(l+g)/2,g-.05])o(S,b,.075,T,.085,.02,M,F.wood,{...C,skip:"-z-x+x"});for(let b of[-1,1])o(S+b*(T/2-.03),(l+g)/2,.075,.06,g-l,.02,M,F.wood,{...C,aux:1,skip:"-z-x+x-y+y"})}}function _([a,l,u,g],M,v){let T={seed:G(a,l)};for(let f of[a-M/2,u+M/2])o(f,(l+g)/2,.018,M,g-l,.05,v,me,{...T,skip:"-z-y+y"});o((a+u)/2,g+M/2,.024,u-a+2*M,M,.07,v,me,{...T,skip:"-z"}),o((a+u)/2,l-.05,.07,u-a+2*M+.1,.1,.24,v,me,{...T,skip:"-z",ao:[1,.5]})}if(t!==1)for(let a of qe){if([7,9,10].includes(a.n)||!a.W)continue;let l=a.up?a.X-a.W:a.X,u=a.up?a.Z+(a.Dx??a.D)+.02:a.Z-a.D-.02,g=Math.round(a.W/3.7),M=["#40543f","#4a5a4a","#8b8f8c","#5a6450"][a.n%4],v=a.W,T=a.n===18?"#dcc7a2":"#cfc4ab";s.when((a.fb??a.b)+a.H/30+.1,99,3),s.at(a.up?l:l+a.W,0,u,a.up?0:2,()=>{let f=Ee(l+v/2,u+(a.up?2:-2));for(let S=0;S<g;S++)for(let[A,[C,b,D]]of[[2.1,1.7,1.1],[5.3,.9,1],[8.3,2.5,1.25],[12.4,1.5,1.15],[16,1.7,1.15],[19.5,1,1.1]].entries()){if(C+b>a.H-.7||C<f+.8&&A)continue;let U=v*(S+.5)/g,O=[U-D/2,C,U+D/2,C+b],N=G(S,A,a.n);N<.06||a.doors.some(k=>k.k===0&&k.a==="x"&&Math.abs(k.d-a.D)<1.3&&Math.abs(v-U-k.x)<(k.w+D)/2+.35&&C<k.h+.7)||(s.quad([[O[0],O[1],.015],[O[2],O[1],.015],[O[2],O[3],.015],[O[0],O[3],.015]],[0,0,1],N<.3&&A?M:"#111",N<.3&&A?F.slat:F.glass,[.85,.85,.45,.45],N,[-.5,.5,.5,-.5]),_(O,.14,T),A>1&&A!==5&&N>.3&&L(O,M,N))}for(let S of[6.6,11.8])S<a.H-3&&n.mould(0,v,S,0,[[.1,.06],[.08,.14]],T,{turn:0});n.mould(0,v,a.H-.4,0,[[.12,.1],[.12,.24],[.1,.4]],T,{turn:.3});for(let S of[.5,v-.5])s.rod([S,f,.1],[S,a.H-.4,.1],.06,"#6a5a48",F.metal,6)})}function R(a,l,u,g,M,v,T,f,S,A,C){let b=Ee(...A)-a.y,D=Ee(...C)-a.y,U=Y=>Ce(b,D,Y/l),O=Math.max(b,D),N=a.pal,k=M.tr??(G(a.i,4)<.5?"#c4bba6":"#d8cdb4"),z=N?5:3.6+.7*G(a.i,21),V=u-O,H=Math.max(0,Math.round((V-z-.5)/(N?4.7:3.05+.55*G(a.i,22)))),K=N?0:G(a.i,23)*5|0,j=N?1.3:.84+.3*G(a.i,24),B=H?(V-z-.6)/H:0,q=N?4.1:3+.4*f,Q=l<2.2?0:Math.max(1,Math.round((l-.6)/q)),W=Y=>.3+(l-.6)*(Y+.5)/Q,X=s.cur.slice(),te=T===2,ee=te&&!N&&l>4,re=[],oe=[];if(/^gate$/.test(a.nm)&&l>8&&C[1]<28&&A[1]<28){y(l,u,v);return}let ye=M.sh??s1[G(a.i,6)*4|0],Ae=(Y,J)=>0;for(let Y=0;Y<=H;Y++)for(let J=0;J<Q;J++){let se=W(J),ue=O+(Y?z+(Y-1)*B:0),le=j,fe=!N&&Y&&T===2&&(K===1?Y===1:K===2?Y<H&&J===Q>>1:K===3?Y===2&&J%2===0:0),xe=N?Y===1||Y===3?2.5:1.3:fe?2.35:Y===H&&H>2?K===4?.8:1.2:Y===1?1.95:1.65;if(!(Y&&(ue+.8+xe>u-.55||ue+.4<g))&&!(!Y&&g)&&!(Y&&G(a.i,S,J,Y)<(T?.03:.15)))if(Y){let ae=ue+(N?.9:fe?.12:.78),pe=[se-le/2,ae,se+le/2,ae+xe];T===2?(re.push(pe),oe.push(()=>{Ve(pe,Y,J),fe&&Pe(se,ae,le)})):oe.push(()=>Qe(pe,Y,J))}else if(T===2){let ae=N?(M.doors===2?J===Q>>2||J===Q-1-(Q>>2):J===Q>>1)&&l>12:J%3===(G(a.i,S)*3|0),pe=U(se);if(ae){let de=N?2.6:1.25,Oe=N?4.1:2.75,We=[se-de/2,pe-.3,se+de/2,pe+Oe];re.push(We),oe.push(()=>lt(We,se,pe,de,Oe))}else if(ee&&G(a.i,S,J,7)<.8){let de=[se-1.02,pe-.3,se+1.02,pe+2.95];re.push(de),oe.push(()=>rs(de,se,pe,J))}else{let de=[se-.55,O+1.5,se+.55,O+(N?3.4:2.9)];re.push(de),oe.push(()=>{r.reveal(de,0,.25,v,je,f),ve(de,-.2,J),_(de,.14,k),Be(de)})}}else T===1&&G(J,S,a.i)<.8&&oe.push(()=>{let ae=U(se);s.quad([[se-.8,ae,.03],[se+.8,ae,.03],[se+.8,ae+2.7,.03],[se-.8,ae+2.7,.03]],[0,0,1],G(J,a.i)<.5?"#3a332a":"#5a4a38",F.wood,[.5,.5,.7,.7],f)})}if(M.stripe)for(let Y=Math.max(0,g),J=0;Y<u-.01;Y+=.62,J++)n.wall(0,l,Y,Math.min(u,Y+.62),0,J%2?"#4a4c4c":"#d6d0c2",re,G(J,a.i),me,0,[1,1]);else M.slab?n.wall(0,l,g,u,0,v,re,f,me,0):n.wall(0,l,Math.max(0,g),u,0,v,re,f,je,0);if(M.base&&T&&!g&&(n.wall(0,l,0,O+z-.3,.02,M.base,re.map(Y=>[Y[0]-.1,Y[1],Y[2]+.1,Y[3]+.1]),f,me,0),T===2&&n.blocks&&n.blocks(0,l,O,O+z-.35,.02,M.base,re.map(Y=>[Y[0]-.22,Y[1]-.2,Y[2]+.22,Y[3]+.22]),{w:1.3,h:.52,out:.07})),oe.forEach(Y=>Y()),T&&!M.slab&&(H&&!g&&(T===2?n.mould(0,l,O+z-.25,0,[[.12,.05],[.1,.14]],k,{turn:0}):o(l/2,O+z-.15,.05,l,.22,.1,k,me,{skip:"-z"})),T===2?n.mould(0,l,u-.42,0,[[.12,.1],[.12,.24],[.1,.38]],k,{turn:.3}):o(l/2,u-.16,.14,l,.32,.28,k,me,{skip:"-z",ao:[1,.5]}),g||o(l/2,O*.5+.35,.03,l,O+.7,.07,"#8a867c",me,{skip:"-z"}),T===2&&!N&&l>6&&G(a.i,S,8)<.55))for(let Y of[.14,l-.14])for(let J=O+.6,se=0;J<u-.6;J+=.5,se++)s.quad([[Y-.14-se%2*.1,J,.012],[Y+.14+se%2*.1,J,.012],[Y+.14+se%2*.1,J+.46,.012],[Y-.14-se%2*.1,J+.46,.012]].map(ue=>[ct(ue[0],0,l),ue[1],ue[2]]),[0,0,1],k,je,[1,1,1,1],G(se,Y));if(M.stripe&&T&&l>14){let Y=O+z+.75;for(let J=0;J<Q-1;J++){let se=(W(J)+W(J+1))/2;s.quad([[se-.5,Y,.03],[se+.5,Y,.03],[se+.5,Y+2,.03],[se-.5,Y+2,.03]],[0,0,1],"#77736b",me,[.6,.6,.4,.4],.3),i.ring(se,.5,Y+2,.5,.16,.14,["#d8d2c4","#55585a"],9),o(se,Y-.06,.14,1.25,.14,.34,Ye,me,{skip:"-z"});for(let ue of[-1,1])o(se+ue*.58,Y+1,.06,.14,2,.12,Ye,me,{skip:"-z"});n.statue(se,Y+.02,.13,1.95,"#d8d2c4",["stand","hold"][J%2],J%2?1:-1)}}if(M.giant&&T===2&&l>14){let Y=Q+1;for(let J=0;J<Y;J++)n.pilaster(.45+(l-.9)*J/(Y-1),O+z+.1,u-.45,0,.72,"#c3beb0","cor",{out:.2,fl:4})}if(M.mural&&T&&l>9&&x(l,O+z,u,Q,W,B),M.crest&&T===2&&l>20&&ii(l,u,k),N&&T===2&&M.bal)for(let Y of M.bal){let J=O+z+(Y-1)*B+.55;for(let se of M.doors===2?[W(Q>>2),W(Q-1-(Q>>2))]:[W(Q>>1)]){o(se,J,.5,3.4,.16,1,Ye,me,{ao:[1,.4]});for(let ue of[-1.3,-.45,.45,1.3])n.scroll(se+ue,J-.06,0,.6,.22,.7,Ye);i.rail(se-1.65,se+1.65,J+.08,.88,.95,Ye,{post:1.65});for(let ue of[-1,1])o(se+ue*1.6,J+.55,.46,.18,.95,.8,Ye,me)}}if(T===2&&l>7&&G(a.i,S,12)<.8){let Y=ct(W(0)+q/2,.5,l-.5),J=U(Y)+3.9;s.when(Math.max(6.3,X[0]),X[1],0),ni(Y,J),s.cur=X}s.cur=X;function Pe(Y,J,se){let ue=s.cur.slice();s.when(Math.max(6.35,ue[0]),ue[1],3);let le=se+1;o(Y,J-.06,.36,le,.1,.74,"#b9b2a2",me,{skip:"-z",ao:[1,.45]});for(let ae of[-1,1])o(Y+ae*(le/2-.22),J-.24,.24,.12,.26,.42,"#a59e8e",me,{skip:"-z",ao:[1,.45]});let fe="#22201e";for(let ae of[.08,.92])s.rod([Y-le/2+.04,J+ae,.69],[Y+le/2-.04,J+ae,.69],.014,fe,F.metal,4);for(let ae of[-1,1])for(let pe of[.08,.92])s.rod([Y+ae*(le/2-.04),J+pe,.02],[Y+ae*(le/2-.04),J+pe,.69],.014,fe,F.metal,4);let xe=Math.round(le/.17);for(let ae=0;ae<=xe;ae++)o(Y-le/2+.04+(le-.08)*ae/xe,J+.5,.69,.016,.84,.016,fe,F.metal,{skip:"+y-y-z"});if(G(Y,J,a.i)<.5)for(let ae of[-.3,.25])I(Y+ae*le*.6,J+.92,.66,.7,G(Y,ae,J)+2,["#b03c3c","#c98a86","#c8703a"][G(Y,J)*3|0],12);s.cur=ue}function ve(Y,J,se){let[ue,le,fe,xe]=Y;s.quad([[ue,le,J],[fe,le,J],[fe,xe,J],[ue,xe,J]],[0,0,1],"#111",F.glass,[1,1,.55,.55],G(ue,le,a.i),[-.5,.5,.5,-.5]);let ae="#c9c2b2",pe={skip:"-z",ao:.8,seed:.4};o((ue+fe)/2,(le+xe)/2,J+.03,.08,xe-le,.06,ae,F.wood,pe);for(let de of[ue+.04,fe-.04])o(de,(le+xe)/2,J+.03,.08,xe-le,.06,ae,F.wood,pe);for(let de=1;de<3;de++)o((ue+fe)/2,le+(xe-le)*de/3,J+.025,fe-ue,.04,.04,ae,F.wood,pe)}function Be(Y){for(let J=1;J<6;J++){let se=Ce(Y[0],Y[2],J/6);o(se,(Y[1]+Y[3])/2,-.04,.022,Y[3]-Y[1],.022,"#26231f",F.metal,{skip:"+y-y-z"})}for(let J=1;J<3;J++)o((Y[0]+Y[2])/2,Ce(Y[1],Y[3],J/3),-.04,Y[2]-Y[0],.022,.03,"#26231f",F.metal,{skip:"-z"})}function Ve(Y,J,se){let[ue,le,fe,xe]=Y,ae=G(a.i,S,se,J);if(r.reveal(Y,0,.22,v,je,f),ve(Y,-.18,se),_(Y,N?.17:.12,k),N&&M.ped&&xe-le>2?n.gable((ue+fe)/2,fe-ue+.75,xe+.24,0,se%2?"seg":"tri",k):!N&&G(a.i,11)<.5&&s.quad([[ue-.16,xe+.14,.03],[fe+.16,xe+.14,.03],[(ue+fe)/2+.03,xe+.42,.03],[(ue+fe)/2-.03,xe+.42,.03]],[0,0,1],k,je,[1,1,.8,.8],f),J&&!(N&&!M.sh)){let pe=s.cur.slice();if(ae<.9)if(s.when(Math.max(6.15,pe[0]),pe[1],3),ae<.22){let de=(fe-ue)/2;for(let Oe of[-1,1])o((ue+fe)/2+Oe*de/2,(le+xe)/2,-.03,de-.02,xe-le,.05,ye,F.slat,{skip:"-z",seed:ae})}else L(Y,ye,ae);s.cur=pe}if(!N&&ae>.86){o((ue+fe)/2,le+.06,.17,fe-ue,.15,.2,"#7a4a34",F.wood);for(let pe of[-.28,0,.28])I((ue+fe)/2+pe,le+.1,.18,.75,ae+pe+1,["#b03c3c","#c98a86","#c8703a"][(ae*99|0)%3])}else if(!N&&ae>.79&&J>1){s.rod([ue-.35,le-.28,.5],[fe+.35,le-.28,.5],.008,"#5a564c",F.metal,3);for(let pe of[ue-.35,fe+.35])s.rod([pe,le-.25,0],[pe,le-.28,.5],.01,"#2a2725",F.metal,4);for(let pe=0;pe<4;pe++){let de=ue-.28+pe*.42,Oe=.45+.35*G(pe,ae),We=["#d9d4c6","#8f9ca6","#c9bfa8","#a8604e"][(pe+(ae*50|0))%4];s.sheet((tt,si)=>[de+tt*.36,le-.28-si*Oe,.5+.03*Math.sin(tt*6+pe)*si],4,2,We,F.cloth,{aux:(tt,si)=>si*.5})}}}function Qe(Y,J,se){let[ue,le,fe,xe]=Y,ae=G(a.i,S,se,J),pe=.02;if(T){s.quad([[ue,le,pe],[fe,le,pe],[fe,xe,pe],[ue,xe,pe]],[0,0,1],"#111",F.glass,[.9,.9,.5,.5],ae,[-.5,.5,.5,-.5]);for(let[de,Oe]of[[le-.14,.13],[xe,.14]])s.quad([[ue-.15,de,.06],[fe+.15,de,.06],[fe+.15,de+Oe,.06],[ue-.15,de+Oe,.06]],[0,.3,1],k,me,[1,1,1,1],ae);if(!N||M.sh){let de=s.cur.slice();s.when(Math.max(6.15,de[0]),de[1],3);let Oe=(fe-ue)/2;for(let We of[-1,1]){let tt=We<0?ue-Oe/2:fe+Oe/2;s.quad([[tt-Oe/2,le,pe+.03],[tt+Oe/2,le,pe+.03],[tt+Oe/2,xe,pe+.03],[tt-Oe/2,xe,pe+.03]],[0,0,1],ye,F.slat,[.9,.9,.7,.7],ae)}s.cur=de}}else s.quad([[ue,le,pe],[fe,le,pe],[fe,xe,pe],[ue,xe,pe]],[0,0,1],ae<.35?ye:"#2a2a28",ae<.35?F.slat:F.stone,[.9,.9,.5,.5],ae)}function lt(Y,J,se,ue,le){if(r.reveal(Y,0,.45,N?k:v,N?me:je,f),N){o(J,se+le/2,-.4,ue,le,.08,"#4a3626",F.wood,{aux:1});for(let fe of[-1,1])for(let xe of[.24,.62])o(J+fe*ue*.25,se+le*xe,-.34,ue*.36,le*.3,.05,"#54402c",F.wood,{aux:1});for(let fe of[-1,1])o(J+fe*(ue/2+.42),se+.3,.3,.62,.6,.6,Ye,me),i.column(J+fe*(ue/2+.42),se+.6,.3,le-.5,.2,Ye,12);n.mould(J-ue/2-.8,J+ue/2+.8,se+le+.12,0,[[.2,.5],[.28,.44],[.14,.66]],Ye),n.gable(J,ue+1.5,se+le+.74,0,"seg",Ye,{h:.7,out:.6,br:1}),n.shield(J,se+le+1.35,.1,.55,Ye)}else{o(J,se+le/2,-.36,ue,le,.07,["#4a3a2a","#3d4a3c","#5a3a2a","#3a3f48"][G(gn(J),a.i)*4|0],F.wood,{aux:1});for(let fe of[-1,1])for(let xe of[.22,.62])o(J+fe*ue*.25,se+le*xe,-.31,ue*.38,le*.3,.04,"#54432f",F.wood,{aux:1});r.trim([Y[0],se,Y[2],Y[3]],.02,.2,Ye),o(J,se+.05,.12,ue+.5,.14,.5,"#a8a294",me)}}function gn(Y){return Math.round(Y*10)}function rs(Y,J,se,ue){let le=G(a.i,S,ue,5),fe=s.cur.slice(),xe=["#3b4a40","#5a2f28","#2f3c4a","#4a3a2a","#6a5a3a"][le*5|0],ae=Y[2]-Y[0],pe=(de,Oe)=>s.when(Math.max(de,fe[0]),Math.min(Oe,fe[1]),3);r.reveal(Y,0,.35,v,je,f),r.trim([Y[0],se,Y[2],Y[3]],.02,.18,Ye),pe(-9,6.5),o(J,se+1.5,-1.3,ae,3,.06,"#2a231b",F.wood,{ao:[.5,.3]});for(let de of[-1,1])s.quad([[J+de*ae/2,se,-.35],[J+de*ae/2,se,-1.3],[J+de*ae/2,se+2.95,-1.3],[J+de*ae/2,se+2.95,-.35]],[-de,0,0],"#4a4034",je,[.5,.3,.3,.4],le);if(le<.6){o(J-.35,se+.5,-.15,ae-.7,1,.35,"#9a9284",me),o(J-.35,se+1.04,-.1,ae-.6,.1,.5,"#b0a898",me),o(J-.35,se+2.5,.42,ae-.66,.05,.95,"#5a4530",F.wood,{rot:[.5,0,0]});for(let de=0;de<4;de++)o(J-.85+de*.33,se+1.18,-.05,.2,.18,.2,["#b8863a","#8a4a2e","#9a9a5a","#c8b888"][(de+(le*40|0))%4],F.cloth,{rot:[.2,de,.1]})}else for(let de=0;de<7;de++)o(Y[0]+(de+.5)*ae/7,se+1.47,-.2,ae/7-.015,2.94,.05,de%2?"#5f5340":"#574b3a",F.wood,{aux:1,ao:[.9,.6]});pe(6.5,99),o(J,se+.3,-.12,ae,.6,.1,xe,F.wood),o(J,se+2.72,-.1,ae,.46,.14,xe,F.wood),s.quad([[Y[0],se+.6,-.16],[Y[2],se+.6,-.16],[Y[2],se+2.5,-.16],[Y[0],se+2.5,-.16]],[0,0,1],"#111",F.glass,[1,1,.55,.55],.2+.3*le,[-.5,.5,.5,-.5]);for(let de of[-ae/2+.05,-ae/6,ae/6,ae/2-.05])o(J+de,se+1.5,-.1,.07,2.2,.08,xe,F.wood);if(o(J,se+3.22,.07,ae+.5,.42,.1,xe,F.wood,{ao:[1,.7]}),o(J,se+3.22,.125,ae+.34,.24,.01,["#d8c48a","#e0d6c0"][le*9%2|0],F.wood),G(le,3)<.5){let Oe=["#a8452f","#3f5a48","#b88a3a","#6a7f8c"][G(le,4)*4|0];s.when(Math.max(6.75,fe[0]),fe[1],3),s.sheet((We,tt)=>[J+(We-.5)*(ae+.4),se+3.02-.75*tt-.05*Math.sin(tt*3.14),.1+1.25*tt],10,4,Oe,F.awning,{paint:We=>Math.floor(We*10+1e-4)%2?"#d8cfba":Oe,seed:le}),s.sheet((We,tt)=>[J+(We-.5)*(ae+.4),se+2.27-tt*.2,1.35],10,1,Oe,F.cloth,{paint:We=>Math.floor(We*10+1e-4)%2?"#d8cfba":Oe,aux:(We,tt)=>tt*.3})}else if(le<.75){s.when(Math.max(6.75,fe[0]),fe[1],3);for(let de=0;de<3;de++){let Oe=J-.6+de*.6;o(Oe,se+.18,.42,.5,.38,.42,"#97784d",F.wood);for(let We=0;We<6;We++)o(Oe-.15+We%3*.15,se+.42,.32+(We/3|0)*.16,.11,.11,.11,["#d9781f","#93332a","#c9a63a","#6f7f3a","#8a5a7a"][(de+(le*30|0))%5],F.cloth,{rot:[.5,We*.7,.6],skip:"-y"})}}s.cur=fe}function ni(Y,J){let[se,ue,le]=s.world(Y,J+.12,1);s.rod([Y,J+.5,-.15],[Y,J+.5,1.05],.022,"#22201e",F.metal,6),s.rod([Y,J,.02],[Y,J+.47,.8],.015,"#22201e",F.metal,5),o(Y,J+.42,1,.34,.05,.34,"#1c1a19",F.metal),o(Y,J+.5,1,.2,.12,.2,"#1c1a19",F.metal),o(Y,J-.14,1,.2,.04,.2,"#1c1a19",F.metal);for(let[fe,xe]of[[1,1],[1,-1],[-1,1],[-1,-1]])s.rod([Y+fe*.14,J+.4,1+xe*.14],[Y+fe*.085,J-.13,1+xe*.085],.01,"#1c1a19",F.metal,4);e.push([se,ue,le,"lantern",Math.max(6.32,X[0]),X[1]])}function ii(Y,J,se){for(let ae=0;ae<14;ae++){let pe=(ae+.5)/14*2-1,de=.5+1.5*Math.cos(pe*1.45)**1.5;o(Y/2+pe*7/2,J+de/2,.1,7/14+.01,de,.5,M.c,je,{seed:f}),o(Y/2+pe*7/2,J+de+.06,.12,7/14+.06,.13,.62,se,me)}i.rail(.3,Y/2-7/2,J,.1,.95,se,{}),i.rail(Y/2+7/2,Y-.3,J,.1,.95,se,{});let fe=J-3.4,xe=W(1)+q/2;s.quad([[xe-.8,fe-.7,.03],[xe+.8,fe-.7,.03],[xe+.8,fe+.9,.03],[xe-.8,fe+.9,.03]],[0,0,1],"#e8dcc0",je,[1,1,1,1],.3);for(let ae=0;ae<9;ae++){let pe=Math.PI*(1.1+.8*ae/8);s.rod([xe,fe+.7,.04],[xe+Math.cos(pe)*1.1*Math.min(1,.7/Math.abs(Math.cos(pe)+.001)),fe+.7+Math.sin(pe)*1.25,.04],.012,"#6a4a3a",F.wood,3)}s.rod([xe,fe+.7,.03],[xe,fe+.25,.5],.018,"#2a2624",F.metal,4)}}function x(a,l,u,g,M,v){for(let T=0;T<=g;T++){let f=T===0?.55:T===g?a-.55:(M(T-1)+M(T))/2;for(let S=0;S<2;S++){let A=l+.55+S*v*1,C=Math.min(2.7,v-1);if(A+C>u-.7)continue;s.quad([[f-.55,A,.025],[f+.55,A,.025],[f+.55,A+C,.025],[f-.55,A+C,.025]],[0,0,1],"#7f8f96",je,[1,1,1,1],.4),s.quad([[f-.47,A+.08,.03],[f+.47,A+.08,.03],[f+.47,A+C-.08,.03],[f-.47,A+C-.08,.03]],[0,0,1],["#c9a47a","#a86a50"][(T+S)%2],je,[1,1,.8,.8],.6);let b=["#e2c9a4","#8a4a3a","#4a6a7c","#c98f4a"],D=(O,N,k,z,V)=>s.quad([[f+O-N/2,A+k,.034],[f+O+N/2,A+k,.034],[f+O+N*.35,A+k+z,.034],[f+O-N*.35,A+k+z,.034]],[0,0,1],V,je,[.8,.8,1,1],.5),U=C/2.7;D(0,.5,.2*U,1.1*U,b[1+(T+S)%3]),D(.02,.36,1.2*U,.55*U,b[1+(T+S+1)%3]),D(.03,.2,1.75*U,.28*U,b[0]),D(-.25,.1,.95*U,.8*U,b[0]),D(.28,.1,1.1*U,.75*U,b[0]),D(-.12,.12,.15*U,.2*U,b[0]),D(.12,.12,.15*U,.2*U,b[0])}}}function y(a,l,u){let g="#b8b0a0",M=(a-1.4)/3;n.wall(0,a,5.4,l,0,u,[],.4,je,0);for(let v=0;v<4;v++){let T=.35+v*(a-.7)/3;o(T,2.7,-.1,.7,5.4,.7,g,me)}for(let v=0;v<3;v++){let T=.7+v*(a-.7)/3,f=T+(a-.7)/3-.7;i.fill(T,f,3.2,(f-T)/2,5.4,.25,1.6,g,me,{n:12,seed:.4}),i.ring((T+f)/2,(f-T)/2,3.2,(f-T)/2,.3,.25,["#8a8478","#cfc8b8"],11),s.quad([[T,0,-1.3],[f,0,-1.3],[f,5,-1.3],[T,5,-1.3]],[0,0,1],"#6a6458",F.block,[.5,.5,.3,.3],.3),n.mask((T+f)/2,1.75,-1.28,.5,"#a8a090"),s.rod([(T+f)/2,1.6,-1.05],[(T+f)/2,.75,-.75],.025,"#a8c0c8",F.glass,5),o((T+f)/2,.35,-.35,f-T,.7,.18,g,me),s.quad([[T,.6,-1.25],[f,.6,-1.25],[f,.6,-.42],[T,.6,-.42]],[0,1,0],"#1a2426",F.glass,[1,1,1,1],.9,0)}n.mould(0,a,5.3,.25,[[.15,.1],[.2,.25],[.12,.35]],g);for(let v=0;v<3;v++){let T=[1.5+v*(a-3)/2-.55,7,1.5+v*(a-3)/2+.55,8.8];s.quad([[T[0],T[1],.02],[T[2],T[1],.02],[T[2],T[3],.02],[T[0],T[3],.02]],[0,0,1],"#111",F.glass,[1,1,.5,.5],.7,[-.5,.5,.5,-.5]),r.trim(T,.02,.14,Ye,1)}}function P(a,l,u,g,M,v){let T=a.r,f=T.length,S=0,A=1,C=0;for(let ve=0;ve<f;ve++){let Be=T[ve],Ve=T[(ve+1)%f],Qe=Math.hypot(Ve[0]-Be[0],Ve[1]-Be[1]);Qe>S&&(S=Qe,A=(Ve[0]-Be[0])/Qe,C=(Ve[1]-Be[1])/Qe)}let b=T.map(ve=>[ve[0]*A+ve[1]*C,-ve[0]*C+ve[1]*A]),D=Math.min(...b.map(ve=>ve[0])),U=Math.max(...b.map(ve=>ve[0])),O=Math.min(...b.map(ve=>ve[1])),N=Math.max(...b.map(ve=>ve[1])),k=(U-D)/2,z=(N-O)/2,V=(D+U)/2,H=(O+N)/2,K=a.y+l,j=u.slab||G(a.i,13)<(v?.45:.12)&&!a.pal,B=Math.min(k,z,5.5)*.96,q=(k-B)/k,Q=(z-B)/z,W=j?0:B*.52,X=1+.35/Math.min(k,z),te=(ve,Be,Ve,Qe)=>{let lt=V+(ve[0]-V)*Be,gn=H+(ve[1]-H)*Ve;return[lt*A-gn*C,Qe,lt*C+gn*A]},ee=a.b>6&&v&&G(a.i,14)<.5?"#8a5040":G(a.i,15)<.2?"#9a6248":ua;if(!j)for(let ve=0;ve<f;ve++){let Be=b[ve],Ve=b[(ve+1)%f],Qe=te(Be,X,X,K),lt=te(Ve,X,X,K),gn=te(Ve,q,Q,K+W),rs=te(Be,q,Q,K+W),ni=lt[0]-Qe[0],ii=lt[2]-Qe[2],Y=Math.hypot(ni,ii)||1;s.quad([Qe,lt,gn,rs],[-ii/Y*.45,.9,ni/Y*.45],ee,F.roof,[1,1,1,1],M,[0,0,B*1.1,B*1.1])}let re=j?1:q,oe=j?1:Q,ye=te([V,H],1,1,K+W);for(let ve=0;ve<f;ve++){let Be=te(b[ve],re,oe,K+W),Ve=te(b[(ve+1)%f],re,oe,K+W);s.quad([Be,Ve,ye,ye],[0,1,0],j?"#9a6a52":ee,j?me:F.roof,[1,1,1,1],M,0)}if(S<5)return;let Ae=G(a.i,16),Pe=te([V+(Ae-.5)*k*.6,H],1,1,0);if(o(Pe[0],K+W+.7,Pe[2],.8,1.6,.6,"#a88a6c",je,{rot:[0,Math.atan2(-C,A),0]}),o(Pe[0],K+W+1.55,Pe[2],1,.1,.8,"#8a867c",me,{rot:[0,Math.atan2(-C,A),0]}),j&&S>7){let ve=s.cur.slice();for(let Be=0;Be<f;Be++){let Ve=T[Be],Qe=T[(Be+1)%f],lt=Math.hypot(Qe[0]-Ve[0],Qe[1]-Ve[1]);lt<1||s.face(Ve[0],K,Ve[1],(Qe[0]-Ve[0])/lt,-(Qe[1]-Ve[1])/lt,()=>{o(lt/2,.5,-.1,lt,1,.2,g,je,{ao:[1,.7]})})}if(v)for(let Be=0;Be<3;Be++){let Ve=te([V+(G(Be,a.i)-.5)*k*1.2,H+(G(Be,a.i,2)-.5)*z*1.2],1,1,K);I(Ve[0],K+.5,Ve[2],3.2,G(Be,a.i,3),Be%2?"#a83a3a":void 0,12)}s.cur=ve}else Ae<.3&&k>6&&!a.pal&&s.face(ye[0],K+W,ye[2],A,-C,()=>{o(0,1.1,0,3.4,2.4,3,g,je,{seed:M}),o(0,2.4,0,3.9,.16,3.5,ua,me),o(.3,1.1,1.51,.9,1.5,.04,"#2a2a28",me)})}function p(a){s.when(6.62,99,9);let l=Ee(a.x,a.z),u="#d9d2c2";i.turn(a.x,l-2,a.z,[[0,3.1],[2.6,3.1],[2.8,2.7],[11,2.6],[11.2,3],[11.5,3],[11.6,2.6],[19,2.5],[19.2,3.3],[19.6,3.4]],u,je,8);for(let g=0;g<8;g++){let M=(g+.5)*Math.PI/4;s.face(a.x+Math.sin(M)*2.42,l,a.z+Math.cos(M)*2.42,Math.cos(M),Math.sin(M),()=>{for(let v of[3,7.5,12,15.5])(g+v|0)%2||(o(0,v+.7,.05,.8,1.7,.06,"#2a2c2c",me),o(0,v+1.65,.07,1.1,.16,.12,Ye,me));for(let v=0;v<5;v++)o(-1.1+v*.55,18,.75,.09,.8,.09,Ye,me);o(0,18.45,.75,2.6,.12,.18,Ye,me)})}i.turn(a.x,l+17.6,a.z,[[0,1.7],[3.2,1.6],[3.3,2],[3.6,2],[3.7,1.7],[4.6,1.3],[5.3,.5],[5.9,.1]],u,me,12),i.turn(a.x,l+21.2,a.z,[[0,1.75],[.9,1.35],[1.6,.55],[2.3,.06]],"#6a7478",me,12)}}function ga(s,e){let t=Qt(s),{A:n,K:i,B:r}=t,o="#b3ac9c",h=(x,y,P,p,a,l,u,g,M,v={})=>{let T=Ee(x+P*3,y+p*3);s.when(a,99,9),s.face(x,T,y,p,P,()=>{let f=l/2;n.fill(-f,f,u-f,f,g,0,1.2,o,me,{n:22,seed:.4});for(let C of[-1,1])t.wall(C<0?-f-M:f,C<0?-f:f+M,-1,g,0,o,[],.3,F.block);n.ring(0,f,u-f,f,.75,0,["#cfc8b6","#bdb5a2"],21,{key:1,out:.12});for(let C of[-1,1]){r(C*(f+.38),(u-f)/2,.05,.76,u-f,.12,"#c4bcaa",me);for(let b=0;b<9;b++)r(C*(f+1.5),.55+b*1.05,.13,1.5,.96,.26,b%2?"#c4bcaa":"#aaa292",me)}if(t.mould(-f-M,f+M,g-.05,0,[[.3,.25],[.25,.5],[.18,.7]],"#cfc8b6"),n.rail(-f-M,f+M,g+.65,.3,1.05,"#d2cbba",{post:3.4}),v.stat)for(let C of[-1,1])r(C*(f+1.5),g+1.2,.35,1.3,1.1,1,"#cfc8b6",me),t.statue(C*(f+1.5),g+1.75,.35,2.6,"#d6cfbe");r(0,u+1.05,.12,l*.9,.72,.12,"#d9d2c0",me);for(let C=0;C<23;C++)r(-l*.4+C*l*.8/22,u+1.05,.19,C%3?.16:.1,.3,.02,"#4a4640",me);let S=16,A=44;for(let C=0;C<S;C++){let b=Math.PI*C/S,D=Math.PI*(C+1)/S,U=(N,k)=>[Math.cos(N)*f,u-f+Math.sin(N)*f,k],O=(b+D)/2;for(let N=0;N<4;N++){let k=-N*A/4,z=-(N+1)*A/4,V=H=>.75*Math.exp(H/13)+.05;s.quad([U(b,k),U(D,k),U(D,z),U(b,z)],[-Math.cos(O),-Math.sin(O),0],"#8a8274",F.block,[V(k),V(k),V(z),V(z)],.3)}}for(let C of[-1,1])for(let b=0;b<4;b++){let D=-b*A/4,U=-(b+1)*A/4,O=N=>.75*Math.exp(N/13)+.05;s.quad([[C*f,-1,D],[C*f,-1,U],[C*f,u-f,U],[C*f,u-f,D]],[-C,0,0],"#7f786a",F.block,[O(D),O(U),O(U),O(D)],.3),r(C*(f-.6),.1,-A/2,1.2,.25,A,"#8a8678",me,{ao:[.5,.3]})}r(0,u/2,-A,l,u,.1,"#0c0c0c",me,{ao:.1});for(let C=0;C<7;C++)for(let b of[-1,1]){let D=-3-C*6;r(b*(f-1.5),u-1.5,D,.16,.12,1.3,"#ffdca0",F.glass,{ao:.2});let U=s.world(b*(f-1.5),u-1.6,D);C<3&&e.push([...U,"bulb",Math.max(7.3,a),99])}}),s.when()};h(93.2,74.2,-.966,-.259,7.33,10.5,8.2,12.4,6.5,{stat:1}),h(-21.5,88.2,1,0,7.34,9,7.4,11.5,5),h(355,144.6,.97,.243,7.35,10.5,8.2,11.2,5,{stat:1});for(let[x,y,P,p,a,l,u]of[[93.2,74.2,-.966,-.259,24,7,-9]])s.when(u,7.33,9),s.face(x,Ee(x-3,y),y,p,P,()=>{t.wall(-a/2,a/2,-1,l,0,"#a39a88",[],.3,F.block),r(0,l+.1,0,a,.25,.8,Ye,me),n.ring(0,1.6,2.6,1.6,.35,0,["#b8b0a0"],9),r(0,1.6,-.05,3.1,3.4,.2,"#6a6458",me)});s.when();let d=(x,y,P,p,a,l=-9,u=99)=>{let g=Math.hypot(P-x,p-y);s.when(l,u,0);let M=Math.min(Ee(x,y),Ee(P,p))-.6;s.face(x,M,y,(P-x)/g,-(p-y)/g,()=>{t.wall(0,g,0,a,0,"#9a9180",[],G(x),F.block),r(g/2,a+.08,-.15,g,.2,.7,"#b5ad9c",me)})};d(62,90.5,40,94.5,4.2),d(88,86,62,90.5,4.6),d(36,94.5,13,95,3.6),d(13,95,-20,97,3.4);{let x=ht(77),y=(a,l,u,g)=>{let M=99;for(let v of At)l>v.x0-.5&&a<v.x1+.5&&g>v.z0-.5&&u<v.z1+.5&&(M=Math.min(M,v.b));return M},P=["#8d8570","#9a917c","#7f7864"],p=["#6d6a3a","#7a7442","#5f6636","#86794a"];s.when(-9,99,0);for(let a=0;a<9;a++)for(let l=-28;l<338;l+=5.5){let u=N=>es(N)+9+a*9.5+2.4*Math.sin(N*.045+a*1.9)+1.2*Math.sin(N*.13+a),g=l+5.5,M=u(l),v=u(g);if(Ee(l,M)<8||G(l,a)<.1)continue;let T=(2.3+.7*G(a,3))*(a>3?.8:1),f=Ee(l,M),S=Ee(g,v),A=(N,k,z)=>{let V=0;for(;V<14&&Ee(N,k+V)<z;)V+=.25;return V},C=A(l,M,f+T),b=A(g,v,S+T);if(C>13.5||b>13.5)continue;let D=y(l,g,Math.min(M,v),Math.max(M+C,v+b));if(D<0)continue;s.when(-9,D,0);let U=P[G(l,a,2)*3|0],O=p[G(l,a,4)*4|0];s.quad([[l,f-.6,M],[g,S-.6,v],[g,S+T,v],[l,f+T,M]],[0,0,-1],U,F.block,[.6,.6,1,1],G(l,a)),s.quad([[l,f+T,M],[g,S+T,v],[g,S+T+.05,v+b],[l,f+T+.05,M+C]],[0,1,0],O,F.cloth,[1,1,.8,.8],.5);for(let N=0;N<9;N++){let k=(N+.5)/9,z=Ce(l,g,k),V=Ce(M,v,k)+.5+N%3*Math.max(.9,C*.28),H=Ce(f,S,k)+T,K=.32+.3*x();if(!(V-Ce(M,v,k)>Math.min(C,b)-.2))for(let j=0;j<5;j++){let B=x()*6.283,q=K*(.7+.5*x());s.quad([[z-Math.cos(B)*q,H+.1+.25*j*K,V-Math.sin(B)*q],[z,H-.05,V],[z+Math.cos(B)*q,H+.15+.3*j*K,V+Math.sin(B)*q],[z,H+.5*K+.35*j*K,V]],[0,.5,-.8],["#4d5a2c","#66703a","#3c4a26","#7c8446"][(j+N)%4],F.cloth,[.7,.6,1,1],x())}}}s.when()}let c=ht(41),m=[];for(let x=0;x<900&&m.length<150;x++){let y=-130+c()*470,P=50+c()*150;Ee(y,P)<7.5||At.some(p=>y>p.x0-2.5&&y<p.x1+2.5&&P>p.z0-2.5&&P<p.z1+2.5)||m.some(p=>Math.hypot(p[0]-y,p[1]-P)<5)||m.push([y,P])}m.forEach(([x,y],P)=>{let p=Ee(x,y);w(x,p,y,1.5+1.3*G(P,5),P,120)});function w(x,y,P,p,a,l){let u=ht(a*77+5),g=a%5===0;s.rod([x,y-.5,P],[x+.15,y+(g?1:2.2*p),P],.12*p,"#4a3a2c",F.wood,6);for(let M=0;M<l;M++){let v=u()*6.283,T=Math.acos(2*u()-1),f=(.75+.5*u())*p,S=Math.cos(v)*Math.sin(T),A=Math.sin(v)*Math.sin(T),C=Math.cos(T),b=x+S*f*(g?.45:1.2),D=y+(g?3.4*p+C*f*3:3.1*p+C*f*.95),U=P+A*f*(g?.45:1.15),O=(.34+.3*u())*p*.75,N=u()*6.283,k=Math.cos(N)*O,z=Math.sin(N)*O;s.quad([[b-k,D,U-z],[b+z*.5,D-O*.4,U-k*.5],[b+k,D+.05,U+z],[b-z*.5,D+O*.4,U+k*.5]],[S,C*.7+.35,A],g?["#26331f","#2f3e26"][M%2]:["#3d4a28","#52602f","#2d3a22","#6a7338","#5f6b34"][u()*5|0],F.cloth,Array(4).fill(.45+.55*(C*.5+.5)),u(),0)}}{let x=Ee(168,140)-4;s.when(-9,6.69,9),s.face(118,x,146,1,0,()=>{t.wall(0,96,0,17,0,"#8f887a",[],.3,F.block),r(48,17.3,-4,96,.8,9,"#8f887a",me);for(let y=0;y<24;y++)r(2+y*4,18.6,-.4,1.8,1.7,.8,"#8f887a",me);for(let y of[6,46,88]){r(y,10,-3,11,24,11,"#857e70",F.block);for(let P=0;P<4;P++)r(y-4+P*2.7,22.7,2.4,1.5,1.4,.6,"#857e70",me)}for(let y=0;y<9;y++)r(12+y*9.3,11,.02,.5,1.4,.06,"#1f1c1a",me)})}{let x=Ee(185,150);s.when(6.72,99,9),s.face(150,x-6,147,1,0,()=>{t.wall(0,84,0,7.2,0,"#a89c88",[],.3,F.block),n.rail(0,84,7.2,-.2,1.05,Ye,{gap:1,post:5,n:4})}),s.when()}let E=(x,y,P=7.9,p=99)=>{s.when(P,p,0),n.turn(x,Ee(x,y),y,[[0,.14],[.08,.14],[.1,.1],[.7,.09],[.78,.13],[.88,.06]],"#4a4a48",me,8)};for(let x=0;x<8;x++)E(-79+x*2.3,-64.2);for(let x=0;x<7;x++)E(-20.8+.1*x,82.6+x*1.6);for(let x=0;x<9;x++)E(469.5,142+x*2.1);let I=(x,y,P,p=6.75,a=99)=>{s.when(p,a,0),s.face(x,Ee(x,y),y,Math.cos(P),Math.sin(P),()=>{for(let l=0;l<4;l++)r(0,.46,-.18+l*.13,1.8,.04,.1,"#6a4a30",F.wood);for(let l=0;l<3;l++)r(0,.62+l*.14,-.27-l*.02,1.8,.1,.03,"#6a4a30",F.wood);for(let l of[-.75,.75])r(l,.23,0,.06,.46,.45,"#22201e",F.metal),r(l,.7,-.3,.05,.5,.05,"#22201e",F.metal)})},L=(x,y,P,p,a=6.72,l=99)=>{s.when(a,l,0);let u=Ee(x,y);w(x,u,y,P,p*5+1,260),s.sheet((g,M)=>[x+Math.cos(g*6.283)*M*.85,u+.03,y+Math.sin(g*6.283)*M*.85],12,1,"#4a3a28",F.cloth,{side:-1})};for(let[x,y,P]of[[38,77,1],[48,76,2],[58,75,3],[41,66,4],[374,160,5],[388,163,6],[402,166,7],[446,158,9]])L(x,y,1.7,P);for(let[x,y,P]of[[43,76.4,3.3],[53,75.4,3.3],[-58,-44,2.35],[-66,-30,.4],[381,162,.2],[395,165,.2],[283,16.6,3.14]])I(x,y,P);let _=(x,y)=>{let P=Ee(x,y);s.when(6.72,99,0),n.turn(x,P,y,[[0,.2],[.25,.2],[.35,.12],[.9,.1],[1,.07],[3.3,.05],[3.4,.11]],"#26282a",me,8),r(x,P+3.95,y,.44,.06,.44,"#1c1a19",F.metal),r(x,P+4.04,y,.22,.14,.22,"#1c1a19",F.metal),r(x,P+3.42,y,.22,.05,.22,"#1c1a19",F.metal);for(let[p,a]of[[1,1],[1,-1],[-1,1],[-1,-1]])s.rod([x+p*.19,P+3.92,y+a*.19],[x+p*.1,P+3.45,y+a*.1],.012,"#1c1a19",F.metal,4);e.push([x,P+3.7,y,"lantern",6.74,99])};for(let[x,y]of[[-27.2,-23.5],[-48.9,-43.9],[-70,-36],[-73.6,-57],[34,64],[54,68],[76,66],[18,86],[272,9],[296,10.5],[377.5,142.3],[398.6,142.3],[424,145.5],[440,145]])_(x,y);let R=(x,y,P,p,a,l)=>{s.when(p,a,0),s.face(x,Ee(x,y),y,Math.cos(P),Math.sin(P),()=>{r(0,.95,0,2.6,.1,1.3,"#7a5c3a",F.wood);for(let u of[-.65,.65]){r(0,1.25,u,2.6,.5,.06,"#6a4e30",F.wood);for(let g=0;g<14;g++){let M=g/14*6.283,v=(g+1)/14*6.283;s.rod([.1+Math.cos(M)*.72,.74+Math.sin(M)*.72,u*1.22],[.1+Math.cos(v)*.72,.74+Math.sin(v)*.72,u*1.22],.055,"#4a3826",F.wood,5),g%2&&s.rod([.1,.74,u*1.22],[.1+Math.cos(M)*.7,.74+Math.sin(M)*.7,u*1.22],.03,"#5a4430",F.wood,4)}s.rod([1.3,.95,u*.8],[3.1,.32,u*.6],.05,"#6a4e30",F.wood,5)}for(let u=0;u<l;u++){let g=-.9+u%3*.85,M=(u/3|0)*.6-.3;s.rod([g,1.35,M-.28],[g,1.35,M+.28],.3,["#8a6a44","#7a5a38"][u%2],F.wood,10)}})};R(-70,-64,.15,-9,7.9,6),R(-77,-63.4,3,-9,6.5,5),R(-19,86,1.4,6.72,7.3,6),R(466,148,1.5,-9,7.9,5),R(467,155,1.7,-9,7.9,6),R(257,-32,.1,-9,7.9,4),s.when(-9,6.69,9),n.turn(-62,0,-40,[[0,1.3],[.25,1.3],[.3,1],[.95,.98],[1,1.12],[1.1,1.12]],"#a8a090",me,8);for(let x of[-.95,.95])s.rod([-62+x,1,-40],[-62+x,2.7,-40],.05,"#26231f",F.metal,5);s.rod([-62.95,2.7,-40],[-61.05,2.7,-40],.05,"#26231f",F.metal,5),s.when()}var o1=[3.3,4.05],l1=[6.72,7.44],c1=[8.5,99];var _e=(s,e,t,n,i,r={})=>[s,e,t,n,i,r],ot=(s,e,t,n,i={})=>[_e(t[0],t[1],s-.42,e,1,{talk:1,c:.2,...i}),_e(n[0],n[1],s+.42,e,3,{talk:1,c:.2,...i})],Vp=[[o1,{1:[_e("bearer","#b0a898",8.3,20.6,3,{w:1,c:.4}),_e("maid","#b8b0a8",16.6,19.6,1,{w:1,c:.35})],2:[_e("servant","#a8b0b8",8.8,17.9,3,{w:1,c:.35}),...ot(13,16,["seller","#b0a890"],["porter","#b0b0a8"])],3:[_e("porter","#b0b0a8",9,16.6,2,{w:1,c:.35}),_e("bearer","#b8a890",19.1,10.2,1,{w:1,c:.4}),_e("maid","#a8b0b8",18.8,15.2,1,{w:1,c:.4}),...ot(12.2,9.5,["noble","#a8a8b8"],["owner","#b0a8a0"])],5:[_e("bearer","#a8b0a8",11.6,28.3,3,{w:1,c:.4}),_e("maid","#b8b0b0",11.5,38.9,3,{w:1,c:.3}),_e("porter","#b0a8a0",19,33.6,1,{w:1,c:.35}),...ot(15.6,36,["noble","#b0a8a8"],["priest","#b0b0b0"])],6:[_e("maid","#b8a8a0",13.9,15.4,1.2,{w:1,c:.35}),_e("porter","#a8a8b0",19.5,16.6,1,{w:1,c:.35})],9:[_e("bearer","",10.8,33.4,3,{w:1,c:.4}),_e("servant","#b0a8b8",10.9,41.6,3,{w:1,c:.35}),...ot(18,34,["owner","#a8a8b0"],["noble","#b0a8a0"]),_e("maid","#a8b0b0",22.8,39,2.6)],8:[_e("maid","#b0b0a8",7,20,2)]}],[l1,{1:[_e("boy","#a8a8b0",8.3,20.6,3,{w:1,c:.35}),_e("nurse","#b0b8b8",16.5,18.2,1,{w:1,c:.35})],2:[_e("nurse","#b8b0a8",8.5,18.2,3,{w:1,c:.35}),_e("boy","",14.9,18.2,1,{w:1,c:.3})],3:[_e("porter","#a8a8b0",9,17.2,2,{w:1,c:.35}),...ot(13.2,11,["gent","#a8b0a8"],["clerk93","#b0a8a0"]),_e("boy","#b0a8a0",19.1,10.1,1,{w:1,c:.35}),_e("lady","#b8c0c0",16.4,6.6,.4)],5:[_e("porter","#a8b0a8",11.3,28.2,3,{w:1,c:.35}),...ot(15,34.5,["lady","#b8b0c0"],["gent","#a8a8b0"]),_e("girl93","#c0b8a8",17.6,31.5,1.4,{c:.3}),_e("nurse","#b0b0b8",17,30.6,1.9)],6:[_e("nurse","#b0b8b0",11.5,15.9,3,{w:1,c:.35}),_e("gent","#b0a8a0",17.6,15,3.2)],9:[...ot(17.2,33,["gent","#a8a8b8"],["gentv","#b0a8a0"]),...ot(21.5,41,["clerk93","#a8b0b0"],["curate",""]),_e("usher","#b0b0b8",23.4,35.2,1,{w:1,c:.35}),_e("clerk93","#b8b0a0",15.6,43.5,.3)],11:[...ot(13.4,27.5,["gent","#a8b0a8"],["lady","#b8b0b8"]),_e("usher","#a8a8b8",15.5,31,1,{w:1,c:.35})],18:[...ot(13.2,20.6,["lady","#b0b8c0"],["gent","#b0a8a8"]),_e("porter","#a8a8b0",10.7,22.3,3,{w:1,c:.35})]}],[c1,{1:[_e("clerk","#a8a8b0",10.4,20.2,.4)],3:[...ot(13,11,["now1","#b0c0c0"],["now2","#a8b0a8"]),_e("nonno","",16.6,8.4,2)],5:[...ot(15,34,["clerk","#a8a8b0"],["clerk","#b8b0a8"]),_e("now1","#c0b0a8",17.5,30,2)],9:[...ot(17.2,33,["now1","#b8c0b8"],["now2","#a8a8b8"]),_e("nonna","#b8b0b8",20.6,38,2),_e("nonno","#b0b0a8",21.5,38.2,2),_e("kid","",19.5,36,2.3),_e("girl","#c0b8a8",22.6,31,.2,{c:.4,w:1})],11:[...ot(13.3,27,["now2","#b0b0a8"],["now1","#b8b8c8"]),_e("nonna","",14.9,24.6,2)],18:[...ot(13.2,20.4,["now1","#c0b8b0"],["now2",""]),_e("nonno","#a8b0b0",12,24.2,2,{n:-.15})]}]];var ne=Math.PI,$n=[3.3,4.05],jn=[6.72,7.44],Qn=[8.5,99],Le=F.wood,ge=F.cloth,et=F.stone,be=F.metal,en={lemon:["#d8b83a","#c8a42e","#e0c858"],orange:["#c8702a","#d8823a","#b85f22"],green:["#5f7a34","#6f8a3e","#4a6428"],red:["#a8382a","#b84a34","#8f2c24"],white:["#dcd6c4","#e8e2d2","#cfc6b0"],brown:["#7a5a38","#8a6a44","#6a4c30"],plum:["#5a3a4c","#6a4658","#4a3040"],fish:["#9aa4a8","#b0b8b8","#7f8c92"]},mr=Math.atan2(-.711,-.703),xa=Math.atan2(.973,.232),h1=[...[[-47.5,-41.5,-.66,"stall","lemon"],[-51.5,-45,-.66,"stall","green"],[-55.5,-48.6,-.66,"stall","fish"],[-46,-18.5,2.48,"bench3","white"],[-50.6,-22.6,2.48,"bench3","brown"],[-71,-50.5,.6,"stall","plum"],[-77,-45,1.5,"hens"],[-58.2,-55.2,.9,"barrels"],[-79.5,-33,1.9,"sacks"],[-25.5,2,2.48,"bench3","red"],[-69,-29,2.9,"trough"],[-36,-38.4,-.6,"barrels"],[-20,-17.7,.75,"hand","sacks"],[-23.5,-5.6,-2.4,"hand","lemon"],[-30.2,-13,2.48,"stall","red"],[-71.5,-33.2,ne,"stall","orange"]].map(s=>[$n,...s]),...[[264,17.6,ne,"stall","green"],[271,17.9,ne,"barrels"],[288,2.6,.1,"sacks"],[303,16.6,ne,"stall","lemon"],[380,141.2,0,"stall","green"],[402,140.8,0,"barrels"],[394.5,140.6,0,"sacks"],[417,171,ne,"trough"],[373,141.4,0,"hens"],[286,8.6,.9,"hand","green"],[300.5,11,-1.3,"stall","orange"],[409,151,.3,"hand","barrels"],[386,154.5,ne,"stall","red"],[276,1.8,.1,"barrels"]].map(s=>[$n,...s]),...[[-47.5,-41.5,-.66,"stall","orange",1],[-51.5,-45,-.66,"stall","green",1],[-55.5,-48.6,-.66,"stall","fish",1],[-71,-50.5,.6,"stall","lemon",1],[-46.6,-19,2.48,"cafe"],[-50.4,-22.2,2.48,"cafe"],[-53.6,-25.2,2.48,"cafe"],[-77,-45,1.5,"flowers"],[-79.5,-33,1.9,"kiosk"],[-58.2,-55.2,.9,"barrels"],[-26.4,1,2.48,"flowers"],[-20.5,7.4,2.48,"crates","lemon"],[-36,-38.4,-.6,"crates","brown"],[-60,-22.5,2.9,"seat"],[-20,-17.7,.75,"hand","sacks"],[-23.5,-5.6,-2.4,"hand","orange"],[-70.5,-30.6,ne,"stall","green",1]].map(s=>[jn,...s]),...[[264,17.6,ne,"stall","green",1],[271,17.9,ne,"cafe"],[276.5,17.9,ne,"cafe"],[303,16.6,ne,"flowers"],[288,2.6,.1,"crates","orange"],[375,141.2,0,"stall","red",1],[380,141.2,0,"stall","lemon",1],[385,141.2,0,"stall","green",1],[431,168,3.6,"kiosk"],[417,171,ne,"cafe"],[411.5,171.2,ne,"cafe"],[402,140.8,0,"barrels"],[394.5,140.6,0,"crates","brown"],[424,171,ne,"flowers"],[287,9.4,.9,"hand","lemon"],[300.5,11,-1.3,"stall","green",1],[409,151,.3,"hand","barrels"],[386,154.5,ne,"stall","orange",1],[276,1.8,.1,"crates","green"],[282.5,17.7,ne,"cafe"]].map(s=>[jn,...s]),...[[-44.4,-20.4,2.48,"cafe3"],[-47.8,-23.3,2.48,"cafe3"],[-51.2,-26.2,2.48,"cafe3"],[-41,-17.5,2.48,"cafe3"],[-36.4,-38.2,-.66,"scooters"],[-45.4,-44.6,-.66,"scooters"],[-79.5,-33,1.9,"news"],[-71,-58.5,.5,"bikes"],[-22.5,5.8,2.48,"plants"],[-28.5,-.2,2.48,"plants"],[-57.6,-55.4,.9,"bins"],...[[14,0],[19,3],[25.9,1,1],[41.6,4]].map(([s,e,t])=>[-10-.711*s+.703*-4.75,.7-.703*s-.711*-4.75,mr+.05*Math.sin(s*7),"car",e,t]),...[[20.5,5],[26.9,0]].map(([s,e])=>[-10-.711*s+.703*4.75,.7-.703*s-.711*4.75,mr+ne,"car",e]),[-40.7,-32.2,mr,"works"]].map(s=>[Qn,...s]),...[[264,17.4,ne,"cafe3"],[269,17.5,ne,"cafe3"],[303,16.4,ne,"scooters"],[290,3,.1,"plants"],[374,141.6,0,"scooters"],[383,141.6,0,"scooters"],[431,168,3.6,"news"],[417,170.4,ne,"cafe3"],[411.5,170.6,ne,"cafe3"],[394.5,140.8,0,"bins"],[274.5,17.5,ne,"cafe3"],[280,17.5,ne,"cafe3"],[276,2,.1,"bikes"],...[[375,2],[380,4],[386.9,0,1],[391.7,3],[398.3,1]].map(([s,e,t])=>[s,153.6+.236*(s-374),xa+.05*Math.sin(s*5),"car",e,t]),...[[418.5,5],[423.5,2],[430.5,0]].map(([s,e])=>[s,147.95+.058*(s-418.5),-ne/2-.058,"car",e]),[388,145.6,xa+ne,"bus"]].map(s=>[Qn,...s])];function va(s,e){let t=Qt(s),{B:n,A:i}=t,r=(p,a,l,u,g,M=et,v=8)=>i.turn(p,a,l,u,g,M,v),o=(p,a,l,u,g=Le,M=5)=>s.rod(p,a,l,u,g,M),h=(p,a,l,u,g,M,v,T=.045)=>{for(let f=0;f<v;f++){let S=G(p,l,f,1),A=G(p,l,f,2),C=1-Math.max(Math.abs(S*2-1),Math.abs(A*2-1));t.ball(p+(S-.5)*u,a+C*T*2.2,l+(A-.5)*g,T*(.85+.3*G(f,3)),M[f%M.length],ge,1,5)}},d=(p,a,l,u,g={})=>{let M=g.w??.46,v=.34,T=.2;for(let f of[-1,1]){for(let S=0;S<3;S++)n(p,a+.04+.065*S,l+f*v/2,M,.055,.016,"#a98a5c",Le);n(p+f*M/2,a+.1,l,.016,.19,v,"#98784c",Le)}n(p,a+.06,l,M-.02,.03,v-.02,"#8a6c44",Le,{ao:.6}),u&&h(p,a+.13,l,M*.86,v*.82,u,g.n??15,g.r??.046)},c=(p,a,l,u,g,M=12)=>{r(p,a,l,[[0,u*.72],[.06,u*.8],[.2,u],[.23,u*1.05],[.2,u*.9]],"#9a7a4a",ge,10),g&&h(p,a+.2,l,u*1.5,u*1.5,g,M,.044)},m=(p,a,l=1,u="#7a5a38")=>{r(p,0,a,[[0,.25*l],[.22*l,.31*l],[.45*l,.33*l],[.68*l,.31*l],[.9*l,.25*l],[.885*l,.22*l],[.885*l,.001]],u,Le,12);for(let g of[.1,.28,.62,.8])r(p,g*l,a,[[-.02,.29*l+.045*Math.sin(g*3.3)*l],[.02,.295*l+.045*Math.sin(g*3.3)*l]],"#3a3632",be,12)},w=(p,a,l,u="#b8a680")=>{s.sheet((g,M)=>{let v=g*2*ne,T=M*ne,f=Math.sin(T)**.6;return[p+Math.cos(v)*f*.24*l*(1+.1*Math.cos(v*3+p)),.34*l-.34*l*Math.cos(T),a+Math.sin(v)*f*.2*l]},9,6,u,ge,{ao:(g,M)=>.55+.45*M}),r(p,.66*l,a,[[0,.06*l],[.05,.035*l],[.11*l,.09*l]],u,ge,6)},E=(p,a,l,u="#5a4030",g=0)=>s.face(p,0,a,Math.cos(l),Math.sin(l),()=>{let M=g?be:Le,v=g?.011:.016;for(let T of[-1,1])o([T*.18,0,.18],[T*.17,.45,.16],v,u,M),o([T*.18,0,-.19],[T*.17,.88,-.22],v,u,M);n(0,.455,0,.4,.03,.38,g?u:"#a88a58",g?be:ge);for(let T of g?[.62,.72,.82]:[.66,.8])n(0,T,-.205,.36,g?.03:.06,.018,u,M)}),I=(p,a,l,u="#d8d2c4")=>{r(p,0,a,[[0,.2],[.03,.19],[.05,.03],[.7,.025],[.71,.1]],l,be,8),r(p,.715,a,[[0,.33],[.03,.335],[.031,.001]],u,et,14)},L=(p,a)=>{r(p,.747,a,[[0,.055],[.008,.06],[.01,.02],[.045,.032],[.044,.026]],"#ece8de",et,7)},_=(p,a,l,u,g,M=-a/2)=>{let v=Math.round(p/.36);for(let T=0;T<v;T++){let f=-p/2+p*T/v,S=-p/2+p*(T+1)/v,A=g[T%g.length],C=(b,D)=>[b,Ce(u,l,D)-.05*Math.sin(D*ne)-.02*Math.sin(b*3),M+a*D];for(let b of[1,-1])s.sheet((D,U)=>C(Ce(f,S,D),U),1,3,A,F.awning,{side:b,ao:b>0?1:.62});for(let b of[1,-1])s.quad([C(f,1),C(S,1),[S,l-.2,M+a],[(f+S)/2,l-.25,M+a]].map(D=>D),[0,0,b],A,F.awning,[1,1,.9,.9])}},R={stall(p,a){let g=a?"#6a5238":"#5f4a32";for(let T of[-1,1])o([T*2.7/2,0,-1.25/2],[T*2.7/2,2.45,-1.25/2],.032,g),o([T*2.7/2,0,1.25/2+.1],[T*2.7/2,2.12,1.25/2+.1],.032,g);n(0,.8,.05,2.7-.1,.05,1.25-.15,"#8a6c48",Le);for(let T of[-1,1])for(let f of[-1,1])n(T*(2.7/2-.25),.4,f*.36+.05,.07,.78,.07,g,Le);s.sheet((T,f)=>[(T-.5)*(2.7-.12),.8-.52*f,1.25/2-.02+.03*Math.sin(T*26)*f],22,2,a?"#c8c0ac":"#a89878",ge,{side:-1,ao:(T,f)=>1-.35*f}),_(2.7+.35,1.25+.55,2.12,2.5,a?["#c8bfa8","#8f4a3a"]:["#b8ab8c","#a89a7a","#b0a284"],-1.25/2-.1);let M=en[p],v=Object.values(en);if(p==="fish")for(let T=0;T<4;T++){n(-1+.66*T,.85,.1,.6,.05,.72,"#9a8460",Le);for(let f=0;f<8;f++){let S=-1.22+.66*T+.14*(f%4),A=-.1+.36*(f>>2);s.sheet((C,b)=>{let D=C*2*ne,U=b*2-1,O=.03*Math.sqrt(Math.max(0,1-U*U))+(b>.9?.022:0);return[S+Math.cos(D)*O+.05*U*U,.895+Math.sin(D)*O*.8,A+U*.15]},6,6,M[(T+f)%3],be)}}else for(let T=0;T<5;T++)for(let f=0;f<2;f++){let S=T<3?M:v[(T*2+f+Math.round(G(p.length,T)*5))%7];s.face(-1.02+.51*T,.83+.1*(1-f),-.14+.4*f,1,0,()=>d(0,0,0,S))}for(let T=0;T<3;T++)d(-1.1+.9*T,0,1.25/2+.34,T%2?v[(T+2)%7]:M);if(c(1.25,0,1.25/2+.38,.22,M),a){n(.35,1.2,-.3,.02,.55,.02,"#8a7a5a",be),n(.35,1.46,-.3,.5,.02,.02,"#8a7a5a",be);for(let T of[-1,1])o([.35+T*.24,1.46,-.3],[.35+T*.24,1.16,-.3],.004,"#8a7a5a",be,3),r(.35+T*.24,1.13,-.3,[[0,.03],[.02,.1],[.03,.1]],"#b89a4a",be,9)}},bench3(p){n(0,.62,0,2.4,.05,.62,"#8a6c48",Le);for(let l of[-1,1])for(let u of[-1,1])o([l*1.05,0,u*.24],[l*.98,.62,u*.2],.03,"#5f4a32");if(s.sheet((l,u)=>[(l-.5)*2.4*.9,.655+.012*Math.sin(l*20),(u-.5)*.56],10,2,"#b8ab8c",ge,{side:-1}),p==="white"||p==="red")for(let l=0;l<6;l++){let u=["#7a3a34","#4a5a78","#c8b890","#5f6a44","#a8803c","#6a4a5c"][l];r(0,0,0,[[0,0]],u),o([-.95+.34*l,.72+0*l,-.18],[-.95+.34*l,.72,.2],.075,u,ge,9),l%2&&o([-.8+.34*l,.86,-.18],[-.8+.34*l,.86,.2],.07,["#8f8470","#4a4038","#b05a3a"][l>>1],ge,9)}else for(let l=0;l<9;l++)r(-.95+.24*l,.66,-.1+.2*(l%2),[[0,.05],[.05,.09],[.14,.1],[.2,.05],[.24,.06],[.235,.045]],["#a8643c","#b87848","#8f5430"][l%3],et,9)},hens(){for(let p=0;p<2;p++){let a=-.55+1.1*p;n(a,.03,0,.9,.05,.6,"#8a6c48",Le),n(a,.56,0,.9,.04,.6,"#8a6c48",Le);for(let l=0;l<9;l++)for(let u of[-1,1])o([a-.42+.105*l,.05,u*.28],[a-.42+.105*l,.55,u*.28],.009,"#a98a5c",Le,4);for(let l=0;l<3;l++){let u=a-.26+.26*l,g=["#a86a3a","#d8cfb8","#5a3a2c"][(l+p)%3];t.ball(u,.2,0,.115,g,ge,.9,7),t.ball(u+.07,.32,.06,.05,g,ge,1,6),t.ball(u+.08,.375,.07,.018,"#b8382a",ge,1,4),o([u-.09,.24,-.04],[u-.19,.34,-.08],.03,g,ge,4)}}},barrels(){m(-.7,0),m(0,-.12,1,"#6a4e32"),m(.68,.05,.9),s.rod([-.3,.28,.62],[.45,.28,.5],.26,"#8a6a44",Le,12),n(.1,.03,.9,.9,.05,.08,"#6a5238",Le)},sacks(){w(-.6,0,1),w(-.05,.1,1.05,"#a8946c"),w(.5,-.05,.95),w(.2,.5,.8,"#c0b08c"),c(-.5,0,.55,.24,en.brown,14)},trough(){let p="#a8a090";n(0,.3,0,2.5,.6,.14,p,et,{rot:[0,0,0]});for(let a of[-1,1])n(0,.3,a*.42,2.5,.6,.14,p,et),n(a*1.18,.3,0,.14,.6,.9,p,et);n(0,.46,0,2.3,.03,.8,"#4a6068",F.glass,{ao:.9}),n(0,.9,-.62,.5,1.8,.26,p,et),n(0,1.86,-.62,.66,.12,.36,"#bdb5a4",et),t.mask(0,1.3,-.47,.2,"#bdb5a4",1,{lod:1}),o([0,1.22,-.42],[0,1.17,-.22],.016,"#3a3632",be),s.sheet((a,l)=>[(a-.5)*.02,Ce(1.17,.47,l*l),-.22+.16*l],2,5,"#b8c8c8",F.glass,{})},cafe(){for(let p of[-.85,.85])I(p,0,"#2a2826"),L(p-.12,.05),L(p+.14,-.08),E(p-.62,.02,ne/2,"#4a3024"),E(p+.6,.04,-ne/2,"#4a3024")},cafe3(){for(let p of[-.9,.9])for(let a of[-.55,.55])p>0&&a>0||(n(p,.72,a,.68,.03,.68,"#e0dcd2",ge),o([p,0,a],[p,.72,a],.025,"#6a6c6e",be),n(p,.01,a,.44,.02,.44,"#6a6c6e",be),L(p-.1,a+.05),L(p+.12,a-.1),E(p-.62,a,ne/2,"#7a6a58",1),E(p+.62,a,-ne/2,"#7a6a58",1));o([0,0,0],[0,2.55,0],.03,"#c8c4b8",be,7),n(0,.05,0,.6,.1,.6,"#8a8a88",et);for(let p=0;p<8;p++){let a=p/8*2*ne,l=(p+1)/8*2*ne,u=(M,v,T)=>[Math.cos(M)*v,T,Math.sin(M)*v],g=p%2?"#e4ddcc":"#dcd3be";for(let M of[1,-1])s.quad(M>0?[u(l,1.75,2.18),u(a,1.75,2.18),[0,2.66,0],[0,2.66,0]]:[u(a,1.75,2.18),u(l,1.75,2.18),[0,2.66,0],[0,2.66,0]],[Math.cos((a+l)/2)*.25*M,M,Math.sin((a+l)/2)*.25*M],g,F.awning,M>0?[1,1,1,1]:[.72,.72,.6,.6]);for(let M of[1,-1])s.quad([u(a,1.75,2.18),u(l,1.75,2.18),u(l,1.76,2.02),u(a,1.76,2.02)],[Math.cos((a+l)/2)*M,0,Math.sin((a+l)/2)*M],g,F.awning)}},flowers(){let p=[["#c84a5a","#d8707a"],["#e0d8c8","#f0ead8"],["#d8a83a","#e0c060"],["#8a5a9a","#a87ab0"],["#c8603a","#d88050"]];for(let a=0;a<3;a++)n(0,.1+.19*a,.42-.34*a,2.1,.05,.32,"#7a5c3c",Le);for(let a=0;a<3;a++)for(let l of[-1,0,1]){let u=.075+.19*a;n(l*.98,u/2,.42-.34*a,.05,u,.28,"#6a4e32",Le)}for(let a=0;a<15;a++){let l=a/5|0,u=-.84+.42*(a%5),g=.42-.34*l,M=.13+.19*l,v=p[(a*2+l)%5];r(u,M,g,[[0,.085],[.17,.115],[.18,.1]],a%3?"#8a8c88":"#a8643c",a%3?be:et,8);for(let T=0;T<11;T++){let f=G(a,T)*6.28,S=.13*Math.sqrt(G(T,a)),A=M+.26+.14*G(a,T,3);t.ball(u+Math.cos(f)*S,A,g+Math.sin(f)*S,.03,T%4?v[T%2]:"#5a6a34",ge,.8,4)}for(let T=0;T<4;T++)n(u+.08*Math.cos(T*1.6),M+.22,g+.08*Math.sin(T*1.6),.02,.16,.02,"#4a5a2c",ge)}},kiosk(){let p="#34463c";for(let a=0;a<6;a++){let l=a/6*2*ne,u=(a+1)/6*2*ne,g=(T,f,S)=>[Math.cos(T)*f,S,Math.sin(T)*f],M=[Math.cos((l+u)/2),0,Math.sin((l+u)/2)],v=(T,f,S,A,C,b=Le)=>s.quad([g(u,T,f),g(l,T,f),g(l,S,A),g(u,S,A)],M,C,b);if(v(.8,0,.8,.95,p),v(.84,.95,.84,1,"#4a5c50"),a===1)v(.6,1,.6,2.1,"#1c1a18");else{v(.78,1,.78,2.1,"#c8bfa8",ge);for(let T=0;T<4;T++)for(let f=0;f<2;f++){let S=Ce(l,u,.28+.44*f),A=1.14+.24*T,C=Math.cos((l+u)/2),b=Math.sin((l+u)/2),D=g(S,.79,A);n(D[0]*1+C*0,A,D[2],.02,.2,.26,G(a,T,f)<.5?"#e8e0cc":"#d8ccb0",ge,{rot:[0,-(l+u)/2,0]})}}v(.8,2.1,.84,2.28,"#3a4c42"),v(1.02,2.28,.1,2.86,"#5a6a5c",be)}r(0,2.82,0,[[0,.12],[.08,.14],[.16,.05],[.34,.02]],"#3a4c42",be,8)},crates(p){for(let a=0;a<4;a++)d(-.8+.53*a,0,0,a%2?null:en[p]);d(-.5,.21,0,en[p]),d(.1,.21,.02,en.green),c(.75,0,.42,.2,en[p])},seat(){for(let p=0;p<4;p++)n(0,.46,-.18+p*.13,1.8,.04,.1,"#5f4630",Le);for(let p of[-.75,.75])n(p,.23,0,.06,.46,.45,"#22201e",be),n(p,.7,-.3,.05,.5,.05,"#22201e",be);for(let p=0;p<3;p++)n(0,.62+p*.14,-.27-p*.02,1.8,.1,.03,"#5f4630",Le)},scooters(){let p=["#b8bab8","#7a2a28","#2c3a4c","#d8d2c4","#3a3c3a","#8a9a8c"];for(let a=0;a<6;a++){let l=-2.2+.88*a,u=s.world(l,0,0),g=s.world(0,0,0);s.at(0,Ee(u[0],u[2])-Ee(g[0],g[2]),0,0,()=>{let M=p[(a*5+1)%6],v=T=>{for(let S of[1])r(0,0,0,[[0,0]],M);let f=10;for(let S=0;S<f;S++){let A=S/f*2*ne,C=(S+1)/f*2*ne;o([l,.23+Math.cos(A)*.185,T+Math.sin(A)*.185],[l,.23+Math.cos(C)*.185,T+Math.sin(C)*.185],.055,"#22211f",ge,5)}t.ball(l,.23,T,.1,"#9a9c9c",be,1,6)};v(.62),v(-.55),s.sheet((T,f)=>{let S=T*2*ne;return[l+Math.cos(S)*(.14+.03*Math.sin(f*ne)),.5+.16*Math.sin(S)+.12*f*(1-f)*2,Ce(-.85,.02,f)]},8,4,M,be),n(l,.3,.17,.32,.05,.44,"#3a3a38",be),s.quad([[l-.2,.32,.38],[l+.2,.32,.38],[l+.17,.95,.46],[l-.17,.95,.46]],[0,0,-1],M,be),s.quad([[l+.2,.32,.4],[l-.2,.32,.4],[l-.17,.95,.48],[l+.17,.95,.48]],[0,.1,1],M,be),o([l,.3,.56],[l,1.02,.42],.03,"#4a4a48",be),o([l-.32,1.04,.36],[l+.32,1.04,.36],.018,"#2a2a28",be),t.ball(l,.98,.47,.085,"#d8dcd8",be,1,7),n(l,.74,-.36,.27,.09,.68,"#2a2826",ge),a%3===0&&n(l,.95,-.78,.36,.3,.34,"#3a3c3c",be);for(let T of[-1,1])o([l+T*.28,1.06,.38],[l+T*.36,1.24,.4],.008,"#2a2a28",be,4)})}},news(){n(0,1.35,0,3.4,2.5,1.5,"#3f5148",ge),n(0,2.68,0,3.9,.14,2,"#4d6056",ge),n(0,1.55,.765,2.3,1.5,.03,"#1f1d1b",ge);for(let p=0;p<12;p++)n(-1.02+.186*p,1,.84,.15,.22,.03,["#d8d0c0","#b85040","#4a6a88","#d8b048","#8a9a70"][p%5],ge,{rot:[-.4,0,0]});for(let p=0;p<10;p++)n(-1+.22*p,1.34,.8,.17,.24,.02,["#4a6a88","#e0d8c8","#a84838","#d0a848"][p%4],ge);n(0,.84,.88,2.4,.04,.36,"#5a6c60",ge);for(let p of[-1,1])for(let a=0;a<6;a++)n(p*1.4,.9+.28*a,.79,.34,.24,.02,["#e0d8c8","#b85040","#5a7a98"][(a+(p>0?1:0))%3],ge)},bikes(){for(let p=0;p<4;p++){let a=-1.2+.75*p,l=["#a83a2c","#3a5a6a","#d0ccc0","#4a6a44"][p],u=g=>{for(let M=0;M<14;M++){let v=M/14*2*ne,T=(M+1)/14*2*ne;o([a,.34+Math.cos(v)*.33,g+Math.sin(v)*.33],[a,.34+Math.cos(T)*.33,g+Math.sin(T)*.33],.014,"#262422",be,4)}for(let M=0;M<6;M++)o([a,.34,g],[a,.34+Math.cos(M)*.32,g+Math.sin(M)*.32],.003,"#a8aaaa",be,3)};u(.52),u(-.52);for(let[g,M]of[[[.3,-.02],[.74,-.16]],[[.3,-.02],[.72,.4]],[[.72,-.15],[.76,.38]],[[.3,-.02],[.34,-.52]],[[.72,-.15],[.34,-.52]],[[.94,.34],[.34,.52]]])o([a,g[0],g[1]],[a,M[0],M[1]],.017,l,be);o([a,.72,-.15],[a,.88,-.2],.012,"#8a8c8c",be),n(a,.91,-.21,.12,.05,.24,"#2a2624",ge),o([a-.25,.98,.3],[a+.25,.98,.3],.012,"#2a2826",be),i.arc?.(),o([a+.25,0,-.3],[a+.25,.72,-.3],.02,"#8a8c8a",be),o([a-0,.72,-.3],[a+.25,.72,-.3],.02,"#8a8c8a",be)}},hand(p){for(let a of[-1,1]){for(let u=0;u<14;u++){let g=u/14*2*ne,M=(u+1)/14*2*ne;o([a*.66,.52+Math.cos(g)*.5,Math.sin(g)*.5-.15],[a*.66,.52+Math.cos(M)*.5,Math.sin(M)*.5-.15],.034,"#4a3826",Le,5),u%2&&o([a*.66,.52,-.15],[a*.66,.52+Math.cos(g)*.48,Math.sin(g)*.48-.15],.019,"#6a5034",Le,4)}o([a*.58,.52,-.15],[a*.74,.52,-.15],.07,"#4a3826",Le,7),o([a*.4,.7,-1.05],[a*.34,.46,1.85],.032,"#7a5c3a",Le,6);for(let u=0;u<6;u++)o([a*.5,.72,-.95+.36*u],[a*.54,1.06,-.97+.37*u],.016,"#7a5c3a",Le,4);o([a*.545,1.06,-1],[a*.545,1.06,.92],.02,"#6a4e30",Le,5)}o([-.36,.47,1.75],[.36,.47,1.75],.022,"#6a4e30",Le,5);for(let a=0;a<7;a++)n(-.45+.15*a,.735,-.05,.14,.03,1.95,a%2?"#8a6a44":"#9a7a50",Le);for(let a of[-1,1])o([a*.36,.6,.95],[a*.36,0,1.05],.024,"#6a4e30",Le,5);if(p==="sacks")for(let a=0;a<5;a++)s.face(0,.75,0,1,0,()=>w(-.24+.48*(a%2),-.66+.52*(a>>1),.92,["#b8a680","#a8946c","#c0b090"][a%3]));else if(p==="barrels")for(let a=0;a<2;a++)s.face(0,.75,0,1,0,()=>m(0,-.55+.8*a,.86,["#7a5a38","#6a4c30"][a]));else for(let a=0;a<4;a++)s.face(0,.75,0,1,0,()=>c(-.25+.5*(a%2),0,-.58+.62*(a>>1),.235,en[p]??["#d8b83a","#c8a030","#a8b050"],16))},works(){for(let[p,a]of[[-1.1,-1.1],[1.1,-1.1],[-1.1,1.1],[1.1,1.1]])r(p,0,a,[[0,.17],[.03,.17],[.031,.12],[.28,.075]],"#c8552c",ge,8),r(p,0,a,[[.28,.075],[.42,.05]],"#e8e4da",ge,8),r(p,0,a,[[.42,.05],[.62,.022],[.621,.001]],"#c8552c",ge,8);r(0,.015,0,[[0,.34],[.012,.34],[.013,.28],[.006,.27],[.006,.001]],"#2a2826",be,16),n(.72,.07,0,.66,.1,.66,"#5a5650",be),n(-.55,.16,.5,.44,.26,.24,"#a83a2c",be),o([-.33,.3,.5],[-.77,.3,.5],.012,"#8a8c8a",be)},bus(){let p=(a,l,u,g)=>n(a,.006,l,u,.012,g,"#b08a2c",et,{skip:"-y"});for(let[a,l]of[[-.95,[[-.24,0,.11,1.7],[0,-.8,.5,.14],[0,0,.5,.14],[0,.8,.5,.14],[.22,-.4,.11,.66],[.22,.4,.11,.66]]],[0,[[-.24,-.05,.11,1.6],[.24,-.05,.11,1.6],[0,.8,.5,.14]]],[.95,[[0,-.8,.5,.14],[0,0,.5,.14],[0,.8,.5,.14],[-.24,-.4,.11,.66],[.24,.4,.11,.66]]]])for(let[u,g,M,v]of l)p(a+u,g,M,v)},car(p=0,a){let l=["#dcdad2","#8e9294","#2c3a4c","#7a2826","#3a3c3c","#5c6a5c"][p],u="#1b1b1a",g=(b,D)=>{let U=D*(b.length-1),O=Math.min(b.length-2,U|0),N=U-O;return b[O].map((k,z)=>Ce(k,b[O+1][z],N))},M=(b,D)=>Math.sign(b)*Math.abs(b)**D,v=[1,.9,1.05,.87,.96,1.08][p],T=[[-2.02,.55,.6],[-2,.8,.76],[-1.92,1,.84],[-1.4,1.04,.88],[-.4,1.02,.89],[.6,1,.885],[1.1,.97,.87],[1.6,.9,.82],[1.92,.76,.74],[2.04,.52,.58]],f=(b,D)=>{let[U,O,N]=g(T,D),k=b*ne;return[-M(Math.cos(k),.3)*N,.25+(O-.25)*Math.sin(k)**.42,U*v]},S=[[-1.93,1,.62,.76],[-1.72,1.46,.6,.78],[-1,1.575,.62,.79],[-.1,1.57,.62,.79],[.42,1.46,.6,.78],[1.22,.98,.64,.76]],A=(b=0)=>(D,U)=>{let[O,N,k,z]=g(S,U),V=D*ne,H=Math.sin(V)**.45;return[-M(Math.cos(V),.42)*Ce(z,k,H)*(1+b),.95+(N-.95)*H+b,O*v]};s.sheet(f,14,18,l,ge,{ao:(b,D)=>.55+.45*Math.min(1,Math.sin(b*ne)*1.4)}),s.sheet(A(),12,12,"#2c3436",F.glass);let C=A(.012);s.sheet((b,D)=>C(.26+.48*b,.21+.56*D),8,7,l,ge);for(let[b,D]of[[.02,.2],[.43,.45],[.78,.99]])for(let U of[0,1])for(let N=0;N<4;N++){let k=z=>C(U?1-(.1+.17*z/4):.1+.17*z/4,Ce(b,D,z/4));o(k(N),k(N+1),.026,l,ge,5)}n(0,.006,0,1.52,.008,3.5*v,"#121213",et,{ao:.4}),n(0,.42,2*v,1.42,.24,.1,u,ge),n(0,.62,2.02*v,.8,.1,.05,u,ge),n(0,.44,-1.98*v,1.42,.24,.1,u,ge),n(0,.27,0,1.5,.12,3.5*v,u,ge,{ao:.3});for(let b of[-1,1])n(b*.868,.36,0,.03,.1,1.75,u,ge);n(0,.44,2.055*v,.5,.11,.01,"#dcdad2",ge),n(0,.66,-2.02*v,.5,.11,.02,"#dcdad2",ge);for(let b of[-1,1]){n(b*.58,.76,1.93*v,.26,.1,.07,"#e4e6e2",F.glass),n(b*.7,.92,-1.96*v,.12,.26,.06,"#8a2018",ge),n(b*.95,1.08,.74*v,.16,.12,.08,l,ge),o([b*.66,1.01,.74*v],[b*.9,1.06,.74*v],.022,u,ge,5),o([b*.895,.84,-.12],[b*.898,.84,.06],.012,u,ge,4);{let O=A(.018),N=b>0?.91:.09,k=z=>{let V=O(N,z);return[V[0],V[1]-.02,V[2]]};for(let z=0;z<7;z++)o(k(.06+.88*z/7),k(.06+.88*(z+1)/7),.011,u,ge,4);for(let z of[.22,.44,.6,.76]){let V=H=>O(b>0?.91-.15*H/3:.09+.15*H/3,z);for(let H=0;H<3;H++)o(V(H),V(H+1),.015,u,ge,4)}}o([b*.893,.34,.42],[b*.888,.97,.46],.006,u,ge,3),o([b*.893,.34,-.46],[b*.888,.99,-.48],.006,u,ge,3);for(let D of[-1.24*v,1.26*v]){let U=(O,N,k)=>s.sheet((z,V)=>{let H=z*2*ne,[K,j]=g(O,V);return[b*(.832+j),.315+Math.cos(H)*K,D+Math.sin(H)*K]},14,O.length-1,N,k,{side:b});U([[.4,.055],[.36,.068],[.31,.05]],"#1a1a19",ge),U([[.315,-.1],[.312,.045],[.285,.068],[.215,.066]],"#232221",ge),U([[.215,.062],[.19,.04],[.07,.052],[.001,.06]],"#9a9c9c",be);for(let O=0;O<5;O++){let N=O*1.257;o([b*.899,.315+Math.cos(N)*.06,D+Math.sin(N)*.06],[b*.887,.315+Math.cos(N)*.17,D+Math.sin(N)*.17],.016,"#5a5c5c",be,4)}}}a&&n(0,1.65,-.45,.42,.13,.14,"#e8e2c8",be)},plants(){for(let p=0;p<3;p++){let a=-1.1+1.1*p;n(a,.28,0,.86,.54,.44,"#8a8a84",et);for(let l=0;l<46;l++){let u=G(p,l)*.8-.4,g=G(l,p)*.36-.18,M=.55+.45*G(p,l,2)*(1-Math.abs(u)),v=.07+.05*G(l,3),T=G(l,5)*6.28;s.quad([[a+u-Math.cos(T)*v,M,g-Math.sin(T)*v],[a+u,M-.05,g],[a+u+Math.cos(T)*v,M+.02,g+Math.sin(T)*v],[a+u,M+.09,g+.02]],[Math.cos(T)*.3,.8,Math.sin(T)*.3],["#4d5a2c","#66703a","#3c4a26","#5a6a34"][l%4],ge,[.7,.6,1,1],G(l))}}},bins(){for(let p=0;p<4;p++){let a=-1.1+.74*p,l=["#4a5a48","#c8a83a","#3a5a7a","#5a5c5a"][p],u=s.world(a,0,0),g=s.world(0,0,0);s.at(0,Ee(u[0],u[2])-Ee(g[0],g[2]),0,0,()=>{n(a,.58,0,.56,.86,.62,l,be,{ao:[.7,1]}),n(a,1.05,.02,.6,.1,.7,l,be);for(let M of[-1,1])t.ball(a+M*.22,.1,-.24,.09,"#262422",ge,1,6)})}}};if(e)return R;for(let[[p,a],l,u,g,M,...v]of h1)s.when(p,a,0),s.face(l,Ee(l,u),u,Math.cos(g),Math.sin(g),()=>R[M](...v));let x=(p,a,l,u,g,M,v=et,T=.012)=>s.face(p,Ee(p,a),a,Math.cos(l),Math.sin(l),()=>n(0,T/2,0,u,T,g,M,v,{skip:"-y"})),y=(p,a,l,u=.28,g=.07,M="#b3ada0")=>{s.when(a,l,0);for(let v=0;v<p.length-1;v++){let[T,f]=p[v],[S,A]=p[v+1],C=Math.hypot(S-T,A-f),b=Math.max(1,Math.round(C/1.35)),D=Math.atan2(-(A-f),S-T);for(let U=0;U<b;U++){let O=(U+.5)/b,N=Ce(T,S,O),k=Ce(f,A,O);x(N,k,D,C/b-.02,u,["#b3ada0","#a59f92","#bbb5a8"][G(v,U,b)*3|0],et,g*(.9+.2*G(U,v)))}}},P=(p,a,l)=>{s.when(a,l,0);for(let u=0;u<p.length-1;u++){let[g,M]=p[u],[v,T]=p[u+1],f=Math.hypot(v-g,T-M),S=Math.max(1,Math.round(f/.9)),A=Math.atan2(-(T-M),v-g);for(let C=0;C<S;C++){let b=(C+.5)/S;x(Ce(g,v,b),Ce(M,T,b),A,f/S-.015,.34,["#7f7a70","#8d877c","#747068"][G(u,C,7)*3|0],et,.008)}}};y([[-8.5,16.5],[-15,11],[-30.5,-4],[-46,-19.5+0],[-55,-28.5]].map(([p,a])=>[p+2.6,a-2.6]),6.5,99),y([[-10.5,-20.5],[-20.5,-30.5],[-36.5,-47.5]].map(([p,a])=>[p-2.3,a+2.3]),6.5,99),y([[-80.5,-25.5],[-82.3,-44],[-83,-49],[-77,-62]].map(([p,a])=>[p+2.4,a]),6.5,99),P([[-4,1],[-16,-8],[-30,-19],[-45,-32],[-58,-43],[-69,-57]],2,6.6),P([[-8.5,16.5],[-15,11],[-30.5,-4],[-46,-19.5],[-55,-28.5]].map(([p,a])=>[p+2.9,a-2.9]),6.6,99),y([[259.5,17.4],[309,16.2]],6.5,99),y([[261,3.6],[294,5.2],[300,9]],6.5,99),y([[372,159],[412,170.6],[432,169]],6.9,8.5),y([[372,142.6],[411,142.8]],6.9,8.5),y([[366,143.2],[411,143.2],[414,146],[440,147.5],[469,149.4]],8.5,99),y([[353,149.9],[374,155.3],[402,161.7],[414,163.6],[429,163.6]],8.5,99),y([[439,160.7],[469,158.7]],8.5,99),s.when(6.7,99,0);for(let[p,a]of[[-24,-9],[-41,-29],[-57,-39],[-66,-52],[-33,-27],[-12,3],[270,10],[291,11],[392,149],[408,160],[425,154],[40,-.2],[88,.3],[132,-.3],[190,.2],[233,-.1]]){let l=Ee(p,a);r(p,l,a,[[0,.29],[.014,.29],[.0145,.24],[.01,.23],[.01,.001]],"#5a5650",be,16)}for(let[p,a,l]of[[-20,5,.78],[-38,-13.2,.78],[-49.6,-24.8,.78],[-26,-34.6,.78],[268,16.7,0],[390,163,.2],[60,-3.1,0],[110,3.1,0],[165,-3.1,0],[215,3.1,0]]){x(p,a,l,.62,.42,"#4a4744",be,.012);for(let u=0;u<5;u++)x(p+Math.cos(l)*(-.24+.12*u),a-Math.sin(l)*(-.24+.12*u),l,.05,.34,"#1d1b1a",be,.016)}s.when()}var ba=(s,e)=>Math.atan2(s,e),Ue=2.48,On=-.66;var tn=(s,e,t,n)=>n.map(([i,r],o)=>{let h=o<2?-1:1,d=o%2?-1:1,c=h*.85+(o%2?-.62:.6),m=Math.cos(t),w=Math.sin(t);return[i,r,s+c*m+.02*w,e-c*w+.02*m,t+(o%2?ne/2:-ne/2),{sit:1,c:.3+.25*(o%2)}]}),Lt=(s,e,t,n)=>n.map(([i,r],o)=>{let[h,d,c]=[[-.9,-.55,-1],[-.9,-.55,1],[.9,-.55,-1],[.9,-.55,1],[-.9,.55,-1],[-.9,.55,1]][o],m=h+c*.62,w=Math.cos(t),E=Math.sin(t);return[i,r,s+m*w+d*E,e-m*E+d*w,t-c*ne/2,{sit:1,c:.3+.2*(o%2)}]}),ke=(s,e,t,n)=>n.map(([i,r,o],h)=>{let d=n.length,c=t+h/d*2*ne,m=d<3?.52:.6+.16*(d-3);return[i,r??0,s+Math.sin(c)*m,e+Math.cos(c)*m,c+ne,{c:.18+.14*(h%2),talk:1,...o}]}),De=(s,e,t,n,i)=>{let r=Math.cos(t),o=Math.sin(t);return[s+n*r+i*o,e-n*o+i*r]},He=(s,e,t,n,i)=>[...n.map(([r,o,h],d)=>[r,o,...De(s,e,t,h,-.98),t,{c:.45,n:.16,w:1}]),...i.map(([r,o,h,d])=>[r,o,...De(s,e,t,h,1.62),t+ne,{c:.3,n:.12,...d}])],gr=(s,e,t,n,i,r=[-16,-2.5],o=[-25,-17])=>[...ke(...r,.5,s),...ke(...o,1.3,e),...ke(268.5,9.2,.2,t),...ke(293,11.3,1,n),i],Zp=[[$n,[...gr([["noble","#a8a8b8"],["owner","#b8b0a0"]],[["carrier","#b0a890"],["porter","#a8b0a8"],["bearer","#b8a8a0"]],[["dame","#b0b8b8"],["maid","#c0b0a0"]],[["porter","#b0a8a8"],["seller","#b8b8a8"]],["carrier","#a8a090",-20.5,-9.5,2.2,{yoke:1}]),...He(-47.5,-41.5,On,[["seller",0,.2]],[["maid","#c8b0a0",-.7,{basket:1}],["servant","#a8b0c0",.5]]),...He(-51.5,-45,On,[["seller","#b8c0c8",-.3]],[["widow",0,-.2],["dame","#b8c0a8",.9]]),...He(-55.5,-48.6,On,[["carrier","#b8b0a0",.1]],[["maid","#a8b0a0",-.6,{basket:1}],["priest","#b8a890",.5]]),...He(-71,-50.5,.6,[["seller","#c0a8a0",.1]],[["maid","#d0c0a8",.3,{basket:1}],["page","#a8b8a8",-.6]]),["seller","#a8a090",...De(-46,-18.5,Ue,0,-.85),Ue,{c:.5,w:1}],["dame","#c8a8a0",...De(-46,-18.5,Ue,-.3,1),Ue+ne,{c:.5}],["maid",0,...De(-46,-18.5,Ue,.5,1.15),Ue+ne,{}],["seller","#b8a080",...De(-50.6,-22.6,Ue,.1,-.85),Ue,{c:.5,w:1}],["servant",0,...De(-50.6,-22.6,Ue,-.2,1),Ue+ne,{c:.4}],["widow","#c8c8c8",...De(-25.5,2,Ue,0,-.85),Ue,{w:1}],["dame","#b0a8c0",...De(-25.5,2,Ue,.2,1.05),Ue+ne,{c:.4}],["carrier","#a8a8a0",...De(-79.5,-33,1.9,.1,1.1),1.9+ne,{w:1,c:.6}],["carrier",0,-70.2,-27.6,2.6,{yoke:1}],["maid","#b8a898",-67.6,-27.4,3.4,{c:.5,w:1}],["drover","#c8b8a0",-61,-32.6,1.2,{c:.2}],...ke(-58,-34,.3,[["noble","#a8b0c0"],["noble"],["priest","#b8b0a8"]]),...ke(-65.5,-46.5,1.1,[["carrier","#c0b0a0"],["bearer"],["bearer","#b0b8c0"]]),...ke(-44,-31,.8,[["dame"],["widow","#c0b8c0"]]),...ke(-74.6,-38.2,.2,[["servant","#b8a8a0"],["maid","#a8a8b8"]]),["priest","#a89880",-83.2,-40.5,1.4,{c:.5}],["priest","#a89880",-32.6,-31.4,-.5,{c:.55}],["grinder","#8a8070",-10.2,-17.4,.1,{sit:0,c:.55}],["mason","#a8a090",-61.5,-54,-.3,{w:1,c:.6}],...He(264,17.6,ne,[["seller",0,0]],[["maid","#b8c0a8",-.3,{basket:1}],["priest",0,.7]]),...He(303,16.6,ne,[["seller","#b8b0a0",0]],[["servant","#c0a8a0",.1]]),["carrier","#b8a890",288,4,ne,{w:1,c:.5}],...ke(279,12.4,.4,[["noble","#b8a8a8"],["dame","#a8b8c0"]]),...He(-30.2,-13,2.48,[["seller","#a8b8a8",0]],[["maid","#c0a8a8",-.4,{basket:1}],["servant","#b8b0c0",.6]]),...He(-71.5,-33.2,ne,[["seller","#c0b0b8",.1]],[["widow","#b0b0b8",0]]),["porter","#b0a898",...De(-20,-17.7,.75,0,2.15),.75+ne,{c:.3}],["seller","#b8a8a0",...De(-23.5,-5.6,-2.4,1.05,0),-2.4-ne/2,{w:1,c:.45}],...He(300.5,11,-1.3,[["seller","#a8b0b8",0]],[["dame","#c0b0a0",-.4],["maid","#b0b8a8",.5,{basket:1}]]),["carrier","#a8a898",...De(286,8.6,.9,1.05,0),.9-ne/2,{w:1,c:.5}],["maid","#c8b0a8",...De(286,8.6,.9,-1.1,-.2),.9+ne/2,{basket:1}],["porter","#b8b0a0",276.3,3.3,ne,{w:1,c:.5}],["servant","#a8a8b8",283.5,15.2,2.4,{}],["page","#b8a898",278.6,14.3,1.9,{}],["priest","#a8a098",260.4,15,.9,{c:.5}],...He(386,154.5,ne,[["seller","#b0a8b0",0]],[["maid","#a8b8b8",.2,{basket:1}]]),["porter","#a8a8a0",...De(409,151,.3,0,2.15),.3+ne,{c:.3}],["widow","#8a847c",75.5,4.15,ne+.3,{c:.85}],["carrier","#8a8070",79.9,4.2,ne-.2,{c:.8}],["servant","#b8a898",76.3,3.2,-.7,{c:.7}],["priest","#a89880",254.8,10.6,.5,{c:.5}],["priest","#a89880",255.6,11.4,-2.4,{c:.4}],["drover","#b0a890",-66.9,-31.6,-2,{c:.5}],...He(380,141.2,0,[["seller","#b8a8a0",0]],[["maid","#b0b8c0",-.4,{basket:1}],["widow",0,.5]]),["drover","#c0b098",419.2,168.2,.4,{c:.4}],["maid","#c8b8a8",415.6,169.4,.2,{c:.5,w:1}],["carrier","#b0a898",400.8,142.6,ne,{w:1,c:.6}],["carrier",0,395.4,142.2,ne,{w:1,c:.6}],...ke(398,157.4,.5,[["carrier","#c0b8a8"],["mason","#a8a8a0"],["seller"]]),...ke(388,151,.2,[["maid","#b8c0c8"],["widow"]]),["mason2","#b8b0a0",409,161,1,{c:.5}],["maid","#c0a8a0",-73.5,-54.8,.6,{basket:1}]]],[jn,[...gr([["gent","#b0a8a8"],["lady","#a8b8c0"]],[["clerk93","#a8b0a8"],["gent","#b8b0a8"],["curate",""]],[["lady","#c0b0b0"],["girl93","#c8c0b0"]],[["gent","#a8a8b8"],["coachman","#b0a8a0"]],["mezzaro","#c0b8b0",-20.5,-9.5,2.2,{basket:1}]),...He(-47.5,-41.5,On,[["market","#b0b8c8",.2]],[["mezzaro","#d0c8c0",-.7],["lady","#b8a8b8",.5]]),...He(-51.5,-45,On,[["market",0,-.3]],[["nurse","#b8b8c8",-.4],["girl93","#d8c0b8",.25],["clerk93","#a8b0c0",1.1]]),...He(-55.5,-48.6,On,[["carter","#b8c0c0",.1]],[["mezzaro","#b8c0d0",-.5],["lady","#c8b890",.6]]),...He(-71,-50.5,.6,[["market","#c8a8a0",0]],[["mezzaro",0,.3],["boy","#a8a890",-.7]]),...tn(-46.6,-19,Ue,[["gent","#a8b0c0"],["gent"],["lady","#c8b0b8"],["gent","#b8a890"]]),...tn(-50.4,-22.2,Ue,[["gent","#b0a8a0"],["clerk93"],["lady","#a8b8c8"],["lady","#c8c0a0"]]),...tn(-53.6,-25.2,Ue,[["gent","#a8a8b0"],["lady","#b8c8b0"]]),["usher","#b8b0a8",...De(-48.6,-20.5,Ue,0,-.9),Ue,{c:.8}],["market","#d0b8b8",...De(-77,-45,1.5,.2,-.9),1.5,{w:1,c:.45}],["lady","#c8b0a0",...De(-77,-45,1.5,-.2,1.3),1.5+ne,{c:.5}],["gent","#a8b0b8",-79.5+1.5,-33-.1,-1.5,{c:.7}],["clerk93","#b8b8a8",-78.4,-31.2,-2.2,{c:.6}],["boy","#b8a890",-63.5,-37.4,1,{c:.95,paper:1}],["market","#a8b0a8",...De(-26.4,1,Ue,0,-.9),Ue,{w:1,c:.4}],["gent","#c0b0a0",...De(-26.4,1,Ue,.1,1.3),Ue+ne,{c:.5}],["carter","#c0b0a0",-58.8,-53.6,2.6,{w:1,c:.6}],["carter","#a8b0b8",-56.6,-53.2,-2.2,{w:1,c:.6,sack:1}],["carter",0,-36.6,-36.8,2.6,{w:1,c:.5}],["coachman","#b0a8a0",-34.6,-17.9,2.2,{c:.2}],["coachman","#a8a8b0",-33.4,-18.4,-2.6,{c:.3}],["nurse","#c0b8c8",...De(-60,-22.5,2.9,-.4,.02),2.9,{sit:1}],["nurse",0,...De(-60,-22.5,2.9,.35,.02),2.9,{sit:1}],["girl93","#c8b8a0",-60.8,-25,.5,{c:.5}],["boy","#a8b8c0",-59.9,-25.4,-.9,{c:.5}],...ke(-57,-35,.3,[["gent","#b8a8a0"],["lady","#a8b8a8"],["gent"]]),...ke(-43,-30.6,.8,[["curate"],["lady","#a8a8b0"]]),...ke(-67,-43,1.1,[["gent","#a8b0b8"],["clerk93","#c0b8a8"],["gent","#c8b8a0"]]),...ke(-73,-27.6,.2,[["lady","#c8a8a8"],["lady","#b8c0c8"]]),...He(264,17.6,ne,[["market","#b8a890",0]],[["mezzaro","#c0c0c8",-.4],["nurse","#c8c0b8",.6]]),...tn(271,17.9,ne,[["gent"],["gent","#b0b0c0"],["lady","#c0b0a8"],["gent","#c0b098"]]),...tn(276.5,17.9,ne,[["clerk93"],["clerk93","#b8a8a8"]]),["market","#c8b0b0",...De(303,16.6,ne,0,-0),ne,{c:.4}],["carter","#a8a898",288,4.1,ne,{w:1,c:.5}],...ke(280,7.5,.4,[["lady","#b0b8a8"],["gent","#a8a098"]]),...He(-70.5,-30.6,ne,[["market","#b0b8a8",0]],[["mezzaro","#c8c0c8",.3]]),["carter","#a8b0a8",...De(-20,-17.7,.75,0,2.15),.75+ne,{c:.3}],["market","#c0b0a8",...De(-23.5,-5.6,-2.4,1.05,0),-2.4-ne/2,{w:1,c:.45}],["lady","#b8b0c8",...De(-23.5,-5.6,-2.4,-1.15,-.2),-2.4+ne/2,{c:.4}],...He(300.5,11,-1.3,[["market","#b8a8b0",0]],[["mezzaro","#c8b8c0",-.4],["nurse","#b0b8c0",.5]]),["carter","#a8a898",...De(287,9.4,.9,1.05,0),.9-ne/2,{w:1,c:.5}],["mezzaro","#d0c8c0",...De(287,9.4,.9,-1.1,-.2),.9+ne/2,{basket:1}],...tn(282.5,17.7,ne,[["gent","#a8a8b8"],["lady","#b8c0a8"],["gent"],["clerk93","#b8b0a8"]]),["usher","#b8b0a8",279.4,16.4,-.3,{c:.8}],["clerk93","#b0a8a0",278.6,14.3,1.9,{}],["curate","",260.4,15,.9,{c:.5}],["boy","#b0a898",290.5,6.2,-.6,{c:.95,paper:1}],...He(386,154.5,ne,[["market","#a8a8b8",0]],[["lady","#a8c0c0",.2]]),["carter","#b0a898",...De(409,151,.3,0,2.15),.3+ne,{c:.3}],...He(375,141.2,0,[["market","#a8b8c0",.2]],[["mezzaro","#c8b8a8",-.5],["lady","#b8a8a8",.6]]),...He(380,141.2,0,[["market","#c8b8a0",0]],[["nurse","#a8b0b8",.1],["boy",0,.7]]),...He(385,141.2,0,[["carter","#b8a8a0",0]],[["mezzaro","#a8b0a8",-.3],["clerk93","#b8b0a0",.7]]),...tn(417,171,ne,[["gent","#b8b8c0"],["gent"],["lady","#c8b8b0"],["gent","#a8a090"]]),...tn(411.5,171.2,ne,[["lady","#b0b8c8"],["gent","#c0b0a8"]]),["market","#b0a8b8",...De(424,171,ne,.1,-0),ne,{c:.4}],["carter","#a8b0b0",402.3,142.4,ne,{w:1,c:.6}],["carter","#c0b098",394.8,142,ne,{w:1,c:.6}],["boy","#c0a890",407.5,156.6,2.4,{c:.95,paper:1}],["gent","#a8a8b8",429.6,166.6,.7,{c:.6}],...ke(398,157.4,.5,[["gent","#c0b8b0"],["lady","#a8b0b8"],["lady","#c8b898"]]),...ke(420,158,1,[["clerk93","#a8b0a8"],["gent","#b0a8b0"]]),...ke(388,151,.2,[["mezzaro","#c0c8c8"],["mezzaro","#d0c0b8"]])]],[Qn,[...gr([["now1","#a8c0c0"],["kid","#c8b8a8"],["now2","#a8a8b0"]],[["girl","#b8b0c8"],["girl","#c8b8a8"],["now2","#b0b8a8"]],[["nonno","#b0b0a8"],["nonna","#b8a8b0"]],[["clerk","#a8b0b8"],["now1","#c0a8a0"]],["crew","#b8b0a0",-41.5,-32.8,.9,{w:1,c:.4}],[-13.2,7.4],[-20.2,-22.8]),...Lt(-44.4,-20.4,Ue,[["now1","#a8b8c8"],["now2"],["girl","#c8b0b8"],["clerk","#a8a8b0"]]),...Lt(-47.8,-23.3,Ue,[["nonno","#b8b0a8"],["nonna"],["now1","#c8a8a0"],["now2","#a8b8a0"],["girl","#b0b8d8"],["girl"]]),...Lt(-51.2,-26.2,Ue,[["clerk"],["now1","#b8b0c0"],["now2","#c8c0b0"]]),...Lt(-41,-17.5,Ue,[["now2","#98a8b8"],["now1","#d0b8a8"],["nonna","#b8a8b8"],["nonno"]]),["clerk","#b0b0b0",-45.2,-25,2.6,{c:.85}],...ke(-58,-36,.3,[["girl","#a8c0c8"],["girl","#d0a8b0"],["now2","#b8c0a0"],["now2","#a8a8c0"],["girl","#c8c0a8"]]),["now1","#b8c8b0",-66,-43,.9,{c:.9}],...[[-63.9,-41.6],[-63.2,-42.6],[-63,-43.9],[-63.8,-44.9],[-62,-42],[-61.8,-43.4],[-62.4,-45.2],[-60.9,-42.6]].map(([s,e],t)=>[["nonno","nonna","now1","now2","girl","nonna","now2","now1"][t],["#c8b8a0","#a8b0c0","#d0b0a8","#98a8a8","#c0c8a8","#c8a8b0","#b8b0a0","#a8b8d0"][t],s,e,ba(-66-s,-43-e),{c:t%3?0:.5,n:.05}]),["crew","#c8b8a0",-37.6,-36.9,2.5,{w:1,c:.4}],["now2","#a8a098",-44,-42.9,2.4,{c:.3}],["now1","#c8c0a8",-77.8,-33.5,-1.5,{c:.6}],["clerk","#a8b0c0",-77.9,-31.6,-1.7,{c:.7}],["now1","#b0a8c0",-74,-50,1,{}],["kid","#c8a8a0",-73.2,-49.4,1.4,{}],["kid2","#a8b8c8",-72.6,-51,.4,{}],...ke(-34,-30,.8,[["now1","#a8b8b0"],["nonna","#c8c0b8"]]),...ke(-72,-29,.2,[["girl","#b8c8c0"],["now2","#c0a890"],["girl","#c8b8d0"]]),...ke(-23.5,-12.5,.6,[["clerk","#b0b8b8"],["clerk","#98a0b0"]]),...Lt(264,17.4,ne,[["now1"],["now2","#a8b0a8"],["nonna","#b8b8a8"],["nonno","#a8a8b8"]]),...Lt(269,17.5,ne,[["girl","#c8b0a0"],["girl","#a8b0c8"]]),["clerk","#a8a8a8",266.5,15.6,.2,{c:.8}],...ke(281,8,.4,[["now2","#b0a898"],["now1","#a8c0b8"]]),...Lt(417,170.4,ne,[["now2"],["now1","#b8c0c0"],["girl","#c8a8a8"],["clerk","#a8b0b0"]]),...Lt(411.5,170.6,ne,[["nonno"],["nonno","#b0a8a0"],["nonna","#a8b8c0"]]),["now2","#b8a8a0",429.6,166.6,.7,{c:.6}],["crew",0,374.8,143.2,ne,{w:1,c:.4}],...ke(403.5,141.2,.5,[["girl","#a8c0b0"],["girl","#c0a8c0"],["girl","#c8c0b0"],["now2","#a8b0b8"]]),...ke(421,142.6,1,[["now1","#c0b0a8"],["clerk","#a8b0b8"]]),...ke(389,140.8,.2,[["nonna","#b8c0c8"],["nonno","#c0b8a8"]]),["now1","#a8c0a8",407.2,142.4,.1,{}],["kid2","#d0b8a8",407.9,142.3,-.1,{}],...Lt(274.5,17.5,ne,[["now2","#b0b8c0"],["girl","#c8a8b0"],["clerk"],["now1","#a8b8a8"]]),...Lt(280,17.5,ne,[["nonna","#c0b8b0"],["nonno","#b0a8a0"],["now1"],["now2","#a8a8c0"],["girl","#d0c0a8"]]),["now1","#c8b0a0",286,9.2,-.4,{c:.95}],...[[285.1,10.9],[286.3,11.3],[287.5,10.8],[284.6,12.1],[286.9,12.4]].map(([s,e],t)=>[["nonno","girl","now2","nonna","now1"][t],["#b8a8a8","#a8b8c8","#c8b8a0","#b0b0c0","#a8c0b0"][t],s,e,ba(286-s,9.2-e),{c:t%2?0:.45}])]]],ya=(s,e)=>{let t=[[-74,-39.2],[-64,-40.3],[-55,-40],[-49.5,-37.5],[-48,-34],[-52,-32.9],[-58,-33],[-64,-33.9],[-70,-35],[-74.6,-37]],n=[[s[0],t,.8,60,{loop:1},s[1]]];for(let i=0;i<5;i++)for(let r of[0,1])n.push([e[(i+r)%2],t,.8,60-(1.5+i*1.05)/.8,{loop:1,lat:.36*(r*2-1)},["#c8b8a0","#a8b8c0","#d0b0a8","#b0b8a0","#b8b0c8"][(i*2+r)%5]]);return n},Jp=[[$n,[["servant",[[-60,-58],[-61,-48],[-52,-37],[-40,-28.5],[-30,-25]],1.15,10,{basket:1}],["carrier",[[-82,-44],[-72,-43.5],[-60,-38.6],[-48,-28]],.95,60,{yoke:1}],["dame",[[-76,-57],[-69.5,-54.5],[-63,-50.5],[-57.6,-43],[-50,-36]],.8,100,{},"#b8a8c0"],["page",[[-62,-29],[-52,-30.5],[-42,-23.5],[-33,-10]],1.1,130,{}],["priest",[[-76,-26],[-77,-38],[-79.5,-50]],.8,20,{}],["bearer",[[276,16],[271,8],[259.5,4]],1,70,{}],["carrier",[[373,146],[386,147.6],[403,146],[418,152],[434,152]],.95,30,{sack:1},"#a8a8a0"],["maid",[[432,136],[431.5,147],[424,163],[420,166]],.85,90,{basket:1},"#b8c0c8"],["priest",[[440,155],[450,154.5],[464,155]],.9,120,{}]]],[jn,[["clerk93",[[-60,-58],[-61,-48],[-52,-37],[-40,-28.5],[-30,-25]],1.25,10,{},"#a8b0b8"],["lady",[[-82,-44],[-72,-43.5],[-60,-38.6],[-48,-28]],.85,60,{par:1},"#c8b8b0"],["gent",[[-76,-57],[-69.5,-54.5],[-63,-50.5],[-57.6,-43],[-50,-36]],.95,100,{},"#b8b0a8"],["carter",[[-62,-29],[-52,-30.5],[-42,-23.5],[-33,-10]],1,130,{sack:1}],["mezzaro",[[-76,-26],[-77,-38],[-79.5,-50]],.8,20,{},"#c8c0c8"],["boy",[[276,15],[271,8],[259.5,4]],1.2,70,{}],["gent",[[373,146],[386,147.6],[403,146],[418,152],[434,152]],.95,30,{},"#a8a8a0"],["mezzaro",[[432,136],[431.5,147],[424,163],[420,167]],.85,90,{},"#b8c0c8"],["clerk93",[[440,155],[450,154.5],[464,155]],1.2,120,{}],...ya(["nurse","#9a98a8"],["girl93","boy"])]],[Qn,[["now2",[[-60,-58],[-61,-48],[-52,-37],[-40,-28.5],[-30,-25]],1.15,10,{},"#a8b8b0"],["girl",[[-82,-44],[-72,-46.5],[-60,-39],[-48,-28]],1.1,60,{},"#d0b0a8"],["clerk",[[-76,-57],[-69.5,-54.5],[-63,-50.5],[-57.6,-45],[-50,-36]],1.25,100,{}],["crew",[[-62,-29],[-54,-32.5],[-42,-27.5],[-33,-12]],1.05,130,{sack:1},"#c0b8a0"],["nonna",[[-76,-26],[-77,-38],[-79.5,-50]],.7,20,{}],["now1",[[276,15],[271,8],[259.5,4]],1,70,{},"#b0a8b8"],["now1",[[387,140],[400,139.9],[406.5,140.6],[408,144],[408,162],[409,167.5]],1.05,30,{},"#c0b8a8"],["girl",[[432,136],[428,141],[412,142],[408.6,146],[408.6,163],[404,167.3]],1.1,90,{}],["clerk",[[441,142.6],[452,143.2],[464,144]],1.2,120,{},"#a8a8b8"],...ya(["now1","#c8a860"],["kid","kid2"])]]],xr=(s,e,t,n,i)=>{let r=[];for(let o=0;o<22;o++){let h=6+o*11.2+4*G(i,o),d=o%2?1:-1,[c,m,w]=s[(o*7+(o>>2))%s.length];r.push([c,h,Math.min(252,h+17+9*G(i,o,2)),d*(3.05+.95*G(i,o,3)),m,Math.round(180*G(i,o,4)),n[o*3%n.length],w])}return r},$p=[[$n,xr([["noble",.85],["maid",1,{basket:1}],["servant",1.15],["dame",.8],["carrier",1,{sack:1}],["widow",.75],["priest",.8],["seller",.9,{basket:1}],["carrier",.95,{yoke:1}],["page",1.1],["priest",.8]],0,0,[0,"#b8c0a8","#c8b0a0","#a8b0c0","#c0b8b0"],11),[[11,-3.95,.4,[["maid","#c8b8a8"],["servant"]]],[33,4,1.2,[["priest","#a89880"],["widow"]]],[50,-3.95,.3,[["noble","#b8a8a0"],["noble","#a8a8b8"],["servant","#b8b8a0"]]],[61.5,4.05,1.5,[["carrier","#a8a090"],["maid"]]],[90,-3.95,.9,[["dame","#c0a8b0"],["maid","#b0b8a8"]]],[115,4,.2,[["noble"],["priest","#a8a098"]]],[139,-3.95,1.6,[["servant","#a8b8b0"],["page"]]],[158,4,.5,[["dame","#a8b0b8"],["dame","#c8b8a0"],["page","#c0a8a0"]]],[193.9,-3.9,1.5,[["seller","#a8a090"],["maid","#b8a8b0"]]],[208,3.9,1.2,[["noble","#b0b0a8"],["noble","#c0a8a8"]]],[226,-3.9,.7,[["carrier"],["maid","#a8b0a0"]]],[247,3.95,.2,[["widow","#b8b0b8"],["priest"]]]]],[jn,xr([["gent",.95],["lady",.85],["clerk93",1.2],["mezzaro",.8],["carter",1,{sack:1}],["nurse",.85],["gent",.9],["lady",.85,{par:1}],["curate",.8],["boy",1.15],["clerk93",1.15]],0,0,[0,"#b8c0c8","#c8b8a0","#a8b0c0","#c0b0b0"],23),[[11,-3.95,.4,[["mezzaro","#c8c0c0"],["mezzaro"]]],[39.6,4,1.2,[["gent","#a8b0b8"],["lady","#c0b0a8"]]],[60,-3.95,.3,[["clerk93","#b8b0a8"],["gent","#a8a8b8"],["clerk93"]]],[86,4.05,1.5,[["nurse","#b8b8c0"],["girl93"],["boy","#a8a898"]]],[112,-3.95,.9,[["lady","#c0a8b0"],["lady","#b0b8a8"]]],[131,4,.2,[["gent"],["curate","#a8a098"]]],[152,-3.95,1.6,[["gent","#a8b8b0"],["lady","#c8c0b0"]]],[163,4,.5,[["clerk93","#a8b0b8"],["clerk93","#c8b8a0"],["gent","#c0a8a0"]]],[188,4,1.5,[["carter","#a8a090"],["mezzaro","#b8a8b0"]]],[214,4.05,1.2,[["gent","#b0b0a8"],["gent","#c0a8a8"]]],[241,-3.9,.7,[["lady"],["nurse","#a8b0a0"],["girl93","#c8a8b0"]]],[250,3.95,.2,[["curate","#b8b0b8"],["mezzaro","#a8b0b8"]]]]],[Qn,xr([["now1",1],["now2",1.05],["girl",1.1],["nonno",.75],["clerk",1.2],["now2",1],["nonna",.75],["girl",1.05],["crew",1.05,{sack:1}],["now1",.95]],0,0,[0,"#b8c0c8","#c8b8a0","#a8b0c0","#d0b0a8","#a8c0b0"],37),[[11,-3.9,.4,[["now1","#c8c0c0"],["now2"]]],[39.6,3.9,1.2,[["girl","#a8b0c8"],["girl","#c0b0a8"],["now2","#b0c0a8"]]],[70,-3.9,.3,[["nonno","#b8b0a8"],["nonna","#a8a8b8"]]],[95,-3.9,1.5,[["now1","#b8b8c0"],["clerk"]]],[112,3.9,.9,[["now2","#c0a8b0"],["now1","#b0b8a8"],["girl"]]],[131,-3.9,.2,[["clerk"],["clerk","#a8a098"]]],[149,3.9,1.6,[["nonna","#a8b8b0"],["nonna","#c8c0b0"]]],[190,3.9,1.5,[["crew","#a8a090"],["now2","#b8a8b0"]]],[212,3.9,1.2,[["now1","#b0b0a8"],["now2","#c0a8a8"],["girl","#a8b8c0"]]],[250,3.9,.2,[["girl","#b8b0b8"],["girl","#a8b0b8"]]]]]];var br=new qn(new Uint8Array([127,200,127,148]),1,1,1);br.format=Yi;br.needsUpdate=!0;var _a=()=>({t:br,a:new Z(-1e4,-1e4,-1e4),s:new Z(2e4,2e4,2e4)});var ei=()=>({value:Array.from({length:10},()=>new Ct)}),wa=()=>({uSn:{value:0},uSi:{value:0},uSa:ei(),uSb:ei(),uSc:ei(),uSd:ei(),uSe:ei()});var u1={tN:{value:null},tS:{value:null},tF:{value:null},tOwn:{value:null},uRes:{value:new Ke(1,1)},uT:{value:0},uWet:{value:0},uLamp:{value:0},uStorm:{value:0},uSun:{value:new Z(0,1,0)},uSunC:{value:new Fe},uTop:{value:new Fe},uMid:{value:new Fe},uLow:{value:new Fe},uU:{value:0},uSoot:{value:0},uFade:{value:0},uNight:{value:0},uDay:{value:1},uIn:{value:0},uKa:{value:new Z},uHit:{value:Array.from({length:8},()=>new Ct(0,-99,0,0))},uAir:{value:new Fe},tV:{value:_a().t},uVa:{value:new Z(0,0,0)},uVs:{value:new Z(1,1,1)},uVon:{value:0},...wa(),uFeet:{value:Array.from({length:12},()=>new Z(0,-99,0))}};function Ma(s=512){let e=new Uint8Array(s*s*4),t=ht(11),n=(c,m)=>{let w=new Float32Array(c*c).map(()=>t());return(E,I)=>{E*=c/s,I*=c/s;let L=Math.floor(E),_=Math.floor(I),R=p=>p*p*(3-2*p),x=R(E-L),y=R(I-_),P=(p,a)=>w[(_+a)%c*c+(L+p)%c];return(P(0,0)*(1-x)+P(1,0)*x)*(1-y)+(P(0,1)*(1-x)+P(1,1)*x)*y}},i=c=>{let m=c.map(w=>n(w));return(w,E)=>{let I=0,L=1,_=0;for(let R of m)I+=R(w,E)*L,_+=L,L*=.55;return I/_}},r=i([5,11,23,47,97,193]),o=i([32,64,128,256]),h=i([4,9,19,40]),d=i([128,256,512]);for(let c=0,m=0;c<s;c++)for(let w=0;w<s;w++,m+=4){let E=I=>ct((I-.5)*2.1+.5)*255;e[m]=E(r(w,c)),e[m+1]=E(o(w,c)),e[m+2]=E(h(w,c)),e[m+3]=E(d(w,c))}return[e,f1()]}function f1(){let e=new Uint8Array(1048576),t=ht(5);for(let n=0;n<3600;n++){let i=t()*512,r=t()*512,o=11+t()*19,h=3.6+t()*4.6,d=(t()-.5)*1.5,c=Math.cos(d),m=Math.sin(d),w=t()*255|0,E=t()*6;for(let I=-o|0;I<=o;I++)for(let L=-o|0;L<=o;L++){let _=(L*c+I*m)/o,R=(I*c-L*m)/h+.25*_*_;if(Math.abs(_)>1||Math.abs(R)>1-.3*_*_)continue;let x=(((r+I|0)+512)%512*512+((i+L|0)+512)%512)*4;e[x]=w,e[x+1]=ct(110+60*Math.sin(R*7+E)+60*Math.abs(R)**3+22*_,0,255),e[x+3]=255}}return e}var d1=`uniform float uU;varying float vA;
vec3 live(vec3 p){float m=floor(aT.w),r=fract(aT.w)/.9,d=m>.5&&m<1.5?.13:m>2.5?.14:.075,a=clamp((uU-aT.x-r*.05)/d,0.,1.),b=clamp((aT.y-uU-r*.05)/d,0.,1.),k=min(a,b);k=k*k*(3.-2.*k);vA=1.;
 if(m>8.5){float L=min((uU-aT.x)*30.,(aT.y-uU)*60.)-.6*r;vA=1.;if(L<=aT.z+.02)return vec3(aP.x,-60.,aP.y);p.y=min(p.y,L);return p;}if(m>4.5&&m<5.5){p.y-=aT.z*(1.-k);return p;}if(k<=0.)return vec3(aP.x,-60.,aP.y);if(m<.5){p=vec3(mix(aP.x,p.x,mix(.7,1.,k)),aT.z+(p.y-aT.z)*k,mix(aP.y,p.z,mix(.7,1.,k)));}else if(m<1.5)p.y+=8.*(1.-k)*(1.-k);else if(m<3.5){vA=k;if(k<=.001)return vec3(aP.x,-60.,aP.y);}else p.y=aT.z+(p.y-aT.z)*k;return p;}
`,im="varying vec4 vK;varying vec3 vW,vN0,vO,vNl;"+d1;var nn=-170,ti=506,Vt=-125,ns=235,p1=[[26.3,4,29.4,54],[58.7,4.5,62.4,30],[58.4,-30,61.5,-4],[92.5,4.5,96.5,24],[93.1,-24,96.1,-4],[125.2,-30,131.2,-4],[193.2,-28,195,-4],[221.3,-34,228.5,-4],[207,4,229,48],[254.5,4,258.5,60]];function Sa(s){let e=s?2:4,t=Math.round((ti-nn)*e),n=Math.round((ns-Vt)*e),i=new Uint8Array(t*n*4),r=document.createElement("canvas");r.width=t,r.height=n;let o=r.getContext("2d",{willReadFrequently:!0}),h=(l,u=1)=>{o.beginPath();for(let[g,M]of l)o.lineTo((g-nn)*e,(M-Vt)*e);u&&o.closePath()},d=l=>{let u=l*32+8;return`rgb(${u},${u},${u})`},c=(l,u)=>{h(l),o.fillStyle=d(u),o.fill()},m=([l,u,g,M],v)=>{o.fillStyle=d(v),o.fillRect((l-nn)*e,(u-Vt)*e,(g-l)*e,(M-u)*e)},w=(l,u,g)=>{let M=[];for(let v=0;v<l.length;v+=2)M.push([l[v]/10,l[v+1]/10]);h(M,0),o.strokeStyle=d(g),o.lineWidth=u*e,o.lineJoin=o.lineCap="round",o.stroke()},E=/secondary|unclassified|residential|tertiary|primary/;[0,1,2,3].forEach(l=>{m([nn,Vt,ti,ns],0);let u=[1,4,6.9,9][l],g=[1,1,2,3][l];m([nn,Vt,ti,l?-5.2:-32],1),m([nn,Vt,1,28],1),l>1&&(m([-46,0,30,97],1),m([0,50,97,97],1)),m([300,Vt,ti,ns],1);for(let v of dr)v[2]||w(v[3],E.test(v[1])?8:3.4,l?1:0);for(let v of pr)(!v.a||u>=v.a||v.a===6.42)&&c(v.p,v.a===6.42&&l<2?1:g);if(l&&m([-9,-5.2,262,5.2],g),l)for(let v of p1)m(v,l===3?3:1);if(l===0)for(let v of pr.slice(0,1))c(v.p,1);if(l>1)for(let v of dr)!v[2]&&E.test(v[1])&&!/Garibaldi|Marose/.test(v[0])&&!(l===2&&/Zecca|Targa/.test(v[0]))&&w(v[3],v[1]==="secondary"?8.5:6,l===3?4:5);if(l===3){w([-100,7,-616,-503,-706,-656],6,4),c([[352,139],[366,143.2],[411,143.2],[414,146],[440,147.5],[470,149.5],[470,158.6],[439,160.6],[434,163.5],[414,163.5],[402,161.6],[374,155.2],[352,149.5]],4);for(let[v,T,f,S,A]of[[24,60,.8,.6,7],[84,71,.1,1,8]])for(let C=0;C<A;C++){let b=v+f*C*1.05,D=T+S*C*1.05;h([[b-S*1.4,D+f*1.4],[b+S*1.4,D-f*1.4]],0),o.strokeStyle=d(6),o.lineCap="butt",o.lineWidth=.5*e,o.stroke()}}for(let v of At)u>=v.b&&u<v.d&&c(v.r,7);for(let v of qe)if(u>(v.fb??v.b)+.3){let T=v.up?v.X-v.W:v.X;m(v.up?[T,v.Z+.3,T+v.W,v.Z+(v.Dx??v.D)]:[T,v.Z-v.D,T+v.W,v.Z-.3],7)}let M=o.getImageData(0,0,t,n).data;for(let v=0;v<t*n;v++)i[v*4+l]=M[v*4]});let I=document.createElement("canvas"),L=2;I.width=Math.round((ti-nn)*L),I.height=Math.round((ns-Vt)*L);let _=I.getContext("2d",{willReadFrequently:!0});_.fillStyle="#000",_.fillRect(0,0,I.width,I.height),_.fillStyle="#fff";let R=l=>{_.beginPath();for(let[u,g]of l)_.lineTo((u-nn)*L,(g-Vt)*L);_.closePath(),_.fill()};for(let l of At)l.d>90&&R(l.r);for(let l of qe){let u=l.up?l.X-l.W:l.X;R(l.up?[[u,l.Z],[u+l.W,l.Z],[u+l.W,l.Z+(l.Dx??l.D)],[u,l.Z+(l.Dx??l.D)]]:[[u,l.Z],[u+l.W,l.Z],[u+l.W,l.Z-l.D],[u,l.Z-l.D]])}let x=_.getImageData(0,0,I.width,I.height).data,y=I.width,P=I.height,p=new Float32Array(y*P);for(let l=0;l<y*P;l++)p[l]=x[l*4];for(let l=0;l<2;l++)for(let u of[1,y]){let g=new Float32Array(y*P);for(let M=3*y;M<y*P-3*y;M++)g[M]=(p[M-2*u]+2*p[M-u]+2*p[M]+2*p[M+u]+p[M+2*u])/8;p=g}let a=new Uint8Array(y*P*4);for(let l=0;l<y*P;l++)a[l*4]=p[l],a[l*4+3]=255;return[[i,t,n],[a,y,P]]}var yr=[{surveyor:{n:7593,m:45414,p:0,nn:45558,c:75930,si:106302,sw:136674,ix:167046},surveyor_:{n:2073,m:12372,p:257874,nn:270312,c:278604,si:286896,sw:295188,ix:303480},owner:{n:7736,m:46272,p:328224,nn:374640,c:405584,si:436528,sw:467472,ix:498416},owner_:{n:2125,m:12684,p:590960,nn:603710,c:612210,si:620710,sw:629210,ix:637710},mason:{n:6302,m:37590,p:663078,nn:700890,c:726098,si:751306,sw:776514,ix:801722},mason_:{n:1655,m:9816,p:876902,nn:886832,c:893452,si:900072,sw:906692,ix:913312},mason2:{n:6113,m:36534,p:932944,nn:969622,c:994074,si:1018526,sw:1042978,ix:1067430},mason2_:{n:1605,m:9528,p:1140498,nn:1150128,c:1156548,si:1162968,sw:1169388,ix:1175808},drover:{n:5965,m:35670,p:1194864,nn:1230654,c:1254514,si:1278374,sw:1302234,ix:1326094},drover_:{n:1529,m:9096,p:1397434,nn:1406608,c:1412724,si:1418840,sw:1424956,ix:1431072},seller:{n:6930,m:41478,p:1449264,nn:1490844,c:1518564,si:1546284,sw:1574004,ix:1601724},seller_:{n:1909,m:11376,p:1684680,nn:1696134,c:1703770,si:1711406,sw:1719042,ix:1726678},carrier:{n:5957,m:35610,p:1749430,nn:1785172,c:1809e3,si:1832828,sw:1856656,ix:1880484},carrier_:{n:1563,m:9276,p:1951704,nn:1961082,c:1967334,si:1973586,sw:1979838,ix:1986090},priest:{n:8003,m:48030,p:2004642,nn:2052660,c:2084672,si:2116684,sw:2148696,ix:2180708},priest_:{n:2040,m:12180,p:2276768,nn:2289008,c:2297168,si:2305328,sw:2313488,ix:2321648}},{noble:{n:9047,m:54354,p:0,nn:54282,c:90470,si:126658,sw:162846,ix:199034},noble_:{n:2304,m:13860,p:307742,nn:321566,c:330782,si:339998,sw:349214,ix:358430},guest:{n:9451,m:56544,p:386150,nn:442856,c:480660,si:518464,sw:556268,ix:594072},guest_:{n:2513,m:15012,p:707160,nn:722238,c:732290,si:742342,sw:752394,ix:762446},dame:{n:8576,m:51516,p:792470,nn:843926,c:878230,si:912534,sw:946838,ix:981142},dame_:{n:2132,m:12786,p:1084174,nn:1096966,c:1105494,si:1114022,sw:1122550,ix:1131078},widow:{n:8891,m:53280,p:1156650,nn:1209996,c:1245560,si:1281124,sw:1316688,ix:1352252},widow_:{n:2330,m:13914,p:1458812,nn:1472792,c:1482112,si:1491432,sw:1500752,ix:1510072},maid:{n:6990,m:41838,p:1537900,nn:1579840,c:1607800,si:1635760,sw:1663720,ix:1691680},maid_:{n:1897,m:11304,p:1775356,nn:1786738,c:1794326,si:1801914,sw:1809502,ix:1817090},servant:{n:7461,m:44688,p:1839698,nn:1884464,c:1914308,si:1944152,sw:1973996,ix:2003840},servant_:{n:1869,m:11184,p:2093216,nn:2104430,c:2111906,si:2119382,sw:2126858,ix:2134334},bearer:{n:7750,m:46464,p:2156702,nn:2203202,c:2234202,si:2265202,sw:2296202,ix:2327202},bearer_:{n:1940,m:11580,p:2420130,nn:2431770,c:2439530,si:2447290,sw:2455050,ix:2462810},porter:{n:7971,m:47754,p:2485970,nn:2533796,c:2565680,si:2597564,sw:2629448,ix:2661332},porter_:{n:2005,m:11988,p:2756840,nn:2768870,c:2776890,si:2784910,sw:2792930,ix:2800950},centurione:{n:8958,m:53832,p:2824926,nn:2878674,c:2914506,si:2950338,sw:2986170,ix:3022002},centurione_:{n:2294,m:13800,p:3129666,nn:3143430,c:3152606,si:3161782,sw:3170958,ix:3180134},strozzi:{n:8614,m:51690,p:3207734,nn:3259418,c:3293874,si:3328330,sw:3362786,ix:3397242},strozzi_:{n:2225,m:13296,p:3500622,nn:3513972,c:3522872,si:3531772,sw:3540672,ix:3549572},grinder:{n:6284,m:37482,p:3576164,nn:3613868,c:3639004,si:3664140,sw:3689276,ix:3714412},grinder_:{n:1691,m:10056,p:3789376,nn:3799522,c:3806286,si:3813050,sw:3819814,ix:3826578},lime:{n:6193,m:36990,p:3846690,nn:3883848,c:3908620,si:3933392,sw:3958164,ix:3982936},lime_:{n:1621,m:9624,p:4056916,nn:4066642,c:4073126,si:4079610,sw:4086094,ix:4092578},page:{n:7636,m:45708,p:4111826,nn:4157642,c:4188186,si:4218730,sw:4249274,ix:4279818},page_:{n:1940,m:11580,p:4371234,nn:4382874,c:4390634,si:4398394,sw:4406154,ix:4413914},baron:{n:6918,m:41358,p:4437074,nn:4478582,c:4506254,si:4533926,sw:4561598,ix:4589270},baron_:{n:1851,m:11022,p:4671986,nn:4683092,c:4690496,si:4697900,sw:4705304,ix:4712708},baroness:{n:9659,m:57582,p:4734752,nn:4792706,c:4831342,si:4869978,sw:4908614,ix:4947250},baroness_:{n:2660,m:15732,p:5062414,nn:5078374,c:5089014,si:5099654,sw:5110294,ix:5120934},footman:{n:6500,m:38850,p:5152398,nn:5191398,c:5217398,si:5243398,sw:5269398,ix:5295398},footman_:{n:1729,m:10296,p:5373098,nn:5383472,c:5390388,si:5397304,sw:5404220,ix:5411136},worker:{n:6697,m:39978,p:5431728,nn:5471910,c:5498698,si:5525486,sw:5552274,ix:5579062},worker_:{n:1750,m:10392,p:5659018,nn:5669518,c:5676518,si:5683518,sw:5690518,ix:5697518}},{dandy:{n:6114,m:36546,p:0,nn:36684,c:61140,si:85596,sw:110052,ix:134508},dandy_:{n:1602,m:9504,p:207600,nn:217212,c:223620,si:230028,sw:236436,ix:242844},muslin:{n:7582,m:45378,p:261852,nn:307344,c:337672,si:368e3,sw:398328,ix:428656},muslin_:{n:2068,m:12300,p:519412,nn:531820,c:540092,si:548364,sw:556636,ix:564908},mezzaro:{n:8050,m:48168,p:589508,nn:637808,c:670008,si:702208,sw:734408,ix:766608},mezzaro_:{n:2252,m:13422,p:862944,nn:876456,c:885464,si:894472,sw:903480,ix:912488},gent:{n:6310,m:37722,p:939332,nn:977192,c:1002432,si:1027672,sw:1052912,ix:1078152},gent_:{n:1669,m:9912,p:1153596,nn:1163610,c:1170286,si:1176962,sw:1183638,ix:1190314},clerk93:{n:6076,m:36330,p:1210138,nn:1246594,c:1270898,si:1295202,sw:1319506,ix:1343810},clerk93_:{n:1575,m:9348,p:1416470,nn:1425920,c:1432220,si:1438520,sw:1444820,ix:1451120},lady:{n:6562,m:39246,p:1469816,nn:1509188,c:1535436,si:1561684,sw:1587932,ix:1614180},lady_:{n:1787,m:10644,p:1692672,nn:1703394,c:1710542,si:1717690,sw:1724838,ix:1731986},girl93:{n:7277,m:43554,p:1753274,nn:1796936,c:1826044,si:1855152,sw:1884260,ix:1913368},girl93_:{n:2018,m:12012,p:2000476,nn:2012584,c:2020656,si:2028728,sw:2036800,ix:2044872},boy:{n:5875,m:35118,p:2068896,nn:2104146,c:2127646,si:2151146,sw:2174646,ix:2198146},boy_:{n:1494,m:8856,p:2268382,nn:2277346,c:2283322,si:2289298,sw:2295274,ix:2301250},carter:{n:5953,m:35586,p:2318962,nn:2354680,c:2378492,si:2402304,sw:2426116,ix:2449928},carter_:{n:1565,m:9288,p:2521100,nn:2530490,c:2536750,si:2543010,sw:2549270,ix:2555530},coachman:{n:6161,m:36810,p:2574106,nn:2611072,c:2635716,si:2660360,sw:2685004,ix:2709648},coachman_:{n:1598,m:9504,p:2783268,nn:2792856,c:2799248,si:2805640,sw:2812032,ix:2818424},market:{n:8503,m:50886,p:2837432,nn:2888450,c:2922462,si:2956474,sw:2990486,ix:3024498},market_:{n:2427,m:14484,p:3126270,nn:3140832,c:3150540,si:3160248,sw:3169956,ix:3179664},nurse:{n:7164,m:42870,p:3208632,nn:3251616,c:3280272,si:3308928,sw:3337584,ix:3366240},nurse_:{n:1919,m:11412,p:3451980,nn:3463494,c:3471170,si:3478846,sw:3486522,ix:3494198},usher:{n:6147,m:36726,p:3517022,nn:3553904,c:3578492,si:3603080,sw:3627668,ix:3652256},usher_:{n:1608,m:9552,p:3725708,nn:3735356,c:3741788,si:3748220,sw:3754652,ix:3761084},curate:{n:6214,m:37158,p:3780188,nn:3817472,c:3842328,si:3867184,sw:3892040,ix:3916896},curate_:{n:1652,m:9816,p:3991212,nn:4001124,c:4007732,si:4014340,sw:4020948,ix:4027556},man42:{n:5891,m:35238,p:4047188,nn:4082534,c:4106098,si:4129662,sw:4153226,ix:4176790},man42_:{n:1546,m:9168,p:4247266,nn:4256542,c:4262726,si:4268910,sw:4275094,ix:4281278},woman42:{n:5992,m:35886,p:4299614,nn:4335566,c:4359534,si:4383502,sw:4407470,ix:4431438},woman42_:{n:1579,m:9408,p:4503210,nn:4512684,c:4519e3,si:4525316,sw:4531632,ix:4537948},work42:{n:5650,m:33774,p:4556764,nn:4590664,c:4613264,si:4635864,sw:4658464,ix:4681064},work42_:{n:1428,m:8472,p:4748612,nn:4757180,c:4762892,si:4768604,sw:4774316,ix:4780028},gentv:{n:6057,m:36258,p:4796972,nn:4833314,c:4857542,si:4881770,sw:4905998,ix:4930226},gentv_:{n:1581,m:9408,p:5002742,nn:5012228,c:5018552,si:5024876,sw:5031200,ix:5037524},ladyv:{n:7189,m:43050,p:5056340,nn:5099474,c:5128230,si:5156986,sw:5185742,ix:5214498},ladyv_:{n:1991,m:11880,p:5300598,nn:5312544,c:5320508,si:5328472,sw:5336436,ix:5344400}},{now1:{n:6194,m:37074,p:0,nn:37164,c:61940,si:86716,sw:111492,ix:136268},now1_:{n:1648,m:9816,p:210416,nn:220304,c:226896,si:233488,sw:240080,ix:246672},now2:{n:5952,m:35562,p:266304,nn:302016,c:325824,si:349632,sw:373440,ix:397248},now2_:{n:1530,m:9108,p:468372,nn:477552,c:483672,si:489792,sw:495912,ix:502032},clerk:{n:5624,m:33618,p:520248,nn:553992,c:576488,si:598984,sw:621480,ix:643976},clerk_:{n:1439,m:8544,p:711212,nn:719846,c:725602,si:731358,sw:737114,ix:742870},girl:{n:5437,m:32526,p:759958,nn:792580,c:814328,si:836076,sw:857824,ix:879572},girl_:{n:1388,m:8256,p:944624,nn:952952,c:958504,si:964056,sw:969608,ix:975160},nonno:{n:5839,m:34890,p:991672,nn:1026706,c:1050062,si:1073418,sw:1096774,ix:1120130},nonno_:{n:1509,m:8952,p:1189910,nn:1198964,c:1205e3,si:1211036,sw:1217072,ix:1223108},nonna:{n:5417,m:32442,p:1241012,nn:1273514,c:1295182,si:1316850,sw:1338518,ix:1360186},nonna_:{n:1358,m:8076,p:1425070,nn:1433218,c:1438650,si:1444082,sw:1449514,ix:1454946},kid:{n:5853,m:34998,p:1471098,nn:1506216,c:1529628,si:1553040,sw:1576452,ix:1599864},kid_:{n:1498,m:8892,p:1669860,nn:1678848,c:1684840,si:1690832,sw:1696824,ix:1702816},kid2:{n:5951,m:35622,p:1720600,nn:1756306,c:1780110,si:1803914,sw:1827718,ix:1851522},kid2_:{n:1540,m:9156,p:1922766,nn:1932006,c:1938166,si:1944326,sw:1950486,ix:1956646},crew:{n:5709,m:34146,p:1974958,nn:2009212,c:2032048,si:2054884,sw:2077720,ix:2100556},crew_:{n:1442,m:8556,p:2168848,nn:2177500,c:2183268,si:2189036,sw:2194804,ix:2200572},bride:{n:6441,m:38514,p:2217684,nn:2256330,c:2282094,si:2307858,sw:2333622,ix:2359386},bride_:{n:1696,m:10104,p:2436414,nn:2446590,c:2453374,si:2460158,sw:2466942,ix:2473726}}];var pm=yr.flatMap(s=>Object.keys(s));function Ta(s,e){let t={},n=(i,r,o,h)=>{let d=new i(o),c=h*d.BYTES_PER_ELEMENT,m=new Uint8Array(d.buffer),w=m.length/c;for(let E=0;E<c;E++)for(let I=0,L=r+E*w;I<w;I++)m[I*c+E]=e[L+I];if(d.BYTES_PER_ELEMENT===2)for(let E=0;E<o;E++){let I=d[E]&65535;d[E]=I>>>1^-(I&1)}for(let E=h;E<o;E++)d[E]+=d[E-h];return d};for(let[i,r]of Object.entries(yr[s])){let o=r.n,h=n(Int16Array,r.p,o*3,3),d=new Float32Array(o*3);for(let m=0;m<o*3;m++)d[m]=h[m]/2e3;let c=n(Uint16Array,r.ix,r.m,3);for(let m=0;m<r.m;m+=3)c[m+1]+=c[m],c[m+2]+=c[m+1];t[i]={p:d,N:n(Int8Array,r.nn,o*4,4),C:n(Uint8Array,r.c,o*4,4),si:n(Uint8Array,r.si,o*4,4),sw:n(Uint8Array,r.sw,o*4,4),ix:c}}return t}function is(s){let e=new DataView(s.buffer,s.byteOffset).getUint32(0,!0),t=new Uint8Array(e),n=new Uint16Array(1846+768*8).fill(1024),i=4,r=0,o=4294967295,h=0,d=0,c=0,m=0,w=0,E=0;i++;for(let x=0;x<4;x++)r=(r<<8|s[i++])>>>0;let I=x=>{let y=n[x],P=(o>>>11)*y;return r<P?(o=P,n[x]=y+(2048-y>>>5),o<16777216&&(o=o*256,r=(r<<8|s[i++])>>>0),0):(o-=P,r-=P,n[x]=y-(y>>>5),o<16777216&&(o=o*256,r=(r<<8|s[i++])>>>0),1)},L=(x,y)=>{let P=1;for(let p=0;p<y;p++)P=P<<1|I(x+P);return P-(1<<y)},_=(x,y)=>{let P=1,p=0;for(let a=0;a<y;a++){let l=I(x+P);P=P<<1|l,p|=l<<a}return p},R=x=>I(x)?I(x+1)?16+L(x+258,8):8+L(x+130,3):L(x+2,3);for(;h<e;){if(!I(d*16)){let P=1846+768*(h?t[h-1]>>>5:0),p=1;if(d>=7){let a=t[h-c-1];do{let l=a>>>7&1;a<<=1;let u=I(P+(1+l<<8)+p);if(p=p<<1|u,l!==u)break}while(p<256)}for(;p<256;)p=p<<1|I(P+p);t[h++]=p,d=d<4?0:d<10?d-3:d-6;continue}let x;if(I(192+d)){if(I(204+d)){let P;I(216+d)?(I(228+d)?(P=E,E=w):P=w,w=m):P=m,m=c,c=P}else if(!I(240+d*16)){d=d<7?9:11,t[h]=t[h-c-1],h++;continue}x=R(1332),d=d<7?8:11}else{E=w,w=m,m=c,x=R(818),d=d<7?7:10;let P=L(432+Math.min(x,3)*64,6);if(P<4)c=P;else{let p=(P>>1)-1;if(c=(2|P&1)<<p,P<14)c+=_(688+c-P-1,p);else{let a=0;for(let l=0;l<p-4;l++)o=o>>>1,r>=o?(r-=o,a=a<<1|1):a<<=1,o<16777216&&(o=o*256,r=(r<<8|s[i++])>>>0);if(c=c+a*16+_(802,4)>>>0,c===4294967295)break}}}if(x+=2,c>=h)throw Error("broken data");let y=c+1;for(;x&&h<e;x--)t[h]=t[h-y],h++}if(h!==e)throw Error("broken data");return t}globalThis.document??={createElement:()=>new OffscreenCanvas(1,1)};var ss=new Rn,m1=async s=>{for(let e=0;;e++)try{let t=await fetch(s);if(!t.ok)throw Error(s+" "+t.status);return new Uint8Array(await t.arrayBuffer())}catch(t){if(e>2)throw t;await new Promise(n=>setTimeout(n,600*(e+1)))}},g1={street:[302e3,1573200],town:[1074e3,2949e3]},Aa=(s,e,t=null)=>{let n=new Ji(g1[s][e]*(t===null?1:.56)|0),i=[],r;s==="street"?(oa(n),ca(n,i),r=n.build(ss,18,ss)):(ma(n,i,t),t!==0&&(ga(n,i),va(n)),r=n.build(ss,32,ss,null,!0));let o=r.children[0].geometry.attributes,h=Xr(o.aT.array,o.aP.array,o.aK.array),d={p:o.position.array,n:o.normal.data.array,c:o.color.data.array,...h},c=r.children.map(m=>{let w=m.geometry.boundingBox;return{i:m.geometry.index.array,b:[...w.min.toArray(),...w.max.toArray()],u:m.userData}});postMessage({job:s,part:t===1?"0b":e,A:d,M:c,lamps:i},[...Object.values(d).map(m=>m.buffer),...c.map(m=>m.i.buffer)])},Ea=Promise.resolve();onmessage=({data:s})=>{let e=s.url?m1(s.url):null;e?.catch(()=>{}),Ea=Ea.then(()=>x1(s,e))};var x1=async({job:s,small:e,raw:t,part:n,until:i,half:r},o)=>{try{if(s==="street"||s==="town"){let h=is(new Uint8Array(t));Kr(h),s==="street"&&postMessage({job:"clay",B:h},[h.buffer]),nr(i),Aa(s,0,r),r!==1&&(nr(1/0),Aa(s,1))}else if(s==="land"){let h=Ma();postMessage({job:"noise",n:h},h.map(c=>c.buffer));let d=Sa(e);postMessage({job:s,g:d},d.map(c=>c[0].buffer))}else if(s==="folk"){let h=Ta(n,is(t?new Uint8Array(t):await o));postMessage({job:s,part:n,o:h},Object.values(h).flatMap(d=>Object.values(d).map(c=>c.buffer)))}else if(s==="raw"){let h=is(await o);postMessage({job:s,B:h},[h.buffer])}}catch(h){postMessage({job:s,part:n,bad:String(h?.stack??h)})}};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
