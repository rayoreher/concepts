(()=>{var Si=0,Os=1;var ws=1;var Ts=100;var As=204,Es=205;var zs=0,Vs=1,Gs=2,Hn=3,Hs=4,Ws=5,Xs=6,qs=7,Lr=0;var Ys=300;var wi=1e3,An=1001,Rs=1002,Ti=1003;var Xi=1006;var Ks=1008;var Zs=1009;var Nr=1015;var qi=1023;var Wn=2300,Ai=2301,yi=2302,Cs=2400,Ps=2401,Is=2402;var $s="",xe="srgb",Ds="srgb-linear",Ls="linear",Mi="srgb";var an=7680;var Ns=519;var Ei=35044;var Gn=2e3,Us=2001;var on=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let s=0,a=i.length;s<a;s++)i[s].call(this,t);t.target=null}}},ee=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var i1=Math.PI/180,ya=180/Math.PI;function Ye(){let r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ee[r&255]+ee[r>>8&255]+ee[r>>16&255]+ee[r>>24&255]+"-"+ee[t&255]+ee[t>>8&255]+"-"+ee[t>>16&15|64]+ee[t>>24&255]+"-"+ee[e&63|128]+ee[e>>8&255]+"-"+ee[e>>16&255]+ee[e>>24&255]+ee[n&255]+ee[n>>8&255]+ee[n>>16&255]+ee[n>>24&255]).toLowerCase()}function wt(r,t,e){return Math.max(t,Math.min(e,r))}function Ma(r,t){return(r%t+t)%t}function is(r,t,e){return(1-e)*r+e*t}function Te(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function Dt(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}var qt=class r{constructor(t=0,e=0){r.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=wt(this.x,t.x,e.x),this.y=wt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=wt(this.x,t,e),this.y=wt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(wt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(wt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*n-a*i+t.x,this.y=s*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Se=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,a,h){let u=n[i+0],l=n[i+1],m=n[i+2],S=n[i+3],A=s[a+0],I=s[a+1],L=s[a+2],M=s[a+3];if(h===0){t[e+0]=u,t[e+1]=l,t[e+2]=m,t[e+3]=S;return}if(h===1){t[e+0]=A,t[e+1]=I,t[e+2]=L,t[e+3]=M;return}if(S!==M||u!==A||l!==I||m!==L){let E=1-h,x=u*A+l*I+m*L+S*M,_=x>=0?1:-1,C=1-x*x;if(C>Number.EPSILON){let o=Math.sqrt(C),c=Math.atan2(o,x*_);E=Math.sin(E*c)/o,h=Math.sin(h*c)/o}let d=h*_;if(u=u*E+A*d,l=l*E+I*d,m=m*E+L*d,S=S*E+M*d,E===1-h){let o=1/Math.sqrt(u*u+l*l+m*m+S*S);u*=o,l*=o,m*=o,S*=o}}t[e]=u,t[e+1]=l,t[e+2]=m,t[e+3]=S}static multiplyQuaternionsFlat(t,e,n,i,s,a){let h=n[i],u=n[i+1],l=n[i+2],m=n[i+3],S=s[a],A=s[a+1],I=s[a+2],L=s[a+3];return t[e]=h*L+m*S+u*I-l*A,t[e+1]=u*L+m*A+l*S-h*I,t[e+2]=l*L+m*I+h*A-u*S,t[e+3]=m*L-h*S-u*A-l*I,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,s=t._z,a=t._order,h=Math.cos,u=Math.sin,l=h(n/2),m=h(i/2),S=h(s/2),A=u(n/2),I=u(i/2),L=u(s/2);switch(a){case"XYZ":this._x=A*m*S+l*I*L,this._y=l*I*S-A*m*L,this._z=l*m*L+A*I*S,this._w=l*m*S-A*I*L;break;case"YXZ":this._x=A*m*S+l*I*L,this._y=l*I*S-A*m*L,this._z=l*m*L-A*I*S,this._w=l*m*S+A*I*L;break;case"ZXY":this._x=A*m*S-l*I*L,this._y=l*I*S+A*m*L,this._z=l*m*L+A*I*S,this._w=l*m*S-A*I*L;break;case"ZYX":this._x=A*m*S-l*I*L,this._y=l*I*S+A*m*L,this._z=l*m*L-A*I*S,this._w=l*m*S+A*I*L;break;case"YZX":this._x=A*m*S+l*I*L,this._y=l*I*S+A*m*L,this._z=l*m*L-A*I*S,this._w=l*m*S-A*I*L;break;case"XZY":this._x=A*m*S-l*I*L,this._y=l*I*S-A*m*L,this._z=l*m*L+A*I*S,this._w=l*m*S+A*I*L;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],s=e[8],a=e[1],h=e[5],u=e[9],l=e[2],m=e[6],S=e[10],A=n+h+S;if(A>0){let I=.5/Math.sqrt(A+1);this._w=.25/I,this._x=(m-u)*I,this._y=(s-l)*I,this._z=(a-i)*I}else if(n>h&&n>S){let I=2*Math.sqrt(1+n-h-S);this._w=(m-u)/I,this._x=.25*I,this._y=(i+a)/I,this._z=(s+l)/I}else if(h>S){let I=2*Math.sqrt(1+h-n-S);this._w=(s-l)/I,this._x=(i+a)/I,this._y=.25*I,this._z=(u+m)/I}else{let I=2*Math.sqrt(1+S-n-h);this._w=(a-i)/I,this._x=(s+l)/I,this._y=(u+m)/I,this._z=.25*I}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(wt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,s=t._z,a=t._w,h=e._x,u=e._y,l=e._z,m=e._w;return this._x=n*m+a*h+i*l-s*u,this._y=i*m+a*u+s*h-n*l,this._z=s*m+a*l+n*u-i*h,this._w=a*m-n*h-i*u-s*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,s=this._z,a=this._w,h=a*t._w+n*t._x+i*t._y+s*t._z;if(h<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,h=-h):this.copy(t),h>=1)return this._w=a,this._x=n,this._y=i,this._z=s,this;let u=1-h*h;if(u<=Number.EPSILON){let I=1-e;return this._w=I*a+e*this._w,this._x=I*n+e*this._x,this._y=I*i+e*this._y,this._z=I*s+e*this._z,this.normalize(),this}let l=Math.sqrt(u),m=Math.atan2(l,h),S=Math.sin((1-e)*m)/l,A=Math.sin(e*m)/l;return this._w=a*S+this._w*A,this._x=n*S+this._x*A,this._y=i*S+this._y*A,this._z=s*S+this._z*A,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Z=class r{constructor(t=0,e=0,n=0){r.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(br.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(br.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=t.elements,a=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*a,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*a,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,s=t.x,a=t.y,h=t.z,u=t.w,l=2*(a*i-h*n),m=2*(h*e-s*i),S=2*(s*n-a*e);return this.x=e+u*l+a*S-h*m,this.y=n+u*m+h*l-s*S,this.z=i+u*S+s*m-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=wt(this.x,t.x,e.x),this.y=wt(this.y,t.y,e.y),this.z=wt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=wt(this.x,t,e),this.y=wt(this.y,t,e),this.z=wt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(wt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,s=t.z,a=e.x,h=e.y,u=e.z;return this.x=i*u-s*h,this.y=s*a-n*u,this.z=n*h-i*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ss.copy(this).projectOnVector(t),this.sub(ss)}reflect(t){return this.sub(ss.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(wt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ss=new Z,br=new Se,Mt=class r{constructor(t,e,n,i,s,a,h,u,l){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,a,h,u,l)}set(t,e,n,i,s,a,h,u,l){let m=this.elements;return m[0]=t,m[1]=i,m[2]=h,m[3]=e,m[4]=s,m[5]=u,m[6]=n,m[7]=a,m[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,a=n[0],h=n[3],u=n[6],l=n[1],m=n[4],S=n[7],A=n[2],I=n[5],L=n[8],M=i[0],E=i[3],x=i[6],_=i[1],C=i[4],d=i[7],o=i[2],c=i[5],f=i[8];return s[0]=a*M+h*_+u*o,s[3]=a*E+h*C+u*c,s[6]=a*x+h*d+u*f,s[1]=l*M+m*_+S*o,s[4]=l*E+m*C+S*c,s[7]=l*x+m*d+S*f,s[2]=A*M+I*_+L*o,s[5]=A*E+I*C+L*c,s[8]=A*x+I*d+L*f,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],h=t[5],u=t[6],l=t[7],m=t[8];return e*a*m-e*h*l-n*s*m+n*h*u+i*s*l-i*a*u}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],h=t[5],u=t[6],l=t[7],m=t[8],S=m*a-h*l,A=h*u-m*s,I=l*s-a*u,L=e*S+n*A+i*I;if(L===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/L;return t[0]=S*M,t[1]=(i*l-m*n)*M,t[2]=(h*n-i*a)*M,t[3]=A*M,t[4]=(m*e-i*u)*M,t[5]=(i*s-h*e)*M,t[6]=I*M,t[7]=(n*u-l*e)*M,t[8]=(a*e-n*s)*M,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,a,h){let u=Math.cos(s),l=Math.sin(s);return this.set(n*u,n*l,-n*(u*a+l*h)+a+t,-i*l,i*u,-i*(-l*a+u*h)+h+e,0,0,1),this}scale(t,e){return this.premultiply(rs.makeScale(t,e)),this}rotate(t){return this.premultiply(rs.makeRotation(-t)),this}translate(t,e){return this.premultiply(rs.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},rs=new Mt;function Ur(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function Fs(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}var vr={};function ks(r){r in vr||(vr[r]=!0,console.warn(r))}var _r=new Mt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yr=new Mt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Sa(){let r={enabled:!0,workingColorSpace:Ds,spaces:{},convert:function(i,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===Mi&&(i.r=ke(i.r),i.g=ke(i.g),i.b=ke(i.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Mi&&(i.r=En(i.r),i.g=En(i.g),i.b=En(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===$s?Ls:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,a){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,s){return ks("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),r.workingToColorSpace(i,s)},toWorkingColorSpace:function(i,s){return ks("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),r.colorSpaceToWorking(i,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[Ds]:{primaries:t,whitePoint:n,transfer:Ls,toXYZ:_r,fromXYZ:yr,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:xe},outputColorSpaceConfig:{drawingBufferColorSpace:xe}},[xe]:{primaries:t,whitePoint:n,transfer:Mi,toXYZ:_r,fromXYZ:yr,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:xe}}}),r}var ge=Sa();function ke(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function En(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var gn,Ri=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{gn===void 0&&(gn=Fs("canvas")),gn.width=t.width,gn.height=t.height;let i=gn.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=gn}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Fs("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let a=0;a<s.length;a++)s[a]=ke(s[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ke(e[n]/255)*255):e[n]=ke(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},wa=0,Ci=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:wa++}),this.uuid=Ye(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let a=0,h=i.length;a<h;a++)i[a].isDataTexture?s.push(as(i[a].image)):s.push(as(i[a]))}else s=as(i);n.url=s}return e||(t.images[this.uuid]=n),n}};function as(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Ri.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Ta=0,os=new Z,cn=class r extends on{constructor(t=r.DEFAULT_IMAGE,e=r.DEFAULT_MAPPING,n=An,i=An,s=Xi,a=Ks,h=qi,u=Zs,l=r.DEFAULT_ANISOTROPY,m=$s){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ta++}),this.uuid=Ye(),this.name="",this.source=new Ci(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=a,this.anisotropy=l,this.format=h,this.internalFormat=null,this.type=u,this.offset=new qt(0,0),this.repeat=new qt(1,1),this.center=new qt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Mt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(os).x}get height(){return this.source.getSize(os).y}get depth(){return this.source.getSize(os).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ys)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case wi:t.x=t.x-Math.floor(t.x);break;case An:t.x=t.x<0?0:1;break;case Rs:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case wi:t.y=t.y-Math.floor(t.y);break;case An:t.y=t.y<0?0:1;break;case Rs:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};cn.DEFAULT_IMAGE=null;cn.DEFAULT_MAPPING=Ys;cn.DEFAULT_ANISOTROPY=1;var Ae=class r{constructor(t=0,e=0,n=0,i=1){r.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*s,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*s,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*s,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s,u=t.elements,l=u[0],m=u[4],S=u[8],A=u[1],I=u[5],L=u[9],M=u[2],E=u[6],x=u[10];if(Math.abs(m-A)<.01&&Math.abs(S-M)<.01&&Math.abs(L-E)<.01){if(Math.abs(m+A)<.1&&Math.abs(S+M)<.1&&Math.abs(L+E)<.1&&Math.abs(l+I+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let C=(l+1)/2,d=(I+1)/2,o=(x+1)/2,c=(m+A)/4,f=(S+M)/4,g=(L+E)/4;return C>d&&C>o?C<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(C),i=c/n,s=f/n):d>o?d<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(d),n=c/i,s=g/i):o<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(o),n=f/s,i=g/s),this.set(n,i,s,e),this}let _=Math.sqrt((E-L)*(E-L)+(S-M)*(S-M)+(A-m)*(A-m));return Math.abs(_)<.001&&(_=1),this.x=(E-L)/_,this.y=(S-M)/_,this.z=(A-m)/_,this.w=Math.acos((l+I+x-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=wt(this.x,t.x,e.x),this.y=wt(this.y,t.y,e.y),this.z=wt(this.z,t.z,e.z),this.w=wt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=wt(this.x,t,e),this.y=wt(this.y,t,e),this.z=wt(this.z,t,e),this.w=wt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(wt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};var Xn=class extends cn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Ti,this.minFilter=Ti,this.wrapR=An,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ee=class{constructor(t=new Z(1/0,1/0,1/0),e=new Z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ve.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ve.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ve.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let a=0,h=s.count;a<h;a++)t.isMesh===!0?t.getVertexPosition(a,ve):ve.fromBufferAttribute(s,a),ve.applyMatrix4(t.matrixWorld),this.expandByPoint(ve);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),si.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),si.copy(n.boundingBox)),si.applyMatrix4(t.matrixWorld),this.union(si)}let i=t.children;for(let s=0,a=i.length;s<a;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ve),ve.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Bn),ri.subVectors(this.max,Bn),xn.subVectors(t.a,Bn),bn.subVectors(t.b,Bn),vn.subVectors(t.c,Bn),Ve.subVectors(bn,xn),Ge.subVectors(vn,bn),nn.subVectors(xn,vn);let e=[0,-Ve.z,Ve.y,0,-Ge.z,Ge.y,0,-nn.z,nn.y,Ve.z,0,-Ve.x,Ge.z,0,-Ge.x,nn.z,0,-nn.x,-Ve.y,Ve.x,0,-Ge.y,Ge.x,0,-nn.y,nn.x,0];return!cs(e,xn,bn,vn,ri)||(e=[1,0,0,0,1,0,0,0,1],!cs(e,xn,bn,vn,ri))?!1:(ai.crossVectors(Ve,Ge),e=[ai.x,ai.y,ai.z],cs(e,xn,bn,vn,ri))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ve).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ve).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(De[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),De[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),De[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),De[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),De[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),De[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),De[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),De[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(De),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},De=[new Z,new Z,new Z,new Z,new Z,new Z,new Z,new Z],ve=new Z,si=new Ee,xn=new Z,bn=new Z,vn=new Z,Ve=new Z,Ge=new Z,nn=new Z,Bn=new Z,ri=new Z,ai=new Z,sn=new Z;function cs(r,t,e,n,i){for(let s=0,a=r.length-3;s<=a;s+=3){sn.fromArray(r,s);let h=i.x*Math.abs(sn.x)+i.y*Math.abs(sn.y)+i.z*Math.abs(sn.z),u=t.dot(sn),l=e.dot(sn),m=n.dot(sn);if(Math.max(-Math.max(u,l,m),Math.min(u,l,m))>h)return!1}return!0}var Aa=new Ee,On=new Z,ls=new Z,ln=class{constructor(t=new Z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Aa.setFromPoints(t).getCenter(n);let i=0;for(let s=0,a=t.length;s<a;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;On.subVectors(t,this.center);let e=On.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(On,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ls.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(On.copy(t.center).add(ls)),this.expandByPoint(On.copy(t.center).sub(ls))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Le=new Z,hs=new Z,oi=new Z,He=new Z,fs=new Z,ci=new Z,us=new Z,Pi=class{constructor(t=new Z,e=new Z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Le)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Le.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Le.copy(this.origin).addScaledVector(this.direction,e),Le.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){hs.copy(t).add(e).multiplyScalar(.5),oi.copy(e).sub(t).normalize(),He.copy(this.origin).sub(hs);let s=t.distanceTo(e)*.5,a=-this.direction.dot(oi),h=He.dot(this.direction),u=-He.dot(oi),l=He.lengthSq(),m=Math.abs(1-a*a),S,A,I,L;if(m>0)if(S=a*u-h,A=a*h-u,L=s*m,S>=0)if(A>=-L)if(A<=L){let M=1/m;S*=M,A*=M,I=S*(S+a*A+2*h)+A*(a*S+A+2*u)+l}else A=s,S=Math.max(0,-(a*A+h)),I=-S*S+A*(A+2*u)+l;else A=-s,S=Math.max(0,-(a*A+h)),I=-S*S+A*(A+2*u)+l;else A<=-L?(S=Math.max(0,-(-a*s+h)),A=S>0?-s:Math.min(Math.max(-s,-u),s),I=-S*S+A*(A+2*u)+l):A<=L?(S=0,A=Math.min(Math.max(-s,-u),s),I=A*(A+2*u)+l):(S=Math.max(0,-(a*s+h)),A=S>0?s:Math.min(Math.max(-s,-u),s),I=-S*S+A*(A+2*u)+l);else A=a>0?-s:s,S=Math.max(0,-(a*A+h)),I=-S*S+A*(A+2*u)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,S),i&&i.copy(hs).addScaledVector(oi,A),I}intersectSphere(t,e){Le.subVectors(t.center,this.origin);let n=Le.dot(this.direction),i=Le.dot(Le)-n*n,s=t.radius*t.radius;if(i>s)return null;let a=Math.sqrt(s-i),h=n-a,u=n+a;return u<0?null:h<0?this.at(u,e):this.at(h,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,a,h,u,l=1/this.direction.x,m=1/this.direction.y,S=1/this.direction.z,A=this.origin;return l>=0?(n=(t.min.x-A.x)*l,i=(t.max.x-A.x)*l):(n=(t.max.x-A.x)*l,i=(t.min.x-A.x)*l),m>=0?(s=(t.min.y-A.y)*m,a=(t.max.y-A.y)*m):(s=(t.max.y-A.y)*m,a=(t.min.y-A.y)*m),n>a||s>i||((s>n||isNaN(n))&&(n=s),(a<i||isNaN(i))&&(i=a),S>=0?(h=(t.min.z-A.z)*S,u=(t.max.z-A.z)*S):(h=(t.max.z-A.z)*S,u=(t.min.z-A.z)*S),n>u||h>i)||((h>n||n!==n)&&(n=h),(u<i||i!==i)&&(i=u),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Le)!==null}intersectTriangle(t,e,n,i,s){fs.subVectors(e,t),ci.subVectors(n,t),us.crossVectors(fs,ci);let a=this.direction.dot(us),h;if(a>0){if(i)return null;h=1}else if(a<0)h=-1,a=-a;else return null;He.subVectors(this.origin,t);let u=h*this.direction.dot(ci.crossVectors(He,ci));if(u<0)return null;let l=h*this.direction.dot(fs.cross(He));if(l<0||u+l>a)return null;let m=-h*He.dot(us);return m<0?null:this.at(m/a,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Me=class r{constructor(t,e,n,i,s,a,h,u,l,m,S,A,I,L,M,E){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,a,h,u,l,m,S,A,I,L,M,E)}set(t,e,n,i,s,a,h,u,l,m,S,A,I,L,M,E){let x=this.elements;return x[0]=t,x[4]=e,x[8]=n,x[12]=i,x[1]=s,x[5]=a,x[9]=h,x[13]=u,x[2]=l,x[6]=m,x[10]=S,x[14]=A,x[3]=I,x[7]=L,x[11]=M,x[15]=E,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/_n.setFromMatrixColumn(t,0).length(),s=1/_n.setFromMatrixColumn(t,1).length(),a=1/_n.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,s=t.z,a=Math.cos(n),h=Math.sin(n),u=Math.cos(i),l=Math.sin(i),m=Math.cos(s),S=Math.sin(s);if(t.order==="XYZ"){let A=a*m,I=a*S,L=h*m,M=h*S;e[0]=u*m,e[4]=-u*S,e[8]=l,e[1]=I+L*l,e[5]=A-M*l,e[9]=-h*u,e[2]=M-A*l,e[6]=L+I*l,e[10]=a*u}else if(t.order==="YXZ"){let A=u*m,I=u*S,L=l*m,M=l*S;e[0]=A+M*h,e[4]=L*h-I,e[8]=a*l,e[1]=a*S,e[5]=a*m,e[9]=-h,e[2]=I*h-L,e[6]=M+A*h,e[10]=a*u}else if(t.order==="ZXY"){let A=u*m,I=u*S,L=l*m,M=l*S;e[0]=A-M*h,e[4]=-a*S,e[8]=L+I*h,e[1]=I+L*h,e[5]=a*m,e[9]=M-A*h,e[2]=-a*l,e[6]=h,e[10]=a*u}else if(t.order==="ZYX"){let A=a*m,I=a*S,L=h*m,M=h*S;e[0]=u*m,e[4]=L*l-I,e[8]=A*l+M,e[1]=u*S,e[5]=M*l+A,e[9]=I*l-L,e[2]=-l,e[6]=h*u,e[10]=a*u}else if(t.order==="YZX"){let A=a*u,I=a*l,L=h*u,M=h*l;e[0]=u*m,e[4]=M-A*S,e[8]=L*S+I,e[1]=S,e[5]=a*m,e[9]=-h*m,e[2]=-l*m,e[6]=I*S+L,e[10]=A-M*S}else if(t.order==="XZY"){let A=a*u,I=a*l,L=h*u,M=h*l;e[0]=u*m,e[4]=-S,e[8]=l*m,e[1]=A*S+M,e[5]=a*m,e[9]=I*S-L,e[2]=L*S-I,e[6]=h*m,e[10]=M*S+A}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ea,t,Ra)}lookAt(t,e,n){let i=this.elements;return fe.subVectors(t,e),fe.lengthSq()===0&&(fe.z=1),fe.normalize(),We.crossVectors(n,fe),We.lengthSq()===0&&(Math.abs(n.z)===1?fe.x+=1e-4:fe.z+=1e-4,fe.normalize(),We.crossVectors(n,fe)),We.normalize(),li.crossVectors(fe,We),i[0]=We.x,i[4]=li.x,i[8]=fe.x,i[1]=We.y,i[5]=li.y,i[9]=fe.y,i[2]=We.z,i[6]=li.z,i[10]=fe.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,a=n[0],h=n[4],u=n[8],l=n[12],m=n[1],S=n[5],A=n[9],I=n[13],L=n[2],M=n[6],E=n[10],x=n[14],_=n[3],C=n[7],d=n[11],o=n[15],c=i[0],f=i[4],g=i[8],y=i[12],v=i[1],w=i[5],p=i[9],T=i[13],R=i[2],P=i[6],b=i[10],D=i[14],F=i[3],B=i[7],N=i[11],k=i[15];return s[0]=a*c+h*v+u*R+l*F,s[4]=a*f+h*w+u*P+l*B,s[8]=a*g+h*p+u*b+l*N,s[12]=a*y+h*T+u*D+l*k,s[1]=m*c+S*v+A*R+I*F,s[5]=m*f+S*w+A*P+I*B,s[9]=m*g+S*p+A*b+I*N,s[13]=m*y+S*T+A*D+I*k,s[2]=L*c+M*v+E*R+x*F,s[6]=L*f+M*w+E*P+x*B,s[10]=L*g+M*p+E*b+x*N,s[14]=L*y+M*T+E*D+x*k,s[3]=_*c+C*v+d*R+o*F,s[7]=_*f+C*w+d*P+o*B,s[11]=_*g+C*p+d*b+o*N,s[15]=_*y+C*T+d*D+o*k,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],a=t[1],h=t[5],u=t[9],l=t[13],m=t[2],S=t[6],A=t[10],I=t[14],L=t[3],M=t[7],E=t[11],x=t[15];return L*(+s*u*S-i*l*S-s*h*A+n*l*A+i*h*I-n*u*I)+M*(+e*u*I-e*l*A+s*a*A-i*a*I+i*l*m-s*u*m)+E*(+e*l*S-e*h*I-s*a*S+n*a*I+s*h*m-n*l*m)+x*(-i*h*m-e*u*S+e*h*A+i*a*S-n*a*A+n*u*m)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],h=t[5],u=t[6],l=t[7],m=t[8],S=t[9],A=t[10],I=t[11],L=t[12],M=t[13],E=t[14],x=t[15],_=S*E*l-M*A*l+M*u*I-h*E*I-S*u*x+h*A*x,C=L*A*l-m*E*l-L*u*I+a*E*I+m*u*x-a*A*x,d=m*M*l-L*S*l+L*h*I-a*M*I-m*h*x+a*S*x,o=L*S*u-m*M*u-L*h*A+a*M*A+m*h*E-a*S*E,c=e*_+n*C+i*d+s*o;if(c===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let f=1/c;return t[0]=_*f,t[1]=(M*A*s-S*E*s-M*i*I+n*E*I+S*i*x-n*A*x)*f,t[2]=(h*E*s-M*u*s+M*i*l-n*E*l-h*i*x+n*u*x)*f,t[3]=(S*u*s-h*A*s-S*i*l+n*A*l+h*i*I-n*u*I)*f,t[4]=C*f,t[5]=(m*E*s-L*A*s+L*i*I-e*E*I-m*i*x+e*A*x)*f,t[6]=(L*u*s-a*E*s-L*i*l+e*E*l+a*i*x-e*u*x)*f,t[7]=(a*A*s-m*u*s+m*i*l-e*A*l-a*i*I+e*u*I)*f,t[8]=d*f,t[9]=(L*S*s-m*M*s-L*n*I+e*M*I+m*n*x-e*S*x)*f,t[10]=(a*M*s-L*h*s+L*n*l-e*M*l-a*n*x+e*h*x)*f,t[11]=(m*h*s-a*S*s-m*n*l+e*S*l+a*n*I-e*h*I)*f,t[12]=o*f,t[13]=(m*M*i-L*S*i+L*n*A-e*M*A-m*n*E+e*S*E)*f,t[14]=(L*h*i-a*M*i-L*n*u+e*M*u+a*n*E-e*h*E)*f,t[15]=(a*S*i-m*h*i+m*n*u-e*S*u-a*n*A+e*h*A)*f,this}scale(t){let e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),s=1-n,a=t.x,h=t.y,u=t.z,l=s*a,m=s*h;return this.set(l*a+n,l*h-i*u,l*u+i*h,0,l*h+i*u,m*h+n,m*u-i*a,0,l*u-i*h,m*u+i*a,s*u*u+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,a){return this.set(1,n,s,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,s=e._x,a=e._y,h=e._z,u=e._w,l=s+s,m=a+a,S=h+h,A=s*l,I=s*m,L=s*S,M=a*m,E=a*S,x=h*S,_=u*l,C=u*m,d=u*S,o=n.x,c=n.y,f=n.z;return i[0]=(1-(M+x))*o,i[1]=(I+d)*o,i[2]=(L-C)*o,i[3]=0,i[4]=(I-d)*c,i[5]=(1-(A+x))*c,i[6]=(E+_)*c,i[7]=0,i[8]=(L+C)*f,i[9]=(E-_)*f,i[10]=(1-(A+M))*f,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,s=_n.set(i[0],i[1],i[2]).length(),a=_n.set(i[4],i[5],i[6]).length(),h=_n.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),t.x=i[12],t.y=i[13],t.z=i[14],_e.copy(this);let l=1/s,m=1/a,S=1/h;return _e.elements[0]*=l,_e.elements[1]*=l,_e.elements[2]*=l,_e.elements[4]*=m,_e.elements[5]*=m,_e.elements[6]*=m,_e.elements[8]*=S,_e.elements[9]*=S,_e.elements[10]*=S,e.setFromRotationMatrix(_e),n.x=s,n.y=a,n.z=h,this}makePerspective(t,e,n,i,s,a,h=Gn,u=!1){let l=this.elements,m=2*s/(e-t),S=2*s/(n-i),A=(e+t)/(e-t),I=(n+i)/(n-i),L,M;if(u)L=s/(a-s),M=a*s/(a-s);else if(h===Gn)L=-(a+s)/(a-s),M=-2*a*s/(a-s);else if(h===Us)L=-a/(a-s),M=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+h);return l[0]=m,l[4]=0,l[8]=A,l[12]=0,l[1]=0,l[5]=S,l[9]=I,l[13]=0,l[2]=0,l[6]=0,l[10]=L,l[14]=M,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,s,a,h=Gn,u=!1){let l=this.elements,m=2/(e-t),S=2/(n-i),A=-(e+t)/(e-t),I=-(n+i)/(n-i),L,M;if(u)L=1/(a-s),M=a/(a-s);else if(h===Gn)L=-2/(a-s),M=-(a+s)/(a-s);else if(h===Us)L=-1/(a-s),M=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+h);return l[0]=m,l[4]=0,l[8]=0,l[12]=A,l[1]=0,l[5]=S,l[9]=0,l[13]=I,l[2]=0,l[6]=0,l[10]=L,l[14]=M,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},_n=new Z,_e=new Me,Ea=new Z(0,0,0),Ra=new Z(1,1,1),We=new Z,li=new Z,fe=new Z,Mr=new Me,Sr=new Se,Ke=class r{constructor(t=0,e=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,s=i[0],a=i[4],h=i[8],u=i[1],l=i[5],m=i[9],S=i[2],A=i[6],I=i[10];switch(e){case"XYZ":this._y=Math.asin(wt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-m,I),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(A,l),this._z=0);break;case"YXZ":this._x=Math.asin(-wt(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(h,I),this._z=Math.atan2(u,l)):(this._y=Math.atan2(-S,s),this._z=0);break;case"ZXY":this._x=Math.asin(wt(A,-1,1)),Math.abs(A)<.9999999?(this._y=Math.atan2(-S,I),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(u,s));break;case"ZYX":this._y=Math.asin(-wt(S,-1,1)),Math.abs(S)<.9999999?(this._x=Math.atan2(A,I),this._z=Math.atan2(u,s)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(wt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(-m,l),this._y=Math.atan2(-S,s)):(this._x=0,this._y=Math.atan2(h,I));break;case"XZY":this._z=Math.asin(-wt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(A,l),this._y=Math.atan2(h,s)):(this._x=Math.atan2(-m,I),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Mr.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Mr,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Sr.setFromEuler(this),this.setFromQuaternion(Sr,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ke.DEFAULT_ORDER="XYZ";var Ii=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Ca=0,wr=new Z,yn=new Se,Ne=new Me,hi=new Z,zn=new Z,Pa=new Z,Ia=new Se,Tr=new Z(1,0,0),Ar=new Z(0,1,0),Er=new Z(0,0,1),Rr={type:"added"},Da={type:"removed"},Mn={type:"childadded",child:null},ds={type:"childremoved",child:null},Be=class r extends on{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ca++}),this.uuid=Ye(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let t=new Z,e=new Ke,n=new Se,i=new Z(1,1,1);function s(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Me},normalMatrix:{value:new Mt}}),this.matrix=new Me,this.matrixWorld=new Me,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ii,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return yn.setFromAxisAngle(t,e),this.quaternion.multiply(yn),this}rotateOnWorldAxis(t,e){return yn.setFromAxisAngle(t,e),this.quaternion.premultiply(yn),this}rotateX(t){return this.rotateOnAxis(Tr,t)}rotateY(t){return this.rotateOnAxis(Ar,t)}rotateZ(t){return this.rotateOnAxis(Er,t)}translateOnAxis(t,e){return wr.copy(t).applyQuaternion(this.quaternion),this.position.add(wr.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Tr,t)}translateY(t){return this.translateOnAxis(Ar,t)}translateZ(t){return this.translateOnAxis(Er,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ne.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?hi.copy(t):hi.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),zn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ne.lookAt(zn,hi,this.up):Ne.lookAt(hi,zn,this.up),this.quaternion.setFromRotationMatrix(Ne),i&&(Ne.extractRotation(i.matrixWorld),yn.setFromRotationMatrix(Ne),this.quaternion.premultiply(yn.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Rr),Mn.child=t,this.dispatchEvent(Mn),Mn.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Da),ds.child=t,this.dispatchEvent(ds),ds.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ne.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ne.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ne),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Rr),Mn.child=t,this.dispatchEvent(Mn),Mn.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zn,t,Pa),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zn,Ia,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(h=>({...h,boundingBox:h.boundingBox?h.boundingBox.toJSON():void 0,boundingSphere:h.boundingSphere?h.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(h=>({...h})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(h,u){return h[u.uuid]===void 0&&(h[u.uuid]=u.toJSON(t)),u.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);let h=this.geometry.parameters;if(h!==void 0&&h.shapes!==void 0){let u=h.shapes;if(Array.isArray(u))for(let l=0,m=u.length;l<m;l++){let S=u[l];s(t.shapes,S)}else s(t.shapes,u)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let h=[];for(let u=0,l=this.material.length;u<l;u++)h.push(s(t.materials,this.material[u]));i.material=h}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let h=0;h<this.children.length;h++)i.children.push(this.children[h].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let h=0;h<this.animations.length;h++){let u=this.animations[h];i.animations.push(s(t.animations,u))}}if(e){let h=a(t.geometries),u=a(t.materials),l=a(t.textures),m=a(t.images),S=a(t.shapes),A=a(t.skeletons),I=a(t.animations),L=a(t.nodes);h.length>0&&(n.geometries=h),u.length>0&&(n.materials=u),l.length>0&&(n.textures=l),m.length>0&&(n.images=m),S.length>0&&(n.shapes=S),A.length>0&&(n.skeletons=A),I.length>0&&(n.animations=I),L.length>0&&(n.nodes=L)}return n.object=i,n;function a(h){let u=[];for(let l in h){let m=h[l];delete m.metadata,u.push(m)}return u}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};Be.DEFAULT_UP=new Z(0,1,0);Be.DEFAULT_MATRIX_AUTO_UPDATE=!0;Be.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ye=new Z,Ue=new Z,ps=new Z,Fe=new Z,Sn=new Z,wn=new Z,Cr=new Z,ms=new Z,gs=new Z,xs=new Z,bs=new Ae,vs=new Ae,_s=new Ae,qe=class r{constructor(t=new Z,e=new Z,n=new Z){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),ye.subVectors(t,e),i.cross(ye);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){ye.subVectors(i,e),Ue.subVectors(n,e),ps.subVectors(t,e);let a=ye.dot(ye),h=ye.dot(Ue),u=ye.dot(ps),l=Ue.dot(Ue),m=Ue.dot(ps),S=a*l-h*h;if(S===0)return s.set(0,0,0),null;let A=1/S,I=(l*u-h*m)*A,L=(a*m-h*u)*A;return s.set(1-I-L,L,I)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Fe)===null?!1:Fe.x>=0&&Fe.y>=0&&Fe.x+Fe.y<=1}static getInterpolation(t,e,n,i,s,a,h,u){return this.getBarycoord(t,e,n,i,Fe)===null?(u.x=0,u.y=0,"z"in u&&(u.z=0),"w"in u&&(u.w=0),null):(u.setScalar(0),u.addScaledVector(s,Fe.x),u.addScaledVector(a,Fe.y),u.addScaledVector(h,Fe.z),u)}static getInterpolatedAttribute(t,e,n,i,s,a){return bs.setScalar(0),vs.setScalar(0),_s.setScalar(0),bs.fromBufferAttribute(t,e),vs.fromBufferAttribute(t,n),_s.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(bs,s.x),a.addScaledVector(vs,s.y),a.addScaledVector(_s,s.z),a}static isFrontFacing(t,e,n,i){return ye.subVectors(n,e),Ue.subVectors(t,e),ye.cross(Ue).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ye.subVectors(this.c,this.b),Ue.subVectors(this.a,this.b),ye.cross(Ue).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return r.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return r.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return r.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return r.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return r.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,s=this.c,a,h;Sn.subVectors(i,n),wn.subVectors(s,n),ms.subVectors(t,n);let u=Sn.dot(ms),l=wn.dot(ms);if(u<=0&&l<=0)return e.copy(n);gs.subVectors(t,i);let m=Sn.dot(gs),S=wn.dot(gs);if(m>=0&&S<=m)return e.copy(i);let A=u*S-m*l;if(A<=0&&u>=0&&m<=0)return a=u/(u-m),e.copy(n).addScaledVector(Sn,a);xs.subVectors(t,s);let I=Sn.dot(xs),L=wn.dot(xs);if(L>=0&&I<=L)return e.copy(s);let M=I*l-u*L;if(M<=0&&l>=0&&L<=0)return h=l/(l-L),e.copy(n).addScaledVector(wn,h);let E=m*L-I*S;if(E<=0&&S-m>=0&&I-L>=0)return Cr.subVectors(s,i),h=(S-m)/(S-m+(I-L)),e.copy(i).addScaledVector(Cr,h);let x=1/(E+M+A);return a=M*x,h=A*x,e.copy(n).addScaledVector(Sn,a).addScaledVector(wn,h)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Fr={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Xe={h:0,s:0,l:0},fi={h:0,s:0,l:0};function ys(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}var Lt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=xe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ge.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=ge.workingColorSpace){return this.r=t,this.g=e,this.b=n,ge.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=ge.workingColorSpace){if(t=Ma(t,1),e=wt(e,0,1),n=wt(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,a=2*n-s;this.r=ys(a,s,t+1/3),this.g=ys(a,s,t),this.b=ys(a,s,t-1/3)}return ge.colorSpaceToWorking(this,i),this}setStyle(t,e=xe){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,a=i[1],h=i[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=i[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=xe){let n=Fr[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ke(t.r),this.g=ke(t.g),this.b=ke(t.b),this}copyLinearToSRGB(t){return this.r=En(t.r),this.g=En(t.g),this.b=En(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=xe){return ge.workingToColorSpace(ne.copy(this),t),Math.round(wt(ne.r*255,0,255))*65536+Math.round(wt(ne.g*255,0,255))*256+Math.round(wt(ne.b*255,0,255))}getHexString(t=xe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ge.workingColorSpace){ge.workingToColorSpace(ne.copy(this),e);let n=ne.r,i=ne.g,s=ne.b,a=Math.max(n,i,s),h=Math.min(n,i,s),u,l,m=(h+a)/2;if(h===a)u=0,l=0;else{let S=a-h;switch(l=m<=.5?S/(a+h):S/(2-a-h),a){case n:u=(i-s)/S+(i<s?6:0);break;case i:u=(s-n)/S+2;break;case s:u=(n-i)/S+4;break}u/=6}return t.h=u,t.s=l,t.l=m,t}getRGB(t,e=ge.workingColorSpace){return ge.workingToColorSpace(ne.copy(this),e),t.r=ne.r,t.g=ne.g,t.b=ne.b,t}getStyle(t=xe){ge.workingToColorSpace(ne.copy(this),t);let e=ne.r,n=ne.g,i=ne.b;return t!==xe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Xe),this.setHSL(Xe.h+t,Xe.s+e,Xe.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Xe),t.getHSL(fi);let n=is(Xe.h,fi.h,e),i=is(Xe.s,fi.s,e),s=is(Xe.l,fi.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ne=new Lt;Lt.NAMES=Fr;var La=0,Di=class extends on{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:La++}),this.uuid=Ye(),this.name="",this.type="Material",this.blending=ws,this.side=Si,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=As,this.blendDst=Es,this.blendEquation=Ts,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Lt(0,0,0),this.blendAlpha=0,this.depthFunc=Hn,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ns,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=an,this.stencilZFail=an,this.stencilZPass=an,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ws&&(n.blending=this.blending),this.side!==Si&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==As&&(n.blendSrc=this.blendSrc),this.blendDst!==Es&&(n.blendDst=this.blendDst),this.blendEquation!==Ts&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Hn&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ns&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==an&&(n.stencilFail=this.stencilFail),this.stencilZFail!==an&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==an&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let a=[];for(let h in s){let u=s[h];delete u.metadata,a.push(u)}return a}if(e){let s=i(t.textures),a=i(t.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Rn=class extends Di{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ke,this.combine=Lr,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Wt=new Z,ui=new qt,Na=0,ie=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Na++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ei,this.updateRanges=[],this.gpuType=Nr,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ui.fromBufferAttribute(this,e),ui.applyMatrix3(t),this.setXY(e,ui.x,ui.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Wt.fromBufferAttribute(this,e),Wt.applyMatrix3(t),this.setXYZ(e,Wt.x,Wt.y,Wt.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Wt.fromBufferAttribute(this,e),Wt.applyMatrix4(t),this.setXYZ(e,Wt.x,Wt.y,Wt.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Wt.fromBufferAttribute(this,e),Wt.applyNormalMatrix(t),this.setXYZ(e,Wt.x,Wt.y,Wt.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Wt.fromBufferAttribute(this,e),Wt.transformDirection(t),this.setXYZ(e,Wt.x,Wt.y,Wt.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Te(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Dt(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Te(e,this.array)),e}setX(t,e){return this.normalized&&(e=Dt(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Te(e,this.array)),e}setY(t,e){return this.normalized&&(e=Dt(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Te(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Dt(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Te(e,this.array)),e}setW(t,e){return this.normalized&&(e=Dt(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Dt(e,this.array),n=Dt(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=Dt(e,this.array),n=Dt(n,this.array),i=Dt(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=Dt(e,this.array),n=Dt(n,this.array),i=Dt(i,this.array),s=Dt(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ei&&(t.usage=this.usage),t}};var Li=class extends ie{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ni=class extends ie{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ui=class extends ie{constructor(t,e,n){super(new Float32Array(t),e,n)}},Ua=0,me=new Me,Ms=new Be,Tn=new Z,ue=new Ee,Vn=new Ee,Zt=new Z,hn=class r extends on{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ua++}),this.uuid=Ye(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ur(t)?Ni:Li)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Mt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return me.makeRotationFromQuaternion(t),this.applyMatrix4(me),this}rotateX(t){return me.makeRotationX(t),this.applyMatrix4(me),this}rotateY(t){return me.makeRotationY(t),this.applyMatrix4(me),this}rotateZ(t){return me.makeRotationZ(t),this.applyMatrix4(me),this}translate(t,e,n){return me.makeTranslation(t,e,n),this.applyMatrix4(me),this}scale(t,e,n){return me.makeScale(t,e,n),this.applyMatrix4(me),this}lookAt(t){return Ms.lookAt(t),Ms.updateMatrix(),this.applyMatrix4(Ms.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Tn).negate(),this.translate(Tn.x,Tn.y,Tn.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,s=t.length;i<s;i++){let a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ui(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ee);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Z(-1/0,-1/0,-1/0),new Z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let s=e[n];ue.setFromBufferAttribute(s),this.morphTargetsRelative?(Zt.addVectors(this.boundingBox.min,ue.min),this.boundingBox.expandByPoint(Zt),Zt.addVectors(this.boundingBox.max,ue.max),this.boundingBox.expandByPoint(Zt)):(this.boundingBox.expandByPoint(ue.min),this.boundingBox.expandByPoint(ue.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ln);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Z,1/0);return}if(t){let n=this.boundingSphere.center;if(ue.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){let h=e[s];Vn.setFromBufferAttribute(h),this.morphTargetsRelative?(Zt.addVectors(ue.min,Vn.min),ue.expandByPoint(Zt),Zt.addVectors(ue.max,Vn.max),ue.expandByPoint(Zt)):(ue.expandByPoint(Vn.min),ue.expandByPoint(Vn.max))}ue.getCenter(n);let i=0;for(let s=0,a=t.count;s<a;s++)Zt.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(Zt));if(e)for(let s=0,a=e.length;s<a;s++){let h=e[s],u=this.morphTargetsRelative;for(let l=0,m=h.count;l<m;l++)Zt.fromBufferAttribute(h,l),u&&(Tn.fromBufferAttribute(t,l),Zt.add(Tn)),i=Math.max(i,n.distanceToSquared(Zt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ie(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),h=[],u=[];for(let g=0;g<n.count;g++)h[g]=new Z,u[g]=new Z;let l=new Z,m=new Z,S=new Z,A=new qt,I=new qt,L=new qt,M=new Z,E=new Z;function x(g,y,v){l.fromBufferAttribute(n,g),m.fromBufferAttribute(n,y),S.fromBufferAttribute(n,v),A.fromBufferAttribute(s,g),I.fromBufferAttribute(s,y),L.fromBufferAttribute(s,v),m.sub(l),S.sub(l),I.sub(A),L.sub(A);let w=1/(I.x*L.y-L.x*I.y);isFinite(w)&&(M.copy(m).multiplyScalar(L.y).addScaledVector(S,-I.y).multiplyScalar(w),E.copy(S).multiplyScalar(I.x).addScaledVector(m,-L.x).multiplyScalar(w),h[g].add(M),h[y].add(M),h[v].add(M),u[g].add(E),u[y].add(E),u[v].add(E))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let g=0,y=_.length;g<y;++g){let v=_[g],w=v.start,p=v.count;for(let T=w,R=w+p;T<R;T+=3)x(t.getX(T+0),t.getX(T+1),t.getX(T+2))}let C=new Z,d=new Z,o=new Z,c=new Z;function f(g){o.fromBufferAttribute(i,g),c.copy(o);let y=h[g];C.copy(y),C.sub(o.multiplyScalar(o.dot(y))).normalize(),d.crossVectors(c,y);let w=d.dot(u[g])<0?-1:1;a.setXYZW(g,C.x,C.y,C.z,w)}for(let g=0,y=_.length;g<y;++g){let v=_[g],w=v.start,p=v.count;for(let T=w,R=w+p;T<R;T+=3)f(t.getX(T+0)),f(t.getX(T+1)),f(t.getX(T+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ie(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let A=0,I=n.count;A<I;A++)n.setXYZ(A,0,0,0);let i=new Z,s=new Z,a=new Z,h=new Z,u=new Z,l=new Z,m=new Z,S=new Z;if(t)for(let A=0,I=t.count;A<I;A+=3){let L=t.getX(A+0),M=t.getX(A+1),E=t.getX(A+2);i.fromBufferAttribute(e,L),s.fromBufferAttribute(e,M),a.fromBufferAttribute(e,E),m.subVectors(a,s),S.subVectors(i,s),m.cross(S),h.fromBufferAttribute(n,L),u.fromBufferAttribute(n,M),l.fromBufferAttribute(n,E),h.add(m),u.add(m),l.add(m),n.setXYZ(L,h.x,h.y,h.z),n.setXYZ(M,u.x,u.y,u.z),n.setXYZ(E,l.x,l.y,l.z)}else for(let A=0,I=e.count;A<I;A+=3)i.fromBufferAttribute(e,A+0),s.fromBufferAttribute(e,A+1),a.fromBufferAttribute(e,A+2),m.subVectors(a,s),S.subVectors(i,s),m.cross(S),n.setXYZ(A+0,m.x,m.y,m.z),n.setXYZ(A+1,m.x,m.y,m.z),n.setXYZ(A+2,m.x,m.y,m.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Zt.fromBufferAttribute(t,e),Zt.normalize(),t.setXYZ(e,Zt.x,Zt.y,Zt.z)}toNonIndexed(){function t(h,u){let l=h.array,m=h.itemSize,S=h.normalized,A=new l.constructor(u.length*m),I=0,L=0;for(let M=0,E=u.length;M<E;M++){h.isInterleavedBufferAttribute?I=u[M]*h.data.stride+h.offset:I=u[M]*m;for(let x=0;x<m;x++)A[L++]=l[I++]}return new ie(A,m,S)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new r,n=this.index.array,i=this.attributes;for(let h in i){let u=i[h],l=t(u,n);e.setAttribute(h,l)}let s=this.morphAttributes;for(let h in s){let u=[],l=s[h];for(let m=0,S=l.length;m<S;m++){let A=l[m],I=t(A,n);u.push(I)}e.morphAttributes[h]=u}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let h=0,u=a.length;h<u;h++){let l=a[h];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let u=this.parameters;for(let l in u)u[l]!==void 0&&(t[l]=u[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let u in n){let l=n[u];t.data.attributes[u]=l.toJSON(t.data)}let i={},s=!1;for(let u in this.morphAttributes){let l=this.morphAttributes[u],m=[];for(let S=0,A=l.length;S<A;S++){let I=l[S];m.push(I.toJSON(t.data))}m.length>0&&(i[u]=m,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let h=this.boundingSphere;return h!==null&&(t.data.boundingSphere=h.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let l in i){let m=i[l];this.setAttribute(l,m.clone(e))}let s=t.morphAttributes;for(let l in s){let m=[],S=s[l];for(let A=0,I=S.length;A<I;A++)m.push(S[A].clone(e));this.morphAttributes[l]=m}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,m=a.length;l<m;l++){let S=a[l];this.addGroup(S.start,S.count,S.materialIndex)}let h=t.boundingBox;h!==null&&(this.boundingBox=h.clone());let u=t.boundingSphere;return u!==null&&(this.boundingSphere=u.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pr=new Me,rn=new Pi,di=new ln,Ir=new Z,pi=new Z,mi=new Z,gi=new Z,Ss=new Z,xi=new Z,Dr=new Z,bi=new Z,Cn=class extends Be{constructor(t=new hn,e=new Rn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){let h=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=s}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let h=this.morphTargetInfluences;if(s&&h){xi.set(0,0,0);for(let u=0,l=s.length;u<l;u++){let m=h[u],S=s[u];m!==0&&(Ss.fromBufferAttribute(S,t),a?xi.addScaledVector(Ss,m):xi.addScaledVector(Ss.sub(e),m))}e.add(xi)}return e}raycast(t,e){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),di.copy(n.boundingSphere),di.applyMatrix4(s),rn.copy(t.ray).recast(t.near),!(di.containsPoint(rn.origin)===!1&&(rn.intersectSphere(di,Ir)===null||rn.origin.distanceToSquared(Ir)>(t.far-t.near)**2))&&(Pr.copy(s).invert(),rn.copy(t.ray).applyMatrix4(Pr),!(n.boundingBox!==null&&rn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,rn)))}_computeIntersections(t,e,n){let i,s=this.geometry,a=this.material,h=s.index,u=s.attributes.position,l=s.attributes.uv,m=s.attributes.uv1,S=s.attributes.normal,A=s.groups,I=s.drawRange;if(h!==null)if(Array.isArray(a))for(let L=0,M=A.length;L<M;L++){let E=A[L],x=a[E.materialIndex],_=Math.max(E.start,I.start),C=Math.min(h.count,Math.min(E.start+E.count,I.start+I.count));for(let d=_,o=C;d<o;d+=3){let c=h.getX(d),f=h.getX(d+1),g=h.getX(d+2);i=vi(this,x,t,n,l,m,S,c,f,g),i&&(i.faceIndex=Math.floor(d/3),i.face.materialIndex=E.materialIndex,e.push(i))}}else{let L=Math.max(0,I.start),M=Math.min(h.count,I.start+I.count);for(let E=L,x=M;E<x;E+=3){let _=h.getX(E),C=h.getX(E+1),d=h.getX(E+2);i=vi(this,a,t,n,l,m,S,_,C,d),i&&(i.faceIndex=Math.floor(E/3),e.push(i))}}else if(u!==void 0)if(Array.isArray(a))for(let L=0,M=A.length;L<M;L++){let E=A[L],x=a[E.materialIndex],_=Math.max(E.start,I.start),C=Math.min(u.count,Math.min(E.start+E.count,I.start+I.count));for(let d=_,o=C;d<o;d+=3){let c=d,f=d+1,g=d+2;i=vi(this,x,t,n,l,m,S,c,f,g),i&&(i.faceIndex=Math.floor(d/3),i.face.materialIndex=E.materialIndex,e.push(i))}}else{let L=Math.max(0,I.start),M=Math.min(u.count,I.start+I.count);for(let E=L,x=M;E<x;E+=3){let _=E,C=E+1,d=E+2;i=vi(this,a,t,n,l,m,S,_,C,d),i&&(i.faceIndex=Math.floor(E/3),e.push(i))}}}};function Fa(r,t,e,n,i,s,a,h){let u;if(t.side===Os?u=n.intersectTriangle(a,s,i,!0,h):u=n.intersectTriangle(i,s,a,t.side===Si,h),u===null)return null;bi.copy(h),bi.applyMatrix4(r.matrixWorld);let l=e.ray.origin.distanceTo(bi);return l<e.near||l>e.far?null:{distance:l,point:bi.clone(),object:r}}function vi(r,t,e,n,i,s,a,h,u,l){r.getVertexPosition(h,pi),r.getVertexPosition(u,mi),r.getVertexPosition(l,gi);let m=Fa(r,t,e,n,pi,mi,gi,Dr);if(m){let S=new Z;qe.getBarycoord(Dr,pi,mi,gi,S),i&&(m.uv=qe.getInterpolatedAttribute(i,h,u,l,S,new qt)),s&&(m.uv1=qe.getInterpolatedAttribute(s,h,u,l,S,new qt)),a&&(m.normal=qe.getInterpolatedAttribute(a,h,u,l,S,new Z),m.normal.dot(n.direction)>0&&m.normal.multiplyScalar(-1));let A={a:h,b:u,c:l,normal:new Z,materialIndex:0};qe.getNormal(pi,mi,gi,A.normal),m.face=A,m.barycoord=S}return m}function kr(r){let t={};for(let e in r){t[e]={};for(let n in r[e]){let i=r[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function re(r){let t={};for(let e=0;e<r.length;e++){let n=kr(r[e]);for(let i in n)t[i]=n[i]}return t}var qn=class extends Be{constructor(){super(),this.isGroup=!0,this.type="Group"}};var Pn=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Ei,this.updateRanges=[],this.version=0,this.uuid=Ye()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,s=this.stride;i<s;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ye()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ye()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},se=new Z,In=class r{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)se.fromBufferAttribute(this,e),se.applyMatrix4(t),this.setXYZ(e,se.x,se.y,se.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)se.fromBufferAttribute(this,e),se.applyNormalMatrix(t),this.setXYZ(e,se.x,se.y,se.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)se.fromBufferAttribute(this,e),se.transformDirection(t),this.setXYZ(e,se.x,se.y,se.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Te(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Dt(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Dt(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Dt(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Dt(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Dt(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Te(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Te(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Te(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Te(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Dt(e,this.array),n=Dt(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Dt(e,this.array),n=Dt(n,this.array),i=Dt(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Dt(e,this.array),n=Dt(n,this.array),i=Dt(i,this.array),s=Dt(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return new ie(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new r(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};function _i(r,t){return!r||r.constructor===t?r:typeof t.BYTES_PER_ELEMENT=="number"?new t(r):Array.prototype.slice.call(r)}function ka(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}var fn=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],s=e[n-1];n:{t:{let a;e:{i:if(!(t<i)){for(let h=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===h)break;if(s=i,i=e[++n],t<i)break t}a=e.length;break e}if(!(t>=s)){let h=e[1];t<h&&(n=2,s=h);for(let u=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===u)break;if(i=s,s=e[--n-1],t>=s)break t}a=n,n=0;break e}break n}for(;n<a;){let h=n+a>>>1;t<e[h]?a=h:n=h+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let a=0;a!==i;++a)e[a]=n[s+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Fi=class extends fn{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Cs,endingEnd:Cs}}intervalChanged_(t,e,n){let i=this.parameterPositions,s=t-2,a=t+1,h=i[s],u=i[a];if(h===void 0)switch(this.getSettings_().endingStart){case Ps:s=t,h=2*e-n;break;case Is:s=i.length-2,h=e+i[s]-i[s+1];break;default:s=t,h=n}if(u===void 0)switch(this.getSettings_().endingEnd){case Ps:a=t,u=2*n-e;break;case Is:a=1,u=n+i[1]-i[0];break;default:a=t-1,u=e}let l=(n-e)*.5,m=this.valueSize;this._weightPrev=l/(e-h),this._weightNext=l/(u-n),this._offsetPrev=s*m,this._offsetNext=a*m}interpolate_(t,e,n,i){let s=this.resultBuffer,a=this.sampleValues,h=this.valueSize,u=t*h,l=u-h,m=this._offsetPrev,S=this._offsetNext,A=this._weightPrev,I=this._weightNext,L=(n-e)/(i-e),M=L*L,E=M*L,x=-A*E+2*A*M-A*L,_=(1+A)*E+(-1.5-2*A)*M+(-.5+A)*L+1,C=(-1-I)*E+(1.5+I)*M+.5*L,d=I*E-I*M;for(let o=0;o!==h;++o)s[o]=x*a[m+o]+_*a[l+o]+C*a[u+o]+d*a[S+o];return s}},ki=class extends fn{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,a=this.sampleValues,h=this.valueSize,u=t*h,l=u-h,m=(n-e)/(i-e),S=1-m;for(let A=0;A!==h;++A)s[A]=a[l+A]*S+a[u+A]*m;return s}},Bi=class extends fn{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},de=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=_i(e,this.TimeBufferType),this.values=_i(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:_i(t.times,Array),values:_i(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Bi(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ki(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Fi(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Wn:e=this.InterpolantFactoryMethodDiscrete;break;case Ai:e=this.InterpolantFactoryMethodLinear;break;case yi:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Wn;case this.InterpolantFactoryMethodLinear:return Ai;case this.InterpolantFactoryMethodSmooth:return yi}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,s=0,a=i-1;for(;s!==i&&n[s]<t;)++s;for(;a!==-1&&n[a]>e;)--a;if(++a,s!==0||a!==i){s>=a&&(a=Math.max(a,1),s=a-1);let h=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*h,a*h)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let h=0;h!==s;h++){let u=n[h];if(typeof u=="number"&&isNaN(u)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,h,u),t=!1;break}if(a!==null&&a>u){console.error("THREE.KeyframeTrack: Out of order keys.",this,h,u,a),t=!1;break}a=u}if(i!==void 0&&ka(i))for(let h=0,u=i.length;h!==u;++h){let l=i[h];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,h,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===yi,s=t.length-1,a=1;for(let h=1;h<s;++h){let u=!1,l=t[h],m=t[h+1];if(l!==m&&(h!==1||l!==t[0]))if(i)u=!0;else{let S=h*n,A=S-n,I=S+n;for(let L=0;L!==n;++L){let M=e[S+L];if(M!==e[A+L]||M!==e[I+L]){u=!0;break}}}if(u){if(h!==a){t[a]=t[h];let S=h*n,A=a*n;for(let I=0;I!==n;++I)e[A+I]=e[S+I]}++a}}if(s>0){t[a]=t[s];for(let h=s*n,u=a*n,l=0;l!==n;++l)e[u+l]=e[h+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};de.prototype.ValueTypeName="";de.prototype.TimeBufferType=Float32Array;de.prototype.ValueBufferType=Float32Array;de.prototype.DefaultInterpolation=Ai;var Ze=class extends de{constructor(t,e,n){super(t,e,n)}};Ze.prototype.ValueTypeName="bool";Ze.prototype.ValueBufferType=Array;Ze.prototype.DefaultInterpolation=Wn;Ze.prototype.InterpolantFactoryMethodLinear=void 0;Ze.prototype.InterpolantFactoryMethodSmooth=void 0;var Oi=class extends de{constructor(t,e,n,i){super(t,e,n,i)}};Oi.prototype.ValueTypeName="color";var zi=class extends de{constructor(t,e,n,i){super(t,e,n,i)}};zi.prototype.ValueTypeName="number";var Vi=class extends fn{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,a=this.sampleValues,h=this.valueSize,u=(n-e)/(i-e),l=t*h;for(let m=l+h;l!==m;l+=4)Se.slerpFlat(s,0,a,l-h,a,l,u);return s}},Yn=class extends de{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new Vi(this.times,this.values,this.getValueSize(),t)}};Yn.prototype.ValueTypeName="quaternion";Yn.prototype.InterpolantFactoryMethodSmooth=void 0;var $e=class extends de{constructor(t,e,n){super(t,e,n)}};$e.prototype.ValueTypeName="string";$e.prototype.ValueBufferType=Array;$e.prototype.DefaultInterpolation=Wn;$e.prototype.InterpolantFactoryMethodLinear=void 0;$e.prototype.InterpolantFactoryMethodSmooth=void 0;var Gi=class extends de{constructor(t,e,n,i){super(t,e,n,i)}};Gi.prototype.ValueTypeName="vector";var Hi=class{constructor(t,e,n){let i=this,s=!1,a=0,h=0,u,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(m){h++,s===!1&&i.onStart!==void 0&&i.onStart(m,a,h),s=!0},this.itemEnd=function(m){a++,i.onProgress!==void 0&&i.onProgress(m,a,h),a===h&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(m){i.onError!==void 0&&i.onError(m)},this.resolveURL=function(m){return u?u(m):m},this.setURLModifier=function(m){return u=m,this},this.addHandler=function(m,S){return l.push(m,S),this},this.removeHandler=function(m){let S=l.indexOf(m);return S!==-1&&l.splice(S,2),this},this.getHandler=function(m){for(let S=0,A=l.length;S<A;S+=2){let I=l[S],L=l[S+1];if(I.global&&(I.lastIndex=0),I.test(m))return L}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Br=new Hi,Wi=class{constructor(t){this.manager=t!==void 0?t:Br,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Wi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Js="\\[\\]\\.:\\/",Ba=new RegExp("["+Js+"]","g"),js="[^"+Js+"]",Oa="[^"+Js.replace("\\.","")+"]",za=/((?:WC+[\/:])*)/.source.replace("WC",js),Va=/(WCOD+)?/.source.replace("WCOD",Oa),Ga=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",js),Ha=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",js),Wa=new RegExp("^"+za+Va+Ga+Ha+"$"),Xa=["material","materials","bones","map"],Bs=class{constructor(t,e,n){let i=n||Ot.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ot=class r{constructor(t,e,n){this.path=e,this.parsedPath=n||r.parseTrackName(e),this.node=r.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new r.Composite(t,e,n):new r(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Ba,"")}static parseTrackName(t){let e=Wa.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);Xa.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let a=0;a<s.length;a++){let h=s[a];if(h.name===e||h.uuid===e)return h;let u=n(h.children);if(u)return u}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,s=e.propertyIndex;if(t||(t=r.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let m=0;m<t.length;m++)if(t[m].name===l){l=m;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[i];if(a===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",t);return}let h=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?h=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(h=this.Versioning.MatrixWorldNeedsUpdate);let u=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}u=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(u=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(u=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[u],this.setValue=this.SetterByBindingTypeAndVersioning[u][h]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ot.Composite=Bs;Ot.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ot.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ot.prototype.GetterByBindingType=[Ot.prototype._getValue_direct,Ot.prototype._getValue_array,Ot.prototype._getValue_arrayElement,Ot.prototype._getValue_toArray];Ot.prototype.SetterByBindingTypeAndVersioning=[[Ot.prototype._setValue_direct,Ot.prototype._setValue_direct_setNeedsUpdate,Ot.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_array,Ot.prototype._setValue_array_setNeedsUpdate,Ot.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_arrayElement,Ot.prototype._setValue_arrayElement_setNeedsUpdate,Ot.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_fromArray,Ot.prototype._setValue_fromArray_setNeedsUpdate,Ot.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var s1=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");var Qa=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,to=`#ifdef USE_ALPHAHASH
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
#endif`,eo=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,no=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,io=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,so=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ro=`#ifdef USE_AOMAP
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
#endif`,ao=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,oo=`#ifdef USE_BATCHING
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
#endif`,co=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,lo=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ho=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,fo=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,uo=`#ifdef USE_IRIDESCENCE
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
#endif`,po=`#ifdef USE_BUMPMAP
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
#endif`,mo=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,go=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,xo=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,bo=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,vo=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,_o=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,yo=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Mo=`#if defined( USE_COLOR_ALPHA )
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
#endif`,So=`#define PI 3.141592653589793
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
} // validated`,wo=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,To=`vec3 transformedNormal = objectNormal;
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
#endif`,Ao=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Eo=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ro=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Co=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Po="gl_FragColor = linearToOutputTexel( gl_FragColor );",Io=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Do=`#ifdef USE_ENVMAP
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
#endif`,Lo=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,No=`#ifdef USE_ENVMAP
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
#endif`,Uo=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Fo=`#ifdef USE_ENVMAP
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
#endif`,ko=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Bo=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Oo=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,zo=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Vo=`#ifdef USE_GRADIENTMAP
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
}`,Go=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ho=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Wo=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Xo=`uniform bool receiveShadow;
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
#endif`,qo=`#ifdef USE_ENVMAP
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
#endif`,Yo=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ko=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Zo=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,$o=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Jo=`PhysicalMaterial material;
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
#endif`,jo=`struct PhysicalMaterial {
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
}`,Qo=`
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
#endif`,tc=`#if defined( RE_IndirectDiffuse )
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
#endif`,ec=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,nc=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ic=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sc=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rc=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ac=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,oc=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,cc=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,lc=`#if defined( USE_POINTS_UV )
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
#endif`,hc=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,fc=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,uc=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,dc=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,pc=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mc=`#ifdef USE_MORPHTARGETS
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
#endif`,gc=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xc=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,bc=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,vc=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_c=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yc=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Mc=`#ifdef USE_NORMALMAP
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
#endif`,Sc=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,wc=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Tc=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ac=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ec=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Rc=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Cc=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Pc=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ic=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Dc=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Lc=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Nc=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Uc=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Fc=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,kc=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Bc=`float getShadowMask() {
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
}`,Oc=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,zc=`#ifdef USE_SKINNING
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
#endif`,Vc=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Gc=`#ifdef USE_SKINNING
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
#endif`,Hc=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Wc=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Xc=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,qc=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Yc=`#ifdef USE_TRANSMISSION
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
#endif`,Kc=`#ifdef USE_TRANSMISSION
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
#endif`,Zc=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$c=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jc=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jc=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Qc=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,tl=`uniform sampler2D t2D;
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
}`,el=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,nl=`#ifdef ENVMAP_TYPE_CUBE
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
}`,il=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sl=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rl=`#include <common>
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
}`,al=`#if DEPTH_PACKING == 3200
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
}`,ol=`#define DISTANCE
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
}`,cl=`#define DISTANCE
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
}`,ll=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,hl=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fl=`uniform float scale;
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
}`,ul=`uniform vec3 diffuse;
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
}`,dl=`#include <common>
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
}`,pl=`uniform vec3 diffuse;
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
}`,ml=`#define LAMBERT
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
}`,gl=`#define LAMBERT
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
}`,xl=`#define MATCAP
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
}`,bl=`#define MATCAP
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
}`,vl=`#define NORMAL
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
}`,_l=`#define NORMAL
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
}`,yl=`#define PHONG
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
}`,Ml=`#define PHONG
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
}`,Sl=`#define STANDARD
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
}`,wl=`#define STANDARD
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
}`,Tl=`#define TOON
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
}`,Al=`#define TOON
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
}`,El=`uniform float size;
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
}`,Rl=`uniform vec3 diffuse;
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
}`,Cl=`#include <common>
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
}`,Pl=`uniform vec3 color;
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
}`,Il=`uniform float rotation;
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
}`,Dl=`uniform vec3 diffuse;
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
}`,St={alphahash_fragment:Qa,alphahash_pars_fragment:to,alphamap_fragment:eo,alphamap_pars_fragment:no,alphatest_fragment:io,alphatest_pars_fragment:so,aomap_fragment:ro,aomap_pars_fragment:ao,batching_pars_vertex:oo,batching_vertex:co,begin_vertex:lo,beginnormal_vertex:ho,bsdfs:fo,iridescence_fragment:uo,bumpmap_pars_fragment:po,clipping_planes_fragment:mo,clipping_planes_pars_fragment:go,clipping_planes_pars_vertex:xo,clipping_planes_vertex:bo,color_fragment:vo,color_pars_fragment:_o,color_pars_vertex:yo,color_vertex:Mo,common:So,cube_uv_reflection_fragment:wo,defaultnormal_vertex:To,displacementmap_pars_vertex:Ao,displacementmap_vertex:Eo,emissivemap_fragment:Ro,emissivemap_pars_fragment:Co,colorspace_fragment:Po,colorspace_pars_fragment:Io,envmap_fragment:Do,envmap_common_pars_fragment:Lo,envmap_pars_fragment:No,envmap_pars_vertex:Uo,envmap_physical_pars_fragment:qo,envmap_vertex:Fo,fog_vertex:ko,fog_pars_vertex:Bo,fog_fragment:Oo,fog_pars_fragment:zo,gradientmap_pars_fragment:Vo,lightmap_pars_fragment:Go,lights_lambert_fragment:Ho,lights_lambert_pars_fragment:Wo,lights_pars_begin:Xo,lights_toon_fragment:Yo,lights_toon_pars_fragment:Ko,lights_phong_fragment:Zo,lights_phong_pars_fragment:$o,lights_physical_fragment:Jo,lights_physical_pars_fragment:jo,lights_fragment_begin:Qo,lights_fragment_maps:tc,lights_fragment_end:ec,logdepthbuf_fragment:nc,logdepthbuf_pars_fragment:ic,logdepthbuf_pars_vertex:sc,logdepthbuf_vertex:rc,map_fragment:ac,map_pars_fragment:oc,map_particle_fragment:cc,map_particle_pars_fragment:lc,metalnessmap_fragment:hc,metalnessmap_pars_fragment:fc,morphinstance_vertex:uc,morphcolor_vertex:dc,morphnormal_vertex:pc,morphtarget_pars_vertex:mc,morphtarget_vertex:gc,normal_fragment_begin:xc,normal_fragment_maps:bc,normal_pars_fragment:vc,normal_pars_vertex:_c,normal_vertex:yc,normalmap_pars_fragment:Mc,clearcoat_normal_fragment_begin:Sc,clearcoat_normal_fragment_maps:wc,clearcoat_pars_fragment:Tc,iridescence_pars_fragment:Ac,opaque_fragment:Ec,packing:Rc,premultiplied_alpha_fragment:Cc,project_vertex:Pc,dithering_fragment:Ic,dithering_pars_fragment:Dc,roughnessmap_fragment:Lc,roughnessmap_pars_fragment:Nc,shadowmap_pars_fragment:Uc,shadowmap_pars_vertex:Fc,shadowmap_vertex:kc,shadowmask_pars_fragment:Bc,skinbase_vertex:Oc,skinning_pars_vertex:zc,skinning_vertex:Vc,skinnormal_vertex:Gc,specularmap_fragment:Hc,specularmap_pars_fragment:Wc,tonemapping_fragment:Xc,tonemapping_pars_fragment:qc,transmission_fragment:Yc,transmission_pars_fragment:Kc,uv_pars_fragment:Zc,uv_pars_vertex:$c,uv_vertex:Jc,worldpos_vertex:jc,background_vert:Qc,background_frag:tl,backgroundCube_vert:el,backgroundCube_frag:nl,cube_vert:il,cube_frag:sl,depth_vert:rl,depth_frag:al,distanceRGBA_vert:ol,distanceRGBA_frag:cl,equirect_vert:ll,equirect_frag:hl,linedashed_vert:fl,linedashed_frag:ul,meshbasic_vert:dl,meshbasic_frag:pl,meshlambert_vert:ml,meshlambert_frag:gl,meshmatcap_vert:xl,meshmatcap_frag:bl,meshnormal_vert:vl,meshnormal_frag:_l,meshphong_vert:yl,meshphong_frag:Ml,meshphysical_vert:Sl,meshphysical_frag:wl,meshtoon_vert:Tl,meshtoon_frag:Al,points_vert:El,points_frag:Rl,shadow_vert:Cl,shadow_frag:Pl,sprite_vert:Il,sprite_frag:Dl},lt={common:{diffuse:{value:new Lt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Mt},alphaMap:{value:null},alphaMapTransform:{value:new Mt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Mt}},envmap:{envMap:{value:null},envMapRotation:{value:new Mt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Mt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Mt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Mt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Mt},normalScale:{value:new qt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Mt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Mt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Mt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Mt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Lt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Lt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Mt},alphaTest:{value:0},uvTransform:{value:new Mt}},sprite:{diffuse:{value:new Lt(16777215)},opacity:{value:1},center:{value:new qt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Mt},alphaMap:{value:null},alphaMapTransform:{value:new Mt},alphaTest:{value:0}}},Or={basic:{uniforms:re([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.fog]),vertexShader:St.meshbasic_vert,fragmentShader:St.meshbasic_frag},lambert:{uniforms:re([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,lt.lights,{emissive:{value:new Lt(0)}}]),vertexShader:St.meshlambert_vert,fragmentShader:St.meshlambert_frag},phong:{uniforms:re([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,lt.lights,{emissive:{value:new Lt(0)},specular:{value:new Lt(1118481)},shininess:{value:30}}]),vertexShader:St.meshphong_vert,fragmentShader:St.meshphong_frag},standard:{uniforms:re([lt.common,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.roughnessmap,lt.metalnessmap,lt.fog,lt.lights,{emissive:{value:new Lt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:St.meshphysical_vert,fragmentShader:St.meshphysical_frag},toon:{uniforms:re([lt.common,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.gradientmap,lt.fog,lt.lights,{emissive:{value:new Lt(0)}}]),vertexShader:St.meshtoon_vert,fragmentShader:St.meshtoon_frag},matcap:{uniforms:re([lt.common,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,{matcap:{value:null}}]),vertexShader:St.meshmatcap_vert,fragmentShader:St.meshmatcap_frag},points:{uniforms:re([lt.points,lt.fog]),vertexShader:St.points_vert,fragmentShader:St.points_frag},dashed:{uniforms:re([lt.common,lt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:St.linedashed_vert,fragmentShader:St.linedashed_frag},depth:{uniforms:re([lt.common,lt.displacementmap]),vertexShader:St.depth_vert,fragmentShader:St.depth_frag},normal:{uniforms:re([lt.common,lt.bumpmap,lt.normalmap,lt.displacementmap,{opacity:{value:1}}]),vertexShader:St.meshnormal_vert,fragmentShader:St.meshnormal_frag},sprite:{uniforms:re([lt.sprite,lt.fog]),vertexShader:St.sprite_vert,fragmentShader:St.sprite_frag},background:{uniforms:{uvTransform:{value:new Mt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:St.background_vert,fragmentShader:St.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Mt}},vertexShader:St.backgroundCube_vert,fragmentShader:St.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:St.cube_vert,fragmentShader:St.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:St.equirect_vert,fragmentShader:St.equirect_frag},distanceRGBA:{uniforms:re([lt.common,lt.displacementmap,{referencePosition:{value:new Z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:St.distanceRGBA_vert,fragmentShader:St.distanceRGBA_frag},shadow:{uniforms:re([lt.lights,lt.fog,{color:{value:new Lt(0)},opacity:{value:1}}]),vertexShader:St.shadow_vert,fragmentShader:St.shadow_frag}};Or.physical={uniforms:re([Or.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Mt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Mt},clearcoatNormalScale:{value:new qt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Mt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Mt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Mt},sheen:{value:0},sheenColor:{value:new Lt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Mt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Mt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Mt},transmissionSamplerSize:{value:new qt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Mt},attenuationDistance:{value:0},attenuationColor:{value:new Lt(0)},specularColor:{value:new Lt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Mt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Mt},anisotropyVector:{value:new qt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Mt}}]),vertexShader:St.meshphysical_vert,fragmentShader:St.meshphysical_frag};var un=(1+Math.sqrt(5))/2,Dn=1/un,c2=[new Z(-un,Dn,0),new Z(un,Dn,0),new Z(-Dn,0,un),new Z(Dn,0,un),new Z(0,un,-Dn),new Z(0,un,Dn),new Z(-1,1,-1),new Z(1,1,-1),new Z(-1,1,1),new Z(1,1,1)];var l2=new Float32Array(16),h2=new Float32Array(9),f2=new Float32Array(4);var u2={[zs]:Vs,[Gs]:Xs,[Hs]:qs,[Hn]:Ws,[Vs]:zs,[Xs]:Gs,[qs]:Hs,[Ws]:Hn};var ce=(r,t=0,e=1)=>Math.min(e,Math.max(t,r)),Et=(r,t,e)=>r+(t-r)*e;var G=(...r)=>{let t=2166136261;for(let e of r)t=Math.imul(t^Math.round(e*1e3),16777619),t^=t>>>13;return t=Math.imul(t,1540483477),((t^t>>>15)>>>0)/4294967296},le=r=>()=>{r|=0,r=r+1831565813|0;let t=Math.imul(r^r>>>15,1|r);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296};var U={plaster:0,stone:1,wood:2,roof:3,metal:5,cloth:6,glass:7,mirror:7.2,slat:9,awning:10,brick:11,block:12,gilt:13,day:14,fresco:15,floor:16,mural:17,plate:18},he=new Lt,Ll=new Ke,Nl=new Se,Re=new Z,Ul=[1,0,-1,0],Fl=[0,1,0,-1],Ki=class{constructor(t,e=256){this.C=t,this.b=new t(e),this.length=0}room(t){if(this.length+t>this.b.length){let e=this.b;this.b=new this.C(Math.max(e.length*2,this.length+t)),this.b.set(e)}return this.b}push(...t){let e=t.length;if(this.length+e>this.b.length){let s=this.b;this.b=new this.C(Math.max(s.length*2,this.length+e)),this.b.set(s)}let n=this.b,i=this.length;for(let s=0;s<e;s++)n[i++]=t[s];this.length=i}done(){return this.b.slice(0,this.length)}},zr=new Map,Vr=r=>{if(typeof r!="string"){he.set(r);return}let t=zr.get(r);t?(he.r=t[0],he.g=t[1],he.b=t[2]):(he.set(r),zr.set(r,t=[he.r,he.g,he.b]))},Ln=1/0,Qs=r=>{Ln=r},Gr=r=>r>Ln;function Hr(r,t,e){let n=t.length/2,i=2048,s=new Uint32Array(n*2),a=(S,A)=>{let I=S.map(([f,g])=>[new Uint32Array(f.buffer,f.byteOffset,f.length),g]),L=65536,M=L-1,E=new Int32Array(L).fill(-1),x=0,_=[],C=f=>{let g=2166136261;for(let[y,v]of I)for(let w=f*v,p=w+v;w<p;w++)g=Math.imul(g^y[w],16777619),g^=g>>>15;return g},d=(f,g)=>{for(let[y,v]of I)for(let w=0;w<v;w++)if(y[f*v+w]!==y[g*v+w])return!1;return!0},o=-1,c=0;for(let f=0;f<n;f++){if(o>=0&&d(f,o)){s[f*2+A]=c,o=f;continue}let g=C(f)&M;for(;E[g]>=0&&!d(f,_[E[g]]);)g=g+1&M;if(E[g]<0)if(E[g]=x++,_.push(f),x*2>L){L*=2,M=L-1,E=new Int32Array(L).fill(-1);for(let y=0;y<x;y++){let v=C(_[y])&M;for(;E[v]>=0;)v=v+1&M;E[v]=y}c=x-1}else c=E[g];else c=E[g];s[f*2+A]=c,o=f}return _},h=a([[r,4],[t,2]],0),u=a([[e,4]],1),l=new Float32Array(Math.ceil(h.length/(i/2))*i*4),m=new Float32Array(Math.ceil(u.length/i)*i*4);return h.forEach((S,A)=>{for(let I=0;I<4;I++)l[A*8+I]=r[S*4+I];l[A*8+4]=t[S*2],l[A*8+5]=t[S*2+1]}),u.forEach((S,A)=>{for(let I=0;I<4;I++)m[A*4+I]=e[S*4+I]}),{ix:s,tt:l,kk:m}}var Zi=class{constructor(t=0){this.cur=[-9,99,0,null],this.piv=null,this.own=null,this.fresh(t),this.f=[0,0,0,1,0]}fresh(t=0){let e=(n,i)=>new Ki(n,Math.max(256,t*i));this.a=e(Float32Array,2),this.n=e(Float32Array,3),this.c=e(Float32Array,3),this.k=e(Float32Array,4),this.t=e(Float64Array,4),this.p=e(Float64Array,3),this.i=new Ki(Uint32Array,Math.max(256,Math.ceil(t*1.55)))}when(t=-9,e=99,n=0,i=null,s=null){return this.cur=[t,e,n,i],this.piv=s,this}idle(){if(Ln===1/0)return!1;let[t,,e,n]=this.cur;return(e===9?t-(n??0)/30:t)>Ln}at(t,e,n,i,s){this.face(t,e,n,Ul[i%4],Fl[i%4],s)}face(t,e,n,i,s,a){let h=this.f,[u,l]=this.turn(t,n);this.f=[h[0]+u,h[1]+e,h[2]+l,h[3]*i-h[4]*s,h[4]*i+h[3]*s],a(),this.f=h}turn(t,e){let n=this.f[3],i=this.f[4];return[t*n+e*i,-t*i+e*n]}world(t,e,n){let[i,s]=this.turn(t,n);return[i+this.f[0],e+this.f[1],s+this.f[2]]}quad(t,e,n,i,s=[1,1,1,1],a=.5,h=0){let u=this.p.length/3,[l,m,S,A]=this.cur,I=this.f,L=I[1],M=this.piv??this.own??[(t[0][0]+t[2][0])/2,Math.min(t[0][1],t[1][1],t[2][1],t[3][1]),(t[0][2]+t[2][2])/2],[E,x]=this.turn(M[0],M[2]),_=E+I[0],C=M[1]+L,d=x+I[2],o=S+.9*G(_,C,d),c=S===9;Vr(n);let f=c?l-(A??0)/30:l;if(f>Ln)return;let g=I[3],y=I[4],v=Array.isArray(e[0]),w=c?C:A??C,p=Array.isArray(a),T=Array.isArray(h),R=this.t.room(16),P=this.a.room(8),b=this.p.room(12),D=this.n.room(12),F=this.c.room(12),B=this.k.room(16),N=this.t.length,k=this.a.length,z=this.p.length,V=this.k.length,H=this.c.length;for(let K=0;K<4;K++){let j=t[K],O=v?e[K]:e;R[N++]=f,R[N++]=m,R[N++]=w,R[N++]=o,P[k++]=_,P[k++]=d;let q=j[0]*g+j[2]*y,Q=-j[0]*y+j[2]*g,W=O[0]*g+O[2]*y,X=-O[0]*y+O[2]*g,et=Math.hypot(W,O[1],X);et>1e-5?(D[z]=W/et,D[z+1]=O[1]/et,D[z+2]=X/et):(D[z]=0,D[z+1]=1,D[z+2]=0),b[z++]=q+I[0],b[z++]=j[1]+L,b[z++]=Q+I[2],F[H++]=he.r,F[H++]=he.g,F[H++]=he.b,B[V++]=i,B[V++]=s[K],B[V++]=p?a[K]:a,B[V++]=T?h[K]:h}this.t.length=N,this.a.length=k,this.p.length=this.n.length=z,this.c.length=H,this.k.length=V,this.i.push(u,u+1,u+2,u,u+2,u+3)}clay(t,e,n,i,{aux:s=0,flip:a=!1,own:h=[0,0,0],seed:u=.5}={}){let l=this.p.length/3,m=t.p.length/3,[S,A,I,L]=this.cur,M=this.f,E=this.world(...h),x=this.piv?this.world(...this.piv):E,_=I===9,C=I+.9*G(...x);if((_?S-(L??0)/30:S)>Ln)return;let d=[0,0,0],o=[0,0,0],c=[0,0,0],f=.004;Vr(n);for(let y=0;y<m;y++){d[0]=t.p[y*3],d[1]=t.p[y*3+1],d[2]=t.p[y*3+2],e(d,o,0);let[v,w]=this.turn(o[0],o[2]);this.t.push(_?S-(L??0)/30:S,A,_?x[1]:L??x[1],C),this.a.push(x[0],x[2]),this.p.push(v+M[0],o[1]+M[1],w+M[2]),d[0]+=t.n[y*3]*f,d[1]+=t.n[y*3+1]*f,d[2]+=t.n[y*3+2]*f,e(d,c,0);let[p,T]=this.turn(c[0]-o[0],c[2]-o[2]),R=c[1]-o[1],P=Math.hypot(p,R,T)||1;this.n.push(p/P,R/P,T/P),this.c.push(he.r,he.g,he.b),this.k.push(i,t.ao[y],u,s)}let g=t.i;for(let y=0;y<g.length;y+=3)a?this.i.push(l+g[y],l+g[y+2],l+g[y+1]):this.i.push(l+g[y],l+g[y+1],l+g[y+2])}box([t,e,n],[i,s,a],h,u=U.wood,{rot:l,ao:m=1,seed:S,aux:A=0,skip:I=""}={}){if(this.idle())return;let L=l?Nl.setFromEuler(Ll.set(...l)):null,M=(o,c,f)=>(Re.set(o*i/2,c*s/2,f*a/2),L&&Re.applyQuaternion(L),[Re.x+t,Re.y+e,Re.z+n]),E=(o,c,f)=>(Re.set(o,c,f),L&&Re.applyQuaternion(L),[Re.x,Re.y,Re.z]),x=S??G(t,e,n),[_,C]=Array.isArray(m)?m:[m,m],d=[["+z",[[-1,-1,1],[1,-1,1],[1,1,1],[-1,1,1]],[0,0,1]],["-z",[[1,-1,-1],[-1,-1,-1],[-1,1,-1],[1,1,-1]],[0,0,-1]],["+x",[[1,-1,1],[1,-1,-1],[1,1,-1],[1,1,1]],[1,0,0]],["-x",[[-1,-1,-1],[-1,-1,1],[-1,1,1],[-1,1,-1]],[-1,0,0]],["+y",[[-1,1,1],[1,1,1],[1,1,-1],[-1,1,-1]],[0,1,0]],["-y",[[-1,-1,-1],[1,-1,-1],[1,-1,1],[-1,-1,1]],[0,-1,0]]];this.own=[t,e-s/2,n];for(let[o,c,f]of d)I.includes(o)||this.quad(c.map(g=>M(...g)),E(...f),h,u,c.map(g=>g[1]>0?_:C),x,A);this.own=null}rod(t,e,n,i,s=U.metal,a=6,h=1){if(this.idle())return;let u=new Z(...t),l=new Z(...e).sub(u),m=l.length();l.normalize();let S=Math.abs(l.y)>.9?new Z(1,0,0):new Z(0,1,0),A=new Z().crossVectors(l,S).normalize(),I=new Z().crossVectors(l,A),L=G(...t);this.own=t[1]<=e[1]?t:e;for(let M=0;M<a;M++){let E=d=>{let o=d/a*6.2832;return[A.x*Math.cos(o)+I.x*Math.sin(o),A.y*Math.cos(o)+I.y*Math.sin(o),A.z*Math.cos(o)+I.z*Math.sin(o)]},x=E(M),_=E(M+1),C=(d,o)=>[t[0]+d[0]*n+l.x*o,t[1]+d[1]*n+l.y*o,t[2]+d[2]*n+l.z*o];this.quad([C(x,0),C(_,0),C(_,m),C(x,m)],[x,_,_,x],i,s,[h,h,h,h],L)}this.own=null}sheet(t,e,n,i,s,{ao:a=1,seed:h=.5,aux:u=()=>0,paint:l,side:m=1}={}){if(this.idle())return;this.own=t(.5,0);let S=(L,M)=>t(L/e,M/n),A=.001,I=(L,M)=>{let E=L/e,x=M/n,_=t(E+A,x),C=t(E-A,x),d=t(E,x+A),o=t(E,x-A),c=[_[0]-C[0],_[1]-C[1],_[2]-C[2]],f=[d[0]-o[0],d[1]-o[1],d[2]-o[2]];return[(c[1]*f[2]-c[2]*f[1])*m*1e4,(c[2]*f[0]-c[0]*f[2])*m*1e4,(c[0]*f[1]-c[1]*f[0])*m*1e4]};for(let L=0;L<e;L++)for(let M=0;M<n;M++){let E=[[L,M],[L+1,M],[L+1,M+1],[L,M+1]],x=_=>typeof a=="function"?a(..._):a;this.quad(E.map(_=>S(..._)),E.map(_=>I(..._)),l?l(L/e,M/n):i,s,E.map(_=>x([_[0]/e,_[1]/n])),typeof h=="function"?E.map(_=>h(_[0]/e,_[1]/n)):h,E.map(_=>u(_[0]/e,_[1]/n)))}this.own=null}build(t,e=0,n=null,i=null,s=!1){for(let M of["t","a","p","n","c","k","i"])this[M]=this[M].done();let a=new hn,h=new Int8Array(this.n.length/3*4),u=new Uint16Array(this.c.length/3*4);for(let M=0,E=0;M<this.n.length;M+=3,E+=4)for(let x=0;x<3;x++)h[E+x]=Math.round(this.n[M+x]*127),u[E+x]=Math.min(65535,Math.round(this.c[M+x]*65535));a.setAttribute("position",new ie(Float32Array.from(this.p),3)),a.setAttribute("normal",new In(new Pn(h,4),3,0,!0)),a.setAttribute("color",new In(new Pn(u,4),3,0,!0)),a.setAttribute("aK",new ie(this.k,4)),a.setAttribute("aT",new ie(Float32Array.from(this.t),4)),a.setAttribute("aP",new ie(this.a,2));let l=this.p,m=this.i,S=this.t;this.fresh();let A=M=>{let E=a;if(e){E=new hn;for(let d in a.attributes)E.setAttribute(d,a.attributes[d]);let _=new Ee,C=new Z;for(let d of M)_.expandByPoint(C.fromBufferAttribute(a.attributes.position,d));E.boundingBox=_,E.boundingSphere=_.getBoundingSphere(new ln)}E.setIndex(Array.isArray(M)?M:new ie(l.length/3>65535?M:Uint16Array.from(M),1));let x=new Cn(E,t);return x.castShadow=x.receiveShadow=!0,n&&(x.customDepthMaterial=n),x.frustumCulled=!!e,x};if(!e)return A(m);let I=new Map;for(let M=0;M<m.length;M+=3){let E=s?Math.floor((l[m[M]*3]+400)/e)*65536+Math.floor((l[m[M]*3+2]+400)/e)*256+(S[m[M]*4+1]<90?1+Math.floor(S[m[M]*4+1]+2):0)*2+(S[m[M]*4]>0?1:0):i===null?(Math.floor(l[m[M]*3]/e)*64+(l[m[M]*3+2]>0?1:0)+(S[m[M]*4+1]<90?2+2*Math.floor(S[m[M]*4+1]+2):0))*2+([0,1,2].every(x=>Math.abs(l[m[M+x]*3+2])>10.5&&l[m[M+x]*3+1]<15.5)?1:0):Math.floor(l[m[M]*3]/e)*4096+Math.floor((l[m[M]*3+2]+80)/e)*8+(Math.min(l[m[M]*3+1],l[m[M+1]*3+1],l[m[M+2]*3+1])>i?1:0);I.has(E)||I.set(E,[]),I.get(E).push(m[M],m[M+1],m[M+2])}let L=new qn;for(let[M,E]of I){let x=A(E),_=99,C=-9;if(i===null)for(let d of E){let o=S[d*4],c=S[d*4+1];o<_&&(_=o),c>C&&(C=c)}else _=-99,C=99;x.userData.t=[_-.15,C+.7],x.userData.up=i!==null&&(M%8+8)%8===1,L.add(x)}return L}};var tr={stand0:{n:3793,m:23040,p:0,nn:22758,ix:37930},stand1:{n:1295,m:7860,p:84010,nn:91780,ix:96960},woman0:{n:4775,m:28980,p:112680,nn:141330,ix:160430},woman1:{n:1655,m:10080,p:218390,nn:228320,ix:234940},hold0:{n:3573,m:21564,p:255100,nn:276538,ix:290830},hold1:{n:1209,m:7332,p:333958,nn:341212,ix:346048},lie0:{n:3598,m:21828,p:360712,nn:382300,ix:396692},lie1:{n:1443,m:8760,p:440348,nn:449006,ix:454778},herm0:{n:3089,m:18660,p:472298,nn:490832,ix:503188},herm1:{n:1088,m:6612,p:540508,nn:547036,ix:551388},youth0:{n:3426,m:20748,p:564612,nn:585168,ix:598872},youth1:{n:1431,m:8616,p:640368,nn:648954,ix:654678},putto0:{n:3170,m:19086,p:671910,nn:690930,ix:703610},putto1:{n:1268,m:7620,p:741782,nn:749390,ix:754462},busto0:{n:2897,m:17460,p:769702,nn:787084,ix:798672},busto1:{n:972,m:5880,p:833592,nn:839424,ix:843312},bustd0:{n:2371,m:14232,p:855072,nn:869298,ix:878782},bustd1:{n:818,m:4896,p:907246,nn:912154,ix:915426},mask0:{n:2462,m:14760,p:925218,nn:939990,ix:949838},mask1:{n:729,m:4344,p:979358,nn:983732,ix:986648},grin0:{n:2465,m:14904,p:995336,nn:1010126,ix:1019986},grin1:{n:753,m:4560,p:1049794,nn:1054312,ix:1057324},lion0:{n:3616,m:21798,p:1066444,nn:1088140,ix:1102604},lion1:{n:1031,m:6258,p:1146200,nn:1152386,ix:1156510},arms0:{n:4008,m:24192,p:1169026,nn:1193074,ix:1209106},arms1:{n:1048,m:6372,p:1257490,nn:1263778,ix:1267970},trophy0:{n:3098,m:18708,p:1280714,nn:1299302,ix:1311694},trophy1:{n:944,m:5676,p:1349110,nn:1354774,ix:1358550},fruit0:{n:1647,m:9366,p:1369902,nn:1379784,ix:1386372},fruit1:{n:508,m:2754,p:1405104,nn:1408152,ix:1410184},triton0:{n:7313,m:43956,p:1415692,nn:1459570,ix:1488822},triton1:{n:2558,m:15360,p:1576734,nn:1592082,ix:1602314},scrollb0:{n:2319,m:14316,p:1633034,nn:1646948,ix:1656224},scrollb1:{n:850,m:5304,p:1684856,nn:1689956,ix:1693356},shell0:{n:2284,m:16068,p:1703964,nn:1717668,ix:1726804},shell1:{n:622,m:3768,p:1758940,nn:1762672,ix:1765160}};var er=U.stone,Nn=Math.PI,kl=(r,t)=>r.map((e,n)=>e-t[n]),Wr=r=>{let t=Math.hypot(...r)||1;return r.map(e=>e/t)},Xr=new Map,y2=Object.keys(tr).filter(r=>r.endsWith("0")).map(r=>r.slice(0,-1));function qr(r){let t=(e,n,i,s)=>{let a=new e(i),h=s*a.BYTES_PER_ELEMENT,u=new Uint8Array(a.buffer),l=u.length/h;for(let m=0;m<h;m++)for(let S=0,A=n+m*l;S<l;S++)u[S*h+m]=r[A+S];if(a.BYTES_PER_ELEMENT===2)for(let m=0;m<i;m++){let S=a[m]&65535;a[m]=S>>>1^-(S&1)}for(let m=s;m<i;m++)a[m]+=a[m-s];return a};for(let[e,n]of Object.entries(tr)){let i=n.n,s=t(Int16Array,n.p,i*3,3),a=new Float32Array(i*3),h=t(Int8Array,n.nn,i*4,4),u=new Float32Array(i*3),l=new Float32Array(i),m=t(Uint16Array,n.ix,n.m,3);for(let S=0;S<i*3;S++)a[S]=s[S]/2e3;for(let S=0;S<i;S++){for(let A=0;A<3;A++)u[S*3+A]=h[S*4+A]/120;l[S]=h[S*4+3]/124}for(let S=0;S<n.m;S+=3)m[S+1]+=m[S],m[S+2]+=m[S+1];Xr.set(e,{p:a,n:u,ao:l,i:m})}}var nr=(r,t=1)=>Xr.get(r+t);function Yr(r,t=1){let e=(n,i,s,a,h,u,{f:l=1,aux:m=0,lod:S=t,turn:A=0,kind:I=er,map:L,sy:M=h}={})=>{let E=Math.cos(A),x=Math.sin(A);r.clay(nr(n,S),L??((_,C)=>{let d=_[0]*l*h,o=_[2]*h;C[0]=i+d*E+o*x,C[1]=s+_[1]*M,C[2]=a-d*x+o*E}),u,I,{aux:m,flip:l<0,own:[i,s,a],seed:G(i,s,a)})};return{put:e,mask:(n,i,s,a,h,u=0,l={})=>e(u?"lion":"mask",n,i,s,a*(u?1.1:.92),h,l),statue:(n,i,s,a,h,u="stand",l=1,m=0,S={})=>{let A=u==="stand"&&G(n,i)<.45?"woman":u;e(A,n,i,s+(A==="lie"?.05*a:0),a/(A==="hold"?1.75:A==="lie"?1.55:A==="putto"?1:1.8),h,{f:l,aux:m,...S})},bust:(n,i,s,a,h,u={})=>e(G(n,s,i)<.5?"busto":"bustd",n,i,s,a,h,u),shield:(n,i,s,a,h,u={})=>e("arms",n,i,s,a*1.02,h,u),trophy:(n,i,s,a,h,u={})=>e("trophy",n,i,s,a,h,u),garland:(n,i,s,a,h,u,l=11,m=.07,S={})=>{let A=Math.hypot(i-n,h*1.6),I=Math.max(1,Math.round(A/(m*6.6))),L=nr("fruit",S.lod??t),M=x=>[n+(i-n)*x,s-h*Math.sin(x*Nn)],E=x=>{let _=i-n,C=-h*Nn*Math.cos(x*Nn),d=Math.hypot(_,C)||1;return[_/d,C/d]};for(let x=0;x<I;x++)r.clay(L,(_,C,d)=>{let o=ce((x+ce(_[0]/6))/I),c=M(o),f=E(o),g=d?1:m*(.62+.58*Math.sin(o*Nn));d?(C[0]=_[0]*f[0]-_[1]*f[1],C[1]=_[0]*f[1]+_[1]*f[0],C[2]=_[2]):(C[0]=c[0]-_[1]*g*f[1],C[1]=c[1]+_[1]*g*f[0],C[2]=a+.03+_[2]*g)},u,er,{aux:S.aux??0,own:[(n+i)/2,s-h,a],seed:G(n,x,s),nmap:1,flip:i<n})},swag:(n,i,s,a,h,u={})=>{let l=kl(i,n),m=Math.hypot(...l),S=Math.max(1,Math.round(m/(a*6.6))),A=nr("fruit",u.lod??t),I=Wr([l[2],0,-l[0]]),L=Wr(l);for(let M=0;M<S;M++)r.clay(A,(E,x)=>{let _=ce((M+ce(E[0]/6))/S),C=a*(.62+.58*Math.sin(_*Nn));for(let d=0;d<3;d++)x[d]=n[d]+l[d]*_+I[d]*(E[2]-.3)*C+(d===1?E[1]*C-s*Math.sin(_*Nn):0)},h,er,{aux:u.aux??0,own:n,seed:G(n[0],M,n[2])})}}}var ir=-3.2;function Kr(r,t){let e=-9,n=99,i=0,s=(p,T=99,R=i,P,b)=>r.when(Math.max(p,e),Math.min(T,n),R,P,b),a=()=>r.when(e,n,i),h=(p=-9,T=99,R=0)=>{e=p,n=T,i=R,a()},u=(p,T,R,P,b,D,F,B=U.plaster)=>{let N=[...new Set([p,T,...D.flatMap(V=>[V[0],V[2]])])].sort((V,H)=>V-H),k=[...new Set([0,.45,1.2,R-.55,R,...D.flatMap(V=>[V[1],V[3]])])].filter(V=>V>=0&&V<=R).sort((V,H)=>V-H),z=V=>V<.01?.45:V>R-.01?.35:1;for(let V=0;V<N.length-1;V++)for(let H=0;H<k.length-1;H++){let K=(N[V]+N[V+1])/2,j=(k[H]+k[H+1])/2;D.some(O=>K>O[0]&&K<O[2]&&j>O[1]&&j<O[3])||r.quad([[N[V],k[H],P],[N[V+1],k[H],P],[N[V+1],k[H+1],P],[N[V],k[H+1],P]],[0,0,1],b,B,[z(k[H]),z(k[H]),z(k[H+1]),z(k[H+1])],F)}},l=([p,T,R,P],b,D,F,B,N)=>{r.quad([[p,T,b],[p,T,b-D],[p,P,b-D],[p,P,b]].reverse(),[1,0,0],F,B,[.95*.8,.42*.8,.42,.95].reverse(),N),r.quad([[R,T,b],[R,T,b-D],[R,P,b-D],[R,P,b]],[-1,0,0],F,B,[.95,.42,.42*.8,.95*.8],N),r.quad([[p,P,b],[p,P,b-D],[R,P,b-D],[R,P,b]],[0,-1,0],F,B,[.6,.25,.25,.6],N),r.quad([[p,T,b],[R,T,b],[R,T,b-D],[p,T,b-D]],[0,1,0],F,B,[.95,.95,.42,.42],N)},m=([p,T,R,P],b,D,F,B)=>{let N=G(p,T),k={seed:N};for(let z of[p-D/2,R+D/2])r.box([z,(T+P)/2,b+.018],[D,P-T,.05],F,U.stone,k);r.box([(p+R)/2,P+D/2,b+.024],[R-p+2*D,D,.07],F,U.stone,k),B&&r.box([(p+R)/2,T-.05,b+.07],[R-p+2*D+.1,.1,.24],F,U.stone,{seed:N,ao:[1,.5]})},S=(p,T,R,P,b,D,F=2,B=3,N="#cfc8b8")=>{let k=R-p,z=P-T,V=.055,H=[-.5,.5];r.quad([[p,T,b],[R,T,b],[R,P,b],[p,P,b]],[0,0,1],"#111",U.glass,[1,1,.55,.55],D,[H[0],H[1],H[1],H[0]]);let K={ao:[.55,.95],seed:D};for(let j of[p+V/2,R-V/2])r.box([j,(T+P)/2,b+.03],[V,z,.06],N,U.wood,K);for(let j of[T+V/2,P-V/2])r.box([(p+R)/2,j,b+.03],[k,V,.06],N,U.wood,K);for(let j=1;j<F;j++)r.box([p+k*j/F,(T+P)/2,b+.032],[j*2===F?.075:.028,z,.05],N,U.wood,K);for(let j=1;j<B;j++)r.box([(p+R)/2,T+z*j/B,b+.028],[k,.026,.035],N,U.wood,K)},A=([p,T,R,P],b,D,F=1)=>{for(let B of[-1,1]){let N=(R-p)/2,k=B<0?p-N/2-.03:R+N/2+.03,z=B*(.06+.1*G(p,B)*F),V={rot:[0,z,0],seed:G(p,T,B)};r.box([k,(T+P)/2,b+.055],[N,P-T,.035],D,U.slat,V);for(let H of[T+.05,(T+P)/2,P-.05])r.box([k,H,b+.075],[N,.085,.03],D,U.wood,V);for(let H of[-1,1])r.box([k+H*(N/2-.035),(T+P)/2,b+.075],[.07,P-T,.03],D,U.wood,{...V,aux:1})}},I=(p,T,R)=>{r.rod([p,T+.42,R],[p,T+.42,R+.62],.016,"#22201e"),r.rod([p,T+.12,R],[p,T+.4,R+.4],.011,"#22201e"),r.rod([p,T+.42,R+.6],[p,T+.3,R+.6],.008,"#22201e"),r.box([p,T+.27,R+.6],[.2,.03,.2],"#1c1a19",U.metal),r.box([p,T+.3,R+.6],[.11,.05,.11],"#1c1a19",U.metal),r.box([p,T-.02,R+.6],[.13,.025,.13],"#1c1a19",U.metal);for(let[P,b]of[[1,1],[1,-1],[-1,1],[-1,-1]])r.rod([p+P*.085,T+.26,R+.6+b*.085],[p+P*.058,T-.01,R+.6+b*.058],.007,"#1c1a19",U.metal,4);t.push([p,T+.12,R+.6,"lantern",r.cur[0],r.cur[1]])},L=(p,T,R,P,b,D)=>{let F=le(b*991|0);for(let B=0;B<95*P;B++){let N=F()*6.28,k=Math.sqrt(F())*.26*P,z=F()*.42*P,V=.07+.06*F(),H=p+Math.cos(N)*k,K=T+z,j=R+Math.sin(N)*k*.7,O=F()*6.28,q=(F()-.2)*1.2,Q=Math.cos(O),W=Math.sin(O),X=D&&F()<.25?D:["#3c4a26","#51602f","#2c3a20","#667038"][F()*4|0];r.quad([[H,K,j],[H+Q*V*.5-W*V*.35,K+q*V*.5,j+W*V*.5+Q*V*.35],[H+Q*V,K+q*V*.7,j+W*V],[H+Q*V*.5+W*V*.35,K+q*V*.5,j+W*V*.5-Q*V*.35]],[Q*.4,.8,.45],X,U.cloth,[.55+z,.9,1,.9].map(et=>Math.min(1,et)),F(),0)}},M=(p,T,R,P,b)=>{for(let F=0;F<12;F++){let B=F/12*6.283,N=(F+1)/12*6.283,k=(V,H,K)=>[p+Math.cos(V)*H*R,K*R,T+Math.sin(V)*H*R],z=V=>[Math.cos(V),.1,Math.sin(V)];r.quad([k(N,.13,0),k(B,.13,0),k(B,.19,.34),k(N,.19,.34)],[z(N),z(B),z(B),z(N)],"#8a5238",U.stone,[.4,.4,1,1],P),r.quad([k(N,.21,.32),k(B,.21,.32),k(B,.21,.38),k(N,.21,.38)],[z(N),z(B),z(B),z(N)],"#94593c",U.stone,[.8,.8,1,1],P)}L(p,.34*R,T,1.25*R,P,b)},E=(p,T,R)=>{let P=G(p,T),b=ir+(R.z??0),D=R.fl[0]+R.fl.slice(1).reduce((W,X)=>W+X,0),F=R.c,B=R.t??"#a89f8c",N=R.s,k=[],z=[],V=0,H=R.b??Math.max(2,Math.round(T/2.3)),K=W=>p+T*(W+.5)/H;R.fl.forEach((W,X)=>{for(let et=0;et<H;et++){let tt=K(et);if(X){let rt=W>2.7?1.62:1.35,ot=V+(R.bal===X&&et===(R.bi??1)?.06:.78),vt=[tt-.48,ot,tt+.48,V+.78+rt];k.push(vt),z.push(()=>{if(l(vt,b,.2,F,U.plaster,P),m(vt,b,.12,B,1),S(...vt,b-.15,G(tt,X,P),2,ot<V+.5?4:3),N&&A(vt,b,N),R.bal===X&&et===(R.bi??1)){r.box([tt,V-.02,b+.42],[1.9,.1,.86],B,U.stone,{ao:[1,.55]});for(let Ct of[-1,1])r.box([tt+Ct*.7,V-.18,b+.24],[.1,.24,.44],B,U.stone,{ao:.7});for(let Ct=0;Ct<=15;Ct++)r.rod([tt-1.9/2+.04+Ct*(1.9-.08)/15,V+.03,b+.81],[tt-1.9/2+.04+Ct*(1.9-.08)/15,V+.95,b+.81],.008,"#1d1b1a",U.metal,4);r.box([tt,V+.96,b+.81],[1.9,.03,.045],"#1d1b1a",U.metal);for(let Ct of[-1,1]){r.box([tt+Ct*(1.9/2-.02),V+.96,b+.42],[.03,.03,.8],"#1d1b1a",U.metal);for(let _t=1;_t<5;_t++)r.rod([tt+Ct*(1.9/2-.02),V+.03,b+.81-_t*.17],[tt+Ct*(1.9/2-.02),V+.95,b+.81-_t*.17],.008,"#1d1b1a",U.metal,4)}L(tt-.55,V+.1,b+.66,1,P*77,"#a83a3a"),L(tt+.6,V+.1,b+.66,.85,P*99,"#b8604a")}else if(G(tt,X)<.32){r.box([tt,ot+.09,b+.13],[.82,.16,.18],"#7a4a34",U.wood);for(let At of[-.25,0,.25])L(tt+At,ot+.13,b+.14,.6,G(tt,At)*999,["#b03c3c","#c98a86","#c8703a"][At*4+1|0])}})}else{let rt=R.g[et]??"w";if(rt==="d"){let ot=[tt-.52,0,tt+.52,2.25];k.push(ot),z.push(()=>{l(ot,b,.26,F,U.plaster,P),m(ot,b,.15,B),r.box([tt,1.12,b-.22],[1.04,2.24,.06],R.d??"#3f3a2c",U.wood,{aux:1,ao:[.6,.8]});for(let[vt,At,Ct,_t]of[[-.24,.62,.36,.8],[.24,.62,.36,.8],[-.24,1.6,.36,.86],[.24,1.6,.36,.86]])r.box([tt+vt,At,b-.175],[Ct,_t,.03],R.d??"#3f3a2c",U.wood,{aux:1,ao:.8});r.box([tt,.06,b+.12],[1.34,.12,.42],B,U.stone,{ao:[1,.4]}),r.box([tt+.06,1.08,b-.14],[.03,.12,.05],"#7a6233",U.metal)})}else if(rt==="s"){let ot=[tt-.95,.55,tt+.95,2.45];k.push(ot),z.push(()=>{l(ot,b,.2,"#4a4438",U.wood,P),r.box([tt,.29,b+.02],[2.1,.56,.08],R.d??"#3b4a40",U.wood,{ao:[1,.5]}),r.box([tt,2.68,b+.07],[2.3,.44,.12],R.d??"#3b4a40",U.wood),r.box([tt,2.93,b+.12],[2.4,.07,.24],R.d??"#3b4a40",U.wood);for(let At of[-1,1])r.box([tt+At*1.03,1.45,b+.04],[.16,2.2,.1],R.d??"#3b4a40",U.wood,{aux:1});S(ot[0],ot[1],ot[2],ot[3],b-.16,.2+.3*G(tt),3,1,R.d??"#3b4a40");let vt=2.55+.4*G(tt);s(-9,vt);for(let At=0;At<8;At++)r.box([ot[0]+.119+At*.2375,1.5,b-.05],[.232,1.9,.05],At%2?"#5f5340":"#574b3a",U.wood,{aux:1,ao:[.8,.6]});for(let At of[1,2.05])r.box([tt,At,b-.015],[1.86,.12,.03],"#4f4434",U.wood);a()})}else if(rt!=="."){let ot=[tt-.45,1.05,tt+.45,2.35];k.push(ot),z.push(()=>{l(ot,b,.2,F,U.plaster,P),m(ot,b,.12,B,1),S(...ot,b-.15,G(tt,X),2,3);for(let vt=1;vt<6;vt++)r.rod([ot[0]+.9*vt/6,ot[1],b-.03],[ot[0]+.9*vt/6,ot[3],b-.03],.009,"#25221f",U.metal,4)})}}}V+=W}),u(p,p+T,D,b,F,k,P),z.forEach(W=>W()),r.box([p+T/2,R.fl[0]-.02,b+.035],[T,.16,.09],B,U.stone,{ao:[1,.55]}),r.box([p+T/2,.28,b+.03],[T,.56,.07],"#8a8272",U.stone,{ao:[1,.5]});for(let[W,X]of[[0,.1],[1,.2],[2,.32]])r.box([p+T/2,D-.02+W*.09,b+X/2],[T,.09,X+.04],B,U.stone,{ao:.7});r.rod([p,D+.27,b+.46],[p+T,D+.27,b+.46],.055,"#5a5348",U.metal,8),r.rod([p+.16,D+.2,b+.4],[p+.16,D-.35,b+.07],.04,"#5a5348",U.metal,6),r.rod([p+.16,D-.35,b+.07],[p+.16,.3,b+.07],.04,"#5a5348",U.metal,6);for(let W=1;W<D;W+=1.7)r.box([p+.16,W,b+.05],[.13,.03,.09],"#4a443b",U.metal);let j=3.4,O=1.55,q=Math.hypot(j+.5,O+.2),Q=R.r??"#9a6248";r.quad([[p,D+.24,b+.5],[p+T,D+.24,b+.5],[p+T,D+.24+O,b-j],[p,D+.24+O,b-j]],[0,.92,.39],Q,U.roof,[1,1,1,1],P,[0,0,q,q]),r.quad([[p,D+.16,b+.48],[p+T,D+.16,b+.48],[p+T,D+.22,b],[p,D+.22,b]],[0,-1,0],"#5a4a3a",U.wood,[.6,.6,.2,.2],P);for(let W=.1;W<T;W+=.21)for(let et=0;et<5;et++){let tt=Math.PI*et/5,rt=Math.PI*(et+1)/5,ot=(vt,At,Ct)=>[p+W+Math.cos(vt)*.085,D+.21+Ct+Math.sin(vt)*.06,b+At];r.quad([ot(tt,.56,0),ot(tt,.2,.13),ot(rt,.2,.13),ot(rt,.56,0)],[Math.cos((tt+rt)/2),Math.sin((tt+rt)/2),.3],Q,U.stone,[1,1,1,1],G(p,W))}if(T>4){let W=p+T*(.25+.5*P);r.box([W,D+1.7,b-1.8],[.62,1.6,.5],"#8d5a45",U.brick),r.box([W,D+2.52,b-1.8],[.74,.1,.62],B,U.stone);for(let X of[-.16,.16])r.rod([W+X,D+2.55,b-1.8],[W+X,D+2.86,b-1.8],.085,"#9a6248",U.stone,8)}for(let[W,X]of[[p,-1],[p+T,1]])r.quad(X>0?[[W,0,b],[W,0,b-j],[W,D+.24+O,b-j],[W,D,b]]:[[W,0,b-j],[W,0,b],[W,D,b],[W,D+.24+O,b-j]],[X,0,0],F,U.plaster,[.8,.5,.8,.8],P);return R.lamp&&!R.z&&(s(1.35+.5*P),I(p+T*R.lamp,2.75,b),a()),D},x=(p,T,R,P=p*10|0)=>{r.rod([p,0,T],[p+.08,2.3*R,T],.075*R,"#4a4034",U.wood,8);let b=le(P);for(let D=0;D<420;D++){let F=b()*6.283,B=Math.acos(2*b()-1),N=(.75+.35*b())*R,k=p+Math.cos(F)*Math.sin(B)*N*1.1,z=2.75*R+Math.cos(B)*N*.85,V=T+Math.sin(F)*Math.sin(B)*N*.8,H=.16+.14*b(),K=b()*6.283,j=Math.cos(K)*H,O=Math.sin(K)*H;r.quad([[k-j,z-O,V],[k+O*.4,z-j*.4,V+.05],[k+j,z+O,V],[k-O*.4,z+j*.4,V-.05]],[Math.cos(F)*Math.sin(B),Math.cos(B)*.8+.2,.45],["#3d4a28","#52602f","#2d3a22","#6a7338"][b()*4|0],U.cloth,Array(4).fill(.45+.55*(Math.cos(B)*.5+.5)),b(),0)}},_=(p,T,R)=>{let P=ir+.75;r.rod([p,R,P],[T,R,P],.006,"#6a6558",U.metal,3);for(let D of[p,T])r.rod([D,R,ir],[D,R,P],.012,"#2a2725",U.metal,4);let b=p+.3;for(let[D,F,B]of[[.62,.82,"#b9b4a6"],[.5,.62,"#7d8c98"],[.72,.95,"#c2bba9"],[.42,.6,"#94564a"],[.6,.8,"#aeb2ae"],[.5,.7,"#c0b795"]]){if(b+D>T)break;let N=b;r.sheet((k,z)=>[N+k*D*(1-.06*z),R-z*F-.03*Math.sin(k*3.14),P+.045*Math.sin(k*7+N*3)*z+.02*Math.sin(k*17)*z],10,6,B,U.cloth,{aux:(k,z)=>z*z,seed:G(N)}),b+=D+.18}},C=[],d=[],o=(p,T,R,P,b,D)=>{d.push([p,T/2+.05,R,b,D])},c=(p,T,R,P,b=-9,D=99,F=-1.75,B={})=>{o(p,T,F,1.15,b,D),s(b,D);for(let H of[-1,1])r.rod([p+H*T/2,0,F+1.15/2],[p+H*T/2,2.12,F+1.15/2],.024,"#5a4632",U.wood,6),r.rod([p+H*T/2,0,F-1.15/2],[p+H*T/2,2.62,F-1.15/2],.024,"#5a4632",U.wood,6);r.rod([p-T/2,2.62,F-1.15/2],[p+T/2,2.62,F-1.15/2],.02,"#5a4632",U.wood,5),r.rod([p-T/2,2.12,F+1.15/2],[p+T/2,2.12,F+1.15/2],.02,"#5a4632",U.wood,5);let k=Math.round(T/.2),z=H=>!B.plain&&Math.floor(H*k+1e-4)%2?"#b9ae98":R;r.sheet((H,K)=>[p+(H-.5)*(T+.3),2.68-.56*K-.05*Math.sin(K*3.14)-.028*Math.sin(H*3.14*3)**2*K,F-1.15/2-.08+K*(1.15+.42)],k*2,8,R,U.awning,{paint:z,seed:P,ao:1}),r.sheet((H,K)=>[p+(H-.5)*(T+.3),2.12-.028*Math.sin(H*3.14*3)**2-K*(.17+.05*Math.abs(Math.sin(H*k*3.1416/2))),F+1.15/2+.34+.02*Math.sin(H*40)*K],k*4,2,R,U.cloth,{paint:z,seed:P,aux:(H,K)=>K*.25}),r.box([p,.78,F],[T-.1,.04,1.15-.1],"#6d5337",U.wood,{ao:[1,.3]});for(let H of[-1,0,1])for(let K of[-1,1])r.box([p+H*(T/2-.15),.38,F+K*.42],[.06,.76,.06],"#5d4830",U.wood,{aux:1,ao:[.6,.6]});r.sheet((H,K)=>[p+(H-.5)*(T-.08),.8-K*.62,F+1.15/2-.03+.018*Math.sin(H*46)*K],Math.round(T*22),3,"#4e5a4a",U.cloth,{ao:.95,seed:P});let V=Math.floor((T-.2)/.52);for(let H=0;H<V;H++)for(let K of[0,1])C.push([p+(H-(V-1)/2)*.52,.84+K*.13,F+.26-K*.44,.3-K*.02,P*10+H+K*7,b,D]);B.bulb!==0&&t.push([p,2.05,F+.05,"bulb",b,D]),a()},f=[],g=(p,T,R,P,b,D)=>{let B="#8f7347";for(let N=0;N<14;N++){let k=N/14*6.283,z=(N+1)/14*6.283,V=(K,j,O)=>[p+Math.cos(K)*P*j,T+O,R+Math.sin(K)*P*j],H=K=>[Math.cos(K),.1,Math.sin(K)];for(let K=0;K<4;K++)r.quad([V(z,.78+.055*K,b*K/4),V(k,.78+.055*K,b*K/4),V(k,.8+.055*K+.03,b*(K+1)/4),V(z,.8+.055*K+.03,b*(K+1)/4)],[H(z),H(k),H(k),H(z)],(N+K)%2?B:"#7b6239",U.cloth,[.7,.7,1,1],D);r.rod(V(k,1.02,b),V(z,1.02,b),.014,B,U.wood,5)}f.push([p,T+b*.72,R,P*.8,D,r.cur[0],r.cur[1]])},y=(p,T,R,P)=>{o(p,1.7,T,.7,R,P),s(R,P),r.box([p,.76,T],[1.7,.045,.66],"#7a6040",U.wood,{ao:[1,.3]});for(let b of[-1,1])for(let D of[-1,1])r.rod([p+b*.72+D*0,0,T+D*.27],[p+b*.66,.74,T+D*.16],.026,"#5d4830",U.wood,6);g(p-.52,.785,T,.25,.17,.11),g(p+.03,.785,T+.02,.25,.17,.12),g(p+.56,.785,T-.01,.24,.17,.62),g(p+1.25,0,T+.05,.28,.3,.14),a()},v=(p,T,R,P,b={})=>{let D=b.g??r,F=.48,B=.34,N=.17,k="#97784d",z=Math.cos(P),V=Math.sin(P),H=(j,O,q)=>[p+j,T+O*z-q*V,R+O*V+q*z],K={rot:[P,0,0]};D.box(H(0,.008,0),[F,.014,B],k,U.wood,K);for(let j of[.045,.125])for(let O of[-1,1])D.box(H(0,j,O*B/2),[F,.055,.012],k,U.wood,K),D.box(H(O*F/2,j,0),[.012,.055,B],k,U.wood,K);for(let j of[-1,1])for(let O of[-1,1])D.box(H(j*(F/2-.015),N/2,O*(B/2-.012)),[.026,N,.02],k,U.wood,K)};return{G:s,all:a,era:h,wall:u,reveal:l,trim:m,glass:S,shutters:A,lantern:I,plant:L,pot:M,house:E,tree:x,wash:_,stall:c,basket:g,trestle:y,crate:v,fill:()=>{let p=[],T=["#d9781f","#d06a1a","#e08a2a"],R=["#93332a","#a8552f","#7e2a24"],P=["#c9a63a","#d3b551","#b99a35"],b=["#6f7f3a","#87904a","#5f7034"];return C.forEach(([D,F,B,N,k,z,V],H)=>{s(z,V),v(D,F,B,N),a();let K=G(k)<.55?T:[R,P,b][G(k,2)*3|0],j=.036+.006*G(k,3),O=Math.cos(N),q=Math.sin(N);for(let Q=0;Q<6;Q++)for(let W=0;W<4;W++)for(let X=0;X<2;X++){if(X&&(Q>4||W>2||G(k,Q,W,5)<.24))continue;let et=(Q-2.5+X*.5+.2*(G(k,Q,W)-.5))*.075,tt=(W-1.5+X*.5+.2*(G(k,W,Q)-.5))*.079,rt=.095+X*.055+.012*G(Q,W,k);p.push([D+et,F+rt*O-tt*q,B+rt*q+tt*O,j*(.88+.24*G(k,X,W,Q)),K[G(Q,W,X,k)*3|0],z,V])}}),f.forEach(([D,F,B,N,k,z,V])=>{let H=k<.5?T:P;for(let K=0;K<34;K++){let j=Math.sqrt((K+.5)/34),O=K*2.4;p.push([D+Math.cos(O)*j*N,F+.075*(1-j*j)+.012*G(K,k),B+Math.sin(O)*j*N,.038+.006*G(K,k,2),H[G(K,k,3)*3|0],z,V])}}),p},stalls:d}}var sr=(r,t,e,n,i=14)=>Array.from({length:i+1},(s,a)=>{let h=a/i;if(n<=t*1.02){let L=Math.PI*(1-h);return[r+Math.cos(L)*t,e+Math.sin(L)*n]}let u=(t*t+n*n)/(2*t),l=u-t,m=Math.acos(l/u),S=h<.5?h*2:2-h*2,A=Math.PI-m*S,I=l+Math.cos(A)*u;return[r+(h<.5?I:-I),e+Math.sin(A)*u]}),Zr=r=>{let t=(l,m,S,A,I,L,M,E,x=0,_=1)=>r.quad([l,m,S,A],[0,0,_],I,L,M,E,x),e=(l,m,S,A,I,L,M,E,x,{n:_=14,seed:C=.5,back:d=0,under:o=E,ukind:c=U.stone,aux:f=0}={})=>{let g=sr((l+m)/2,(m-l)/2,S,A,_);for(let y=0;y<_;y++){let[v,w]=g[y],[p,T]=g[y+1];t([v,w,L],[p,T,L],[p,I,L],[v,I,L],E,x,[.85,.85,1,1],C,f),d&&t([v,w,L-M],[p,T,L-M],[p,I,L-M],[v,I,L-M],E,x,[.4,.4,.4,.4],C,f,-1);let R=T-w,P=v-p,b=Math.hypot(R,P)||1;r.quad([[v,w,L],[p,T,L],[p,T,L-M],[v,w,L-M]],[R/b,P/b,0],o,c,[.75,.75,.4,.4],C)}},n=(l,m,S,A,I,L,M,E=15,{out:x=.05,key:_=0,kind:C=U.stone}={})=>{let d=sr(l,m,S,A,E*2),o=sr(l,m+I,S,A+I,E*2);for(let c=0;c<E;c++){let f=M[c%M.length],g=G(c,l),y=_&&c===E>>1,v=y?x+.05:x,w=y?1.35:1,p=[d[2*c],d[2*c+1],d[2*c+2]],T=[o[2*c],o[2*c+1],o[2*c+2]].map((R,P)=>[p[P][0]+(R[0]-p[P][0])*w,p[P][1]+(R[1]-p[P][1])*w]);for(let R=0;R<2;R++)r.quad([[...p[R],L+v],[...p[R+1],L+v],[...T[R+1],L+v],[...T[R],L+v]],[0,0,1],f,C,[1,1,1,1],g),r.quad([[...T[R],L+v],[...T[R+1],L+v],[...T[R+1],L],[...T[R],L]],[T[R+1][1]-T[R][1]>0?-.5:.5,.8,.2],f,C,[1,1,.6,.6],g),r.quad([[...p[R],L],[...p[R+1],L],[...p[R+1],L+v],[...p[R],L+v]],[0,-1,.2],f,C,[.5,.5,.7,.7],g)}},i=(l,m,S,A,I,L=U.stone,M=8,E=G(l,S))=>{for(let x=0;x<A.length-1;x++){let[_,C]=A[x],[d,o]=A[x+1],c=(C-o)/Math.max(.02,d-_);for(let f=0;f<M;f++){let g=(p,T,R)=>[l+Math.cos(p)*T,m+R,S+Math.sin(p)*T],y=f/M*6.2832,v=(f+1)/M*6.2832,w=p=>{let T=Math.hypot(1,c);return[Math.cos(p)/T,c/T,Math.sin(p)/T]};r.quad([g(v,C,_),g(y,C,_),g(y,o,d),g(v,o,d)],[w(v),w(y),w(y),w(v)],I,L,[.9,.9,1,1],E)}}},s=(l,m,S,A,I,L,M=8)=>i(l,m,S,[[0,I*1.6],[.06*A**.5,I*1.6],[.1*A**.5,I*1.05],[A*.5,I],[A-.16*A**.5,I*.9],[A-.12*A**.5,I*1.1],[A-.02,I*1.7],[A,I*1.7]],L,U.stone,M),a=(l,m,S,A,I,L=6,M=1)=>i(l,m,S,[[0,.075*M],[.1*A,.075*M],[.14*A,.045*M],[.34*A,.085*M],[.62*A,.038*M],[.86*A,.05*M],[.9*A,.075*M],[A,.075*M]],I,U.stone,L);return{front:t,fill:e,ring:n,turn:i,column:s,baluster:a,rail:(l,m,S,A,I,L,{gap:M=.27,n:E=6,post:x=2.9,s:_=1}={})=>{r.box([(l+m)/2,S+.06,A],[m-l,.12,.26*_],L,U.stone),r.box([(l+m)/2,S+I-.06,A],[m-l,.13,.3*_],L,U.stone,{ao:[1,.6]});let C=Math.max(1,Math.round((m-l)/x));for(let o=0;o<=C;o++)r.box([l+(m-l)*o/C,S+I/2,A],[.24*_,I,.27*_],L,U.stone);let d=Math.round((m-l)/M);for(let o=0;o<d;o++){let c=l+(o+.5)*(m-l)/d;Array.from({length:C+1},(f,g)=>Math.abs(c-l-(m-l)*g/C)).some(f=>f<.17*_)||a(c,S+.12,A,I-.24,L,E,_)}},gothic:([l,m,S,A],I,L,M,{pale:E="#cfc6b4",big:x=1}={})=>{let _=(S-l)/L,C=(l+S)/2,d=_/2-.035,o=A-_*.95;for(let c=0;c<L;c++){let f=l+_*(c+.5);if(e(f-d,f+d,o,_*.72,A+.02,I-.07,.1,E,U.stone,{n:8,seed:G(f)}),r.box([f-_/2+.0175,(o+A)/2,I-.07],[.036,A-o,.02],E,U.stone),c){let g=l+_*c;s(g,m,I-.12,o-m,.045+.01*_,E,7)}}for(let c of[-1,1])r.box([c<0?l+.03:S-.03,(m+o)/2,I-.12],[.07,o-m,.1],E,U.stone);x&&n(C,(S-l)/2+.02,A-.3*(S-l)*.5,(S-l)*.62,.24,I,M,11,{out:.035}),r.box([C,m-.06,I+.06],[S-l+.36,.12,.2],E,U.stone,{ao:[1,.5]})}}};var Bl=["sky","phaethon","muses","battle","banquet","sabines","trebizond","king","newworld","spring","summer","autumn","winter","leda","juno","garden","ruins","grotesque","gold","tapestry","man","lady","doge","saint","coast","bible","still","giants","aeneas","trophy","heroes","signs","quad","stucco","coffer","damask","leather","festoon","paper","silk"],Ol=Object.fromEntries(Bl.map((r,t)=>[r,t])),rr=8,zl=5,Kn=(r,t=0,e=0,n=1,i=1)=>{let s=Ol[r],a=s%rr,h=s/rr|0,u=.004,l=(m,S)=>[(a+u+(1-2*u)*m)/rr,1-(h+u*2+(1-4*u)*(1-S))/zl];return[l(t,e),l(n,e),l(n,i),l(t,i)]};var ar={1:0,2:1,3:2,4:3,5:4,6:5,7:6,8:7,9:8,10:9,11:10,12:11,14:12,16:13,18:14,M:15};var it=(r,t,e,n,i,s,a={})=>({id:r,k:t,r:e,y:n,h:i,v:s,...a}),J=(r,t,e,n,i=1.4,s=2.7,a=0,h={})=>({k:r,x:t,d:e,a:n,w:i,h:s,n:a,...h}),Vl=(r,t)=>({L:[r[0],r[1],1,0,r[2]-r[0],r[3]-r[1]],R:[r[2],r[1],-1,0,r[2]-r[0],r[3]-r[1]],F:[r[0],r[1],0,1,r[3]-r[1],r[2]-r[0]],B:[r[0],r[3],0,-1,r[3]-r[1],r[2]-r[0]]})[t],Jr=(r,t)=>{let[e,n,i,s,a,h]=Vl(r,t);return{A:a,B:h,seg:(u,l,m,S)=>i?[e+Math.min(i*u,i*m),n+l,e+Math.max(i*u,i*m),n+S]:[e+l,n+Math.min(s*u,s*m),e+S,n+Math.max(s*u,s*m)],in:i?i>0?"+x":"-x":s>0?"+d":"-d",out:i?i>0?"-x":"+x":s>0?"-d":"+d",side:"+"+(i?"d":"x"),anti:"-"+(i?"d":"x")}},Zn=(r,t,e,n,i,s=0,a={})=>{let h=Jr(t,e),u=h.B/2,l=(n+i)/2,m=s?u:0,S=s?0:u;return{k:r,y0:n,y1:i,r:t,segs:[[...h.seg(0,m,h.A-u,m+u),h.in,n,l],[...h.seg(h.A-u,0,h.A,h.B),0,l,l],[...h.seg(0,S,h.A-u,S+u),h.out,l,i]],...a}},dn=(r,t,e,n,i,s,a=0,h={})=>{let u=Jr(t,e),l=u.A-s,m=u.B-2*s,S=2*l+m,A=d=>n+(i-n)*d/S,I=(d,o)=>a?[u.B-o,u.B-d]:[d,o],[L,M]=I(0,s),[E,x]=I(s,u.B-s),[_,C]=I(u.B-s,u.B);return{k:r,y0:n,y1:i,r:t,segs:[[...u.seg(0,L,l,M),u.in,n,A(l)],[...u.seg(l,L,u.A,M),0,A(l),A(l)],[...u.seg(l,E,u.A,x),a?u.anti:u.side,A(l),A(l+m)],[...u.seg(l,_,u.A,C),0,A(l+m),A(l+m)],[...u.seg(0,_,l,C),u.out,A(l+m),i]],...h}},Yt="#d8c6a0",$t="#d9b9a0",Vt="#e4dccb",Ce="#cfd2c8",$i="#b8c0c4",$r="#8a2f2a",pe="#6f8068",or=(r,t)=>r.map(e=>{let n={...e};return n.r&&(n.r=[t-e.r[2],e.r[1],t-e.r[0],e.r[3]]),n.x!==void 0&&(n.x=t-e.x),n.segs&&(n.segs=e.segs.map(i=>[t-i[2],i[1],t-i[0],i[3],i[4]==="+x"?"-x":i[4]==="-x"?"+x":i[4],i[5],i[6]])),n.id&&(n.id=e.id+"m"),n}),Un={rooms:[it("atr",0,[6.3,.9,13.7,7.1],.15,4.2,"l",{fl:8,fb:[[0,.24,7,"#2e2e32"]],cl:Yt,sc:"battle",note:"The First Crusade: Guglielmo Embriaco and the Genoese. The subject is known, the picture is ours."}),it("pas",0,[9.9,7.7,13.7,12.9],.15,3.7,"x",{fl:0,cl:Yt}),it("sal",0,[6.3,13.5,13.7,21.7],.15,4,"l",{fl:3,cl:$t,sc:"coast",pic:1,ext:"B",fur:"table"}),it("gar",0,[1,23.5,13.7,37.5],.12,3.4,"o",{garden:1}),it("hall",1,[4.9,.9,13.7,7.1],6.75,7.9,"c",{fl:11,fb:[[0,.3,7,"#b4aa98"]],fl0:1,fb0:[[0,.34,4,"#6a6a6c"]],hi:[11.9,12.8],cl:Vt,sc:"king",ext:"F",pic:2,fur:"hall"}),it("land",1,[9.9,7.7,13.7,12.9],6.75,3.6,"x",{fl:0,cl:Yt}),it("sal1",1,[6.3,13.5,13.7,21.7],6.75,4.2,"c",{fl:3,cl:pe,sc:"summer",pic:1,ext:"B",fur:"sit"})],doors:[J(0,10,.45,"x",2,3.7,1,{main:1}),J(0,11.8,7.4,"x",2.3,3.3,1),J(0,9.6,9,"d",2,3.1,1),J(1,9.6,11.6,"d",1.8,2.8),J(0,11.8,13.2,"x",1.6,2.8),J(0,10,22.6,"x",1.8,2.9,1),J(1,11.8,7.4,"x",1.5,2.8),J(1,11.8,13.2,"x",1.5,2.8)],stairs:[Zn(0,[.9,7.7,9.3,12.9],"R",.15,6.75)]},Kt=[{n:1,up:1,X:26,Z:4.9,W:24.7,D:28.6,H:16.2,b:1,wing:[0,28.6,6,37.4],name:"Palazzo Agostino Pallavicini",later:"later Cambiaso",text:"Agostino Pallavicini bought the first plot in 1558. Bernardino Cantone directed the work.",cls:"On the lists of 1576, 1588, 1599, 1614 and 1664.",own:1,priv:1,plan:"1622",rooms:[it("atr",0,[8.2,.9,16.6,11.2],.15,4.7,"l",{fl:0,cl:Yt,sc:"king",note:"Stories of Alexander and Scipio, by the brothers Semino. The pictures you see here are ours, on the same subjects."}),it("g1",0,[.9,.9,7.6,10.4],.15,4.3,"l",{fl:1,cl:Vt,sc:"trophy",ext:"F",fur:"store"}),it("g2",0,[17.2,.9,23.8,10.4],.15,4.3,"l",{fl:1,cl:Vt,sc:"grotesque",ext:"F",fur:"desk"}),it("hall",1,[6.6,.9,18.2,11.2],7.2,8.5,"c",{fl:6,fb:[[0,.3,7,"#b9b2a4"],[.3,.46,7,"#2e2e32"],[.46,.78,7,"#b9b2a4"],[.78,.86,7,"#2e2e32"]],fl0:1,fb0:[[0,.34,4,"#6a6a6c"]],hi:[12.3,13.25],cl:$t,sc:"banquet",ext:"F",pic:2,fur:"hall",note:"The wedding banquet of Psyche, painted by the brothers Semino on the vault of the great hall."}),it("l1",1,[.9,.9,6,10.4],7.2,4.4,"c",{fl:3,cl:pe,sc:"sabines",ext:"FL",fur:"bed",note:"The rape of the Sabines. The villas on the walls were painted later."}),it("r1",1,[18.8,.9,23.8,10.4],7.2,4.4,"c",{fl:1,cl:Ce,sc:"coast",ext:"FR",pic:1,fur:"sit"})],courts:[{k:0,o:[6.2,11.9,18.6,27.8],v:[8.9,17,16.3,23.2],nx:3,nd:2,y:.15,h:5.6,up:7.2,uh:4.6,cl:Yt,fl:0}],doors:[J(0,12.4,.45,"x",2.2,3.9,1,{main:1}),J(0,12.4,11.55,"x",7.8,4.5,3),J(0,7.9,5.5,"d",1.3,2.5),J(0,16.9,5.5,"d",1.3,2.5),J(0,5.9,13.05,"d",1.8,3.1,1),J(1,5.9,22.95,"d",1.8,3,1),J(1,12.4,11.55,"x",1.6,3),J(1,6.3,5,"d",1.3,2.7),J(1,18.5,5,"d",1.3,2.7)],stairs:[dn(0,[.9,12,5.6,24],"R",.15,7.2,2.1)]},{n:2,up:0,X:1.3,Z:-4.8,W:23.6,D:22.8,H:17,b:1.3,name:"Palazzo Pantaleo Spinola",later:"later Gambaro",text:"Begun in 1558 for Pantaleo Spinola by Bernardo Spazio, and finished by Giovan Pietro Orsolino. The two statues over the door are Prudence and Vigilance.",cls:"On the Rolli lists.",own:1,priv:1,plan:"1622",rooms:[it("atr",0,[6.5,.9,17.1,8.6],.15,4.7,"l",{fl:0,cl:Yt,sc:"sabines",note:"Roman stories, by Giovanni Battista Carlone, came here in the 1600s."}),it("hall",1,[6.2,.9,17.4,8.6],7,8.9,"c",{fl:11,fb:[[0,.28,7,"#4a4a4e"]],fl0:11,fb0:[[0,.28,4,"#6a6a6c"]],hi:[12.2,13.35],cl:Vt,sc:"muses",ext:"F",pic:2,fur:"hall"}),it("l1",1,[.9,.9,5.6,8.6],7,4.3,"c",{fl:1,cl:pe,sc:"sky",ext:"FL",fur:"bed"}),it("r1",1,[18,.9,22.7,8.6],7,4.3,"c",{fl:1,cl:$t,sc:"autumn",ext:"FR",pic:1,fur:"sit"})],courts:[{k:0,o:[6.5,9.2,17.1,21.9],v:[6.5,12,17.1,21.9],nx:3,nd:3,y:.15,h:5.4,up:7,uh:4.4,cl:Yt,fl:2,oct:1,niche:1}],doors:[J(0,11.8,.45,"x",2.2,3.9,1,{main:1}),J(0,11.8,8.9,"x",8.4,4.5,3),J(0,6.15,20.6,"d",1.8,3.1,1),J(1,6.15,10.5,"d",1.6,2.9,1),J(1,11.8,8.9,"x",1.6,2.9),J(1,5.9,4.7,"d",1.3,2.7),J(1,17.7,4.7,"d",1.3,2.7)],stairs:[dn(0,[.9,9.4,5.8,21.7],"R",.15,7,2.2,1)]},{n:3,up:1,X:58.5,Z:5,W:29.1,D:45,H:17.4,b:2.35,name:"Palazzo Franco Lercari",later:"later Parodi",text:"Built from 1571 for Franco Lercari. One enters almost at once into the court. The two stone men at the door have cut noses: they tell the revenge of Megollo Lercari.",cls:"In 1576 one of only three houses fit for a pope, an emperor or a king.",priv:1,own:1,plan:"1622",rooms:[it("rear",0,[10.4,23.9,19.2,37],.15,4.7,"x",{fl:0,cl:Yt,bay:[3,4],ext:"B"}),it("stl",1,[10.4,31.4,19.2,37],6.6,3.9,"l",{fl:0,cl:Yt,sc:"giants",ext:"B",note:"The landing of the first great floor."}),it("hall1",1,[8.4,20.2,22.2,30.6],6.6,5.9,"l",{fl:10,fb:[[0,.34,7,"#8a3f34"]],cl:$t,sc:"king",pic:3,ext:"F",fur:"hall",note:"Apollo and Diana shoot the children of Niobe. Luca Cambiaso painted the story in this house."}),it("r4",1,[22.8,20.6,28.2,30.6],6.6,4,"c",{fl:1,cl:pe,sc:"winter",ext:"R",fur:"bed"}),it("r3",1,[22.8,14.2,28.2,20],6.6,4,"c",{fl:1,cl:Ce,sc:"autumn",ext:"R",pic:1}),it("r2",1,[22.8,7.6,28.2,13.6],6.6,4,"c",{fl:1,cl:Vt,sc:"sky",ext:"R",fur:"sit",pic:1}),it("r1",1,[22.8,.9,28.2,7],6.6,4,"c",{fl:1,cl:$t,sc:"grotesque",ext:"FR",fur:"desk"}),it("log",1,[8.4,.9,22.2,4],6.6,4.5,"x",{fl:0,cl:Yt,bay:[5,1],loggia:1}),it("stl2",2,[10.4,31.4,19.2,37],13,3.6,"x",{fl:0,cl:Yt,ext:"B",note:"Jupiter throws down the giants. Ottavio Semino painted it on this floor."}),it("hall2",2,[8.4,20.2,22.2,30.6],13,4.6,"c",{fl:3,fb:[[0,.3,7,"#b4aa98"],[.3,.44,7,"#4a6a68"]],cl:Vt,sc:"trebizond",pic:1,ext:"F",fur:"hall",note:"The building of the Genoese warehouse at Trebizond, by Luca Cambiaso."})],courts:[{k:0,o:[4,.9,24.8,23.2],v:[7.1,4.6,21.5,19.4],nx:5,nd:5,y:.15,h:5.2,cl:Yt,fl:4}],doors:[J(0,14.3,.45,"x",2.1,3.8,1,{main:1}),J(0,14.8,23.55,"x",8,4.5,3),J(0,10.2,32.8,"d",2.1,3.1,1),J(1,10.2,35.6,"d",1.9,2.9,1),J(1,10.2,32.8,"d",1.9,2.9,1),J(2,10.2,35.6,"d",1.9,2.9,1),J(1,14.8,31,"x",1.7,2.9),J(2,14.8,31,"x",1.7,2.9),J(1,22.5,25.6,"d",1.3,2.35),J(1,25.5,20.3,"x",1.3,2.35),J(1,25.5,13.9,"x",1.3,2.35),J(1,25.5,7.3,"x",1.3,2.35),J(1,22.5,2.5,"d",1.3,2.35)],stairs:[Zn(0,[1.4,31.4,10,37],"R",.15,6.6),Zn(1,[1.4,31.4,10,37],"R",6.6,13)]},{n:4,up:0,X:30.1,Z:-5.05,W:28,D:21.3,H:16.4,b:1.12,name:"Palazzo Tobia Pallavicino",later:"later Carrega, then Cataldi",text:"Built from 1558 to 1561 by the painter and architect Giovanni Battista Castello, il Bergamasco. Today it is the Chamber of Commerce.",cls:"On the Rolli lists.",plan:"1622",own:1,rooms:[it("atr",0,[8.1,.9,19.9,8],.15,4.9,"l",{fl:0,cl:Vt,sc:"leda",sc2:"juno",pale:"#efe6d2",note:"Leda and Juno, in two octagons, as in the vault of Castello."}),it("mid",0,[12.3,8.6,16,11],.15,4.2,"x",{fl:0,cl:Vt}),it("dummy",0,[1.1,8.6,2.9,11],4.7,2.6,"x",{fl:0,cl:Vt}),it("sal",0,[8.1,11.6,19.9,20.4],.15,4.7,"l",{fl:3,cl:Ce,sc:"sky",ext:"B",pic:1,fur:"sit"}),it("gar",0,[7.5,22.2,27,33.4],.12,3.4,"o",{garden:1}),it("daph",0,[.9,.9,7.5,8],.15,4.4,"l",{fl:1,cl:$t,sc:"juno",ext:"F",fur:"table",note:"Rooms with the stories of Ovid: Daphne, Mercury and Argus, Apollo and Coronis."}),it("log",1,[8.1,.9,19.9,7.2],7.4,4.8,"l",{fl:0,cl:Vt,sc:"muses",ext:"F",pale:"#efe6d2",fur:"busts",note:"Apollo and the Muses, over the loggia on the street."}),it("ante",1,[20.5,.9,23.9,7.2],7.4,4,"x",{fl:0,cl:Vt}),it("cor",1,[12.3,7.8,16,11],7.4,3.8,"x",{fl:0,cl:Vt}),it("hall",1,[7.9,11.6,20.1,20.4],7.4,5.2,"c",{fl:3,cl:$t,sc:"banquet",ext:"B",pic:2,fur:"hall"}),it("w1",1,[.9,11.6,7.3,20.4],7.4,4.4,"c",{fl:5,cl:Ce,sc:"spring",ext:"L",pic:3,fur:"sit"}),it("gold",1,[1,21.9,6.4,33.4],7.4,4.2,"c",{fl:5,cl:"#e8dfc8",sc:"aeneas",ext:"RB",gold:1,b:6.1,note:"The golden gallery, 1734 to 1744. Lorenzo De Ferrari designed it all: stucco, mirrors and the stories of Aeneas."})],doors:[J(0,14,.45,"x",2.2,4,1,{main:1}),J(0,14.1,8.3,"x",3,3.9,1),J(0,16.35,9.8,"d",2.1,3.4,1),J(0,11.95,9.8,"d",2.1,3.4,1),J(0,14.1,11.3,"x",1.7,3),J(0,14.1,21.3,"x",1.9,3.1,1),J(0,7.8,4.4,"d",1.3,2.6),J(1,24.2,2.3,"d",1.6,2.8),J(1,20.2,2.3,"d",1.8,2.9),J(1,14.1,7.5,"x",1.7,2.9),J(1,14.1,11.3,"x",1.7,2.9),J(1,7.6,16,"d",1.4,2.7),J(1,3.8,21.15,"x",1.4,2.7,0,{b:6.1})],stairs:[{k:0,y0:.15,y1:7.4,r:[16.7,.9,27.1,11],segs:[[16.7,8.6,24.5,11,"+x",.15,4.5],[24.5,8.6,27.1,11,0,4.5,4.5],[24.5,3.7,27.1,8.6,"-d",4.5,7.4],[24.5,.9,27.1,3.7,0,7.4,7.4]]},{k:0,y0:.15,y1:4.7,blind:1,r:[2.9,8.6,11.6,11],segs:[[2.9,8.6,11.6,11,"-x",.15,4.7]]}],wing:[0,21.3,7,34.4,13.6,6]},{n:5,up:1,X:92.6,Z:5.2,W:30,D:52,H:18.6,b:1.55,name:"Palazzo Angelo Giovanni Spinola",later:"",text:"Begun in 1558 for Angelo Giovanni Spinola by Giovanni Ponzello. The whole front was painted with heroes, Caesars and victories. A little of the paint can still be seen.",cls:"On the Rolli lists.",priv:1,own:1,plan:"1818",rooms:[it("atr",0,[8.9,.9,21.1,12],.15,5,"l",{fl:0,cl:$t,sc:"battle",note:"Gherardo Spinola fights the Florentines, by Lazzaro Calvi and his brother."}),it("pas",0,[13.1,12.6,16.9,17.4],.15,4,"b",{fl:0,cl:$t}),it("por",0,[8.9,18,21.1,23],.15,5,"x",{fl:0,cl:$t,bay:[3,1]}),it("crt",0,[9.2,23.6,21.4,45],.12,18.2,"o",{fl:4,cl:"#d9bd94",facade:1}),it("nym",0,[9.2,45.6,21.4,50.6],.15,5,"x",{fl:2,cl:Yt,bay:[3,1],niche:"B"}),it("lan",0,[1.6,18,8.3,22],.15,4.8,"x",{fl:0,cl:$t,bay:[2,1]}),it("lan1",1,[1.6,18,8.3,22],7.5,4.2,"x",{fl:0,cl:$t,bay:[2,1]}),it("gal",1,[8.9,18,21.1,23],7.5,4.4,"l",{fl:0,cl:Vt,sc:"grotesque",ext:"B",fur:"busts",pale:"#efe6d2"}),it("hall",1,[8.9,.9,21.1,16.9],7.5,7,"c",{fl:3,fb:[[0,.4,7,"#b4aa98"],[.4,.58,7,"#b8863c"],[.58,.66,7,"#7a3a30"]],cl:$t,sc:"king",ext:"F",fur:"hall",note:"Alexander the Great meets the queen of the Amazons, by Andrea Semino. The painted columns are ours."}),it("sof",1,[1,.9,8.2,9],7.5,4.8,"c",{fl:1,cl:pe,sc:"garden",ext:"FL",pic:1,fur:"sit",note:"The room of Sophonisba, by Lazzaro Tavarone. It shows this house and its lost garden."}),it("lep",1,[21.8,.9,29,9],7.5,4.8,"c",{fl:1,cl:Ce,sc:"battle",ext:"FR",pic:1,fur:"bed"})],doors:[J(0,15,.45,"x",2.3,4.1,1,{main:1}),J(0,15,12.3,"x",2.6,3.7,1),J(0,15,17.7,"x",2.6,3.7,1),J(0,15.1,23.3,"x",11.4,4.7,3),J(0,15.3,45.3,"x",11.4,4.7,3),J(0,8.6,20,"d",2,3.5,1),J(0,6.6,22.3,"x",2.4,3.4,1),J(1,3.15,22.3,"x",2.4,3.2,1),J(1,8.6,20,"d",1.6,2.9),J(1,15,17.45,"x",1.8,3.1),J(1,8.55,5,"d"),J(1,21.45,5,"d")],stairs:[Zn(0,[1.4,22.6,8.4,35.6],"F",.15,7.5,1)]},{n:6,up:0,X:61.7,Z:-4.8,W:31.2,D:23.4,H:13.9,b:1.75,name:"Palazzo Giovanni Battista Spinola",later:"later Doria",text:"Begun about 1563 by Bernardino Cantone and the Bergamasco. French bombs damaged it in May 1684. It was given a taller front.",cls:"On the Rolli lists.",own:1,priv:1,plan:"1622",rooms:[it("atr",0,[11.7,.9,19.5,9.4],.15,4.5,"l",{fl:0,cl:Yt,sc:"grotesque"}),it("gar",0,[1.5,24.3,29.7,44],.12,3.4,"o",{garden:2,niche:"B"}),it("hall",1,[8.5,.9,22.7,9.4],6.9,6.6,"c",{fl:3,fb:[[0,.36,7,"#b4aa98"],[.36,.5,7,"#7a3a30"]],fl0:1,fb0:[[0,.34,4,"#6a6a6c"]],cl:$t,sc:"king",ext:"F",pic:2,fur:"hall",note:"Oberto Spinola before the emperor Barbarossa, by Andrea Semino."}),it("l1",1,[.9,.9,7.8,9.4],6.9,4.3,"c",{fl:1,cl:Ce,sc:"phaethon",ext:"FL",fur:"sit",note:"The fall of Phaethon, by Luca Cambiaso."}),it("r1",1,[23.4,.9,30.3,9.4],6.9,4.3,"c",{fl:1,cl:pe,sc:"sky",ext:"FR",pic:2,fur:"bed"})],courts:[{k:0,o:[8.9,10,22.3,22.5],v:[11.6,12.7,19.6,19.8],nx:3,nd:3,y:.15,h:5.1,up:6.9,uh:4.4,cl:"#d2b880",fl:9,well:1}],doors:[J(0,15.6,.45,"x",2.2,3.8,1,{main:1}),J(0,15.6,9.7,"x",6.6,4.2,3),J(0,8.55,11.15,"d",1.9,3.1,1),J(1,8.55,21.2,"d",1.9,2.9,1),J(0,15.6,23.4,"x",7.4,4.2,3),J(1,15.6,9.7,"x",1.7,2.9),J(1,8.15,5,"d"),J(1,23.05,5,"d")],stairs:[dn(0,[.9,10,8.2,22.3],"R",.15,6.9,2.3)]},{n:7,up:1,X:117.6,Z:5.05,W:21.5,D:62.5,Dx:34.95,H:19.2,b:1.95,name:"Palazzo Nicolosio Lomellino",later:"later Podest\xE0",text:"Built in the 1560s for Nicolosio Lomellino. Marcello Sparzo covered the front with white stucco: winged figures, garlands and arms on pale blue.",cls:"On the Rolli lists.",plan:"1622",own:1,rooms:[it("atr",0,[6.3,.9,15.2,7.4],.15,5.1,"oval",{fl:4,cl:$i,note:"The oval hall, white stucco on blue, by Marcello Sparzo."}),it("pas",0,[6.3,8,15.2,15.6],.15,4.2,"x",{fl:4,cl:"#d8d4c8",bay:[3,2]}),it("por",0,[6.3,16.2,15.2,19.4],.15,4.6,"x",{fl:4,cl:"#d8d4c8",bay:[3,1]}),it("crt",0,[6.3,20,15.2,27.4],.12,18.8,"o",{fl:4,cl:$i,facade:2,e:5.33}),it("crt",0,[6.3,20,15.2,33.8],.12,18.8,"o",{fl:2,cl:$i,facade:2,nym:1,b:5.33,note:"Two tritons hold up scrolls in the grotto at the end. Domenico Parodi made it in the 1700s."}),it("hall",1,[5.65,.9,15.85,8.1],6.75,5.2,"l",{fl:1,cl:"#dcd2bc",ext:"F",e:5.33,note:"The New World, by Bernardo Strozzi, painted in 1623 to 1625."}),it("hall",1,[5.65,.9,13.35,8.1],6.75,5.2,"l",{fl:3,cl:"#d8cdb4",ext:"F",b:5.33,note:"The New World, by Bernardo Strozzi."}),it("str",1,[13.85,.9,15.85,8.1],6.75,3.9,"c",{fl:3,cl:"#d2cabb",ext:"F",b:5.33,own0:1}),it("l1",1,[.8,.9,5.2,5.5],6.75,4.9,"l",{fl:1,cl:"#d8cfba",ext:"FL",note:"Astrology. Strozzi never finished this vault: the white garland is only drawn."}),it("cab",1,[.8,5.95,5.2,7.6],6.75,3.4,"b",{fl:1,cl:"#d8cfba"}),it("r1",1,[16.3,.9,20.7,5.5],6.75,4.9,"l",{fl:1,cl:"#d8cfba",ext:"FR",note:"A woman at the helm of a ship, and tritons with the flag of Genoa, by Bernardo Strozzi."}),it("r2",1,[16.3,6,20.7,11.2],6.75,4.4,"c",{fl:1,cl:"#d8cfba",ext:"R",own0:1}),it("ante",1,[6.3,8.7,15.2,15.6],6.75,4.9,"l",{fl:1,cl:"#dcd4c0",note:"Soldiers, in seven half-moons, painted in the 1590s."}),it("log",1,[6.3,16.2,15.2,19.4],6.75,4.2,"x",{fl:4,cl:$i,bay:[3,1],open:1}),it("ter",1,[15.8,16.2,20.4,34.6],6.75,3,"o",{fl:4,cl:Yt,rail:"L"}),it("upg",1,[1,35.2,20.4,62],6.75,3.4,"o",{garden:3,own0:2,cl:"#8f8a78",note:"The garden on the hill, a storey above the street."})],doors:[J(0,10.75,.45,"x",2.1,3.9,1,{main:1}),J(0,10.75,7.7,"x",2.6,3.6,1),J(0,10.75,15.9,"x",2.6,3.6,1),J(0,10.75,19.7,"x",8.2,4.4,3),J(0,5.95,9.15,"d",1.9,3.1,1),J(1,5.95,18.25,"d",1.8,2.9,1),J(1,10.75,8.4,"x",1.6,2.9),J(1,10.75,15.9,"x",1.8,2.9,1),J(1,15.5,17.8,"d",1.5,2.7),J(1,18.1,34.9,"x",3,2.8,1),J(1,5.42,3.1,"d",1.15,2.45),J(1,3.4,5.72,"x",1.1,2.3),J(1,16.07,3.1,"d",1.15,2.45),J(1,13.6,3.1,"d",1.15,2.45,0,{b:5.33}),J(1,18.5,5.75,"x",1.15,2.4)],stairs:[dn(0,[.9,8,5.6,19.4],"R",.15,6.75,2.3)]},{n:8,up:0,X:96.1,Z:-4.65,W:29.1,D:22.6,H:17,b:2.85,name:"Palazzo Lazzaro and Giacomo Spinola",later:"this half later Saluzzo",text:"Begun in 1583. One front, but two houses, made alike for two brothers of the Spinola family.",cls:"On the Rolli lists.",own:1,priv:1,plan:"1622",rooms:[...Un.rooms,...or(Un.rooms,29.1).map(r=>r.id==="hallm"?{...r,fl:12,fb:[[0,.34,5]],note:"Doge Antoniotto Adorno frees Pope Urban VI, besieged at Nocera in 1385. Lazzaro Tavarone painted this story here in 1624."}:{...r,note:r.k?r.note:void 0})],doors:[...Un.doors,...or(Un.doors,29.1).map(r=>r.main?{...r,main:2}:r)],stairs:[...Un.stairs,...or(Un.stairs,29.1)],second:{n:10,name:"Palazzo Lazzaro and Giacomo Spinola",later:"this half later Cattaneo Adorno",text:"The other half of the same building. The Adorno family came in 1609.",cls:"On the Rolli lists."}},{n:9,up:1,X:193.2,Z:5,W:38.5,D:62,H:20,b:2.1,name:"Palazzo Nicol\xF2 Grimaldi",later:"later Doria Tursi",text:"The largest house in the street. Nicol\xF2 Grimaldi, called the Monarch for his many titles, had it begun in 1565 by Domenico and Giovanni Ponzello. The town hall since the 1800s.",cls:"In 1576 one of only three houses fit for a pope, an emperor or a king.",plan:"1818",own:1,rooms:[it("atr",0,[11.85,.9,26.75,20.7],.15,7.6,"l",{fl:0,cl:Vt,rise:1.6}),it("ante",1,[11.5,16.7,27.1,20.7],9.2,4.6,"x",{fl:0,cl:Vt,bay:[4,1],ext:"B"}),it("hall",1,[11.5,.9,27.1,16.1],9.2,7,"c",{fl:3,cl:Vt,ext:"F"}),it("pag",1,[1,.9,10.8,9],9.2,4.8,"c",{fl:5,cl:Vt,ext:"FL"}),it("r1",1,[27.8,.9,37.5,9],9.2,4.8,"c",{fl:3,cl:pe,ext:"FR"})],courts:[{k:0,o:[8.1,21.3,30.5,51.5],v:[12.8,25.5,25.8,47.5],nx:3,nd:5,y:2.7,h:5.7,up:9.2,uh:5,cl:"#d98f6a",fl:4}],doors:[J(0,19.3,.45,"x",2.6,4.9,1,{main:1}),J(0,19.3,21,"x",3.9,4.35,1,{y:2.7}),J(0,14.33,21,"x",3.9,4.35,1,{y:2.7,see:1}),J(0,24.27,21,"x",3.9,4.35,1,{y:2.7,see:1}),J(0,19.3,51.8,"x",4.6,4.7,1),J(1,9.15,51.8,"x",2.2,3.3,1),J(1,29.45,51.8,"x",2.2,3.3,1),J(1,19.3,21,"x",1.8,3.2),J(1,19.3,16.4,"x",1.8,3.2),J(1,11.15,5,"d",1.5,2.45),J(1,27.45,5,"d",1.5,2.45)],stairs:[{k:0,y0:.15,y1:2.7,inroom:"atr",r:[16.8,12.1,21.8,20.7],flat:1,segs:[[16.8,12.1,21.8,20.7,"+d",.15,2.7]]},{k:0,y0:2.7,y1:9.2,r:[7.9,52.1,30.7,59.7],niche:1,segs:[[16.9,52.1,21.7,56.9,"+d",2.7,5.6],[16.9,56.9,21.7,59.7,0,5.6,5.6],[10.4,56.9,16.9,59.7,"-x",5.6,9.2],[7.9,56.9,10.4,59.7,0,9.2,9.2],[7.9,52.1,10.4,56.9,0,9.2,9.2],[21.7,56.9,28.2,59.7,"+x",5.6,9.2],[28.2,56.9,30.7,59.7,0,9.2,9.2],[28.2,52.1,30.7,56.9,0,9.2,9.2]]}]},{n:11,up:1,X:254.7,Z:5.15,W:26.3,D:40.5,H:21.4,b:-9,fb:5.5,name:"Palazzo Luca Grimaldi",later:"the White Palace, Palazzo Bianco",text:"Older than the street: Luca Grimaldi built here between 1530 and 1540, with the entrance on another side. In 1711 Maria Durazzo Brignole Sale had it remade, with a door on the street. The Duchess of Galliera left it to the city.",cls:"On the Rolli lists.",plan:"1818",open:6.25,own:1,rooms:[it("atr",0,[9,.9,17.6,15.2],.15,6.6,"l",{fl:0,cl:Vt,rise:1.5}),it("hall",1,[7.6,.9,18.8,15.2],9,5.6,"c",{fl:5,cl:Vt,sc:"sky",ext:"F",pic:3,fur:"hall",note:"The subjects hang here. The paint is ours."}),it("l1",1,[.9,.9,7,15.2],9,4.8,"c",{fl:5,cl:Ce,ext:"FL",pic:3}),it("r1",1,[19.4,.9,25.4,15.2],9,4.8,"c",{fl:5,cl:pe,ext:"FR",pic:3,fur:"bench"})],courts:[{k:0,o:[6.2,15.8,20.4,39.6],v:[8.9,21.4,17.7,34],nx:3,nd:4,y:2.6,h:5.5,up:9,uh:4.6,cl:Vt,fl:0}],doors:[J(0,13.3,.45,"x",2.5,4.6,1,{main:1}),J(0,13.3,15.5,"x",2.7,4.2,1,{y:2.6}),J(0,5.9,17.1,"d",1.9,3.1,1),J(1,5.9,28.9,"d",1.9,3,1),J(1,13.3,15.5,"x",1.7,3),J(1,7.3,8,"d"),J(1,19.1,8,"d")],stairs:[{k:0,y0:.15,y1:2.6,inroom:"atr",r:[11.9,9.6,14.7,15.2],flat:1,segs:[[11.9,9.6,14.7,15.2,"+d",.15,2.6]]},dn(0,[.9,16,5.6,30],"R",2.6,9,2.2)]},{n:12,up:0,X:131.1,Z:-4.75,W:22.3,D:16.9,H:16.8,b:2.05,wing:[14.6,16.9,22.3,33],name:"Palazzo Baldassarre Lomellini",later:"later Serra, then Campanella",text:"Begun in 1562 by Giovanni Ponzello. In the 1770s Charles de Wailly and Emanuele Andrea Tagliafichi made the oval hall and the Hall of the Sun. Bombs burned the Hall of the Sun in 1942.",cls:"On the Rolli lists.",own:1,priv:1,plan:"1622 and 1818",rooms:[it("atr",0,[7.2,.9,15.1,11.2],.15,4.7,"l",{fl:0,cl:Yt,sc:"trophy",oval:6.3}),it("lob",0,[15.8,.9,21.4,2.8],.15,4,"b",{fl:0,cl:Yt}),it("bac",0,[.9,11.8,14,16],.15,4.5,"x",{fl:0,cl:Yt,bay:[3,1]}),it("gar",0,[1,17.8,13.8,31],.12,3.4,"o",{garden:1}),it("lob1",1,[16.1,.9,21.4,2.8],7.2,3.6,"b",{fl:0,cl:Yt,ext:"F"}),it("hall",1,[6.6,.9,15.7,11.2],7.2,9.1,"c",{fl:12,fb:[[0,.42,5]],fl0:1,fu:6.3,fb0:[[0,.34,4,"#6a6a6c"]],hi:[12.4,13.75],cl:$t,sc:"aeneas",ext:"F",sun:[6.3,7.58],pic:2,fur:"hall",note:"Before 1773 the stories of Aeneas. Then the Hall of the Sun, all mirrors and gold, until the bombs of 1942."}),it("l1",1,[.9,.9,6,11.2],7.2,4.4,"c",{fl:1,cl:pe,sc:"sabines",ext:"FL",fur:"sit",pic:1})],doors:[J(0,11.15,.45,"x",2.1,3.8,1,{main:1}),J(0,15.45,1.95,"d",1.5,3),J(0,17.2,3.1,"x",2.2,3.1,1),J(1,20,3.1,"x",2.2,2.9,1),J(1,15.9,1.95,"d",1.3,2.7),J(0,11.15,11.5,"x",2,3.3,1),J(0,7.4,16.9,"x",8.4,4,3),J(1,6.3,10.15,"d",1.3,2.7)],stairs:[Zn(0,[15.8,3.4,21.4,15.4],"F",.15,7.2)]},{n:14,up:0,X:156.3,Z:-4.6,W:36.9,D:31,H:12.4,b:5.35,name:"Palazzo delle Torrette",later:"numbers 14 and 16",text:"Not one of the Rolli palaces. Giacomo Viano built it from 1716 for the Doria family, to give their great palace opposite a fine front to look at.",cls:"",priv:1,plan:"",plate:14,rooms:[it("pas",0,[15,.9,21.9,8],.15,4.4,"l",{fl:4,cl:"#e2d2a0"}),it("crt",0,[10.4,8.6,26.5,20],.12,12,"o",{fl:4,cl:"#e2c88a",facade:1})],doors:[J(0,18.45,.45,"x",3.4,4.6,1,{main:1}),J(0,18.45,8.3,"x",3.4,4.2,1)],stairs:[]},{n:18,up:0,X:194.8,Z:-4.5,W:26.2,D:33,H:23.2,b:4.1,name:"Palazzo Rodolfo and Francesco Brignole Sale",later:"the Red Palace, Palazzo Rosso",text:"The last great house of the street, built from 1671 to 1677 by Pietro Antonio Corradi for two brothers, with a noble floor for each. Maria Brignole Sale gave it to the city in 1874.",cls:"Too young for the Rolli lists.",plan:"1818",own:1,rooms:[it("atr",0,[8.6,.9,17.7,13],.15,5,"x",{fl:0,cl:Vt,bay:[3,4]}),it("hall1",1,[7.4,.9,18.8,13],7.6,5.2,"c",{fl:3,cl:Vt,sc:"sky",ext:"F",pic:3,fur:"hall"}),it("a1",1,[.9,.9,6.8,7],7.6,4.6,"c",{fl:5,cl:pe,ext:"FL",pic:3,sc:"grotesque"}),it("b1",1,[.9,7.6,6.8,13.2],7.6,4.6,"c",{fl:5,cl:$t,ext:"L",pic:3}),it("c1",1,[.9,13.8,4.7,21],7.6,4.6,"c",{fl:5,cl:Ce,ext:"L",pic:3}),it("d1",1,[.9,21.6,4.7,29.4],7.6,4.6,"c",{fl:5,cl:$r,ext:"L",pic:3}),it("e1",1,[19.4,.9,25.3,7],7.6,4.6,"c",{fl:5,cl:pe,ext:"FR",pic:3,fur:"sit"}),it("f1",1,[19.4,7.6,25.3,13.4],7.6,4.6,"c",{fl:5,cl:Ce,ext:"R",pic:3}),it("hall2",2,[7.4,.9,18.8,13],15.2,4.9,"c",{fl:0,cl:$t,sc:"phaethon",ext:"F",pic:3,fur:"hall",note:"The fall of Phaethon, by Gregorio De Ferrari. It was lost in the war."}),it("a2",2,[.9,.9,6.8,7],15.2,4.4,"c",{fl:3,cl:pe,sc:"spring",ext:"FL",gild:1,note:"Spring, by Gregorio De Ferrari."}),it("b2",2,[.9,7.6,6.8,13.2],15.2,4.4,"c",{fl:3,cl:$t,sc:"summer",ext:"L",gild:1,note:"Summer, by Gregorio De Ferrari."}),it("c2",2,[.9,13.8,4.7,21],15.2,4.4,"c",{fl:3,cl:Ce,sc:"autumn",ext:"L",gild:1,note:"Autumn, by Domenico Piola."}),it("d2",2,[.9,21.6,4.7,29.4],15.2,4.4,"c",{fl:3,cl:$r,sc:"winter",ext:"L",gild:1,note:"Winter, by Domenico Piola."}),it("e2",2,[19.4,.9,25.3,7],15.2,4.4,"c",{fl:5,cl:Vt,sc:"ruins",ext:"FR",persp:"B",pers:"ruins",note:"Painted ruins with Diana and Endymion, by Paolo Gerolamo Piola."}),it("f2",2,[19.4,7.6,25.3,13.4],15.2,4.4,"c",{fl:5,cl:pe,sc:"muses",ext:"R",pic:1,fur:"bed",note:"The liberal arts, by Giovanni Andrea Carlone."})],courts:[{k:0,o:[5.4,13.6,20.8,30],v:[8.6,17.2,17.7,26.2],nx:3,nd:3,y:.15,h:5.9,up:7.6,uh:5,up2:15.2,uh2:4.6,cl:"#c8573c",fl:4}],doors:[J(0,13.15,.45,"x",2.4,4.4,1,{main:1}),J(0,13.15,13.3,"x",8.6,4.9,3),J(0,21.1,15.1,"d",1.9,3.2,1),J(1,21.1,28.3,"d",1.9,3,1),J(1,21.1,15.1,"d",1.9,3,1),J(2,21.1,28.3,"d",1.9,3,1),...[1,2].flatMap(r=>[J(r,13.15,13.3,"x",1.7,2.9),J(r,7.1,4,"d"),J(r,3.8,7.3,"x"),J(r,2.8,13.5,"x"),J(r,2.8,21.3,"x"),J(r,5.05,25.6,"d",1.3),J(r,19.1,4,"d"),J(r,22.4,7.3,"x")])],stairs:[dn(0,[21.4,14,25.3,29.4],"L",.15,7.6,2.2),dn(1,[21.4,14,25.3,29.4],"L",7.6,15.2,2.2)]}];for(let r of Kt)if([1,2,3,5,6,8,12].includes(r.n)){for(let t of r.doors)if(t.k>0&&t.w<2&&t.h<3.05&&t.h>2.2){let e=t.a==="x",n=r.rooms.filter(i=>i.k===t.k&&"cl".includes(i.v)&&(e?t.x>i.r[0]&&t.x<i.r[2]&&Math.min(Math.abs(t.d-i.r[1]),Math.abs(t.d-i.r[3]))<1:t.d>i.r[1]&&t.d<i.r[3]&&Math.min(Math.abs(t.x-i.r[0]),Math.abs(t.x-i.r[2]))<1));n.length&&(t.h=Math.max(2.2,Math.min(t.h,Math.min(...n.map(i=>i.h))*.64-.4)))}}var Oe=(r,t,e)=>r.up?[r.X-t,r.Z+e]:[r.X+t,r.Z-e];var jr=r=>{let t=r.up?r.X-r.W:r.X,e=r.doors.filter(i=>i.main).map(i=>Oe(r,i.x,0)[0]),n=i=>{let s=t+r.W*i;return s-1.9<t+.5?-9:Math.min(...e.map(a=>Math.min(Math.abs(s-1.9-a),Math.abs(s+.2-a)+.6)),9)};return t+r.W*[.78,.72,.84,.66,.9,.94,.58,.5,.42,.35,.28].reduce((i,s)=>n(i)>=2.3||n(i)>=n(s)?i:s)},X2=Kt.flatMap(r=>r.doors.filter(t=>t.main).map(t=>{let e=t.main===2?{...r,...r.second}:r,[n,i]=Oe(r,t.x,-1.5);return{p:r,n:e.n,x:n,z:i,b:r.up?90:-90,w:t.w,h:t.h,dx:t.x,q:e,open:r.open??r.b+.8}}));var ht=U.stone,Rt=U.plaster,Tt="#ddd6c8",Fn="#4e5458",Je="#40543f",Ji="#8b8f8c";function je(r,t=1){let e=Zr(r),n=Kr(r,[]),i=(C,d,o,c,f,g,y,v=ht,w)=>r.box([C,d,o],[c,f,g],y,v,w),s=(C,d,o,c,f,g,y=[],v=.5,w=Rt,p=0,T=[.8,.55],R=1)=>{let P=y.filter(N=>N[2]>C&&N[0]<d&&N[3]>o&&N[1]<c),b=(N,k,z)=>Math.min(z,Math.max(k,N)),D=[...new Set([C,d,...P.flatMap(N=>[b(N[0],C,d),b(N[2],C,d)])])].sort((N,k)=>N-k),F=[...new Set([o,c,o+.5,c-.6,...P.flatMap(N=>[b(N[1],o,c),b(N[3],o,c)])])].filter(N=>N>=o&&N<=c).sort((N,k)=>N-k),B=N=>N<=o+.01?T[0]:N>=c-.01?T[1]:1;for(let N=0;N<D.length-1;N++)for(let k=0;k<F.length-1;k++){let z=D[N],V=D[N+1],H=F[k],K=F[k+1];if(V-z<.002||K-H<.002)continue;let j=(z+V)/2,O=(H+K)/2;P.some(q=>j>q[0]&&j<q[2]&&O>q[1]&&O<q[3])||r.quad([[z,H,f],[V,H,f],[V,K,f],[z,K,f]],[0,0,R],g,w,[B(H),B(H),B(K),B(K)],v,p)}},a=(C,d,o,c,f,g,y,{w:v=1.05,h:w=.46,out:p=.07,style:T="flat"}={})=>{let R=Math.max(1,Math.round((c-o)/w)),P=(c-o)/R;for(let b=0;b<R;b++){let D=o+b*P,F=D+P,B=[[C,d]];for(let N of y)N[3]>D+.04&&N[1]<F-.04&&(B=B.flatMap(([k,z])=>N[2]<=k||N[0]>=z?[[k,z]]:[[k,N[0]],[N[2],z]].filter(V=>V[1]-V[0]>.1)));for(let[N,k]of B){let z=Math.max(1,Math.round((k-N)/v)),V=(k-N)/z,H=b%2&&z>1?V/2:0;for(let K=0;K<z+(H?1:0);K++){let j=Math.max(N,N+K*V-H)+.012,O=Math.min(k,N+(K+1)*V-H)-.012;if(O-j<.06)continue;let q=D+.012,Q=F-.012,W=G(j,D,f),X=f+p;if(T==="diamond"&&O-j>.25){let et=(j+O)/2,tt=(q+Q)/2,rt=f+p*(1.15+.85*W),ot=[[[j,q,f],[O,q,f],[et,tt,rt],[et,tt,rt],[0,-.55,.8]],[[O,q,f],[O,Q,f],[et,tt,rt],[et,tt,rt],[.5,0,.85]],[[O,Q,f],[j,Q,f],[et,tt,rt],[et,tt,rt],[0,.55,.8]],[[j,Q,f],[j,q,f],[et,tt,rt],[et,tt,rt],[-.5,0,.85]]];for(let vt of ot)r.quad(vt.slice(0,4),vt[4],g,ht,[.7,.7,1,1],W)}else r.quad([[j+.03,q+.03,X],[O-.03,q+.03,X],[O-.03,Q-.03,X],[j+.03,Q-.03,X]],[0,0,1],g,ht,[1,1,1,1],W),r.quad([[j,q,f],[O,q,f],[O-.03,q+.03,X],[j+.03,q+.03,X]],[0,-.8,.6],g,ht,[.5,.5,.9,.9],W),r.quad([[j+.03,Q-.03,X],[O-.03,Q-.03,X],[O,Q,f],[j,Q,f]],[0,.8,.6],g,ht,[1,1,.6,.6],W),r.quad([[j,q,f],[j+.03,q+.03,X],[j+.03,Q-.03,X],[j,Q,f]],[-.8,0,.6],g,ht,[.5,.9,.9,.5],W),r.quad([[O-.03,q+.03,X],[O,q,f],[O,Q,f],[O-.03,Q-.03,X]],[.8,0,.6],g,ht,[.9,.5,.5,.9],W)}}}},h=(C,d,o,c,f,g,y={})=>{let v=o;for(let[w,p]of f)i((C+d)/2,v+w/2,c+p/2,d-C+(y.turn??1)*p*2,w,p,g,ht,{ao:[1,.55],skip:"-z",seed:y.seed??.4,aux:y.aux??0}),v+=w;return v},u=(C,d,o,c,f,g=ht,y=1,v=8,w=0)=>{let p=[];for(let T=0;T<=5;T++){let R=Math.PI*T/5;p.push([-Math.cos(R)*c*y,Math.max(.002,Math.sin(R)*c)])}e.turn(C,d,o,p,f,g,v)},l=(C,d,o,c,f,g,{h:y=d*.19,out:v=.24,br:w=0,t:p=.09}={})=>{h(C-d/2,C+d/2,o,c,[[.07,v*.5],[.06,v]],g),o+=.13;let T=f==="seg"||f==="arch",R=T?10:2,P=b=>{let D=b/R*2-1;return[C+D*d/2,o+(T?(1-D*D)*y*1.02:(1-Math.abs(D))*y)]};for(let b=0;b<R;b++){let D=P(b),F=P(b+1),B=(b+.5)/R*2-1;if(w&&Math.abs(B)<(T?.3:0))continue;r.quad([[D[0],o,c+.03],[F[0],o,c+.03],[F[0],F[1],c+.03],[D[0],D[1],c+.03]],[0,0,1],g,ht,[.6,.6,.45,.45],.3);let N=Math.hypot(F[0]-D[0],F[1]-D[1]),k=[(D[0]+F[0])/2,(D[1]+F[1])/2];for(let[z,V]of[[0,v],[1,v*1.18]])i(k[0],k[1]+p*(.5+z*.8),c+V/2,N*(w&&!T?.72:1)+.03,p*.8,V,g,ht,{rot:[0,0,Math.atan2(F[1]-D[1],F[0]-D[0])],ao:[1,.6],skip:"-z"})}},m=(C,d,o,c,f,g,y)=>{i(C,d-c*.28,o+g*.36,f,c*.5,g*.72,y,ht,{ao:[1,.5]}),i(C,d-c*.72,o+g*.2,f*.8,c*.42,g*.4,y,ht,{ao:[.8,.5]}),r.rod([C-f/2-.01,d-c*.16,o+g*.72],[C+f/2+.01,d-c*.16,o+g*.72],c*.15,y,ht,8)},S=(C,d,o,c,f,g,y="ion",{out:v=.13,fl:w=0,cap:p=g,aux:T=0}={})=>{let R=o-d,P=f*.62,b=f*.42;i(C,d+b/2,c+v*.68,f*1.28,b,v*1.36,g,ht,{ao:[1,.6],skip:"-z",aux:T}),i(C,d+b+.03,c+v*.6,f*1.12,.06,v*1.2,g,ht,{skip:"-z",aux:T});let D=d+b+.06,F=o-P;if(y==="band"){let B=Math.max(3,Math.round((F-D)/.55));for(let N=0;N<B;N++)i(C,D+(N+.5)*(F-D)/B,c+v*(N%2?.5:.72),f*(N%2?1:1.18),(F-D)/B-.02,v*(N%2?1:1.44),g,ht,{skip:"-z",seed:G(C,N),aux:T})}else if(i(C,(D+F)/2,c+v/2,f,F-D,v,g,ht,{skip:"-z",seed:G(C,d),aux:T}),w)for(let B=0;B<w;B++)i(C+(B-(w-1)/2)*f*.86/w,(D+F)/2,c+v+.012,f*.42/w,F-D-.2,.03,g,ht,{skip:"-z-y+y",seed:.7,aux:T});if(i(C,F+.03,c+v*.62,f*1.1,.05,v*1.24,p,ht,{skip:"-z",aux:T}),y==="ion"){i(C,F+P*.42,c+v*.6,f*1.02,P*.5,v*1.2,p,ht,{skip:"-z",aux:T});for(let B of[-1,1])r.rod([C+B*f*.52,F+P*.42,c],[C+B*f*.52,F+P*.42,c+v*1.55],P*.3,p,ht,9)}else if(y==="cor")for(let B=0;B<2;B++)for(let N=-1;N<=1;N++)i(C+N*f*.36,F+P*(.28+B*.34),c+v*(1.05+B*.2),f*.3,P*.36,.07,p,ht,{rot:[.35,0,0],aux:T});else i(C,F+P*.45,c+v*.62,f*1.16,P*.28,v*1.3,p,ht,{skip:"-z",aux:T});i(C,o-P*.12,c+v*.72,f*1.34,P*.24,v*1.5,p,ht,{skip:"-z",ao:[1,.6],aux:T})},A=Yr(r,t),{mask:I,shield:L,statue:M,garland:E,bust:x}=A;return{A:e,K:n,B:i,wall:s,blocks:a,mould:h,ball:u,gable:l,scroll:m,pilaster:S,mask:I,shield:L,statue:M,garland:E,bust:x,grille:([C,d,o,c],f,g=.16)=>{let y=Math.round((o-C)/.15);for(let v=1;v<y;v++){let w=C+(o-C)*v/y;r.rod([w,d,f],[w,d+.15,f+g],.012,"#26231f",U.metal,4),r.rod([w,d+.15,f+g],[w,c,f+g*.5],.012,"#26231f",U.metal,4)}for(let v=d+.45;v<c;v+=.5)i((C+o)/2,v,f+g*.8,o-C,.035,.03,"#26231f",U.metal)},carve:A}}var Qr={1:{n:7,base:[6.7,"flat","#aaa598","#8b877d"],wall:"#cfc9bb",tr:Tt,fl:[{y:1.75,w:1.15,h:1.9,ped:"seg",gr:1,br:1},{y:4.9,w:1,h:.9,k:"m"},{y:8,w:1.3,h:2.7,ped:"tri",bal:1},{y:12.3,w:1.1,h:1,k:"m"}],ord:[7.2,14.7,.62,"dor"],key:6.72,door:{t:"col",ped:"arch",br:1},par:.9,mo:1,sh:Je},2:{n:5,xs:[2.7,8.1,11.8,15.5,20.9],wall:"#c99d4c",tr:"#cfc4ab",soc:1.1,fl:[{y:1.9,w:1.15,h:1.9,ped:"flat",gr:1},{y:5,w:1,h:.85,k:"m"},{y:7.7,w:1.3,h:2.7,ped:"flat"},{y:12.2,w:1.1,h:1.3,k:"m"}],edge:"heroes",bands:[6.6],door:{t:"arch",stat:1},par:.8,up:{b:6.3,h:4.6,glass:1},sh:Je},3:{n:7,xs:[2.1,5.7,10.5,14.55,18.6,23.4,27],base:[6.1,"diamond","#8f8676","#7c7466"],wall:"#d2a95a",tr:"#cfc7b4",fl:[{y:1.5,w:1.15,h:2.2,ped:"flat",gr:1},{y:7.5,w:1.25,h:2.5,ped:"tri",only:[0,6]}],logg:1,bands:[6.1,11.95],door:{t:"tel",ped:"tri"},par:0,sh:Je},4:{n:7,base:[6.7,"flat","#a88a78","#94796a"],wall:"#b8a08e",tr:Tt,fl:[{y:1.7,w:1.15,h:2,ped:"seg",gr:1,br:1},{y:4.95,w:1,h:.85,k:"m"},{y:8,w:1.3,h:2.6,ped:"alt"},{y:12,w:1.1,h:.9,k:"m"},{y:14.7,w:.9,h:.55,k:"f"}],ord:[7.3,14.1,.72,"ion",5],bands:[6.75],balc:[7.35,2,6],door:{t:"col",ped:"tri",arms:1},par:.9,up:{b:5.75,h:4.9,win:1},mo:1,sh:Ji},5:{n:7,wall:"#cdb791",tr:"#b9ad95",soc:1.2,fl:[{y:1.9,w:1.2,h:2,gr:1,ped:"flat"},{y:5.1,w:1.05,h:.9,k:"m"},{y:8.3,w:1.4,h:2.8,ped:"flat"},{y:13.2,w:1.2,h:1.6,ped:"none"}],mural:[[1.2,6.5],[7.2,12.1],[12.5,16.8]],bands:[6.7,12.2],door:{t:"col",ped:"flat"},par:0,sh:Je,mo:1},6:{n:5,wall:"#cdb070",tr:Tt,soc:1,fl:[{y:1.9,w:1.25,h:1.9,ped:"flat",gr:1},{y:4.7,w:1,h:.85,k:"m"},{y:7.6,w:1.4,h:2.7,ped:"flat"}],bands:[6.2],door:{t:"col",ped:"tri"},par:0,up:{b:5.15,h:6.4,win:2,pil:1},sh:Je},7:{n:5,wall:"#98a9b2",tr:"#e6e0d2",soc:1.1,stucco:1,fl:[{y:1.9,w:1.25,h:1.9,ped:"none",gr:1},{y:4.9,w:1.1,h:.9,k:"m"},{y:7.7,w:1.4,h:2.9,ped:"seg"},{y:13,w:1.25,h:1.9,ped:"none"}],bands:[6.4,12.2],door:{t:"lom"},par:0,mo:1,sh:Ji},8:{n:8,wall:"#a8a69d",tr:"#cac5b6",soc:1,rb:1,fl:[{y:1.8,w:1.2,h:1.9,ped:"flat",gr:1},{y:4.7,w:1.05,h:.9,k:"m"},{y:7.6,w:1.35,h:2.7,ped:"alt"},{y:11.9,w:1.1,h:1,k:"m"},{y:14.4,w:1,h:.9,k:"f"}],ord:[7.1,13.5,.6,"dor",4,"ends"],mural:[[7.2,11.4]],mg:1,bands:[6.5,13.6],door:{t:"rust",ped:"tri"},par:0,mo:1,sh:Je},9:{n:11,xs:[2.3,5.7,9.1,12.5,15.9,19.3,22.7,26.1,29.5,32.9,36.3],wall:"#b9a090",tr:Tt,soc:1.4,panel:1,rb2:1,fl:[{y:2.6,w:1.45,h:2.9,ped:"flat",mask:1,gr:1},{y:6.5,w:1.2,h:1,k:"m"},{y:10.6,w:1.5,h:3.1,ped:"alt"},{y:15.3,w:1.2,h:1,k:"m",mask:1}],low:[1.5,8.5,.95,"band"],ord:[10,17.2,.95,"ion",5],pc:"#c99e8c",bands:[8.5],balz:9,door:{t:"col",ped:"arch",br:1,arms:1,stat:2},par:1,mo:2},11:{n:7,wall:"#dcb27a",tr:"#e6d6bc",soc:1.2,fl:[{y:2.3,w:1.4,h:2.6,ped:"flat",gr:1},{y:6.2,w:1.2,h:1.1,k:"m",rail:1},{y:9.9,w:1.5,h:3.1,ped:"seg"},{y:15.2,w:1.3,h:1.7,ped:"none"},{y:18.6,w:1.1,h:.9,k:"m"}],low:[1.2,8.2,.8,"band"],ord:[9,18,.8,"cor"],pc:"#e0c0a4",bands:[8.3,18.1],balc:[9.05,2,4],door:{t:"col",ped:"seg",shell:1},par:.9,mo:1,sh:Je},12:{n:5,xs:[2.6,7.4,11.15,14.9,19.7],wall:"#b5a892",tr:"#d6cdb9",base:[4.4,"flat","#9c9282","#857c6e"],stucco:2,fl:[{y:1.7,w:1.2,h:1.9,gr:1,ped:"none"},{y:4.9,w:1,h:.8,k:"m"},{y:8,w:1.35,h:2.7,ped:"alt"},{y:12.4,w:1.1,h:1.6,ped:"none"}],bands:[6.6,11.9],balc:[7.1,0,4,1],door:{t:"arch",ped:"arch",br:1,lie:1},par:0,alt:1,mo:1,sh:Ji},14:{n:11,wall:"#e3cb84",tr:"#d8945a",soc:1,fl:[{y:1.3,w:1.3,h:2.2,ped:"none",gr:1},{y:5.9,w:1.25,h:2.4,ped:"flat",rail:2},{y:9.7,w:1.1,h:1,k:"m"}],bands:[5],door:{t:"arch"},par:.9,sh:Ji},18:{n:7,wall:"#a3503c",tr:"#e2d3b6",soc:1.3,rb3:1,fl:[{y:2,w:1.4,h:2.5,ped:"flat",lion:1,gr:1},{y:5.5,w:1.1,h:.9,k:"m"},{y:8.3,w:1.45,h:3,ped:"alt"},{y:12.3,w:1.1,h:.9,k:"m"},{y:15.8,w:1.4,h:2.7,ped:"seg"},{y:19.6,w:1.1,h:1,k:"m"}],ord:[7.6,21.2,.8,"cor"],low:[1.3,6.9,.8,"dor"],pc:"#dcc7a2",bands:[7,14.5],balc:[7.65,2,4],bal2:[15.2,2,4],door:{t:"col",ped:"arch",br:1,lions:1},par:0,mo:2,sh:Je}},cr=Qr;function ta(r,t){let e=je(r),{A:n,K:i,B:s}=e;for(let E of Kt){let x=Qr[E.n],{W:_,D:C,H:d}=E;r.at(E.X,0,E.Z,E.up?2:0,()=>a(E,x,_,C,d))}function a(E,x,_,C,d){C=E.Dx??C;let o=E.fb??E.b,c=(O=o,q=99,Q=null)=>r.when(O,q,9,Q),f=o+d/30+.06,g=E.n*.061,y=x.xs??Array.from({length:x.n},(O,q)=>_*(q+.5)/x.n),v=E.doors.filter(O=>O.main),w=_/x.n,p=[],T=[];c();let R=x.tr,P=x.pc??R;for(let O of v){let q=[O.x-O.w/2,0,O.x+O.w/2,O.h];T.push(q),p.push(()=>m(E,x,O,q))}x.fl.forEach((O,q)=>y.forEach((Q,W)=>{if(O.only&&!O.only.includes(W)||v.some(et=>Math.abs(Q-et.x)<et.w/2+(O.y<5.3?1.15:0)&&O.y<et.h+(O.y<5.3?2.2:.5)))return;let X=[Q-O.w/2,O.y,Q+O.w/2,O.y+O.h];T.push(X),p.push(()=>l(E,x,O,X,W,q))})),x.logg&&(T.push([8.3,6.7,20.8,11.9]),p.push(()=>{for(let X=0;X<5;X++){let et=8.3+2.5*(X+.5),tt=2.5/2-.17;n.fill(et-tt,et+tt,9.9,tt,11.9,0,.5,x.wall,Rt,{n:12,seed:g,back:1,under:R}),n.ring(et,tt,9.9,tt,.2,0,[R],11,{key:1})}for(let X=0;X<=5;X++){let et=8.3+2.5*X;s(et,11.15,-.25,.34,1.5,.5,x.wall,Rt,{seed:g}),X&&X<5?(n.column(et,7.6,-.25,2.35,.15,Tt,10),s(et,7.15,-.25,.46,.9,.46,Tt),s(et,9.92,-.25,.42,.12,.5,Tt)):s(et,8.8,-.25,.34,4.2,.5,x.wall,Rt,{seed:g})}for(let X=0;X<5;X++)n.rail(8.3+2.5*X+.23,8.3+2.5*(X+1)-.23,6.7,-.2,.9,Tt,{post:9});for(let X=1;X<5;X++)e.ball(8.3+2.5*X,7.72,.02,0,Tt);s((8.3+20.8)/2,6.68,-.25,20.8-8.3,.08,.5,Tt)}));let b=T.filter(O=>O[3]-O[1]>0);e.wall(0,_,0,E.n===3?12.3:d,0,x.wall,b,g,Rt,x.stucco===1?1:0),x.base&&e.wall(0,_,0,x.base[0],.014,x.base[3],b,g,ht,0),E.n===3&&I(_,d,x,g,R);let D=O=>[O.x-O.w/2-.62,0,O.x+O.w/2+.62,O.h+.3],F=T.map(O=>[O[0]-.24,O[1]-.16,O[2]+.24,O[3]+.24]),B=v.map(D);if(x.base){let[O,q,Q,W]=x.base;e.blocks(0,_,1.15,O,0,Q,[...F,...B],{style:q,w:q==="diamond"?.62:1.1,h:q==="diamond"?.44:.47,out:.06}),e.blocks(0,_,0,1.1,0,W,[...B,...F],{w:1.5,h:.55,out:.13})}else{let O=x.soc??1;e.blocks(0,_,0,O,0,"#8a867c",[...B],{w:1.7,h:O/2,out:.09});for(let[q,Q]of h(0,_,B))e.mould(q,Q,O,0,[[.07,.12]],"#9a958a",{turn:0})}if(x.rb||x.rb2||x.rb3){let O=x.rb3?.5:.7;for(let q of[O,_-O])e.blocks(q-O,q+O,1.1,x.bands[0]-.1,0,x.rb3?P:x.rb2?x.pc:"#b5b1a6",[...F],{w:1.4,h:.5,out:.1})}if(x.panel){for(let O=0;O<y.length-1;O++);e.blocks(0,_,1.45,8.3,0,"#9da0a0",[...F,...B],{w:1.5,h:.62,out:.05})}let N=[...y.slice(0,-1).map((O,q)=>(O+y[q+1])/2)],k=[x.ord?.[2]*.75||.5,_-(x.ord?.[2]*.75||.5)],z=(O,q)=>{let[Q,W,X,et,tt,rt]=O;for(let ot of rt==="ends"?[...k,_/2]:[k[0],...N,k[1]])v.some(vt=>Math.abs(ot-vt.x)<vt.w/2+.75&&Q<vt.h)||e.pilaster(ot,Q,W,0,X,P,et,{fl:tt??0,out:.14,cap:R})};x.ord&&z(x.ord),x.low&&z(x.low);for(let O of x.bands??[])e.mould(0,_,O,0,[[.1,.07],[.22,.05],[.08,.16]],R,{turn:0});if(x.key){for(let O=.25;O<_-.3;O+=.5)for(let[q,Q,W,X]of[[0,.16,.4,.05],[-.17,0,.05,.34],[.02,-.13,.34,.05],[.17,-.03,.05,.2],[.05,.05,.2,.05]])s(O+q,x.key+.26+Q,.05,W,X,.05,"#d8d2c4",ht,{skip:"-z"});e.mould(0,_,x.key+.5,0,[[.08,.14]],R,{turn:0})}if(x.balz){let O=v[0];for(let[q,Q]of h(0,_,[[19.3-2.4,0,19.3+2.4,0]]))n.rail(q+.05,Q-.05,x.balz,.2,.95,Tt,{post:3.4});s(_/2,x.balz-.05,.18,_,.12,.42,Tt,ht,{ao:[1,.5]})}for(let[O,q]of x.mural??[]){let W=h(.35,_-.35,[...F.filter(X=>X[3]>O+.2&&X[1]<q-.2).map(X=>[X[0]-.12,0,X[2]+.12,0]),...B.filter(X=>X[3]>O).map(X=>[X[0]-.5,0,X[2]+.5,0])]);for(let[X,et]of W){if(et-X<.7)continue;let tt=Math.min(et-X,(q-O)*.62),rt=(X+et)/2,ot=G(rt,O)<.5?0:.5,vt=Kn("heroes",ot+.02,.02,ot+.48,.98);r.when(o+.62+.02*rt/_,99,3),r.quad([[rt-tt/2,O,.012],[rt+tt/2,O,.012],[rt+tt/2,q,.012],[rt-tt/2,q,.012]],[0,0,1],x.mg?"#a8a69d":"#c8a878",x.mg?U.mural:U.mural,[1,1,1,1],vt.map(At=>At[0]),vt.map(At=>At[1])),c()}}if(x.edge)for(let O of[.75,_-.75]){let q=Kn("heroes",.02,.02,.48,.98);for(let[Q,W]of[[1.4,6.4],[7.1,12],[12.1,16]])r.quad([[O-.6,Q,.012],[O+.6,Q,.012],[O+.6,W,.012],[O-.6,W,.012]],[0,0,1],"#c8a878",U.mural,[1,1,1,1],q.map(X=>X[0]),q.map(X=>X[1]))}if(x.stucco===1){let O=e.carve,q=[.75,...N,_-.75],Q=(W,X,et,tt,rt)=>{for(let ot=0;ot<20;ot++){let vt=ot/20*2*Math.PI,At=(ot+1)/20*2*Math.PI;r.rod([W+Math.cos(vt)*et,X+Math.sin(vt)*tt,.06],[W+Math.cos(At)*et,X+Math.sin(At)*tt,.06],rt,R,ht,6)}};for(let W of q)e.statue(W,7.1,.1,3.4,R,"herm"),e.scroll(W,7.1,0,.5,.5,.3,R),s(W,10.55,.14,.85,.14,.34,R,ht,{skip:"-z"}),s(W,10.72,.18,1,.1,.42,R,ht,{skip:"-z"});for(let W of q)O.trophy(W,5.05,.02,W<1||W>_-1?.86:1.02,R);for(let W of y)e.garland(W-1.55,W-.1,12.02,.05,.42,R,13,.085),e.garland(W+.1,W+1.55,12.02,.05,.42,R,13,.085),e.mask(W,11.95,.05,.52,R);r.when(o,5.33,9);for(let W of y)Q(W,11.35,.42,.5,.07),e.bust(W,10.93,.1,.82,R);r.when(o,99,9);for(let[W,X]of q.entries()){let et=X<1||X>_-1?.5:.72;r.sheet((tt,rt)=>{let ot=tt*2*Math.PI;return[X+Math.cos(ot)*et*rt,14+Math.sin(ot)*.95*rt,.025]},20,2,"#8fa0a8",Rt),Q(X,14,et,.95,.085),Q(X,14,et+.14,1.09,.035),O.put(W%2?"woman":"stand",X,13.18,.04,.9,R,{f:W%3?1:-1}),e.garland(X-et*.8,X+et*.8,15.28,.03,.22,R,7,.07);for(let tt of[-1,1])for(let rt=0;rt<4;rt++)e.ball(X+tt*(et+.2),14.9-.22*rt,.05,.085-.01*rt,R,ht,1.2,7)}for(let W of y){e.shield(W,16.85,.03,.62,R);for(let X of[-1,1])O.put("putto",W+X*.72,16.42,.05,.92,R,{f:X})}for(let W=0;W<y.length-1;W++)e.garland(y[W]+1.02,y[W+1]-1.02,17.05,.03,.5,R,13,.085)}if(x.stucco===2){for(let O of[.7,...N,_-.7]){e.statue(O,7.2,.08,2.9,R,"herm");for(let q=0;q<6;q++)e.ball(O+.08*Math.sin(q*2),14.6-.28*q,.04,.11,R,ht,1,6)}for(let O of y)e.garland(O-1.1,O+1.1,11.85,.02,.38,R,11,.07),Math.abs(O-11.15)>1&&u(O,6.15,R)}p.forEach(O=>O());for(let[O,q,Q,W]of[x.balc,x.bal2].filter(Boolean)){let X=y[q]-1.05,et=y[Q]+1.05,tt=(X+et)/2;s(tt,O-.06,.5,et-X,.14,1,Tt,ht,{ao:[1,.45]});for(let rt=q;rt<=Q;rt++)for(let ot of[-.62,.62])e.scroll(y[rt]+ot,O-.13,0,.5,.18,.85,Tt);if(W){for(let rt=X+.05;rt<et;rt+=.13)r.rod([rt,O,.93],[rt,O+.95,.93],.009,"#26231f",U.metal,4);s(tt,O+.96,.93,et-X,.04,.05,"#26231f",U.metal)}else n.rail(X,et,O,.85,.95,Tt,{post:2.4});for(let rt of[X+.1,et-.1])s(rt,O+.47,.45,.16,.94,.8,Tt,ht)}let V=O=>{if(e.mould(0,_,O-1,0,[[.1,.08],[.34,.05],[.1,.16],[.24,.12]],R,{turn:0}),e.mould(0,_,O-.22,0,[[.1,.52],[.12,.62],[.07,.7]],R,{turn:0}),x.mo){let q=Math.round(_/(x.mo===2?.72:.62));for(let Q=0;Q<q;Q++){let W=_*(Q+.5)/q;x.mo===2?e.scroll(W,O-.22,0,.5,.2,.5,R):s(W,O-.32,.24,.2,.2,.48,R,ht,{skip:"-z",ao:[.7,.5]})}}},H=x.up,K=o+d/30+.02;H?(c(o,H.b+.62),V(d),c()):E.n!==3&&V(d);let j=O=>{if(x.par){let q=d;x.par>.85&&E.n!==4?n.rail(.1,_-.1,O+.08,-.12,x.par,R,{post:_/x.n}):(s(_/2,O+x.par/2,-.15,_,x.par,.3,x.wall,Rt,{seed:g}),s(_/2,O+x.par+.05,-.15,_+.1,.1,.42,R))}};if(!H)j(d),L(E,_,C,d+.1,x,c);else{c(o,H.b+.64),j(d),L(E,_,C,d+.1,x,()=>{},.64+H.b),c(H.b,99,d);let O=d,q=H.h,Q=[],W=[];if(H.win||H.glass)for(let X of y)for(let[et,tt,rt]of H.win===2?[[O+.9,1.4,2.5],[O+4.6,1.1,.9]]:[[O+1.1,H.glass?2.3:1.25,H.glass?2.3:2.4]]){let ot=[X-tt/2,et,X+tt/2,et+rt];Q.push(ot),W.push(()=>l(E,x,{w:tt,h:rt,y:et,ped:H.win===2&&rt>2?"flat":"none",k:rt<1?"m":""},ot,0,9))}if(e.wall(0,_,O,O+q,0,x.wall,Q,g,Rt,0,[1,.55]),W.forEach(X=>X()),H.pil)for(let X of[.55,...N,_-.55])for(let et of X<1||X>_-1?[0]:[-.38,.38])e.pilaster(X+et,6.6,O+q-1.1,0,.5,R,"ion",{out:.12});S(E,_,C,O,O+q,x,g),V(O+q),L(E,_,C,O+q+.1,x,()=>{})}if(c(),S(E,_,C,0,d,x,g),x.alt){let Q=d+.5,W=3,X=(15.9-6.4)/W;e.wall(6.4,15.9,d,Q,-1.2,x.wall,[],g);for(let tt=0;tt<W;tt++){let rt=6.4+X*(tt+.5),ot=X/2-.22;n.fill(rt-ot,rt+ot,Q+2.2,ot,Q+4.2,-1.2,.4,x.wall,Rt,{n:12,seed:g,back:1,under:R}),n.ring(rt,ot,Q+2.2,ot,.18,-1.2,[R],11,{key:1}),n.rail(rt-ot,rt+ot,Q,-1.4,.85,Tt,{post:9})}for(let tt=0;tt<=W;tt++)s(6.4+X*tt,Q+2.1,-1.4,.44,4.2,.4,x.wall,Rt,{seed:g});e.mould(6.4-.2,15.9+.2,Q+4.2,-1.2,[[.1,.1],[.1,.3],[.07,.4]],R);let et=Q+4.47;for(let[tt,rt,ot]of[[1,6.4,15.9]])r.quad([[6.4-.4,et,-.8],[15.9+.4,et,-.8],[15.9-1.5,et+1.3,-3.6],[6.4+1.5,et+1.3,-3.6]],[0,.9,.4],Fn,U.roof,[1,1,1,1],.4,[0,0,3,3]);for(let[tt,rt]of[[6.4,-1],[15.9,1]])r.quad([[tt+rt*.4,et,-6.4],[tt+rt*.4,et,-.8],[tt-rt*1.5,et+1.3,-3.6],[tt-rt*1.5,et+1.3,-3.6]],[rt*.5,.85,0],Fn,U.roof,[1,1,1,1],.4,[0,0,3,3]),r.quad([[tt,d,-1.2],[tt,d,-6],[tt,et,-6],[tt,et,-1.2]],[rt,0,0],x.wall,Rt,[.9,.6,.6,.9],g);r.quad([[15.9+.4,et,-6.4],[6.4-.4,et,-6.4],[6.4+1.5,et+1.3,-3.6],[15.9-1.5,et+1.3,-3.6]],[0,.9,-.4],Fn,U.roof,[1,1,1,1],.4,[0,0,3,3])}E.n===9&&M(x),r.when(6.25+.01*E.n,99,3);for(let[O,q]of v.entries()){let Q=O?10:E.n,W=Q===14?[[14,q.x]]:[[Q,q.x]];for(let[X]of W){let et=ar[X],tt=et%4,rt=et/4|0,ot=Kn("signs",tt/4+.02,1-(rt+1)/4+.02,(tt+1)/4-.02,1-rt/4-.02),vt=q.x+(q.w/2+1.28),At=2.25,Ct=.19;r.quad([[vt-Ct,At-Ct,.235],[vt+Ct,At-Ct,.235],[vt+Ct,At+Ct,.235],[vt-Ct,At+Ct,.235]],[0,0,1],"#ddd",U.fresco,[1,1,1,1],ot.map(_t=>_t[0]),ot.map(_t=>_t[1])),s(vt,At,.14,.44,.44,.18,"#cfc8ba",ht,{skip:"-z"})}}r.when()}function h(E,x,_){let C=[[E,x]];for(let d of _)C=C.flatMap(([o,c])=>d[2]<=o||d[0]>=c?[[o,c]]:[[o,d[0]],[d[2],c]].filter(f=>f[1]-f[0]>.05));return C}function u(E,x,_){e.shield(E,x,.02,.42,_);for(let C of[-1,1])r.rod([E-C*.5,x-.35,.05],[E+C*.5,x+.4,.05],.03,_,ht,5),e.ball(E+C*.45,x-.02,.03,.14,_,ht,1.2,7)}function l(E,x,_,C,d,o){let[c,f,g,y]=C,v=(c+g)/2,w=g-c,p=x.tr,T=G(v,f,E.n);if(i.reveal(C,0,.32,x.wall,Rt,T),i.glass(c,f,g,y,-.28,T*.98,2,_.h>1.5?5:2,E.n===9?"#6a5b48":"#b9b19e"),_.k,i.trim(C,.02,_.k?.14:.19,p,!_.bal),_.gr&&x.fl.indexOf(_)===0&&e.grille(C,.07),_.br)for(let P of[c-.02,g+.02])e.scroll(P,f-.08,0,.5,.18,.26,p);let R=_.ped==="alt"?d%2?"seg":"tri":_.ped;if(R==="tri"||R==="seg"){s(v,y+.3,.07,w+.5,.24,.12,p,ht,{skip:"-z"});for(let P of[c-.14,g+.14])e.scroll(P,y+.42,0,.46,.14,.2,p);e.gable(v,w+.85,y+.42,0,R,p)}else R==="flat"&&(s(v,y+.28,.06,w+.42,.18,.1,p,ht,{skip:"-z"}),e.mould(v-w/2-.32,v+w/2+.32,y+.37,0,[[.07,.14],[.07,.24]],p));if(_.bal&&n.rail(c-.16,g+.16,f-.92,.16,.9,Tt,{post:9}),_.rail){let P="#23211e";for(let b=c-.1;b<=g+.1;b+=.13)r.rod([b,f-.02,.2],[b,f+.75,.2],.009,P,U.metal,4);s(v,f+.76,.2,w+.24,.04,.04,P,U.metal);for(let b of[c-.1,g+.1])s(b,f+.76,.1,.03,.04,.22,P,U.metal);s(v,f-.05,.14,w+.3,.08,.28,p)}_.mask&&e.mask(v,y+.36,.05,.42,p),_.lion&&e.mask(v,y+.52,.1,.46,p,1),x.sh&&!_.gr&&_.h>1.2&&(r.when(6.1+.3*G(E.n,d),99,1),i.shutters([c,f,g,y],.02,x.sh,1),r.when(E.fb??E.b,99,9))}function m(E,x,_,C){if(x.door.t==="lom"){let P={t:"arch",grin:1},b={t:"smooth"},D=F=>({...x,door:F});r.when(E.fb??E.b,5.33,9),m(E,D(P),_,C),r.when(5.33,99,9),m(E,D(b),_,C),r.when(E.fb??E.b,99,9);return}let d=x.door,o=_.x,c=_.w,f=c/2,g=_.h-f,y=Tt,v=f+.42;n.fill(o-f,o+f,g,f,_.h,0,.9,x.base?x.base[2]:x.wall,x.base?ht:Rt,{n:16,seed:.3,under:y});for(let P of[-1,1])r.quad([[o+P*f,0,0],[o+P*f,0,-.9],[o+P*f,g,-.9],[o+P*f,g,0]],[-P,0,0],y,ht,[.8,.4,.4,.8],.4);r.quad([[o-f,.03,.3],[o+f,.03,.3],[o+f,.15,-.95],[o-f,.15,-.95]],[0,1,0],"#8f8a80",ht,[1,1,.6,.6],.3),s(o,.05,.45,c+.5,.1,.5,"#9a958a",ht);let w=_.h+.32;n.ring(o,f,g,f,.27,.03,[y],15,{key:1,out:.06});for(let P of[-1,1])s(o+P*(f+.13),g/2,.05,.27,g,.14,y,ht,{skip:"-z"}),s(o+P*(f+.13),g,.07,.36,.12,.2,y,ht,{skip:"-z"});let p=(P,b=.62,D=v+.28)=>{e.mould(o-D,o+D,P,0,[[.14,.26],[.05,.32],[b-.38,.24],[.08,.4],[.11,.52]],y);for(let F=0;F<6;F++){let B=o-D+.2+F*(2*D-.4)/5;for(let N of[-.05,0,.05])s(B+N,P+b*.5,.27,.03,b*.34,.05,y,ht,{skip:"-z"})}return P+b};for(let P of[-1,1]){let b=o+P*(v+.02);if(d.t==="smooth"){let D=o+P*(v+.18);s(D,.35,.42,.74,.7,.78,y,ht),n.turn(D,.7,.44,[[0,.3],[.06,.32],[.12,.27],[.18,.29],[.24,.245],[w-1.55,.215],[w-1.5,.25],[w-1.42,.22],[w-1.22,.3],[w-1.1,.36],[w-1.02,.38]],"#e2dccd",ht,18),s(D,w-.26,.42,.78,.14,.78,y,ht),e.pilaster(D,.7,w,0,.5,y,"dor",{out:.1})}else d.t==="col"?(s(b,.45,.34,.6,.9,.6,y,ht),n.column(b,.9,.36,w-.9,.2,y,14),e.pilaster(b,.9,w,0,.42,y,"dor",{out:.1})):d.t==="tel"?(s(b+P*.1,.6,.36,.72,1.2,.66,"#a59c8a",ht),e.statue(b+P*.1,1.2,.38,w-1.2-.35,"#b8ae9c","hold",P),s(b+P*.1,w-.2,.34,.7,.34,.6,y,ht)):d.t==="rust"?e.pilaster(b,0,w,0,.52,y,"band",{out:.2}):e.pilaster(b,0,w,0,.42,y,"dor",{out:.13})}let T=p(w),R=2*v+.9;if((d.ped==="tri"||d.ped==="arch"||d.ped==="seg")&&e.gable(o,R,T,0,d.ped,y,{out:.5,h:d.ped==="tri"?.75:.62,br:d.br,t:.1}),d.grin&&e.carve.put("grin",o,_.h+.2,.1,.78,y),d.t==="smooth"){let P=T;for(let b of[-1,1]){let D=[];for(let B=0;B<=7;B++){let N=B/7;D.push([o+b*((v+.72)*(1-N)+.52*N),P+.1+.7*Math.sin(N*1.45)])}for(let B=0;B<7;B++){let[N,k]=D[B],[z,V]=D[B+1],H=Math.hypot(z-N,V-k);s((N+z)/2,(k+V)/2,.34,H+.04,.16,.68,y,ht,{rot:[0,0,Math.atan2(V-k,z-N)]}),s((N+z)/2,(k+V)/2+.11,.38,H+.04,.07,.8,y,ht,{rot:[0,0,Math.atan2(V-k,z-N)]}),r.quad([[N,P,.06],[z,P,.06],[z,V,.06],[N,k,.06]],[0,0,1],y,ht,[.7,.7,.5,.5],.4)}r.rod([D[7][0],D[7][1]-.02,0],[D[7][0],D[7][1]-.02,.72],.15,y,ht,12)}e.shield(o,P+.72,.16,.74,y);for(let b of[-1,1])e.carve.put("putto",o+b*.64,P+.1,.34,.92,y,{f:-b})}if((d.arms||d.br&&!d.lions)&&e.shield(o,T+(d.br?.75:.5),.14,d.br?.72:.5,y),d.stat===1)for(let P of[-1,1])e.statue(o+P*(f+.02),T,.28,1.55,y,"stand",P);if(d.stat===2)for(let P of[-1,1])e.statue(o+P*(v-.05),T+.2,.34,1.75,y,"stand",P);if(d.lie)for(let P of[-1,1])e.statue(o+P*.95,T+.5,.2,1.6,y,"lie",-P);if(d.shell)for(let P of[-1,1])for(let b=0;b<7;b++){let D=(b/6-.5)*1.7;s(o+P*(v+1)+Math.sin(D)*.22,2.3+Math.cos(D)*.22,.06,.1,.44,.08,y,ht,{rot:[0,0,-D]})}if(d.lions){e.shield(o,T+.72,.2,.75,y);for(let P of[-1,1]){let b=o+P*.95;e.ball(b,T+.55,.25,.24,y,ht,1,8),e.ball(b+P*.3,T+.38,.22,.27,y,ht,.9,8),e.mask(b-P*.06,T+.92,.2,.42,y,1),r.rod([b-P*.1,T+.5,.4],[b-P*.25,T+.15,.5],.07,y,ht,6)}}if(E.n===9){r.when(6.5,99,3);let P=ar.M,b=P%4,D=P/4|0,F=Kn("signs",b/4+.01,1-(D+1)/4+.09,(b+1)/4-.01,1-D/4-.09);r.quad([[o-1.1,w+.12,.345],[o+1.1,w+.12,.345],[o+1.1,w+.44,.345],[o-1.1,w+.44,.345]],[0,0,1],"#ddd",U.fresco,[1,1,1,1],F.map(B=>B[0]),F.map(B=>B[1])),r.when(E.fb??E.b,99,9)}}function S(E,x,_,C,d,o,c){let f=o.wall,g=1,y=(v,w)=>{};for(let v of[0,1]){let w=[],p=[];if(C<1)for(let[T,R]of(g?[1.9,4.9,8.1,12.5,16.4,19.3]:[7.9,12.4]).entries())for(let P=2.5,b=0;P<_-2;P+=g?3.5:4.2,b++){if(E.n===3&&R>10&&P<6)continue;let D=g?[1.5,.9,2.5,1.5,1.9,1][T]:1.9;if(R+D+.9>d)continue;let F=T===2&&g?.62:.55,B=v?[P-F,R,P+F,R+D]:[-P-F,R,-P+F,R+D],N=g&&G(b,T,E.n+v*3)<.3;N||w.push(B),p.push([B,N,T])}r.at(v?x:0,0,0,v?1:3,()=>{let T=E.n===3?4.4:0,R=v?0:-_,P=v?_:0;T?(e.wall(R,P,C,12.3,0,f,w,c,Rt,0,[1,.6]),e.wall(v?T:-_,v?_:-T,12.3,d,0,f,[],c,Rt,0,[1,.6])):e.wall(R,P,C,d,0,f,w,c,Rt,0,[1,.6]);for(let[b,D,F]of p){let B=o.tr,N=(b[0]+b[2])/2;if(D){r.quad([[b[0],b[1],.012],[b[2],b[1],.012],[b[2],b[3],.012],[b[0],b[3],.012]],[0,0,1],"#6f6c62",Rt,[1,1,.7,.7],.3);for(let k of[-.01,.01])s(N+k*20,(b[1]+b[3])/2,.014,.03,b[3]-b[1],.01,"#a8a294",Rt,{skip:"-z"});s(N,b[1]+(b[3]-b[1])*.6,.014,b[2]-b[0],.03,.01,"#a8a294",Rt,{skip:"-z"})}else i.reveal(b,0,.2,f,Rt,.4),i.glass(...b,-.18,G(b[0],b[1]),2,3);g&&(i.trim(b,.015,.13,B,1),F===2&&(s(N,b[3]+.27,.05,b[2]-b[0]+.4,.15,.1,B,ht,{skip:"-z"}),e.mould(b[0]-.3,b[2]+.3,b[3]+.35,0,[[.06,.12],[.06,.2]],B)))}if(g){for(let b of[...o.bands??[6.6],d-.95])b<d&&e.mould(R,P,b,0,[[.1,.06],[.18,.04],[.07,.13]],o.tr,{turn:0});e.blocks(R,P,0,C<1?1.1:.01,0,"#8a867c",[],{w:1.6,h:.55,out:.07});for(let b of v?[.45]:[-.45])e.blocks(b-.45,b+.45,1.15,d-1.1,0,o.pc??o.tr,[],{w:.9,h:.52,out:.05});{let b=v?1.15:-1.15;r.rod([b,.6,.1],[b,d-.9,.1],.055,"#5a4c3c",U.metal,6);for(let D=2;D<d-1;D+=2.6)s(b,D,.07,.2,.05,.1,"#2c2824",U.metal)}for(let b=0;b<9;b++){let D=A(R+1,P-2.5,G(b,E.n,v)),F=1.3+G(b,E.n,7)*(d-5),B=.7+1.5*G(b,3,v),N=.5+1.3*G(b,4,v);p.some(([k])=>D<k[2]+.25&&D+B>k[0]-.25&&F<k[3]+.5&&F+N>k[1]-.25)||r.quad([[D,F,.006],[D+B,F+.1,.006],[D+B*.9,F+N,.006],[D+.12,F+N*.9,.006]],[0,0,1],b%2?"#b3a68e":"#c9b89a",Rt,[1,1,1,1],G(b,v))}}})}if(r.at(0,0,-_,2,()=>e.wall(-x,0,C,d,0,f,E.n===7?[[-20.4,Math.min(6.7,d-.1),-6.3,d]]:E.n===9||E.rooms.some(v=>v.id==="nym")?[[-x+.6,0,-.6,Math.min(6,d)]]:C<1?E.doors.filter(v=>v.k===0&&v.a==="x"&&Math.abs(v.d-_)<1.3).map(v=>[-v.x-v.w/2-.16,0,-v.x+v.w/2+.16,(v.y??.15)+v.h+.2]):[],c,Rt,0,[1,.6])),E.wing&&C<1){let[v,w,p,T]=E.wing,R=E.wing[4]??d,P=E.wing[5]??0;r.at(v,0,0,3,()=>e.wall(-T,-w,P,R,0,f,[],c)),r.at(p,0,0,1,()=>e.wall(w,T,P,R,0,f,[],c)),r.at(0,0,-T,2,()=>e.wall(-p,-v,P,R,0,f,[],c));let b=R+1.1,D=(v+p)/2;for(let F of[-1,1])r.quad([[F<0?v-.3:p+.3,R,-w],[F<0?v-.3:p+.3,R,-T-.3],[D,b,-T+1],[D,b,-w]],[F*.5,.85,0],Fn,U.roof,[1,1,1,1],.3,[0,0,3,3]);r.quad([[p+.3,R,-T-.3],[v-.3,R,-T-.3],[D,b,-T+1],[D,b,-T+1]],[0,.85,-.5],Fn,U.roof,[1,1,1,1],.3,[0,0,2,2]),P&&r.quad([[v,P,-w],[p,P,-w],[p,P,-T],[v,P,-T]],[0,-1,0],"#cfc4ae",Rt,[.5,.5,.5,.5],.3)}}function A(E,x,_){return E+(x-E)*_}function I(E,x,_,C,d){r.quad([[0,12.3,0],[E,12.3,0],[E,12.3,-4.4],[0,12.3,-4.4]],[0,1,0],"#9a8f80",ht,[1,1,.7,.7],.4),e.mould(0,E,12.3-.02,0,[[.1,.3],[.1,.42]],d,{turn:0});let f=[10.5,14.55,18.6].map(g=>[g-.6,12.3+.2,g+.6,12.3+2.9]);e.wall(0,E,12.3,x,-4.4,_.wall,f,C,Rt,0,[.7,.6]);for(let g of f)r.at(0,0,-4.4,0,()=>{i.reveal(g,0,.25,_.wall,Rt,.4),i.glass(...g,-.2,G(g[0],3),2,4),i.trim(g,.02,.14,d,1)});n.rail(8.1,21,12.3+.18,-.1,.95,Tt,{post:2.5});for(let g=0;g<6;g++)e.ball(8.2+g*2.55,12.3+1.28,-.1,.13,Tt);for(let g of[0,21.1]){let w=2.6666666666666665,p=x-.9,T=12.3+2.75,R=(P,b,D,F,B)=>r.at(D,0,F,b,()=>{let N=P/B,k=N/2-.17;for(let z=0;z<B;z++){let V=N*(z+.5);n.fill(V-k,V+k,T,k*.9,p,0,.4,_.wall,Rt,{n:12,seed:C,back:1,under:d}),n.ring(V,k,T,k*.9,.16,0,[d],11,{key:1}),n.rail(V-k,V+k,12.3+.18,-.2,.9,Tt,{post:9})}for(let z=0;z<=B;z++){let V=N*z;s(V,12.3+.62,-.2,.42,.95,.42,Tt),n.column(V,12.3+1.1,-.2,T-12.3-1.16,.15,Tt,12),s(V,T-.03,-.2,.44,.12,.44,Tt),s(V,(T+p)/2,-.2,.34,p-T,.4,_.wall,Rt,{seed:C})}e.mould(0,P,p,0,[[.1,.1],[.14,.2],[.1,.34]],d,{turn:0}),n.rail(.1,P-.1,p+.34,-.15,.85,Tt,{post:N});for(let z=0;z<=B;z++)n.turn(N*z,p+1.2,-.15,[[0,.07],[.08,.16],[.28,.19],[.34,.12]],"#a87850",ht,8),i.plant(N*z,p+1.5,-.15,.8,z+D,void 0)});R(8,0,g,0,3),R(4.4,g?3:1,g||g+8,g?-4.4:0,2),R(4.4,g?1:3,g?E:0,g?0:-4.4,2),r.quad([[g,p+.34,0],[g+8,p+.34,0],[g+8,p+.34,-4.4],[g,p+.34,-4.4]],[0,1,0],"#9a8f80",ht,[1,1,1,1],.4),r.quad([[g,p,0],[g+8,p,0],[g+8,p,-4.4],[g,p,-4.4]],[0,-1,0],"#d8ccb4",Rt,[.8,.8,.5,.5],.4)}}function L(E,x,_,C,d){let o=[...(E.courts??[]).map(p=>p.v),...E.rooms.filter(p=>p.id==="crt"||p.id==="ter").map(p=>E.n===7?[p.r[0],p.r[1],p.r[2],_+2]:p.r)],c=E.n===18||E.n===11?"#5b5f60":Fn,f=(p,T,R)=>{let P=[p,T];for(let b=p+1.1;b<T-.5;b+=1.1)P.push(b);for(let b of R)b>p&&b<T&&P.push(b);return[...new Set(P)].sort((b,D)=>b-D)},g=f(-.45,x+.45,o.flatMap(p=>[p[0],p[2]])),y=E.n===3?4.4:0,v=f(y-.55,_+.45,o.flatMap(p=>[p[1],p[3]])),w=(p,T)=>{let R=Math.min(p+.45,x+.45-p,T-y+.55,_+.45-T);for(let P of o){let b=Math.max(P[0]-p,p-P[2],0),D=Math.max(P[1]-T,T-P[3],0);R=Math.min(R,Math.hypot(b,D))}return C+Math.min(R,5.4)*.36};for(let p=0;p<g.length-1;p++)for(let T=0;T<v.length-1;T++){let R=g[p],P=g[p+1],b=v[T],D=v[T+1],F=(R+P)/2,B=(b+D)/2;if(o.some(z=>F>z[0]&&F<z[2]&&B>z[1]&&B<z[3]))continue;let N=.05,k=(z,V)=>[w(z-N,V)-w(z+N,V),2*N,w(z,V+N)-w(z,V-N)];r.quad([[R,w(R,b),-b],[P,w(P,b),-b],[P,w(P,D),-D],[R,w(R,D),-D]],k(F,B),c,U.roof,[1,1,1,1],.35,[b*.95,b*.95,D*.95,D*.95])}for(let[p,T]of[[.28,.3],[.72,.34]]){let R=x*p,P=_*T;if(o.some(D=>R>D[0]-1&&R<D[2]+1&&P>D[1]-1&&P<D[3]+1))continue;let b=w(R,P);s(R,b+.7,-P,.9,2,.7,"#b89a7c",Rt),s(R,b+1.75,-P,1.05,.12,.85,"#8a8274",ht);for(let D of[-.22,.22])s(R+D,b+2,-P,.3,.4,.5,"#a06a4c",U.brick)}}function M(E){for(let x of[0,1]){let _=x?38.5:-14.9,C=_+14.9,d=3,o=(C-_-1)/d;r.when(2.95,99,9),e.wall(_,C,0,1.9,0,"#a7a299",[],.4,ht),e.blocks(_,C,0,1.8,0,"#9da0a0",[],{w:1.4,h:.6,out:.08}),e.mould(_,C,1.9,0,[[.12,.14],[.08,.2]],Tt,{turn:0});for(let c=0;c<d;c++){let f=_+.5+o*(c+.5),g=o/2-.62;n.fill(f-g-.02,f+g+.02,5.4,g,8.1,0,.6,"#c9a594",ht,{n:14,back:1,under:Tt}),n.ring(f,g,5.4,g,.24,0,[Tt],13,{key:1}),n.rail(f-g,f+g,2.1,-.25,.95,Tt,{post:9}),e.mask(f,8.05,.08,.34,Tt)}for(let c=0;c<=d;c++){let f=_+.5+o*c;s(f,6.7,-.3,1.2,2.8,.6,"#c9a594",ht);for(let g of[-.36,.36])n.column(f+g,2.1,-.12,3.3,.2,Tt,12),s(f,5.38,-.2,1.25,.16,.7,Tt);s(f,2.4,-.55,1.15,5.9,.2,"#b9a090",Rt)}e.mould(_,C,8.1,0,[[.12,.1],[.3,.06],[.12,.35],[.08,.42]],Tt,{turn:0}),n.rail(_+.1,C-.1,8.75,-.12,.9,Tt,{post:o}),r.quad([[_,8.7,.1],[C,8.7,.1],[C,8.7,-6],[_,8.7,-6]],[0,1,0],"#8a857a",ht,[1,1,1,1],.4),r.quad([[_,8.05,-.6],[C,8.05,-.6],[C,8.05,-6],[_,8.05,-6]],[0,-1,0],"#d8ccb4",Rt,[.5,.5,.4,.4],.4),e.wall(_,C,0,8.7,-6,"#d0a878",[],.3),r.quad([[_,2,0],[C,2,0],[C,2,-6],[_,2,-6]],[0,1,0],"#888",U.floor,[.9,.9,.5,.5],.5,0),r.at(x?C:_,0,0,x?1:3,()=>{e.wall(x?0:-6,x?6:0,0,8.7,0,"#c9a594",[],.4)})}r.when()}}var be=U.stone,pn=U.plaster,lr="#ddd6c8",ea="#565b5e";function na(r,t){let e=je(r),{A:n,K:i,B:s}=e,a=(M,E,x,_,C,d)=>{let o=r.world(M,E,x);t.push([...o,_,C,d])},h=(M,E,x,_,C,d={})=>{let o=E-M,c=Math.max(o<4?1:2,Math.round(o/(d.bay??3))),f=Math.max(1,Math.floor((x-3.6)/(d.fl??3.4))),g=[],y=[],v=G(M,x,_),w=d.tr??"#c4bba6";for(let k=0;k<=f;k++)for(let z=0;z<c;z++){let V=M+o*(z+.5)/c,H=k?3.9+(k-1)*(x-3.9)/f+.5:1.3,K=k?[V-.55,H,V+.55,H+(d.wh??1.8)]:z===(d.door??(o<4?-1:c>>1))?[V-.75,0,V+.75,2.7]:[V-.5,H,V+.5,H+1.4];K[3]>x-.7||(g.push(K),y.push([K,k,z]))}e.wall(M,E,0,x,0,C,g,v,pn,0);for(let[k,z,V]of y)i.reveal(k,0,.25,C,pn,v),!z&&k[1]===0?s((k[0]+k[2])/2,1.35,-.22,1.5,2.7,.08,"#4a3a2a",U.wood,{aux:1}):i.glass(...k,-.2,G(k[0],z),2,3),i.trim(k,.01,.12,w,z>0),d.sh&&z&&i.shutters(k,.01,d.sh,1);if(d.band!==0&&(e.mould(M,E,3.6,0,[[.16,.07]],w,{turn:0}),e.mould(M,E,x-.35,0,[[.12,.14],[.1,.3],[.08,.4]],w,{turn:0})),s((M+E)/2,.35,.03,o,.7,.08,"#8a867c",be,{skip:"-z"}),d.only)return;if(!d.bare)for(let[k,z]of[[M,-1],[E,1]])r.quad([[k,0,0],[k,0,-_],[k,x,-_],[k,x,0]],[z,0,0],C,pn,[.6,.6,.7,.7],v);r.quad([[M,0,-_],[E,0,-_],[E,x,-_],[M,x,-_]],[0,0,-1],C,pn,[.6,.6,.7,.7],v);let p=Math.min(o,_)*.18,T=M-.35,R=E+.35,P=.45,b=-_-.35,D=Math.min(o,_)*.5,F=x-.02,B=d.roof??ea,N=(k,z,V)=>r.quad(k,z,B,U.roof,[1,1,1,1],v,[0,0,V,V]);if(o>_)N([[T,F,P],[R,F,P],[R-D,F+p*1.6,(P+b)/2],[T+D,F+p*1.6,(P+b)/2]],[0,.9,.4],D),N([[R,F,b],[T,F,b],[T+D,F+p*1.6,(P+b)/2],[R-D,F+p*1.6,(P+b)/2]],[0,.9,-.4],D),N([[R,F,P],[R,F,b],[R-D,F+p*1.6,(P+b)/2],[R-D,F+p*1.6,(P+b)/2]],[.4,.9,0],D),N([[T,F,b],[T,F,P],[T+D,F+p*1.6,(P+b)/2],[T+D,F+p*1.6,(P+b)/2]],[-.4,.9,0],D);else{let k=(T+R)/2;N([[T,F,P],[R,F,P],[k,F+p*1.6,P-D],[k,F+p*1.6,P-D]],[0,.9,.4],D),N([[R,F,b],[T,F,b],[k,F+p*1.6,b+D],[k,F+p*1.6,b+D]],[0,.9,-.4],D),N([[R,F,P],[R,F,b],[k,F+p*1.6,b+D],[k,F+p*1.6,P-D]],[.4,.9,0],D),N([[T,F,b],[T,F,P],[k,F+p*1.6,P-D],[k,F+p*1.6,b+D]],[-.4,.9,0],D)}o>6&&s(M+o*(.25+.4*v),x+p+.9,-_*.4,.7,2,.6,"#a88a6c",pn)},u=(M,E,x,_,C=0)=>r.at(M,C,E,x,_),l=["#c9a468","#b9876a","#cfc0a0","#c48f5a","#b8a890","#d2b47a","#a87a62","#c2b08c"],m=(M,E)=>l[G(M,E)*8|0];r.when();for(let[M,E,x]of[[125.5,9,1.5],[130.2,12.5,1.9],[135.8,9.4,1.6],[127.8,18,1.8],[134,20,2]])r.when(-9,99,0),L(M,E,x,M|0);r.when(2.3,99,9),u(139.7,5.1,2,()=>{e.wall(0,17.3,0,3.5,0,"#c0a884",[[7.4,0,9.6,2.7]],.4),s(8.65,3.56,-.12,17.5,.14,.5,lr,be),e.blocks(0,7.1,0,.9,0,"#8a867c",[],{w:1.6,h:.45,out:.08}),e.blocks(9.9,17.3,0,.9,0,"#8a867c",[],{w:1.6,h:.45,out:.08}),i.trim([7.4,0,9.6,2.7],.03,.22,lr);for(let M=0;M<=16;M++)r.rod([7.45+M*.13,.05,-.15],[7.45+M*.13,2.65,-.15],.014,"#26231f",U.metal,4);for(let M of[.3,1.4,2.4])s(8.5,M,-.15,2.2,.05,.03,"#26231f",U.metal)}),r.when();for(let[M,E,x]of[[58.7,62.4,31],[92.9,95.8,25]])u(E,x,2,()=>h(0,E-M,14+4*G(M),9,m(M,1),{sh:"#40543f"}));for(let[M,E,x]of[[58.2,61.6,-31],[93,96,-25],[193.3,194.7,-29]])u(M,x,0,()=>h(0,E-M,13+4*G(M),9,m(M,2),{sh:"#40543f"}));let S=[[6,14,16,9,.95,2],[31,40,20,10,2.1,2],[44,50,14,8,2.1,2],[72,82,18,11,1.35,2],[104,113,20,10,1.75,2],[160,170,22,12,1.95,2],[178,188,30,10,1.95,2],[8,17,-13,9,1.2,0],[36,47,-12,11,1,0],[70,79,-15,9,1.65,0],[104,113,-11,10,2.6,0],[137,146,-14,9,1.95,0],[163,173,-13,11,5.3,0],[178,188,-19,9,5.3,0],[200,212,-14,12,4,0]];for(let[M,E,x,_,C,d]of S)r.when(-9,C+_/30*.4+.1,9),u(d?E:M,x,d,()=>h(0,E-M,_,8,m(M,x),{roof:G(M,x)<.5?"#9a6248":ea,bay:2.8}));r.when(-9,5.72,9),u(254.7,5.15,2,()=>{h(0,26.3,14,38,"#b8a890",{bay:3.7,fl:4.4,door:-1,wh:2,tr:"#9a948a",bare:1})}),u(254.7,43.15,1,()=>{h(0,38,14,8,"#b8a890",{bay:4.2,fl:4.4,door:5,wh:2,tr:"#9a948a",only:1});for(let[M,E,x]of[[17,2.6,"#8a8272"],[30.5,2,"#8a8272"]])s(M,.22,.36,E,.44,.5,x,be)}),u(228.4,5.15,3,()=>h(0,38,14,8,"#b8a890",{bay:4.2,fl:4.4,door:-1,wh:2,tr:"#9a948a",only:1}));for(let M=0;M<78;M++){let E=G(M,11)<.5,x=4+G(M,12)*215,_=E?8+G(M,13)*44:-8-G(M,13)*22,C=Kt.find(o=>{let c=o.up?o.X-o.W:o.X;return x>c-2&&x<c+o.W+2&&o.up===(E?1:0)}),d=C?(C.fb??C.b)-.05:6;S.some(o=>x>o[0]-2&&x<o[1]+2&&Math.abs(_-o[2]-(E?4:-4))<8)||(r.when(-9,d,0),L(x,_,1.2+.9*G(M,14),M))}for(let M of Kt){if(M.n===11)continue;let E=M.up?M.X-M.W:M.X,x=M.b,_=E+M.W,C=M.Z,d=M.up?1:-1;if(r.when(-9,x-.1+.03,9),G(M.n,3)<.75){s((E+_)/2,1.5/2,C+d*2.4,M.W-1,1.5,.45,"#8f8674",U.block);for(let g=0;g<7;g++)i.plant(E+2+g*M.W/7.5,1.5-.05,C+d*2.4,1.1,G(g,M.n),G(g,M.n)<.5?"#a83a3a":void 0)}M.n;for(let f=0;f<3;f++){let g=C+d*(5+f*3.2);r.when(-9,x-.02,0),s((E+_)/2,.09,g,M.W-5,.18,.9,"#4a3826",U.cloth);for(let y=0;y<8;y++){let v=E+3.2+y*(M.W-6.4)/7;f===2?(r.rod([v,0,g],[v+.05,1.9,g],.03,"#7a5a38",U.wood,5),i.plant(v,.9,g,1.25,G(y,f,M.n),"#5a3a5a")):i.plant(v,.12,g,.9+.3*G(y,f),G(y,f,M.n+1),f?"#c8b060":void 0)}if(f===2)for(let y of[1.1,1.75])r.rod([E+3,y,g],[_-3,y,g],.02,"#7a5a38",U.wood,4)}let o=.12+.0026*E,c=x+.06;r.when(o,c,0);for(let[f,g]of[[E+.3,.2],[(E+_)/2,.2],[_-.3,.2],[E+.3,9],[_-.3,9]]){let y=C+d*g;r.rod([f,0,y],[f+.03,1.15,y],.035,"#7a5a38",U.wood,5),r.sheet((v,w)=>[f+v*.3,1.13-w*.2,y+.03*Math.sin(v*6)],4,2,"#b0442e",U.cloth,{aux:v=>v*.4})}for(let[f,g,y,v]of[[E+.3,.2,_-.3,.2],[E+.3,.2,E+.3,9],[_-.3,.2,_-.3,9]])r.rod([f,.95,C+d*g],[y,.95,C+d*v],.01,"#e6dcc0",U.cloth,4)}for(let M of Kt){let E=M.fb??M.b,x=M.up?M.X-M.W:M.X,_=M.up?-1:1,C=M.Z+_*1.25,d=M.Z+_*.45,o=M.H,c=E+o/30;r.when(E+.02,c+o/60+.07,9);let f=Math.round(M.W/3.2);for(let y=0;y<=f;y++){let v=x+.3+y*(M.W-.6)/f;if(r.rod([v,0,C],[v+.05,o+1.2,C],.065,"#8a6a44",U.wood,6),y<f)for(let w=2.1+1.9*(y%2);w<o;w+=3.8){let p=x+.3+(y+1)*(M.W-.6)/f;r.rod([v,w-1.9,C],[p,w,C],.045,"#7a5c3a",U.wood,5)}}for(let y=3.9;y<o+1;y+=1.95){for(let v=0;v<f;v++){let w=x+.3+(v+.5)*(M.W-.6)/f;y<5.2&&M.doors.some(p=>p.main&&Math.abs(Oe(M,p.x,0)[0]-w)<2.2)||s(w,y,(C+d)/2+_*0,(M.W-.6)/f-.03,.05,.85,"#a88656",U.wood,{ao:[1,.5]})}r.rod([x,y-.12,C],[x+M.W,y-.12,C],.045,"#7a5c3a",U.wood,5)}let g=jr(M);r.rod([g,0,C+_*.1],[g,o+3.4,C+_*.1],.13,"#7a5a38",U.wood,8),r.rod([g,o+2.2,C],[g-1.9,o+3.5,C+_*.9],.09,"#7a5a38",U.wood,6),r.rod([g+.16,o+3.2,C+_*.1],[g+.16,.3,C+_*.1],.024,"#d9c48f",U.cloth,4),s(g+.9,.25,C+_*.5,.9,.5,.5,lr,be);for(let y=0;y<9;y++)s(x+2+G(y,M.n)*5,.22+y%3*.38,C+_*(.35+.3*G(y,2)),.8,.36,.45,"#b9b3a4",be,{rot:[0,.3*(G(y,4)-.5),0]})}let A=(M,E,x,_,C,d,o)=>{r.when(7.5,7.99,3);let c=_+C*d,f="#2e2823";for(let g=0;g<x.length-1;g++){let y=x[g],v=x[g+1]-.35,w=(p,T,R)=>[p,T,R];r.quad([w(M,y,c),w(E,y,c),w(E,v,c),w(M,v,c)],[0,0,-C],o[g%o.length],pn,[.9,.7,.35,.5],G(g,M));for(let p of[M,(M+E)/2+G(g,M)*2,E])r.quad([w(p,y,_+C*.5),w(p,y,c),w(p,v,c),w(p,v,_+C*.5)],[p===M?1:-1,0,0],f,pn,[.8,.8,.4,.4],.3);for(let p=0;p<9;p++){let T=M+(E-M)*(p+.5)/9,R=d*(.25+.7*G(p,g,M));s(T,v+.17,c-C*R/2,(E-M)/9-.05,.3,R,g%2?"#6a5c4c":"#5a4c40",be)}for(let p=0;p<5;p++){let T=M+.6+(E-M-1.2)*p/4,R=G(p,g,9);r.rod([T,v-.1,c],[T+(R-.5)*1.6,v-.2-2.4*R*R,_+C*(.7+2*R)],.09,"#1e1814",U.wood,6)}}for(let g=0;g<7;g++){let y=M+(E-M)*(g+.5)/7,v=x[x.length-1];r.rod([y,v-.3,c],[y+.5*(G(g,4)-.5),v+.9+.8*G(g,5),_+C*1],.08,"#1e1814",U.wood,6)}r.when()};A(229,241.5,[8.9,15,21],5.5,1,5.5,["#8a9a96","#a08a6c"]),A(203,218.5,[7.6,15.2,22.8],-4.9,-1,5.5,["#7a4a3c","#a89a72"]),A(137,147,[7.2,16.5],-5.1,-1,4.5,["#a8905a"]);let I=(M,E,x,_,C,d)=>{for(let o=0;o<C;o++){let c=G(o,M)*6.283,f=Math.sqrt(G(o,E,1)),g=M+Math.cos(c)*f*x/2,y=E+Math.sin(c)*f*_/2,v=1-f,w=.9*v*Math.min(x,_)*.42,p=.16+.34*G(o,7,M);s(g,w+p*.3,y,p*1.5,p*.8,p,d[o%d.length],o%4?be:U.brick,{rot:[G(o,1)*1.2-.6,c,G(o,2)*1.2-.6]})}r.sheet((o,c)=>{let f=o*6.283;return[M+Math.cos(f)*c*x*.56,.03+.55*Math.min(x,_)*.42*(1-c)**1.3,E+Math.sin(f)*c*_*.56]},18,5,"#a89e8c",be,{seed:.3,side:-1});for(let o=0;o<5;o++){let c=G(o,M,5)*6.283;r.rod([M-Math.cos(c)*x*.3,.25,E-Math.sin(c)*_*.25],[M+Math.cos(c)*x*.35,.5+.9*G(o,E),E+Math.sin(c)*_*.3],.07,"#2a211a",U.wood,6)}};r.when(7.52,7.93,0),I(214,-3.3,4.6,2,120,["#a3503c","#cfc2a8","#8f8574","#b8aa90"]),I(202,-3.4,3.8,1.9,90,["#a3503c","#cfc2a8","#8f8574"]),I(233,3.9,5.2,2.1,130,["#dcb27a","#cfc2a8","#8f8574","#b39a74"]),I(247,4,3.4,1.5,60,["#dcb27a","#cfc2a8","#8f8574"]),I(142,-3.5,4.6,1.9,100,["#b5a892","#cfc2a8","#8f8574"]),r.when(7.515,7.95,0);for(let M=0;M<260;M++){let E=[[214,-3.2],[203,-3.3],[233,3.6],[246,3.7],[142,-3.3]][M%5],x=G(M,31)*6.283,_=1.6+4.2*G(M,32)**1.6,C=E[0]+Math.cos(x)*_*1.3,d=E[1]+Math.sin(x)*_*.75,o=.05+.13*G(M,8)**2;Math.abs(d)<4.3&&s(C,o*.35,d,o*1.6,o*.8,o*1.2,["#b0a590","#a3503c","#cfc2a8","#8f8574"][M%4],be,{rot:[.3*G(M,2),M,.3*G(M,3)]})}r.when(7.5,7.97,0);for(let[M,E,x,_,C]of[[18,8.3,1.45,3,[0,1,5,6]],[11,9.9,1.5,3.1,[0,1,5,6]],[18,2,1.4,2.5,[1,5]],[9,10.6,1.5,3.1,[7,8,9,10]],[14,5.9,1.25,2.4,[7,8,9,10]],[12,8,1.35,2.7,[0,4]]]){let d=Kt.find(f=>f.n===M),o=cr[M],c=o.xs??Array.from({length:o.n},(f,g)=>d.W*(g+.5)/o.n);for(let f of C)u(...Oe(d,c[f],-.02),d.up?2:0,()=>{for(let g=0;g<6;g++)G(f,g,M)>.12&&s((G(f,g)-.5)*.14,E+.2+g*(_-.3)/6,E<3?.3:.08,x+.35,(_-.3)/6-.07,.04,["#a88a60","#8f744e","#b89a70"][g%3],U.wood,{rot:[0,0,(G(g,f,3)-.5)*.1]})})}for(let[M,E,x]of[[18,0,26.2],[11,0,26.3],[12,1,16]]){let _=Kt.find(w=>w.n===M),C=_.up?-1:1,d=_.H,o=_.up?_.X-x:_.X+E,c=x-E,f=_.Z+C*1.25,g=_.Z+C*.45,y=Math.round(c/3.2),v=(w,p=0)=>r.when(7.765+w/180,7.985-w/200,p);for(let w=0;w<=y;w++){let p=o+.3+w*(c-.6)/y;for(let T=0;T<d+1;T+=3.9)if(v(T),r.rod([p,T,f],[p,Math.min(d+1.1,T+3.9),f],.055,"#8f7a58",U.wood,6),w<y){let R=o+.3+(w+1)*(c-.6)/y;r.rod([p,T+.1,f],[R,Math.min(d,T+2),f],.035,"#7a6a4c",U.wood,5)}}for(let w=3.9;w<d+1;w+=1.95){v(w);for(let p=0;p<y;p++){let T=o+.3+(p+.5)*(c-.6)/y;w<5.2&&_.doors.some(R=>R.main&&Math.abs(Oe(_,R.x,0)[0]-T)<2.2)||s(T,w,(f+g)/2,(c-.6)/y-.03,.05,.85,"#a88f64",U.wood,{ao:[1,.5]})}r.rod([o,w+.95,f],[o+c,w+.95,f],.035,"#7a6a4c",U.wood,5)}}r.when();for(let[M,[E,x]]of[[2,0],[1,3],[4,1],[3,2],[6,0],[5,3],[6,3],[7,0],[8,1],[7,3],[8,5],[12,0],[14,0],[9,1],[14,5],[9,4],[18,1],[18,4],[11,0],[11,4]].entries()){let _=Kt.find(g=>g.n===E),C=cr[E],d=C.xs??Array.from({length:C.n},(g,y)=>_.W*(y+.5)/C.n),[o,c]=Oe(_,(d[x]+d[x+1])/2,-.12),f=_.up;r.when(6.3+.02*M,99,0),u(o,c,f?2:0,()=>{r.rod([0,4.3+.5,.02],[0,4.3+.5,1.05],.022,"#22201e",U.metal,6),r.rod([0,4.3,.02],[0,4.3+.47,.8],.015,"#22201e",U.metal,5);for(let y=0;y<5;y++)r.rod([0,4.3+.25+.16*Math.sin(y*1.3),.25+.16*Math.cos(y*1.3)],[0,4.3+.25+.16*Math.sin(y*1.3+1.3),.25+.16*Math.cos(y*1.3+1.3)],.011,"#22201e",U.metal,4);s(0,4.3+.42,1.02,.34,.05,.34,"#1c1a19",U.metal),s(0,4.3+.5,1.02,.2,.12,.2,"#1c1a19",U.metal),s(0,4.3-.14,1.02,.2,.04,.2,"#1c1a19",U.metal);for(let[y,v]of[[1,1],[1,-1],[-1,1],[-1,-1]])r.rod([y*.14,4.3+.4,1.02+v*.14],[y*.085,4.3-.13,1.02+v*.085],.01,"#1c1a19",U.metal,4);a(0,4.3+.12,1.02,"lantern",6.32+.02*M,99)})}r.when(8.2,99,3),u(174,5,2,()=>{for(let[M,E]of[[-1.5,["#efe9dc","#c0281f"]],[0,["#3a7a4a","#efe9dc","#b8332a"]],[1.5,["#2f4f9a","#e0b840"]]])r.rod([M,9.9,.9],[M,12.1,2.6],.03,"#8a7a5a",U.metal,6),r.sheet((x,_)=>[M+(x-.5)*.15,11.9-_*1.5-.5*x,2.4-x*1+.06*Math.sin(_*7)],9,7,"#fff",U.cloth,{paint:(x,_)=>E.length===3?E[Math.min(2,x*3|0)]:E[0]==="#efe9dc"?Math.abs(x-.5)<.12||Math.abs(_-.5)<.1?E[1]:E[0]:Math.hypot(x-.5,_-.5)<.3&&Math.hypot(x-.5,_-.5)>.18?E[1]:E[0],aux:(x,_)=>_*.4})});for(let M of[8.5,18.5,60,122,155.5,192,223,226])for(let E of[0,1]){if(G(M,E)<.35)continue;let x=E?4.3:-4.05;Kt.some(_=>_.doors.some(C=>C.main&&_.up===E&&Math.abs(Oe(_,C.x,0)[0]-M)<2.4))||(r.when(8.1,99,0),u(M,x,0,()=>{s(0,.28,0,.62,.56,.62,"#8a5238",be),i.plant(0,.5,0,2.3,M*7+E,void 0)}))}r.when(8.1,99,0);for(let[M,E]of[[46,0],[115,1],[180,1],[215,0],[249,1]])u(M-1.9,E?3.9:-3.5,E?2:0,()=>{s(0,.75,0,.62,1.3,.05,"#5a1f26",U.metal),s(0,1,.03,.5,.5,.01,"#e8e0cc",be);for(let x=0;x<5;x++)s(0,.62-x*.07,.03,.42,.025,.01,"#e8dcc4",be);s(0,.06,0,.6,.06,.4,"#2a2724",U.metal)});r.when();function L(M,E,x,_){let C=le(_*77+5);r.rod([M,0,E],[M+.15,2.2*x,E],.11*x,"#4a3a2c",U.wood,7);for(let c=0;c<4;c++){let f=c*1.6+C();r.rod([M+.1,1.7*x,E],[M+Math.cos(f)*x*.9,2.9*x,E+Math.sin(f)*x*.9],.05*x,"#4a3a2c",U.wood,5)}let o=_%3===0;for(let c=0;c<260;c++){let f=C()*6.283,g=Math.acos(2*C()-1),y=(.8+.5*C())*x,v=M+Math.cos(f)*Math.sin(g)*y*1.15,w=3.1*x+Math.cos(g)*y*.9,p=E+Math.sin(f)*Math.sin(g)*y*1.1,T=.2+.2*C(),R=C()*6.283,P=Math.cos(R)*T,b=Math.sin(R)*T,D=o&&C()<.07;r.quad([[v-P,w,p-b],[v+b*.5,w-T*.4,p-P*.5],[v+P,w+.05,p+b],[v-b*.5,w+T*.4,p+P*.5]],[Math.cos(f)*Math.sin(g),Math.cos(g)*.7+.35,Math.sin(f)*Math.sin(g)],D?"#d8862a":["#3d4a28","#52602f","#2d3a22","#6a7338","#7a8a5a"][C()*5|0],U.cloth,Array(4).fill(.5+.5*(Math.cos(g)*.5+.5)),C(),0)}}}var ia=[["Palazzo Lazzaro Grimaldi",0,0,[3651,-971,3552,-1241,3364,-1182,3410,-1033,3449,-1049,3500,-918]],["Palazzo Gentile",0,0,[3438,-707,3409,-868,3156,-831,3164,-689]],["Chiesa di Santa Maria Maddalena",0,0,[849,-818,920,-850,935,-818,1141,-903,1131,-937,1223,-973,1232,-1024,1227,-1044,1214,-1057,1195,-1064,1170,-1064,1157,-1058,1149,-1090,1124,-1095,865,-996,836,-968,826,-945,834,-926,810,-916]],["Palazzo Clemente della Rovere",0,0,[-1596,-511,-1756,-557,-1759,-486,-1485,-386,-1442,-550,-1437,-593,-1299,-566,-1257,-803,-1345,-821,-1339,-851,-1250,-843,-1228,-1047,-1401,-1082,-1422,-1092,-1454,-870,-1468,-870,-1480,-786,-1526,-574,-1577,-591]],["Museo d'arte orientale Edoardo Chiossone",0,0,[-836,1121,-765,994,-1111,804,-1180,931]],["Chiesa di San Filippo Neri",0,35.98,[5050,1057,5023,941,4780,996,4803,1113]],["Chiesa di San Siro",0,0,[3967,-164,3756,-286,3572,-366,3580,-391,3520,-418,3470,-290,3386,-325,3360,-330,3323,-306,3315,-287,3319,-254,3341,-228,3481,-163,3443,-71,3700,40,3713,10,3879,84]],["Palazzo di Paolo Giustiniani e di Agostino De Franchi",7,0,[2659,-972,2664,-1241,2513,-1228,2508,-982]],["Palazzo De Franchi - Rebisso - Piaggio",7,0,[2461,-795,2474,-934,2353,-952,2319,-831]],["",7,0,[393,2080,430,2265,572,2236,515,1955,318,1994,337,2091]],["",8,0,[401,903,457,1189,644,1143,517,887]],["",8,0,[503,1887,443,1603,298,1633,358,1918]],["",7,0,[741,1481,718,1374,631,1393,624,1362,714,1343,691,1233,480,1277,532,1525]],["",7,0,[818,2185,761,1905,621,1934,678,2213]],["",6,0,[777,1833,718,1549,546,1584,604,1869]],["",2,0,[-1406,525,-1449,603,-1334,666,-1307,617,-1322,609,-1307,580]],["",0,0,[-578,-634,-397,-557,-334,-643,-395,-670,-410,-653,-537,-707]],["",4,0,[2452,-331,2242,-335,2242,-208,2446,-201]],["",0,0,[967,-834,935,-818,920,-850,849,-818,951,-571,1251,-679,1196,-887,1244,-896,1237,-979,1131,-937,1141,-903,1121,-895,1173,-746,1033,-689]],["",0,0,[658,-625,718,-528,708,-475,882,-477,880,-522,900,-524,844,-657,812,-709]],["Palazzo Gio Carlo Brignole",0,0,[2880,-269,2643,-309,2594,-19,2692,-3,2693,-13,2774,-1,2773,11,2831,21]],["",0,0,[-278,-715,-214,-793,-389,-945,-478,-805]],["",3,0,[1257,-546,1251,-660,977,-559,974,-548]],["",4,0,[1547,-404,1553,-592,1293,-609,1305,-425]],["",7,0,[4281,-1016,4338,-1e3,4390,-1149,4340,-1182]],["",5,0,[3269,-204,3337,-392,3237,-428,3168,-238]],["Palazzo Lomellini Doria Lamba",0,0,[4777,1488,4740,1232,4341,1262,4413,1491]],["Palazzo Raggio",5,0,[3857,1710,3706,1982,3892,2086,4063,1835]],["",10,0,[1419,2447,1365,2175,1147,2218,1201,2490]],["",4,0,[828,1298,945,1218,800,1040,702,1107]],["",5,0,[1943,1372,2011,1365,2016,1418,2103,1409,2101,1385,2111,1384,2095,1221,1928,1235]],["",9,0,[2510,2178,2530,2173,2646,1980,2633,1968,2644,1954,2575,1866,2537,1834,2438,1941,2499,2169]],["",8,0,[1032,1682,812,1725,909,2212,1124,2169,1113,2103,1154,2097,1137,2e3,1095,2008]],["",5,0,[2743,1271,2658,1173,2552,1258,2636,1365]],["Scuola Elementare di Stato Giovanni Daneo",5,0,[2301,1181,2441,1161,2432,1097,2494,1087,2507,1152,2600,1136,2602,1157,2649,1145,2637,1073,2735,1061,2728,946,2285,1012]],["",7,0,[1185,1741,1324,1654,1141,1372,1006,1464]],["",8,0,[-159,2108,-141,2100,-83,1864,-190,1834,-265,2080]],["",5,0,[927,1480,856,1400,781,1404,788,1500,855,1495]],["",5,0,[2910,1789,2828,1734,2724,1911,2682,1886,2671,1899,2647,1874,2630,1877,2610,1907,2641,1945,2655,1945,2749,2014]],["",7,0,[1385,2048,1479,1985,1441,1896,1418,1912,1399,1882,1429,1862,1351,1746,1235,1823]],["Chiesa di San Pancrazio",0,0,[4431,-520,4565,-523,4562,-611,4415,-618,4398,-606,4388,-564,4394,-544]],['Palazzo Giacomo Spinola "dei Marmi"',0,0,[-788,-668,-1005,-749,-1040,-654,-1002,-647,-1037,-553,-876,-492]],["",5,0,[2436,1555,2361,1476,2282,1547,2346,1641]],["Ascensore di Castelletto",4,0,[1563,1475,1577,1436,1550,1357,1468,1384,1493,1473,1519,1489]],["",6,0,[-372,1985,-356,1770,-338,1771,-327,1620,-396,1615,-395,1593,-469,1587,-482,1756,-462,1758,-479,1977]],["",7,0,[-1026,2244,-1061,2085,-1120,2096,-1133,2044,-1048,1975,-1025,2004,-935,1948,-967,1904,-897,1861,-933,1812,-1167,2017,-1220,2010,-1224,2020,-1157,2268]],["",5,0,[-740,1714,-714,1713,-696,1734,-647,1692,-648,1653,-571,1659,-558,1516,-670,1507,-857,1671,-785,1753]],["",0,0,[696,882,655,939,698,1010,806,1030,909,1037,903,892,751,897,741,883]],["",3,0,[2405,1818,2467,1807,2519,1753,2466,1697,2484,1677,2443,1626,2372,1697]],["Palazzo dei Fattinanti",6,0,[2059,-983,2105,-1141,1945,-1100,1964,-998]],["Palazzo Cosma Centurione",0,35.67,[5013,744,4669,718,4712,883,5008,876]],["Palazzo Cipriano Pallavicini",0,33.14,[4872,-228,4704,-195,4683,34,4821,61]],["Palazzo Luciano Spinola di Luccoli",0,0,[-1066,141,-1004,155,-1037,291,-824,343,-804,269,-934,240,-926,204,-1003,186,-963,-2,-818,32,-762,-184,-976,-234]],["Palazzo Spinola-Celesia",5,0,[-1117,-535,-1249,-574,-1298,-346,-1156,-324]],["Palazzo Tomaso Spinola",0,0,[-985,-492,-1117,-535,-1156,-324,-1012,-302]],["Palazzo Spinola di Luccoli-Cervetto",6,0,[-852,-447,-985,-492,-1012,-302,-874,-280]],["Palazzo Giorgio Spinola",7,0,[-1055,96,-976,-234,-1303,-291,-1259,-41,-1166,-44,-1156,-97,-1208,-105,-1203,-157,-1070,-135,-1126,79]],["Palazzo Negrone",4.5,0,[-262,46,-555,-258,-729,-87,-674,-36,-619,-90,-561,-31,-613,22,-513,123,-423,34,-339,116]],["Palazzo Paolo Battista e Nicol\xF2 Interiano",4,0,[-404,174,-204,391,-91,287,-132,248,-100,214,-262,46]],["Palazzo Bartolomeo Lomellini",4,0,[4613,2027,4470,1775,4189,1885,4293,2149]],["Palazzo Giacomo Lomellini",0,0,[4980,1862,4852,1632,4733,1629,4558,1805,4685,2033,4766,1991]],["Palazzo Gio Battista Centurione",0,0,[4579,207,4724,239,4728,215,4739,214,4766,74,4545,42]],["Palazzo Giorgio Centurione",8,0,[4500,157,4446,176,4368,188,4399,417,4548,395]],["Palazzo Nicol\xF2 Spinola di San Luca",0,0,[3889,-672,3884,-686,3965,-706,3944,-799,3850,-775,3839,-806,3777,-789,3828,-652]],["",0,0,[3956,-1102,3840,-1e3,3796,-1050,3763,-1038,3699,-995,3777,-789,3839,-806,3813,-874,3953,-941,3947,-974,4015,-1046]],["",7,0,[4142,-887,4188,-992,4125,-1022,4029,-854,4035,-810,4115,-787,4111,-740,4190,-753,4209,-821,4285,-800,4293,-855]],["",7,0,[4333,-1237,4424,-1315,4389,-1359,4243,-1231,4177,-1159,4259,-1129]],["",5,0,[4463,-1019,4379,-1052,4360,-984,4439,-969]],["",7,0,[4534,-631,4593,-737,4461,-774,4423,-645]],["",9,0,[4593,-737,4624,-790,4477,-824,4461,-774]],["",0,0,[4360,-984,4333,-864,4400,-846,4439,-969]],["",8,0,[4517,-1076,4583,-1020,4640,-1092,4585,-1150]],["",0,0,[4624,-790,4655,-846,4749,-979,4665,-1068,4477,-824]],["",3,0,[4239,-1029,4224,-981,4188,-992,4142,-887,4293,-855,4338,-1e3]],["",0,0,[4111,-740,4121,-628,4264,-655,4285,-800,4209,-821,4190,-753]],["",4,0,[3959,-738,4028,-751,4020,-786,3953,-941,3813,-874,3850,-775,3944,-799]],["",9,0,[3763,-1038,3755,-1065,3820,-1102,3805,-1119,3868,-1163,3910,-1216,3750,-1457,3554,-1379,3699,-995]],["",8,0,[4580,-255,4579,-312,4645,-317,4632,-494,4383,-503,4386,-327,4454,-326,4457,-253]],["",7,0,[4797,-304,4862,-359,4848,-392,4796,-412,4800,-433,4736,-444,4736,-434,4657,-434,4662,-320,4675,-239,4802,-277]],["",0,28.43,[4938,8,4956,-41,4977,-34,4989,-64,5034,-49,5109,-271,5005,-354,4899,-228,4853,-27]],["",0,19.12,[4831,367,4909,360,4908,330,4839,313]],["",0,23.87,[4938,8,4892,-13,4873,55,4918,65]],["",0,13.84,[4845,486,4903,491,4907,408,4848,408]],["",0,22.72,[4809,483,4845,486,4848,408,4814,409]],["",0,30.58,[4647,596,4661,659,4967,692,4958,538,4813,519,4818,606]],["",0,34.18,[4932,1300,4923,1225,4895,1092,4803,1113,4809,1148,4799,1150,4838,1331]],["",5,0,[4198,10,4338,46,4430,5,4368,-46,4308,-82,4271,-32,4235,-55]],["",0,31.01,[4809,483,4814,409,4781,409,4785,367,4831,367,4839,313,4589,248,4627,466]],["",7,0,[4457,-253,4454,-326,4386,-327,4388,-179,4505,-168,4504,-253]],["",7,0,[4802,-277,4860,-300,4955,-384,4800,-433,4796,-412,4848,-392,4862,-359,4797,-304]],["",0,35.09,[4724,239,5013,315,5024,250,4992,242,5016,123,4766,74,4739,214,4728,215]],["",0,28.19,[5013,315,5073,329,5091,242,5074,236,5095,139,5016,123,4992,242,5024,250]],["",5.5,0,[4662,-320,4579,-312,4580,-255,4538,-253,4539,-170,4600,-175,4665,-236,4675,-239]],["",0,0,[4281,432,4268,325,4250,328,4257,421,4247,424,4259,497,4269,505,4405,468,4399,417]],["",0,0,[4725,1192,4694,1042,4479,1068,4478,1042,4303,1062,4308,1087,4337,1085,4339,1099,4480,1083,4482,1178,4594,1172,4596,1209]],["Palazzo Lomellini-Dodero",7,0,[4657,900,4609,729,4325,803,4104,841,4188,975,4312,954,4295,884,4343,871,4356,940]],["",7,0,[4176,-167,4147,-204,4081,-115,4115,-93,4109,-84,4151,-56,4179,-98,4142,-127]],["",0,0,[4341,-346,4279,-343,4252,-397,4184,-358,4165,-382,4181,-393,4141,-434,4035,-391,4127,-283,4124,-277,4253,-173,4265,-218,4340,-186]],["",6,0,[4308,-82,4176,-167,4142,-127,4271,-32]],["",0,0,[4480,1083,4339,1099,4337,1085,4308,1087,4303,1062,4689,1021,4671,937,4219,1004,4269,1111,4287,1105,4339,1208,4483,1201]],["",5,0,[4509,500,4566,481,4548,395,4399,417,4405,468,4496,467]],["",5,0,[4169,326,4174,412,4128,415,4139,491,4150,525,4259,497,4247,424,4254,422,4249,312]],["",0,0,[4290,-504,4271,-622,4057,-575,4089,-460]],["",0,0,[4055,310,4059,370,4132,365,4132,310]],["",3,0,[4339,1208,4287,1105,4269,1111,4326,1231,4484,1217,4483,1201]],["",0,0,[4055,310,3924,311,3922,339,3974,335,3976,403,4057,398]],["",6,0,[4111,218,4113,198,4170,203,4187,119,4172,49,4024,20,3960,207]],["",0,0,[4235,314,4222,218,4080,235,4084,309,4167,311,4169,326]],["",4,0,[4372,216,4303,229,4317,319,4268,325,4281,432,4399,417]],["",6,0,[4355,-114,4360,-180,4360,-347,4341,-346,4340,-186,4265,-218,4253,-173]],["",5,0,[4165,723,4156,725,4136,601,4022,590,3920,607,4088,818,4178,803]],["",0,0,[3924,311,4084,309,4080,235,3892,229,3826,387,3914,405]],["",1,0,[4306,722,4374,706,4346,610,4144,651,4156,725,4165,723,4178,803,4318,780]],["",0,0,[4128,415,3906,434,3814,413,3783,482,3889,579,4033,568,4105,576,4110,495,4139,491]],["",6,0,[4122,1078,4084,1019,3977,1028,3932,887,3978,861,3935,800,3888,848,3772,1039,3752,1090,4060,1098]],["",4,0,[2512,-197,2512,-154,2250,-156,2250,-88,2242,-88,2242,-45,2555,-46,2570,-175,2594,-313,2452,-331,2446,-201]],["",8,0,[4123,1263,4057,1268,4054,1170,3890,1146,3888,1183,3864,1183,3863,1210,3904,1205,3908,1271,3966,1271,3963,1325,3898,1312,3892,1325,3849,1317,3848,1348,3996,1374,4142,1380]],["",0,0,[3669,1242,3718,1228,3700,1150,3708,1089,3760,986,3701,904,3664,832,3698,820,3695,768,3593,798,3649,953,3698,1037,3683,1039,3673,1139,3664,1139]],["",2,0,[2210,-376,2221,-525,2060,-553,2063,-576,1942,-583,1947,-376]],["",2,0,[4084,1019,3978,861,3932,887,3977,1028]],["",6,0,[4214,1234,4148,1107,4074,1117,4074,1241]],["",0,0,[3673,1139,3679,1073,3568,1074,3585,1140]],["",7,0,[4139,1262,4161,1391,4139,1394,4134,1491,4296,1485,4218,1255]],["",0,0,[3034,-846,2894,-856,2892,-786,2954,-781,2951,-731,2886,-740,2881,-696,3036,-679]],["",7,0,[3065,-250,3077,-307,3020,-314,3029,-364,3086,-347,3100,-412,2958,-442,2942,-365,2892,-375,2887,-290]],["",0,0,[3421,-665,3419,-546,3614,-553,3619,-570,3687,-571,3679,-464,3796,-455,3771,-598,3752,-651,3634,-641,3630,-681]],["",9,0,[3109,693,3140,705,3163,761,3216,763,3213,754,3334,754,3391,728,3364,659,3148,541,3124,582,3133,606]],["",6,0,[3451,612,3467,580,3509,604,3535,559,3588,588,3643,576,3668,550,3553,480,3124,287,3069,289,3070,374,3121,370,3121,411,3104,472,3107,483,3135,498,3167,430,3437,551,3414,595]],["",0,0,[3077,-307,3086,-347,3029,-364,3020,-314]],["",6,0,[2848,-337,2858,-458,2661,-500,2649,-383]],["",0,0,[3540,-746,3469,-741,3471,-708,3542,-717]],["",4,0,[2649,-383,2645,-350,2847,-312,2848,-337]],["",8,0,[4057,-575,3894,-530,3965,-434,4089,-460]],["",0,0,[2958,-442,2898,-455,2892,-375,2942,-365]],["",5,0,[3520,-418,3368,-439,3358,-396,3492,-340]],["",0,0,[3793,-378,3671,-415,3653,-347,3774,-296]],["",0,0,[3073,-728,3071,-845,3034,-846,3036,-725]],["",0,0,[2863,-504,2874,-579,2814,-591,2804,-515]],["",0,0,[3164,-276,3189,-348,3204,-443,3146,-456,3116,-289]],["",3,0,[3091,-160,3044,-177,3043,-157,2961,-172,2961,57,3060,81]],["",0,0,[3128,-685,3113,-841,3071,-845,3073,-728,3036,-725,3036,-679]],["",0,0,[3724,-743,3666,-935,3580,-905,3598,-795,3588,-794,3597,-726]],["",3,0,[3343,-102,3153,-149,3145,-49,3299,-17]],["",0,0,[3421,-665,3161,-648,3144,-483,3215,-481,3219,-535,3419,-546]],["",0,0,[3614,-553,3219,-535,3215,-481,3458,-464,3603,-463]],["",0,0,[3588,-794,3598,-795,3580,-905,3464,-871,3469,-741,3540,-746,3542,-717,3597,-726]],["",0,0,[3104,-458,3136,-647,2997,-643,2969,-554,3006,-549,3009,-569,3075,-559,3048,-466]],["",0,0,[2814,-591,2874,-579,2884,-658,2690,-704,2675,-536,2804,-515]],["",0,0,[2886,-740,2951,-731,2954,-781,2892,-786,2888,-759,2810,-772,2799,-714,2881,-696]],["",0,0,[3075,-559,3009,-569,3006,-549,2969,-554,2997,-643,2927,-652,2906,-492,3048,-466]],["",3,0,[3164,-145,3183,-233,3168,-238,3181,-274,3116,-289,3091,-160]],["",0,0,[3456,-100,3481,-163,3361,-216,3326,-241,3293,-170]],["",0,0,[2810,-772,2888,-759,2894,-856,2702,-871,2692,-734,2799,-714]],["",0,0,[3828,-652,3863,-555,4053,-599,4028,-751,3959,-738,3965,-706,3884,-686,3889,-672]],["",5.5,0,[3110,-865,3086,-1036,3021,-1029,3026,-985,2926,-983,2924,-1021,2867,-1020,2866,-969,2876,-967,2883,-885]],["",3,0,[2843,-1124,2772,-1119,2773,-1106,2723,-1105,2723,-1139,2778,-1136,2776,-1193,2699,-1194,2697,-1039,2849,-1046]],["",0,0,[2308,-1325,2237,-1296,2e3,-1242,2027,-1120,2168,-1158,2160,-1204,2232,-1195,2228,-1150,2343,-1133,2352,-1221]],["",6,0,[3021,-1029,3086,-1037,3058,-1283,2870,-1272,2871,-1144,2778,-1136,2723,-1139,2723,-1105,2773,-1106,2772,-1119,2843,-1124,2849,-1046,2866,-1047,2868,-1040,3020,-1047]],["",6,0,[2221,-562,2270,-804,2133,-841,2104,-578]],["",7,0,[2064,-577,2099,-849,1958,-888,1941,-584]],["",2,0,[1932,98,2059,98,2059,50,1932,51]],["",0,0,[1764,-379,1908,-374,1916,-896,1794,-926]],["",7,0,[2606,-350,2618,-498,2248,-521,2237,-391]],["",6,0,[2486,-1064,2492,-1223,2391,-1212,2374,-1076]],["",8,0,[1557,-619,1565,-788,1436,-811,1287,-827,1289,-639]],["",0,0,[1577,-399,1727,-384,1754,-938,1633,-973,1608,-842]],["",5,0,[2870,-1272,2700,-1251,2699,-1194,2776,-1193,2778,-1136,2871,-1144]],["Palazzo Jacopo Spinola",6.5,0,[2876,-967,2866,-969,2867,-1022,2698,-1023,2699,-895,2883,-885]],["",0,0,[1568,-827,1581,-905,1469,-934,1466,-919,1329,-939,1325,-953,1284,-955,1287,-863]],["",5,0,[-744,-925,-722,-1312,-955,-1373,-974,-1318,-1e3,-1322,-1012,-1296,-956,-1275,-932,-1334,-887,-1316,-902,-1268,-886,-1263,-908,-1176,-832,-1149,-867,-1042,-998,-1083,-1007,-1043,-1045,-1054,-1055,-1022]],["",0,0,[-1480,-786,-1542,-800,-1569,-665,-1509,-651]],["",0,0,[-1260,-1174,-1356,-1203,-1375,-1106,-1276,-1085]],["",0,0,[-1442,-550,-1307,-517,-1299,-566,-1437,-593]],["",0,0,[-1612,-1090,-1546,-1165,-1617,-1227,-1685,-1150]],["",0,0,[-1590,-535,-1651,-551,-1639,-574,-1702,-594,-1721,-548,-1596,-511]],["",7,0,[-1133,-834,-764,-713,-746,-878,-1086,-988,-1107,-902,-1116,-905]],["",0,0,[-1225,-1075,-1200,-1243,-1342,-1279,-1356,-1203,-1260,-1174,-1276,-1085]],["",0,0,[-1049,-1099,-1043,-1127,-991,-1110,-973,-1169,-1168,-1232,-1181,-1134]],["",0,0,[-1116,-905,-1107,-902,-1086,-988,-1196,-1024,-1212,-862,-1133,-834]],["",0,0,[-1045,-1054,-1007,-1043,-998,-1083,-1181,-1134,-1192,-1065,-1055,-1022]],["",0,0,[-1005,-749,-1194,-819,-1203,-695,-1222,-601,-1155,-584,-1135,-670,-1040,-654]],["",4,0,[2807,1403,2864,1484,2968,1401,2906,1331,2884,1347,2866,1323,2763,1411,2717,1361,2613,1448,2676,1511]],["",0,0,[3056,1093,3273,1032,3174,929,3053,981,3009,897,2894,957,2933,1033,3005,998]],["",0,0,[3501,1450,3479,1532,3494,1549,3493,1569,3645,1607,3652,1588,3695,1600,3701,1575,3510,1535,3530,1458]],["",10,0,[3695,1600,3706,1631,3683,1673,3665,1663,3525,1881,3559,1904,3731,1637,3727,1601,3716,1585,3701,1575]],["",6,0,[3219,1295,3214,1334,3165,1318,3080,1520,3210,1548,3286,1368,3326,1386,3344,1340,3271,1310]],["",6,0,[3485,1279,3559,1264,3342,833,3295,857,3281,837,3236,855,3178,831,3131,884,3340,1046,3422,1305]],["",3,0,[2822,925,2851,1037,2888,1003,2955,1086,3041,1066,3005,998,2933,1033,2894,957,2925,944,2900,903]],["",4,0,[3281,1224,3282,1174,3340,1146,3285,1048,3218,1067,3213,1267,3181,1267,3180,1291,3219,1295,3271,1310,3278,1288,3394,1327,3376,1245]],["",6,0,[3559,1349,3743,1407,3782,1397,3796,1374,3791,1344,3773,1319,3757,1317,3755,1323,3766,1330,3772,1342,3772,1360,3753,1383,3705,1369,3711,1351,3640,1332,3632,1356,3614,1351,3621,1328,3562,1314,3548,1329,3530,1334,3509,1414,3539,1423]],["",1,0,[2987,1559,2939,1481,2878,1536,2896,1587]],["",0,0,[2797,1087,2760,1138,2779,1158,2826,1123]],["",2,0,[1079,-878,967,-834,985,-795,1091,-842]],["",0,0,[2846,1148,2778,1196,2798,1224,2870,1166]],["",2,0,[2575,1866,2628,1805,2594,1773,2537,1834]],["",6,0,[539,-759,510,-818,423,-795,454,-723]],["",1,0,[2470,1385,2444,1328,2403,1345,2437,1410]],["",6,0,[812,-709,730,-840,577,-759,658,-625]],["",5,0,[3109,1526,3023,1650,3037,1663,3121,1601,3158,1537]],["",3,0,[1173,-746,1121,-895,1079,-878,1138,-732]],["",3,0,[2436,1555,2515,1481,2470,1385,2361,1476]],["",5,0,[2906,1331,2840,1260,2717,1361,2763,1411,2866,1323,2884,1347]],["",4,0,[2999,1329,3091,1262,3020,1117,2943,1192,2993,1277,2973,1291]],["",0,0,[819,-477,815,-438,915,-441,917,-525,880,-522,882,-477]],["",2,0,[2729,973,2830,952,2822,925,2871,911,2836,833,2725,867]],["",3,0,[3009,897,3053,981,3100,959,3064,855,2946,763,2917,788,2989,908]],["",2,0,[2547,1748,2602,1694,2554,1642,2569,1618,2512,1558,2443,1626]],["",6,0,[2968,1401,3026,1356,2999,1329,2973,1291,2899,1211,2840,1260]],["",0,0,[2888,1003,2797,1087,2846,1148,2870,1166,2955,1086]],["",7,0,[2602,1694,2704,1589,2758,1549,2772,1559,2864,1484,2807,1403,2676,1511,2569,1618,2554,1642]],["",0,0,[-1112,343,-994,371,-998,394,-876,419,-862,360,-843,368,-836,338,-1037,291,-1004,155,-1066,141]],["",7,0,[103,1087,127,947,-94,969,-203,1071,-159,1134,-75,1075]],["",0,0,[-632,-1081,-526,-1039,-462,-1111,-438,-1102,-400,-1167,-433,-1183,-445,-1172,-545,-1206,-533,-1260,-620,-1285]],["",0,0,[-1234,128,-1197,121,-1117,159,-1126,79,-1070,-135,-1203,-157,-1208,-105,-1156,-97,-1166,-44,-1259,-41]],["",5,0,[-1286,21,-1308,-107,-1350,-100,-1378,-250,-1494,-229,-1495,-237,-1543,-229,-1525,-129,-1456,-145,-1427,-3,-1376,-13,-1366,38]],["",0,0,[-1793,152,-1687,317,-1672,314,-1717,169,-1358,74,-1376,-13,-1427,-3,-1417,45,-1597,81]],["",0,0,[42,1671,116,1641,113,1508,88,1507,89,1381,24,1383,27,1441,-32,1447,-31,1526,25,1522]],["",6,0,[-272,1286,-146,1155,-203,1071,-362,1222]],["",0,0,[249,-275,250,-364,114,-493,59,-434,40,-449,16,-422,0,-433,-16,-421,-54,-456,-64,-443,11,-366,14,-276]],["",8,0,[243,1355,289,1344,297,1391,253,1401,280,1525,356,1508,362,1554,430,1539,354,1177,251,1190,186,1177]],["",0,0,[-54,-456,-16,-421,0,-433,16,-422,40,-449,59,-434,114,-493,-169,-770,-207,-724,-141,-649,-129,-661,-46,-570,-125,-503,-64,-443]],["",0,0,[-1576,291,-1588,223,-1565,215,-1533,349,-1635,370,-1579,452,-1564,445,-1574,423,-1453,406,-1503,198,-1236,127,-1243,67,-1275,76,-1286,21,-1366,38,-1358,74,-1717,169,-1672,314]],["",0,0,[-234,789,-60,703,-44,725,-23,712,16,799,187,676,164,649,203,623,147,504,-126,628,-151,553,-171,538,-299,603,-279,654,-293,660]],["",0,0,[-171,538,-151,553,13,473,12,395,-91,287,-204,391,-185,412,-330,554,-287,595]],["",0,0,[-370,-976,-301,-920,-269,-962,-346,-1015]],["",0,0,[-509,-813,-419,-962,-487,-991,-570,-839]],["",4,0,[-1543,-229,-1556,-301,-1731,-269,-1718,-195]],["",0,0,[-353,687,-325,754,-262,724,-293,660]],["",3,0,[-135,-200,-57,-276,-133,-360,-213,-285]],["",0,0,[-245,-492,-213,-461,-171,-499,-208,-535]],["",0,0,[-22,1182,96,1131,103,1087,-3,1079]],["",0,0,[-57,-276,-29,-304,-51,-383,-78,-411,-133,-360]],["",0,0,[62,1822,118,1810,116,1641,42,1671]],["",0,0,[-410,-653,-395,-670,-334,-643,-301,-688,-501,-773,-537,-707]],["",0,0,[-405,-991,-333,-1112,-411,-1149,-438,-1102,-462,-1111,-526,-1039]],["",0,0,[-51,1279,-78,1402,25,1401,16,1276]],["",0,0,[-185,-815,-37,-980,-154,-1093,-254,-1166,-346,-1015,-269,-962,-301,-920]],["",0,0,[-272,-646,-125,-503,-46,-570,-129,-661,-141,-649,-207,-724]],["",7,0,[354,1177,299,911,185,929,186,1177,251,1190,246,1120,291,1110,306,1185]],["",0,0,[-41,1524,-98,1507,-163,1736,-61,1765,-14,1609,33,1596,25,1522]],["Palazzo Spinola di Luccoli-Balestrino",5,0,[-293,-617,-395,-482,-213,-285,-78,-411,-171,-499,-213,-461,-245,-492,-208,-535]],["",0,0,[-559,977,-497,963,-481,1024,-425,1017,-423,939,-445,898,-526,913]],["",0,0,[121,1333,99,1165,-36,1211,-35,1279,16,1276,24,1383,89,1381,88,1507,113,1508]],["",0,0,[-629,-1041,-648,-661,-612,-639,-527,-786,-582,-813,-487,-991]],["",6,0,[-1494,-229,-1378,-250,-1350,-100,-1308,-107,-1334,-293,-1516,-347]],["",5,0,[241,-422,274,-491,303,-465,349,-548,327,-598,256,-557,166,-677,131,-653,139,-645,63,-580]],["",0,0,[1705,-992,1722,-1076,1637,-1103,1665,-1168,1617,-1198,1538,-1262,1471,-1325,1376,-1214,1491,-1172,1464,-1056]],["",0,0,[560,-802,715,-881,830,-1021,880,-1062,972,-1120,999,-1126,969,-1180,943,-1167,851,-1287,702,-1161,769,-1083,644,-946,563,-1007,530,-944,522,-910]],["",5,0,[206,-1181,116,-1085,214,-985,154,-932,280,-792,352,-812,301,-878,346,-915,351,-903,402,-940,284,-1112,399,-1210,419,-1189,453,-1223,496,-1174,537,-1213,485,-1270,510,-1297,450,-1371]],["",0,0,[383,-825,435,-844,402,-940,351,-903]],["",3,0,[1637,-1103,1722,-1076,1721,-1138,1664,-1162]],["",0,0,[256,-557,327,-598,263,-741,166,-677]],["",6,0,[1223,-1142,1196,-1289,1071,-1231,1106,-1130]],["",7,0,[1037,-1216,970,-1180,1002,-1125,1064,-1153]],["",0,0,[382,-973,441,-1012,390,-1046,359,-1010]],["",6,0,[506,-987,544,-1036,469,-1108,412,-1048]],["",0,0,[435,-844,491,-865,495,-973,441,-1012,382,-973,402,-940]],["",6,0,[1014,-1104,1106,-1130,1071,-1228,1040,-1214,1064,-1153,1002,-1125]],["",0,0,[1256,-1238,1258,-1125,1272,-1106,1464,-1056,1491,-1172,1247,-1260]],["",0,0,[453,-1223,419,-1189,399,-1210,284,-1112,344,-1029,496,-1174]],["",2,0,[1803,-1163,1777,-1269,1816,-1279,1807,-1305,1727,-1288,1755,-1163]],["",5,0,[3619,2253,3712,2103,3655,2066,3674,2036,3526,1948,3495,1991,3645,2081,3562,2218]],["",8,0,[3114,2005,3113,1943,3123,1851,3023,1828,2997,1904,2979,1983]],["",5,0,[3158,1946,3178,2129,3267,2189,3404,1961,3331,1912,3275,1998,3169,1929]],["",4,0,[3293,2207,3442,1986,3404,1961,3377,2014,3267,2189]],["",5,0,[4490,2151,4485,2156,4522,2224,4515,2229,4568,2372,4617,2537,4574,2559,4583,2597,4801,2517,4742,2256,4613,2027,4454,2088]],["",5,0,[3348,2392,3364,2308,3374,2312,3411,2255,3333,2208,3282,2291,3249,2267,3220,2323,3254,2338,3242,2364]],["",1,0,[4131,2112,4105,2154,4245,2189,4123,1873,4144,1842,4156,1796,4145,1768,4051,1745,4023,1807,4063,1835,4047,1861]],["",0,0,[4845,2222,4874,2322,4897,2374,4948,2405,5177,2342,5164,2297,5040,1981,4923,2036,4934,2072,4907,2081,4922,2127,4992,2101,5009,2142,5e3,2146,5012,2213,4982,2222,4979,2211,4968,2214,4955,2163,4841,2192]],["",6,0,[3826,2194,3998,2243,4004,2220,4071,2237,4075,2260,4118,2274,4145,2263,4163,2273,4163,2290,4188,2352,4234,2336,4203,2256,4188,2242,3879,2161,3864,2161,3839,2185,3792,2157,3757,2225,3802,2249]],["",3,0,[1989,1230,1984,1167,1921,1174,1928,1235]],["",0,0,[4903,2085,4870,1993,4808,2030,4843,2102]],["",4,0,[4293,2149,4392,2398,4490,2360,4391,2112]],["",4,0,[3017,2131,3017,2041,2923,2022,2901,2132]],["",2,0,[4023,1807,4037,1783,3909,1706,3894,1730]],["",0,0,[2700,2219,2741,2154,2702,2137,2660,2201]],["",4,0,[2951,1801,2908,1875,2997,1904,3023,1828]],["",6,0,[3275,1998,3331,1912,3228,1842,3170,1928]],["",2,0,[3777,2353,3816,2333,3829,2361,3841,2357,3857,2390,3891,2346,3796,2275,3748,2331]],["",4,0,[2125,1231,2118,1154,1984,1167,1989,1230,2095,1221,2096,1234]],["",5,0,[4872,2184,4843,2102,4808,2030,4792,2040,4766,1991,4685,2033,4783,2202]],["",1,0,[3123,1851,3132,1805,3117,1781,3165,1658,3127,1644,3033,1749,3037,1768,3023,1828]],["",7,0,[1316,2131,1300,2049,1249,2059,1221,1918,1085,1945,1095,2008,1137,2e3,1154,2097,1113,2103,1124,2169]],["",5,0,[-1167,2017,-933,1812,-897,1861,-871,1855,-872,1803,-928,1738,-1220,2010]],["",4,0,[-652,2149,-648,2049,-605,2052,-571,1659,-648,1653,-647,1692,-696,1734,-702,1826,-736,1824,-746,1962,-705,1964,-708,2009,-736,2007,-745,2139]],["",0,0,[108,2315,105,2351,157,2331,137,2228,117,2033,76,2030,-47,2036,-45,2128,56,2121,57,2161,86,2166,84,2207,36,2195,-2,2277]],["",0,0,[873,1586,855,1495,788,1500,795,1588]],["",5,0,[-1002,2034,-914,1977,-935,1948,-1025,2004]],["",3,0,[1564,2254,1507,2076,1429,2101,1486,2279]],["",0,0,[-449,2071,-444,2e3,-523,1994,-528,2066]],["",0,0,[217,1486,188,1336,152,1347,153,1497]],["",2,0,[-1052,2306,-959,2314,-976,2259,-1026,2244,-1057,2250]],["",1,0,[-618,2198,-605,2052,-648,2049,-657,2194]],["",0,0,[193,1792,192,1751,281,1746,275,1541,149,1548,156,1794]],["",4,0,[802,1688,936,1674,932,1643,887,1654,873,1586,795,1588]],["",1,0,[1048,1265,912,1369,1006,1464,1141,1372]],["",0,0,[117,2033,114,1883,-12,1877,-11,1972,70,1974,76,2030]],["",0,0,[-558,1516,-541,1501,-595,1441,-670,1507]],["",6,0,[-658,2200,-652,2149,-745,2139,-748,2196]],["",0,0,[-108,2157,-117,2187,-128,2185,-145,2229,-2,2277,36,2195]],["",5,0,[-589,2323,-572,2204,-657,2194,-658,2200,-711,2197,-722,2312]],["",0,0,[-540,2065,-547,2152,-531,2153,-535,2197,-459,2203,-449,2071]],["",0,0,[-822,1807,-817,1768,-803,1769,-785,1753,-857,1671,-928,1738,-872,1803]],["",8,0,[321,2260,266,2130,255,2014,154,2019,161,2190,185,2302,265,2268,271,2280]],["",4,0,[1023,1619,927,1480,855,1495,887,1654]],["",1,0,[702,-1161,661,-1123,702,-1079,656,-1027,610,-1061,563,-1007,644,-946,769,-1083]],["",1,0,[544,-1036,581,-1075,546,-1111,617,-1178,643,-1160,674,-1184,615,-1246,469,-1108]],["",5,0,[2841,2165,2843,2239,3029,2235,3031,2271,3016,2270,3020,2305,2995,2308,2999,2355,3021,2357,3020,2379,3134,2375,3136,2311,3114,2153]],["",5,0,[3108,2128,3114,2005,3018,1986,3017,2131]],["",0,0,[4141,-434,4114,-466,3986,-438,4035,-391]],["Palazzo Albini",0,0,[1828,1397,1819,869,1932,867,1930,761,1534,769,1532,670,1250,676,1262,1303,1645,1295,1647,1401]],["",0,34.79,[5027,-15,4956,-41,4918,65,4994,79]],["",0,0,[4915,1916,4933,1961,5010,1929,4989,1867]],["",0,0,[-1361,-1181,-1417,-1188,-1424,-1148,-1374,-1134]],["",0,0,[-869,2033,-959,2038,-959,2130,-867,2126]],["",0,0,[-855,701,-894,760,-636,910,-605,853]],["",0,0,[-1283,242,-1274,229,-1286,140,-1335,151,-1320,235]],["",0,0,[2902,792,2899,750,2837,752,2842,788,2800,805,2803,834]],["Palazzo De Franchi - Aymerito - Guala",6,0,[2654,-919,2474,-934,2461,-795,2651,-749]],["Palazzo Pallavicini-Fabiani",7,0,[4964,-586,4941,-562,4884,-588,4834,-458,4962,-392,5132,-598,5082,-637,5055,-599,4997,-644]],["Palazzo Alessandro Saluzzo",0,30.58,[4813,519,4627,505,4647,596,4818,606]],["",3,0,[-1516,-347,-1565,-353,-1550,-270,-1503,-279]],["",1,0,[-1556,-301,-1565,-353,-1745,-333,-1731,-269]],["",2,0,[1964,-998,1953,-931,2042,-910,2059,-983]],["",1,0,[-23,712,-44,725,-60,703,-234,789,-219,824,-87,820,16,799]],["",0,0,[3743,-696,3630,-681,3634,-641,3752,-651]],["",0,0,[3793,-378,3796,-455,3679,-464,3671,-415]],["",0,0,[-1451,1112,-1504,1193,-1472,1214,-1419,1133]],["Palazzo Galliera",0,0,[2728,946,2720,752,2516,756,2515,697,2098,705,2101,603,2060,602,2062,829,2556,807,2565,970]],["",3,0,[3376,1245,3340,1146,3282,1174,3281,1224]],["",0,0,[3422,1305,3405,1358,3470,1344,3485,1279]],["Manena Hostel",0,0,[926,-302,925,-432,810,-431,809,-461,702,-460,702,-479,625,-478,626,-299]],["",4,0,[4565,-523,4668,-514,4677,-573,4562,-611]],["",6,0,[4388,-179,4375,-87,4471,-31,4528,-147,4505,-168]],["",6,0,[4463,42,4347,87,4368,188,4446,176,4500,157]],["",6,0,[4343,146,4325,67,4203,45,4222,153]],["",5,0,[4303,229,4253,235,4268,325,4317,319]],["",0,0,[3601,266,3372,164,3474,-59,3443,-71,3456,-100,3377,-133,3249,180,3317,214,3298,257,3747,447,3879,84,3713,10]],["",6,0,[3281,102,3135,25,3111,111,3249,180]],["",5,0,[3135,25,3153,-149,3091,-160,3060,81,3111,111]],["",5,0,[1898,-1028,1902,-1061,1834,-1070,1828,-1034,1804,-1039,1810,-1097,1753,-1104,1736,-971,1928,-923,1938,-1016]],["",3,0,[1810,-1097,1803,-1163,1755,-1163,1753,-1104]],["",7,0,[1916,-1110,1906,-1162,1803,-1163,1810,-1113]],["",7,0,[1906,-1162,1890,-1300,1777,-1269,1803,-1163]],["",1,0,[1931,551,2109,551,2106,486,1930,490]],["",8,0,[4239,-1029,4259,-1129,4189,-1155,4125,-1022,4188,-992,4224,-981]],["",7,0,[4409,-874,4400,-846,4333,-864,4304,-690,4416,-676,4458,-863]],["",7,0,[4424,-1315,4333,-1237,4426,-1165,4401,-1123,4430,-1106,4419,-1093,4486,-1041,4585,-1150]],["",7,0,[4409,-874,4475,-862,4583,-1020,4517,-1076,4463,-1019,4439,-969]],["",7,0,[4049,-293,3929,-421,3870,-339,4e3,-242]],["",7,0,[4e3,-242,4053,-197,4025,-160,4079,-117,4147,-204,4049,-293]],["",6,0,[4179,-98,4151,-56,4109,-84,4115,-93,4081,-115,4046,-35,4198,10,4235,-55]],["",7,0,[4509,500,4496,467,4405,468,4312,492,4357,648,4580,564,4566,481]],["",5,0,[4609,729,4598,664,4440,707,4456,772]],["",6,0,[4598,664,4580,564,4357,648,4380,725]],["",4,0,[4412,715,4380,725,4374,706,4306,722,4318,780,4423,753]],["",0,0,[-493,1346,-595,1441,-541,1501,-431,1414]],["",0,0,[-294,1372,-325,1339,-272,1286,-362,1222,-493,1346,-431,1414,-417,1405,-402,1420,-369,1388,-340,1415,-366,1442,-270,1515,-153,1388,-241,1313]],["",0,0,[-153,1388,-78,1159,-111,1101,-159,1134,-146,1155,-325,1339,-294,1372,-241,1313]],["Palazzo Spinola di Pellicceria",5,0,[3326,-1170,3153,-1115,3219,-863,3402,-890]],["Palazzo Gerolamo Grimaldi",5.5,0,[2943,261,3067,260,3094,287,3124,287,3116,249,3099,216,3069,191,2589,198,2596,521,2948,487]],["",7,0,[4964,-586,4997,-644,5055,-599,5082,-637,5132,-598,5175,-652,4936,-819,4749,-979,4655,-846,4534,-631,4619,-623,4611,-599,4719,-566,4726,-590,4790,-554,4774,-512,4676,-529,4669,-479,4825,-441,4884,-588,4824,-616,4853,-657]],["Palazzo di Francesco Borsotto",6,0,[2633,-543,2649,-706,2343,-781,2328,-717,2285,-725,2256,-557]],["",7,0,[3760,986,3792,930,3908,766,3825,663,3725,584,3668,550,3643,576,3614,623,3489,687,3458,622,3439,657,3470,749,3510,731,3519,752,3541,741,3551,771,3579,760,3593,798,3695,768,3698,820,3730,876,3701,904]],["",11,0,[3762,1294,3705,1274,3702,1287,3631,1271,3623,1254,3638,1203,3599,1201,3576,1296,3490,1291,3476,1336,3490,1340,3483,1366,3451,1351,3432,1355,3398,1493,3258,1716,3427,1829,3431,1821,3525,1881,3665,1663,3683,1673,3706,1631,3695,1600,3652,1588,3645,1607,3493,1569,3494,1549,3479,1532,3501,1450,3530,1458,3539,1423,3509,1414,3530,1334,3558,1322,3562,1314,3621,1328,3614,1351,3632,1356,3640,1332,3711,1351,3705,1369,3753,1383,3772,1360,3772,1342,3766,1330,3755,1323]],["",7,0,[3133,606,3124,582,3104,472,3025,481,3034,546,2997,551,2999,564,2953,571,2956,581,2922,583,2943,731,3023,794,3125,756,3109,693]],["",6,0,[590,-578,614,-605,539,-759,454,-723,423,-795,302,-750,391,-540,508,-555]],["",0,0,[-5,-1006,156,-1190,-68,-1344,-152,-1215,-180,-1230,-206,-1181]],["",3,0,[-762,288,-550,84,-613,22,-561,-31,-619,-90,-674,-36,-729,-87,-805,-13,-818,32,-963,-2,-1003,186,-926,204,-934,240,-804,269]],["",5,0,[163,-875,42,-994,-139,-803,63,-580,139,-645,131,-653,263,-741]],["",7,0,[2069,2310,2019,2141,1768,2215,1819,2384]],["",6,0,[2207,1710,2158,1547,1933,1615,1982,1778]],["",6,0,[1917,1795,1869,1631,1622,1703,1670,1868]],["",7,0,[2350,2223,2304,2063,2081,2128,2127,2287]],["",3,0,[2291,1999,2222,1771,2039,1826,2108,2055]],["",6,0,[1957,2089,1892,1870,1689,1930,1754,2149]],["",7,0,[3824,2268,3912,2291,3901,2326,3923,2343,3961,2431,4188,2352,4163,2290,4163,2273,4145,2263,4118,2274,4075,2260,4071,2237,4004,2220,3998,2243,3826,2194,3802,2249]],["",6,0,[3381,2155,3540,2254,3645,2081,3495,1991]],["Palazzo Maineri e Massone - Bianco di San Secondo",7,0,[2272,-843,2330,-1086,2142,-1122,2073,-902]]],hr=[["Via Cairoli","pedestrian",0,[4350,1499,4278,1255,4236,1153,4213,1094,4154,993,4056,849,3963,732,3930,697,3841,595,3736,506,3485,372,3173,233]],["Piazza Fontane Marose","pedestrian",0,[-742,-660,-713,-468,-657,-415,-551,-302,-539,-288,-663,-166,-704,-125,-740,-189,-874,-223,-870,-248,-842,-452,-866,-475,-859,-491,-771,-665,-755,-662,-742,-660]],["Piazza del Portello","secondary",0,[191,848,306,808,352,796,560,754,785,723]],["Largo della Zecca","secondary",0,[3537,1445,4066,1571,4181,1583,4262,1582,4297,1580,4343,1579]],["Via Lomellini","pedestrian",0,[4821,1557,4812,1491,4775,1213,4730,1033,4698,916,4684,881,4632,701,4631,686,4595,479,4550,223,4503,28,4506,-3]],["Piazza Fossatello","pedestrian",0,[4506,-3,4559,-91,4622,-172,4669,-214]],["Via di Fossatello","pedestrian",0,[3887,-471,4095,-272,4232,-157,4361,-78,4462,-5,4506,-3]],["Galleria Nino Bixio","secondary",1,[-2209,327,-2033,424,-1849,527,-1487,687,-1219,758,-952,825,-539,877,-395,884,-204,884]],["Vico della Loggia Spinola","footway",0,[-866,-475,-872,-473,-1042,-532,-1194,-579,-1252,-593]],["Vico Testadoro","footway",0,[-738,-901,-1210,-1052]],["Via San Sebastiano","pedestrian",0,[-1181,-1245,-1210,-1052,-1232,-847,-1252,-593,-1274,-499]],["Piazza Rovere","pedestrian",0,[-1425,-530,-1471,-358,-1315,-316,-1274,-499,-1425,-530]],["Piazza Fossatello","pedestrian",0,[4464,27,4503,28,4538,28,4668,52,4669,44,4697,-202,4622,-172,4531,-123,4462,-5,4462,10,4464,27]],["Via Paolo Emilio Bensa","secondary",0,[4694,1560,4821,1557,5322,1565,5348,1567]],["Largo della Zecca","unclassified",0,[4343,1579,4337,1639,4333,1650,4327,1660,4321,1670,4314,1679,4307,1689,4297,1700,4286,1713]],["Via di Vallechiara","residential",0,[4885,2502,4824,2329]],["Via Carlo Targa","unclassified",0,[4213,1769,4201,1779,4189,1790,4181,1801,4176,1812,4170,1826,4166,1841,4163,1858,4160,1882]],["Via dei Macelli di Soziglia","pedestrian",0,[1333,-1864,1282,-1804,1154,-1666,1104,-1608,1036,-1529,995,-1480,841,-1314,654,-1146,598,-1077,529,-992,514,-965,507,-926,508,-887,518,-851]],["Piazza Macelli di Soziglia","pedestrian",0,[654,-1146,663,-1138,655,-1122,691,-1081,654,-1038,598,-1077,558,-1111,618,-1171,654,-1146]],["Piazza del Portello","tertiary",0,[306,808,344,880]],["Piazza dei Cappuccini","tertiary",0,[-1286,2118,-1318,2028,-1348,1960,-1364,1930,-1628,1656]],["Vico di Pellicceria","footway",0,[3685,-958,3507,-902]],["Piazza di Pellicceria","pedestrian",0,[3119,-852,3091,-1044,3082,-1131,3096,-1133,3133,-1140,3213,-852,3214,-844,3135,-834,3122,-840,3119,-852]],["Vico Lavagna","footway",0,[1713,-969,1737,-1076,1745,-1157]],["Vico della Rosa","footway",0,[1248,-1094,1235,-1245,1200,-1329,1144,-1407,1036,-1529]],["Vico dietro il coro della Maddalena","pedestrian",0,[1248,-1094,1262,-986,1273,-847,1269,-676,1274,-626,1274,-522,1281,-405,1283,-2]],["Vico Stella","pedestrian",0,[-3,-44,-4,-78,-7,-174,-8,-245,-10,-308,-45,-397]],["Vico Spada","footway",0,[-161,-804,43,-583,238,-389,277,-374]],["Piazza del Ferro","pedestrian",0,[628,-598,625,-555,611,-533,591,-505,483,-471,409,-449,331,-426,281,-394]],["Via del Portello","footway",0,[271,500,277,56,280,0]],["Vico del Ferro","pedestrian",0,[601,-1,604,-372]],["Vico Inferiore del Ferro","pedestrian",0,[628,-598,549,-777,533,-815,518,-851]],["Piazza Luccoli","pedestrian",0,[87,-1096,199,-988,132,-926,29,-1028,87,-1096]],["Vico Superiore del Ferro","footway",0,[381,-517,319,-677,275,-766,258,-794,132,-926]],["Vico della Chiesa della Maddalena","pedestrian",0,[947,-2,942,-373,943,-551]],["Vico Libarna","footway",0,[1269,-676,943,-551]],["Piazza della Maddalena","pedestrian",0,[943,-551,939,-559,818,-768,753,-892]],["Vico Salvaghi","footway",0,[1545,-3,1559,-391,1570,-602,1582,-804,1606,-945]],["Vico del Duca","footway",0,[1779,-950,1748,-375]],["Vico Angeli","footway",0,[1942,-4,1927,-366,1935,-913]],["Via ai quattro canti di San Francesco","footway",0,[2573,3,2596,-165,2626,-328,2647,-519]],["Via di San Siro","pedestrian",0,[3736,506,3786,388,3859,216,3862,208,3968,-25,3994,-85,3984,-171,3837,-325,3840,-376,3851,-429,3887,-471]],["Vico dell'Argento","footway",0,[4775,1213,4278,1255]],["Via Luccoli","footway",0,[-265,-681,-291,-649,-395,-523,-524,-589,-598,-630]],["Via Rocco Lurago","footway",0,[927,667,933,605,945,71,947,-2]],["Vico San Pasquale","footway",0,[2626,-328,2215,-372]],["Salita di Santa Maria degli Angeli","pedestrian",0,[2839,74,2844,41,2884,-194,2897,-279]],["Piazza Grimaldi","pedestrian",0,[2948,67,2954,-163,2900,-176,2867,36,2865,45,2948,67]],["Vico Morchi","pedestrian",0,[3680,-968,3703,-979]],["Vico dei Migliorini","footway",0,[-606,-618,-598,-630,-500,-795,-403,-970,-253,-1191]],["Vico dell'Arancio","footway",0,[-455,-1259,-283,-1201,-253,-1191,-4,-982]],["Piazza della Cernaia","pedestrian",0,[2500,-949,2337,-975,2317,-980,2334,-1072,2355,-1068,2500,-1052,2500,-949]],["Via della Posta Vecchia","footway",0,[2670,-723,2675,-883,2675,-937,2678,-1031,2684,-1270]],["Salita di Portafico","footway",0,[-171,-793,-403,-970,-647,-1073]],["Piazzetta di San Filippo","pedestrian",0,[5006,913,4698,916]],["Vico Giannini","pedestrian",0,[4683,-1123,4626,-1043,4470,-839,4453,-802,4416,-676]],["Piazza San Pancrazio","pedestrian",0,[4381,-357,4372,-356,4296,-353,4260,-412,4197,-381,4141,-464,4297,-496,4279,-636,4276,-693,4289,-692,4304,-690,4416,-676,4418,-647,4402,-632,4391,-608,4378,-571,4375,-512,4381,-357]],["Vico Gattag\xE0","footway",0,[1582,-804,1273,-847]],["Vico della Galera","footway",0,[1570,-602,1274,-626]],["Vico del Trogoletto","footway",0,[1927,-366,1748,-375,1559,-391]],["Vico del Tempo Buono","footway",0,[2865,-285,2885,-484,2910,-671]],["Vico dei Droghieri","footway",0,[3088,-240,3114,-410,3121,-439,3128,-475,3149,-665]],["Vico di Portanuova","footway",0,[3121,-439,2885,-484,2765,-501,2647,-519]],["Vico del Pelo","pedestrian",0,[3149,-665,3135,-834]],["Piazza di Santa Maria degli Angeli","pedestrian",0,[3088,-240,3083,-176,3037,-185,3036,-165,2884,-194,2875,-196,2886,-283,2897,-279,3088,-240]],["Via delle Vigne","pedestrian",0,[2500,-1052,2503,-1233,2503,-1242,2500,-1309,2483,-1409,2448,-1626,2434,-1752,2423,-1844]],["Piazza della Posta Vecchia","pedestrian",0,[2664,-1247,2503,-1233,2489,-1233,2488,-1242,2481,-1304,2500,-1309,2669,-1353,2670,-1296,2664,-1247]],["Vico del Cambio","footway",0,[2299,-815,2337,-975]],["Vico Cannoni","footway",0,[2121,-863,2086,-566,2239,-542]],["Vico di Portavecchia","footway",0,[2647,-519,2364,-539,2239,-542]],["Salita Inferiore Sant'Anna","footway",0,[73,4381,48,4332,15,4268,0,4232,-26,4079,-49,3948,-70,3805,-85,3585,-78,3440,-78,3323,-65,3239,-60,3184,-42,3089,44,2887,107,2741,140,2683,165,2612,181,2564,187,2514,190,2469,186,2417,175,2345,149,2236,139,2126,127,2013,128,1713,134,1327]],["Salita Inferiore Sant'Anna","residential",0,[134,1327,141,1168,151,941,153,918,191,848]],["Spianata di Castelletto","residential",0,[2030,2690,2150,2603,2223,2520,2261,2472,2302,2410,2368,2290,2403,2219]],["Spianata di Castelletto","residential",0,[2254,1718,1955,1810,1611,1910]],["Via Cesare Crosa di Vergagni","residential",0,[1611,1910,1706,2202,1757,2363,1773,2413,1827,2581]],["Belvedere Luigi Montaldo","pedestrian",0,[1584,1906,1478,1568,1850,1452,2163,1411,2265,1525,2283,1555,2340,1646,2331,1658,2330,1666,2335,1681,2250,1706,2226,1713,2171,1531,1890,1612,1603,1695,1660,1884,1608,1899,1584,1906]],["Piazza dietro i Forni","residential",0,[3253,1591,3333,1435,3383,1353]],["Discesa San Nicolosio","residential",0,[3155,2314,3145,2263,3137,2157,3135,2137,3138,1978,3152,1830,3179,1741]],["Salita alla Spianata di Castelletto","footway",0,[3306,1032,3128,887,2927,737,2899,682,2729,687]],["Vico Notturno","steps",0,[3135,2137,2868,2148]],["Via Antonio Brignole Sale","footway",0,[570,558,601,494,602,71,601,-1]],["Salita di San Gerolamo","footway",0,[1469,2293,1412,2133,870,1339,781,1314]],["Vico del Duca","footway",0,[1748,-375,1747,-163]],["Vico Boccanegra","footway",0,[2215,-372,2239,-542,2274,-735,2299,-815]],["Vico Boccanegra","footway",0,[2228,-87,2224,-182,2218,-209]],["Vico dei Corrieri","footway",0,[1282,-1804,1357,-1741,1453,-1640,1459,-1633,1668,-1396,1716,-1268,1738,-1200,1745,-1157]],["Piazza Inferiore di Pellicceria","pedestrian",0,[3507,-902,3500,-918,3481,-968,3449,-1049,3425,-1039,3410,-1033,3393,-1025,3371,-1010,3400,-901,3402,-890,3406,-877,3409,-868,3444,-874,3515,-886,3507,-902]],["Vico del Rosario","footway",0,[3453,-686,3454,-711,3444,-874]],["Vico della Scienza","footway",0,[3119,-852,2675,-883]],["Vico della Tartaruga","footway",0,[3017,-1035,2970,-1032,2845,-1030,2678,-1031]],["Vico Vignoso","pedestrian",0,[2675,-937,2500,-949]],["Vico Mallone","footway",0,[2463,-1242,2372,-1237,2361,-1132]],["Vico Superiore di Pellicceria","footway",0,[3096,-1133,3088,-1276,3086,-1305]],["Vico dietro il Coro delle Vigne","footway",0,[1460,-1983,1570,-1855,1703,-1713,1764,-1610,1872,-1423,1913,-1236,1916,-1222]],["Piazzetta Cambiaso","pedestrian",0,[2020,-1123,1991,-1241,1916,-1222,1905,-1219,1926,-1100,1931,-1101,2020,-1123]],["Vico della Lepre","footway",0,[1913,-1236,1987,-1255,2231,-1314,2265,-1326,2338,-1353,2483,-1409]],["Vico degli Adorno","footway",0,[4631,686,4797,697,4974,706,5072,735,5279,773,5582,889,5733,939,6025,967]],["Vico di Untoria","footway",0,[4595,479,4906,514,4975,526,5057,544,5306,605,5645,723]],["Vico dei Fregoso","footway",0,[4550,223,4730,259,4922,304,5102,348,5154,359,5354,411,5419,429,5437,433,5435,444,5460,451,5478,456,5485,447,5688,515,5731,535]],["Salita delle Battistine","footway",0,[-1318,2028,-650,1422,-287,1100]],["Salita delle Battistine","steps",0,[-287,1100,-265,1080,-303,1044,-257,998,-254,995]],["Salita alla Spianata di Castelletto","footway",0,[3306,1032,3190,1068,3016,1110,2891,1173,2797,1244,2576,1434,2349,1654,2340,1667,2397,1876,2403,1899,2337,2005]],["Piazza dell'Agnello","pedestrian",0,[4120,-606,4102,-741,4102,-781,4029,-798,4021,-796,4034,-737,4061,-591,4120,-606]],["Via San Luca","pedestrian",0,[3887,-471,3838,-530,3764,-724,3685,-958,3680,-968,3525,-1389,3514,-1417,3448,-1599]],["Vico dell'Agnello","footway",0,[4042,-585,4061,-591,4120,-606,4279,-636]],["Vico Cicala","footway",0,[4289,-692,4288,-721,4314,-869,4411,-1201]],["Vico di San Pancrazio","footway",0,[4361,-78,4371,-198,4372,-356]],["Via Edilio Raggio","residential",0,[4213,1769,4162,1741,4027,1702,3894,1663,3827,1664,3800,1685,3642,1914,3634,1941,3641,1959,3656,1985,3674,1998]],["Via Sant'Agnese","footway",0,[5077,2030,5e3,1858,4953,1767,4880,1622]],["Vico Brignole","footway",0,[2596,-165,2572,-169]],["Vico Mallone","footway",0,[2316,-1110,2124,-1139,2064,-928]],["Piazzetta Boccanegra","pedestrian",0,[2339,-803,2321,-726,2274,-735,2299,-815,2339,-803]],["Vico Calvi","footway",0,[4827,71,4885,-238,4876,-273]],["Vico dei Griffoni","footway",0,[4981,-381,4798,-439,4645,-474]],["Vico Saturno","footway",0,[4655,-319,4645,-474]],["Vico a destra di San Pancrazio","footway",0,[4645,-474,4646,-508,4375,-512]],["Vico a sinistra di San Pancrazio","footway",0,[4402,-632,4596,-614]],["Vico Pinelli","footway",1,[4370,-1322,4173,-1168]],["Piazza Pinelli","pedestrian",0,[3957,-952,4014,-816,4021,-820,4026,-819,4023,-856,4181,-1150,4164,-1160,4152,-1170,3957,-952]],["","footway",0,[4029,-798,4021,-820]],["Spianata di Castelletto","residential",0,[2337,2005,2045,2096,1706,2202]],["Scalinata Lercari","steps",0,[1412,2133,926,2224]],["Scalinata Lercari","footway",0,[926,2224,902,2228,675,2268]],["Vico di San Filippo","footway",0,[5006,913,5240,984,5509,1071,5519,1079,5706,1148]],["Vico chiuso dei Gatti","footway",0,[4730,1033,4695,1036,4485,1057]],["Vico chiuso della Rana","footway",0,[4158,399,3912,425,3821,398,3786,388]],["Vico dell'Orto","footway",0,[4184,19,4187,58,4210,173]],["","footway",0,[-1683,533,-1663,560,-1627,586,-1538,575,-1456,540,-1401,469,-1325,345,-931,520,-1025,673,-1401,469]],["Salita Dinegro","steps",0,[-1315,-316,-1306,-221,-1257,71]],["","footway",1,[-488,1517,-532,1513,-614,1458]],["Piazza dei Cappuccini","pedestrian",0,[-1436,2433,-1432,2260,-1496,2258,-1661,2255,-1665,2428,-1436,2433]],["Viale Giuseppe Alberto Bottaro","residential",0,[-1068,3073,-1030,3102,-983,3121,-962,3168,-929,3441,-940,3682,-950,3765,-910,3818,-861,3818,-830,3778,-759,3274,-730,3180,-718,3138,-714,3070,-677,2963,-654,2880,-606,2822,-580,2773,-467,2347,-375,2097,-296,1784,-255,1564,-332,1509]],["","steps",0,[-332,1509,-488,1517]],["Piazza dei Cappuccini","steps",0,[-1540,2182,-1540,2217,-1518,2217,-1518,2202,-1496,2202,-1496,2258]],["Piazza Don Andrea Gallo","pedestrian",0,[5102,348,5057,544,4975,526,4906,514,4922,304,5102,348]],["Vico del Piombo","steps",0,[4127,1250,4068,1253]],["Vico del Piombo","steps",0,[4057,1108,4140,1089,4213,1094]],["Vico del Piombo","footway",0,[4068,1253,4057,1108]],["Salita della Rondinella","steps",0,[3963,732,3918,765,3832,889,3748,1032,3721,1134,3748,1255,3654,1249,3651,1153,3590,1161,3577,1230,3560,1280,3489,1284,3473,1331]],["Vico alla Casa di Mazzini","footway",0,[4056,849,4097,829,4418,769]],["Salita dei Molini","footway",0,[3748,1255,3801,1347]],["Vico Ombroso","footway",0,[4975,526,4974,706]],["Salita dei Molini","steps",0,[3801,1347,3991,1380,4149,1385,4131,1270,4127,1250]],["Salita di Santa Caterina","pedestrian",0,[-1315,-316,-1471,-358,-1768,-428,-2044,-384]],["Vico della Luna","footway",0,[841,-1314,946,-1187]],["Via della Maddalena","pedestrian",0,[549,-777,725,-865,753,-892]],["Vico del Pepe","footway",0,[1200,-1329,946,-1187]],["","footway",0,[3344,-1192,3154,-1138,3133,-1140]],["Spianata di Castelletto","residential",0,[2112,2310,2115,2441,2097,2507,2080,2562,2037,2646,2030,2690]],["Spianata di Castelletto","residential",0,[1955,1810,2045,2096,2112,2310]],["Piazza del Portello","residential",0,[842,727,695,691,566,672,385,614,366,591,347,586,288,570,231,514]],["Via Caffaro","tertiary",0,[344,880,349,894,416,1216,427,1269,476,1512,485,1560,614,2205,624,2254,629,2276,636,2307,698,2584,705,2611,715,2666,764,2914,773,2955,843,3304,845,3314,930,3688,1003,4011,1070,4330,1076,4357,1080,4378,1089,4419,1147,4694,1212,5006,1218,5033,1275,5301,1279,5327,1295,5396,1299,5415]],["Via al Ponte Calvi","pedestrian",0,[4669,-214,4876,-273,4981,-381,5167,-614,5199,-655,5232,-697]],["Archivolto di Nostra Signora della Guardia","footway",1,[3796,-419,3772,-420,3672,-438]],["Salita San Siro","footway",0,[4506,-3,4462,10,4422,34,4328,61,4184,19]],["Vico di Santa Maria degli Angeli","footway",0,[2886,-283,2865,-285,2626,-328]],["Via della Maddalena","pedestrian",0,[3149,-665,3254,-671,3453,-686,3593,-698,3764,-724]],["Via Giuseppe Garibaldi","pedestrian",0,[2573,3,2561,-5,2234,-4,1942,-4,1744,-4,1545,-3,1283,-2]],["Salita della Torretta","footway",0,[1463,1620,1411,1624,1527,2021,1596,2230,1598,2244,1590,2252,1469,2293]],["Salita della Torretta","footway",0,[1858,1505,1850,1452,1850,1447,1845,1441,1838,1440,1504,1540,1463,1552,1454,1557,1452,1566,1463,1620,1642,2245,1654,2287,1757,2363]],["Via Gaetano Colombo","residential",0,[2403,2219,2337,2005,2270,1770,2254,1718]],["Salita dei Molini","steps",0,[4127,1250,4224,1245,4278,1255]],["","footway",0,[-668,-682,-647,-1073,-613,-1704,-600,-1913,-595,-2038,-591,-2144,-578,-2409,-576,-2517,-575,-2598,-490,-2941,-479,-3098,-477,-3113]],["Piazza del Portello","residential",0,[191,848,235,787,253,761]],["Piazza del Portello","secondary",0,[925,742,886,735,842,727]],["Piazza del Portello","secondary",0,[785,723,581,712,330,743,253,761]],["Piazza Fontane Marose","unclassified",0,[-100,7,-18,-2]],["Piazza della Meridiana","pedestrian",0,[3173,233,3205,163,3134,128,2948,67,2844,41,2662,2,2599,-1,2573,3,2565,89,2574,90,2615,93,2610,154,2606,184,2991,182,3074,179,3131,251,3137,279,3173,233]],["Salita di San Francesco","footway",0,[2729,687,2567,693,2562,313]],["Piazza della Meridiana","pedestrian",0,[2610,154,2615,93,2574,90]],["Piazza del Ferro","pedestrian",0,[628,-598,604,-567,574,-551,381,-517,325,-434,281,-467,251,-407,281,-394,288,-394,329,-393,329,-420,546,-417,546,-390,584,-390,604,-372,621,-373,625,-483,708,-490,705,-535,647,-623,628,-598]],["Spianata di Castelletto","residential",0,[2403,2219,2112,2310]],["Via Luccoli","footway",0,[-265,-681,-171,-793,-161,-804,-4,-982,29,-1028,87,-1096,193,-1193,270,-1257,410,-1376,577,-1532,690,-1629,814,-1708,843,-1721,1035,-1806,1063,-1820,1069,-1811,1157,-1862,1151,-1870,1274,-1934]],["","footway",0,[-1722,1416,-1688,1472,-1659,1526,-1647,1602,-1654,1610]],["","footway",0,[-1213,855,-1172,825,-1119,792,-975,852,-720,1006,-825,1198,-855,1326,-907,1485]],["","footway",0,[-1543,1202,-1562,1142,-1526,1071,-1472,1074,-1418,1087,-1379,1008,-1329,1005,-1317,987,-1286,940,-1260,878,-1213,855]],["Piazzetta Chighizola","pedestrian",0,[270,-1257,142,-1363,74,-1264,193,-1193,270,-1257]],["Salita Pallavicini","footway",0,[-427,-1568,-195,-1448,-81,-1386,74,-1264,193,-1193]],["Via Venticinque Aprile","residential",0,[-704,-682,-635,-1893,-627,-2039,-622,-2119]],["","footway",0,[1570,1578,1540,1483]],["","footway",0,[1540,1483,1519,1418]],["","footway",0,[2270,1770,2337,1750]],["Salita di San Gerolamo","steps",0,[781,1314,711,1193,657,1192]],["","footway",0,[2383,1739,2455,1723]],["","footway",0,[2337,1750,2383,1739]],["Salita di San Gerolamo","residential",0,[1469,2293,1645,2819,1707,2952]],["Salita dell'Oro","footway",0,[4154,993,4698,916]],["Vico della Madonna","footway",0,[5126,-279,4994,96]],["Vico di San Marcellino","footway",0,[5190,48,5284,-214,5126,-279,4981,-381]],["Vico delle Fasciuole","footway",0,[3672,-438,3616,-439,3538,-442,3223,-462,3153,-471,3128,-475]],["Vico Usodimare","footway",0,[514,-965,474,-1001,395,-1054,531,-1193,705,-1359,890,-1513,919,-1538]],["Vico della Speranza","footway",0,[518,-851,400,-808,275,-766]],["Vico dell'Orto","footway",1,[4244,313,4244,322,4254,422]],["Vico chiuso del Leone","footway",1,[4335,93,4366,218,4386,433]],["Piazza delle Fontane Marose","residential",0,[-57,192,-83,74,-100,7,-616,-503,-684,-588,-706,-656]],["Vico dell'Orto","steps",0,[4210,173,4168,211]],["Vico dell'Orto","footway",0,[4168,211,4096,229,3948,216,3862,208]],["","footway",0,[-1771,1252,-1769,1180,-1782,1113,-1784,1063,-1779,1023,-1744,966,-1690,931,-1619,937,-1539,972,-1478,1007,-1435,974,-1407,929,-1395,870,-1404,844,-1413,815,-1457,773,-1526,713,-1590,665,-1638,649,-1669,660,-1670,698,-1644,736,-1609,762,-1573,804,-1569,834,-1596,845,-1649,823,-1686,794,-1731,771,-1761,778,-1803,805,-1829,834]],["Scalinata di San Gerolamo","steps",0,[657,1192,533,1220]],["Via della Concezione","footway",0,[2567,693,2545,755]],["Via Interiano","residential",0,[231,514,170,458,2,314,-20,291,-37,260,-48,226,-57,192]],["","footway",0,[-825,1198,-931,1158,-961,1163,-998,1190,-1017,1212,-1023,1257,-997,1301,-964,1350,-977,1379,-1006,1380,-1038,1358,-1078,1304,-1170,1242,-1215,1234]],["","footway",0,[-1145,1146,-1134,1103,-1141,1076,-1183,1051,-1233,1024,-1229,989,-1171,1004,-1098,1042,-1036,1080,-994,1110,-931,1158]],["Piazza Caricamento","unclassified",0,[4324,-1741,4319,-1723,4323,-1696,4335,-1643,4353,-1599,4373,-1552,4391,-1509,4426,-1438,4511,-1326,4683,-1123,4790,-1012,4888,-932,5100,-790,5232,-697]],["Piazza del Portello","secondary",0,[842,727,785,723]],["Piazza del Portello","residential",0,[253,761,270,732,279,705,282,681,284,644,276,611,264,576,231,514]],["Vico Lavagna","footway",0,[1745,-1157,1698,-1167,1626,-1205,1531,-1293,1525,-1299,1320,-1504,1154,-1666,1035,-1806]],["Viale Padre Santo","unclassified",0,[-1628,1656,-1677,1736,-1744,1852,-1867,2065,-1903,2130]],["Salita dell'Acquedotto","footway",0,[3399,1327,3410,1307,3388,1227]],["Salita di Portafico","footway",0,[-1180,-1254,-851,-1143]],["Vico Inferiore di Testadoro","footway",0,[-500,-795,-265,-681]],["Salita di San Nicolosio","footway",0,[3334,2168,3445,2228,3497,2255,3535,2276]],["Vico Inferiore del Portello","pedestrian",0,[281,-394,277,-374,280,0]],["Vico del Duca","footway",1,[1747,-163,1747,-97]],["","footway",0,[409,-449,381,-517]],["Piazza del Ferro","pedestrian",0,[604,-372,591,-505]],["Salita Dinegro","steps",0,[-1337,172,-1412,187,-1485,210,-1438,412,-1683,533]],["Vico Cicala","footway",1,[4411,-1201,4432,-1244]],["Vico Morchi","footway",0,[3803,-1042,3805,-1044,3862,-1121,3921,-1205,3956,-1245,4074,-1335,4131,-1386,4229,-1461,4255,-1478,4284,-1497]],["Vico Morchi","footway",1,[3703,-979,3803,-1042]],["Via del Campo","pedestrian",0,[6342,505,6277,464,6082,411,5814,324,5566,248,5553,245,5491,228,5404,208,5401,207,5285,173,5202,147,5152,131,4994,96,4827,71,4669,44,4506,-3]],["","footway",0,[-907,1485,-987,1564,-1020,1595,-1105,1676,-1311,1871]],["Salita dell'Acquedotto","footway",0,[3388,1227,3359,1146,3327,1054,3306,1032]],["Salita di San Francesco","steps",0,[2562,313,2574,90]],["Via della Concezione","footway",0,[2543,807,2542,922,1899,1040]],["Vico chiuso dell'Acquidotto","footway",0,[3193,1192,3189,1078,3190,1068]],["","steps",0,[1504,1540,1492,1505,1568,1482,1586,1464,1591,1424,1577,1377,1567,1369,1524,1360,1453,1383,1442,1360,1518,1339,1556,1346,1598,1366,1623,1400,1665,1413]],["","steps",0,[1453,1383,1352,1459]],["Salita di San Nicolosio","pedestrian",0,[3535,2276,3497,2255,3445,2228,3411,2255,3374,2312,3364,2308,3348,2392,3345,2400,3398,2405,3421,2408,3449,2404,3486,2344,3526,2289,3535,2276]],["","footway",0,[1216,1533,1274,1631,1308,1630,1411,1624]],["Via di Vallechiara","pedestrian",0,[4824,2329,4777,2221,4531,1810,4497,1765,4487,1751,4444,1642]],["Galleria Giuseppe Garibaldi","secondary",1,[925,742,1150,803,2504,1168,2735,1227,2992,1297,3537,1445]],["Vico Salvaghi","steps",0,[1606,-945,1619,-1001]],["Via San Sebastiano","pedestrian",0,[-1137,-1496,-1156,-1509,-1345,-1300,-1181,-1245,-1180,-1254,-1165,-1347,-1151,-1438,-1137,-1496]],["Via San Sebastiano","footway",0,[-1345,-1300,-1408,-1225]],["","footway",0,[4934,2419,4919,2417,4906,2410,4896,2401,4887,2389,4827,2222]],["Spianata di Castelletto","residential",0,[1890,1612,1955,1810]],["","steps",0,[2349,1654,2288,1559,2285,1556,2283,1555]],["","footway",0,[-1517,1428,-1512,1465,-1493,1536,-1464,1597,-1472,1641,-1457,1679,-1329,1804,-1310,1835,-1311,1871]],["","footway",0,[-1478,1007,-1524,1015,-1599,1006,-1659,1023,-1682,1064,-1671,1103,-1637,1127,-1612,1154,-1607,1182,-1621,1196,-1635,1212,-1626,1240,-1597,1258]],["","steps",0,[-654,1062,-613,1095]],["","footway",0,[-907,1485,-595,1181,-613,1095]],["","footway",0,[-1213,855,-1188,874,-1146,870]],["","footway",0,[-720,1006,-697,1052,-654,1062]],["","footway",0,[-1311,1871,-1329,1889,-1336,1897]],["","footway",0,[-1371,1467,-1399,1472,-1430,1468,-1464,1442,-1487,1400,-1502,1383,-1549,1379,-1623,1401,-1660,1430,-1688,1472]],["","pedestrian",0,[-1143,1605,-1119,1594,-1109,1561,-1118,1532,-1138,1505,-1167,1490,-1195,1497,-1215,1511,-1218,1548,-1200,1588,-1176,1606,-1143,1605]],["","footway",0,[-987,1564,-1057,1476,-1099,1443,-1159,1426,-1208,1436,-1237,1451,-1264,1465,-1310,1478,-1371,1467,-1427,1420,-1464,1372,-1513,1341,-1542,1300,-1574,1268,-1597,1258]],["","footway",0,[-1513,1341,-1518,1361]],["","footway",0,[-1518,1361,-1517,1428]],["","footway",0,[-1109,1561,-1059,1569,-1020,1595]],["","footway",0,[-1431,1596,-1377,1573,-1282,1553,-1218,1548]],["","footway",0,[-1404,844,-1381,839,-1352,858,-1332,908,-1317,987]],["","footway",0,[-1464,1597,-1431,1596,-1381,1629,-1322,1663,-1271,1686,-1209,1692,-1168,1691,-1105,1676]],["Vico Stella","pedestrian",0,[-37,-284,-8,-245,-7,-174,-4,-78,-23,-86,-127,-199,-37,-284]],["Piazza dei Cappuccini","unclassified",0,[-1931,2215,-1888,2188,-1862,2183,-1774,2192,-1676,2188,-1540,2182,-1503,2168,-1461,2141]],["Piazza della Maddalena","pedestrian",0,[788,-946,947,-565,939,-559,905,-542,851,-663,829,-705,725,-865,788,-946]],["Via della Maddalena","pedestrian",0,[753,-892,788,-946,846,-1009,1001,-1075,1085,-1103,1141,-1115,1205,-1110,1248,-1094,1311,-1075,1619,-1001,1713,-969,1779,-950,1935,-913,2054,-881,2121,-863,2214,-838,2299,-815,2339,-803,2578,-738,2670,-723,2910,-671,3017,-662,3149,-665]],["Via Giuseppe Garibaldi","pedestrian",0,[1283,-2,1201,-3,983,-2,947,-2,601,-1,280,0,0,0]],["Salita delle Battistine","pedestrian",0,[-197,950,-254,995]],["","platform",0,[549,687,324,720,294,728,302,643,300,610,339,624,549,687]],["Largo della Zecca","secondary",0,[4343,1579,4460,1570,4573,1564,4694,1560]],["","footway",0,[2891,1173,2968,1267]],["Piazza del Portello","secondary",0,[-204,884,-70,887,-13,881,81,870,191,848]],["Spianata di Castelletto","residential",0,[2112,2310,1773,2413]],["Vico dell'Agnello","footway",0,[3838,-530,4042,-585]],["","footway",0,[-2206,-563,-1938,-873,-1650,-1206,-1367,-1534,-1096,-1845,-1070,-1880,-881,-2110,-864,-2123,-839,-2125,-785,-2120,-740,-2108,-709,-2087,-686,-2069,-673,-2054,-668,-2036,-698,-1523,-709,-1325,-722,-1101,-738,-901,-752,-692]],["Via Roma","service",0,[-1535,-959,-1753,-711,-1852,-797]],["Via Agostino Bertani","tertiary",0,[-1068,3073,-1064,2778,-1066,2740,-1075,2698,-1186,2385,-1286,2118]],["","footway",0,[-1336,1897,-1364,1930,-1379,1948]],["","service",0,[3641,1959,3531,1908,3518,1908,3509,1919,3465,1987]],["Salita di San Nicolosio","footway",0,[3465,1987,3334,2168]],["","steps",0,[3235,2249,3209,2320]],["Salita di San Nicolosio","steps",0,[3535,2276,3613,2323,3645,2360,3691,2418]],["","footway",0,[307,900,349,894,390,886]],["","footway",0,[1236,5336,1231,5311,1175,5042,1169,5014,1104,4703,1047,4429,1038,4387,1028,4340,961,4020,893,3696,815,3320,813,3310,740,2961,604,2314,593,2261,583,2211,448,1568,438,1520,312,917,307,900,296,897,183,913]],["","footway",0,[1313,5320,1308,5295,1252,5026,1246,4999,1181,4687,1123,4412,1110,4349,1038,4003,893,3312,890,3296,817,2946,808,2904,800,2865,777,2757,765,2700,757,2658,745,2603,675,2268,660,2195,515,1503,465,1261,460,1236,454,1208,390,904]],["Scalinata Lercari","steps",0,[1018,2232,972,2241]],["Scalinata Lercari","footway",0,[972,2241,922,2251,902,2228]],["Via Caffaro","service",0,[624,2254,593,2261,585,2263,469,2290]],["Via Caffaro","service",0,[636,2307,604,2314,598,2315,479,2342]],["","service",0,[322,1593,424,1573,433,1571,448,1568,485,1560]],["","footway",0,[583,2211,614,2205,660,2195]],["","footway",0,[515,1503,476,1512,438,1520]],["","service",0,[630,1225,488,1256,465,1261,427,1269]],["","footway",0,[611,1172,454,1208,416,1216]],["Scalinata di San Gerolamo","footway",0,[533,1220,460,1236]],["","footway",0,[119,920,20,938,-95,951,-166,952,-197,950,-223,940]],["","footway",0,[183,913,153,918,119,920]],["","footway",1,[15,958,-7,1012,-31,1013,-39,1042,-23,1049,-59,1135]],["","footway",0,[20,938,15,958]],["Via Martin Piaggio","tertiary",0,[-1628,1656,-2034,1317]],["","footway",0,[-1461,2141,-1486,2083,-1520,2006]],["","footway",0,[-1520,2006,-1599,1966,-1666,1936,-1744,1852]],["","footway",0,[-1676,2188,-1642,2099,-1580,2039,-1520,2006,-1443,2012,-1430,2010,-1420,2002,-1379,1948]],["","footway",0,[-668,-682,-704,-682]],["","footway",0,[-3,43,-83,74,-181,111]],["","footway",0,[271,500,202,437,-7,262,-3,43,0,0]],["","footway",0,[-181,111,-87,209,-75,283,132,475,189,528,239,646,238,668,219,690,56,794,28,807,-14,817,-84,833,-169,840,-226,839]],["","footway",0,[-752,-692,-753,-679,-755,-662]],["Vico dei Parmigiani","steps",0,[-752,-692,-1232,-847]],["Vico Stella","footway",0,[-45,-397,-291,-649]],["Vico Mallone","footway",0,[2361,-1132,2356,-1105,2355,-1068]],["Vico Mallone","footway",0,[2503,-1242,2488,-1242,2463,-1242]],["Via ai quattro canti di San Francesco","footway",0,[2647,-519,2670,-723]],["Vico Brignole","footway",0,[2510,-176,2224,-182]],["Vico Brignole","footway",1,[2572,-169,2510,-176]],["Vico Boccanegra","footway",0,[2216,-338,2215,-372]],["Vico Boccanegra","footway",1,[2218,-209,2216,-338]],["","footway",0,[357,543,347,586,339,624]],["","footway",0,[271,500,304,528,357,543,570,558]],["Vico Boccanegra","footway",1,[2231,-45,2228,-87]],["Vico Boccanegra","footway",0,[2234,-4,2231,-45]],["Vico del Duca","footway",0,[1747,-97,1744,-4]],["","service",0,[170,458,132,475,85,496,-103,575]],["","footway",0,[239,646,284,644,302,643]],["","footway",0,[570,558,599,640,831,642,927,667,951,669]],["Vico Pinelli","footway",1,[4173,-1168,4164,-1160]],["Via di Sottoripa","footway",0,[4637,-1032,4626,-1043,4613,-1059]],["Vico della Tartaruga","footway",1,[3091,-1044,3017,-1035]],["Archivolto di Nostra Signora della Guardia","footway",0,[3851,-429,3796,-419]],["Vico Mallone","footway",0,[2064,-928,2054,-881]],["Vico Mallone","footway",0,[2356,-1105,2316,-1110]],["","pedestrian",0,[3945,224,3948,216,4033,-11,4074,-121,4025,-160,3993,-186,3984,-171,3842,213,3859,216,3945,224]],["Salita San Siro","steps",0,[4184,19,4033,-11,3968,-25]],["","footway",0,[385,872,352,796,330,743,324,720]],["","footway",0,[-1336,1897,-1654,1610,-2149,1164,-2129,1131,-1935,801,-1920,774,-1776,528]],["Viale Giuseppe Alberto Bottaro","footway",0,[175,2345,159,2351]],["","service",0,[-1186,2385,-1135,2354,-1046,2327,-986,2329,-919,2356,-862,2388,-863,2520]],["","service",0,[-862,2388,-841,2374,-823,2244,-805,2211]],["","footway",0,[5199,-655,5323,-553,5611,-308,5762,-180,5984,7,6187,170,6443,382,6464,412,6471,428,6468,462,6418,564,6307,790,6227,957,6182,1055,6168,1131,6166,1140,6160,1169,6093,1491,6080,1517,6057,1526,5606,1512,5540,1508,5351,1489,4845,1491]],["","footway",0,[4482,1630,4477,1615,4472,1603,4460,1570,4433,1498]],["","footway",0,[4714,1620,4678,1620,4667,1620,4585,1620,4482,1630]],["","footway",0,[4262,1714,4262,1582,4266,1500]],["","footway",0,[4409,1498,4350,1499]],["","footway",0,[4262,1714,4203,1707,3711,1563,3518,1522]],["","footway",0,[4266,1500,4081,1499,3842,1452,3566,1364]],["","footway",0,[4785,1491,4433,1498,4409,1498]],["","footway",0,[5118,1630,5118,1623,4880,1622,4714,1620,4531,1810]],["","footway",0,[4845,1491,4812,1491,4785,1491]],["","pedestrian",0,[-1322,1320,-1472,1214,-1443,1170,-1419,1133,-1377,1095,-1299,1117,-1215,1234,-1220,1258,-1196,1284,-1140,1295,-1132,1320,-1144,1344,-1164,1351,-1322,1320]],["","footway",0,[-1377,1095,-1274,1099,-1224,1136,-1181,1156,-1145,1146]],["","steps",0,[-1322,1320,-1470,1291,-1515,1246,-1543,1202]],["Via Garibaldi","pedestrian",0,[1201,-3,1200,55]],["Vico dietro il Coro delle Vigne","footway",0,[1931,-1101,1945,-1011,1935,-913]],["","footway",0,[4482,1630,4444,1642,4370,1679,4336,1696,4318,1706,4286,1713]],["Vico Saturno","footway",0,[4669,-214,4665,-236]],["Vico chiuso del Leone","footway",0,[4328,61,4333,82,4335,93]],["Vico dell'Orto","footway",0,[4254,422,4255,433]],["Vico dell'Orto","footway",0,[4210,173,4221,196,4240,272,4244,313]],["","footway",0,[-467,2347,-539,2219,-574,2139,-571,2031,-532,1513]],["","pedestrian",0,[126,2376,123,2365,117,2349,102,2355,105,2317,-78,2256,-88,2279,-65,2358,-34,2371,17,2391,25,2406,30,2416,126,2376]],["","steps",0,[-1472,1074,-1494,1087,-1497,1095,-1494,1112,-1480,1125,-1480,1132,-1489,1137,-1500,1131,-1510,1129,-1519,1134,-1520,1147,-1513,1157,-1491,1173]],["Discesa San Nicolosio","residential",0,[3179,1741,3206,1651,3253,1591]],["","service",0,[3894,2115,3918,2078,3941,2042,3961,2034]],["","footway",0,[3941,2042,4053,1877,4080,1838]],["","footway",0,[4080,1838,4086,1826,4084,1814,4078,1800,4068,1788,4060,1782,4048,1772,4042,1769]],["","steps",0,[4042,1769,4007,1747,4027,1702]],["","steps",0,[3334,2168,3274,2260]],["","steps",0,[3274,2260,3235,2249]],["Via Edilio Raggio","residential",0,[3674,1998,3720,2033,3847,2104,3894,2115,3951,2127,4193,2184,4219,2203]],["","service",0,[3961,2034,3986,2028,4001,2035]],["Salita superiore della Rondinella","residential",0,[3253,1591,3129,1629,3035,1699,2935,1781]],["","service",0,[3531,1908,3330,1795]],["Discesa San Nicolosio","pedestrian",0,[3220,2323,3209,2320,3170,2316,3155,2314,3136,2311,3134,2375,3154,2378,3229,2392,3235,2379,3242,2364,3254,2338,3220,2323]],["","footway",0,[3497,2255,3398,2405]],["","steps",0,[3209,2320,3195,2373]],["Discesa San Nicolosio","residential",0,[3154,2367,3155,2314]],["Piazza della Meridiana","pedestrian",0,[3173,233,3044,136,2839,74,2581,22,2573,3]],["Piazza della Meridiana","pedestrian",0,[2574,90,2581,22]],["Piazza di Santa Maria degli Angeli","footway",0,[2886,-283,2897,-279,3088,-240]],["","footway",0,[2254,1718,2250,1706,2211,1578,2181,1474,1858,1505,1570,1578,1519,1594,1557,1723]],["","footway",0,[2283,1555,2211,1578]],["","footway",0,[1890,1612,1858,1505]],["","footway",0,[324,720,332,646,339,624]],["","footway",0,[302,643,332,646]],["","footway",0,[671,911,565,836]],["Salita superiore della Rondinella","residential",0,[2935,1781,2806,1955]],["Salita superiore della Rondinella","residential",0,[2806,1955,2332,2598]],["Salita Inferiore Sant'Anna","residential",0,[141,1168,213,1346]],["Largo della Zecca","pedestrian",0,[4676,1611,4582,1606,4513,1611,4477,1615,4459,1618,4416,1637,4368,1671,4336,1696,4318,1706,4306,1718,4292,1741,4283,1766,4198,1797,4180,1828,4174,1851,4182,1872,4466,1769,4497,1765,4512,1763,4527,1759,4496,1660,4496,1654,4502,1650,4576,1634,4678,1620,4676,1611]],["","footway",0,[-539,-288,-551,-302,-657,-415,-713,-468,-755,-662]],["","footway",0,[-870,-248,-653,-209,-551,-302]],["","footway",0,[-866,-475,-657,-415]],["","footway",0,[-1274,-499,-1315,-316]],["Via Edilio Raggio","residential",0,[4219,2203,4233,2226,4545,3017]],["","footway",0,[-539,-288,-181,111]],["Salita di Santa Caterina","pedestrian",0,[-870,-248,-1315,-316]],["Via Cesare Crosa di Vergagni","footway",0,[1557,1723,1608,1899,1611,1910]],["Via San Sebastiano","pedestrian",0,[-1137,-1496,-1151,-1438,-1165,-1347,-1180,-1254,-1181,-1245]],["Piazza dei Cappuccini","unclassified",0,[-1318,2028,-1412,2102,-1461,2141]],["Piazza dei Cappuccini","unclassified",0,[-1461,2141,-1384,2140,-1286,2118]],["","steps",0,[-1597,1258,-1636,1316,-1683,1358]],["","pedestrian",0,[4073,1750,4060,1782,4044,1821,4063,1835,4047,1861,4053,1877,4064,1912,4091,1873,4097,1863,4123,1873,4144,1842,4153,1820,4156,1796,4145,1768,4130,1762,4073,1750]],["Piazza Inferiore di Pellicceria","footway",0,[3507,-902,3439,-887,3406,-877]],["Piazza Inferiore di Pellicceria","footway",0,[3398,-1009,3373,-999]],["Vico di Pellicceria","footway",0,[3406,-877,3213,-852]],["Piazza Inferiore di Pellicceria","footway",0,[3444,-874,3439,-887,3398,-1009,3393,-1025,3344,-1192]],["","footway",0,[390,904,390,886,385,872,497,841,565,836,797,818,850,814,913,815]],["Via Carlo Targa","unclassified",0,[4160,1882,4164,1899,4591,2979,4637,2996,4858,2934]],["Largo della Zecca","unclassified",0,[4286,1713,4272,1725,4260,1733,4248,1742,4234,1754,4213,1769]],["","footway",0,[4286,1713,4277,1714]],["","footway",0,[4277,1714,4262,1714]],["","footway",0,[4307,1500,4266,1500]],["","footway",0,[4350,1499,4307,1500]],["Via Cairoli","pedestrian",0,[4343,1579,4350,1499]],["Via Giuseppe Garibaldi","pedestrian",0,[0,0,-18,-2]],["Vico Stella","pedestrian",0,[0,0,-3,-44]],["","footway",0,[-3,-44,-412,-486,-606,-618,-670,-661,-668,-682]],["","footway",0,[-704,-682,-753,-679]],["Via Venticinque Aprile","residential",0,[-706,-656,-704,-682]],["Piazza del Portello","secondary",0,[253,761,191,773,78,804,-61,839,-204,884]],["","service",0,[548,624,395,578,366,591]]];var we=(r,t,e)=>{let n=ce((r-t)/(e-t));return n*n*(3-2*n)},ji=r=>r<92.4?93:r<97?Et(93,65,we(r,92.4,97)):r<250?67:r<352?67+(r-250)*.74:143+75*we(r,354,366),Pt=(r,t)=>{let e=-5*we(r,325,425);e+=4*we(t,Et(16,30,we(r,0,20)),52)*(1-we(r,262,300)),e-=6*we(-t,36,95)*we(r,5,45);let n=t-ji(r);return n>0&&(e+=52*(1-Math.exp(-n/(r<90?40:r<250?60:46)))),r<-22&&t>38&&(e+=24*we(-r,24,85)*we(t,40,84)*(1-we(t-ji(r),0,40))),e},fr=[{p:[[2,5],[-9,6],[-12,24],[-62,-24],[-64,-13],[-84,-23],[-88,-48],[-79,-66],[-62,-67],[-58,-60],[-40,-52],[-38,-48],[-20,-28],[-12,-18],[-2,-27],[2,-27]]},{a:6.69,p:[[-10,6],[2,5],[4,26],[29,50],[60,55],[62,62],[92,66],[92,80],[62,84],[44,91],[14,91],[-20,92],[-20,83],[0,80],[23,69],[15,50],[1,37],[-13,27]]},{p:[[26.3,4],[29.2,4],[29.4,54],[26.2,50]],a:6.69},{p:[[255,-34],[259.5,-34],[259,-3],[300,2],[312,8],[320,19],[316,30],[311,18],[258,20],[258,46],[254.9,46]]},{a:6.42,p:[[311,8],[320,18],[335,26],[384,44],[392,62],[412,80],[424,112],[436,126],[438,138],[470,141],[470,160],[438,162],[434,172],[412,174],[352,154],[354,139],[405,138],[426,142],[420,124],[406,98],[394,80],[366,56],[316,29]]}],ur=(r,t,e)=>{let n=!1;for(let i=0,s=e.length-1;i<e.length;s=i++){let a=e[i],h=e[s];a[1]>t!=h[1]>t&&r<(h[0]-a[0])*(t-a[1])/(h[1]-a[1])+a[0]&&(n=!n)}return n};var mt=U.stone,Jt=U.plaster,Xt="#ddd6c8",sa="#565b5e",Gl=[[-20,-12],[-45,-38],[-72,-55],[-74,-32],[1,0],[-5,16],[10,38],[30,58],[60,60],[85,70],[10,84],[-15,87],[258,1],[275,9],[300,10],[319,22],[345,33],[378,55],[404,92],[424,130],[398,146],[440,152],[460,150],[426,168]],ra=["#c9a468","#b9876a","#cfc0a0","#c48f5a","#b8a890","#d2b47a","#a87a62","#c2b08c","#bfa27a"],aa=["#d9a860","#c9835a","#e0c48a","#b9684a","#d8b690","#c89a52","#e2d0a4","#c47a5e"],Hl=["#40543f","#4a5a4a","#38483c","#5a6450"],Wl=r=>{let t=[];for(let e=0;e<r.length;e+=2)t.push([r[e]/10,r[e+1]/10]);return t},Xl=[["",5,0,[[313,13],[322,19],[336,27],[330,38],[317,30]],6.41],["",5,0,[[338,28],[358,35],[352,47],[331,38]],6.4],["",4,0,[[360,36],[382,45],[390,62],[372,56],[355,48]],6.415],["",5,0,[[390,64],[408,80],[414,98],[404,92],[388,76]],6.4],["",4,0,[[414,100],[424,124],[418,122],[406,98]],6.41],["gate",3,0,[[-10.5,22.5],[2,22.5],[2,30],[-9,30]],6.685],["",4,0,[[-7,30],[3,31],[14,47],[4,44]],6.68]].map(r=>[r[0],r[1],r[2],r[3].slice().reverse(),r[4]]),Pe=[...ia.map((r,t)=>{let e=Wl(r[3]),n=e.length,i=e.reduce((m,S)=>m+S[0],0)/n,s=e.reduce((m,S)=>m+S[1],0)/n,a=G(t,3),h=-9,u=99,l=r[0];return i<345&&i>-60&&s>91&&!l&&(h=a<.1?-9:6.7+.012*a),s>60&&s<92&&i>-45&&i<30&&(h=6.7),i<-22&&s>60&&(h=6.705),/Albini/.test(l)&&(h=7.93),/Galliera/.test(l)&&(h=6.7),/Scuola/.test(l)&&(h=7.3),/Ascensore/.test(l)&&(h=7.28),i>345&&i<388&&s>115&&s<176&&(h=7.2),i>388&&s>175&&s<222&&!l&&i<430&&(h=6.7),{i:t,nm:l,L:r[1],h:r[2],r:e,x:i,z:s,b:h,d:u}}),...Xl.map((r,t)=>({i:500+t,nm:r[0],L:r[1],h:0,r:r[3],x:r[3][0][0],z:r[3][0][1],b:-9,d:r[4]})),{i:520,nm:"",L:4,h:0,r:[[346,130],[366,134],[372,150],[352,168],[330,172]].reverse(),x:354,z:150,b:-9,d:7.19}];for(let r of Pe){let t=0,e=r.r;for(let a=0;a<e.length;a++){let h=e[a],u=e[(a+1)%e.length];t+=h[0]*u[1]-u[0]*h[1]}t>0&&e.reverse(),r.y=Math.min(...e.map(a=>Pt(...a)))-.3,r.x0=Math.min(...e.map(a=>a[0])),r.x1=Math.max(...e.map(a=>a[0])),r.z0=Math.min(...e.map(a=>a[1])),r.z1=Math.max(...e.map(a=>a[1]));let n=/^Palazzo/.test(r.nm),i=G(r.i,9),s=r.L||(n?4.5:r.z>93&&r.x<345?5+Math.round(i*2):4+Math.round(i*3));r.top=r.y+.3+(r.h?r.h*.72:/Chiesa|church/i.test(r.nm)?17:/Torre/.test(r.nm)?24:/Ascensore/.test(r.nm)?9:s<2?4.6:n?s*4.35+1.2:s*3.35+1.9),r.z>93&&r.x<345&&(r.top+=Math.min(6,(Math.max(...e.map(a=>Pt(...a)))-r.y)*.45)),r.pal=n}for(let r of Kt)for(let t of r.rooms)if(t.garden&&r.n!==7)for(let e of Pe){if(e.d<8||e.b>7.3)continue;let n=0;for(let i=t.r[0]+1;i<t.r[2]-.6;i+=1.5)for(let s=t.r[1]+1;s<t.r[3]-.6;s+=1.5)ur(r.up?r.X-i:r.X+i,r.up?r.Z+s:r.Z-s,e.r)&&n++;n>2&&(e.b=7.35,(globalThis.__late??=[]).push([r.n,e.i,e.nm,n]))}var oa=[[/Negrone/,{c:"#cf9f7c",tr:"#e6dcc6",base:"#b9ab98",ped:1,bal:[1,2],doors:2,at:6.44,old:{c:"#c4a67c",tr:"#b8ab92"}}],[/Nicolò Interiano/,{c:"#c8b394",tr:"#9aa2a4",base:"#a79f90",mural:1}],[/dei Marmi/,{c:"#cfcabf",stripe:1,tr:Xt}],[/Balestrino/,{c:"#a9a69c",tr:"#cbc6b8",base:"#96928a",giant:1,at:6.665,old:{c:"#c9a873",tr:"#b8ab92"}}],[/Gerolamo Grimaldi/,{c:"#e3cf92",tr:"#e6dcc2",base:"#c08a76",ped:1,sh:"#3f6048",crest:1,at:6.3,old:{c:"#d2bd8c",tr:"#c9bda2",base:"#a88a78"}}],[/Gio Carlo/,{c:"#d0a866",tr:"#dcd2ba",base:"#a59a86",ped:1,bal:[1]}],[/Galliera/,{c:"#d8b078",tr:"#e0d6c0"}],[/Lamba/,{c:"#b0543c",tr:"#e0d4b8",ped:1,base:"#a79a86"}],[/Albini/,{c:"#b8b4a8",slab:1}],[/Luciano/,{c:"#c98f62",tr:"#dccfb4",ped:1}],[/Dodero/,{c:"#cfa25e",tr:"#dccfb4"}],[/Bartolomeo Lomellini/,{c:"#b5694c",tr:"#dccfb4",ped:1}],[/Giacomo Lomellini/,{c:"#d5b27a",tr:"#dccfb4",ped:1}],[/Raggio/,{c:"#c9a070",tr:"#dccfb4",ped:1}]];function ca(r,t,e=null){let n=je(r),{A:i,K:s,B:a}=n,h=[];for(let o of Pe)for(let c=0;c<o.r.length;c++)h.push([o.r[c],o.r[(c+1)%o.r.length],o]);let u=new Map,l=(o,c)=>(o/12|0)*1e3+(c/12|0)+5e5;for(let o of h){let c=Math.ceil(Math.hypot(o[1][0]-o[0][0],o[1][1]-o[0][1])/6);for(let f=0;f<=c;f++){let g=l(Et(o[0][0],o[1][0],f/c)+200,Et(o[0][1],o[1][1],f/c)+200);u.has(g)||u.set(g,new Set),u.get(g).add(o)}}let m=(o,c,f,g)=>{let y=(v,w,p)=>(w[0]-v[0])*(p[1]-v[1])-(w[1]-v[1])*(p[0]-v[0]);return y(o,c,f)*y(o,c,g)<0&&y(f,g,o)*y(f,g,c)<0},S=(o,c,f)=>{let g=Math.ceil(Math.hypot(c[0]-o[0],c[1]-o[1])/6),y=new Set;for(let v=0;v<=g;v++)for(let w of u.get(l(Et(o[0],c[0],v/g)+200,Et(o[1],c[1],v/g)+200))??[])if(!(y.has(w)||w[2].d<9||w[2].b>7.1)&&(y.add(w),m(o,c,w[0],w[1])))return!1;return!0};Pe.forEach((o,c)=>{(e===null||c%2===e)&&A(o)});function A(o){if(Gr(o.b))return;let c=o.r,f=c.length,g=G(o.i,1),y=o.z>70&&o.x<345,v=oa.find(T=>T[0].test(o.nm))?.[1]??{},w=v.c??(y?aa:ra)[G(o.i,2)*(y?8:9)|0],p=o.top-o.y;if(r.when(o.b,o.d,o.b>6.5&&o.b<6.9?3:9),/Torre di/.test(o.nm)){d(o);return}for(let T=0;T<f;T++){let R=c[T],P=c[(T+1)%f],b=Math.hypot(P[0]-R[0],P[1]-R[1]);if(b<.4)continue;let D=(P[0]-R[0])/b,F=(P[1]-R[1])/b,B=-F,N=D,k=(R[0]+P[0])/2,z=(R[1]+P[1])/2,V=0;{let j=0;for(let O of[.2,.5,.8]){let q=Et(R[0],P[0],O)+B*.7,Q=Et(R[1],P[1],O)+N*.7;for(let W of Pe)if(W!==o&&q>W.x0&&q<W.x1&&Q>W.z0&&Q<W.z1&&W.b<=o.b+.02&&W.d>=o.d-.01&&ur(q,Q,W.r)){j++,V=V?Math.min(V,W.top-o.y):W.top-o.y;break}}j<3&&(V=0)}if(V>=p-.6)continue;let H=0,K=999;for(let j of Gl){let O=j[0]-k,q=j[1]-z,Q=Math.hypot(O,q);(O*B+q*N)/Q<.08||Q>150||Q<K&&(!(Q<60)||S([k+B*.4,z+N*.4],j,o))&&(K=Math.min(K,Q))}if(K<46?H=2:(K<120||y&&N<-.2)&&(H=1),!H&&!o.pal&&k>215&&k<300&&Math.abs(z)<60)for(let j of[[200,0],[222,0]]){let O=j[0]-k,q=j[1]-z;(O*B+q*N)/Math.hypot(O,q)>.15&&S([k+B*.4,z+N*.4],j,o)&&(H=1)}if(!o.pal&&!oa.some(j=>j[0].test(o.nm))&&b>20&&H&&!/^gate$|Scuola|Ascensore/.test(o.nm)){let j=Math.round(b/12.5),O=[0];for(let q=1;q<j;q++)O.push(b*(q+.28*(G(o.i,T,q)-.5))/j);O.push(b);for(let q=0;q<j;q++){let Q=O[q+1]-O[q],W=[R[0]+D*O[q],R[1]+F*O[q]],X=[R[0]+D*O[q+1],R[1]+F*O[q+1]],et={...o,i:o.i+1e3*(q+1)+T*37},tt=(y?aa:ra)[(G(o.i,2)*(y?8:9)+1+q*(1+(G(o.i,T,5)*3|0))|0)%(y?8:9)];r.face(W[0],o.y,W[1],D,-F,()=>{E(et,Q,p,V,{...v,c:q?tt:w},q?tt:w,H,G(et.i,1),T,W,X),q&&H===2&&r.rod([.02,Pt(...W)-o.y+.2,.1],[.02,p-.4,.1],.055,"#6a5a48",U.metal,6)})}continue}r.face(R[0],o.y,R[1],D,-F,()=>{v.at&&v.old?(r.when(o.b,v.at,3),E(o,b,p,V,{...v,ped:0,giant:0,crest:0,...v.old},v.old.c,H,g,T,R,P),r.when(v.at,o.d,3),E(o,b,p,V,v,w,H,g,T,R,P),r.when(o.b,o.d,o.b>6.5&&o.b<6.9?3:9)):E(o,b,p,V,v,w,H,g,T,R,P)})}C(o,p,v,w,g,y)}function I(o,c,f,g,y,v,w=16){let p=le(y*991|0);for(let T=0;T<w;T++){let R=p()*6.28,P=Math.sqrt(p())*.24*g,b=(.08+p()*.36)*g,D=(.16+.1*p())*g,F=p()*6.28,B=o+Math.cos(R)*P,N=c+b,k=f+Math.sin(R)*P*.7,z=Math.cos(F),V=Math.sin(F),H=(p()-.3)*.9,K=v&&p()<.4?v:["#3c4a26","#51602f","#2c3a20","#667038"][p()*4|0];r.quad([[B,N,k],[B+z*D*.5-V*D*.3,N+H*D*.5,k+V*D*.5+z*D*.3],[B+z*D,N+H*D*.7,k+V*D],[B+z*D*.5+V*D*.3,N+H*D*.5,k+V*D*.5-z*D*.3]],[z*.4,.8,.45],K,U.cloth,[.6,.9,1,.9],p(),0)}}function L([o,c,f,g],y,v){let w=(f-o)/2;for(let p of[-1,1]){let T=p<0?o-w/2-.03:f+w/2+.03,R=p*(.05+.1*G(o,p,v)),P={rot:[0,R,0],seed:v};a(T,(c+g)/2,.05,w,g-c,.04,y,U.slat,{...P,skip:"-z-y"});for(let b of[c+.05,(c+g)/2,g-.05])a(T,b,.075,w,.085,.02,y,U.wood,{...P,skip:"-z-x+x"});for(let b of[-1,1])a(T+b*(w/2-.03),(c+g)/2,.075,.06,g-c,.02,y,U.wood,{...P,aux:1,skip:"-z-x+x-y+y"})}}function M([o,c,f,g],y,v){let w={seed:G(o,c)};for(let p of[o-y/2,f+y/2])a(p,(c+g)/2,.018,y,g-c,.05,v,mt,{...w,skip:"-z-y+y"});a((o+f)/2,g+y/2,.024,f-o+2*y,y,.07,v,mt,{...w,skip:"-z"}),a((o+f)/2,c-.05,.07,f-o+2*y+.1,.1,.24,v,mt,{...w,skip:"-z",ao:[1,.5]})}if(e!==1)for(let o of Kt){if([7,9,10].includes(o.n)||!o.W)continue;let c=o.up?o.X-o.W:o.X,f=o.up?o.Z+(o.Dx??o.D)+.02:o.Z-o.D-.02,g=Math.round(o.W/3.7),y=["#40543f","#4a5a4a","#8b8f8c","#5a6450"][o.n%4],v=o.W,w=o.n===18?"#dcc7a2":"#cfc4ab";r.when((o.fb??o.b)+o.H/30+.1,99,3),r.at(o.up?c:c+o.W,0,f,o.up?0:2,()=>{let p=Pt(c+v/2,f+(o.up?2:-2));for(let T=0;T<g;T++)for(let[R,[P,b,D]]of[[2.1,1.7,1.1],[5.3,.9,1],[8.3,2.5,1.25],[12.4,1.5,1.15],[16,1.7,1.15],[19.5,1,1.1]].entries()){if(P+b>o.H-.7||P<p+.8&&R)continue;let F=v*(T+.5)/g,B=[F-D/2,P,F+D/2,P+b],N=G(T,R,o.n);N<.06||o.doors.some(k=>k.k===0&&k.a==="x"&&Math.abs(k.d-o.D)<1.3&&Math.abs(v-F-k.x)<(k.w+D)/2+.35&&P<k.h+.7)||(r.quad([[B[0],B[1],.015],[B[2],B[1],.015],[B[2],B[3],.015],[B[0],B[3],.015]],[0,0,1],N<.3&&R?y:"#111",N<.3&&R?U.slat:U.glass,[.85,.85,.45,.45],N,[-.5,.5,.5,-.5]),M(B,.14,w),R>1&&R!==5&&N>.3&&L(B,y,N))}for(let T of[6.6,11.8])T<o.H-3&&n.mould(0,v,T,0,[[.1,.06],[.08,.14]],w,{turn:0});n.mould(0,v,o.H-.4,0,[[.12,.1],[.12,.24],[.1,.4]],w,{turn:.3});for(let T of[.5,v-.5])r.rod([T,p,.1],[T,o.H-.4,.1],.06,"#6a5a48",U.metal,6)})}function E(o,c,f,g,y,v,w,p,T,R,P){let b=Pt(...R)-o.y,D=Pt(...P)-o.y,F=Y=>Et(b,D,Y/c),B=Math.max(b,D),N=o.pal,k=y.tr??(G(o.i,4)<.5?"#c4bba6":"#d8cdb4"),z=N?5:3.6+.7*G(o.i,21),V=f-B,H=Math.max(0,Math.round((V-z-.5)/(N?4.7:3.05+.55*G(o.i,22)))),K=N?0:G(o.i,23)*5|0,j=N?1.3:.84+.3*G(o.i,24),O=H?(V-z-.6)/H:0,q=N?4.1:3+.4*p,Q=c<2.2?0:Math.max(1,Math.round((c-.6)/q)),W=Y=>.3+(c-.6)*(Y+.5)/Q,X=r.cur.slice(),et=w===2,tt=et&&!N&&c>4,rt=[],ot=[];if(/^gate$/.test(o.nm)&&c>8&&P[1]<28&&R[1]<28){_(c,f,v);return}let vt=y.sh??Hl[G(o.i,6)*4|0],At=(Y,$)=>0;for(let Y=0;Y<=H;Y++)for(let $=0;$<Q;$++){let st=W($),ft=B+(Y?z+(Y-1)*O:0),ct=j,ut=!N&&Y&&w===2&&(K===1?Y===1:K===2?Y<H&&$===Q>>1:K===3?Y===2&&$%2===0:0),xt=N?Y===1||Y===3?2.5:1.3:ut?2.35:Y===H&&H>2?K===4?.8:1.2:Y===1?1.95:1.65;if(!(Y&&(ft+.8+xt>f-.55||ft+.4<g))&&!(!Y&&g)&&!(Y&&G(o.i,T,$,Y)<(w?.03:.15)))if(Y){let at=ft+(N?.9:ut?.12:.78),pt=[st-ct/2,at,st+ct/2,at+xt];w===2?(rt.push(pt),ot.push(()=>{zt(pt,Y,$),ut&&Ct(st,at,ct)})):ot.push(()=>jt(pt,Y,$))}else if(w===2){let at=N?(y.doors===2?$===Q>>2||$===Q-1-(Q>>2):$===Q>>1)&&c>12:$%3===(G(o.i,T)*3|0),pt=F(st);if(at){let dt=N?2.6:1.25,kt=N?4.1:2.75,Ht=[st-dt/2,pt-.3,st+dt/2,pt+kt];rt.push(Ht),ot.push(()=>oe(Ht,st,pt,dt,kt))}else if(tt&&G(o.i,T,$,7)<.8){let dt=[st-1.02,pt-.3,st+1.02,pt+2.95];rt.push(dt),ot.push(()=>ns(dt,st,pt,$))}else{let dt=[st-.55,B+1.5,st+.55,B+(N?3.4:2.9)];rt.push(dt),ot.push(()=>{s.reveal(dt,0,.25,v,Jt,p),_t(dt,-.2,$),M(dt,.14,k),Bt(dt)})}}else w===1&&G($,T,o.i)<.8&&ot.push(()=>{let at=F(st);r.quad([[st-.8,at,.03],[st+.8,at,.03],[st+.8,at+2.7,.03],[st-.8,at+2.7,.03]],[0,0,1],G($,o.i)<.5?"#3a332a":"#5a4a38",U.wood,[.5,.5,.7,.7],p)})}if(y.stripe)for(let Y=Math.max(0,g),$=0;Y<f-.01;Y+=.62,$++)n.wall(0,c,Y,Math.min(f,Y+.62),0,$%2?"#4a4c4c":"#d6d0c2",rt,G($,o.i),mt,0,[1,1]);else y.slab?n.wall(0,c,g,f,0,v,rt,p,mt,0):n.wall(0,c,Math.max(0,g),f,0,v,rt,p,Jt,0);if(y.base&&w&&!g&&(n.wall(0,c,0,B+z-.3,.02,y.base,rt.map(Y=>[Y[0]-.1,Y[1],Y[2]+.1,Y[3]+.1]),p,mt,0),w===2&&n.blocks&&n.blocks(0,c,B,B+z-.35,.02,y.base,rt.map(Y=>[Y[0]-.22,Y[1]-.2,Y[2]+.22,Y[3]+.22]),{w:1.3,h:.52,out:.07})),ot.forEach(Y=>Y()),w&&!y.slab&&(H&&!g&&(w===2?n.mould(0,c,B+z-.25,0,[[.12,.05],[.1,.14]],k,{turn:0}):a(c/2,B+z-.15,.05,c,.22,.1,k,mt,{skip:"-z"})),w===2?n.mould(0,c,f-.42,0,[[.12,.1],[.12,.24],[.1,.38]],k,{turn:.3}):a(c/2,f-.16,.14,c,.32,.28,k,mt,{skip:"-z",ao:[1,.5]}),g||a(c/2,B*.5+.35,.03,c,B+.7,.07,"#8a867c",mt,{skip:"-z"}),w===2&&!N&&c>6&&G(o.i,T,8)<.55))for(let Y of[.14,c-.14])for(let $=B+.6,st=0;$<f-.6;$+=.5,st++)r.quad([[Y-.14-st%2*.1,$,.012],[Y+.14+st%2*.1,$,.012],[Y+.14+st%2*.1,$+.46,.012],[Y-.14-st%2*.1,$+.46,.012]].map(ft=>[ce(ft[0],0,c),ft[1],ft[2]]),[0,0,1],k,Jt,[1,1,1,1],G(st,Y));if(y.stripe&&w&&c>14){let Y=B+z+.75;for(let $=0;$<Q-1;$++){let st=(W($)+W($+1))/2;r.quad([[st-.5,Y,.03],[st+.5,Y,.03],[st+.5,Y+2,.03],[st-.5,Y+2,.03]],[0,0,1],"#77736b",mt,[.6,.6,.4,.4],.3),i.ring(st,.5,Y+2,.5,.16,.14,["#d8d2c4","#55585a"],9),a(st,Y-.06,.14,1.25,.14,.34,Xt,mt,{skip:"-z"});for(let ft of[-1,1])a(st+ft*.58,Y+1,.06,.14,2,.12,Xt,mt,{skip:"-z"});n.statue(st,Y+.02,.13,1.95,"#d8d2c4",["stand","hold"][$%2],$%2?1:-1)}}if(y.giant&&w===2&&c>14){let Y=Q+1;for(let $=0;$<Y;$++)n.pilaster(.45+(c-.9)*$/(Y-1),B+z+.1,f-.45,0,.72,"#c3beb0","cor",{out:.2,fl:4})}if(y.mural&&w&&c>9&&x(c,B+z,f,Q,W,O),y.crest&&w===2&&c>20&&ni(c,f,k),N&&w===2&&y.bal)for(let Y of y.bal){let $=B+z+(Y-1)*O+.55;for(let st of y.doors===2?[W(Q>>2),W(Q-1-(Q>>2))]:[W(Q>>1)]){a(st,$,.5,3.4,.16,1,Xt,mt,{ao:[1,.4]});for(let ft of[-1.3,-.45,.45,1.3])n.scroll(st+ft,$-.06,0,.6,.22,.7,Xt);i.rail(st-1.65,st+1.65,$+.08,.88,.95,Xt,{post:1.65});for(let ft of[-1,1])a(st+ft*1.6,$+.55,.46,.18,.95,.8,Xt,mt)}}if(w===2&&c>7&&G(o.i,T,12)<.8){let Y=ce(W(0)+q/2,.5,c-.5),$=F(Y)+3.9;r.when(Math.max(6.3,X[0]),X[1],0),ei(Y,$),r.cur=X}r.cur=X;function Ct(Y,$,st){let ft=r.cur.slice();r.when(Math.max(6.35,ft[0]),ft[1],3);let ct=st+1;a(Y,$-.06,.36,ct,.1,.74,"#b9b2a2",mt,{skip:"-z",ao:[1,.45]});for(let at of[-1,1])a(Y+at*(ct/2-.22),$-.24,.24,.12,.26,.42,"#a59e8e",mt,{skip:"-z",ao:[1,.45]});let ut="#22201e";for(let at of[.08,.92])r.rod([Y-ct/2+.04,$+at,.69],[Y+ct/2-.04,$+at,.69],.014,ut,U.metal,4);for(let at of[-1,1])for(let pt of[.08,.92])r.rod([Y+at*(ct/2-.04),$+pt,.02],[Y+at*(ct/2-.04),$+pt,.69],.014,ut,U.metal,4);let xt=Math.round(ct/.17);for(let at=0;at<=xt;at++)a(Y-ct/2+.04+(ct-.08)*at/xt,$+.5,.69,.016,.84,.016,ut,U.metal,{skip:"+y-y-z"});if(G(Y,$,o.i)<.5)for(let at of[-.3,.25])I(Y+at*ct*.6,$+.92,.66,.7,G(Y,at,$)+2,["#b03c3c","#c98a86","#c8703a"][G(Y,$)*3|0],12);r.cur=ft}function _t(Y,$,st){let[ft,ct,ut,xt]=Y;r.quad([[ft,ct,$],[ut,ct,$],[ut,xt,$],[ft,xt,$]],[0,0,1],"#111",U.glass,[1,1,.55,.55],G(ft,ct,o.i),[-.5,.5,.5,-.5]);let at="#c9c2b2",pt={skip:"-z",ao:.8,seed:.4};a((ft+ut)/2,(ct+xt)/2,$+.03,.08,xt-ct,.06,at,U.wood,pt);for(let dt of[ft+.04,ut-.04])a(dt,(ct+xt)/2,$+.03,.08,xt-ct,.06,at,U.wood,pt);for(let dt=1;dt<3;dt++)a((ft+ut)/2,ct+(xt-ct)*dt/3,$+.025,ut-ft,.04,.04,at,U.wood,pt)}function Bt(Y){for(let $=1;$<6;$++){let st=Et(Y[0],Y[2],$/6);a(st,(Y[1]+Y[3])/2,-.04,.022,Y[3]-Y[1],.022,"#26231f",U.metal,{skip:"+y-y-z"})}for(let $=1;$<3;$++)a((Y[0]+Y[2])/2,Et(Y[1],Y[3],$/3),-.04,Y[2]-Y[0],.022,.03,"#26231f",U.metal,{skip:"-z"})}function zt(Y,$,st){let[ft,ct,ut,xt]=Y,at=G(o.i,T,st,$);if(s.reveal(Y,0,.22,v,Jt,p),_t(Y,-.18,st),M(Y,N?.17:.12,k),N&&y.ped&&xt-ct>2?n.gable((ft+ut)/2,ut-ft+.75,xt+.24,0,st%2?"seg":"tri",k):!N&&G(o.i,11)<.5&&r.quad([[ft-.16,xt+.14,.03],[ut+.16,xt+.14,.03],[(ft+ut)/2+.03,xt+.42,.03],[(ft+ut)/2-.03,xt+.42,.03]],[0,0,1],k,Jt,[1,1,.8,.8],p),$&&!(N&&!y.sh)){let pt=r.cur.slice();if(at<.9)if(r.when(Math.max(6.15,pt[0]),pt[1],3),at<.22){let dt=(ut-ft)/2;for(let kt of[-1,1])a((ft+ut)/2+kt*dt/2,(ct+xt)/2,-.03,dt-.02,xt-ct,.05,vt,U.slat,{skip:"-z",seed:at})}else L(Y,vt,at);r.cur=pt}if(!N&&at>.86){a((ft+ut)/2,ct+.06,.17,ut-ft,.15,.2,"#7a4a34",U.wood);for(let pt of[-.28,0,.28])I((ft+ut)/2+pt,ct+.1,.18,.75,at+pt+1,["#b03c3c","#c98a86","#c8703a"][(at*99|0)%3])}else if(!N&&at>.79&&$>1){r.rod([ft-.35,ct-.28,.5],[ut+.35,ct-.28,.5],.008,"#5a564c",U.metal,3);for(let pt of[ft-.35,ut+.35])r.rod([pt,ct-.25,0],[pt,ct-.28,.5],.01,"#2a2725",U.metal,4);for(let pt=0;pt<4;pt++){let dt=ft-.28+pt*.42,kt=.45+.35*G(pt,at),Ht=["#d9d4c6","#8f9ca6","#c9bfa8","#a8604e"][(pt+(at*50|0))%4];r.sheet((te,ii)=>[dt+te*.36,ct-.28-ii*kt,.5+.03*Math.sin(te*6+pt)*ii],4,2,Ht,U.cloth,{aux:(te,ii)=>ii*.5})}}}function jt(Y,$,st){let[ft,ct,ut,xt]=Y,at=G(o.i,T,st,$),pt=.02;if(w){r.quad([[ft,ct,pt],[ut,ct,pt],[ut,xt,pt],[ft,xt,pt]],[0,0,1],"#111",U.glass,[.9,.9,.5,.5],at,[-.5,.5,.5,-.5]);for(let[dt,kt]of[[ct-.14,.13],[xt,.14]])r.quad([[ft-.15,dt,.06],[ut+.15,dt,.06],[ut+.15,dt+kt,.06],[ft-.15,dt+kt,.06]],[0,.3,1],k,mt,[1,1,1,1],at);if(!N||y.sh){let dt=r.cur.slice();r.when(Math.max(6.15,dt[0]),dt[1],3);let kt=(ut-ft)/2;for(let Ht of[-1,1]){let te=Ht<0?ft-kt/2:ut+kt/2;r.quad([[te-kt/2,ct,pt+.03],[te+kt/2,ct,pt+.03],[te+kt/2,xt,pt+.03],[te-kt/2,xt,pt+.03]],[0,0,1],vt,U.slat,[.9,.9,.7,.7],at)}r.cur=dt}}else r.quad([[ft,ct,pt],[ut,ct,pt],[ut,xt,pt],[ft,xt,pt]],[0,0,1],at<.35?vt:"#2a2a28",at<.35?U.slat:U.stone,[.9,.9,.5,.5],at)}function oe(Y,$,st,ft,ct){if(s.reveal(Y,0,.45,N?k:v,N?mt:Jt,p),N){a($,st+ct/2,-.4,ft,ct,.08,"#4a3626",U.wood,{aux:1});for(let ut of[-1,1])for(let xt of[.24,.62])a($+ut*ft*.25,st+ct*xt,-.34,ft*.36,ct*.3,.05,"#54402c",U.wood,{aux:1});for(let ut of[-1,1])a($+ut*(ft/2+.42),st+.3,.3,.62,.6,.6,Xt,mt),i.column($+ut*(ft/2+.42),st+.6,.3,ct-.5,.2,Xt,12);n.mould($-ft/2-.8,$+ft/2+.8,st+ct+.12,0,[[.2,.5],[.28,.44],[.14,.66]],Xt),n.gable($,ft+1.5,st+ct+.74,0,"seg",Xt,{h:.7,out:.6,br:1}),n.shield($,st+ct+1.35,.1,.55,Xt)}else{a($,st+ct/2,-.36,ft,ct,.07,["#4a3a2a","#3d4a3c","#5a3a2a","#3a3f48"][G(mn($),o.i)*4|0],U.wood,{aux:1});for(let ut of[-1,1])for(let xt of[.22,.62])a($+ut*ft*.25,st+ct*xt,-.31,ft*.38,ct*.3,.04,"#54432f",U.wood,{aux:1});s.trim([Y[0],st,Y[2],Y[3]],.02,.2,Xt),a($,st+.05,.12,ft+.5,.14,.5,"#a8a294",mt)}}function mn(Y){return Math.round(Y*10)}function ns(Y,$,st,ft){let ct=G(o.i,T,ft,5),ut=r.cur.slice(),xt=["#3b4a40","#5a2f28","#2f3c4a","#4a3a2a","#6a5a3a"][ct*5|0],at=Y[2]-Y[0],pt=(dt,kt)=>r.when(Math.max(dt,ut[0]),Math.min(kt,ut[1]),3);s.reveal(Y,0,.35,v,Jt,p),s.trim([Y[0],st,Y[2],Y[3]],.02,.18,Xt),pt(-9,6.5),a($,st+1.5,-1.3,at,3,.06,"#2a231b",U.wood,{ao:[.5,.3]});for(let dt of[-1,1])r.quad([[$+dt*at/2,st,-.35],[$+dt*at/2,st,-1.3],[$+dt*at/2,st+2.95,-1.3],[$+dt*at/2,st+2.95,-.35]],[-dt,0,0],"#4a4034",Jt,[.5,.3,.3,.4],ct);if(ct<.6){a($-.35,st+.5,-.15,at-.7,1,.35,"#9a9284",mt),a($-.35,st+1.04,-.1,at-.6,.1,.5,"#b0a898",mt),a($-.35,st+2.5,.42,at-.66,.05,.95,"#5a4530",U.wood,{rot:[.5,0,0]});for(let dt=0;dt<4;dt++)a($-.85+dt*.33,st+1.18,-.05,.2,.18,.2,["#b8863a","#8a4a2e","#9a9a5a","#c8b888"][(dt+(ct*40|0))%4],U.cloth,{rot:[.2,dt,.1]})}else for(let dt=0;dt<7;dt++)a(Y[0]+(dt+.5)*at/7,st+1.47,-.2,at/7-.015,2.94,.05,dt%2?"#5f5340":"#574b3a",U.wood,{aux:1,ao:[.9,.6]});pt(6.5,99),a($,st+.3,-.12,at,.6,.1,xt,U.wood),a($,st+2.72,-.1,at,.46,.14,xt,U.wood),r.quad([[Y[0],st+.6,-.16],[Y[2],st+.6,-.16],[Y[2],st+2.5,-.16],[Y[0],st+2.5,-.16]],[0,0,1],"#111",U.glass,[1,1,.55,.55],.2+.3*ct,[-.5,.5,.5,-.5]);for(let dt of[-at/2+.05,-at/6,at/6,at/2-.05])a($+dt,st+1.5,-.1,.07,2.2,.08,xt,U.wood);if(a($,st+3.22,.07,at+.5,.42,.1,xt,U.wood,{ao:[1,.7]}),a($,st+3.22,.125,at+.34,.24,.01,["#d8c48a","#e0d6c0"][ct*9%2|0],U.wood),G(ct,3)<.5){let kt=["#a8452f","#3f5a48","#b88a3a","#6a7f8c"][G(ct,4)*4|0];r.when(Math.max(6.75,ut[0]),ut[1],3),r.sheet((Ht,te)=>[$+(Ht-.5)*(at+.4),st+3.02-.75*te-.05*Math.sin(te*3.14),.1+1.25*te],10,4,kt,U.awning,{paint:Ht=>Math.floor(Ht*10+1e-4)%2?"#d8cfba":kt,seed:ct}),r.sheet((Ht,te)=>[$+(Ht-.5)*(at+.4),st+2.27-te*.2,1.35],10,1,kt,U.cloth,{paint:Ht=>Math.floor(Ht*10+1e-4)%2?"#d8cfba":kt,aux:(Ht,te)=>te*.3})}else if(ct<.75){r.when(Math.max(6.75,ut[0]),ut[1],3);for(let dt=0;dt<3;dt++){let kt=$-.6+dt*.6;a(kt,st+.22,.42,.5,.3,.42,"#97784d",U.wood);for(let Ht=0;Ht<6;Ht++)a(kt-.15+Ht%3*.15,st+.42,.32+(Ht/3|0)*.16,.11,.11,.11,["#d9781f","#93332a","#c9a63a","#6f7f3a","#8a5a7a"][(dt+(ct*30|0))%5],U.cloth,{rot:[.5,Ht*.7,.6],skip:"-y"})}}r.cur=ut}function ei(Y,$){let[st,ft,ct]=r.world(Y,$+.12,1);r.rod([Y,$+.5,.02],[Y,$+.5,1.05],.022,"#22201e",U.metal,6),r.rod([Y,$,.02],[Y,$+.47,.8],.015,"#22201e",U.metal,5),a(Y,$+.42,1,.34,.05,.34,"#1c1a19",U.metal),a(Y,$+.5,1,.2,.12,.2,"#1c1a19",U.metal),a(Y,$-.14,1,.2,.04,.2,"#1c1a19",U.metal);for(let[ut,xt]of[[1,1],[1,-1],[-1,1],[-1,-1]])r.rod([Y+ut*.14,$+.4,1+xt*.14],[Y+ut*.085,$-.13,1+xt*.085],.01,"#1c1a19",U.metal,4);t.push([st,ft,ct,"lantern",Math.max(6.32,X[0]),X[1]])}function ni(Y,$,st){for(let at=0;at<14;at++){let pt=(at+.5)/14*2-1,dt=.5+1.5*Math.cos(pt*1.45)**1.5;a(Y/2+pt*7/2,$+dt/2,.1,7/14+.01,dt,.5,y.c,Jt,{seed:p}),a(Y/2+pt*7/2,$+dt+.06,.12,7/14+.06,.13,.62,st,mt)}i.rail(.3,Y/2-7/2,$,.1,.95,st,{}),i.rail(Y/2+7/2,Y-.3,$,.1,.95,st,{});let ut=$-3.4,xt=W(1)+q/2;r.quad([[xt-.8,ut-.7,.03],[xt+.8,ut-.7,.03],[xt+.8,ut+.9,.03],[xt-.8,ut+.9,.03]],[0,0,1],"#e8dcc0",Jt,[1,1,1,1],.3);for(let at=0;at<9;at++){let pt=Math.PI*(1.1+.8*at/8);r.rod([xt,ut+.7,.04],[xt+Math.cos(pt)*1.1*Math.min(1,.7/Math.abs(Math.cos(pt)+.001)),ut+.7+Math.sin(pt)*1.25,.04],.012,"#6a4a3a",U.wood,3)}r.rod([xt,ut+.7,.03],[xt,ut+.25,.5],.018,"#2a2624",U.metal,4)}}function x(o,c,f,g,y,v){for(let w=0;w<=g;w++){let p=w===0?.55:w===g?o-.55:(y(w-1)+y(w))/2;for(let T=0;T<2;T++){let R=c+.55+T*v*1,P=Math.min(2.7,v-1);if(R+P>f-.7)continue;r.quad([[p-.55,R,.025],[p+.55,R,.025],[p+.55,R+P,.025],[p-.55,R+P,.025]],[0,0,1],"#7f8f96",Jt,[1,1,1,1],.4),r.quad([[p-.47,R+.08,.03],[p+.47,R+.08,.03],[p+.47,R+P-.08,.03],[p-.47,R+P-.08,.03]],[0,0,1],["#c9a47a","#a86a50"][(w+T)%2],Jt,[1,1,.8,.8],.6);let b=["#e2c9a4","#8a4a3a","#4a6a7c","#c98f4a"],D=(B,N,k,z,V)=>r.quad([[p+B-N/2,R+k,.034],[p+B+N/2,R+k,.034],[p+B+N*.35,R+k+z,.034],[p+B-N*.35,R+k+z,.034]],[0,0,1],V,Jt,[.8,.8,1,1],.5),F=P/2.7;D(0,.5,.2*F,1.1*F,b[1+(w+T)%3]),D(.02,.36,1.2*F,.55*F,b[1+(w+T+1)%3]),D(.03,.2,1.75*F,.28*F,b[0]),D(-.25,.1,.95*F,.8*F,b[0]),D(.28,.1,1.1*F,.75*F,b[0]),D(-.12,.12,.15*F,.2*F,b[0]),D(.12,.12,.15*F,.2*F,b[0])}}}function _(o,c,f){let g="#b8b0a0",y=(o-1.4)/3;n.wall(0,o,5.4,c,0,f,[],.4,Jt,0);for(let v=0;v<4;v++){let w=.35+v*(o-.7)/3;a(w,2.7,-.1,.7,5.4,.7,g,mt)}for(let v=0;v<3;v++){let w=.7+v*(o-.7)/3,p=w+(o-.7)/3-.7;i.fill(w,p,3.2,(p-w)/2,5.4,.25,1.6,g,mt,{n:12,seed:.4}),i.ring((w+p)/2,(p-w)/2,3.2,(p-w)/2,.3,.25,["#8a8478","#cfc8b8"],11),r.quad([[w,0,-1.3],[p,0,-1.3],[p,5,-1.3],[w,5,-1.3]],[0,0,1],"#6a6458",U.block,[.5,.5,.3,.3],.3),n.mask((w+p)/2,1.75,-1.28,.5,"#a8a090"),r.rod([(w+p)/2,1.6,-1.05],[(w+p)/2,.75,-.75],.025,"#a8c0c8",U.glass,5),a((w+p)/2,.35,-.35,p-w,.7,.18,g,mt),r.quad([[w,.6,-1.25],[p,.6,-1.25],[p,.6,-.42],[w,.6,-.42]],[0,1,0],"#1a2426",U.glass,[1,1,1,1],.9,0)}n.mould(0,o,5.3,.25,[[.15,.1],[.2,.25],[.12,.35]],g);for(let v=0;v<3;v++){let w=[1.5+v*(o-3)/2-.55,7,1.5+v*(o-3)/2+.55,8.8];r.quad([[w[0],w[1],.02],[w[2],w[1],.02],[w[2],w[3],.02],[w[0],w[3],.02]],[0,0,1],"#111",U.glass,[1,1,.5,.5],.7,[-.5,.5,.5,-.5]),s.trim(w,.02,.14,Xt,1)}}function C(o,c,f,g,y,v){let w=o.r,p=w.length,T=0,R=1,P=0;for(let _t=0;_t<p;_t++){let Bt=w[_t],zt=w[(_t+1)%p],jt=Math.hypot(zt[0]-Bt[0],zt[1]-Bt[1]);jt>T&&(T=jt,R=(zt[0]-Bt[0])/jt,P=(zt[1]-Bt[1])/jt)}let b=w.map(_t=>[_t[0]*R+_t[1]*P,-_t[0]*P+_t[1]*R]),D=Math.min(...b.map(_t=>_t[0])),F=Math.max(...b.map(_t=>_t[0])),B=Math.min(...b.map(_t=>_t[1])),N=Math.max(...b.map(_t=>_t[1])),k=(F-D)/2,z=(N-B)/2,V=(D+F)/2,H=(B+N)/2,K=o.y+c,j=f.slab||G(o.i,13)<(v?.45:.12)&&!o.pal,O=Math.min(k,z,5.5)*.96,q=(k-O)/k,Q=(z-O)/z,W=j?0:O*.52,X=1+.35/Math.min(k,z),et=(_t,Bt,zt,jt)=>{let oe=V+(_t[0]-V)*Bt,mn=H+(_t[1]-H)*zt;return[oe*R-mn*P,jt,oe*P+mn*R]},tt=o.b>6&&v&&G(o.i,14)<.5?"#8a5040":G(o.i,15)<.2?"#9a6248":sa;if(!j)for(let _t=0;_t<p;_t++){let Bt=b[_t],zt=b[(_t+1)%p],jt=et(Bt,X,X,K),oe=et(zt,X,X,K),mn=et(zt,q,Q,K+W),ns=et(Bt,q,Q,K+W),ei=oe[0]-jt[0],ni=oe[2]-jt[2],Y=Math.hypot(ei,ni)||1;r.quad([jt,oe,mn,ns],[-ni/Y*.45,.9,ei/Y*.45],tt,U.roof,[1,1,1,1],y,[0,0,O*1.1,O*1.1])}let rt=j?1:q,ot=j?1:Q,vt=et([V,H],1,1,K+W);for(let _t=0;_t<p;_t++){let Bt=et(b[_t],rt,ot,K+W),zt=et(b[(_t+1)%p],rt,ot,K+W);r.quad([Bt,zt,vt,vt],[0,1,0],j?"#9a6a52":tt,j?mt:U.roof,[1,1,1,1],y,0)}if(T<5)return;let At=G(o.i,16),Ct=et([V+(At-.5)*k*.6,H],1,1,0);if(a(Ct[0],K+W+.7,Ct[2],.8,1.6,.6,"#a88a6c",Jt,{rot:[0,Math.atan2(-P,R),0]}),a(Ct[0],K+W+1.55,Ct[2],1,.1,.8,"#8a867c",mt,{rot:[0,Math.atan2(-P,R),0]}),j&&T>7){let _t=r.cur.slice();for(let Bt=0;Bt<p;Bt++){let zt=w[Bt],jt=w[(Bt+1)%p],oe=Math.hypot(jt[0]-zt[0],jt[1]-zt[1]);oe<1||r.face(zt[0],K,zt[1],(jt[0]-zt[0])/oe,-(jt[1]-zt[1])/oe,()=>{a(oe/2,.5,-.1,oe,1,.2,g,Jt,{ao:[1,.7]})})}if(v)for(let Bt=0;Bt<3;Bt++){let zt=et([V+(G(Bt,o.i)-.5)*k*1.2,H+(G(Bt,o.i,2)-.5)*z*1.2],1,1,K);I(zt[0],K+.5,zt[2],3.2,G(Bt,o.i,3),Bt%2?"#a83a3a":void 0,12)}r.cur=_t}else At<.3&&k>6&&!o.pal&&r.face(vt[0],K+W,vt[2],R,-P,()=>{a(0,1.1,0,3.4,2.4,3,g,Jt,{seed:y}),a(0,2.4,0,3.9,.16,3.5,sa,mt),a(.3,1.1,1.51,.9,1.5,.04,"#2a2a28",mt)})}function d(o){r.when(6.62,99,9);let c=Pt(o.x,o.z),f="#d9d2c2";i.turn(o.x,c-2,o.z,[[0,3.1],[2.6,3.1],[2.8,2.7],[11,2.6],[11.2,3],[11.5,3],[11.6,2.6],[19,2.5],[19.2,3.3],[19.6,3.4]],f,Jt,8);for(let g=0;g<8;g++){let y=(g+.5)*Math.PI/4;r.face(o.x+Math.sin(y)*2.42,c,o.z+Math.cos(y)*2.42,Math.cos(y),Math.sin(y),()=>{for(let v of[3,7.5,12,15.5])(g+v|0)%2||(a(0,v+.7,.05,.8,1.7,.06,"#2a2c2c",mt),a(0,v+1.65,.07,1.1,.16,.12,Xt,mt));for(let v=0;v<5;v++)a(-1.1+v*.55,18,.75,.09,.8,.09,Xt,mt);a(0,18.45,.75,2.6,.12,.18,Xt,mt)})}i.turn(o.x,c+17.6,o.z,[[0,1.7],[3.2,1.6],[3.3,2],[3.6,2],[3.7,1.7],[4.6,1.3],[5.3,.5],[5.9,.1]],f,mt,12),i.turn(o.x,c+21.2,o.z,[[0,1.75],[.9,1.35],[1.6,.55],[2.3,.06]],"#6a7478",mt,12)}}function la(r,t){let e=je(r),{A:n,K:i,B:s}=e,a="#b3ac9c",h=(x,_,C,d,o,c,f,g,y,v={})=>{let w=Pt(x+C*3,_+d*3);r.when(o,99,9),r.face(x,w,_,d,C,()=>{let p=c/2;n.fill(-p,p,f-p,p,g,0,1.2,a,mt,{n:22,seed:.4});for(let P of[-1,1])e.wall(P<0?-p-y:p,P<0?-p:p+y,-1,g,0,a,[],.3,U.block);n.ring(0,p,f-p,p,.75,0,["#cfc8b6","#bdb5a2"],21,{key:1,out:.12});for(let P of[-1,1]){s(P*(p+.38),(f-p)/2,.05,.76,f-p,.12,"#c4bcaa",mt);for(let b=0;b<9;b++)s(P*(p+1.5),.55+b*1.05,.13,1.5,.96,.26,b%2?"#c4bcaa":"#aaa292",mt)}if(e.mould(-p-y,p+y,g-.05,0,[[.3,.25],[.25,.5],[.18,.7]],"#cfc8b6"),n.rail(-p-y,p+y,g+.65,.3,1.05,"#d2cbba",{post:3.4}),v.stat)for(let P of[-1,1])s(P*(p+1.5),g+1.2,.35,1.3,1.1,1,"#cfc8b6",mt),e.statue(P*(p+1.5),g+1.75,.35,2.6,"#d6cfbe");s(0,f+1.05,.12,c*.9,.72,.12,"#d9d2c0",mt);for(let P=0;P<23;P++)s(-c*.4+P*c*.8/22,f+1.05,.19,P%3?.16:.1,.3,.02,"#4a4640",mt);let T=16,R=44;for(let P=0;P<T;P++){let b=Math.PI*P/T,D=Math.PI*(P+1)/T,F=(N,k)=>[Math.cos(N)*p,f-p+Math.sin(N)*p,k],B=(b+D)/2;for(let N=0;N<4;N++){let k=-N*R/4,z=-(N+1)*R/4,V=H=>.75*Math.exp(H/13)+.05;r.quad([F(b,k),F(D,k),F(D,z),F(b,z)],[-Math.cos(B),-Math.sin(B),0],"#8a8274",U.block,[V(k),V(k),V(z),V(z)],.3)}}for(let P of[-1,1])for(let b=0;b<4;b++){let D=-b*R/4,F=-(b+1)*R/4,B=N=>.75*Math.exp(N/13)+.05;r.quad([[P*p,-1,D],[P*p,-1,F],[P*p,f-p,F],[P*p,f-p,D]],[-P,0,0],"#7f786a",U.block,[B(D),B(F),B(F),B(D)],.3),s(P*(p-.6),.1,-R/2,1.2,.25,R,"#8a8678",mt,{ao:[.5,.3]})}s(0,f/2,-R,c,f,.1,"#0c0c0c",mt,{ao:.1});for(let P=0;P<7;P++)for(let b of[-1,1]){let D=-3-P*6;s(b*(p-1.5),f-1.5,D,.16,.12,1.3,"#ffdca0",U.glass,{ao:.2});let F=r.world(b*(p-1.5),f-1.6,D);P<3&&t.push([...F,"bulb",Math.max(7.3,o),99])}}),r.when()};h(93.2,74.2,-.966,-.259,7.33,10.5,8.2,12.4,6.5,{stat:1}),h(-21.5,88.2,1,0,7.34,9,7.4,11.5,5),h(355,144.6,.97,.243,7.35,10.5,8.2,11.2,5,{stat:1});for(let[x,_,C,d,o,c,f]of[[93.2,74.2,-.966,-.259,24,7,-9]])r.when(f,7.33,9),r.face(x,Pt(x-3,_),_,d,C,()=>{e.wall(-o/2,o/2,-1,c,0,"#a39a88",[],.3,U.block),s(0,c+.1,0,o,.25,.8,Xt,mt),n.ring(0,1.6,2.6,1.6,.35,0,["#b8b0a0"],9),s(0,1.6,-.05,3.1,3.4,.2,"#6a6458",mt)});r.when();let u=(x,_,C,d,o,c=-9,f=99)=>{let g=Math.hypot(C-x,d-_);r.when(c,f,0);let y=Math.min(Pt(x,_),Pt(C,d))-.6;r.face(x,y,_,(C-x)/g,-(d-_)/g,()=>{e.wall(0,g,0,o,0,"#9a9180",[],G(x),U.block),s(g/2,o+.08,-.15,g,.2,.7,"#b5ad9c",mt)})};u(62,90.5,40,94.5,4.2),u(88,86,62,90.5,4.6),u(36,94.5,13,95,3.6),u(13,95,-20,97,3.4);{let x=le(77),_=(o,c,f,g)=>{let y=99;for(let v of Pe)c>v.x0-.5&&o<v.x1+.5&&g>v.z0-.5&&f<v.z1+.5&&(y=Math.min(y,v.b));return y},C=["#8d8570","#9a917c","#7f7864"],d=["#6d6a3a","#7a7442","#5f6636","#86794a"];r.when(-9,99,0);for(let o=0;o<9;o++)for(let c=-28;c<338;c+=5.5){let f=N=>ji(N)+9+o*9.5+2.4*Math.sin(N*.045+o*1.9)+1.2*Math.sin(N*.13+o),g=c+5.5,y=f(c),v=f(g);if(Pt(c,y)<8||G(c,o)<.1)continue;let w=(2.3+.7*G(o,3))*(o>3?.8:1),p=Pt(c,y),T=Pt(g,v),R=(N,k,z)=>{let V=0;for(;V<14&&Pt(N,k+V)<z;)V+=.25;return V},P=R(c,y,p+w),b=R(g,v,T+w);if(P>13.5||b>13.5)continue;let D=_(c,g,Math.min(y,v),Math.max(y+P,v+b));if(D<0)continue;r.when(-9,D,0);let F=C[G(c,o,2)*3|0],B=d[G(c,o,4)*4|0];r.quad([[c,p-.6,y],[g,T-.6,v],[g,T+w,v],[c,p+w,y]],[0,0,-1],F,U.block,[.6,.6,1,1],G(c,o)),r.quad([[c,p+w,y],[g,T+w,v],[g,T+w+.05,v+b],[c,p+w+.05,y+P]],[0,1,0],B,U.cloth,[1,1,.8,.8],.5);for(let N=0;N<9;N++){let k=(N+.5)/9,z=Et(c,g,k),V=Et(y,v,k)+.5+N%3*Math.max(.9,P*.28),H=Et(p,T,k)+w,K=.32+.3*x();if(!(V-Et(y,v,k)>Math.min(P,b)-.2))for(let j=0;j<5;j++){let O=x()*6.283,q=K*(.7+.5*x());r.quad([[z-Math.cos(O)*q,H+.1+.25*j*K,V-Math.sin(O)*q],[z,H-.05,V],[z+Math.cos(O)*q,H+.15+.3*j*K,V+Math.sin(O)*q],[z,H+.5*K+.35*j*K,V]],[0,.5,-.8],["#4d5a2c","#66703a","#3c4a26","#7c8446"][(j+N)%4],U.cloth,[.7,.6,1,1],x())}}}r.when()}let l=le(41),m=[];for(let x=0;x<900&&m.length<150;x++){let _=-130+l()*470,C=50+l()*150;Pt(_,C)<7.5||Pe.some(d=>_>d.x0-2.5&&_<d.x1+2.5&&C>d.z0-2.5&&C<d.z1+2.5)||m.some(d=>Math.hypot(d[0]-_,d[1]-C)<5)||m.push([_,C])}m.forEach(([x,_],C)=>{let d=Pt(x,_);S(x,d,_,1.5+1.3*G(C,5),C,120)});function S(x,_,C,d,o,c){let f=le(o*77+5),g=o%5===0;r.rod([x,_-.5,C],[x+.15,_+(g?1:2.2*d),C],.12*d,"#4a3a2c",U.wood,6);for(let y=0;y<c;y++){let v=f()*6.283,w=Math.acos(2*f()-1),p=(.75+.5*f())*d,T=Math.cos(v)*Math.sin(w),R=Math.sin(v)*Math.sin(w),P=Math.cos(w),b=x+T*p*(g?.45:1.2),D=_+(g?3.4*d+P*p*3:3.1*d+P*p*.95),F=C+R*p*(g?.45:1.15),B=(.34+.3*f())*d*.75,N=f()*6.283,k=Math.cos(N)*B,z=Math.sin(N)*B;r.quad([[b-k,D,F-z],[b+z*.5,D-B*.4,F-k*.5],[b+k,D+.05,F+z],[b-z*.5,D+B*.4,F+k*.5]],[T,P*.7+.35,R],g?["#26331f","#2f3e26"][y%2]:["#3d4a28","#52602f","#2d3a22","#6a7338","#5f6b34"][f()*5|0],U.cloth,Array(4).fill(.45+.55*(P*.5+.5)),f(),0)}}{let x=Pt(168,140)-4;r.when(-9,6.69,9),r.face(118,x,146,1,0,()=>{e.wall(0,96,0,17,0,"#8f887a",[],.3,U.block),s(48,17.3,-4,96,.8,9,"#8f887a",mt);for(let _=0;_<24;_++)s(2+_*4,18.6,-.4,1.8,1.7,.8,"#8f887a",mt);for(let _ of[6,46,88]){s(_,10,-3,11,24,11,"#857e70",U.block);for(let C=0;C<4;C++)s(_-4+C*2.7,22.7,2.4,1.5,1.4,.6,"#857e70",mt)}for(let _=0;_<9;_++)s(12+_*9.3,11,.02,.5,1.4,.06,"#1f1c1a",mt)})}{let x=Pt(185,150);r.when(6.72,99,9),r.face(150,x-6,147,1,0,()=>{e.wall(0,84,0,7.2,0,"#a89c88",[],.3,U.block),n.rail(0,84,7.2,-.2,1.05,Xt,{gap:1,post:5,n:4})}),r.when()}let A=(x,_,C=7.9,d=99)=>{r.when(C,d,0),n.turn(x,Pt(x,_),_,[[0,.14],[.08,.14],[.1,.1],[.7,.09],[.78,.13],[.88,.06]],"#4a4a48",mt,8)};for(let x=0;x<8;x++)A(-79+x*2.3,-64.2);for(let x=0;x<7;x++)A(-20.8+.1*x,82.6+x*1.6);for(let x=0;x<9;x++)A(469.5,142+x*2.1);let I=(x,_,C,d=6.75,o=99)=>{r.when(d,o,0),r.face(x,Pt(x,_),_,Math.cos(C),Math.sin(C),()=>{for(let c=0;c<4;c++)s(0,.46,-.18+c*.13,1.8,.04,.1,"#6a4a30",U.wood);for(let c=0;c<3;c++)s(0,.62+c*.14,-.27-c*.02,1.8,.1,.03,"#6a4a30",U.wood);for(let c of[-.75,.75])s(c,.23,0,.06,.46,.45,"#22201e",U.metal),s(c,.7,-.3,.05,.5,.05,"#22201e",U.metal)})},L=(x,_,C,d,o=6.72,c=99)=>{r.when(o,c,0);let f=Pt(x,_);S(x,f,_,C,d*5+1,260),r.sheet((g,y)=>[x+Math.cos(g*6.283)*y*.85,f+.03,_+Math.sin(g*6.283)*y*.85],12,1,"#4a3a28",U.cloth,{side:-1})};for(let[x,_,C]of[[38,77,1],[48,76,2],[58,75,3],[41,66,4],[374,160,5],[388,163,6],[402,166,7],[446,158,9]])L(x,_,1.7,C);for(let[x,_,C]of[[43,76.4,3.3],[53,75.4,3.3],[-58,-44,2.35],[-66,-30,.4],[381,162,.2],[395,165,.2],[283,16.6,3.14]])I(x,_,C);let M=(x,_)=>{let C=Pt(x,_);r.when(6.72,99,0),n.turn(x,C,_,[[0,.2],[.25,.2],[.35,.12],[.9,.1],[1,.07],[3.3,.05],[3.4,.11]],"#26282a",mt,8),s(x,C+3.95,_,.44,.06,.44,"#1c1a19",U.metal),s(x,C+4.04,_,.22,.14,.22,"#1c1a19",U.metal),s(x,C+3.42,_,.22,.05,.22,"#1c1a19",U.metal);for(let[d,o]of[[1,1],[1,-1],[-1,1],[-1,-1]])r.rod([x+d*.19,C+3.92,_+o*.19],[x+d*.1,C+3.45,_+o*.1],.012,"#1c1a19",U.metal,4);t.push([x,C+3.7,_,"lantern",6.74,99])};for(let[x,_]of[[-27.2,-23.5],[-48.9,-43.9],[-70,-36],[-73.6,-57],[34,64],[54,68],[76,66],[18,86],[272,9],[296,10.5],[377.5,142.3],[398.6,142.3],[424,145.5],[440,145]])M(x,_);let E=(x,_,C,d,o,c)=>{r.when(d,o,0),r.face(x,Pt(x,_),_,Math.cos(C),Math.sin(C),()=>{s(0,.95,0,2.6,.1,1.3,"#7a5c3a",U.wood);for(let f of[-.65,.65]){s(0,1.25,f,2.6,.5,.06,"#6a4e30",U.wood);for(let g=0;g<14;g++){let y=g/14*6.283,v=(g+1)/14*6.283;r.rod([.1+Math.cos(y)*.72,.74+Math.sin(y)*.72,f*1.22],[.1+Math.cos(v)*.72,.74+Math.sin(v)*.72,f*1.22],.055,"#4a3826",U.wood,5),g%2&&r.rod([.1,.74,f*1.22],[.1+Math.cos(y)*.7,.74+Math.sin(y)*.7,f*1.22],.03,"#5a4430",U.wood,4)}r.rod([1.3,.95,f*.8],[3.1,.32,f*.6],.05,"#6a4e30",U.wood,5)}for(let f=0;f<c;f++){let g=-.9+f%3*.85,y=(f/3|0)*.6-.3;r.rod([g,1.35,y-.28],[g,1.35,y+.28],.3,["#8a6a44","#7a5a38"][f%2],U.wood,10)}})};E(-70,-64,.15,-9,7.9,6),E(-77,-63.4,3,-9,6.5,5),E(-19,86,1.4,6.72,7.3,6),E(466,148,1.5,-9,7.9,5),E(467,155,1.7,-9,7.9,6),E(257,-32,.1,-9,7.9,4),r.when(-9,6.69,9),n.turn(-62,0,-40,[[0,1.3],[.25,1.3],[.3,1],[.95,.98],[1,1.12],[1.1,1.12]],"#a8a090",mt,8);for(let x of[-.95,.95])r.rod([-62+x,1,-40],[-62+x,2.7,-40],.05,"#26231f",U.metal,5);r.rod([-62.95,2.7,-40],[-61.05,2.7,-40],.05,"#26231f",U.metal,5),r.when()}var ql=[3.3,4.05],Yl=[6.72,7.44],Kl=[8.5,99];var yt=(r,t,e,n,i,s={})=>[r,t,e,n,i,s],ae=(r,t,e,n,i={})=>[yt(e[0],e[1],r-.42,t,1,{talk:1,c:.2,...i}),yt(n[0],n[1],r+.42,t,3,{talk:1,c:.2,...i})],vp=[[ql,{1:[yt("bearer","#b0a898",8.3,20.6,3,{w:1,c:.4}),yt("maid","#b8b0a8",16.6,19.6,1,{w:1,c:.35})],2:[yt("servant","#a8b0b8",8.8,17.9,3,{w:1,c:.35}),...ae(13,16,["seller","#b0a890"],["porter","#b0b0a8"])],3:[yt("porter","#b0b0a8",9,16.6,2,{w:1,c:.35}),yt("bearer","#b8a890",19.1,10.2,1,{w:1,c:.4}),yt("maid","#a8b0b8",18.8,15.2,1,{w:1,c:.4}),...ae(12.2,9.5,["noble","#a8a8b8"],["owner","#b0a8a0"])],5:[yt("bearer","#a8b0a8",11.6,28.3,3,{w:1,c:.4}),yt("maid","#b8b0b0",11.5,38.9,3,{w:1,c:.3}),yt("porter","#b0a8a0",19,33.6,1,{w:1,c:.35}),...ae(15.6,36,["noble","#b0a8a8"],["priest","#b0b0b0"])],6:[yt("maid","#b8a8a0",13.9,15.4,1.2,{w:1,c:.35}),yt("porter","#a8a8b0",19.5,16.6,1,{w:1,c:.35})],9:[yt("bearer","",10.8,33.4,3,{w:1,c:.4}),yt("servant","#b0a8b8",10.9,41.6,3,{w:1,c:.35}),...ae(18,34,["owner","#a8a8b0"],["noble","#b0a8a0"]),yt("maid","#a8b0b0",22.8,39,2.6)],8:[yt("maid","#b0b0a8",7,20,2)]}],[Yl,{1:[yt("boy","#a8a8b0",8.3,20.6,3,{w:1,c:.35}),yt("nurse","#b0b8b8",16.5,18.2,1,{w:1,c:.35})],2:[yt("nurse","#b8b0a8",8.5,18.2,3,{w:1,c:.35}),yt("boy","",14.9,18.2,1,{w:1,c:.3})],3:[yt("porter","#a8a8b0",9,17.2,2,{w:1,c:.35}),...ae(13.2,11,["gent","#a8b0a8"],["clerk93","#b0a8a0"]),yt("boy","#b0a8a0",19.1,10.1,1,{w:1,c:.35}),yt("lady","#b8c0c0",16.4,6.6,.4)],5:[yt("porter","#a8b0a8",11.3,28.2,3,{w:1,c:.35}),...ae(15,34.5,["lady","#b8b0c0"],["gent","#a8a8b0"]),yt("girl93","#c0b8a8",17.6,31.5,1.4,{c:.3}),yt("nurse","#b0b0b8",17,30.6,1.9)],6:[yt("nurse","#b0b8b0",11.5,15.9,3,{w:1,c:.35}),yt("gent","#b0a8a0",17.6,15,3.2)],9:[...ae(17.2,33,["gent","#a8a8b8"],["gentv","#b0a8a0"]),...ae(21.5,41,["clerk93","#a8b0b0"],["curate",""]),yt("usher","#b0b0b8",23.4,35.2,1,{w:1,c:.35}),yt("clerk93","#b8b0a0",15.6,43.5,.3)],11:[...ae(13.4,27.5,["gent","#a8b0a8"],["lady","#b8b0b8"]),yt("usher","#a8a8b8",15.5,31,1,{w:1,c:.35})],18:[...ae(13.2,20.6,["lady","#b0b8c0"],["gent","#b0a8a8"]),yt("porter","#a8a8b0",10.7,22.3,3,{w:1,c:.35})]}],[Kl,{1:[yt("clerk","#a8a8b0",10.4,20.2,.4)],3:[...ae(13,11,["now1","#b0c0c0"],["now2","#a8b0a8"]),yt("nonno","",16.6,8.4,2)],5:[...ae(15,34,["clerk","#a8a8b0"],["clerk","#b8b0a8"]),yt("now1","#c0b0a8",17.5,30,2)],9:[...ae(17.2,33,["now1","#b8c0b8"],["now2","#a8a8b8"]),yt("nonna","#b8b0b8",20.6,38,2),yt("nonno","#b0b0a8",21.5,38.2,2),yt("kid","",19.5,36,2.3),yt("girl","#c0b8a8",22.6,31,.2,{c:.4,w:1})],11:[...ae(13.3,27,["now2","#b0b0a8"],["now1","#b8b8c8"]),yt("nonna","",14.9,24.6,2)],18:[...ae(13.2,20.4,["now1","#c0b8b0"],["now2",""]),yt("nonno","#a8b0b0",12,24.2,2,{n:-.15})]}]];var nt=Math.PI,$n=[3.3,4.05],Jn=[6.72,7.44],jn=[8.5,99],Nt=U.wood,gt=U.cloth,Qt=U.stone,bt=U.metal,Qe={lemon:["#d8b83a","#c8a42e","#e0c858"],orange:["#c8702a","#d8823a","#b85f22"],green:["#5f7a34","#6f8a3e","#4a6428"],red:["#a8382a","#b84a34","#8f2c24"],white:["#dcd6c4","#e8e2d2","#cfc6b0"],brown:["#7a5a38","#8a6a44","#6a4c30"],plum:["#5a3a4c","#6a4658","#4a3040"],fish:["#9aa4a8","#b0b8b8","#7f8c92"]},dr=Math.atan2(-.711,-.703),ha=Math.atan2(.973,.232),Zl=[...[[-47.5,-41.5,-.66,"stall","lemon"],[-51.5,-45,-.66,"stall","green"],[-55.5,-48.6,-.66,"stall","fish"],[-46,-18.5,2.48,"bench3","white"],[-50.6,-22.6,2.48,"bench3","brown"],[-71,-50.5,.6,"stall","plum"],[-77,-45,1.5,"hens"],[-58.2,-55.2,.9,"barrels"],[-79.5,-33,1.9,"sacks"],[-25.5,2,2.48,"bench3","red"],[-69,-29,2.9,"trough"],[-36,-38.4,-.6,"barrels"],[-20,-17.7,.75,"hand","sacks"],[-23.5,-5.6,-2.4,"hand","lemon"],[-30.2,-13,2.48,"stall","red"],[-71.5,-33.2,nt,"stall","orange"]].map(r=>[$n,...r]),...[[264,17.6,nt,"stall","green"],[271,17.9,nt,"barrels"],[288,2.6,.1,"sacks"],[303,16.6,nt,"stall","lemon"],[380,141.2,0,"stall","green"],[402,140.8,0,"barrels"],[394.5,140.6,0,"sacks"],[417,171,nt,"trough"],[373,141.4,0,"hens"],[286,8.6,.9,"hand","green"],[300.5,11,-1.3,"stall","orange"],[409,151,.3,"hand","barrels"],[386,154.5,nt,"stall","red"],[276,1.8,.1,"barrels"]].map(r=>[$n,...r]),...[[-47.5,-41.5,-.66,"stall","orange",1],[-51.5,-45,-.66,"stall","green",1],[-55.5,-48.6,-.66,"stall","fish",1],[-71,-50.5,.6,"stall","lemon",1],[-46.6,-19,2.48,"cafe"],[-50.4,-22.2,2.48,"cafe"],[-53.6,-25.2,2.48,"cafe"],[-77,-45,1.5,"flowers"],[-79.5,-33,1.9,"kiosk"],[-58.2,-55.2,.9,"barrels"],[-26.4,1,2.48,"flowers"],[-20.5,7.4,2.48,"crates","lemon"],[-36,-38.4,-.6,"crates","brown"],[-60,-22.5,2.9,"seat"],[-20,-17.7,.75,"hand","sacks"],[-23.5,-5.6,-2.4,"hand","orange"],[-70.5,-30.6,nt,"stall","green",1]].map(r=>[Jn,...r]),...[[264,17.6,nt,"stall","green",1],[271,17.9,nt,"cafe"],[276.5,17.9,nt,"cafe"],[303,16.6,nt,"flowers"],[288,2.6,.1,"crates","orange"],[375,141.2,0,"stall","red",1],[380,141.2,0,"stall","lemon",1],[385,141.2,0,"stall","green",1],[431,168,3.6,"kiosk"],[417,171,nt,"cafe"],[411.5,171.2,nt,"cafe"],[402,140.8,0,"barrels"],[394.5,140.6,0,"crates","brown"],[424,171,nt,"flowers"],[287,9.4,.9,"hand","lemon"],[300.5,11,-1.3,"stall","green",1],[409,151,.3,"hand","barrels"],[386,154.5,nt,"stall","orange",1],[276,1.8,.1,"crates","green"],[282.5,17.7,nt,"cafe"]].map(r=>[Jn,...r]),...[[-44.4,-20.4,2.48,"cafe3"],[-47.8,-23.3,2.48,"cafe3"],[-51.2,-26.2,2.48,"cafe3"],[-41,-17.5,2.48,"cafe3"],[-36.4,-38.2,-.66,"scooters"],[-45.4,-44.6,-.66,"scooters"],[-79.5,-33,1.9,"news"],[-71,-58.5,.5,"bikes"],[-22.5,5.8,2.48,"plants"],[-28.5,-.2,2.48,"plants"],[-57.6,-55.4,.9,"bins"],...[[14,0],[19,3],[25.9,1,1],[41.6,4]].map(([r,t,e])=>[-10-.711*r+.703*-4.75,.7-.703*r-.711*-4.75,dr+.05*Math.sin(r*7),"car",t,e]),...[[20.5,5],[26.9,0]].map(([r,t])=>[-10-.711*r+.703*4.75,.7-.703*r-.711*4.75,dr+nt,"car",t]),[-40.7,-32.2,dr,"works"]].map(r=>[jn,...r]),...[[264,17.4,nt,"cafe3"],[269,17.5,nt,"cafe3"],[303,16.4,nt,"scooters"],[290,3,.1,"plants"],[374,141.6,0,"scooters"],[383,141.6,0,"scooters"],[431,168,3.6,"news"],[417,170.4,nt,"cafe3"],[411.5,170.6,nt,"cafe3"],[394.5,140.8,0,"bins"],[274.5,17.5,nt,"cafe3"],[280,17.5,nt,"cafe3"],[276,2,.1,"bikes"],...[[375,2],[380,4],[386.9,0,1],[391.7,3],[398.3,1]].map(([r,t,e])=>[r,153.6+.236*(r-374),ha+.05*Math.sin(r*5),"car",t,e]),...[[418.5,5],[423.5,2],[430.5,0]].map(([r,t])=>[r,147.95+.058*(r-418.5),-nt/2-.058,"car",t]),[388,145.6,ha+nt,"bus"]].map(r=>[jn,...r])];function da(r,t){let e=je(r),{B:n,A:i}=e,s=(d,o,c,f,g,y=Qt,v=8)=>i.turn(d,o,c,f,g,y,v),a=(d,o,c,f,g=Nt,y=5)=>r.rod(d,o,c,f,g,y),h=(d,o,c,f,g,y,v,w=.045)=>{for(let p=0;p<v;p++){let T=G(d,c,p,1),R=G(d,c,p,2),P=1-Math.max(Math.abs(T*2-1),Math.abs(R*2-1));e.ball(d+(T-.5)*f,o+P*w*2.2,c+(R-.5)*g,w*(.85+.3*G(p,3)),y[p%y.length],gt,1,5)}},u=(d,o,c,f,g={})=>{let y=g.w??.46,v=.34,w=.2;for(let p of[-1,1]){for(let T=0;T<3;T++)n(d,o+.04+.065*T,c+p*v/2,y,.055,.016,"#a98a5c",Nt);n(d+p*y/2,o+.1,c,.016,.19,v,"#98784c",Nt)}n(d,o+.06,c,y-.02,.03,v-.02,"#8a6c44",Nt,{ao:.6}),f&&h(d,o+.13,c,y*.86,v*.82,f,g.n??15,g.r??.046)},l=(d,o,c,f,g,y=12)=>{s(d,o,c,[[0,f*.72],[.06,f*.8],[.2,f],[.23,f*1.05],[.2,f*.9]],"#9a7a4a",gt,10),g&&h(d,o+.2,c,f*1.5,f*1.5,g,y,.044)},m=(d,o,c=1,f="#7a5a38")=>{s(d,0,o,[[0,.25*c],[.22*c,.31*c],[.45*c,.33*c],[.68*c,.31*c],[.9*c,.25*c],[.885*c,.22*c],[.885*c,.001]],f,Nt,12);for(let g of[.1,.28,.62,.8])s(d,g*c,o,[[-.02,.29*c+.045*Math.sin(g*3.3)*c],[.02,.295*c+.045*Math.sin(g*3.3)*c]],"#3a3632",bt,12)},S=(d,o,c,f="#b8a680")=>{r.sheet((g,y)=>{let v=g*2*nt,w=y*nt,p=Math.sin(w)**.6;return[d+Math.cos(v)*p*.24*c*(1+.1*Math.cos(v*3+d)),.34*c-.34*c*Math.cos(w),o+Math.sin(v)*p*.2*c]},9,6,f,gt,{ao:(g,y)=>.55+.45*y}),s(d,.66*c,o,[[0,.06*c],[.05,.035*c],[.11*c,.09*c]],f,gt,6)},A=(d,o,c,f="#5a4030",g=0)=>r.face(d,0,o,Math.cos(c),Math.sin(c),()=>{let y=g?bt:Nt,v=g?.011:.016;for(let w of[-1,1])a([w*.18,0,.18],[w*.17,.45,.16],v,f,y),a([w*.18,0,-.19],[w*.17,.88,-.22],v,f,y);n(0,.455,0,.4,.03,.38,g?f:"#a88a58",g?bt:gt);for(let w of g?[.62,.72,.82]:[.66,.8])n(0,w,-.205,.36,g?.03:.06,.018,f,y)}),I=(d,o,c,f="#d8d2c4")=>{s(d,0,o,[[0,.2],[.03,.19],[.05,.03],[.7,.025],[.71,.1]],c,bt,8),s(d,.715,o,[[0,.33],[.03,.335],[.031,.001]],f,Qt,14)},L=(d,o)=>{s(d,.747,o,[[0,.055],[.008,.06],[.01,.02],[.045,.032],[.044,.026]],"#ece8de",Qt,7)},M=(d,o,c,f,g,y=-o/2)=>{let v=Math.round(d/.36);for(let w=0;w<v;w++){let p=-d/2+d*w/v,T=-d/2+d*(w+1)/v,R=g[w%g.length],P=(b,D)=>[b,Et(f,c,D)-.05*Math.sin(D*nt)-.02*Math.sin(b*3),y+o*D];for(let b of[1,-1])r.sheet((D,F)=>P(Et(p,T,D),F),1,3,R,U.awning,{side:b,ao:b>0?1:.62});for(let b of[1,-1])r.quad([P(p,1),P(T,1),[T,c-.2,y+o],[(p+T)/2,c-.25,y+o]].map(D=>D),[0,0,b],R,U.awning,[1,1,.9,.9])}},E={stall(d,o){let g=o?"#6a5238":"#5f4a32";for(let w of[-1,1])a([w*2.7/2,0,-1.25/2],[w*2.7/2,2.45,-1.25/2],.032,g),a([w*2.7/2,0,1.25/2+.1],[w*2.7/2,2.12,1.25/2+.1],.032,g);n(0,.8,.05,2.7-.1,.05,1.25-.15,"#8a6c48",Nt);for(let w of[-1,1])for(let p of[-1,1])n(w*(2.7/2-.25),.4,p*.36+.05,.07,.78,.07,g,Nt);r.sheet((w,p)=>[(w-.5)*(2.7-.12),.8-.52*p,1.25/2-.02+.03*Math.sin(w*26)*p],22,2,o?"#c8c0ac":"#a89878",gt,{side:-1,ao:(w,p)=>1-.35*p}),M(2.7+.35,1.25+.55,2.12,2.5,o?["#c8bfa8","#8f4a3a"]:["#b8ab8c","#a89a7a","#b0a284"],-1.25/2-.1);let y=Qe[d],v=Object.values(Qe);if(d==="fish")for(let w=0;w<4;w++){n(-1+.66*w,.85,.1,.6,.05,.72,"#9a8460",Nt);for(let p=0;p<8;p++){let T=-1.22+.66*w+.14*(p%4),R=-.1+.36*(p>>2);r.sheet((P,b)=>{let D=P*2*nt,F=b*2-1,B=.03*Math.sqrt(Math.max(0,1-F*F))+(b>.9?.022:0);return[T+Math.cos(D)*B+.05*F*F,.895+Math.sin(D)*B*.8,R+F*.15]},6,6,y[(w+p)%3],bt)}}else for(let w=0;w<5;w++)for(let p=0;p<2;p++){let T=w<3?y:v[(w*2+p+Math.round(G(d.length,w)*5))%7];r.face(-1.02+.51*w,.83+.1*(1-p),-.14+.4*p,1,0,()=>u(0,0,0,T))}for(let w=0;w<3;w++)u(-1.1+.9*w,0,1.25/2+.34,w%2?v[(w+2)%7]:y);if(l(1.25,0,1.25/2+.38,.22,y),o){n(.35,1.2,-.3,.02,.55,.02,"#8a7a5a",bt),n(.35,1.46,-.3,.5,.02,.02,"#8a7a5a",bt);for(let w of[-1,1])a([.35+w*.24,1.46,-.3],[.35+w*.24,1.16,-.3],.004,"#8a7a5a",bt,3),s(.35+w*.24,1.13,-.3,[[0,.03],[.02,.1],[.03,.1]],"#b89a4a",bt,9)}},bench3(d){n(0,.62,0,2.4,.05,.62,"#8a6c48",Nt);for(let c of[-1,1])for(let f of[-1,1])a([c*1.05,0,f*.24],[c*.98,.62,f*.2],.03,"#5f4a32");if(r.sheet((c,f)=>[(c-.5)*2.4*.9,.655+.012*Math.sin(c*20),(f-.5)*.56],10,2,"#b8ab8c",gt,{side:-1}),d==="white"||d==="red")for(let c=0;c<6;c++){let f=["#7a3a34","#4a5a78","#c8b890","#5f6a44","#a8803c","#6a4a5c"][c];s(0,0,0,[[0,0]],f),a([-.95+.34*c,.72+0*c,-.18],[-.95+.34*c,.72,.2],.075,f,gt,9),c%2&&a([-.8+.34*c,.86,-.18],[-.8+.34*c,.86,.2],.07,["#8f8470","#4a4038","#b05a3a"][c>>1],gt,9)}else for(let c=0;c<9;c++)s(-.95+.24*c,.66,-.1+.2*(c%2),[[0,.05],[.05,.09],[.14,.1],[.2,.05],[.24,.06],[.235,.045]],["#a8643c","#b87848","#8f5430"][c%3],Qt,9)},hens(){for(let d=0;d<2;d++){let o=-.55+1.1*d;n(o,.03,0,.9,.05,.6,"#8a6c48",Nt),n(o,.56,0,.9,.04,.6,"#8a6c48",Nt);for(let c=0;c<9;c++)for(let f of[-1,1])a([o-.42+.105*c,.05,f*.28],[o-.42+.105*c,.55,f*.28],.009,"#a98a5c",Nt,4);for(let c=0;c<3;c++){let f=o-.26+.26*c,g=["#a86a3a","#d8cfb8","#5a3a2c"][(c+d)%3];e.ball(f,.2,0,.115,g,gt,.9,7),e.ball(f+.07,.32,.06,.05,g,gt,1,6),e.ball(f+.08,.375,.07,.018,"#b8382a",gt,1,4),a([f-.09,.24,-.04],[f-.19,.34,-.08],.03,g,gt,4)}}},barrels(){m(-.7,0),m(0,-.12,1,"#6a4e32"),m(.68,.05,.9),r.rod([-.3,.28,.62],[.45,.28,.5],.26,"#8a6a44",Nt,12),n(.1,.03,.9,.9,.05,.08,"#6a5238",Nt)},sacks(){S(-.6,0,1),S(-.05,.1,1.05,"#a8946c"),S(.5,-.05,.95),S(.2,.5,.8,"#c0b08c"),l(-.5,0,.55,.24,Qe.brown,14)},trough(){let d="#a8a090";n(0,.3,0,2.5,.6,.14,d,Qt,{rot:[0,0,0]});for(let o of[-1,1])n(0,.3,o*.42,2.5,.6,.14,d,Qt),n(o*1.18,.3,0,.14,.6,.9,d,Qt);n(0,.46,0,2.3,.03,.8,"#4a6068",U.glass,{ao:.9}),n(0,.9,-.62,.5,1.8,.26,d,Qt),n(0,1.86,-.62,.66,.12,.36,"#bdb5a4",Qt),e.mask(0,1.3,-.47,.2,"#bdb5a4",1,{lod:1}),a([0,1.22,-.42],[0,1.17,-.22],.016,"#3a3632",bt),r.sheet((o,c)=>[(o-.5)*.02,Et(1.17,.47,c*c),-.22+.16*c],2,5,"#b8c8c8",U.glass,{})},cafe(){for(let d of[-.85,.85])I(d,0,"#2a2826"),L(d-.12,.05),L(d+.14,-.08),A(d-.62,.02,nt/2,"#4a3024"),A(d+.6,.04,-nt/2,"#4a3024")},cafe3(){for(let d of[-.9,.9])for(let o of[-.55,.55])d>0&&o>0||(n(d,.72,o,.68,.03,.68,"#e0dcd2",gt),a([d,0,o],[d,.72,o],.025,"#6a6c6e",bt),n(d,.01,o,.44,.02,.44,"#6a6c6e",bt),L(d-.1,o+.05),L(d+.12,o-.1),A(d-.62,o,nt/2,"#7a6a58",1),A(d+.62,o,-nt/2,"#7a6a58",1));a([0,0,0],[0,2.55,0],.03,"#c8c4b8",bt,7),n(0,.05,0,.6,.1,.6,"#8a8a88",Qt);for(let d=0;d<8;d++){let o=d/8*2*nt,c=(d+1)/8*2*nt,f=(y,v,w)=>[Math.cos(y)*v,w,Math.sin(y)*v],g=d%2?"#e4ddcc":"#dcd3be";for(let y of[1,-1])r.quad(y>0?[f(c,1.75,2.18),f(o,1.75,2.18),[0,2.66,0],[0,2.66,0]]:[f(o,1.75,2.18),f(c,1.75,2.18),[0,2.66,0],[0,2.66,0]],[Math.cos((o+c)/2)*.25*y,y,Math.sin((o+c)/2)*.25*y],g,U.awning,y>0?[1,1,1,1]:[.72,.72,.6,.6]);for(let y of[1,-1])r.quad([f(o,1.75,2.18),f(c,1.75,2.18),f(c,1.76,2.02),f(o,1.76,2.02)],[Math.cos((o+c)/2)*y,0,Math.sin((o+c)/2)*y],g,U.awning)}},flowers(){let d=[["#c84a5a","#d8707a"],["#e0d8c8","#f0ead8"],["#d8a83a","#e0c060"],["#8a5a9a","#a87ab0"],["#c8603a","#d88050"]];for(let o=0;o<3;o++)n(0,.1+.19*o,.42-.34*o,2.1,.05,.32,"#7a5c3c",Nt);for(let o=0;o<15;o++){let c=o/5|0,f=-.84+.42*(o%5),g=.42-.34*c,y=.13+.19*c,v=d[(o*2+c)%5];s(f,y,g,[[0,.085],[.17,.115],[.18,.1]],o%3?"#8a8c88":"#a8643c",o%3?bt:Qt,8);for(let w=0;w<11;w++){let p=G(o,w)*6.28,T=.13*Math.sqrt(G(w,o)),R=y+.26+.14*G(o,w,3);e.ball(f+Math.cos(p)*T,R,g+Math.sin(p)*T,.03,w%4?v[w%2]:"#5a6a34",gt,.8,4)}for(let w=0;w<4;w++)n(f+.08*Math.cos(w*1.6),y+.22,g+.08*Math.sin(w*1.6),.02,.16,.02,"#4a5a2c",gt)}},kiosk(){let d="#34463c";for(let o=0;o<6;o++){let c=o/6*2*nt,f=(o+1)/6*2*nt,g=(w,p,T)=>[Math.cos(w)*p,T,Math.sin(w)*p],y=[Math.cos((c+f)/2),0,Math.sin((c+f)/2)],v=(w,p,T,R,P,b=Nt)=>r.quad([g(f,w,p),g(c,w,p),g(c,T,R),g(f,T,R)],y,P,b);if(v(.8,0,.8,.95,d),v(.84,.95,.84,1,"#4a5c50"),o===1)v(.6,1,.6,2.1,"#1c1a18");else{v(.78,1,.78,2.1,"#c8bfa8",gt);for(let w=0;w<4;w++)for(let p=0;p<2;p++){let T=Et(c,f,.28+.44*p),R=1.14+.24*w,P=Math.cos((c+f)/2),b=Math.sin((c+f)/2),D=g(T,.79,R);n(D[0]*1+P*0,R,D[2],.02,.2,.26,G(o,w,p)<.5?"#e8e0cc":"#d8ccb0",gt,{rot:[0,-(c+f)/2,0]})}}v(.8,2.1,.84,2.28,"#3a4c42"),v(1.02,2.28,.1,2.86,"#5a6a5c",bt)}s(0,2.82,0,[[0,.12],[.08,.14],[.16,.05],[.34,.02]],"#3a4c42",bt,8)},crates(d){for(let o=0;o<4;o++)u(-.8+.53*o,0,0,o%2?null:Qe[d]);u(-.5,.21,0,Qe[d]),u(.1,.21,.02,Qe.green),l(.75,0,.42,.2,Qe[d])},seat(){for(let d=0;d<4;d++)n(0,.46,-.18+d*.13,1.8,.04,.1,"#5f4630",Nt);for(let d of[-.75,.75])n(d,.23,0,.06,.46,.45,"#22201e",bt),n(d,.7,-.3,.05,.5,.05,"#22201e",bt);for(let d=0;d<3;d++)n(0,.62+d*.14,-.27-d*.02,1.8,.1,.03,"#5f4630",Nt)},scooters(){let d=["#b8bab8","#7a2a28","#2c3a4c","#d8d2c4","#3a3c3a","#8a9a8c"];for(let o=0;o<6;o++){let c=-2.2+.88*o,f=d[(o*5+1)%6],g=y=>{for(let w of[1])s(0,0,0,[[0,0]],f);let v=10;for(let w=0;w<v;w++){let p=w/v*2*nt,T=(w+1)/v*2*nt;a([c,.23+Math.cos(p)*.185,y+Math.sin(p)*.185],[c,.23+Math.cos(T)*.185,y+Math.sin(T)*.185],.055,"#22211f",gt,5)}e.ball(c,.23,y,.1,"#9a9c9c",bt,1,6)};g(.62),g(-.55),r.sheet((y,v)=>{let w=y*2*nt;return[c+Math.cos(w)*(.14+.03*Math.sin(v*nt)),.5+.16*Math.sin(w)+.12*v*(1-v)*2,Et(-.85,.02,v)]},8,4,f,bt),n(c,.3,.17,.32,.05,.44,"#3a3a38",bt),r.quad([[c-.2,.32,.38],[c+.2,.32,.38],[c+.17,.95,.46],[c-.17,.95,.46]],[0,0,-1],f,bt),r.quad([[c+.2,.32,.4],[c-.2,.32,.4],[c-.17,.95,.48],[c+.17,.95,.48]],[0,.1,1],f,bt),a([c,.3,.56],[c,1.02,.42],.03,"#4a4a48",bt),a([c-.32,1.04,.36],[c+.32,1.04,.36],.018,"#2a2a28",bt),e.ball(c,.98,.47,.085,"#d8dcd8",bt,1,7),n(c,.74,-.36,.27,.09,.68,"#2a2826",gt),o%3===0&&n(c,.95,-.78,.36,.3,.34,"#3a3c3c",bt);for(let y of[-1,1])a([c+y*.28,1.06,.38],[c+y*.36,1.24,.4],.008,"#2a2a28",bt,4)}},news(){n(0,1.35,0,3.4,2.5,1.5,"#3f5148",gt),n(0,2.68,0,3.9,.14,2,"#4d6056",gt),n(0,1.55,.765,2.3,1.5,.03,"#1f1d1b",gt);for(let d=0;d<12;d++)n(-1.02+.186*d,1,.84,.15,.22,.03,["#d8d0c0","#b85040","#4a6a88","#d8b048","#8a9a70"][d%5],gt,{rot:[-.4,0,0]});for(let d=0;d<10;d++)n(-1+.22*d,1.34,.8,.17,.24,.02,["#4a6a88","#e0d8c8","#a84838","#d0a848"][d%4],gt);n(0,.84,.88,2.4,.04,.36,"#5a6c60",gt);for(let d of[-1,1])for(let o=0;o<6;o++)n(d*1.4,.9+.28*o,.79,.34,.24,.02,["#e0d8c8","#b85040","#5a7a98"][(o+(d>0?1:0))%3],gt)},bikes(){for(let d=0;d<4;d++){let o=-1.2+.75*d,c=["#a83a2c","#3a5a6a","#d0ccc0","#4a6a44"][d],f=g=>{for(let y=0;y<14;y++){let v=y/14*2*nt,w=(y+1)/14*2*nt;a([o,.34+Math.cos(v)*.33,g+Math.sin(v)*.33],[o,.34+Math.cos(w)*.33,g+Math.sin(w)*.33],.014,"#262422",bt,4)}for(let y=0;y<6;y++)a([o,.34,g],[o,.34+Math.cos(y)*.32,g+Math.sin(y)*.32],.003,"#a8aaaa",bt,3)};f(.52),f(-.52);for(let[g,y]of[[[.3,-.02],[.74,-.16]],[[.3,-.02],[.72,.4]],[[.72,-.15],[.76,.38]],[[.3,-.02],[.34,-.52]],[[.72,-.15],[.34,-.52]],[[.94,.34],[.34,.52]]])a([o,g[0],g[1]],[o,y[0],y[1]],.017,c,bt);a([o,.72,-.15],[o,.88,-.2],.012,"#8a8c8c",bt),n(o,.91,-.21,.12,.05,.24,"#2a2624",gt),a([o-.25,.98,.3],[o+.25,.98,.3],.012,"#2a2826",bt),i.arc?.(),a([o+.25,0,-.3],[o+.25,.72,-.3],.02,"#8a8c8a",bt),a([o-0,.72,-.3],[o+.25,.72,-.3],.02,"#8a8c8a",bt)}},hand(d){for(let o of[-1,1]){for(let f=0;f<14;f++){let g=f/14*2*nt,y=(f+1)/14*2*nt;a([o*.66,.52+Math.cos(g)*.5,Math.sin(g)*.5-.15],[o*.66,.52+Math.cos(y)*.5,Math.sin(y)*.5-.15],.034,"#4a3826",Nt,5),f%2&&a([o*.66,.52,-.15],[o*.66,.52+Math.cos(g)*.48,Math.sin(g)*.48-.15],.019,"#6a5034",Nt,4)}a([o*.58,.52,-.15],[o*.74,.52,-.15],.07,"#4a3826",Nt,7),a([o*.4,.7,-1.05],[o*.34,.46,1.85],.032,"#7a5c3a",Nt,6);for(let f=0;f<6;f++)a([o*.5,.72,-.95+.36*f],[o*.54,1.06,-.97+.37*f],.016,"#7a5c3a",Nt,4);a([o*.545,1.06,-1],[o*.545,1.06,.92],.02,"#6a4e30",Nt,5)}a([-.36,.47,1.75],[.36,.47,1.75],.022,"#6a4e30",Nt,5);for(let o=0;o<7;o++)n(-.45+.15*o,.735,-.05,.14,.03,1.95,o%2?"#8a6a44":"#9a7a50",Nt);for(let o of[-1,1])a([o*.36,.6,.95],[o*.36,0,1.05],.024,"#6a4e30",Nt,5);if(d==="sacks")for(let o=0;o<5;o++)r.face(0,.75,0,1,0,()=>S(-.24+.48*(o%2),-.66+.52*(o>>1),.92,["#b8a680","#a8946c","#c0b090"][o%3]));else if(d==="barrels")for(let o=0;o<2;o++)r.face(0,.75,0,1,0,()=>m(0,-.55+.8*o,.86,["#7a5a38","#6a4c30"][o]));else for(let o=0;o<4;o++)r.face(0,.75,0,1,0,()=>l(-.25+.5*(o%2),0,-.58+.62*(o>>1),.235,Qe[d]??["#d8b83a","#c8a030","#a8b050"],16))},works(){for(let[d,o]of[[-1.1,-1.1],[1.1,-1.1],[-1.1,1.1],[1.1,1.1]])s(d,0,o,[[0,.17],[.03,.17],[.031,.12],[.28,.075]],"#c8552c",gt,8),s(d,0,o,[[.28,.075],[.42,.05]],"#e8e4da",gt,8),s(d,0,o,[[.42,.05],[.62,.022],[.621,.001]],"#c8552c",gt,8);s(0,.015,0,[[0,.34],[.012,.34],[.013,.28],[.006,.27],[.006,.001]],"#2a2826",bt,16),n(.72,.07,0,.66,.1,.66,"#5a5650",bt),n(-.55,.16,.5,.44,.26,.24,"#a83a2c",bt),a([-.33,.3,.5],[-.77,.3,.5],.012,"#8a8c8a",bt)},bus(){let d=(o,c,f,g)=>n(o,.006,c,f,.012,g,"#b08a2c",Qt,{skip:"-y"});for(let[o,c]of[[-.95,[[-.24,0,.11,1.7],[0,-.8,.5,.14],[0,0,.5,.14],[0,.8,.5,.14],[.22,-.4,.11,.66],[.22,.4,.11,.66]]],[0,[[-.24,-.05,.11,1.6],[.24,-.05,.11,1.6],[0,.8,.5,.14]]],[.95,[[0,-.8,.5,.14],[0,0,.5,.14],[0,.8,.5,.14],[-.24,-.4,.11,.66],[.24,.4,.11,.66]]]])for(let[f,g,y,v]of c)d(o+f,g,y,v)},car(d=0,o){let c=["#dcdad2","#8e9294","#2c3a4c","#7a2826","#3a3c3c","#5c6a5c"][d],f="#1b1b1a",g=(b,D)=>{let F=D*(b.length-1),B=Math.min(b.length-2,F|0),N=F-B;return b[B].map((k,z)=>Et(k,b[B+1][z],N))},y=(b,D)=>Math.sign(b)*Math.abs(b)**D,v=[1,.9,1.05,.87,.96,1.08][d],w=[[-2.02,.55,.6],[-2,.8,.76],[-1.92,1,.84],[-1.4,1.04,.88],[-.4,1.02,.89],[.6,1,.885],[1.1,.97,.87],[1.6,.9,.82],[1.92,.76,.74],[2.04,.52,.58]],p=(b,D)=>{let[F,B,N]=g(w,D),k=b*nt;return[-y(Math.cos(k),.3)*N,.25+(B-.25)*Math.sin(k)**.42,F*v]},T=[[-1.93,1,.62,.76],[-1.72,1.46,.6,.78],[-1,1.575,.62,.79],[-.1,1.57,.62,.79],[.42,1.46,.6,.78],[1.22,.98,.64,.76]],R=(b=0)=>(D,F)=>{let[B,N,k,z]=g(T,F),V=D*nt,H=Math.sin(V)**.45;return[-y(Math.cos(V),.42)*Et(z,k,H)*(1+b),.95+(N-.95)*H+b,B*v]};r.sheet(p,14,18,c,gt,{ao:(b,D)=>.55+.45*Math.min(1,Math.sin(b*nt)*1.4)}),r.sheet(R(),12,12,"#2c3436",U.glass);let P=R(.012);r.sheet((b,D)=>P(.26+.48*b,.21+.56*D),8,7,c,gt);for(let[b,D]of[[.02,.2],[.43,.45],[.78,.99]])for(let F of[0,1])for(let N=0;N<4;N++){let k=z=>P(F?1-(.1+.17*z/4):.1+.17*z/4,Et(b,D,z/4));a(k(N),k(N+1),.026,c,gt,5)}n(0,.006,0,1.52,.008,3.5*v,"#121213",Qt,{ao:.4}),n(0,.42,2*v,1.42,.24,.1,f,gt),n(0,.62,2.02*v,.8,.1,.05,f,gt),n(0,.44,-1.98*v,1.42,.24,.1,f,gt),n(0,.27,0,1.5,.12,3.5*v,f,gt,{ao:.3});for(let b of[-1,1])n(b*.868,.36,0,.03,.1,1.75,f,gt);n(0,.44,2.055*v,.5,.11,.01,"#dcdad2",gt),n(0,.66,-2.02*v,.5,.11,.02,"#dcdad2",gt);for(let b of[-1,1]){n(b*.58,.76,1.93*v,.26,.1,.07,"#e4e6e2",U.glass),n(b*.7,.92,-1.96*v,.12,.26,.06,"#8a2018",gt),n(b*.95,1.08,.74*v,.16,.12,.08,c,gt),a([b*.895,.84,-.12],[b*.898,.84,.06],.012,f,gt,4);{let B=R(.018),N=b>0?.91:.09,k=z=>{let V=B(N,z);return[V[0],V[1]-.02,V[2]]};for(let z=0;z<7;z++)a(k(.06+.88*z/7),k(.06+.88*(z+1)/7),.011,f,gt,4);for(let z of[.22,.44,.6,.76]){let V=H=>B(b>0?.91-.15*H/3:.09+.15*H/3,z);for(let H=0;H<3;H++)a(V(H),V(H+1),.015,f,gt,4)}}a([b*.893,.34,.42],[b*.888,.97,.46],.006,f,gt,3),a([b*.893,.34,-.46],[b*.888,.99,-.48],.006,f,gt,3);for(let D of[-1.24*v,1.26*v]){let F=(B,N,k)=>r.sheet((z,V)=>{let H=z*2*nt,[K,j]=g(B,V);return[b*(.832+j),.315+Math.cos(H)*K,D+Math.sin(H)*K]},14,B.length-1,N,k,{side:b});F([[.4,.055],[.36,.068],[.31,.05]],"#1a1a19",gt),F([[.315,-.1],[.312,.045],[.285,.068],[.215,.066]],"#232221",gt),F([[.215,.062],[.19,.04],[.07,.052],[.001,.06]],"#9a9c9c",bt);for(let B=0;B<5;B++){let N=B*1.257;a([b*.899,.315+Math.cos(N)*.06,D+Math.sin(N)*.06],[b*.887,.315+Math.cos(N)*.17,D+Math.sin(N)*.17],.016,"#5a5c5c",bt,4)}}}o&&n(0,1.65,-.45,.42,.13,.14,"#e8e2c8",bt)},plants(){for(let d=0;d<3;d++){let o=-1.1+1.1*d;n(o,.28,0,.86,.54,.44,"#8a8a84",Qt);for(let c=0;c<46;c++){let f=G(d,c)*.8-.4,g=G(c,d)*.36-.18,y=.55+.45*G(d,c,2)*(1-Math.abs(f)),v=.07+.05*G(c,3),w=G(c,5)*6.28;r.quad([[o+f-Math.cos(w)*v,y,g-Math.sin(w)*v],[o+f,y-.05,g],[o+f+Math.cos(w)*v,y+.02,g+Math.sin(w)*v],[o+f,y+.09,g+.02]],[Math.cos(w)*.3,.8,Math.sin(w)*.3],["#4d5a2c","#66703a","#3c4a26","#5a6a34"][c%4],gt,[.7,.6,1,1],G(c))}}},bins(){for(let d=0;d<4;d++){let o=-1.1+.74*d,c=["#4a5a48","#c8a83a","#3a5a7a","#5a5c5a"][d];n(o,.58,0,.56,.86,.62,c,bt,{ao:[.7,1]}),n(o,1.05,.02,.6,.1,.7,c,bt);for(let f of[-1,1])e.ball(o+f*.22,.1,-.24,.09,"#262422",gt,1,6)}}};if(t)return E;for(let[[d,o],c,f,g,y,...v]of Zl)r.when(d,o,0),r.face(c,Pt(c,f),f,Math.cos(g),Math.sin(g),()=>E[y](...v));let x=(d,o,c,f,g,y,v=Qt,w=.012)=>r.face(d,Pt(d,o),o,Math.cos(c),Math.sin(c),()=>n(0,w/2,0,f,w,g,y,v,{skip:"-y"})),_=(d,o,c,f=.28,g=.07,y="#b3ada0")=>{r.when(o,c,0);for(let v=0;v<d.length-1;v++){let[w,p]=d[v],[T,R]=d[v+1],P=Math.hypot(T-w,R-p),b=Math.max(1,Math.round(P/1.35)),D=Math.atan2(-(R-p),T-w);for(let F=0;F<b;F++){let B=(F+.5)/b,N=Et(w,T,B),k=Et(p,R,B);x(N,k,D,P/b-.02,f,["#b3ada0","#a59f92","#bbb5a8"][G(v,F,b)*3|0],Qt,g*(.9+.2*G(F,v)))}}},C=(d,o,c)=>{r.when(o,c,0);for(let f=0;f<d.length-1;f++){let[g,y]=d[f],[v,w]=d[f+1],p=Math.hypot(v-g,w-y),T=Math.max(1,Math.round(p/.9)),R=Math.atan2(-(w-y),v-g);for(let P=0;P<T;P++){let b=(P+.5)/T;x(Et(g,v,b),Et(y,w,b),R,p/T-.015,.34,["#7f7a70","#8d877c","#747068"][G(f,P,7)*3|0],Qt,.008)}}};_([[-8.5,16.5],[-15,11],[-30.5,-4],[-46,-19.5+0],[-55,-28.5]].map(([d,o])=>[d+2.6,o-2.6]),6.5,99),_([[-10.5,-20.5],[-20.5,-30.5],[-36.5,-47.5]].map(([d,o])=>[d-2.3,o+2.3]),6.5,99),_([[-80.5,-25.5],[-82.3,-44],[-83,-49],[-77,-62]].map(([d,o])=>[d+2.4,o]),6.5,99),C([[-4,1],[-16,-8],[-30,-19],[-45,-32],[-58,-43],[-69,-57]],2,6.6),C([[-8.5,16.5],[-15,11],[-30.5,-4],[-46,-19.5],[-55,-28.5]].map(([d,o])=>[d+2.9,o-2.9]),6.6,99),_([[259.5,17.4],[309,16.2]],6.5,99),_([[261,3.6],[294,5.2],[300,9]],6.5,99),_([[372,159],[412,170.6],[432,169]],6.9,8.5),_([[372,142.6],[411,142.8]],6.9,8.5),_([[366,143.2],[411,143.2],[414,146],[440,147.5],[469,149.4]],8.5,99),_([[353,149.9],[374,155.3],[402,161.7],[414,163.6],[429,163.6]],8.5,99),_([[439,160.7],[469,158.7]],8.5,99),r.when(6.7,99,0);for(let[d,o]of[[-24,-9],[-41,-29],[-57,-39],[-66,-52],[-33,-27],[-12,3],[270,10],[291,11],[392,149],[408,160],[425,154],[40,-.2],[88,.3],[132,-.3],[190,.2],[233,-.1]]){let c=Pt(d,o);s(d,c,o,[[0,.29],[.014,.29],[.0145,.24],[.01,.23],[.01,.001]],"#5a5650",bt,16)}for(let[d,o,c]of[[-20,5,.78],[-38,-13.2,.78],[-49.6,-24.8,.78],[-26,-34.6,.78],[268,16.7,0],[390,163,.2],[60,-3.1,0],[110,3.1,0],[165,-3.1,0],[215,3.1,0]]){x(d,o,c,.62,.42,"#4a4744",bt,.012);for(let f=0;f<5;f++)x(d+Math.cos(c)*(-.24+.12*f),o-Math.sin(c)*(-.24+.12*f),c,.05,.34,"#1d1b1a",bt,.016)}r.when()}var fa=(r,t)=>Math.atan2(r,t),Ut=2.48,kn=-.66;var tn=(r,t,e,n)=>n.map(([i,s],a)=>{let h=a<2?-1:1,u=a%2?-1:1,l=h*.85+(a%2?-.62:.6),m=Math.cos(e),S=Math.sin(e);return[i,s,r+l*m+.02*S,t-l*S+.02*m,e+(a%2?nt/2:-nt/2),{sit:1,c:.3+.25*(a%2)}]}),Ie=(r,t,e,n)=>n.map(([i,s],a)=>{let[h,u,l]=[[-.9,-.55,-1],[-.9,-.55,1],[.9,-.55,-1],[.9,-.55,1],[-.9,.55,-1],[-.9,.55,1]][a],m=h+l*.62,S=Math.cos(e),A=Math.sin(e);return[i,s,r+m*S+u*A,t-m*A+u*S,e-l*nt/2,{sit:1,c:.3+.2*(a%2)}]}),Ft=(r,t,e,n)=>n.map(([i,s,a],h)=>{let u=n.length,l=e+h/u*2*nt,m=u<3?.52:.6+.16*(u-3);return[i,s??0,r+Math.sin(l)*m,t+Math.cos(l)*m,l+nt,{c:.18+.14*(h%2),talk:1,...a}]}),It=(r,t,e,n,i)=>{let s=Math.cos(e),a=Math.sin(e);return[r+n*s+i*a,t-n*a+i*s]},Gt=(r,t,e,n,i)=>[...n.map(([s,a,h],u)=>[s,a,...It(r,t,e,h,-.98),e,{c:.45,n:.16,w:1}]),...i.map(([s,a,h,u])=>[s,a,...It(r,t,e,h,1.62),e+nt,{c:.3,n:.12,...u}])],pr=(r,t,e,n,i,s=[-16,-2.5],a=[-25,-17])=>[...Ft(...s,.5,r),...Ft(...a,1.3,t),...Ft(268.5,9.2,.2,e),...Ft(293,11.3,1,n),i],Ep=[[$n,[...pr([["noble","#a8a8b8"],["owner","#b8b0a0"]],[["carrier","#b0a890"],["porter","#a8b0a8"],["bearer","#b8a8a0"]],[["dame","#b0b8b8"],["maid","#c0b0a0"]],[["porter","#b0a8a8"],["seller","#b8b8a8"]],["carrier","#a8a090",-20.5,-9.5,2.2,{yoke:1}]),...Gt(-47.5,-41.5,kn,[["seller",0,.2]],[["maid","#c8b0a0",-.7,{basket:1}],["servant","#a8b0c0",.5]]),...Gt(-51.5,-45,kn,[["seller","#b8c0c8",-.3]],[["widow",0,-.2],["dame","#b8c0a8",.9]]),...Gt(-55.5,-48.6,kn,[["carrier","#b8b0a0",.1]],[["maid","#a8b0a0",-.6,{basket:1}],["priest","#b8a890",.5]]),...Gt(-71,-50.5,.6,[["seller","#c0a8a0",.1]],[["maid","#d0c0a8",.3,{basket:1}],["page","#a8b8a8",-.6]]),["seller","#a8a090",...It(-46,-18.5,Ut,0,-.85),Ut,{c:.5,w:1}],["dame","#c8a8a0",...It(-46,-18.5,Ut,-.3,1),Ut+nt,{c:.5}],["maid",0,...It(-46,-18.5,Ut,.5,1.15),Ut+nt,{}],["seller","#b8a080",...It(-50.6,-22.6,Ut,.1,-.85),Ut,{c:.5,w:1}],["servant",0,...It(-50.6,-22.6,Ut,-.2,1),Ut+nt,{c:.4}],["widow","#c8c8c8",...It(-25.5,2,Ut,0,-.85),Ut,{w:1}],["dame","#b0a8c0",...It(-25.5,2,Ut,.2,1.05),Ut+nt,{c:.4}],["carrier","#a8a8a0",...It(-79.5,-33,1.9,.1,1.1),1.9+nt,{w:1,c:.6}],["carrier",0,-70.2,-27.6,2.6,{yoke:1}],["maid","#b8a898",-67.6,-27.4,3.4,{c:.5,w:1}],["drover","#c8b8a0",-61,-32.6,1.2,{c:.2}],...Ft(-58,-34,.3,[["noble","#a8b0c0"],["noble"],["priest","#b8b0a8"]]),...Ft(-65.5,-46.5,1.1,[["carrier","#c0b0a0"],["bearer"],["bearer","#b0b8c0"]]),...Ft(-44,-31,.8,[["dame"],["widow","#c0b8c0"]]),...Ft(-74.6,-38.2,.2,[["servant","#b8a8a0"],["maid","#a8a8b8"]]),["priest","#a89880",-83.2,-40.5,1.4,{c:.5}],["priest","#a89880",-32.6,-31.4,-.5,{c:.55}],["grinder","#8a8070",-10.2,-17.4,.1,{sit:0,c:.55}],["mason","#a8a090",-61.5,-54,-.3,{w:1,c:.6}],...Gt(264,17.6,nt,[["seller",0,0]],[["maid","#b8c0a8",-.3,{basket:1}],["priest",0,.7]]),...Gt(303,16.6,nt,[["seller","#b8b0a0",0]],[["servant","#c0a8a0",.1]]),["carrier","#b8a890",288,4,nt,{w:1,c:.5}],...Ft(279,12.4,.4,[["noble","#b8a8a8"],["dame","#a8b8c0"]]),...Gt(-30.2,-13,2.48,[["seller","#a8b8a8",0]],[["maid","#c0a8a8",-.4,{basket:1}],["servant","#b8b0c0",.6]]),...Gt(-71.5,-33.2,nt,[["seller","#c0b0b8",.1]],[["widow","#b0b0b8",0]]),["porter","#b0a898",...It(-20,-17.7,.75,0,2.15),.75+nt,{c:.3}],["seller","#b8a8a0",...It(-23.5,-5.6,-2.4,1.05,0),-2.4-nt/2,{w:1,c:.45}],...Gt(300.5,11,-1.3,[["seller","#a8b0b8",0]],[["dame","#c0b0a0",-.4],["maid","#b0b8a8",.5,{basket:1}]]),["carrier","#a8a898",...It(286,8.6,.9,1.05,0),.9-nt/2,{w:1,c:.5}],["maid","#c8b0a8",...It(286,8.6,.9,-1.1,-.2),.9+nt/2,{basket:1}],["porter","#b8b0a0",276.3,3.3,nt,{w:1,c:.5}],["servant","#a8a8b8",283.5,15.2,2.4,{}],["page","#b8a898",274.2,12.6,1.9,{}],["priest","#a8a098",262.6,13.2,.9,{c:.5}],...Gt(386,154.5,nt,[["seller","#b0a8b0",0]],[["maid","#a8b8b8",.2,{basket:1}]]),["porter","#a8a8a0",...It(409,151,.3,0,2.15),.3+nt,{c:.3}],["widow","#8a847c",75.5,4.15,nt+.3,{c:.85}],["carrier","#8a8070",79.9,4.2,nt-.2,{c:.8}],["servant","#b8a898",76.3,3.2,-.7,{c:.7}],["priest","#a89880",254.8,10.6,.5,{c:.5}],["priest","#a89880",255.6,11.4,-2.4,{c:.4}],["drover","#b0a890",-66.9,-31.6,-2,{c:.5}],...Gt(380,141.2,0,[["seller","#b8a8a0",0]],[["maid","#b0b8c0",-.4,{basket:1}],["widow",0,.5]]),["drover","#c0b098",419.2,168.2,.4,{c:.4}],["maid","#c8b8a8",415.6,169.4,.2,{c:.5,w:1}],["carrier","#b0a898",400.8,142.6,nt,{w:1,c:.6}],["carrier",0,395.4,142.2,nt,{w:1,c:.6}],...Ft(398,157.4,.5,[["carrier","#c0b8a8"],["mason","#a8a8a0"],["seller"]]),...Ft(388,151,.2,[["maid","#b8c0c8"],["widow"]]),["mason2","#b8b0a0",409,161,1,{c:.5}],["maid","#c0a8a0",-73.5,-54.8,.6,{basket:1}]]],[Jn,[...pr([["gent","#b0a8a8"],["lady","#a8b8c0"]],[["clerk93","#a8b0a8"],["gent","#b8b0a8"],["curate",""]],[["lady","#c0b0b0"],["girl93","#c8c0b0"]],[["gent","#a8a8b8"],["coachman","#b0a8a0"]],["mezzaro","#c0b8b0",-20.5,-9.5,2.2,{basket:1}]),...Gt(-47.5,-41.5,kn,[["market","#b0b8c8",.2]],[["mezzaro","#d0c8c0",-.7],["lady","#b8a8b8",.5]]),...Gt(-51.5,-45,kn,[["market",0,-.3]],[["nurse","#b8b8c8",-.4],["girl93","#d8c0b8",.25],["clerk93","#a8b0c0",1.1]]),...Gt(-55.5,-48.6,kn,[["carter","#b8c0c0",.1]],[["mezzaro","#b8c0d0",-.5],["lady","#c8b890",.6]]),...Gt(-71,-50.5,.6,[["market","#c8a8a0",0]],[["mezzaro",0,.3],["boy","#a8a890",-.7]]),...tn(-46.6,-19,Ut,[["gent","#a8b0c0"],["gent"],["lady","#c8b0b8"],["gent","#b8a890"]]),...tn(-50.4,-22.2,Ut,[["gent","#b0a8a0"],["clerk93"],["lady","#a8b8c8"],["lady","#c8c0a0"]]),...tn(-53.6,-25.2,Ut,[["gent","#a8a8b0"],["lady","#b8c8b0"]]),["usher","#b8b0a8",...It(-48.6,-20.5,Ut,0,-.9),Ut,{c:.8}],["market","#d0b8b8",...It(-77,-45,1.5,.2,-.9),1.5,{w:1,c:.45}],["lady","#c8b0a0",...It(-77,-45,1.5,-.2,1.3),1.5+nt,{c:.5}],["gent","#a8b0b8",-79.5+1.5,-33-.1,-1.5,{c:.7}],["clerk93","#b8b8a8",-78.4,-31.2,-2.2,{c:.6}],["boy","#b8a890",-63.5,-37.4,1,{c:.95,paper:1}],["market","#a8b0a8",...It(-26.4,1,Ut,0,-.9),Ut,{w:1,c:.4}],["gent","#c0b0a0",...It(-26.4,1,Ut,.1,1.3),Ut+nt,{c:.5}],["carter","#c0b0a0",-58.8,-53.6,2.6,{w:1,c:.6}],["carter","#a8b0b8",-56.6,-53.2,-2.2,{w:1,c:.6,sack:1}],["carter",0,-36.6,-36.8,2.6,{w:1,c:.5}],["coachman","#b0a8a0",-34.6,-17.9,2.2,{c:.2}],["coachman","#a8a8b0",-33.4,-18.4,-2.6,{c:.3}],["nurse","#c0b8c8",...It(-60,-22.5,2.9,-.4,.02),2.9,{sit:1}],["nurse",0,...It(-60,-22.5,2.9,.35,.02),2.9,{sit:1}],["girl93","#c8b8a0",-60.8,-25,.5,{c:.5}],["boy","#a8b8c0",-59.9,-25.4,-.9,{c:.5}],...Ft(-57,-35,.3,[["gent","#b8a8a0"],["lady","#a8b8a8"],["gent"]]),...Ft(-43,-30.6,.8,[["curate"],["lady","#a8a8b0"]]),...Ft(-67,-43,1.1,[["gent","#a8b0b8"],["clerk93","#c0b8a8"],["gent","#c8b8a0"]]),...Ft(-73,-27.6,.2,[["lady","#c8a8a8"],["lady","#b8c0c8"]]),...Gt(264,17.6,nt,[["market","#b8a890",0]],[["mezzaro","#c0c0c8",-.4],["nurse","#c8c0b8",.6]]),...tn(271,17.9,nt,[["gent"],["gent","#b0b0c0"],["lady","#c0b0a8"],["gent","#c0b098"]]),...tn(276.5,17.9,nt,[["clerk93"],["clerk93","#b8a8a8"]]),["market","#c8b0b0",...It(303,16.6,nt,0,-0),nt,{c:.4}],["carter","#a8a898",288,4.1,nt,{w:1,c:.5}],...Ft(280,7.5,.4,[["lady","#b0b8a8"],["gent","#a8a098"]]),...Gt(-70.5,-30.6,nt,[["market","#b0b8a8",0]],[["mezzaro","#c8c0c8",.3]]),["carter","#a8b0a8",...It(-20,-17.7,.75,0,2.15),.75+nt,{c:.3}],["market","#c0b0a8",...It(-23.5,-5.6,-2.4,1.05,0),-2.4-nt/2,{w:1,c:.45}],["lady","#b8b0c8",...It(-23.5,-5.6,-2.4,-1.15,-.2),-2.4+nt/2,{c:.4}],...Gt(300.5,11,-1.3,[["market","#b8a8b0",0]],[["mezzaro","#c8b8c0",-.4],["nurse","#b0b8c0",.5]]),["carter","#a8a898",...It(287,9.4,.9,1.05,0),.9-nt/2,{w:1,c:.5}],["mezzaro","#d0c8c0",...It(287,9.4,.9,-1.1,-.2),.9+nt/2,{basket:1}],...tn(282.5,17.7,nt,[["gent","#a8a8b8"],["lady","#b8c0a8"],["gent"],["clerk93","#b8b0a8"]]),["usher","#b8b0a8",279.4,16.4,-.3,{c:.8}],["clerk93","#b0a8a0",274.2,12.6,1.9,{}],["curate","",262.6,13.2,.9,{c:.5}],["boy","#b0a898",290.5,6.2,-.6,{c:.95,paper:1}],...Gt(386,154.5,nt,[["market","#a8a8b8",0]],[["lady","#a8c0c0",.2]]),["carter","#b0a898",...It(409,151,.3,0,2.15),.3+nt,{c:.3}],...Gt(375,141.2,0,[["market","#a8b8c0",.2]],[["mezzaro","#c8b8a8",-.5],["lady","#b8a8a8",.6]]),...Gt(380,141.2,0,[["market","#c8b8a0",0]],[["nurse","#a8b0b8",.1],["boy",0,.7]]),...Gt(385,141.2,0,[["carter","#b8a8a0",0]],[["mezzaro","#a8b0a8",-.3],["clerk93","#b8b0a0",.7]]),...tn(417,171,nt,[["gent","#b8b8c0"],["gent"],["lady","#c8b8b0"],["gent","#a8a090"]]),...tn(411.5,171.2,nt,[["lady","#b0b8c8"],["gent","#c0b0a8"]]),["market","#b0a8b8",...It(424,171,nt,.1,-0),nt,{c:.4}],["carter","#a8b0b0",402.3,142.4,nt,{w:1,c:.6}],["carter","#c0b098",394.8,142,nt,{w:1,c:.6}],["boy","#c0a890",407.5,156.6,2.4,{c:.95,paper:1}],["gent","#a8a8b8",429.6,166.6,.7,{c:.6}],...Ft(398,157.4,.5,[["gent","#c0b8b0"],["lady","#a8b0b8"],["lady","#c8b898"]]),...Ft(420,158,1,[["clerk93","#a8b0a8"],["gent","#b0a8b0"]]),...Ft(388,151,.2,[["mezzaro","#c0c8c8"],["mezzaro","#d0c0b8"]])]],[jn,[...pr([["now1","#a8c0c0"],["kid","#c8b8a8"],["now2","#a8a8b0"]],[["girl","#b8b0c8"],["girl","#c8b8a8"],["now2","#b0b8a8"]],[["nonno","#b0b0a8"],["nonna","#b8a8b0"]],[["clerk","#a8b0b8"],["now1","#c0a8a0"]],["crew","#b8b0a0",-41.5,-32.8,.9,{w:1,c:.4}],[-13.2,7.4],[-20.2,-22.8]),...Ie(-44.4,-20.4,Ut,[["now1","#a8b8c8"],["now2"],["girl","#c8b0b8"],["clerk","#a8a8b0"]]),...Ie(-47.8,-23.3,Ut,[["nonno","#b8b0a8"],["nonna"],["now1","#c8a8a0"],["now2","#a8b8a0"],["girl","#b0b8d8"],["girl"]]),...Ie(-51.2,-26.2,Ut,[["clerk"],["now1","#b8b0c0"],["now2","#c8c0b0"]]),...Ie(-41,-17.5,Ut,[["now2","#98a8b8"],["now1","#d0b8a8"],["nonna","#b8a8b8"],["nonno"]]),["clerk","#b0b0b0",-45.2,-25,2.6,{c:.85}],...Ft(-58,-36,.3,[["girl","#a8c0c8"],["girl","#d0a8b0"],["now2","#b8c0a0"],["now2","#a8a8c0"],["girl","#c8c0a8"]]),["now1","#b8c8b0",-66,-43,.9,{c:.9}],...[[-63.9,-41.6],[-63.2,-42.6],[-63,-43.9],[-63.8,-44.9],[-62,-42],[-61.8,-43.4],[-62.4,-45.2],[-60.9,-42.6]].map(([r,t],e)=>[["nonno","nonna","now1","now2","girl","nonna","now2","now1"][e],["#c8b8a0","#a8b0c0","#d0b0a8","#98a8a8","#c0c8a8","#c8a8b0","#b8b0a0","#a8b8d0"][e],r,t,fa(-66-r,-43-t),{c:e%3?0:.5,n:.05}]),["crew","#c8b8a0",-37.6,-36.9,2.5,{w:1,c:.4}],["now2","#a8a098",-44,-42.9,2.4,{c:.3}],["now1","#c8c0a8",-77.8,-33.5,-1.5,{c:.6}],["clerk","#a8b0c0",-77.9,-31.6,-1.7,{c:.7}],["now1","#b0a8c0",-74,-50,1,{}],["kid","#c8a8a0",-73.2,-49.4,1.4,{}],["kid2","#a8b8c8",-72.6,-51,.4,{}],...Ft(-34,-30,.8,[["now1","#a8b8b0"],["nonna","#c8c0b8"]]),...Ft(-72,-29,.2,[["girl","#b8c8c0"],["now2","#c0a890"],["girl","#c8b8d0"]]),...Ft(-23.5,-12.5,.6,[["clerk","#b0b8b8"],["clerk","#98a0b0"]]),...Ie(264,17.4,nt,[["now1"],["now2","#a8b0a8"],["nonna","#b8b8a8"],["nonno","#a8a8b8"]]),...Ie(269,17.5,nt,[["girl","#c8b0a0"],["girl","#a8b0c8"]]),["clerk","#a8a8a8",266.5,15.6,.2,{c:.8}],...Ft(281,8,.4,[["now2","#b0a898"],["now1","#a8c0b8"]]),...Ie(417,170.4,nt,[["now2"],["now1","#b8c0c0"],["girl","#c8a8a8"],["clerk","#a8b0b0"]]),...Ie(411.5,170.6,nt,[["nonno"],["nonno","#b0a8a0"],["nonna","#a8b8c0"]]),["now2","#b8a8a0",429.6,166.6,.7,{c:.6}],["crew",0,374.8,143.2,nt,{w:1,c:.4}],...Ft(403.5,141.2,.5,[["girl","#a8c0b0"],["girl","#c0a8c0"],["girl","#c8c0b0"],["now2","#a8b0b8"]]),...Ft(421,142.6,1,[["now1","#c0b0a8"],["clerk","#a8b0b8"]]),...Ft(389,140.8,.2,[["nonna","#b8c0c8"],["nonno","#c0b8a8"]]),["now1","#a8c0a8",407.2,142.4,.1,{}],["kid2","#d0b8a8",407.9,142.3,-.1,{}],...Ie(274.5,17.5,nt,[["now2","#b0b8c0"],["girl","#c8a8b0"],["clerk"],["now1","#a8b8a8"]]),...Ie(280,17.5,nt,[["nonna","#c0b8b0"],["nonno","#b0a8a0"],["now1"],["now2","#a8a8c0"],["girl","#d0c0a8"]]),["now1","#c8b0a0",286,9.2,-.4,{c:.95}],...[[285.1,10.9],[286.3,11.3],[287.5,10.8],[284.6,12.1],[286.9,12.4]].map(([r,t],e)=>[["nonno","girl","now2","nonna","now1"][e],["#b8a8a8","#a8b8c8","#c8b8a0","#b0b0c0","#a8c0b0"][e],r,t,fa(286-r,9.2-t),{c:e%2?0:.45}])]]],ua=(r,t)=>{let e=[[-74,-39.2],[-64,-40.3],[-55,-40],[-49.5,-37.5],[-48,-34],[-52,-32.9],[-58,-33],[-64,-33.9],[-70,-35],[-74.6,-37]],n=[[r[0],e,.8,60,{loop:1},r[1]]];for(let i=0;i<5;i++)for(let s of[0,1])n.push([t[(i+s)%2],e,.8,60-(1.5+i*1.05)/.8,{loop:1,lat:.36*(s*2-1)},["#c8b8a0","#a8b8c0","#d0b0a8","#b0b8a0","#b8b0c8"][(i*2+s)%5]]);return n},Rp=[[$n,[["servant",[[-60,-58],[-61,-48],[-52,-37],[-40,-28.5],[-30,-25]],1.15,10,{basket:1}],["carrier",[[-82,-44],[-72,-43.5],[-60,-38.6],[-48,-28]],.95,60,{yoke:1}],["dame",[[-76,-57],[-69.5,-54.5],[-63,-50.5],[-57.6,-43],[-50,-36]],.8,100,{},"#b8a8c0"],["page",[[-62,-29],[-52,-30.5],[-42,-23.5],[-33,-10]],1.1,130,{}],["priest",[[-76,-26],[-77,-38],[-79.5,-50]],.8,20,{}],["bearer",[[276,16],[271,8],[259.5,4]],1,70,{}],["carrier",[[373,146],[386,147.6],[403,146],[418,152],[434,152]],.95,30,{sack:1},"#a8a8a0"],["maid",[[432,136],[431.5,147],[424,163],[420,166]],.85,90,{basket:1},"#b8c0c8"],["priest",[[440,155],[450,154.5],[464,155]],.9,120,{}]]],[Jn,[["clerk93",[[-60,-58],[-61,-48],[-52,-37],[-40,-28.5],[-30,-25]],1.25,10,{},"#a8b0b8"],["lady",[[-82,-44],[-72,-43.5],[-60,-38.6],[-48,-28]],.85,60,{par:1},"#c8b8b0"],["gent",[[-76,-57],[-69.5,-54.5],[-63,-50.5],[-57.6,-43],[-50,-36]],.95,100,{},"#b8b0a8"],["carter",[[-62,-29],[-52,-30.5],[-42,-23.5],[-33,-10]],1,130,{sack:1}],["mezzaro",[[-76,-26],[-77,-38],[-79.5,-50]],.8,20,{},"#c8c0c8"],["boy",[[276,15],[271,8],[259.5,4]],1.2,70,{}],["gent",[[373,146],[386,147.6],[403,146],[418,152],[434,152]],.95,30,{},"#a8a8a0"],["mezzaro",[[432,136],[431.5,147],[424,163],[420,167]],.85,90,{},"#b8c0c8"],["clerk93",[[440,155],[450,154.5],[464,155]],1.2,120,{}],...ua(["nurse","#9a98a8"],["girl93","boy"])]],[jn,[["now2",[[-60,-58],[-61,-48],[-52,-37],[-40,-28.5],[-30,-25]],1.15,10,{},"#a8b8b0"],["girl",[[-82,-44],[-72,-46.5],[-60,-39],[-48,-28]],1.1,60,{},"#d0b0a8"],["clerk",[[-76,-57],[-69.5,-54.5],[-63,-50.5],[-57.6,-45],[-50,-36]],1.25,100,{}],["crew",[[-62,-29],[-54,-32.5],[-42,-27.5],[-33,-12]],1.05,130,{sack:1},"#c0b8a0"],["nonna",[[-76,-26],[-77,-38],[-79.5,-50]],.7,20,{}],["now1",[[276,15],[271,8],[259.5,4]],1,70,{},"#b0a8b8"],["now1",[[387,140],[400,139.9],[406.5,140.6],[408,144],[408,162],[409,167.5]],1.05,30,{},"#c0b8a8"],["girl",[[432,136],[428,141],[412,142],[408.6,146],[408.6,163],[404,167.3]],1.1,90,{}],["clerk",[[441,142.6],[452,143.2],[464,144]],1.2,120,{},"#a8a8b8"],...ua(["now1","#c8a860"],["kid","kid2"])]]],mr=(r,t,e,n,i)=>{let s=[];for(let a=0;a<22;a++){let h=6+a*11.2+4*G(i,a),u=a%2?1:-1,[l,m,S]=r[(a*7+(a>>2))%r.length];s.push([l,h,Math.min(252,h+17+9*G(i,a,2)),u*(3.05+.95*G(i,a,3)),m,Math.round(180*G(i,a,4)),n[a*3%n.length],S])}return s},Cp=[[$n,mr([["noble",.85],["maid",1,{basket:1}],["servant",1.15],["dame",.8],["carrier",1,{sack:1}],["widow",.75],["priest",.8],["seller",.9,{basket:1}],["carrier",.95,{yoke:1}],["page",1.1],["priest",.8]],0,0,[0,"#b8c0a8","#c8b0a0","#a8b0c0","#c0b8b0"],11),[[11,-3.95,.4,[["maid","#c8b8a8"],["servant"]]],[33,4,1.2,[["priest","#a89880"],["widow"]]],[50,-3.95,.3,[["noble","#b8a8a0"],["noble","#a8a8b8"],["servant","#b8b8a0"]]],[61.5,4.05,1.5,[["carrier","#a8a090"],["maid"]]],[90,-3.95,.9,[["dame","#c0a8b0"],["maid","#b0b8a8"]]],[115,4,.2,[["noble"],["priest","#a8a098"]]],[139,-3.95,1.6,[["servant","#a8b8b0"],["page"]]],[158,4,.5,[["dame","#a8b0b8"],["dame","#c8b8a0"],["page","#c0a8a0"]]],[193.9,-3.9,1.5,[["seller","#a8a090"],["maid","#b8a8b0"]]],[208,3.9,1.2,[["noble","#b0b0a8"],["noble","#c0a8a8"]]],[226,-3.9,.7,[["carrier"],["maid","#a8b0a0"]]],[247,3.95,.2,[["widow","#b8b0b8"],["priest"]]]]],[Jn,mr([["gent",.95],["lady",.85],["clerk93",1.2],["mezzaro",.8],["carter",1,{sack:1}],["nurse",.85],["gent",.9],["lady",.85,{par:1}],["curate",.8],["boy",1.15],["clerk93",1.15]],0,0,[0,"#b8c0c8","#c8b8a0","#a8b0c0","#c0b0b0"],23),[[11,-3.95,.4,[["mezzaro","#c8c0c0"],["mezzaro"]]],[39.6,4,1.2,[["gent","#a8b0b8"],["lady","#c0b0a8"]]],[60,-3.95,.3,[["clerk93","#b8b0a8"],["gent","#a8a8b8"],["clerk93"]]],[86,4.05,1.5,[["nurse","#b8b8c0"],["girl93"],["boy","#a8a898"]]],[112,-3.95,.9,[["lady","#c0a8b0"],["lady","#b0b8a8"]]],[131,4,.2,[["gent"],["curate","#a8a098"]]],[152,-3.95,1.6,[["gent","#a8b8b0"],["lady","#c8c0b0"]]],[163,4,.5,[["clerk93","#a8b0b8"],["clerk93","#c8b8a0"],["gent","#c0a8a0"]]],[188,4,1.5,[["carter","#a8a090"],["mezzaro","#b8a8b0"]]],[214,4.05,1.2,[["gent","#b0b0a8"],["gent","#c0a8a8"]]],[241,-3.9,.7,[["lady"],["nurse","#a8b0a0"],["girl93","#c8a8b0"]]],[250,3.95,.2,[["curate","#b8b0b8"],["mezzaro","#a8b0b8"]]]]],[jn,mr([["now1",1],["now2",1.05],["girl",1.1],["nonno",.75],["clerk",1.2],["now2",1],["nonna",.75],["girl",1.05],["crew",1.05,{sack:1}],["now1",.95]],0,0,[0,"#b8c0c8","#c8b8a0","#a8b0c0","#d0b0a8","#a8c0b0"],37),[[11,-3.9,.4,[["now1","#c8c0c0"],["now2"]]],[39.6,3.9,1.2,[["girl","#a8b0c8"],["girl","#c0b0a8"],["now2","#b0c0a8"]]],[70,-3.9,.3,[["nonno","#b8b0a8"],["nonna","#a8a8b8"]]],[95,-3.9,1.5,[["now1","#b8b8c0"],["clerk"]]],[112,3.9,.9,[["now2","#c0a8b0"],["now1","#b0b8a8"],["girl"]]],[131,-3.9,.2,[["clerk"],["clerk","#a8a098"]]],[149,3.9,1.6,[["nonna","#a8b8b0"],["nonna","#c8c0b0"]]],[190,3.9,1.5,[["crew","#a8a090"],["now2","#b8a8b0"]]],[212,3.9,1.2,[["now1","#b0b0a8"],["now2","#c0a8a8"],["girl","#a8b8c0"]]],[250,3.9,.2,[["girl","#b8b0b8"],["girl","#a8b0b8"]]]]]];var gr=new Xn(new Uint8Array([127,200,127,148]),1,1,1);gr.format=qi;gr.needsUpdate=!0;var pa=()=>({t:gr,a:new Z(-1e4,-1e4,-1e4),s:new Z(2e4,2e4,2e4)});var Qn=()=>({value:Array.from({length:10},()=>new Ae)}),ma=()=>({uSn:{value:0},uSi:{value:0},uSa:Qn(),uSb:Qn(),uSc:Qn(),uSd:Qn(),uSe:Qn()});var $l={tN:{value:null},tS:{value:null},tF:{value:null},tOwn:{value:null},uRes:{value:new qt(1,1)},uT:{value:0},uWet:{value:0},uLamp:{value:0},uStorm:{value:0},uSun:{value:new Z(0,1,0)},uSunC:{value:new Lt},uTop:{value:new Lt},uMid:{value:new Lt},uLow:{value:new Lt},uU:{value:0},uSoot:{value:0},uFade:{value:0},uNight:{value:0},uDay:{value:1},uIn:{value:0},uKa:{value:new Z},uHit:{value:Array.from({length:8},()=>new Ae(0,-99,0,0))},uAir:{value:new Lt},tV:{value:pa().t},uVa:{value:new Z(0,0,0)},uVs:{value:new Z(1,1,1)},uVon:{value:0},...ma(),uFeet:{value:Array.from({length:12},()=>new Z(0,-99,0))}};function ga(r=512){let t=new Uint8Array(r*r*4),e=le(11),n=(l,m)=>{let S=new Float32Array(l*l).map(()=>e());return(A,I)=>{A*=l/r,I*=l/r;let L=Math.floor(A),M=Math.floor(I),E=d=>d*d*(3-2*d),x=E(A-L),_=E(I-M),C=(d,o)=>S[(M+o)%l*l+(L+d)%l];return(C(0,0)*(1-x)+C(1,0)*x)*(1-_)+(C(0,1)*(1-x)+C(1,1)*x)*_}},i=l=>{let m=l.map(S=>n(S));return(S,A)=>{let I=0,L=1,M=0;for(let E of m)I+=E(S,A)*L,M+=L,L*=.55;return I/M}},s=i([5,11,23,47,97,193]),a=i([32,64,128,256]),h=i([4,9,19,40]),u=i([128,256,512]);for(let l=0,m=0;l<r;l++)for(let S=0;S<r;S++,m+=4){let A=I=>ce((I-.5)*2.1+.5)*255;t[m]=A(s(S,l)),t[m+1]=A(a(S,l)),t[m+2]=A(h(S,l)),t[m+3]=A(u(S,l))}return[t,Jl()]}function Jl(){let t=new Uint8Array(1048576),e=le(5);for(let n=0;n<3600;n++){let i=e()*512,s=e()*512,a=11+e()*19,h=3.6+e()*4.6,u=(e()-.5)*1.5,l=Math.cos(u),m=Math.sin(u),S=e()*255|0,A=e()*6;for(let I=-a|0;I<=a;I++)for(let L=-a|0;L<=a;L++){let M=(L*l+I*m)/a,E=(I*l-L*m)/h+.25*M*M;if(Math.abs(M)>1||Math.abs(E)>1-.3*M*M)continue;let x=(((s+I|0)+512)%512*512+((i+L|0)+512)%512)*4;t[x]=S,t[x+1]=ce(110+60*Math.sin(E*7+A)+60*Math.abs(E)**3+22*M,0,255),t[x+3]=255}}return t}var jl=`uniform float uU;varying float vA;
vec3 live(vec3 p){float m=floor(aT.w),r=fract(aT.w)/.9,d=m>.5&&m<1.5?.13:m>2.5?.14:.075,a=clamp((uU-aT.x-r*.05)/d,0.,1.),b=clamp((aT.y-uU-r*.05)/d,0.,1.),k=min(a,b);k=k*k*(3.-2.*k);vA=1.;
 if(m>8.5){float L=min((uU-aT.x)*30.,(aT.y-uU)*60.)-.6*r;vA=1.;if(L<=aT.z+.02)return vec3(aP.x,-60.,aP.y);p.y=min(p.y,L);return p;}if(m>4.5&&m<5.5){p.y-=aT.z*(1.-k);return p;}if(k<=0.)return vec3(aP.x,-60.,aP.y);if(m<.5){p=vec3(mix(aP.x,p.x,mix(.7,1.,k)),aT.z+(p.y-aT.z)*k,mix(aP.y,p.z,mix(.7,1.,k)));}else if(m<1.5)p.y+=8.*(1.-k)*(1.-k);else if(m<3.5){vA=k;if(k<=.001)return vec3(aP.x,-60.,aP.y);}else p.y=aT.z+(p.y-aT.z)*k;return p;}
`,Up="varying vec4 vK;varying vec3 vW,vN0,vO,vNl;"+jl;var en=-170,ti=506,ze=-125,Qi=235,Ql=[[26.3,4,29.4,54],[58.7,4.5,62.4,30],[58.4,-30,61.5,-4],[92.5,4.5,96.5,24],[93.1,-24,96.1,-4],[125.2,-30,131.2,-4],[193.2,-28,195,-4],[221.3,-34,228.5,-4],[207,4,229,48],[254.5,4,258.5,60]];function xa(r){let t=r?2:4,e=Math.round((ti-en)*t),n=Math.round((Qi-ze)*t),i=new Uint8Array(e*n*4),s=document.createElement("canvas");s.width=e,s.height=n;let a=s.getContext("2d",{willReadFrequently:!0}),h=(c,f=1)=>{a.beginPath();for(let[g,y]of c)a.lineTo((g-en)*t,(y-ze)*t);f&&a.closePath()},u=c=>{let f=c*32+8;return`rgb(${f},${f},${f})`},l=(c,f)=>{h(c),a.fillStyle=u(f),a.fill()},m=([c,f,g,y],v)=>{a.fillStyle=u(v),a.fillRect((c-en)*t,(f-ze)*t,(g-c)*t,(y-f)*t)},S=(c,f,g)=>{let y=[];for(let v=0;v<c.length;v+=2)y.push([c[v]/10,c[v+1]/10]);h(y,0),a.strokeStyle=u(g),a.lineWidth=f*t,a.lineJoin=a.lineCap="round",a.stroke()},A=/secondary|unclassified|residential|tertiary|primary/;[0,1,2,3].forEach(c=>{m([en,ze,ti,Qi],0);let f=[1,4,6.9,9][c],g=[1,1,2,3][c];m([en,ze,ti,c?-5.2:-32],1),m([en,ze,1,28],1),c>1&&(m([-46,0,30,97],1),m([0,50,97,97],1)),m([300,ze,ti,Qi],1);for(let v of hr)v[2]||S(v[3],A.test(v[1])?8:3.4,c?1:0);for(let v of fr)(!v.a||f>=v.a||v.a===6.42)&&l(v.p,v.a===6.42&&c<2?1:g);if(c&&m([-9,-5.2,262,5.2],g),c)for(let v of Ql)m(v,c===3?3:1);if(c===0)for(let v of fr.slice(0,1))l(v.p,1);if(c>1)for(let v of hr)!v[2]&&A.test(v[1])&&!/Garibaldi|Marose/.test(v[0])&&!(c===2&&/Zecca|Targa/.test(v[0]))&&S(v[3],v[1]==="secondary"?8.5:6,c===3?4:5);if(c===3){S([-100,7,-616,-503,-706,-656],6,4),l([[352,139],[366,143.2],[411,143.2],[414,146],[440,147.5],[470,149.5],[470,158.6],[439,160.6],[434,163.5],[414,163.5],[402,161.6],[374,155.2],[352,149.5]],4);for(let[v,w,p,T,R]of[[24,60,.8,.6,7],[84,71,.1,1,8]])for(let P=0;P<R;P++){let b=v+p*P*1.05,D=w+T*P*1.05;h([[b-T*1.4,D+p*1.4],[b+T*1.4,D-p*1.4]],0),a.strokeStyle=u(6),a.lineCap="butt",a.lineWidth=.5*t,a.stroke()}}for(let v of Pe)f>=v.b&&f<v.d&&l(v.r,7);for(let v of Kt)if(f>(v.fb??v.b)+.3){let w=v.up?v.X-v.W:v.X;m(v.up?[w,v.Z+.3,w+v.W,v.Z+(v.Dx??v.D)]:[w,v.Z-v.D,w+v.W,v.Z-.3],7)}let y=a.getImageData(0,0,e,n).data;for(let v=0;v<e*n;v++)i[v*4+c]=y[v*4]});let I=document.createElement("canvas"),L=2;I.width=Math.round((ti-en)*L),I.height=Math.round((Qi-ze)*L);let M=I.getContext("2d",{willReadFrequently:!0});M.fillStyle="#000",M.fillRect(0,0,I.width,I.height),M.fillStyle="#fff";let E=c=>{M.beginPath();for(let[f,g]of c)M.lineTo((f-en)*L,(g-ze)*L);M.closePath(),M.fill()};for(let c of Pe)c.d>90&&E(c.r);for(let c of Kt){let f=c.up?c.X-c.W:c.X;E(c.up?[[f,c.Z],[f+c.W,c.Z],[f+c.W,c.Z+(c.Dx??c.D)],[f,c.Z+(c.Dx??c.D)]]:[[f,c.Z],[f+c.W,c.Z],[f+c.W,c.Z-c.D],[f,c.Z-c.D]])}let x=M.getImageData(0,0,I.width,I.height).data,_=I.width,C=I.height,d=new Float32Array(_*C);for(let c=0;c<_*C;c++)d[c]=x[c*4];for(let c=0;c<2;c++)for(let f of[1,_]){let g=new Float32Array(_*C);for(let y=3*_;y<_*C-3*_;y++)g[y]=(d[y-2*f]+2*d[y-f]+2*d[y]+2*d[y+f]+d[y+2*f])/8;d=g}let o=new Uint8Array(_*C*4);for(let c=0;c<_*C;c++)o[c*4]=d[c],o[c*4+3]=255;return[[i,e,n],[o,_,C]]}var xr=[{surveyor:{n:7593,m:45414,p:0,nn:45558,c:75930,si:106302,sw:136674,ix:167046},surveyor_:{n:2073,m:12372,p:257874,nn:270312,c:278604,si:286896,sw:295188,ix:303480},owner:{n:7736,m:46272,p:328224,nn:374640,c:405584,si:436528,sw:467472,ix:498416},owner_:{n:2125,m:12684,p:590960,nn:603710,c:612210,si:620710,sw:629210,ix:637710},mason:{n:6302,m:37590,p:663078,nn:700890,c:726098,si:751306,sw:776514,ix:801722},mason_:{n:1655,m:9816,p:876902,nn:886832,c:893452,si:900072,sw:906692,ix:913312},mason2:{n:6113,m:36534,p:932944,nn:969622,c:994074,si:1018526,sw:1042978,ix:1067430},mason2_:{n:1605,m:9528,p:1140498,nn:1150128,c:1156548,si:1162968,sw:1169388,ix:1175808},drover:{n:5965,m:35670,p:1194864,nn:1230654,c:1254514,si:1278374,sw:1302234,ix:1326094},drover_:{n:1529,m:9096,p:1397434,nn:1406608,c:1412724,si:1418840,sw:1424956,ix:1431072},seller:{n:6930,m:41478,p:1449264,nn:1490844,c:1518564,si:1546284,sw:1574004,ix:1601724},seller_:{n:1909,m:11376,p:1684680,nn:1696134,c:1703770,si:1711406,sw:1719042,ix:1726678},carrier:{n:5957,m:35610,p:1749430,nn:1785172,c:1809e3,si:1832828,sw:1856656,ix:1880484},carrier_:{n:1563,m:9276,p:1951704,nn:1961082,c:1967334,si:1973586,sw:1979838,ix:1986090},priest:{n:8003,m:48030,p:2004642,nn:2052660,c:2084672,si:2116684,sw:2148696,ix:2180708},priest_:{n:2040,m:12180,p:2276768,nn:2289008,c:2297168,si:2305328,sw:2313488,ix:2321648}},{noble:{n:9047,m:54354,p:0,nn:54282,c:90470,si:126658,sw:162846,ix:199034},noble_:{n:2304,m:13860,p:307742,nn:321566,c:330782,si:339998,sw:349214,ix:358430},guest:{n:9451,m:56544,p:386150,nn:442856,c:480660,si:518464,sw:556268,ix:594072},guest_:{n:2513,m:15012,p:707160,nn:722238,c:732290,si:742342,sw:752394,ix:762446},dame:{n:8576,m:51516,p:792470,nn:843926,c:878230,si:912534,sw:946838,ix:981142},dame_:{n:2132,m:12786,p:1084174,nn:1096966,c:1105494,si:1114022,sw:1122550,ix:1131078},widow:{n:8891,m:53280,p:1156650,nn:1209996,c:1245560,si:1281124,sw:1316688,ix:1352252},widow_:{n:2330,m:13914,p:1458812,nn:1472792,c:1482112,si:1491432,sw:1500752,ix:1510072},maid:{n:6990,m:41838,p:1537900,nn:1579840,c:1607800,si:1635760,sw:1663720,ix:1691680},maid_:{n:1897,m:11304,p:1775356,nn:1786738,c:1794326,si:1801914,sw:1809502,ix:1817090},servant:{n:7461,m:44688,p:1839698,nn:1884464,c:1914308,si:1944152,sw:1973996,ix:2003840},servant_:{n:1869,m:11184,p:2093216,nn:2104430,c:2111906,si:2119382,sw:2126858,ix:2134334},bearer:{n:7750,m:46464,p:2156702,nn:2203202,c:2234202,si:2265202,sw:2296202,ix:2327202},bearer_:{n:1940,m:11580,p:2420130,nn:2431770,c:2439530,si:2447290,sw:2455050,ix:2462810},porter:{n:7971,m:47754,p:2485970,nn:2533796,c:2565680,si:2597564,sw:2629448,ix:2661332},porter_:{n:2005,m:11988,p:2756840,nn:2768870,c:2776890,si:2784910,sw:2792930,ix:2800950},centurione:{n:8958,m:53832,p:2824926,nn:2878674,c:2914506,si:2950338,sw:2986170,ix:3022002},centurione_:{n:2294,m:13800,p:3129666,nn:3143430,c:3152606,si:3161782,sw:3170958,ix:3180134},strozzi:{n:8614,m:51690,p:3207734,nn:3259418,c:3293874,si:3328330,sw:3362786,ix:3397242},strozzi_:{n:2225,m:13296,p:3500622,nn:3513972,c:3522872,si:3531772,sw:3540672,ix:3549572},grinder:{n:6284,m:37482,p:3576164,nn:3613868,c:3639004,si:3664140,sw:3689276,ix:3714412},grinder_:{n:1691,m:10056,p:3789376,nn:3799522,c:3806286,si:3813050,sw:3819814,ix:3826578},lime:{n:6193,m:36990,p:3846690,nn:3883848,c:3908620,si:3933392,sw:3958164,ix:3982936},lime_:{n:1621,m:9624,p:4056916,nn:4066642,c:4073126,si:4079610,sw:4086094,ix:4092578},page:{n:7636,m:45708,p:4111826,nn:4157642,c:4188186,si:4218730,sw:4249274,ix:4279818},page_:{n:1940,m:11580,p:4371234,nn:4382874,c:4390634,si:4398394,sw:4406154,ix:4413914},baron:{n:6918,m:41358,p:4437074,nn:4478582,c:4506254,si:4533926,sw:4561598,ix:4589270},baron_:{n:1851,m:11022,p:4671986,nn:4683092,c:4690496,si:4697900,sw:4705304,ix:4712708},baroness:{n:9659,m:57582,p:4734752,nn:4792706,c:4831342,si:4869978,sw:4908614,ix:4947250},baroness_:{n:2660,m:15732,p:5062414,nn:5078374,c:5089014,si:5099654,sw:5110294,ix:5120934},footman:{n:6500,m:38850,p:5152398,nn:5191398,c:5217398,si:5243398,sw:5269398,ix:5295398},footman_:{n:1729,m:10296,p:5373098,nn:5383472,c:5390388,si:5397304,sw:5404220,ix:5411136},worker:{n:6697,m:39978,p:5431728,nn:5471910,c:5498698,si:5525486,sw:5552274,ix:5579062},worker_:{n:1750,m:10392,p:5659018,nn:5669518,c:5676518,si:5683518,sw:5690518,ix:5697518}},{dandy:{n:6114,m:36546,p:0,nn:36684,c:61140,si:85596,sw:110052,ix:134508},dandy_:{n:1602,m:9504,p:207600,nn:217212,c:223620,si:230028,sw:236436,ix:242844},muslin:{n:7582,m:45378,p:261852,nn:307344,c:337672,si:368e3,sw:398328,ix:428656},muslin_:{n:2068,m:12300,p:519412,nn:531820,c:540092,si:548364,sw:556636,ix:564908},mezzaro:{n:8050,m:48168,p:589508,nn:637808,c:670008,si:702208,sw:734408,ix:766608},mezzaro_:{n:2252,m:13422,p:862944,nn:876456,c:885464,si:894472,sw:903480,ix:912488},gent:{n:6310,m:37722,p:939332,nn:977192,c:1002432,si:1027672,sw:1052912,ix:1078152},gent_:{n:1669,m:9912,p:1153596,nn:1163610,c:1170286,si:1176962,sw:1183638,ix:1190314},clerk93:{n:6076,m:36330,p:1210138,nn:1246594,c:1270898,si:1295202,sw:1319506,ix:1343810},clerk93_:{n:1575,m:9348,p:1416470,nn:1425920,c:1432220,si:1438520,sw:1444820,ix:1451120},lady:{n:6562,m:39246,p:1469816,nn:1509188,c:1535436,si:1561684,sw:1587932,ix:1614180},lady_:{n:1787,m:10644,p:1692672,nn:1703394,c:1710542,si:1717690,sw:1724838,ix:1731986},girl93:{n:7277,m:43554,p:1753274,nn:1796936,c:1826044,si:1855152,sw:1884260,ix:1913368},girl93_:{n:2018,m:12012,p:2000476,nn:2012584,c:2020656,si:2028728,sw:2036800,ix:2044872},boy:{n:5875,m:35118,p:2068896,nn:2104146,c:2127646,si:2151146,sw:2174646,ix:2198146},boy_:{n:1494,m:8856,p:2268382,nn:2277346,c:2283322,si:2289298,sw:2295274,ix:2301250},carter:{n:5953,m:35586,p:2318962,nn:2354680,c:2378492,si:2402304,sw:2426116,ix:2449928},carter_:{n:1565,m:9288,p:2521100,nn:2530490,c:2536750,si:2543010,sw:2549270,ix:2555530},coachman:{n:6161,m:36810,p:2574106,nn:2611072,c:2635716,si:2660360,sw:2685004,ix:2709648},coachman_:{n:1598,m:9504,p:2783268,nn:2792856,c:2799248,si:2805640,sw:2812032,ix:2818424},market:{n:8503,m:50886,p:2837432,nn:2888450,c:2922462,si:2956474,sw:2990486,ix:3024498},market_:{n:2427,m:14484,p:3126270,nn:3140832,c:3150540,si:3160248,sw:3169956,ix:3179664},nurse:{n:7164,m:42870,p:3208632,nn:3251616,c:3280272,si:3308928,sw:3337584,ix:3366240},nurse_:{n:1919,m:11412,p:3451980,nn:3463494,c:3471170,si:3478846,sw:3486522,ix:3494198},usher:{n:6147,m:36726,p:3517022,nn:3553904,c:3578492,si:3603080,sw:3627668,ix:3652256},usher_:{n:1608,m:9552,p:3725708,nn:3735356,c:3741788,si:3748220,sw:3754652,ix:3761084},curate:{n:6214,m:37158,p:3780188,nn:3817472,c:3842328,si:3867184,sw:3892040,ix:3916896},curate_:{n:1652,m:9816,p:3991212,nn:4001124,c:4007732,si:4014340,sw:4020948,ix:4027556},man42:{n:5891,m:35238,p:4047188,nn:4082534,c:4106098,si:4129662,sw:4153226,ix:4176790},man42_:{n:1546,m:9168,p:4247266,nn:4256542,c:4262726,si:4268910,sw:4275094,ix:4281278},woman42:{n:5992,m:35886,p:4299614,nn:4335566,c:4359534,si:4383502,sw:4407470,ix:4431438},woman42_:{n:1579,m:9408,p:4503210,nn:4512684,c:4519e3,si:4525316,sw:4531632,ix:4537948},work42:{n:5650,m:33774,p:4556764,nn:4590664,c:4613264,si:4635864,sw:4658464,ix:4681064},work42_:{n:1428,m:8472,p:4748612,nn:4757180,c:4762892,si:4768604,sw:4774316,ix:4780028},gentv:{n:6057,m:36258,p:4796972,nn:4833314,c:4857542,si:4881770,sw:4905998,ix:4930226},gentv_:{n:1581,m:9408,p:5002742,nn:5012228,c:5018552,si:5024876,sw:5031200,ix:5037524},ladyv:{n:7189,m:43050,p:5056340,nn:5099474,c:5128230,si:5156986,sw:5185742,ix:5214498},ladyv_:{n:1991,m:11880,p:5300598,nn:5312544,c:5320508,si:5328472,sw:5336436,ix:5344400}},{now1:{n:6194,m:37074,p:0,nn:37164,c:61940,si:86716,sw:111492,ix:136268},now1_:{n:1648,m:9816,p:210416,nn:220304,c:226896,si:233488,sw:240080,ix:246672},now2:{n:5952,m:35562,p:266304,nn:302016,c:325824,si:349632,sw:373440,ix:397248},now2_:{n:1530,m:9108,p:468372,nn:477552,c:483672,si:489792,sw:495912,ix:502032},clerk:{n:5624,m:33618,p:520248,nn:553992,c:576488,si:598984,sw:621480,ix:643976},clerk_:{n:1439,m:8544,p:711212,nn:719846,c:725602,si:731358,sw:737114,ix:742870},girl:{n:5437,m:32526,p:759958,nn:792580,c:814328,si:836076,sw:857824,ix:879572},girl_:{n:1388,m:8256,p:944624,nn:952952,c:958504,si:964056,sw:969608,ix:975160},nonno:{n:5839,m:34890,p:991672,nn:1026706,c:1050062,si:1073418,sw:1096774,ix:1120130},nonno_:{n:1509,m:8952,p:1189910,nn:1198964,c:1205e3,si:1211036,sw:1217072,ix:1223108},nonna:{n:5417,m:32442,p:1241012,nn:1273514,c:1295182,si:1316850,sw:1338518,ix:1360186},nonna_:{n:1358,m:8076,p:1425070,nn:1433218,c:1438650,si:1444082,sw:1449514,ix:1454946},kid:{n:5853,m:34998,p:1471098,nn:1506216,c:1529628,si:1553040,sw:1576452,ix:1599864},kid_:{n:1498,m:8892,p:1669860,nn:1678848,c:1684840,si:1690832,sw:1696824,ix:1702816},kid2:{n:5951,m:35622,p:1720600,nn:1756306,c:1780110,si:1803914,sw:1827718,ix:1851522},kid2_:{n:1540,m:9156,p:1922766,nn:1932006,c:1938166,si:1944326,sw:1950486,ix:1956646},crew:{n:5709,m:34146,p:1974958,nn:2009212,c:2032048,si:2054884,sw:2077720,ix:2100556},crew_:{n:1442,m:8556,p:2168848,nn:2177500,c:2183268,si:2189036,sw:2194804,ix:2200572},bride:{n:6441,m:38514,p:2217684,nn:2256330,c:2282094,si:2307858,sw:2333622,ix:2359386},bride_:{n:1696,m:10104,p:2436414,nn:2446590,c:2453374,si:2460158,sw:2466942,ix:2473726}}];var qp=xr.flatMap(r=>Object.keys(r));function ba(r,t){let e={},n=(i,s,a,h)=>{let u=new i(a),l=h*u.BYTES_PER_ELEMENT,m=new Uint8Array(u.buffer),S=m.length/l;for(let A=0;A<l;A++)for(let I=0,L=s+A*S;I<S;I++)m[I*l+A]=t[L+I];if(u.BYTES_PER_ELEMENT===2)for(let A=0;A<a;A++){let I=u[A]&65535;u[A]=I>>>1^-(I&1)}for(let A=h;A<a;A++)u[A]+=u[A-h];return u};for(let[i,s]of Object.entries(xr[r])){let a=s.n,h=n(Int16Array,s.p,a*3,3),u=new Float32Array(a*3);for(let m=0;m<a*3;m++)u[m]=h[m]/2e3;let l=n(Uint16Array,s.ix,s.m,3);for(let m=0;m<s.m;m+=3)l[m+1]+=l[m],l[m+2]+=l[m+1];e[i]={p:u,N:n(Int8Array,s.nn,a*4,4),C:n(Uint8Array,s.c,a*4,4),si:n(Uint8Array,s.si,a*4,4),sw:n(Uint8Array,s.sw,a*4,4),ix:l}}return e}function ts(r){let t=new DataView(r.buffer,r.byteOffset).getUint32(0,!0),e=new Uint8Array(t),n=new Uint16Array(1846+768*8).fill(1024),i=4,s=0,a=4294967295,h=0,u=0,l=0,m=0,S=0,A=0;i++;for(let x=0;x<4;x++)s=(s<<8|r[i++])>>>0;let I=x=>{let _=n[x],C=(a>>>11)*_;return s<C?(a=C,n[x]=_+(2048-_>>>5),a<16777216&&(a=a*256,s=(s<<8|r[i++])>>>0),0):(a-=C,s-=C,n[x]=_-(_>>>5),a<16777216&&(a=a*256,s=(s<<8|r[i++])>>>0),1)},L=(x,_)=>{let C=1;for(let d=0;d<_;d++)C=C<<1|I(x+C);return C-(1<<_)},M=(x,_)=>{let C=1,d=0;for(let o=0;o<_;o++){let c=I(x+C);C=C<<1|c,d|=c<<o}return d},E=x=>I(x)?I(x+1)?16+L(x+258,8):8+L(x+130,3):L(x+2,3);for(;h<t;){if(!I(u*16)){let C=1846+768*(h?e[h-1]>>>5:0),d=1;if(u>=7){let o=e[h-l-1];do{let c=o>>>7&1;o<<=1;let f=I(C+(1+c<<8)+d);if(d=d<<1|f,c!==f)break}while(d<256)}for(;d<256;)d=d<<1|I(C+d);e[h++]=d,u=u<4?0:u<10?u-3:u-6;continue}let x;if(I(192+u)){if(I(204+u)){let C;I(216+u)?(I(228+u)?(C=A,A=S):C=S,S=m):C=m,m=l,l=C}else if(!I(240+u*16)){u=u<7?9:11,e[h]=e[h-l-1],h++;continue}x=E(1332),u=u<7?8:11}else{A=S,S=m,m=l,x=E(818),u=u<7?7:10;let C=L(432+Math.min(x,3)*64,6);if(C<4)l=C;else{let d=(C>>1)-1;if(l=(2|C&1)<<d,C<14)l+=M(688+l-C-1,d);else{let o=0;for(let c=0;c<d-4;c++)a=a>>>1,s>=a?(s-=a,o=o<<1|1):o<<=1,a<16777216&&(a=a*256,s=(s<<8|r[i++])>>>0);if(l=l+o*16+M(802,4)>>>0,l===4294967295)break}}}if(x+=2,l>=h)throw Error("broken data");let _=l+1;for(;x&&h<t;x--)e[h]=e[h-_],h++}if(h!==t)throw Error("broken data");return e}globalThis.document??={createElement:()=>new OffscreenCanvas(1,1)};var es=new Rn,t1=async r=>{for(let t=0;;t++)try{let e=await fetch(r);if(!e.ok)throw Error(r+" "+e.status);return new Uint8Array(await e.arrayBuffer())}catch(e){if(t>2)throw e;await new Promise(n=>setTimeout(n,600*(t+1)))}},e1={street:[302e3,1573200],town:[1074e3,2949e3]},va=(r,t,e=null)=>{let n=new Zi(e1[r][t]*(e===null?1:.56)|0),i=[],s;r==="street"?(ta(n),na(n,i),s=n.build(es,18,es)):(ca(n,i,e),e!==0&&(la(n,i),da(n)),s=n.build(es,32,es,null,!0));let a=s.children[0].geometry.attributes,h=Hr(a.aT.array,a.aP.array,a.aK.array),u={p:a.position.array,n:a.normal.data.array,c:a.color.data.array,...h},l=s.children.map(m=>{let S=m.geometry.boundingBox;return{i:m.geometry.index.array,b:[...S.min.toArray(),...S.max.toArray()],u:m.userData}});postMessage({job:r,part:e===1?"0b":t,A:u,M:l,lamps:i},[...Object.values(u).map(m=>m.buffer),...l.map(m=>m.i.buffer)])},_a=Promise.resolve();onmessage=({data:r})=>{let t=r.url?t1(r.url):null;t?.catch(()=>{}),_a=_a.then(()=>n1(r,t))};var n1=async({job:r,small:t,raw:e,part:n,until:i,half:s},a)=>{try{if(r==="street"||r==="town"){let h=ts(new Uint8Array(e));qr(h),r==="street"&&postMessage({job:"clay",B:h},[h.buffer]),Qs(i),va(r,0,s),s!==1&&(Qs(1/0),va(r,1))}else if(r==="land"){let h=ga();postMessage({job:"noise",n:h},h.map(l=>l.buffer));let u=xa(t);postMessage({job:r,g:u},u.map(l=>l[0].buffer))}else if(r==="folk"){let h=ba(n,ts(e?new Uint8Array(e):await a));postMessage({job:r,part:n,o:h},Object.values(h).flatMap(u=>Object.values(u).map(l=>l.buffer)))}else if(r==="raw"){let h=ts(await a);postMessage({job:r,B:h},[h.buffer])}}catch(h){postMessage({job:r,part:n,bad:String(h?.stack??h)})}};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
