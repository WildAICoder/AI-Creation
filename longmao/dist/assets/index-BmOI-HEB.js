(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Ra="174",Qi={ROTATE:0,DOLLY:1,PAN:2},ji={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},mu=0,ja=1,gu=2,mc=1,gc=2,Un=3,Bn=0,Be=1,Te=2,Fn=0,gi=1,vn=2,Ka=3,$a=4,vu=5,li=100,_u=101,xu=102,yu=103,Mu=104,Su=200,bu=201,wu=202,Tu=203,Bo=204,zo=205,Eu=206,Au=207,Cu=208,Ru=209,Pu=210,Lu=211,Du=212,Iu=213,Uu=214,Go=0,ko=1,Vo=2,is=3,Ho=4,Wo=5,Xo=6,qo=7,vc=0,Nu=1,Fu=2,Kn=0,_c=1,xc=2,yc=3,Pa=4,Mc=5,Sc=6,bc=7,wc=300,ss=301,rs=302,Yo=303,Zo=304,qr=306,_i=1e3,di=1001,jo=1002,en=1003,Ou=1004,Js=1005,Mn=1006,Qr=1007,fi=1008,zn=1009,Tc=1010,Ec=1011,Vs=1012,La=1013,xi=1014,Sn=1015,bn=1016,Da=1017,Ia=1018,os=1020,Ac=35902,Cc=1021,Rc=1022,_n=1023,Pc=1024,Lc=1025,ts=1026,as=1027,Ua=1028,Na=1029,Dc=1030,Fa=1031,Oa=1033,Dr=33776,Ir=33777,Ur=33778,Nr=33779,Ko=35840,$o=35841,Jo=35842,Qo=35843,ta=36196,ea=37492,na=37496,ia=37808,sa=37809,ra=37810,oa=37811,aa=37812,la=37813,ca=37814,ua=37815,ha=37816,da=37817,fa=37818,pa=37819,ma=37820,ga=37821,Fr=36492,va=36494,_a=36495,Ic=36283,xa=36284,ya=36285,Ma=36286,Bu=3200,zu=3201,Uc=0,Gu=1,Yn="",ye="srgb",ls="srgb-linear",zr="linear",pe="srgb",Ri=7680,Ja=519,ku=512,Vu=513,Hu=514,Nc=515,Wu=516,Xu=517,qu=518,Yu=519,Sa=35044,Qa="300 es",Nn=2e3,Gr=2001;class Si{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const ze=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let tl=1234567;const Fs=Math.PI/180,cs=180/Math.PI;function wn(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ze[i&255]+ze[i>>8&255]+ze[i>>16&255]+ze[i>>24&255]+"-"+ze[t&255]+ze[t>>8&255]+"-"+ze[t>>16&15|64]+ze[t>>24&255]+"-"+ze[e&63|128]+ze[e>>8&255]+"-"+ze[e>>16&255]+ze[e>>24&255]+ze[n&255]+ze[n>>8&255]+ze[n>>16&255]+ze[n>>24&255]).toLowerCase()}function $t(i,t,e){return Math.max(t,Math.min(e,i))}function Ba(i,t){return(i%t+t)%t}function Zu(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function ju(i,t,e){return i!==t?(e-i)/(t-i):0}function Os(i,t,e){return(1-e)*i+e*t}function Ku(i,t,e,n){return Os(i,t,1-Math.exp(-e*n))}function $u(i,t=1){return t-Math.abs(Ba(i,t*2)-t)}function Ju(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Qu(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function th(i,t){return i+Math.floor(Math.random()*(t-i+1))}function eh(i,t){return i+Math.random()*(t-i)}function nh(i){return i*(.5-Math.random())}function ih(i){i!==void 0&&(tl=i);let t=tl+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function sh(i){return i*Fs}function rh(i){return i*cs}function oh(i){return(i&i-1)===0&&i!==0}function ah(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function lh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function ch(i,t,e,n,s){const r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),u=o((t+n)/2),h=r((t-n)/2),d=o((t-n)/2),f=r((n-t)/2),g=o((n-t)/2);switch(s){case"XYX":i.set(a*u,l*h,l*d,a*c);break;case"YZY":i.set(l*d,a*u,l*h,a*c);break;case"ZXZ":i.set(l*h,l*d,a*u,a*c);break;case"XZX":i.set(a*u,l*g,l*f,a*c);break;case"YXY":i.set(l*f,a*u,l*g,a*c);break;case"ZYZ":i.set(l*g,l*f,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function gn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function me(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const qt={DEG2RAD:Fs,RAD2DEG:cs,generateUUID:wn,clamp:$t,euclideanModulo:Ba,mapLinear:Zu,inverseLerp:ju,lerp:Os,damp:Ku,pingpong:$u,smoothstep:Ju,smootherstep:Qu,randInt:th,randFloat:eh,randFloatSpread:nh,seededRandom:ih,degToRad:sh,radToDeg:rh,isPowerOfTwo:oh,ceilPowerOfTwo:ah,floorPowerOfTwo:lh,setQuaternionFromProperEuler:ch,normalize:me,denormalize:gn};class W{constructor(t=0,e=0){W.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar($t(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos($t(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Kt{constructor(t,e,n,s,r,o,a,l,c){Kt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){const u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],d=n[2],f=n[5],g=n[8],v=s[0],m=s[3],p=s[6],w=s[1],y=s[4],_=s[7],C=s[2],R=s[5],P=s[8];return r[0]=o*v+a*w+l*C,r[3]=o*m+a*y+l*R,r[6]=o*p+a*_+l*P,r[1]=c*v+u*w+h*C,r[4]=c*m+u*y+h*R,r[7]=c*p+u*_+h*P,r[2]=d*v+f*w+g*C,r[5]=d*m+f*y+g*R,r[8]=d*p+f*_+g*P,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-n*r*u+n*a*l+s*r*c-s*o*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=u*o-a*c,d=a*l-u*r,f=c*r-o*l,g=e*h+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=h*v,t[1]=(s*c-u*n)*v,t[2]=(a*n-s*o)*v,t[3]=d*v,t[4]=(u*e-s*l)*v,t[5]=(s*r-a*e)*v,t[6]=f*v,t[7]=(n*l-c*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(to.makeScale(t,e)),this}rotate(t){return this.premultiply(to.makeRotation(-t)),this}translate(t,e){return this.premultiply(to.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const to=new Kt;function Fc(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function kr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function uh(){const i=kr("canvas");return i.style.display="block",i}const el={};function oi(i){i in el||(el[i]=!0,console.warn(i))}function hh(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function dh(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function fh(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const nl=new Kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),il=new Kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ph(){const i={enabled:!0,workingColorSpace:ls,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===pe&&(s.r=On(s.r),s.g=On(s.g),s.b=On(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===pe&&(s.r=es(s.r),s.g=es(s.g),s.b=es(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Yn?zr:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ls]:{primaries:t,whitePoint:n,transfer:zr,toXYZ:nl,fromXYZ:il,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ye},outputColorSpaceConfig:{drawingBufferColorSpace:ye}},[ye]:{primaries:t,whitePoint:n,transfer:pe,toXYZ:nl,fromXYZ:il,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ye}}}),i}const se=ph();function On(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function es(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Pi;class mh{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Pi===void 0&&(Pi=kr("canvas")),Pi.width=t.width,Pi.height=t.height;const n=Pi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Pi}return e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=kr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=On(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(On(e[n]/255)*255):e[n]=On(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let gh=0;class za{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:gh++}),this.uuid=wn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(eo(s[o].image)):r.push(eo(s[o]))}else r=eo(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function eo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?mh.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let vh=0;class ke extends Si{constructor(t=ke.DEFAULT_IMAGE,e=ke.DEFAULT_MAPPING,n=di,s=di,r=Mn,o=fi,a=_n,l=zn,c=ke.DEFAULT_ANISOTROPY,u=Yn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:vh++}),this.uuid=wn(),this.name="",this.source=new za(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new W(0,0),this.repeat=new W(1,1),this.center=new W(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Kt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==wc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case _i:t.x=t.x-Math.floor(t.x);break;case di:t.x=t.x<0?0:1;break;case jo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case _i:t.y=t.y-Math.floor(t.y);break;case di:t.y=t.y<0?0:1;break;case jo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}ke.DEFAULT_IMAGE=null;ke.DEFAULT_MAPPING=wc;ke.DEFAULT_ANISOTROPY=1;class le{constructor(t=0,e=0,n=0,s=1){le.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const l=t.elements,c=l[0],u=l[4],h=l[8],d=l[1],f=l[5],g=l[9],v=l[2],m=l[6],p=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(c+1)/2,_=(f+1)/2,C=(p+1)/2,R=(u+d)/4,P=(h+v)/4,D=(g+m)/4;return y>_&&y>C?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=R/n,r=P/n):_>C?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=R/s,r=D/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=P/r,s=D/r),this.set(n,s,r,e),this}let w=Math.sqrt((m-g)*(m-g)+(h-v)*(h-v)+(d-u)*(d-u));return Math.abs(w)<.001&&(w=1),this.x=(m-g)/w,this.y=(h-v)/w,this.z=(d-u)/w,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this.z=$t(this.z,t.z,e.z),this.w=$t(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this.z=$t(this.z,t,e),this.w=$t(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar($t(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class _h extends Si{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new le(0,0,t,e),this.scissorTest=!1,this.viewport=new le(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Mn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new ke(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new za(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class cn extends _h{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Oc extends ke{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=en,this.minFilter=en,this.wrapR=di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class xh extends ke{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=en,this.minFilter=en,this.wrapR=di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class En{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3];const d=r[o+0],f=r[o+1],g=r[o+2],v=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=v;return}if(h!==v||l!==d||c!==f||u!==g){let m=1-a;const p=l*d+c*f+u*g+h*v,w=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){const C=Math.sqrt(y),R=Math.atan2(C,p*w);m=Math.sin(m*R)/C,a=Math.sin(a*R)/C}const _=a*w;if(l=l*m+d*_,c=c*m+f*_,u=u*m+g*_,h=h*m+v*_,m===1-a){const C=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=C,c*=C,u*=C,h*=C}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,r,o){const a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return t[e]=a*g+u*h+l*f-c*d,t[e+1]=l*g+u*d+c*h-a*f,t[e+2]=c*g+u*f+a*d-l*h,t[e+3]=u*g-a*h-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),h=a(r/2),d=l(n/2),f=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=d*u*h+c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h-d*f*g;break;case"YXZ":this._x=d*u*h+c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h+d*f*g;break;case"ZXY":this._x=d*u*h-c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h-d*f*g;break;case"ZYX":this._x=d*u*h-c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h+d*f*g;break;case"YZX":this._x=d*u*h+c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h-d*f*g;break;case"XZY":this._x=d*u*h-c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],u=e[6],h=e[10],d=n+a+h;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>h){const f=2*Math.sqrt(1+n-a-h);this._w=(u-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>h){const f=2*Math.sqrt(1+a-n-h);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+u)/f}else{const f=2*Math.sqrt(1+h-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs($t(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-s*a,this._w=o*u-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-e)*u)/c,d=Math.sin(e*u)/c;return this._w=o*h+this._w*d,this._x=n*h+this._x*d,this._y=s*h+this._y*d,this._z=r*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class A{constructor(t=0,e=0,n=0){A.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(sl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(sl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),u=2*(a*e-r*s),h=2*(r*n-o*e);return this.x=e+l*c+o*h-a*u,this.y=n+l*u+a*c-r*h,this.z=s+l*h+r*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this.z=$t(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this.z=$t(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar($t(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return no.copy(this).projectOnVector(t),this.sub(no)}reflect(t){return this.sub(no.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos($t(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const no=new A,sl=new En;class bi{constructor(t=new A(1/0,1/0,1/0),e=new A(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(dn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(dn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=dn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,dn):dn.fromBufferAttribute(r,o),dn.applyMatrix4(t.matrixWorld),this.expandByPoint(dn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Qs.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Qs.copy(n.boundingBox)),Qs.applyMatrix4(t.matrixWorld),this.union(Qs)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,dn),dn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ss),tr.subVectors(this.max,Ss),Li.subVectors(t.a,Ss),Di.subVectors(t.b,Ss),Ii.subVectors(t.c,Ss),Gn.subVectors(Di,Li),kn.subVectors(Ii,Di),ti.subVectors(Li,Ii);let e=[0,-Gn.z,Gn.y,0,-kn.z,kn.y,0,-ti.z,ti.y,Gn.z,0,-Gn.x,kn.z,0,-kn.x,ti.z,0,-ti.x,-Gn.y,Gn.x,0,-kn.y,kn.x,0,-ti.y,ti.x,0];return!io(e,Li,Di,Ii,tr)||(e=[1,0,0,0,1,0,0,0,1],!io(e,Li,Di,Ii,tr))?!1:(er.crossVectors(Gn,kn),e=[er.x,er.y,er.z],io(e,Li,Di,Ii,tr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,dn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(dn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Rn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Rn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Rn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Rn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Rn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Rn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Rn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Rn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Rn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Rn=[new A,new A,new A,new A,new A,new A,new A,new A],dn=new A,Qs=new bi,Li=new A,Di=new A,Ii=new A,Gn=new A,kn=new A,ti=new A,Ss=new A,tr=new A,er=new A,ei=new A;function io(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ei.fromArray(i,r);const a=s.x*Math.abs(ei.x)+s.y*Math.abs(ei.y)+s.z*Math.abs(ei.z),l=t.dot(ei),c=e.dot(ei),u=n.dot(ei);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}const yh=new bi,bs=new A,so=new A;class ds{constructor(t=new A,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):yh.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;bs.subVectors(t,this.center);const e=bs.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(bs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(so.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(bs.copy(t.center).add(so)),this.expandByPoint(bs.copy(t.center).sub(so))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Pn=new A,ro=new A,nr=new A,Vn=new A,oo=new A,ir=new A,ao=new A;class Yr{constructor(t=new A,e=new A(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Pn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Pn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Pn.copy(this.origin).addScaledVector(this.direction,e),Pn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){ro.copy(t).add(e).multiplyScalar(.5),nr.copy(e).sub(t).normalize(),Vn.copy(this.origin).sub(ro);const r=t.distanceTo(e)*.5,o=-this.direction.dot(nr),a=Vn.dot(this.direction),l=-Vn.dot(nr),c=Vn.lengthSq(),u=Math.abs(1-o*o);let h,d,f,g;if(u>0)if(h=o*l-a,d=o*a-l,g=r*u,h>=0)if(d>=-g)if(d<=g){const v=1/u;h*=v,d*=v,f=h*(h+o*d+2*a)+d*(o*h+d+2*l)+c}else d=r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d<=-g?(h=Math.max(0,-(-o*r+a)),d=h>0?-r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c):d<=g?(h=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(h=Math.max(0,-(o*r+a)),d=h>0?r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c);else d=o>0?-r:r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(ro).addScaledVector(nr,d),f}intersectSphere(t,e){Pn.subVectors(t.center,this.origin);const n=Pn.dot(this.direction),s=Pn.dot(Pn)-n*n,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),u>=0?(r=(t.min.y-d.y)*u,o=(t.max.y-d.y)*u):(r=(t.max.y-d.y)*u,o=(t.min.y-d.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(t.min.z-d.z)*h,l=(t.max.z-d.z)*h):(a=(t.max.z-d.z)*h,l=(t.min.z-d.z)*h),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Pn)!==null}intersectTriangle(t,e,n,s,r){oo.subVectors(e,t),ir.subVectors(n,t),ao.crossVectors(oo,ir);let o=this.direction.dot(ao),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Vn.subVectors(this.origin,t);const l=a*this.direction.dot(ir.crossVectors(Vn,ir));if(l<0)return null;const c=a*this.direction.dot(oo.cross(Vn));if(c<0||l+c>o)return null;const u=-a*Vn.dot(ao);return u<0?null:this.at(u/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class de{constructor(t,e,n,s,r,o,a,l,c,u,h,d,f,g,v,m){de.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,u,h,d,f,g,v,m)}set(t,e,n,s,r,o,a,l,c,u,h,d,f,g,v,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=u,p[10]=h,p[14]=d,p[3]=f,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new de().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/Ui.setFromMatrixColumn(t,0).length(),r=1/Ui.setFromMatrixColumn(t,1).length(),o=1/Ui.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){const d=o*u,f=o*h,g=a*u,v=a*h;e[0]=l*u,e[4]=-l*h,e[8]=c,e[1]=f+g*c,e[5]=d-v*c,e[9]=-a*l,e[2]=v-d*c,e[6]=g+f*c,e[10]=o*l}else if(t.order==="YXZ"){const d=l*u,f=l*h,g=c*u,v=c*h;e[0]=d+v*a,e[4]=g*a-f,e[8]=o*c,e[1]=o*h,e[5]=o*u,e[9]=-a,e[2]=f*a-g,e[6]=v+d*a,e[10]=o*l}else if(t.order==="ZXY"){const d=l*u,f=l*h,g=c*u,v=c*h;e[0]=d-v*a,e[4]=-o*h,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*u,e[9]=v-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const d=o*u,f=o*h,g=a*u,v=a*h;e[0]=l*u,e[4]=g*c-f,e[8]=d*c+v,e[1]=l*h,e[5]=v*c+d,e[9]=f*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const d=o*l,f=o*c,g=a*l,v=a*c;e[0]=l*u,e[4]=v-d*h,e[8]=g*h+f,e[1]=h,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=f*h+g,e[10]=d-v*h}else if(t.order==="XZY"){const d=o*l,f=o*c,g=a*l,v=a*c;e[0]=l*u,e[4]=-h,e[8]=c*u,e[1]=d*h+v,e[5]=o*u,e[9]=f*h-g,e[2]=g*h-f,e[6]=a*u,e[10]=v*h+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Mh,t,Sh)}lookAt(t,e,n){const s=this.elements;return Je.subVectors(t,e),Je.lengthSq()===0&&(Je.z=1),Je.normalize(),Hn.crossVectors(n,Je),Hn.lengthSq()===0&&(Math.abs(n.z)===1?Je.x+=1e-4:Je.z+=1e-4,Je.normalize(),Hn.crossVectors(n,Je)),Hn.normalize(),sr.crossVectors(Je,Hn),s[0]=Hn.x,s[4]=sr.x,s[8]=Je.x,s[1]=Hn.y,s[5]=sr.y,s[9]=Je.y,s[2]=Hn.z,s[6]=sr.z,s[10]=Je.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],d=n[9],f=n[13],g=n[2],v=n[6],m=n[10],p=n[14],w=n[3],y=n[7],_=n[11],C=n[15],R=s[0],P=s[4],D=s[8],S=s[12],x=s[1],L=s[5],U=s[9],F=s[13],k=s[2],j=s[6],X=s[10],et=s[14],q=s[3],ut=s[7],ft=s[11],gt=s[15];return r[0]=o*R+a*x+l*k+c*q,r[4]=o*P+a*L+l*j+c*ut,r[8]=o*D+a*U+l*X+c*ft,r[12]=o*S+a*F+l*et+c*gt,r[1]=u*R+h*x+d*k+f*q,r[5]=u*P+h*L+d*j+f*ut,r[9]=u*D+h*U+d*X+f*ft,r[13]=u*S+h*F+d*et+f*gt,r[2]=g*R+v*x+m*k+p*q,r[6]=g*P+v*L+m*j+p*ut,r[10]=g*D+v*U+m*X+p*ft,r[14]=g*S+v*F+m*et+p*gt,r[3]=w*R+y*x+_*k+C*q,r[7]=w*P+y*L+_*j+C*ut,r[11]=w*D+y*U+_*X+C*ft,r[15]=w*S+y*F+_*et+C*gt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],h=t[6],d=t[10],f=t[14],g=t[3],v=t[7],m=t[11],p=t[15];return g*(+r*l*h-s*c*h-r*a*d+n*c*d+s*a*f-n*l*f)+v*(+e*l*f-e*c*d+r*o*d-s*o*f+s*c*u-r*l*u)+m*(+e*c*h-e*a*f-r*o*h+n*o*f+r*a*u-n*c*u)+p*(-s*a*u-e*l*h+e*a*d+s*o*h-n*o*d+n*l*u)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=t[9],d=t[10],f=t[11],g=t[12],v=t[13],m=t[14],p=t[15],w=h*m*c-v*d*c+v*l*f-a*m*f-h*l*p+a*d*p,y=g*d*c-u*m*c-g*l*f+o*m*f+u*l*p-o*d*p,_=u*v*c-g*h*c+g*a*f-o*v*f-u*a*p+o*h*p,C=g*h*l-u*v*l-g*a*d+o*v*d+u*a*m-o*h*m,R=e*w+n*y+s*_+r*C;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const P=1/R;return t[0]=w*P,t[1]=(v*d*r-h*m*r-v*s*f+n*m*f+h*s*p-n*d*p)*P,t[2]=(a*m*r-v*l*r+v*s*c-n*m*c-a*s*p+n*l*p)*P,t[3]=(h*l*r-a*d*r-h*s*c+n*d*c+a*s*f-n*l*f)*P,t[4]=y*P,t[5]=(u*m*r-g*d*r+g*s*f-e*m*f-u*s*p+e*d*p)*P,t[6]=(g*l*r-o*m*r-g*s*c+e*m*c+o*s*p-e*l*p)*P,t[7]=(o*d*r-u*l*r+u*s*c-e*d*c-o*s*f+e*l*f)*P,t[8]=_*P,t[9]=(g*h*r-u*v*r-g*n*f+e*v*f+u*n*p-e*h*p)*P,t[10]=(o*v*r-g*a*r+g*n*c-e*v*c-o*n*p+e*a*p)*P,t[11]=(u*a*r-o*h*r-u*n*c+e*h*c+o*n*f-e*a*f)*P,t[12]=C*P,t[13]=(u*v*s-g*h*s+g*n*d-e*v*d-u*n*m+e*h*m)*P,t[14]=(g*a*s-o*v*s-g*n*l+e*v*l+o*n*m-e*a*m)*P,t[15]=(o*h*s-u*a*s+u*n*l-e*h*l-o*n*d+e*a*d)*P,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,u=o+o,h=a+a,d=r*c,f=r*u,g=r*h,v=o*u,m=o*h,p=a*h,w=l*c,y=l*u,_=l*h,C=n.x,R=n.y,P=n.z;return s[0]=(1-(v+p))*C,s[1]=(f+_)*C,s[2]=(g-y)*C,s[3]=0,s[4]=(f-_)*R,s[5]=(1-(d+p))*R,s[6]=(m+w)*R,s[7]=0,s[8]=(g+y)*P,s[9]=(m-w)*P,s[10]=(1-(d+v))*P,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=Ui.set(s[0],s[1],s[2]).length();const o=Ui.set(s[4],s[5],s[6]).length(),a=Ui.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],fn.copy(this);const c=1/r,u=1/o,h=1/a;return fn.elements[0]*=c,fn.elements[1]*=c,fn.elements[2]*=c,fn.elements[4]*=u,fn.elements[5]*=u,fn.elements[6]*=u,fn.elements[8]*=h,fn.elements[9]*=h,fn.elements[10]*=h,e.setFromRotationMatrix(fn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Nn){const l=this.elements,c=2*r/(e-t),u=2*r/(n-s),h=(e+t)/(e-t),d=(n+s)/(n-s);let f,g;if(a===Nn)f=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Gr)f=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Nn){const l=this.elements,c=1/(e-t),u=1/(n-s),h=1/(o-r),d=(e+t)*c,f=(n+s)*u;let g,v;if(a===Nn)g=(o+r)*h,v=-2*h;else if(a===Gr)g=r*h,v=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Ui=new A,fn=new de,Mh=new A(0,0,0),Sh=new A(1,1,1),Hn=new A,sr=new A,Je=new A,rl=new de,ol=new En;class nn{constructor(t=0,e=0,n=0,s=nn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],h=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin($t(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-$t(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin($t(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-$t(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin($t(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-$t(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return rl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(rl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ol.setFromEuler(this),this.setFromQuaternion(ol,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}nn.DEFAULT_ORDER="XYZ";class Ga{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let bh=0;const al=new A,Ni=new En,Ln=new de,rr=new A,ws=new A,wh=new A,Th=new En,ll=new A(1,0,0),cl=new A(0,1,0),ul=new A(0,0,1),hl={type:"added"},Eh={type:"removed"},Fi={type:"childadded",child:null},lo={type:"childremoved",child:null};class Ee extends Si{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:bh++}),this.uuid=wn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ee.DEFAULT_UP.clone();const t=new A,e=new nn,n=new En,s=new A(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new de},normalMatrix:{value:new Kt}}),this.matrix=new de,this.matrixWorld=new de,this.matrixAutoUpdate=Ee.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ee.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ga,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ni.setFromAxisAngle(t,e),this.quaternion.multiply(Ni),this}rotateOnWorldAxis(t,e){return Ni.setFromAxisAngle(t,e),this.quaternion.premultiply(Ni),this}rotateX(t){return this.rotateOnAxis(ll,t)}rotateY(t){return this.rotateOnAxis(cl,t)}rotateZ(t){return this.rotateOnAxis(ul,t)}translateOnAxis(t,e){return al.copy(t).applyQuaternion(this.quaternion),this.position.add(al.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ll,t)}translateY(t){return this.translateOnAxis(cl,t)}translateZ(t){return this.translateOnAxis(ul,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ln.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?rr.copy(t):rr.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),ws.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ln.lookAt(ws,rr,this.up):Ln.lookAt(rr,ws,this.up),this.quaternion.setFromRotationMatrix(Ln),s&&(Ln.extractRotation(s.matrixWorld),Ni.setFromRotationMatrix(Ln),this.quaternion.premultiply(Ni.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(hl),Fi.child=t,this.dispatchEvent(Fi),Fi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Eh),lo.child=t,this.dispatchEvent(lo),lo.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ln.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ln.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ln),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(hl),Fi.child=t,this.dispatchEvent(Fi),Fi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ws,t,wh),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ws,Th,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),h=o(t.shapes),d=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}Ee.DEFAULT_UP=new A(0,1,0);Ee.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ee.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const pn=new A,Dn=new A,co=new A,In=new A,Oi=new A,Bi=new A,dl=new A,uo=new A,ho=new A,fo=new A,po=new le,mo=new le,go=new le;class ln{constructor(t=new A,e=new A,n=new A){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),pn.subVectors(t,e),s.cross(pn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){pn.subVectors(s,e),Dn.subVectors(n,e),co.subVectors(t,e);const o=pn.dot(pn),a=pn.dot(Dn),l=pn.dot(co),c=Dn.dot(Dn),u=Dn.dot(co),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;const d=1/h,f=(c*l-a*u)*d,g=(o*u-a*l)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,In)===null?!1:In.x>=0&&In.y>=0&&In.x+In.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,In)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,In.x),l.addScaledVector(o,In.y),l.addScaledVector(a,In.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return po.setScalar(0),mo.setScalar(0),go.setScalar(0),po.fromBufferAttribute(t,e),mo.fromBufferAttribute(t,n),go.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(po,r.x),o.addScaledVector(mo,r.y),o.addScaledVector(go,r.z),o}static isFrontFacing(t,e,n,s){return pn.subVectors(n,e),Dn.subVectors(t,e),pn.cross(Dn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return pn.subVectors(this.c,this.b),Dn.subVectors(this.a,this.b),pn.cross(Dn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return ln.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return ln.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return ln.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return ln.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return ln.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let o,a;Oi.subVectors(s,n),Bi.subVectors(r,n),uo.subVectors(t,n);const l=Oi.dot(uo),c=Bi.dot(uo);if(l<=0&&c<=0)return e.copy(n);ho.subVectors(t,s);const u=Oi.dot(ho),h=Bi.dot(ho);if(u>=0&&h<=u)return e.copy(s);const d=l*h-u*c;if(d<=0&&l>=0&&u<=0)return o=l/(l-u),e.copy(n).addScaledVector(Oi,o);fo.subVectors(t,r);const f=Oi.dot(fo),g=Bi.dot(fo);if(g>=0&&f<=g)return e.copy(r);const v=f*c-l*g;if(v<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(Bi,a);const m=u*g-f*h;if(m<=0&&h-u>=0&&f-g>=0)return dl.subVectors(r,s),a=(h-u)/(h-u+(f-g)),e.copy(s).addScaledVector(dl,a);const p=1/(m+v+d);return o=v*p,a=d*p,e.copy(n).addScaledVector(Oi,o).addScaledVector(Bi,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Bc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Wn={h:0,s:0,l:0},or={h:0,s:0,l:0};function vo(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class wt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ye){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,se.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=se.workingColorSpace){return this.r=t,this.g=e,this.b=n,se.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=se.workingColorSpace){if(t=Ba(t,1),e=$t(e,0,1),n=$t(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=vo(o,r,t+1/3),this.g=vo(o,r,t),this.b=vo(o,r,t-1/3)}return se.toWorkingColorSpace(this,s),this}setStyle(t,e=ye){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ye){const n=Bc[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=On(t.r),this.g=On(t.g),this.b=On(t.b),this}copyLinearToSRGB(t){return this.r=es(t.r),this.g=es(t.g),this.b=es(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ye){return se.fromWorkingColorSpace(Ge.copy(this),t),Math.round($t(Ge.r*255,0,255))*65536+Math.round($t(Ge.g*255,0,255))*256+Math.round($t(Ge.b*255,0,255))}getHexString(t=ye){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=se.workingColorSpace){se.fromWorkingColorSpace(Ge.copy(this),e);const n=Ge.r,s=Ge.g,r=Ge.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let l,c;const u=(a+o)/2;if(a===o)l=0,c=0;else{const h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=se.workingColorSpace){return se.fromWorkingColorSpace(Ge.copy(this),e),t.r=Ge.r,t.g=Ge.g,t.b=Ge.b,t}getStyle(t=ye){se.fromWorkingColorSpace(Ge.copy(this),t);const e=Ge.r,n=Ge.g,s=Ge.b;return t!==ye?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Wn),this.setHSL(Wn.h+t,Wn.s+e,Wn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Wn),t.getHSL(or);const n=Os(Wn.h,or.h,e),s=Os(Wn.s,or.s,e),r=Os(Wn.l,or.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ge=new wt;wt.NAMES=Bc;let Ah=0;class wi extends Si{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ah++}),this.uuid=wn(),this.name="",this.type="Material",this.blending=gi,this.side=Bn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Bo,this.blendDst=zo,this.blendEquation=li,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new wt(0,0,0),this.blendAlpha=0,this.depthFunc=is,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ja,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ri,this.stencilZFail=Ri,this.stencilZPass=Ri,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==gi&&(n.blending=this.blending),this.side!==Bn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Bo&&(n.blendSrc=this.blendSrc),this.blendDst!==zo&&(n.blendDst=this.blendDst),this.blendEquation!==li&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==is&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ja&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ri&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ri&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ri&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Tn extends wi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new nn,this.combine=vc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ce=new A,ar=new W;let Ch=0;class Ne{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ch++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Sa,this.updateRanges=[],this.gpuType=Sn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ar.fromBufferAttribute(this,e),ar.applyMatrix3(t),this.setXY(e,ar.x,ar.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyMatrix3(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyMatrix4(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyNormalMatrix(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.transformDirection(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=gn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=me(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=gn(e,this.array)),e}setX(t,e){return this.normalized&&(e=me(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=gn(e,this.array)),e}setY(t,e){return this.normalized&&(e=me(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=gn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=me(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=gn(e,this.array)),e}setW(t,e){return this.normalized&&(e=me(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=me(e,this.array),n=me(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=me(e,this.array),n=me(n,this.array),s=me(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=me(e,this.array),n=me(n,this.array),s=me(s,this.array),r=me(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Sa&&(t.usage=this.usage),t}}class zc extends Ne{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Gc extends Ne{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Xt extends Ne{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Rh=0;const on=new de,_o=new Ee,zi=new A,Qe=new bi,Ts=new bi,Ie=new A;class ge extends Si{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Rh++}),this.uuid=wn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Fc(t)?Gc:zc)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Kt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return on.makeRotationFromQuaternion(t),this.applyMatrix4(on),this}rotateX(t){return on.makeRotationX(t),this.applyMatrix4(on),this}rotateY(t){return on.makeRotationY(t),this.applyMatrix4(on),this}rotateZ(t){return on.makeRotationZ(t),this.applyMatrix4(on),this}translate(t,e,n){return on.makeTranslation(t,e,n),this.applyMatrix4(on),this}scale(t,e,n){return on.makeScale(t,e,n),this.applyMatrix4(on),this}lookAt(t){return _o.lookAt(t),_o.updateMatrix(),this.applyMatrix4(_o.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(zi).negate(),this.translate(zi.x,zi.y,zi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Xt(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new bi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new A(-1/0,-1/0,-1/0),new A(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];Qe.setFromBufferAttribute(r),this.morphTargetsRelative?(Ie.addVectors(this.boundingBox.min,Qe.min),this.boundingBox.expandByPoint(Ie),Ie.addVectors(this.boundingBox.max,Qe.max),this.boundingBox.expandByPoint(Ie)):(this.boundingBox.expandByPoint(Qe.min),this.boundingBox.expandByPoint(Qe.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ds);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new A,1/0);return}if(t){const n=this.boundingSphere.center;if(Qe.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];Ts.setFromBufferAttribute(a),this.morphTargetsRelative?(Ie.addVectors(Qe.min,Ts.min),Qe.expandByPoint(Ie),Ie.addVectors(Qe.max,Ts.max),Qe.expandByPoint(Ie)):(Qe.expandByPoint(Ts.min),Qe.expandByPoint(Ts.max))}Qe.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Ie.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ie));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Ie.fromBufferAttribute(a,c),l&&(zi.fromBufferAttribute(t,c),Ie.add(zi)),s=Math.max(s,n.distanceToSquared(Ie))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ne(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let D=0;D<n.count;D++)a[D]=new A,l[D]=new A;const c=new A,u=new A,h=new A,d=new W,f=new W,g=new W,v=new A,m=new A;function p(D,S,x){c.fromBufferAttribute(n,D),u.fromBufferAttribute(n,S),h.fromBufferAttribute(n,x),d.fromBufferAttribute(r,D),f.fromBufferAttribute(r,S),g.fromBufferAttribute(r,x),u.sub(c),h.sub(c),f.sub(d),g.sub(d);const L=1/(f.x*g.y-g.x*f.y);isFinite(L)&&(v.copy(u).multiplyScalar(g.y).addScaledVector(h,-f.y).multiplyScalar(L),m.copy(h).multiplyScalar(f.x).addScaledVector(u,-g.x).multiplyScalar(L),a[D].add(v),a[S].add(v),a[x].add(v),l[D].add(m),l[S].add(m),l[x].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let D=0,S=w.length;D<S;++D){const x=w[D],L=x.start,U=x.count;for(let F=L,k=L+U;F<k;F+=3)p(t.getX(F+0),t.getX(F+1),t.getX(F+2))}const y=new A,_=new A,C=new A,R=new A;function P(D){C.fromBufferAttribute(s,D),R.copy(C);const S=a[D];y.copy(S),y.sub(C.multiplyScalar(C.dot(S))).normalize(),_.crossVectors(R,S);const L=_.dot(l[D])<0?-1:1;o.setXYZW(D,y.x,y.y,y.z,L)}for(let D=0,S=w.length;D<S;++D){const x=w[D],L=x.start,U=x.count;for(let F=L,k=L+U;F<k;F+=3)P(t.getX(F+0)),P(t.getX(F+1)),P(t.getX(F+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ne(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const s=new A,r=new A,o=new A,a=new A,l=new A,c=new A,u=new A,h=new A;if(t)for(let d=0,f=t.count;d<f;d+=3){const g=t.getX(d+0),v=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,m),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ie.fromBufferAttribute(t,e),Ie.normalize(),t.setXYZ(e,Ie.x,Ie.y,Ie.z)}toNonIndexed(){function t(a,l){const c=a.array,u=a.itemSize,h=a.normalized,d=new c.constructor(l.length*u);let f=0,g=0;for(let v=0,m=l.length;v<m;v++){a.isInterleavedBufferAttribute?f=l[v]*a.data.stride+a.offset:f=l[v]*u;for(let p=0;p<u;p++)d[g++]=c[f++]}return new Ne(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ge,n=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=t(l,n);e.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){const d=c[u],f=t(d,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){const f=c[h];u.push(f.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const c in s){const u=s[c];this.setAttribute(c,u.clone(e))}const r=t.morphAttributes;for(const c in r){const u=[],h=r[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,u=o.length;c<u;c++){const h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const fl=new de,ni=new Yr,lr=new ds,pl=new A,cr=new A,ur=new A,hr=new A,xo=new A,dr=new A,ml=new A,fr=new A;class H extends Ee{constructor(t=new ge,e=new Tn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){dr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const u=a[l],h=r[l];u!==0&&(xo.fromBufferAttribute(h,t),o?dr.addScaledVector(xo,u):dr.addScaledVector(xo.sub(e),u))}e.add(dr)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),lr.copy(n.boundingSphere),lr.applyMatrix4(r),ni.copy(t.ray).recast(t.near),!(lr.containsPoint(ni.origin)===!1&&(ni.intersectSphere(lr,pl)===null||ni.origin.distanceToSquared(pl)>(t.far-t.near)**2))&&(fl.copy(r).invert(),ni.copy(t.ray).applyMatrix4(fl),!(n.boundingBox!==null&&ni.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ni)))}_computeIntersections(t,e,n){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=d.length;g<v;g++){const m=d[g],p=o[m.materialIndex],w=Math.max(m.start,f.start),y=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let _=w,C=y;_<C;_+=3){const R=a.getX(_),P=a.getX(_+1),D=a.getX(_+2);s=pr(this,p,t,n,c,u,h,R,P,D),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const w=a.getX(m),y=a.getX(m+1),_=a.getX(m+2);s=pr(this,o,t,n,c,u,h,w,y,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,v=d.length;g<v;g++){const m=d[g],p=o[m.materialIndex],w=Math.max(m.start,f.start),y=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let _=w,C=y;_<C;_+=3){const R=_,P=_+1,D=_+2;s=pr(this,p,t,n,c,u,h,R,P,D),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const w=m,y=m+1,_=m+2;s=pr(this,o,t,n,c,u,h,w,y,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function Ph(i,t,e,n,s,r,o,a){let l;if(t.side===Be?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Bn,a),l===null)return null;fr.copy(a),fr.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(fr);return c<e.near||c>e.far?null:{distance:c,point:fr.clone(),object:i}}function pr(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,cr),i.getVertexPosition(l,ur),i.getVertexPosition(c,hr);const u=Ph(i,t,e,n,cr,ur,hr,ml);if(u){const h=new A;ln.getBarycoord(ml,cr,ur,hr,h),s&&(u.uv=ln.getInterpolatedAttribute(s,a,l,c,h,new W)),r&&(u.uv1=ln.getInterpolatedAttribute(r,a,l,c,h,new W)),o&&(u.normal=ln.getInterpolatedAttribute(o,a,l,c,h,new A),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const d={a,b:l,c,normal:new A,materialIndex:0};ln.getNormal(cr,ur,hr,d.normal),u.face=d,u.barycoord=h}return u}class ae extends ge{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],u=[],h=[];let d=0,f=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Xt(c,3)),this.setAttribute("normal",new Xt(u,3)),this.setAttribute("uv",new Xt(h,2));function g(v,m,p,w,y,_,C,R,P,D,S){const x=_/P,L=C/D,U=_/2,F=C/2,k=R/2,j=P+1,X=D+1;let et=0,q=0;const ut=new A;for(let ft=0;ft<X;ft++){const gt=ft*L-F;for(let Nt=0;Nt<j;Nt++){const Vt=Nt*x-U;ut[v]=Vt*w,ut[m]=gt*y,ut[p]=k,c.push(ut.x,ut.y,ut.z),ut[v]=0,ut[m]=0,ut[p]=R>0?1:-1,u.push(ut.x,ut.y,ut.z),h.push(Nt/P),h.push(1-ft/D),et+=1}}for(let ft=0;ft<D;ft++)for(let gt=0;gt<P;gt++){const Nt=d+gt+j*ft,Vt=d+gt+j*(ft+1),J=d+(gt+1)+j*(ft+1),ot=d+(gt+1)+j*ft;l.push(Nt,Vt,ot),l.push(Vt,J,ot),q+=6}a.addGroup(f,q,S),f+=q,d+=et}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ae(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function us(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Xe(i){const t={};for(let e=0;e<i.length;e++){const n=us(i[e]);for(const s in n)t[s]=n[s]}return t}function Lh(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function kc(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:se.workingColorSpace}const Hs={clone:us,merge:Xe};var Dh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ih=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class we extends wi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Dh,this.fragmentShader=Ih,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=us(t.uniforms),this.uniformsGroups=Lh(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Vc extends Ee{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new de,this.projectionMatrix=new de,this.projectionMatrixInverse=new de,this.coordinateSystem=Nn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Xn=new A,gl=new W,vl=new W;class Ke extends Vc{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=cs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Fs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return cs*2*Math.atan(Math.tan(Fs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Xn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Xn.x,Xn.y).multiplyScalar(-t/Xn.z),Xn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Xn.x,Xn.y).multiplyScalar(-t/Xn.z)}getViewSize(t,e){return this.getViewBounds(t,gl,vl),e.subVectors(vl,gl)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Fs*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Gi=-90,ki=1;class Uh extends Ee{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Ke(Gi,ki,t,e);s.layers=this.layers,this.add(s);const r=new Ke(Gi,ki,t,e);r.layers=this.layers,this.add(r);const o=new Ke(Gi,ki,t,e);o.layers=this.layers,this.add(o);const a=new Ke(Gi,ki,t,e);a.layers=this.layers,this.add(a);const l=new Ke(Gi,ki,t,e);l.layers=this.layers,this.add(l);const c=new Ke(Gi,ki,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(const c of e)this.remove(c);if(t===Nn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Gr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,u]=this.children,h=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,u),t.setRenderTarget(h,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Hc extends ke{constructor(t,e,n,s,r,o,a,l,c,u){t=t!==void 0?t:[],e=e!==void 0?e:ss,super(t,e,n,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Nh extends cn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Hc(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Mn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ae(5,5,5),r=new we({name:"CubemapFromEquirect",uniforms:us(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Be,blending:Fn});r.uniforms.tEquirect.value=e;const o=new H(s,r),a=e.minFilter;return e.minFilter===fi&&(e.minFilter=Mn),new Uh(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}}class te extends Ee{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Fh={type:"move"};class yo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new te,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new te,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new A,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new A),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new te,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new A,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new A),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const v of t.hand.values()){const m=e.getJointPose(v,n),p=this._getHandJoint(c,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Fh)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new te;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class ka{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new wt(t),this.density=e}clone(){return new ka(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Oh extends Ee{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new nn,this.environmentIntensity=1,this.environmentRotation=new nn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Bh{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Sa,this.updateRanges=[],this.version=0,this.uuid=wn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=wn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=wn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const We=new A;class Vr{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyMatrix4(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyNormalMatrix(t),this.setXYZ(e,We.x,We.y,We.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.transformDirection(t),this.setXYZ(e,We.x,We.y,We.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=gn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=me(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=me(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=me(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=me(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=me(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=gn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=gn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=gn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=gn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=me(e,this.array),n=me(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=me(e,this.array),n=me(n,this.array),s=me(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=me(e,this.array),n=me(n,this.array),s=me(s,this.array),r=me(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Ne(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Vr(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class pi extends wi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new wt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Vi;const Es=new A,Hi=new A,Wi=new A,Xi=new W,As=new W,Wc=new de,mr=new A,Cs=new A,gr=new A,_l=new W,Mo=new W,xl=new W;class Ki extends Ee{constructor(t=new pi){if(super(),this.isSprite=!0,this.type="Sprite",Vi===void 0){Vi=new ge;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Bh(e,5);Vi.setIndex([0,1,2,0,2,3]),Vi.setAttribute("position",new Vr(n,3,0,!1)),Vi.setAttribute("uv",new Vr(n,2,3,!1))}this.geometry=Vi,this.material=t,this.center=new W(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Hi.setFromMatrixScale(this.matrixWorld),Wc.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Wi.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Hi.multiplyScalar(-Wi.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const o=this.center;vr(mr.set(-.5,-.5,0),Wi,o,Hi,s,r),vr(Cs.set(.5,-.5,0),Wi,o,Hi,s,r),vr(gr.set(.5,.5,0),Wi,o,Hi,s,r),_l.set(0,0),Mo.set(1,0),xl.set(1,1);let a=t.ray.intersectTriangle(mr,Cs,gr,!1,Es);if(a===null&&(vr(Cs.set(-.5,.5,0),Wi,o,Hi,s,r),Mo.set(0,1),a=t.ray.intersectTriangle(mr,gr,Cs,!1,Es),a===null))return;const l=t.ray.origin.distanceTo(Es);l<t.near||l>t.far||e.push({distance:l,point:Es.clone(),uv:ln.getInterpolation(Es,mr,Cs,gr,_l,Mo,xl,new W),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function vr(i,t,e,n,s,r){Xi.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(As.x=r*Xi.x-s*Xi.y,As.y=s*Xi.x+r*Xi.y):As.copy(Xi),i.copy(t),i.x+=As.x,i.y+=As.y,i.applyMatrix4(Wc)}class zh extends ke{constructor(t=null,e=1,n=1,s,r,o,a,l,c=en,u=en,h,d){super(null,o,a,l,c,u,s,r,h,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Hr extends Ne{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const qi=new de,yl=new de,_r=[],Ml=new bi,Gh=new de,Rs=new H,Ps=new ds;class xn extends H{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Hr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Gh)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new bi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,qi),Ml.copy(t.boundingBox).applyMatrix4(qi),this.boundingBox.union(Ml)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ds),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,qi),Ps.copy(t.boundingSphere).applyMatrix4(qi),this.boundingSphere.union(Ps)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(Rs.geometry=this.geometry,Rs.material=this.material,Rs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ps.copy(this.boundingSphere),Ps.applyMatrix4(n),t.ray.intersectsSphere(Ps)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,qi),yl.multiplyMatrices(n,qi),Rs.matrixWorld=yl,Rs.raycast(t,_r);for(let o=0,a=_r.length;o<a;o++){const l=_r[o];l.instanceId=r,l.object=this,e.push(l)}_r.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Hr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new zh(new Float32Array(s*this.count),s,this.count,Ua,Sn));const r=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const So=new A,kh=new A,Vh=new Kt;class qn{constructor(t=new A(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=So.subVectors(n,e).cross(kh.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(So),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Vh.getNormalMatrix(t),s=this.coplanarPoint(So).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ii=new ds,xr=new A;class Va{constructor(t=new qn,e=new qn,n=new qn,s=new qn,r=new qn,o=new qn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Nn){const n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],u=s[5],h=s[6],d=s[7],f=s[8],g=s[9],v=s[10],m=s[11],p=s[12],w=s[13],y=s[14],_=s[15];if(n[0].setComponents(l-r,d-c,m-f,_-p).normalize(),n[1].setComponents(l+r,d+c,m+f,_+p).normalize(),n[2].setComponents(l+o,d+u,m+g,_+w).normalize(),n[3].setComponents(l-o,d-u,m-g,_-w).normalize(),n[4].setComponents(l-a,d-h,m-v,_-y).normalize(),e===Nn)n[5].setComponents(l+a,d+h,m+v,_+y).normalize();else if(e===Gr)n[5].setComponents(a,h,v,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ii.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ii.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ii)}intersectsSprite(t){return ii.center.set(0,0,0),ii.radius=.7071067811865476,ii.applyMatrix4(t.matrixWorld),this.intersectsSphere(ii)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(xr.x=s.normal.x>0?t.max.x:t.min.x,xr.y=s.normal.y>0?t.max.y:t.min.y,xr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(xr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Hh extends wi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new wt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Sl=new de,ba=new Yr,yr=new ds,Mr=new A;class Wh extends Ee{constructor(t=new ge,e=new Hh){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),yr.copy(n.boundingSphere),yr.applyMatrix4(s),yr.radius+=r,t.ray.intersectsSphere(yr)===!1)return;Sl.copy(s).invert(),ba.copy(t.ray).applyMatrix4(Sl);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,h=n.attributes.position;if(c!==null){const d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let g=d,v=f;g<v;g++){const m=c.getX(g);Mr.fromBufferAttribute(h,m),bl(Mr,m,l,s,t,e,this)}}else{const d=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let g=d,v=f;g<v;g++)Mr.fromBufferAttribute(h,g),bl(Mr,g,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function bl(i,t,e,n,s,r,o){const a=ba.distanceSqToPoint(i);if(a<e){const l=new A;ba.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class qe extends ke{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Xc extends ke{constructor(t,e,n,s,r,o,a,l,c,u=ts){if(u!==ts&&u!==as)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===ts&&(n=xi),n===void 0&&u===as&&(n=os),super(null,s,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:en,this.minFilter=l!==void 0?l:en,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new za(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class An{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);const u=n[s],d=n[s+1]-u,f=(o-u)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new W:new A);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new A,s=[],r=[],o=[],a=new A,l=new de;for(let f=0;f<=t;f++){const g=f/t;s[f]=this.getTangentAt(g,new A)}r[0]=new A,o[0]=new A;let c=Number.MAX_VALUE;const u=Math.abs(s[0].x),h=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos($t(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos($t(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Ha extends An{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new W){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*u-f*h+this.aX,c=d*h+f*u+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Xh extends Ha{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Wa(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,h){let d=(o-r)/c-(a-r)/(c+u)+(a-o)/u,f=(a-o)/u-(l-o)/(u+h)+(l-a)/h;d*=u,f*=u,s(o,a,d,f)},calc:function(r){const o=r*r,a=o*r;return i+t*r+e*o+n*a}}}const Sr=new A,bo=new Wa,wo=new Wa,To=new Wa;class tn extends An{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new A){const n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(Sr.subVectors(s[0],s[1]).add(s[0]),c=Sr);const h=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(Sr.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Sr),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(h),f),v=Math.pow(h.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(u),f);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),bo.initNonuniformCatmullRom(c.x,h.x,d.x,u.x,g,v,m),wo.initNonuniformCatmullRom(c.y,h.y,d.y,u.y,g,v,m),To.initNonuniformCatmullRom(c.z,h.z,d.z,u.z,g,v,m)}else this.curveType==="catmullrom"&&(bo.initCatmullRom(c.x,h.x,d.x,u.x,this.tension),wo.initCatmullRom(c.y,h.y,d.y,u.y,this.tension),To.initCatmullRom(c.z,h.z,d.z,u.z,this.tension));return n.set(bo.calc(l),wo.calc(l),To.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new A().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function wl(i,t,e,n,s){const r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function qh(i,t){const e=1-i;return e*e*t}function Yh(i,t){return 2*(1-i)*i*t}function Zh(i,t){return i*i*t}function Bs(i,t,e,n){return qh(i,t)+Yh(i,e)+Zh(i,n)}function jh(i,t){const e=1-i;return e*e*e*t}function Kh(i,t){const e=1-i;return 3*e*e*i*t}function $h(i,t){return 3*(1-i)*i*i*t}function Jh(i,t){return i*i*i*t}function zs(i,t,e,n,s){return jh(i,t)+Kh(i,e)+$h(i,n)+Jh(i,s)}class qc extends An{constructor(t=new W,e=new W,n=new W,s=new W){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new W){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(zs(t,s.x,r.x,o.x,a.x),zs(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Qh extends An{constructor(t=new A,e=new A,n=new A,s=new A){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new A){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(zs(t,s.x,r.x,o.x,a.x),zs(t,s.y,r.y,o.y,a.y),zs(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Yc extends An{constructor(t=new W,e=new W){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new W){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new W){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class td extends An{constructor(t=new A,e=new A){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new A){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new A){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Zc extends An{constructor(t=new W,e=new W,n=new W){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new W){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Bs(t,s.x,r.x,o.x),Bs(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class jc extends An{constructor(t=new A,e=new A,n=new A){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new A){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Bs(t,s.x,r.x,o.x),Bs(t,s.y,r.y,o.y),Bs(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Zr extends An{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new W){const n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return n.set(wl(a,l.x,c.x,u.x,h.x),wl(a,l.y,c.y,u.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new W().fromArray(s))}return this}}var Wr=Object.freeze({__proto__:null,ArcCurve:Xh,CatmullRomCurve3:tn,CubicBezierCurve:qc,CubicBezierCurve3:Qh,EllipseCurve:Ha,LineCurve:Yc,LineCurve3:td,QuadraticBezierCurve:Zc,QuadraticBezierCurve3:jc,SplineCurve:Zr});class ed extends An{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Wr[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){const u=l[c];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new Wr[s.type]().fromJSON(s))}return this}}class wa extends ed{constructor(t){super(),this.type="Path",this.currentPoint=new W,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Yc(this.currentPoint.clone(),new W(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new Zc(this.currentPoint.clone(),new W(t,e),new W(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){const a=new qc(this.currentPoint.clone(),new W(t,e),new W(n,s),new W(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Zr(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){const c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){const c=new Ha(t,e,n,s,r,o,a,l);if(this.curves.length>0){const h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);const u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Zn extends ge{constructor(t=[new W(0,-.5),new W(.5,0),new W(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=$t(s,0,Math.PI*2);const r=[],o=[],a=[],l=[],c=[],u=1/e,h=new A,d=new W,f=new A,g=new A,v=new A;let m=0,p=0;for(let w=0;w<=t.length-1;w++)switch(w){case 0:m=t[w+1].x-t[w].x,p=t[w+1].y-t[w].y,f.x=p*1,f.y=-m,f.z=p*0,v.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(v.x,v.y,v.z);break;default:m=t[w+1].x-t[w].x,p=t[w+1].y-t[w].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),l.push(f.x,f.y,f.z),v.copy(g)}for(let w=0;w<=e;w++){const y=n+w*u*s,_=Math.sin(y),C=Math.cos(y);for(let R=0;R<=t.length-1;R++){h.x=t[R].x*_,h.y=t[R].y,h.z=t[R].x*C,o.push(h.x,h.y,h.z),d.x=w/e,d.y=R/(t.length-1),a.push(d.x,d.y);const P=l[3*R+0]*_,D=l[3*R+1],S=l[3*R+0]*C;c.push(P,D,S)}}for(let w=0;w<e;w++)for(let y=0;y<t.length-1;y++){const _=y+w*t.length,C=_,R=_+t.length,P=_+t.length+1,D=_+1;r.push(C,R,D),r.push(P,D,R)}this.setIndex(r),this.setAttribute("position",new Xt(o,3)),this.setAttribute("uv",new Xt(a,2)),this.setAttribute("normal",new Xt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Zn(t.points,t.segments,t.phiStart,t.phiLength)}}class Ws extends ge{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],o=[],a=[],l=[],c=new A,u=new W;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,d=3;h<=e;h++,d+=3){const f=n+h/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[d]/t+1)/2,u.y=(o[d+1]/t+1)/2,l.push(u.x,u.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new Xt(o,3)),this.setAttribute("normal",new Xt(a,3)),this.setAttribute("uv",new Xt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ws(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class ee extends ge{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const u=[],h=[],d=[],f=[];let g=0;const v=[],m=n/2;let p=0;w(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new Xt(h,3)),this.setAttribute("normal",new Xt(d,3)),this.setAttribute("uv",new Xt(f,2));function w(){const _=new A,C=new A;let R=0;const P=(e-t)/n;for(let D=0;D<=r;D++){const S=[],x=D/r,L=x*(e-t)+t;for(let U=0;U<=s;U++){const F=U/s,k=F*l+a,j=Math.sin(k),X=Math.cos(k);C.x=L*j,C.y=-x*n+m,C.z=L*X,h.push(C.x,C.y,C.z),_.set(j,P,X).normalize(),d.push(_.x,_.y,_.z),f.push(F,1-x),S.push(g++)}v.push(S)}for(let D=0;D<s;D++)for(let S=0;S<r;S++){const x=v[S][D],L=v[S+1][D],U=v[S+1][D+1],F=v[S][D+1];(t>0||S!==0)&&(u.push(x,L,F),R+=3),(e>0||S!==r-1)&&(u.push(L,U,F),R+=3)}c.addGroup(p,R,0),p+=R}function y(_){const C=g,R=new W,P=new A;let D=0;const S=_===!0?t:e,x=_===!0?1:-1;for(let U=1;U<=s;U++)h.push(0,m*x,0),d.push(0,x,0),f.push(.5,.5),g++;const L=g;for(let U=0;U<=s;U++){const k=U/s*l+a,j=Math.cos(k),X=Math.sin(k);P.x=S*X,P.y=m*x,P.z=S*j,h.push(P.x,P.y,P.z),d.push(0,x,0),R.x=j*.5+.5,R.y=X*.5*x+.5,f.push(R.x,R.y),g++}for(let U=0;U<s;U++){const F=C+U,k=L+U;_===!0?u.push(k,k+1,F):u.push(k+1,k,F),D+=3}c.addGroup(p,D,_===!0?1:2),p+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ee(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ns extends ee{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new ns(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class jr extends wa{constructor(t){super(t),this.uuid=wn(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new wa().fromJSON(s))}return this}}class nd{static triangulate(t,e,n=2){const s=e&&e.length,r=s?e[0]*n:t.length;let o=Kc(t,0,r,n,!0);const a=[];if(!o||o.next===o.prev)return a;let l,c,u,h,d,f,g;if(s&&(o=ad(t,e,o,n)),t.length>80*n){l=u=t[0],c=h=t[1];for(let v=n;v<r;v+=n)d=t[v],f=t[v+1],d<l&&(l=d),f<c&&(c=f),d>u&&(u=d),f>h&&(h=f);g=Math.max(u-l,h-c),g=g!==0?32767/g:0}return Xs(o,a,n,l,c,g,0),a}}function Kc(i,t,e,n,s){let r,o;if(s===_d(i,t,e,n)>0)for(r=t;r<e;r+=n)o=Tl(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=Tl(r,i[r],i[r+1],o);return o&&Kr(o,o.next)&&(Ys(o),o=o.next),o}function yi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Kr(e,e.next)||Se(e.prev,e,e.next)===0)){if(Ys(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Xs(i,t,e,n,s,r,o){if(!i)return;!o&&r&&dd(i,n,s,r);let a=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?sd(i,n,s,r):id(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(c.i/e|0),Ys(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=rd(yi(i),t,e),Xs(i,t,e,n,s,r,2)):o===2&&od(i,t,e,n,s,r):Xs(yi(i),t,e,n,s,r,1);break}}}function id(i){const t=i.prev,e=i,n=i.next;if(Se(t,e,n)>=0)return!1;const s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,u=s<r?s<o?s:o:r<o?r:o,h=a<l?a<c?a:c:l<c?l:c,d=s>r?s>o?s:o:r>o?r:o,f=a>l?a>c?a:c:l>c?l:c;let g=n.next;for(;g!==t;){if(g.x>=u&&g.x<=d&&g.y>=h&&g.y<=f&&$i(s,a,r,l,o,c,g.x,g.y)&&Se(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function sd(i,t,e,n){const s=i.prev,r=i,o=i.next;if(Se(s,r,o)>=0)return!1;const a=s.x,l=r.x,c=o.x,u=s.y,h=r.y,d=o.y,f=a<l?a<c?a:c:l<c?l:c,g=u<h?u<d?u:d:h<d?h:d,v=a>l?a>c?a:c:l>c?l:c,m=u>h?u>d?u:d:h>d?h:d,p=Ta(f,g,t,e,n),w=Ta(v,m,t,e,n);let y=i.prevZ,_=i.nextZ;for(;y&&y.z>=p&&_&&_.z<=w;){if(y.x>=f&&y.x<=v&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&$i(a,u,l,h,c,d,y.x,y.y)&&Se(y.prev,y,y.next)>=0||(y=y.prevZ,_.x>=f&&_.x<=v&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&$i(a,u,l,h,c,d,_.x,_.y)&&Se(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;y&&y.z>=p;){if(y.x>=f&&y.x<=v&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&$i(a,u,l,h,c,d,y.x,y.y)&&Se(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;_&&_.z<=w;){if(_.x>=f&&_.x<=v&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&$i(a,u,l,h,c,d,_.x,_.y)&&Se(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function rd(i,t,e){let n=i;do{const s=n.prev,r=n.next.next;!Kr(s,r)&&$c(s,n,n.next,r)&&qs(s,r)&&qs(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Ys(n),Ys(n.next),n=i=r),n=n.next}while(n!==i);return yi(n)}function od(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&md(o,a)){let l=Jc(o,a);o=yi(o,o.next),l=yi(l,l.next),Xs(o,t,e,n,s,r,0),Xs(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function ad(i,t,e,n){const s=[];let r,o,a,l,c;for(r=0,o=t.length;r<o;r++)a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=Kc(i,a,l,n,!1),c===c.next&&(c.steiner=!0),s.push(pd(c));for(s.sort(ld),r=0;r<s.length;r++)e=cd(s[r],e);return e}function ld(i,t){return i.x-t.x}function cd(i,t){const e=ud(i,t);if(!e)return t;const n=Jc(e,i);return yi(n,n.next),yi(e,e.next)}function ud(i,t){let e=t,n=-1/0,s;const r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){const d=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=r&&d>n&&(n=d,s=e.x<e.next.x?e:e.next,d===r))return s}e=e.next}while(e!==t);if(!s)return null;const a=s,l=s.x,c=s.y;let u=1/0,h;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&$i(o<c?r:n,o,l,c,o<c?n:r,o,e.x,e.y)&&(h=Math.abs(o-e.y)/(r-e.x),qs(e,i)&&(h<u||h===u&&(e.x>s.x||e.x===s.x&&hd(s,e)))&&(s=e,u=h)),e=e.next;while(e!==a);return s}function hd(i,t){return Se(i.prev,i,t.prev)<0&&Se(t.next,i,i.next)<0}function dd(i,t,e,n){let s=i;do s.z===0&&(s.z=Ta(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,fd(s)}function fd(i){let t,e,n,s,r,o,a,l,c=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<c&&(a++,n=n.nextZ,!!n);t++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,c*=2}while(o>1);return i}function Ta(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function pd(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function $i(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function md(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!gd(i,t)&&(qs(i,t)&&qs(t,i)&&vd(i,t)&&(Se(i.prev,i,t.prev)||Se(i,t.prev,t))||Kr(i,t)&&Se(i.prev,i,i.next)>0&&Se(t.prev,t,t.next)>0)}function Se(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Kr(i,t){return i.x===t.x&&i.y===t.y}function $c(i,t,e,n){const s=wr(Se(i,t,e)),r=wr(Se(i,t,n)),o=wr(Se(e,n,i)),a=wr(Se(e,n,t));return!!(s!==r&&o!==a||s===0&&br(i,e,t)||r===0&&br(i,n,t)||o===0&&br(e,i,n)||a===0&&br(e,t,n))}function br(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function wr(i){return i>0?1:i<0?-1:0}function gd(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&$c(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function qs(i,t){return Se(i.prev,i,i.next)<0?Se(i,t,i.next)>=0&&Se(i,i.prev,t)>=0:Se(i,t,i.prev)<0||Se(i,i.next,t)<0}function vd(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Jc(i,t){const e=new Ea(i.i,i.x,i.y),n=new Ea(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Tl(i,t,e,n){const s=new Ea(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ys(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Ea(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function _d(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}class Gs{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return Gs.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];El(t),Al(n,t);let o=t.length;e.forEach(El);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Al(n,e[l]);const a=nd.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}}function El(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Al(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class Zs extends ge{constructor(t=new jr([new W(.5,.5),new W(-.5,.5),new W(-.5,-.5),new W(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){const c=t[a];o(c)}this.setAttribute("position",new Xt(s,3)),this.setAttribute("uv",new Xt(r,2)),this.computeVertexNormals();function o(a){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1;let d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,w=e.UVGenerator!==void 0?e.UVGenerator:xd;let y,_=!1,C,R,P,D;p&&(y=p.getSpacedPoints(u),_=!0,d=!1,C=p.computeFrenetFrames(u,!1),R=new A,P=new A,D=new A),d||(m=0,f=0,g=0,v=0);const S=a.extractPoints(c);let x=S.shape;const L=S.holes;if(!Gs.isClockWise(x)){x=x.reverse();for(let I=0,G=L.length;I<G;I++){const T=L[I];Gs.isClockWise(T)&&(L[I]=T.reverse())}}const F=Gs.triangulateShape(x,L),k=x;for(let I=0,G=L.length;I<G;I++){const T=L[I];x=x.concat(T)}function j(I,G,T){return G||console.error("THREE.ExtrudeGeometry: vec does not exist"),I.clone().addScaledVector(G,T)}const X=x.length,et=F.length;function q(I,G,T){let at,O,nt;const K=I.x-G.x,vt=I.y-G.y,ct=T.x-I.x,E=T.y-I.y,M=K*K+vt*vt,V=K*E-vt*ct;if(Math.abs(V)>Number.EPSILON){const tt=Math.sqrt(M),st=Math.sqrt(ct*ct+E*E),it=G.x-vt/tt,Ut=G.y+K/tt,xt=T.x-E/st,Et=T.y+ct/st,Jt=((xt-it)*E-(Et-Ut)*ct)/(K*E-vt*ct);at=it+K*Jt-I.x,O=Ut+vt*Jt-I.y;const dt=at*at+O*O;if(dt<=2)return new W(at,O);nt=Math.sqrt(dt/2)}else{let tt=!1;K>Number.EPSILON?ct>Number.EPSILON&&(tt=!0):K<-Number.EPSILON?ct<-Number.EPSILON&&(tt=!0):Math.sign(vt)===Math.sign(E)&&(tt=!0),tt?(at=-vt,O=K,nt=Math.sqrt(M)):(at=K,O=vt,nt=Math.sqrt(M/2))}return new W(at/nt,O/nt)}const ut=[];for(let I=0,G=k.length,T=G-1,at=I+1;I<G;I++,T++,at++)T===G&&(T=0),at===G&&(at=0),ut[I]=q(k[I],k[T],k[at]);const ft=[];let gt,Nt=ut.concat();for(let I=0,G=L.length;I<G;I++){const T=L[I];gt=[];for(let at=0,O=T.length,nt=O-1,K=at+1;at<O;at++,nt++,K++)nt===O&&(nt=0),K===O&&(K=0),gt[at]=q(T[at],T[nt],T[K]);ft.push(gt),Nt=Nt.concat(gt)}for(let I=0;I<m;I++){const G=I/m,T=f*Math.cos(G*Math.PI/2),at=g*Math.sin(G*Math.PI/2)+v;for(let O=0,nt=k.length;O<nt;O++){const K=j(k[O],ut[O],at);lt(K.x,K.y,-T)}for(let O=0,nt=L.length;O<nt;O++){const K=L[O];gt=ft[O];for(let vt=0,ct=K.length;vt<ct;vt++){const E=j(K[vt],gt[vt],at);lt(E.x,E.y,-T)}}}const Vt=g+v;for(let I=0;I<X;I++){const G=d?j(x[I],Nt[I],Vt):x[I];_?(P.copy(C.normals[0]).multiplyScalar(G.x),R.copy(C.binormals[0]).multiplyScalar(G.y),D.copy(y[0]).add(P).add(R),lt(D.x,D.y,D.z)):lt(G.x,G.y,0)}for(let I=1;I<=u;I++)for(let G=0;G<X;G++){const T=d?j(x[G],Nt[G],Vt):x[G];_?(P.copy(C.normals[I]).multiplyScalar(T.x),R.copy(C.binormals[I]).multiplyScalar(T.y),D.copy(y[I]).add(P).add(R),lt(D.x,D.y,D.z)):lt(T.x,T.y,h/u*I)}for(let I=m-1;I>=0;I--){const G=I/m,T=f*Math.cos(G*Math.PI/2),at=g*Math.sin(G*Math.PI/2)+v;for(let O=0,nt=k.length;O<nt;O++){const K=j(k[O],ut[O],at);lt(K.x,K.y,h+T)}for(let O=0,nt=L.length;O<nt;O++){const K=L[O];gt=ft[O];for(let vt=0,ct=K.length;vt<ct;vt++){const E=j(K[vt],gt[vt],at);_?lt(E.x,E.y+y[u-1].y,y[u-1].x+T):lt(E.x,E.y,h+T)}}}J(),ot();function J(){const I=s.length/3;if(d){let G=0,T=X*G;for(let at=0;at<et;at++){const O=F[at];At(O[2]+T,O[1]+T,O[0]+T)}G=u+m*2,T=X*G;for(let at=0;at<et;at++){const O=F[at];At(O[0]+T,O[1]+T,O[2]+T)}}else{for(let G=0;G<et;G++){const T=F[G];At(T[2],T[1],T[0])}for(let G=0;G<et;G++){const T=F[G];At(T[0]+X*u,T[1]+X*u,T[2]+X*u)}}n.addGroup(I,s.length/3-I,0)}function ot(){const I=s.length/3;let G=0;mt(k,G),G+=k.length;for(let T=0,at=L.length;T<at;T++){const O=L[T];mt(O,G),G+=O.length}n.addGroup(I,s.length/3-I,1)}function mt(I,G){let T=I.length;for(;--T>=0;){const at=T;let O=T-1;O<0&&(O=I.length-1);for(let nt=0,K=u+m*2;nt<K;nt++){const vt=X*nt,ct=X*(nt+1),E=G+at+vt,M=G+O+vt,V=G+O+ct,tt=G+at+ct;Gt(E,M,V,tt)}}}function lt(I,G,T){l.push(I),l.push(G),l.push(T)}function At(I,G,T){ht(I),ht(G),ht(T);const at=s.length/3,O=w.generateTopUV(n,s,at-3,at-2,at-1);Z(O[0]),Z(O[1]),Z(O[2])}function Gt(I,G,T,at){ht(I),ht(G),ht(at),ht(G),ht(T),ht(at);const O=s.length/3,nt=w.generateSideWallUV(n,s,O-6,O-3,O-2,O-1);Z(nt[0]),Z(nt[1]),Z(nt[3]),Z(nt[1]),Z(nt[2]),Z(nt[3])}function ht(I){s.push(l[I*3+0]),s.push(l[I*3+1]),s.push(l[I*3+2])}function Z(I){r.push(I.x),r.push(I.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return yd(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];n.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Wr[s.type]().fromJSON(s)),new Zs(n,t.options)}}const xd={generateTopUV:function(i,t,e,n,s){const r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],u=t[s*3+1];return[new W(r,o),new W(a,l),new W(c,u)]},generateSideWallUV:function(i,t,e,n,s,r){const o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],u=t[n*3+1],h=t[n*3+2],d=t[s*3],f=t[s*3+1],g=t[s*3+2],v=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new W(o,1-l),new W(c,1-h),new W(d,1-g),new W(v,1-p)]:[new W(a,1-l),new W(u,1-h),new W(f,1-g),new W(m,1-p)]}};function yd(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Ue extends ge{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,h=t/a,d=e/l,f=[],g=[],v=[],m=[];for(let p=0;p<u;p++){const w=p*d-o;for(let y=0;y<c;y++){const _=y*h-r;g.push(_,-w,0),v.push(0,0,1),m.push(y/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let w=0;w<a;w++){const y=w+c*p,_=w+c*(p+1),C=w+1+c*(p+1),R=w+1+c*p;f.push(y,_,R),f.push(_,C,R)}this.setIndex(f),this.setAttribute("position",new Xt(g,3)),this.setAttribute("normal",new Xt(v,3)),this.setAttribute("uv",new Xt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ue(t.width,t.height,t.widthSegments,t.heightSegments)}}class he extends ge{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const u=[],h=new A,d=new A,f=[],g=[],v=[],m=[];for(let p=0;p<=n;p++){const w=[],y=p/n;let _=0;p===0&&o===0?_=.5/e:p===n&&l===Math.PI&&(_=-.5/e);for(let C=0;C<=e;C++){const R=C/e;h.x=-t*Math.cos(s+R*r)*Math.sin(o+y*a),h.y=t*Math.cos(o+y*a),h.z=t*Math.sin(s+R*r)*Math.sin(o+y*a),g.push(h.x,h.y,h.z),d.copy(h).normalize(),v.push(d.x,d.y,d.z),m.push(R+_,1-y),w.push(c++)}u.push(w)}for(let p=0;p<n;p++)for(let w=0;w<e;w++){const y=u[p][w+1],_=u[p][w],C=u[p+1][w],R=u[p+1][w+1];(p!==0||o>0)&&f.push(y,_,R),(p!==n-1||l<Math.PI)&&f.push(_,C,R)}this.setIndex(f),this.setAttribute("position",new Xt(g,3)),this.setAttribute("normal",new Xt(v,3)),this.setAttribute("uv",new Xt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new he(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class jn extends ge{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],a=[],l=[],c=[],u=new A,h=new A,d=new A;for(let f=0;f<=n;f++)for(let g=0;g<=s;g++){const v=g/s*r,m=f/n*Math.PI*2;h.x=(t+e*Math.cos(m))*Math.cos(v),h.y=(t+e*Math.cos(m))*Math.sin(v),h.z=e*Math.sin(m),a.push(h.x,h.y,h.z),u.x=t*Math.cos(v),u.y=t*Math.sin(v),d.subVectors(h,u).normalize(),l.push(d.x,d.y,d.z),c.push(g/s),c.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=s;g++){const v=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,p=(s+1)*(f-1)+g,w=(s+1)*f+g;o.push(v,m,w),o.push(m,p,w)}this.setIndex(o),this.setAttribute("position",new Xt(a,3)),this.setAttribute("normal",new Xt(l,3)),this.setAttribute("uv",new Xt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new jn(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Mi extends ge{constructor(t=new jc(new A(-1,-1,0),new A(-1,1,0),new A(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};const o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new A,l=new A,c=new W;let u=new A;const h=[],d=[],f=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new Xt(h,3)),this.setAttribute("normal",new Xt(d,3)),this.setAttribute("uv",new Xt(f,2));function v(){for(let y=0;y<e;y++)m(y);m(r===!1?e:0),w(),p()}function m(y){u=t.getPointAt(y/e,u);const _=o.normals[y],C=o.binormals[y];for(let R=0;R<=s;R++){const P=R/s*Math.PI*2,D=Math.sin(P),S=-Math.cos(P);l.x=S*_.x+D*C.x,l.y=S*_.y+D*C.y,l.z=S*_.z+D*C.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=u.x+n*l.x,a.y=u.y+n*l.y,a.z=u.z+n*l.z,h.push(a.x,a.y,a.z)}}function p(){for(let y=1;y<=e;y++)for(let _=1;_<=s;_++){const C=(s+1)*(y-1)+(_-1),R=(s+1)*y+(_-1),P=(s+1)*y+_,D=(s+1)*(y-1)+_;g.push(C,R,D),g.push(R,P,D)}}function w(){for(let y=0;y<=e;y++)for(let _=0;_<=s;_++)c.x=y/e,c.y=_/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Mi(new Wr[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class Md extends we{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Sd extends wi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new wt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Uc,this.normalScale=new W(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new nn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class bd extends wi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Bu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class wd extends wi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Xa extends Ee{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new wt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Td extends Xa{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ee.DEFAULT_UP),this.updateMatrix(),this.groundColor=new wt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Eo=new de,Cl=new A,Rl=new A;class Qc{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new W(512,512),this.map=null,this.mapPass=null,this.matrix=new de,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Va,this._frameExtents=new W(1,1),this._viewportCount=1,this._viewports=[new le(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Cl.setFromMatrixPosition(t.matrixWorld),e.position.copy(Cl),Rl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Rl),e.updateMatrixWorld(),Eo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Eo),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Eo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Ed extends Qc{constructor(){super(new Ke(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,n=cs*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class tu extends Xa{constructor(t,e,n=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ee.DEFAULT_UP),this.updateMatrix(),this.target=new Ee,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Ed}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const Pl=new de,Ls=new A,Ao=new A;class Ad extends Qc{constructor(){super(new Ke(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new W(4,2),this._viewportCount=6,this._viewports=[new le(2,1,1,1),new le(0,1,1,1),new le(3,1,1,1),new le(1,1,1,1),new le(3,0,1,1),new le(1,0,1,1)],this._cubeDirections=[new A(1,0,0),new A(-1,0,0),new A(0,0,1),new A(0,0,-1),new A(0,1,0),new A(0,-1,0)],this._cubeUps=[new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,0,1),new A(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Ls.setFromMatrixPosition(t.matrixWorld),n.position.copy(Ls),Ao.copy(n.position),Ao.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Ao),n.updateMatrixWorld(),s.makeTranslation(-Ls.x,-Ls.y,-Ls.z),Pl.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Pl)}}class eu extends Xa{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Ad}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class nu extends Vc{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Cd extends ge{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}class Rd extends Ke{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t,this.index=0}}class iu{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Ll(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=Ll();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function Ll(){return performance.now()}const Dl=new de;class Pd{constructor(t,e,n=0,s=1/0){this.ray=new Yr(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Ga,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Dl.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Dl),this}intersectObject(t,e=!0,n=[]){return Aa(t,this,n,e),n.sort(Il),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Aa(t[s],this,n,e);return n.sort(Il),n}}function Il(i,t){return i.distance-t.distance}function Aa(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let o=0,a=r.length;o<a;o++)Aa(r[o],t,e,!0)}}class Ul{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=$t(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos($t(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class Ld extends Si{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}function Nl(i,t,e,n){const s=Dd(n);switch(e){case Cc:return i*t;case Pc:return i*t;case Lc:return i*t*2;case Ua:return i*t/s.components*s.byteLength;case Na:return i*t/s.components*s.byteLength;case Dc:return i*t*2/s.components*s.byteLength;case Fa:return i*t*2/s.components*s.byteLength;case Rc:return i*t*3/s.components*s.byteLength;case _n:return i*t*4/s.components*s.byteLength;case Oa:return i*t*4/s.components*s.byteLength;case Dr:case Ir:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ur:case Nr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case $o:case Qo:return Math.max(i,16)*Math.max(t,8)/4;case Ko:case Jo:return Math.max(i,8)*Math.max(t,8)/2;case ta:case ea:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case na:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ia:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case sa:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ra:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case oa:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case aa:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case la:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ca:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ua:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case ha:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case da:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case fa:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case pa:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ma:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ga:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Fr:case va:case _a:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Ic:case xa:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ya:case Ma:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Dd(i){switch(i){case zn:case Tc:return{byteLength:1,components:1};case Vs:case Ec:case bn:return{byteLength:2,components:1};case Da:case Ia:return{byteLength:2,components:4};case xi:case La:case Sn:return{byteLength:4,components:1};case Ac:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ra}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ra);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function su(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Id(i){const t=new WeakMap;function e(a,l){const c=a.array,u=a.usage,h=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,u),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,c){const u=l.array,h=l.updateRanges;if(i.bindBuffer(c,a),h.length===0)i.bufferSubData(c,0,u);else{h.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<h.length;f++){const g=h[d],v=h[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,h[d]=v)}h.length=d+1;for(let f=0,g=h.length;f<g;f++){const v=h[f];i.bufferSubData(c,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Ud=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Nd=`#ifdef USE_ALPHAHASH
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
#endif`,Fd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Od=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Bd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,zd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Gd=`#ifdef USE_AOMAP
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
#endif`,kd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Vd=`#ifdef USE_BATCHING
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
#endif`,Hd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Wd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Xd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,qd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Yd=`#ifdef USE_IRIDESCENCE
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
#endif`,Zd=`#ifdef USE_BUMPMAP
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
#endif`,jd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Kd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$d=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Jd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Qd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,tf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ef=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,nf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,sf=`#define PI 3.141592653589793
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
} // validated`,rf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,of=`vec3 transformedNormal = objectNormal;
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
#endif`,af=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,lf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,cf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,uf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,hf="gl_FragColor = linearToOutputTexel( gl_FragColor );",df=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ff=`#ifdef USE_ENVMAP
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
#endif`,pf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,mf=`#ifdef USE_ENVMAP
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
#endif`,gf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,vf=`#ifdef USE_ENVMAP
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
#endif`,_f=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,xf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,yf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Mf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Sf=`#ifdef USE_GRADIENTMAP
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
}`,bf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,wf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Tf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ef=`uniform bool receiveShadow;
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
#endif`,Af=`#ifdef USE_ENVMAP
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
#endif`,Cf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Rf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Pf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Lf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Df=`PhysicalMaterial material;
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
#endif`,If=`struct PhysicalMaterial {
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
}`,Uf=`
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
#endif`,Nf=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ff=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Of=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Bf=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zf=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gf=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,kf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Vf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Hf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Wf=`#if defined( USE_POINTS_UV )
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
#endif`,Xf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,qf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Yf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Zf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,jf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Kf=`#ifdef USE_MORPHTARGETS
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
#endif`,$f=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Qf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,tp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ep=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,np=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ip=`#ifdef USE_NORMALMAP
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
#endif`,sp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,rp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,op=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ap=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,lp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,cp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,up=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,hp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,fp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,pp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,mp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,gp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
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
#endif`,vp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_p=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,xp=`float getShadowMask() {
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
}`,yp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Mp=`#ifdef USE_SKINNING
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
#endif`,Sp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,bp=`#ifdef USE_SKINNING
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
#endif`,wp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Tp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ep=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ap=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Cp=`#ifdef USE_TRANSMISSION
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
#endif`,Rp=`#ifdef USE_TRANSMISSION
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
#endif`,Pp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ip=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Up=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Np=`uniform sampler2D t2D;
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
}`,Fp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Op=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Bp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gp=`#include <common>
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
}`,kp=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Vp=`#define DISTANCE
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
}`,Hp=`#define DISTANCE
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
}`,Wp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Xp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qp=`uniform float scale;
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
}`,Yp=`uniform vec3 diffuse;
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
}`,Zp=`#include <common>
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
}`,jp=`uniform vec3 diffuse;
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
}`,Kp=`#define LAMBERT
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
}`,$p=`#define LAMBERT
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
}`,Jp=`#define MATCAP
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
}`,Qp=`#define MATCAP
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
}`,tm=`#define NORMAL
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
}`,em=`#define NORMAL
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
}`,nm=`#define PHONG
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
}`,im=`#define PHONG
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
}`,sm=`#define STANDARD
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
}`,rm=`#define STANDARD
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
}`,om=`#define TOON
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
}`,am=`#define TOON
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
}`,lm=`uniform float size;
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
}`,cm=`uniform vec3 diffuse;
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
}`,um=`#include <common>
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
}`,hm=`uniform vec3 color;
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
}`,dm=`uniform float rotation;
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
}`,fm=`uniform vec3 diffuse;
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
}`,Qt={alphahash_fragment:Ud,alphahash_pars_fragment:Nd,alphamap_fragment:Fd,alphamap_pars_fragment:Od,alphatest_fragment:Bd,alphatest_pars_fragment:zd,aomap_fragment:Gd,aomap_pars_fragment:kd,batching_pars_vertex:Vd,batching_vertex:Hd,begin_vertex:Wd,beginnormal_vertex:Xd,bsdfs:qd,iridescence_fragment:Yd,bumpmap_pars_fragment:Zd,clipping_planes_fragment:jd,clipping_planes_pars_fragment:Kd,clipping_planes_pars_vertex:$d,clipping_planes_vertex:Jd,color_fragment:Qd,color_pars_fragment:tf,color_pars_vertex:ef,color_vertex:nf,common:sf,cube_uv_reflection_fragment:rf,defaultnormal_vertex:of,displacementmap_pars_vertex:af,displacementmap_vertex:lf,emissivemap_fragment:cf,emissivemap_pars_fragment:uf,colorspace_fragment:hf,colorspace_pars_fragment:df,envmap_fragment:ff,envmap_common_pars_fragment:pf,envmap_pars_fragment:mf,envmap_pars_vertex:gf,envmap_physical_pars_fragment:Af,envmap_vertex:vf,fog_vertex:_f,fog_pars_vertex:xf,fog_fragment:yf,fog_pars_fragment:Mf,gradientmap_pars_fragment:Sf,lightmap_pars_fragment:bf,lights_lambert_fragment:wf,lights_lambert_pars_fragment:Tf,lights_pars_begin:Ef,lights_toon_fragment:Cf,lights_toon_pars_fragment:Rf,lights_phong_fragment:Pf,lights_phong_pars_fragment:Lf,lights_physical_fragment:Df,lights_physical_pars_fragment:If,lights_fragment_begin:Uf,lights_fragment_maps:Nf,lights_fragment_end:Ff,logdepthbuf_fragment:Of,logdepthbuf_pars_fragment:Bf,logdepthbuf_pars_vertex:zf,logdepthbuf_vertex:Gf,map_fragment:kf,map_pars_fragment:Vf,map_particle_fragment:Hf,map_particle_pars_fragment:Wf,metalnessmap_fragment:Xf,metalnessmap_pars_fragment:qf,morphinstance_vertex:Yf,morphcolor_vertex:Zf,morphnormal_vertex:jf,morphtarget_pars_vertex:Kf,morphtarget_vertex:$f,normal_fragment_begin:Jf,normal_fragment_maps:Qf,normal_pars_fragment:tp,normal_pars_vertex:ep,normal_vertex:np,normalmap_pars_fragment:ip,clearcoat_normal_fragment_begin:sp,clearcoat_normal_fragment_maps:rp,clearcoat_pars_fragment:op,iridescence_pars_fragment:ap,opaque_fragment:lp,packing:cp,premultiplied_alpha_fragment:up,project_vertex:hp,dithering_fragment:dp,dithering_pars_fragment:fp,roughnessmap_fragment:pp,roughnessmap_pars_fragment:mp,shadowmap_pars_fragment:gp,shadowmap_pars_vertex:vp,shadowmap_vertex:_p,shadowmask_pars_fragment:xp,skinbase_vertex:yp,skinning_pars_vertex:Mp,skinning_vertex:Sp,skinnormal_vertex:bp,specularmap_fragment:wp,specularmap_pars_fragment:Tp,tonemapping_fragment:Ep,tonemapping_pars_fragment:Ap,transmission_fragment:Cp,transmission_pars_fragment:Rp,uv_pars_fragment:Pp,uv_pars_vertex:Lp,uv_vertex:Dp,worldpos_vertex:Ip,background_vert:Up,background_frag:Np,backgroundCube_vert:Fp,backgroundCube_frag:Op,cube_vert:Bp,cube_frag:zp,depth_vert:Gp,depth_frag:kp,distanceRGBA_vert:Vp,distanceRGBA_frag:Hp,equirect_vert:Wp,equirect_frag:Xp,linedashed_vert:qp,linedashed_frag:Yp,meshbasic_vert:Zp,meshbasic_frag:jp,meshlambert_vert:Kp,meshlambert_frag:$p,meshmatcap_vert:Jp,meshmatcap_frag:Qp,meshnormal_vert:tm,meshnormal_frag:em,meshphong_vert:nm,meshphong_frag:im,meshphysical_vert:sm,meshphysical_frag:rm,meshtoon_vert:om,meshtoon_frag:am,points_vert:lm,points_frag:cm,shadow_vert:um,shadow_frag:hm,sprite_vert:dm,sprite_frag:fm},Mt={common:{diffuse:{value:new wt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Kt}},envmap:{envMap:{value:null},envMapRotation:{value:new Kt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Kt},normalScale:{value:new W(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new wt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new wt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0},uvTransform:{value:new Kt}},sprite:{diffuse:{value:new wt(16777215)},opacity:{value:1},center:{value:new W(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}}},yn={basic:{uniforms:Xe([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.fog]),vertexShader:Qt.meshbasic_vert,fragmentShader:Qt.meshbasic_frag},lambert:{uniforms:Xe([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new wt(0)}}]),vertexShader:Qt.meshlambert_vert,fragmentShader:Qt.meshlambert_frag},phong:{uniforms:Xe([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new wt(0)},specular:{value:new wt(1118481)},shininess:{value:30}}]),vertexShader:Qt.meshphong_vert,fragmentShader:Qt.meshphong_frag},standard:{uniforms:Xe([Mt.common,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.roughnessmap,Mt.metalnessmap,Mt.fog,Mt.lights,{emissive:{value:new wt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag},toon:{uniforms:Xe([Mt.common,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.gradientmap,Mt.fog,Mt.lights,{emissive:{value:new wt(0)}}]),vertexShader:Qt.meshtoon_vert,fragmentShader:Qt.meshtoon_frag},matcap:{uniforms:Xe([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,{matcap:{value:null}}]),vertexShader:Qt.meshmatcap_vert,fragmentShader:Qt.meshmatcap_frag},points:{uniforms:Xe([Mt.points,Mt.fog]),vertexShader:Qt.points_vert,fragmentShader:Qt.points_frag},dashed:{uniforms:Xe([Mt.common,Mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qt.linedashed_vert,fragmentShader:Qt.linedashed_frag},depth:{uniforms:Xe([Mt.common,Mt.displacementmap]),vertexShader:Qt.depth_vert,fragmentShader:Qt.depth_frag},normal:{uniforms:Xe([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,{opacity:{value:1}}]),vertexShader:Qt.meshnormal_vert,fragmentShader:Qt.meshnormal_frag},sprite:{uniforms:Xe([Mt.sprite,Mt.fog]),vertexShader:Qt.sprite_vert,fragmentShader:Qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qt.background_vert,fragmentShader:Qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Kt}},vertexShader:Qt.backgroundCube_vert,fragmentShader:Qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qt.cube_vert,fragmentShader:Qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qt.equirect_vert,fragmentShader:Qt.equirect_frag},distanceRGBA:{uniforms:Xe([Mt.common,Mt.displacementmap,{referencePosition:{value:new A},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qt.distanceRGBA_vert,fragmentShader:Qt.distanceRGBA_frag},shadow:{uniforms:Xe([Mt.lights,Mt.fog,{color:{value:new wt(0)},opacity:{value:1}}]),vertexShader:Qt.shadow_vert,fragmentShader:Qt.shadow_frag}};yn.physical={uniforms:Xe([yn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Kt},clearcoatNormalScale:{value:new W(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Kt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Kt},sheen:{value:0},sheenColor:{value:new wt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Kt},transmissionSamplerSize:{value:new W},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Kt},attenuationDistance:{value:0},attenuationColor:{value:new wt(0)},specularColor:{value:new wt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Kt},anisotropyVector:{value:new W},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Kt}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag};const Tr={r:0,b:0,g:0},si=new nn,pm=new de;function mm(i,t,e,n,s,r,o){const a=new wt(0);let l=r===!0?0:1,c,u,h=null,d=0,f=null;function g(y){let _=y.isScene===!0?y.background:null;return _&&_.isTexture&&(_=(y.backgroundBlurriness>0?e:t).get(_)),_}function v(y){let _=!1;const C=g(y);C===null?p(a,l):C&&C.isColor&&(p(C,1),_=!0);const R=i.xr.getEnvironmentBlendMode();R==="additive"?n.buffers.color.setClear(0,0,0,1,o):R==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(y,_){const C=g(_);C&&(C.isCubeTexture||C.mapping===qr)?(u===void 0&&(u=new H(new ae(1,1,1),new we({name:"BackgroundCubeMaterial",uniforms:us(yn.backgroundCube.uniforms),vertexShader:yn.backgroundCube.vertexShader,fragmentShader:yn.backgroundCube.fragmentShader,side:Be,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(R,P,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),si.copy(_.backgroundRotation),si.x*=-1,si.y*=-1,si.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(si.y*=-1,si.z*=-1),u.material.uniforms.envMap.value=C,u.material.uniforms.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(pm.makeRotationFromEuler(si)),u.material.toneMapped=se.getTransfer(C.colorSpace)!==pe,(h!==C||d!==C.version||f!==i.toneMapping)&&(u.material.needsUpdate=!0,h=C,d=C.version,f=i.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null)):C&&C.isTexture&&(c===void 0&&(c=new H(new Ue(2,2),new we({name:"BackgroundMaterial",uniforms:us(yn.background.uniforms),vertexShader:yn.background.vertexShader,fragmentShader:yn.background.fragmentShader,side:Bn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=C,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=se.getTransfer(C.colorSpace)!==pe,C.matrixAutoUpdate===!0&&C.updateMatrix(),c.material.uniforms.uvTransform.value.copy(C.matrix),(h!==C||d!==C.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=C,d=C.version,f=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function p(y,_){y.getRGB(Tr,kc(i)),n.buffers.color.setClear(Tr.r,Tr.g,Tr.b,_,o)}function w(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,_=1){a.set(y),l=_,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,p(a,l)},render:v,addToRenderList:m,dispose:w}}function gm(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let r=s,o=!1;function a(x,L,U,F,k){let j=!1;const X=h(F,U,L);r!==X&&(r=X,c(r.object)),j=f(x,F,U,k),j&&g(x,F,U,k),k!==null&&t.update(k,i.ELEMENT_ARRAY_BUFFER),(j||o)&&(o=!1,_(x,L,U,F),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function l(){return i.createVertexArray()}function c(x){return i.bindVertexArray(x)}function u(x){return i.deleteVertexArray(x)}function h(x,L,U){const F=U.wireframe===!0;let k=n[x.id];k===void 0&&(k={},n[x.id]=k);let j=k[L.id];j===void 0&&(j={},k[L.id]=j);let X=j[F];return X===void 0&&(X=d(l()),j[F]=X),X}function d(x){const L=[],U=[],F=[];for(let k=0;k<e;k++)L[k]=0,U[k]=0,F[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:U,attributeDivisors:F,object:x,attributes:{},index:null}}function f(x,L,U,F){const k=r.attributes,j=L.attributes;let X=0;const et=U.getAttributes();for(const q in et)if(et[q].location>=0){const ft=k[q];let gt=j[q];if(gt===void 0&&(q==="instanceMatrix"&&x.instanceMatrix&&(gt=x.instanceMatrix),q==="instanceColor"&&x.instanceColor&&(gt=x.instanceColor)),ft===void 0||ft.attribute!==gt||gt&&ft.data!==gt.data)return!0;X++}return r.attributesNum!==X||r.index!==F}function g(x,L,U,F){const k={},j=L.attributes;let X=0;const et=U.getAttributes();for(const q in et)if(et[q].location>=0){let ft=j[q];ft===void 0&&(q==="instanceMatrix"&&x.instanceMatrix&&(ft=x.instanceMatrix),q==="instanceColor"&&x.instanceColor&&(ft=x.instanceColor));const gt={};gt.attribute=ft,ft&&ft.data&&(gt.data=ft.data),k[q]=gt,X++}r.attributes=k,r.attributesNum=X,r.index=F}function v(){const x=r.newAttributes;for(let L=0,U=x.length;L<U;L++)x[L]=0}function m(x){p(x,0)}function p(x,L){const U=r.newAttributes,F=r.enabledAttributes,k=r.attributeDivisors;U[x]=1,F[x]===0&&(i.enableVertexAttribArray(x),F[x]=1),k[x]!==L&&(i.vertexAttribDivisor(x,L),k[x]=L)}function w(){const x=r.newAttributes,L=r.enabledAttributes;for(let U=0,F=L.length;U<F;U++)L[U]!==x[U]&&(i.disableVertexAttribArray(U),L[U]=0)}function y(x,L,U,F,k,j,X){X===!0?i.vertexAttribIPointer(x,L,U,k,j):i.vertexAttribPointer(x,L,U,F,k,j)}function _(x,L,U,F){v();const k=F.attributes,j=U.getAttributes(),X=L.defaultAttributeValues;for(const et in j){const q=j[et];if(q.location>=0){let ut=k[et];if(ut===void 0&&(et==="instanceMatrix"&&x.instanceMatrix&&(ut=x.instanceMatrix),et==="instanceColor"&&x.instanceColor&&(ut=x.instanceColor)),ut!==void 0){const ft=ut.normalized,gt=ut.itemSize,Nt=t.get(ut);if(Nt===void 0)continue;const Vt=Nt.buffer,J=Nt.type,ot=Nt.bytesPerElement,mt=J===i.INT||J===i.UNSIGNED_INT||ut.gpuType===La;if(ut.isInterleavedBufferAttribute){const lt=ut.data,At=lt.stride,Gt=ut.offset;if(lt.isInstancedInterleavedBuffer){for(let ht=0;ht<q.locationSize;ht++)p(q.location+ht,lt.meshPerAttribute);x.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let ht=0;ht<q.locationSize;ht++)m(q.location+ht);i.bindBuffer(i.ARRAY_BUFFER,Vt);for(let ht=0;ht<q.locationSize;ht++)y(q.location+ht,gt/q.locationSize,J,ft,At*ot,(Gt+gt/q.locationSize*ht)*ot,mt)}else{if(ut.isInstancedBufferAttribute){for(let lt=0;lt<q.locationSize;lt++)p(q.location+lt,ut.meshPerAttribute);x.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let lt=0;lt<q.locationSize;lt++)m(q.location+lt);i.bindBuffer(i.ARRAY_BUFFER,Vt);for(let lt=0;lt<q.locationSize;lt++)y(q.location+lt,gt/q.locationSize,J,ft,gt*ot,gt/q.locationSize*lt*ot,mt)}}else if(X!==void 0){const ft=X[et];if(ft!==void 0)switch(ft.length){case 2:i.vertexAttrib2fv(q.location,ft);break;case 3:i.vertexAttrib3fv(q.location,ft);break;case 4:i.vertexAttrib4fv(q.location,ft);break;default:i.vertexAttrib1fv(q.location,ft)}}}}w()}function C(){D();for(const x in n){const L=n[x];for(const U in L){const F=L[U];for(const k in F)u(F[k].object),delete F[k];delete L[U]}delete n[x]}}function R(x){if(n[x.id]===void 0)return;const L=n[x.id];for(const U in L){const F=L[U];for(const k in F)u(F[k].object),delete F[k];delete L[U]}delete n[x.id]}function P(x){for(const L in n){const U=n[L];if(U[x.id]===void 0)continue;const F=U[x.id];for(const k in F)u(F[k].object),delete F[k];delete U[x.id]}}function D(){S(),o=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:D,resetDefaultState:S,dispose:C,releaseStatesOfGeometry:R,releaseStatesOfProgram:P,initAttributes:v,enableAttribute:m,disableUnusedAttributes:w}}function vm(i,t,e){let n;function s(c){n=c}function r(c,u){i.drawArrays(n,c,u),e.update(u,n,1)}function o(c,u,h){h!==0&&(i.drawArraysInstanced(n,c,u,h),e.update(u,n,h))}function a(c,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let f=0;for(let g=0;g<h;g++)f+=u[g];e.update(f,n,1)}function l(c,u,h,d){if(h===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)o(c[g],u[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,u,0,d,0,h);let g=0;for(let v=0;v<h;v++)g+=u[v]*d[v];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function _m(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const P=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(P){return!(P!==_n&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(P){const D=P===bn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(P!==zn&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==Sn&&!D)}function l(P){if(P==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const h=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=g>0,R=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:w,maxVaryings:y,maxFragmentUniforms:_,vertexTextures:C,maxSamples:R}}function xm(i){const t=this;let e=null,n=0,s=!1,r=!1;const o=new qn,a=new Kt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){const f=h.length!==0||d||n!==0||s;return s=d,n=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){e=u(h,d,0)},this.setState=function(h,d,f){const g=h.clippingPlanes,v=h.clipIntersection,m=h.clipShadows,p=i.get(h);if(!s||g===null||g.length===0||r&&!m)r?u(null):c();else{const w=r?0:n,y=w*4;let _=p.clippingState||null;l.value=_,_=u(g,d,y,f);for(let C=0;C!==y;++C)_[C]=e[C];p.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,d,f,g){const v=h!==null?h.length:0;let m=null;if(v!==0){if(m=l.value,g!==!0||m===null){const p=f+v*4,w=d.matrixWorldInverse;a.getNormalMatrix(w),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,_=f;y!==v;++y,_+=4)o.copy(h[y]).applyMatrix4(w,a),o.normal.toArray(m,_),m[_+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function ym(i){let t=new WeakMap;function e(o,a){return a===Yo?o.mapping=ss:a===Zo&&(o.mapping=rs),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Yo||a===Zo)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new Nh(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const Ji=4,Fl=[.125,.215,.35,.446,.526,.582],ci=20,Co=new nu,Ol=new wt;let Ro=null,Po=0,Lo=0,Do=!1;const ai=(1+Math.sqrt(5))/2,Yi=1/ai,Bl=[new A(-ai,Yi,0),new A(ai,Yi,0),new A(-Yi,0,ai),new A(Yi,0,ai),new A(0,ai,-Yi),new A(0,ai,Yi),new A(-1,1,-1),new A(1,1,-1),new A(-1,1,1),new A(1,1,1)],Mm=new A;class zl{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){const{size:o=256,position:a=Mm}=r;Ro=this._renderer.getRenderTarget(),Po=this._renderer.getActiveCubeFace(),Lo=this._renderer.getActiveMipmapLevel(),Do=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Vl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=kl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ro,Po,Lo),this._renderer.xr.enabled=Do,t.scissorTest=!1,Er(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ss||t.mapping===rs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ro=this._renderer.getRenderTarget(),Po=this._renderer.getActiveCubeFace(),Lo=this._renderer.getActiveMipmapLevel(),Do=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Mn,minFilter:Mn,generateMipmaps:!1,type:bn,format:_n,colorSpace:ls,depthBuffer:!1},s=Gl(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Gl(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Sm(r)),this._blurMaterial=bm(r,t,e)}return s}_compileMaterial(t){const e=new H(this._lodPlanes[0],t);this._renderer.compile(e,Co)}_sceneToCubeUV(t,e,n,s,r){const l=new Ke(90,1,e,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,f=h.toneMapping;h.getClearColor(Ol),h.toneMapping=Kn,h.autoClear=!1;const g=new Tn({name:"PMREM.Background",side:Be,depthWrite:!1,depthTest:!1}),v=new H(new ae,g);let m=!1;const p=t.background;p?p.isColor&&(g.color.copy(p),t.background=null,m=!0):(g.color.copy(Ol),m=!0);for(let w=0;w<6;w++){const y=w%3;y===0?(l.up.set(0,c[w],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[w],r.y,r.z)):y===1?(l.up.set(0,0,c[w]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[w],r.z)):(l.up.set(0,c[w],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[w]));const _=this._cubeSize;Er(s,y*_,w>2?_:0,_,_),h.setRenderTarget(s),m&&h.render(v,l),h.render(t,l)}v.geometry.dispose(),v.material.dispose(),h.toneMapping=f,h.autoClear=d,t.background=p}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===ss||t.mapping===rs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Vl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=kl());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new H(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const l=this._cubeSize;Er(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Co)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Bl[(s-r-1)%Bl.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new H(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*ci-1),v=r/g,m=isFinite(r)?1+Math.floor(u*v):ci;m>ci&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ci}`);const p=[];let w=0;for(let P=0;P<ci;++P){const D=P/v,S=Math.exp(-D*D/2);p.push(S),P===0?w+=S:P<m&&(w+=2*S)}for(let P=0;P<p.length;P++)p[P]=p[P]/w;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:y}=this;d.dTheta.value=g,d.mipInt.value=y-n;const _=this._sizeLods[s],C=3*_*(s>y-Ji?s-y+Ji:0),R=4*(this._cubeSize-_);Er(e,C,R,3*_,2*_),l.setRenderTarget(e),l.render(h,Co)}}function Sm(i){const t=[],e=[],n=[];let s=i;const r=i-Ji+1+Fl.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let l=1/a;o>i-Ji?l=Fl[o-i+Ji-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),u=-c,h=1+c,d=[u,u,h,u,h,h,u,u,h,h,u,h],f=6,g=6,v=3,m=2,p=1,w=new Float32Array(v*g*f),y=new Float32Array(m*g*f),_=new Float32Array(p*g*f);for(let R=0;R<f;R++){const P=R%3*2/3-1,D=R>2?0:-1,S=[P,D,0,P+2/3,D,0,P+2/3,D+1,0,P,D,0,P+2/3,D+1,0,P,D+1,0];w.set(S,v*g*R),y.set(d,m*g*R);const x=[R,R,R,R,R,R];_.set(x,p*g*R)}const C=new ge;C.setAttribute("position",new Ne(w,v)),C.setAttribute("uv",new Ne(y,m)),C.setAttribute("faceIndex",new Ne(_,p)),t.push(C),s>Ji&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Gl(i,t,e){const n=new cn(i,t,e);return n.texture.mapping=qr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Er(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function bm(i,t,e){const n=new Float32Array(ci),s=new A(0,1,0);return new we({name:"SphericalGaussianBlur",defines:{n:ci,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:qa(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Fn,depthTest:!1,depthWrite:!1})}function kl(){return new we({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:qa(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Fn,depthTest:!1,depthWrite:!1})}function Vl(){return new we({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:qa(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Fn,depthTest:!1,depthWrite:!1})}function qa(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function wm(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===Yo||l===Zo,u=l===ss||l===rs;if(c||u){let h=t.get(a);const d=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new zl(i)),h=c?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{const f=a.image;return c&&f&&f.height>0||u&&f&&s(f)?(e===null&&(e=new zl(i)),h=c?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let l=0;const c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Tm(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&oi("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Em(i,t,e,n){const s={},r=new WeakMap;function o(h){const d=h.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete s[d.id];const f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(h,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function l(h){const d=h.attributes;for(const f in d)t.update(d[f],i.ARRAY_BUFFER)}function c(h){const d=[],f=h.index,g=h.attributes.position;let v=0;if(f!==null){const w=f.array;v=f.version;for(let y=0,_=w.length;y<_;y+=3){const C=w[y+0],R=w[y+1],P=w[y+2];d.push(C,R,R,P,P,C)}}else if(g!==void 0){const w=g.array;v=g.version;for(let y=0,_=w.length/3-1;y<_;y+=3){const C=y+0,R=y+1,P=y+2;d.push(C,R,R,P,P,C)}}else return;const m=new(Fc(d)?Gc:zc)(d,1);m.version=v;const p=r.get(h);p&&t.remove(p),r.set(h,m)}function u(h){const d=r.get(h);if(d){const f=h.index;f!==null&&d.version<f.version&&c(h)}else c(h);return r.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function Am(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){i.drawElements(n,f,r,d*o),e.update(f,n,1)}function c(d,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,d*o,g),e.update(f,n,g))}function u(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,n,1)}function h(d,f,g,v){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/o,f[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,v,0,g);let p=0;for(let w=0;w<g;w++)p+=f[w]*v[w];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function Cm(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Rm(i,t,e){const n=new WeakMap,s=new le;function r(o,a,l){const c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0;let d=n.get(a);if(d===void 0||d.count!==h){let x=function(){D.dispose(),n.delete(a),a.removeEventListener("dispose",x)};var f=x;d!==void 0&&d.texture.dispose();const g=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],w=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let _=0;g===!0&&(_=1),v===!0&&(_=2),m===!0&&(_=3);let C=a.attributes.position.count*_,R=1;C>t.maxTextureSize&&(R=Math.ceil(C/t.maxTextureSize),C=t.maxTextureSize);const P=new Float32Array(C*R*4*h),D=new Oc(P,C,R,h);D.type=Sn,D.needsUpdate=!0;const S=_*4;for(let L=0;L<h;L++){const U=p[L],F=w[L],k=y[L],j=C*R*4*L;for(let X=0;X<U.count;X++){const et=X*S;g===!0&&(s.fromBufferAttribute(U,X),P[j+et+0]=s.x,P[j+et+1]=s.y,P[j+et+2]=s.z,P[j+et+3]=0),v===!0&&(s.fromBufferAttribute(F,X),P[j+et+4]=s.x,P[j+et+5]=s.y,P[j+et+6]=s.z,P[j+et+7]=0),m===!0&&(s.fromBufferAttribute(k,X),P[j+et+8]=s.x,P[j+et+9]=s.y,P[j+et+10]=s.z,P[j+et+11]=k.itemSize===4?s.w:1)}}d={count:h,texture:D,size:new W(C,R)},n.set(a,d),a.addEventListener("dispose",x)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const v=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",v),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Pm(i,t,e,n){let s=new WeakMap;function r(l){const c=n.render.frame,u=l.geometry,h=t.get(l,u);if(s.get(h)!==c&&(t.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return h}function o(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}const ru=new ke,Hl=new Xc(1,1),ou=new Oc,au=new xh,lu=new Hc,Wl=[],Xl=[],ql=new Float32Array(16),Yl=new Float32Array(9),Zl=new Float32Array(4);function fs(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=Wl[s];if(r===void 0&&(r=new Float32Array(s),Wl[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Le(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function De(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function $r(i,t){let e=Xl[t];e===void 0&&(e=new Int32Array(t),Xl[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Lm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Dm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;i.uniform2fv(this.addr,t),De(e,t)}}function Im(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Le(e,t))return;i.uniform3fv(this.addr,t),De(e,t)}}function Um(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;i.uniform4fv(this.addr,t),De(e,t)}}function Nm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Le(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),De(e,t)}else{if(Le(e,n))return;Zl.set(n),i.uniformMatrix2fv(this.addr,!1,Zl),De(e,n)}}function Fm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Le(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),De(e,t)}else{if(Le(e,n))return;Yl.set(n),i.uniformMatrix3fv(this.addr,!1,Yl),De(e,n)}}function Om(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Le(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),De(e,t)}else{if(Le(e,n))return;ql.set(n),i.uniformMatrix4fv(this.addr,!1,ql),De(e,n)}}function Bm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function zm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;i.uniform2iv(this.addr,t),De(e,t)}}function Gm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Le(e,t))return;i.uniform3iv(this.addr,t),De(e,t)}}function km(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;i.uniform4iv(this.addr,t),De(e,t)}}function Vm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Hm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;i.uniform2uiv(this.addr,t),De(e,t)}}function Wm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Le(e,t))return;i.uniform3uiv(this.addr,t),De(e,t)}}function Xm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;i.uniform4uiv(this.addr,t),De(e,t)}}function qm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Hl.compareFunction=Nc,r=Hl):r=ru,e.setTexture2D(t||r,s)}function Ym(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||au,s)}function Zm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||lu,s)}function jm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||ou,s)}function Km(i){switch(i){case 5126:return Lm;case 35664:return Dm;case 35665:return Im;case 35666:return Um;case 35674:return Nm;case 35675:return Fm;case 35676:return Om;case 5124:case 35670:return Bm;case 35667:case 35671:return zm;case 35668:case 35672:return Gm;case 35669:case 35673:return km;case 5125:return Vm;case 36294:return Hm;case 36295:return Wm;case 36296:return Xm;case 35678:case 36198:case 36298:case 36306:case 35682:return qm;case 35679:case 36299:case 36307:return Ym;case 35680:case 36300:case 36308:case 36293:return Zm;case 36289:case 36303:case 36311:case 36292:return jm}}function $m(i,t){i.uniform1fv(this.addr,t)}function Jm(i,t){const e=fs(t,this.size,2);i.uniform2fv(this.addr,e)}function Qm(i,t){const e=fs(t,this.size,3);i.uniform3fv(this.addr,e)}function t0(i,t){const e=fs(t,this.size,4);i.uniform4fv(this.addr,e)}function e0(i,t){const e=fs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function n0(i,t){const e=fs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function i0(i,t){const e=fs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function s0(i,t){i.uniform1iv(this.addr,t)}function r0(i,t){i.uniform2iv(this.addr,t)}function o0(i,t){i.uniform3iv(this.addr,t)}function a0(i,t){i.uniform4iv(this.addr,t)}function l0(i,t){i.uniform1uiv(this.addr,t)}function c0(i,t){i.uniform2uiv(this.addr,t)}function u0(i,t){i.uniform3uiv(this.addr,t)}function h0(i,t){i.uniform4uiv(this.addr,t)}function d0(i,t,e){const n=this.cache,s=t.length,r=$r(e,s);Le(n,r)||(i.uniform1iv(this.addr,r),De(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||ru,r[o])}function f0(i,t,e){const n=this.cache,s=t.length,r=$r(e,s);Le(n,r)||(i.uniform1iv(this.addr,r),De(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||au,r[o])}function p0(i,t,e){const n=this.cache,s=t.length,r=$r(e,s);Le(n,r)||(i.uniform1iv(this.addr,r),De(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||lu,r[o])}function m0(i,t,e){const n=this.cache,s=t.length,r=$r(e,s);Le(n,r)||(i.uniform1iv(this.addr,r),De(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||ou,r[o])}function g0(i){switch(i){case 5126:return $m;case 35664:return Jm;case 35665:return Qm;case 35666:return t0;case 35674:return e0;case 35675:return n0;case 35676:return i0;case 5124:case 35670:return s0;case 35667:case 35671:return r0;case 35668:case 35672:return o0;case 35669:case 35673:return a0;case 5125:return l0;case 36294:return c0;case 36295:return u0;case 36296:return h0;case 35678:case 36198:case 36298:case 36306:case 35682:return d0;case 35679:case 36299:case 36307:return f0;case 35680:case 36300:case 36308:case 36293:return p0;case 36289:case 36303:case 36311:case 36292:return m0}}class v0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Km(e.type)}}class _0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=g0(e.type)}}class x0{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],n)}}}const Io=/(\w+)(\])?(\[|\.)?/g;function jl(i,t){i.seq.push(t),i.map[t.id]=t}function y0(i,t,e){const n=i.name,s=n.length;for(Io.lastIndex=0;;){const r=Io.exec(n),o=Io.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){jl(e,c===void 0?new v0(a,i,t):new _0(a,i,t));break}else{let h=e.map[a];h===void 0&&(h=new x0(a),jl(e,h)),e=h}}}class Or{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);y0(r,o,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function Kl(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const M0=37297;let S0=0;function b0(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const $l=new Kt;function w0(i){se._getMatrix($l,se.workingColorSpace,i);const t=`mat3( ${$l.elements.map(e=>e.toFixed(4))} )`;switch(se.getTransfer(i)){case zr:return[t,"LinearTransferOETF"];case pe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Jl(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+b0(i.getShaderSource(t),o)}else return s}function T0(i,t){const e=w0(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function E0(i,t){let e;switch(t){case _c:e="Linear";break;case xc:e="Reinhard";break;case yc:e="Cineon";break;case Pa:e="ACESFilmic";break;case Sc:e="AgX";break;case bc:e="Neutral";break;case Mc:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Ar=new A;function A0(){se.getLuminanceCoefficients(Ar);const i=Ar.x.toFixed(4),t=Ar.y.toFixed(4),e=Ar.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function C0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Us).join(`
`)}function R0(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function P0(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Us(i){return i!==""}function Ql(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function tc(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const L0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ca(i){return i.replace(L0,I0)}const D0=new Map;function I0(i,t){let e=Qt[t];if(e===void 0){const n=D0.get(t);if(n!==void 0)e=Qt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Ca(e)}const U0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ec(i){return i.replace(U0,N0)}function N0(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function nc(i){let t=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function F0(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===mc?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===gc?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Un&&(t="SHADOWMAP_TYPE_VSM"),t}function O0(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ss:case rs:t="ENVMAP_TYPE_CUBE";break;case qr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function B0(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case rs:t="ENVMAP_MODE_REFRACTION";break}return t}function z0(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case vc:t="ENVMAP_BLENDING_MULTIPLY";break;case Nu:t="ENVMAP_BLENDING_MIX";break;case Fu:t="ENVMAP_BLENDING_ADD";break}return t}function G0(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function k0(i,t,e,n){const s=i.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=F0(e),c=O0(e),u=B0(e),h=z0(e),d=G0(e),f=C0(e),g=R0(r),v=s.createProgram();let m,p,w=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Us).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Us).join(`
`),p.length>0&&(p+=`
`)):(m=[nc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Us).join(`
`),p=[nc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Kn?"#define TONE_MAPPING":"",e.toneMapping!==Kn?Qt.tonemapping_pars_fragment:"",e.toneMapping!==Kn?E0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Qt.colorspace_pars_fragment,T0("linearToOutputTexel",e.outputColorSpace),A0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Us).join(`
`)),o=Ca(o),o=Ql(o,e),o=tc(o,e),a=Ca(a),a=Ql(a,e),a=tc(a,e),o=ec(o),a=ec(a),e.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Qa?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Qa?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const y=w+m+o,_=w+p+a,C=Kl(s,s.VERTEX_SHADER,y),R=Kl(s,s.FRAGMENT_SHADER,_);s.attachShader(v,C),s.attachShader(v,R),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function P(L){if(i.debug.checkShaderErrors){const U=s.getProgramInfoLog(v).trim(),F=s.getShaderInfoLog(C).trim(),k=s.getShaderInfoLog(R).trim();let j=!0,X=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(j=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,C,R);else{const et=Jl(s,C,"vertex"),q=Jl(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+U+`
`+et+`
`+q)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(F===""||k==="")&&(X=!1);X&&(L.diagnostics={runnable:j,programLog:U,vertexShader:{log:F,prefix:m},fragmentShader:{log:k,prefix:p}})}s.deleteShader(C),s.deleteShader(R),D=new Or(s,v),S=P0(s,v)}let D;this.getUniforms=function(){return D===void 0&&P(this),D};let S;this.getAttributes=function(){return S===void 0&&P(this),S};let x=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=s.getProgramParameter(v,M0)),x},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=S0++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=C,this.fragmentShader=R,this}let V0=0;class H0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new W0(t),e.set(t,n)),n}}class W0{constructor(t){this.id=V0++,this.code=t,this.usedTimes=0}}function X0(i,t,e,n,s,r,o){const a=new Ga,l=new H0,c=new Set,u=[],h=s.logarithmicDepthBuffer,d=s.vertexTextures;let f=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,x,L,U,F){const k=U.fog,j=F.geometry,X=S.isMeshStandardMaterial?U.environment:null,et=(S.isMeshStandardMaterial?e:t).get(S.envMap||X),q=et&&et.mapping===qr?et.image.height:null,ut=g[S.type];S.precision!==null&&(f=s.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));const ft=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,gt=ft!==void 0?ft.length:0;let Nt=0;j.morphAttributes.position!==void 0&&(Nt=1),j.morphAttributes.normal!==void 0&&(Nt=2),j.morphAttributes.color!==void 0&&(Nt=3);let Vt,J,ot,mt;if(ut){const re=yn[ut];Vt=re.vertexShader,J=re.fragmentShader}else Vt=S.vertexShader,J=S.fragmentShader,l.update(S),ot=l.getVertexShaderID(S),mt=l.getFragmentShaderID(S);const lt=i.getRenderTarget(),At=i.state.buffers.depth.getReversed(),Gt=F.isInstancedMesh===!0,ht=F.isBatchedMesh===!0,Z=!!S.map,I=!!S.matcap,G=!!et,T=!!S.aoMap,at=!!S.lightMap,O=!!S.bumpMap,nt=!!S.normalMap,K=!!S.displacementMap,vt=!!S.emissiveMap,ct=!!S.metalnessMap,E=!!S.roughnessMap,M=S.anisotropy>0,V=S.clearcoat>0,tt=S.dispersion>0,st=S.iridescence>0,it=S.sheen>0,Ut=S.transmission>0,xt=M&&!!S.anisotropyMap,Et=V&&!!S.clearcoatMap,Jt=V&&!!S.clearcoatNormalMap,dt=V&&!!S.clearcoatRoughnessMap,Pt=st&&!!S.iridescenceMap,Bt=st&&!!S.iridescenceThicknessMap,kt=it&&!!S.sheenColorMap,Ct=it&&!!S.sheenRoughnessMap,ne=!!S.specularMap,jt=!!S.specularColorMap,ve=!!S.specularIntensityMap,N=Ut&&!!S.transmissionMap,_t=Ut&&!!S.thicknessMap,Q=!!S.gradientMap,rt=!!S.alphaMap,St=S.alphaTest>0,yt=!!S.alphaHash,Ht=!!S.extensions;let _e=Kn;S.toneMapped&&(lt===null||lt.isXRRenderTarget===!0)&&(_e=i.toneMapping);const Re={shaderID:ut,shaderType:S.type,shaderName:S.name,vertexShader:Vt,fragmentShader:J,defines:S.defines,customVertexShaderID:ot,customFragmentShaderID:mt,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:ht,batchingColor:ht&&F._colorsTexture!==null,instancing:Gt,instancingColor:Gt&&F.instanceColor!==null,instancingMorph:Gt&&F.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:lt===null?i.outputColorSpace:lt.isXRRenderTarget===!0?lt.texture.colorSpace:ls,alphaToCoverage:!!S.alphaToCoverage,map:Z,matcap:I,envMap:G,envMapMode:G&&et.mapping,envMapCubeUVHeight:q,aoMap:T,lightMap:at,bumpMap:O,normalMap:nt,displacementMap:d&&K,emissiveMap:vt,normalMapObjectSpace:nt&&S.normalMapType===Gu,normalMapTangentSpace:nt&&S.normalMapType===Uc,metalnessMap:ct,roughnessMap:E,anisotropy:M,anisotropyMap:xt,clearcoat:V,clearcoatMap:Et,clearcoatNormalMap:Jt,clearcoatRoughnessMap:dt,dispersion:tt,iridescence:st,iridescenceMap:Pt,iridescenceThicknessMap:Bt,sheen:it,sheenColorMap:kt,sheenRoughnessMap:Ct,specularMap:ne,specularColorMap:jt,specularIntensityMap:ve,transmission:Ut,transmissionMap:N,thicknessMap:_t,gradientMap:Q,opaque:S.transparent===!1&&S.blending===gi&&S.alphaToCoverage===!1,alphaMap:rt,alphaTest:St,alphaHash:yt,combine:S.combine,mapUv:Z&&v(S.map.channel),aoMapUv:T&&v(S.aoMap.channel),lightMapUv:at&&v(S.lightMap.channel),bumpMapUv:O&&v(S.bumpMap.channel),normalMapUv:nt&&v(S.normalMap.channel),displacementMapUv:K&&v(S.displacementMap.channel),emissiveMapUv:vt&&v(S.emissiveMap.channel),metalnessMapUv:ct&&v(S.metalnessMap.channel),roughnessMapUv:E&&v(S.roughnessMap.channel),anisotropyMapUv:xt&&v(S.anisotropyMap.channel),clearcoatMapUv:Et&&v(S.clearcoatMap.channel),clearcoatNormalMapUv:Jt&&v(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:dt&&v(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Pt&&v(S.iridescenceMap.channel),iridescenceThicknessMapUv:Bt&&v(S.iridescenceThicknessMap.channel),sheenColorMapUv:kt&&v(S.sheenColorMap.channel),sheenRoughnessMapUv:Ct&&v(S.sheenRoughnessMap.channel),specularMapUv:ne&&v(S.specularMap.channel),specularColorMapUv:jt&&v(S.specularColorMap.channel),specularIntensityMapUv:ve&&v(S.specularIntensityMap.channel),transmissionMapUv:N&&v(S.transmissionMap.channel),thicknessMapUv:_t&&v(S.thicknessMap.channel),alphaMapUv:rt&&v(S.alphaMap.channel),vertexTangents:!!j.attributes.tangent&&(nt||M),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!j.attributes.uv&&(Z||rt),fog:!!k,useFog:S.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:At,skinning:F.isSkinnedMesh===!0,morphTargets:j.morphAttributes.position!==void 0,morphNormals:j.morphAttributes.normal!==void 0,morphColors:j.morphAttributes.color!==void 0,morphTargetsCount:gt,morphTextureStride:Nt,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:_e,decodeVideoTexture:Z&&S.map.isVideoTexture===!0&&se.getTransfer(S.map.colorSpace)===pe,decodeVideoTextureEmissive:vt&&S.emissiveMap.isVideoTexture===!0&&se.getTransfer(S.emissiveMap.colorSpace)===pe,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Te,flipSided:S.side===Be,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Ht&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ht&&S.extensions.multiDraw===!0||ht)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Re.vertexUv1s=c.has(1),Re.vertexUv2s=c.has(2),Re.vertexUv3s=c.has(3),c.clear(),Re}function p(S){const x=[];if(S.shaderID?x.push(S.shaderID):(x.push(S.customVertexShaderID),x.push(S.customFragmentShaderID)),S.defines!==void 0)for(const L in S.defines)x.push(L),x.push(S.defines[L]);return S.isRawShaderMaterial===!1&&(w(x,S),y(x,S),x.push(i.outputColorSpace)),x.push(S.customProgramCacheKey),x.join()}function w(S,x){S.push(x.precision),S.push(x.outputColorSpace),S.push(x.envMapMode),S.push(x.envMapCubeUVHeight),S.push(x.mapUv),S.push(x.alphaMapUv),S.push(x.lightMapUv),S.push(x.aoMapUv),S.push(x.bumpMapUv),S.push(x.normalMapUv),S.push(x.displacementMapUv),S.push(x.emissiveMapUv),S.push(x.metalnessMapUv),S.push(x.roughnessMapUv),S.push(x.anisotropyMapUv),S.push(x.clearcoatMapUv),S.push(x.clearcoatNormalMapUv),S.push(x.clearcoatRoughnessMapUv),S.push(x.iridescenceMapUv),S.push(x.iridescenceThicknessMapUv),S.push(x.sheenColorMapUv),S.push(x.sheenRoughnessMapUv),S.push(x.specularMapUv),S.push(x.specularColorMapUv),S.push(x.specularIntensityMapUv),S.push(x.transmissionMapUv),S.push(x.thicknessMapUv),S.push(x.combine),S.push(x.fogExp2),S.push(x.sizeAttenuation),S.push(x.morphTargetsCount),S.push(x.morphAttributeCount),S.push(x.numDirLights),S.push(x.numPointLights),S.push(x.numSpotLights),S.push(x.numSpotLightMaps),S.push(x.numHemiLights),S.push(x.numRectAreaLights),S.push(x.numDirLightShadows),S.push(x.numPointLightShadows),S.push(x.numSpotLightShadows),S.push(x.numSpotLightShadowsWithMaps),S.push(x.numLightProbes),S.push(x.shadowMapType),S.push(x.toneMapping),S.push(x.numClippingPlanes),S.push(x.numClipIntersection),S.push(x.depthPacking)}function y(S,x){a.disableAll(),x.supportsVertexTextures&&a.enable(0),x.instancing&&a.enable(1),x.instancingColor&&a.enable(2),x.instancingMorph&&a.enable(3),x.matcap&&a.enable(4),x.envMap&&a.enable(5),x.normalMapObjectSpace&&a.enable(6),x.normalMapTangentSpace&&a.enable(7),x.clearcoat&&a.enable(8),x.iridescence&&a.enable(9),x.alphaTest&&a.enable(10),x.vertexColors&&a.enable(11),x.vertexAlphas&&a.enable(12),x.vertexUv1s&&a.enable(13),x.vertexUv2s&&a.enable(14),x.vertexUv3s&&a.enable(15),x.vertexTangents&&a.enable(16),x.anisotropy&&a.enable(17),x.alphaHash&&a.enable(18),x.batching&&a.enable(19),x.dispersion&&a.enable(20),x.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),x.fog&&a.enable(0),x.useFog&&a.enable(1),x.flatShading&&a.enable(2),x.logarithmicDepthBuffer&&a.enable(3),x.reverseDepthBuffer&&a.enable(4),x.skinning&&a.enable(5),x.morphTargets&&a.enable(6),x.morphNormals&&a.enable(7),x.morphColors&&a.enable(8),x.premultipliedAlpha&&a.enable(9),x.shadowMapEnabled&&a.enable(10),x.doubleSided&&a.enable(11),x.flipSided&&a.enable(12),x.useDepthPacking&&a.enable(13),x.dithering&&a.enable(14),x.transmission&&a.enable(15),x.sheen&&a.enable(16),x.opaque&&a.enable(17),x.pointsUvs&&a.enable(18),x.decodeVideoTexture&&a.enable(19),x.decodeVideoTextureEmissive&&a.enable(20),x.alphaToCoverage&&a.enable(21),S.push(a.mask)}function _(S){const x=g[S.type];let L;if(x){const U=yn[x];L=Hs.clone(U.uniforms)}else L=S.uniforms;return L}function C(S,x){let L;for(let U=0,F=u.length;U<F;U++){const k=u[U];if(k.cacheKey===x){L=k,++L.usedTimes;break}}return L===void 0&&(L=new k0(i,x,S,r),u.push(L)),L}function R(S){if(--S.usedTimes===0){const x=u.indexOf(S);u[x]=u[u.length-1],u.pop(),S.destroy()}}function P(S){l.remove(S)}function D(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:C,releaseProgram:R,releaseShaderCache:P,programs:u,dispose:D}}function q0(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Y0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function ic(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function sc(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(h,d,f,g,v,m){let p=i[t];return p===void 0?(p={id:h.id,object:h,geometry:d,material:f,groupOrder:g,renderOrder:h.renderOrder,z:v,group:m},i[t]=p):(p.id=h.id,p.object=h,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=h.renderOrder,p.z=v,p.group=m),t++,p}function a(h,d,f,g,v,m){const p=o(h,d,f,g,v,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):e.push(p)}function l(h,d,f,g,v,m){const p=o(h,d,f,g,v,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function c(h,d){e.length>1&&e.sort(h||Y0),n.length>1&&n.sort(d||ic),s.length>1&&s.sort(d||ic)}function u(){for(let h=t,d=i.length;h<d;h++){const f=i[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:u,sort:c}}function Z0(){let i=new WeakMap;function t(n,s){const r=i.get(n);let o;return r===void 0?(o=new sc,i.set(n,[o])):s>=r.length?(o=new sc,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function j0(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new A,color:new wt};break;case"SpotLight":e={position:new A,direction:new A,color:new wt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new A,color:new wt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new A,skyColor:new wt,groundColor:new wt};break;case"RectAreaLight":e={color:new wt,position:new A,halfWidth:new A,halfHeight:new A};break}return i[t.id]=e,e}}}function K0(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new W};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new W};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new W,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let $0=0;function J0(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Q0(i){const t=new j0,e=K0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new A);const s=new A,r=new de,o=new de;function a(c){let u=0,h=0,d=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let f=0,g=0,v=0,m=0,p=0,w=0,y=0,_=0,C=0,R=0,P=0;c.sort(J0);for(let S=0,x=c.length;S<x;S++){const L=c[S],U=L.color,F=L.intensity,k=L.distance,j=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)u+=U.r*F,h+=U.g*F,d+=U.b*F;else if(L.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(L.sh.coefficients[X],F);P++}else if(L.isDirectionalLight){const X=t.get(L);if(X.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const et=L.shadow,q=e.get(L);q.shadowIntensity=et.intensity,q.shadowBias=et.bias,q.shadowNormalBias=et.normalBias,q.shadowRadius=et.radius,q.shadowMapSize=et.mapSize,n.directionalShadow[f]=q,n.directionalShadowMap[f]=j,n.directionalShadowMatrix[f]=L.shadow.matrix,w++}n.directional[f]=X,f++}else if(L.isSpotLight){const X=t.get(L);X.position.setFromMatrixPosition(L.matrixWorld),X.color.copy(U).multiplyScalar(F),X.distance=k,X.coneCos=Math.cos(L.angle),X.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),X.decay=L.decay,n.spot[v]=X;const et=L.shadow;if(L.map&&(n.spotLightMap[C]=L.map,C++,et.updateMatrices(L),L.castShadow&&R++),n.spotLightMatrix[v]=et.matrix,L.castShadow){const q=e.get(L);q.shadowIntensity=et.intensity,q.shadowBias=et.bias,q.shadowNormalBias=et.normalBias,q.shadowRadius=et.radius,q.shadowMapSize=et.mapSize,n.spotShadow[v]=q,n.spotShadowMap[v]=j,_++}v++}else if(L.isRectAreaLight){const X=t.get(L);X.color.copy(U).multiplyScalar(F),X.halfWidth.set(L.width*.5,0,0),X.halfHeight.set(0,L.height*.5,0),n.rectArea[m]=X,m++}else if(L.isPointLight){const X=t.get(L);if(X.color.copy(L.color).multiplyScalar(L.intensity),X.distance=L.distance,X.decay=L.decay,L.castShadow){const et=L.shadow,q=e.get(L);q.shadowIntensity=et.intensity,q.shadowBias=et.bias,q.shadowNormalBias=et.normalBias,q.shadowRadius=et.radius,q.shadowMapSize=et.mapSize,q.shadowCameraNear=et.camera.near,q.shadowCameraFar=et.camera.far,n.pointShadow[g]=q,n.pointShadowMap[g]=j,n.pointShadowMatrix[g]=L.shadow.matrix,y++}n.point[g]=X,g++}else if(L.isHemisphereLight){const X=t.get(L);X.skyColor.copy(L.color).multiplyScalar(F),X.groundColor.copy(L.groundColor).multiplyScalar(F),n.hemi[p]=X,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Mt.LTC_FLOAT_1,n.rectAreaLTC2=Mt.LTC_FLOAT_2):(n.rectAreaLTC1=Mt.LTC_HALF_1,n.rectAreaLTC2=Mt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;const D=n.hash;(D.directionalLength!==f||D.pointLength!==g||D.spotLength!==v||D.rectAreaLength!==m||D.hemiLength!==p||D.numDirectionalShadows!==w||D.numPointShadows!==y||D.numSpotShadows!==_||D.numSpotMaps!==C||D.numLightProbes!==P)&&(n.directional.length=f,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=w,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=_+C-R,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=P,D.directionalLength=f,D.pointLength=g,D.spotLength=v,D.rectAreaLength=m,D.hemiLength=p,D.numDirectionalShadows=w,D.numPointShadows=y,D.numSpotShadows=_,D.numSpotMaps=C,D.numLightProbes=P,n.version=$0++)}function l(c,u){let h=0,d=0,f=0,g=0,v=0;const m=u.matrixWorldInverse;for(let p=0,w=c.length;p<w;p++){const y=c[p];if(y.isDirectionalLight){const _=n.directional[h];_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),h++}else if(y.isSpotLight){const _=n.spot[f];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),f++}else if(y.isRectAreaLight){const _=n.rectArea[g];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),o.identity(),r.copy(y.matrixWorld),r.premultiply(m),o.extractRotation(r),_.halfWidth.set(y.width*.5,0,0),_.halfHeight.set(0,y.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){const _=n.point[d];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),d++}else if(y.isHemisphereLight){const _=n.hemi[v];_.direction.setFromMatrixPosition(y.matrixWorld),_.direction.transformDirection(m),v++}}}return{setup:a,setupView:l,state:n}}function rc(i){const t=new Q0(i),e=[],n=[];function s(u){c.camera=u,e.length=0,n.length=0}function r(u){e.push(u)}function o(u){n.push(u)}function a(){t.setup(e)}function l(u){t.setupView(e,u)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function tg(i){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new rc(i),t.set(s,[a])):r>=o.length?(a=new rc(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const eg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ng=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function ig(i,t,e){let n=new Va;const s=new W,r=new W,o=new le,a=new bd({depthPacking:zu}),l=new wd,c={},u=e.maxTextureSize,h={[Bn]:Be,[Be]:Bn,[Te]:Te},d=new we({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new W},radius:{value:4}},vertexShader:eg,fragmentShader:ng}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new ge;g.setAttribute("position",new Ne(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new H(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=mc;let p=this.type;this.render=function(R,P,D){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||R.length===0)return;const S=i.getRenderTarget(),x=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),U=i.state;U.setBlending(Fn),U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const F=p!==Un&&this.type===Un,k=p===Un&&this.type!==Un;for(let j=0,X=R.length;j<X;j++){const et=R[j],q=et.shadow;if(q===void 0){console.warn("THREE.WebGLShadowMap:",et,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;s.copy(q.mapSize);const ut=q.getFrameExtents();if(s.multiply(ut),r.copy(q.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/ut.x),s.x=r.x*ut.x,q.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/ut.y),s.y=r.y*ut.y,q.mapSize.y=r.y)),q.map===null||F===!0||k===!0){const gt=this.type!==Un?{minFilter:en,magFilter:en}:{};q.map!==null&&q.map.dispose(),q.map=new cn(s.x,s.y,gt),q.map.texture.name=et.name+".shadowMap",q.camera.updateProjectionMatrix()}i.setRenderTarget(q.map),i.clear();const ft=q.getViewportCount();for(let gt=0;gt<ft;gt++){const Nt=q.getViewport(gt);o.set(r.x*Nt.x,r.y*Nt.y,r.x*Nt.z,r.y*Nt.w),U.viewport(o),q.updateMatrices(et,gt),n=q.getFrustum(),_(P,D,q.camera,et,this.type)}q.isPointLightShadow!==!0&&this.type===Un&&w(q,D),q.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(S,x,L)};function w(R,P){const D=t.update(v);d.defines.VSM_SAMPLES!==R.blurSamples&&(d.defines.VSM_SAMPLES=R.blurSamples,f.defines.VSM_SAMPLES=R.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new cn(s.x,s.y)),d.uniforms.shadow_pass.value=R.map.texture,d.uniforms.resolution.value=R.mapSize,d.uniforms.radius.value=R.radius,i.setRenderTarget(R.mapPass),i.clear(),i.renderBufferDirect(P,null,D,d,v,null),f.uniforms.shadow_pass.value=R.mapPass.texture,f.uniforms.resolution.value=R.mapSize,f.uniforms.radius.value=R.radius,i.setRenderTarget(R.map),i.clear(),i.renderBufferDirect(P,null,D,f,v,null)}function y(R,P,D,S){let x=null;const L=D.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(L!==void 0)x=L;else if(x=D.isPointLight===!0?l:a,i.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0){const U=x.uuid,F=P.uuid;let k=c[U];k===void 0&&(k={},c[U]=k);let j=k[F];j===void 0&&(j=x.clone(),k[F]=j,P.addEventListener("dispose",C)),x=j}if(x.visible=P.visible,x.wireframe=P.wireframe,S===Un?x.side=P.shadowSide!==null?P.shadowSide:P.side:x.side=P.shadowSide!==null?P.shadowSide:h[P.side],x.alphaMap=P.alphaMap,x.alphaTest=P.alphaTest,x.map=P.map,x.clipShadows=P.clipShadows,x.clippingPlanes=P.clippingPlanes,x.clipIntersection=P.clipIntersection,x.displacementMap=P.displacementMap,x.displacementScale=P.displacementScale,x.displacementBias=P.displacementBias,x.wireframeLinewidth=P.wireframeLinewidth,x.linewidth=P.linewidth,D.isPointLight===!0&&x.isMeshDistanceMaterial===!0){const U=i.properties.get(x);U.light=D}return x}function _(R,P,D,S,x){if(R.visible===!1)return;if(R.layers.test(P.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&x===Un)&&(!R.frustumCulled||n.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,R.matrixWorld);const F=t.update(R),k=R.material;if(Array.isArray(k)){const j=F.groups;for(let X=0,et=j.length;X<et;X++){const q=j[X],ut=k[q.materialIndex];if(ut&&ut.visible){const ft=y(R,ut,S,x);R.onBeforeShadow(i,R,P,D,F,ft,q),i.renderBufferDirect(D,null,F,ft,R,q),R.onAfterShadow(i,R,P,D,F,ft,q)}}}else if(k.visible){const j=y(R,k,S,x);R.onBeforeShadow(i,R,P,D,F,j,null),i.renderBufferDirect(D,null,F,j,R,null),R.onAfterShadow(i,R,P,D,F,j,null)}}const U=R.children;for(let F=0,k=U.length;F<k;F++)_(U[F],P,D,S,x)}function C(R){R.target.removeEventListener("dispose",C);for(const D in c){const S=c[D],x=R.target.uuid;x in S&&(S[x].dispose(),delete S[x])}}}const sg={[Go]:ko,[Vo]:Xo,[Ho]:qo,[is]:Wo,[ko]:Go,[Xo]:Vo,[qo]:Ho,[Wo]:is};function rg(i,t){function e(){let N=!1;const _t=new le;let Q=null;const rt=new le(0,0,0,0);return{setMask:function(St){Q!==St&&!N&&(i.colorMask(St,St,St,St),Q=St)},setLocked:function(St){N=St},setClear:function(St,yt,Ht,_e,Re){Re===!0&&(St*=_e,yt*=_e,Ht*=_e),_t.set(St,yt,Ht,_e),rt.equals(_t)===!1&&(i.clearColor(St,yt,Ht,_e),rt.copy(_t))},reset:function(){N=!1,Q=null,rt.set(-1,0,0,0)}}}function n(){let N=!1,_t=!1,Q=null,rt=null,St=null;return{setReversed:function(yt){if(_t!==yt){const Ht=t.get("EXT_clip_control");_t?Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.ZERO_TO_ONE_EXT):Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.NEGATIVE_ONE_TO_ONE_EXT);const _e=St;St=null,this.setClear(_e)}_t=yt},getReversed:function(){return _t},setTest:function(yt){yt?lt(i.DEPTH_TEST):At(i.DEPTH_TEST)},setMask:function(yt){Q!==yt&&!N&&(i.depthMask(yt),Q=yt)},setFunc:function(yt){if(_t&&(yt=sg[yt]),rt!==yt){switch(yt){case Go:i.depthFunc(i.NEVER);break;case ko:i.depthFunc(i.ALWAYS);break;case Vo:i.depthFunc(i.LESS);break;case is:i.depthFunc(i.LEQUAL);break;case Ho:i.depthFunc(i.EQUAL);break;case Wo:i.depthFunc(i.GEQUAL);break;case Xo:i.depthFunc(i.GREATER);break;case qo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}rt=yt}},setLocked:function(yt){N=yt},setClear:function(yt){St!==yt&&(_t&&(yt=1-yt),i.clearDepth(yt),St=yt)},reset:function(){N=!1,Q=null,rt=null,St=null,_t=!1}}}function s(){let N=!1,_t=null,Q=null,rt=null,St=null,yt=null,Ht=null,_e=null,Re=null;return{setTest:function(re){N||(re?lt(i.STENCIL_TEST):At(i.STENCIL_TEST))},setMask:function(re){_t!==re&&!N&&(i.stencilMask(re),_t=re)},setFunc:function(re,Ye,Ve){(Q!==re||rt!==Ye||St!==Ve)&&(i.stencilFunc(re,Ye,Ve),Q=re,rt=Ye,St=Ve)},setOp:function(re,Ye,Ve){(yt!==re||Ht!==Ye||_e!==Ve)&&(i.stencilOp(re,Ye,Ve),yt=re,Ht=Ye,_e=Ve)},setLocked:function(re){N=re},setClear:function(re){Re!==re&&(i.clearStencil(re),Re=re)},reset:function(){N=!1,_t=null,Q=null,rt=null,St=null,yt=null,Ht=null,_e=null,Re=null}}}const r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap;let u={},h={},d=new WeakMap,f=[],g=null,v=!1,m=null,p=null,w=null,y=null,_=null,C=null,R=null,P=new wt(0,0,0),D=0,S=!1,x=null,L=null,U=null,F=null,k=null;const j=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let X=!1,et=0;const q=i.getParameter(i.VERSION);q.indexOf("WebGL")!==-1?(et=parseFloat(/^WebGL (\d)/.exec(q)[1]),X=et>=1):q.indexOf("OpenGL ES")!==-1&&(et=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),X=et>=2);let ut=null,ft={};const gt=i.getParameter(i.SCISSOR_BOX),Nt=i.getParameter(i.VIEWPORT),Vt=new le().fromArray(gt),J=new le().fromArray(Nt);function ot(N,_t,Q,rt){const St=new Uint8Array(4),yt=i.createTexture();i.bindTexture(N,yt),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ht=0;Ht<Q;Ht++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(_t,0,i.RGBA,1,1,rt,0,i.RGBA,i.UNSIGNED_BYTE,St):i.texImage2D(_t+Ht,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,St);return yt}const mt={};mt[i.TEXTURE_2D]=ot(i.TEXTURE_2D,i.TEXTURE_2D,1),mt[i.TEXTURE_CUBE_MAP]=ot(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),mt[i.TEXTURE_2D_ARRAY]=ot(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),mt[i.TEXTURE_3D]=ot(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),lt(i.DEPTH_TEST),o.setFunc(is),O(!1),nt(ja),lt(i.CULL_FACE),T(Fn);function lt(N){u[N]!==!0&&(i.enable(N),u[N]=!0)}function At(N){u[N]!==!1&&(i.disable(N),u[N]=!1)}function Gt(N,_t){return h[N]!==_t?(i.bindFramebuffer(N,_t),h[N]=_t,N===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=_t),N===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=_t),!0):!1}function ht(N,_t){let Q=f,rt=!1;if(N){Q=d.get(_t),Q===void 0&&(Q=[],d.set(_t,Q));const St=N.textures;if(Q.length!==St.length||Q[0]!==i.COLOR_ATTACHMENT0){for(let yt=0,Ht=St.length;yt<Ht;yt++)Q[yt]=i.COLOR_ATTACHMENT0+yt;Q.length=St.length,rt=!0}}else Q[0]!==i.BACK&&(Q[0]=i.BACK,rt=!0);rt&&i.drawBuffers(Q)}function Z(N){return g!==N?(i.useProgram(N),g=N,!0):!1}const I={[li]:i.FUNC_ADD,[_u]:i.FUNC_SUBTRACT,[xu]:i.FUNC_REVERSE_SUBTRACT};I[yu]=i.MIN,I[Mu]=i.MAX;const G={[Su]:i.ZERO,[bu]:i.ONE,[wu]:i.SRC_COLOR,[Bo]:i.SRC_ALPHA,[Pu]:i.SRC_ALPHA_SATURATE,[Cu]:i.DST_COLOR,[Eu]:i.DST_ALPHA,[Tu]:i.ONE_MINUS_SRC_COLOR,[zo]:i.ONE_MINUS_SRC_ALPHA,[Ru]:i.ONE_MINUS_DST_COLOR,[Au]:i.ONE_MINUS_DST_ALPHA,[Lu]:i.CONSTANT_COLOR,[Du]:i.ONE_MINUS_CONSTANT_COLOR,[Iu]:i.CONSTANT_ALPHA,[Uu]:i.ONE_MINUS_CONSTANT_ALPHA};function T(N,_t,Q,rt,St,yt,Ht,_e,Re,re){if(N===Fn){v===!0&&(At(i.BLEND),v=!1);return}if(v===!1&&(lt(i.BLEND),v=!0),N!==vu){if(N!==m||re!==S){if((p!==li||_!==li)&&(i.blendEquation(i.FUNC_ADD),p=li,_=li),re)switch(N){case gi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case vn:i.blendFunc(i.ONE,i.ONE);break;case Ka:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case $a:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case gi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case vn:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Ka:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case $a:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}w=null,y=null,C=null,R=null,P.set(0,0,0),D=0,m=N,S=re}return}St=St||_t,yt=yt||Q,Ht=Ht||rt,(_t!==p||St!==_)&&(i.blendEquationSeparate(I[_t],I[St]),p=_t,_=St),(Q!==w||rt!==y||yt!==C||Ht!==R)&&(i.blendFuncSeparate(G[Q],G[rt],G[yt],G[Ht]),w=Q,y=rt,C=yt,R=Ht),(_e.equals(P)===!1||Re!==D)&&(i.blendColor(_e.r,_e.g,_e.b,Re),P.copy(_e),D=Re),m=N,S=!1}function at(N,_t){N.side===Te?At(i.CULL_FACE):lt(i.CULL_FACE);let Q=N.side===Be;_t&&(Q=!Q),O(Q),N.blending===gi&&N.transparent===!1?T(Fn):T(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);const rt=N.stencilWrite;a.setTest(rt),rt&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),vt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?lt(i.SAMPLE_ALPHA_TO_COVERAGE):At(i.SAMPLE_ALPHA_TO_COVERAGE)}function O(N){x!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),x=N)}function nt(N){N!==mu?(lt(i.CULL_FACE),N!==L&&(N===ja?i.cullFace(i.BACK):N===gu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):At(i.CULL_FACE),L=N}function K(N){N!==U&&(X&&i.lineWidth(N),U=N)}function vt(N,_t,Q){N?(lt(i.POLYGON_OFFSET_FILL),(F!==_t||k!==Q)&&(i.polygonOffset(_t,Q),F=_t,k=Q)):At(i.POLYGON_OFFSET_FILL)}function ct(N){N?lt(i.SCISSOR_TEST):At(i.SCISSOR_TEST)}function E(N){N===void 0&&(N=i.TEXTURE0+j-1),ut!==N&&(i.activeTexture(N),ut=N)}function M(N,_t,Q){Q===void 0&&(ut===null?Q=i.TEXTURE0+j-1:Q=ut);let rt=ft[Q];rt===void 0&&(rt={type:void 0,texture:void 0},ft[Q]=rt),(rt.type!==N||rt.texture!==_t)&&(ut!==Q&&(i.activeTexture(Q),ut=Q),i.bindTexture(N,_t||mt[N]),rt.type=N,rt.texture=_t)}function V(){const N=ft[ut];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function tt(){try{i.compressedTexImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function st(){try{i.compressedTexImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function it(){try{i.texSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ut(){try{i.texSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function xt(){try{i.compressedTexSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Et(){try{i.compressedTexSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Jt(){try{i.texStorage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function dt(){try{i.texStorage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Pt(){try{i.texImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Bt(){try{i.texImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function kt(N){Vt.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),Vt.copy(N))}function Ct(N){J.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),J.copy(N))}function ne(N,_t){let Q=c.get(_t);Q===void 0&&(Q=new WeakMap,c.set(_t,Q));let rt=Q.get(N);rt===void 0&&(rt=i.getUniformBlockIndex(_t,N.name),Q.set(N,rt))}function jt(N,_t){const rt=c.get(_t).get(N);l.get(_t)!==rt&&(i.uniformBlockBinding(_t,rt,N.__bindingPointIndex),l.set(_t,rt))}function ve(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},ut=null,ft={},h={},d=new WeakMap,f=[],g=null,v=!1,m=null,p=null,w=null,y=null,_=null,C=null,R=null,P=new wt(0,0,0),D=0,S=!1,x=null,L=null,U=null,F=null,k=null,Vt.set(0,0,i.canvas.width,i.canvas.height),J.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:lt,disable:At,bindFramebuffer:Gt,drawBuffers:ht,useProgram:Z,setBlending:T,setMaterial:at,setFlipSided:O,setCullFace:nt,setLineWidth:K,setPolygonOffset:vt,setScissorTest:ct,activeTexture:E,bindTexture:M,unbindTexture:V,compressedTexImage2D:tt,compressedTexImage3D:st,texImage2D:Pt,texImage3D:Bt,updateUBOMapping:ne,uniformBlockBinding:jt,texStorage2D:Jt,texStorage3D:dt,texSubImage2D:it,texSubImage3D:Ut,compressedTexSubImage2D:xt,compressedTexSubImage3D:Et,scissor:kt,viewport:Ct,reset:ve}}function og(i,t,e,n,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new W,u=new WeakMap;let h;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,M){return f?new OffscreenCanvas(E,M):kr("canvas")}function v(E,M,V){let tt=1;const st=ct(E);if((st.width>V||st.height>V)&&(tt=V/Math.max(st.width,st.height)),tt<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){const it=Math.floor(tt*st.width),Ut=Math.floor(tt*st.height);h===void 0&&(h=g(it,Ut));const xt=M?g(it,Ut):h;return xt.width=it,xt.height=Ut,xt.getContext("2d").drawImage(E,0,0,it,Ut),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+st.width+"x"+st.height+") to ("+it+"x"+Ut+")."),xt}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+st.width+"x"+st.height+")."),E;return E}function m(E){return E.generateMipmaps}function p(E){i.generateMipmap(E)}function w(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(E,M,V,tt,st=!1){if(E!==null){if(i[E]!==void 0)return i[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let it=M;if(M===i.RED&&(V===i.FLOAT&&(it=i.R32F),V===i.HALF_FLOAT&&(it=i.R16F),V===i.UNSIGNED_BYTE&&(it=i.R8)),M===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(it=i.R8UI),V===i.UNSIGNED_SHORT&&(it=i.R16UI),V===i.UNSIGNED_INT&&(it=i.R32UI),V===i.BYTE&&(it=i.R8I),V===i.SHORT&&(it=i.R16I),V===i.INT&&(it=i.R32I)),M===i.RG&&(V===i.FLOAT&&(it=i.RG32F),V===i.HALF_FLOAT&&(it=i.RG16F),V===i.UNSIGNED_BYTE&&(it=i.RG8)),M===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(it=i.RG8UI),V===i.UNSIGNED_SHORT&&(it=i.RG16UI),V===i.UNSIGNED_INT&&(it=i.RG32UI),V===i.BYTE&&(it=i.RG8I),V===i.SHORT&&(it=i.RG16I),V===i.INT&&(it=i.RG32I)),M===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(it=i.RGB8UI),V===i.UNSIGNED_SHORT&&(it=i.RGB16UI),V===i.UNSIGNED_INT&&(it=i.RGB32UI),V===i.BYTE&&(it=i.RGB8I),V===i.SHORT&&(it=i.RGB16I),V===i.INT&&(it=i.RGB32I)),M===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(it=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(it=i.RGBA16UI),V===i.UNSIGNED_INT&&(it=i.RGBA32UI),V===i.BYTE&&(it=i.RGBA8I),V===i.SHORT&&(it=i.RGBA16I),V===i.INT&&(it=i.RGBA32I)),M===i.RGB&&V===i.UNSIGNED_INT_5_9_9_9_REV&&(it=i.RGB9_E5),M===i.RGBA){const Ut=st?zr:se.getTransfer(tt);V===i.FLOAT&&(it=i.RGBA32F),V===i.HALF_FLOAT&&(it=i.RGBA16F),V===i.UNSIGNED_BYTE&&(it=Ut===pe?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT_4_4_4_4&&(it=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(it=i.RGB5_A1)}return(it===i.R16F||it===i.R32F||it===i.RG16F||it===i.RG32F||it===i.RGBA16F||it===i.RGBA32F)&&t.get("EXT_color_buffer_float"),it}function _(E,M){let V;return E?M===null||M===xi||M===os?V=i.DEPTH24_STENCIL8:M===Sn?V=i.DEPTH32F_STENCIL8:M===Vs&&(V=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===xi||M===os?V=i.DEPTH_COMPONENT24:M===Sn?V=i.DEPTH_COMPONENT32F:M===Vs&&(V=i.DEPTH_COMPONENT16),V}function C(E,M){return m(E)===!0||E.isFramebufferTexture&&E.minFilter!==en&&E.minFilter!==Mn?Math.log2(Math.max(M.width,M.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?M.mipmaps.length:1}function R(E){const M=E.target;M.removeEventListener("dispose",R),D(M),M.isVideoTexture&&u.delete(M)}function P(E){const M=E.target;M.removeEventListener("dispose",P),x(M)}function D(E){const M=n.get(E);if(M.__webglInit===void 0)return;const V=E.source,tt=d.get(V);if(tt){const st=tt[M.__cacheKey];st.usedTimes--,st.usedTimes===0&&S(E),Object.keys(tt).length===0&&d.delete(V)}n.remove(E)}function S(E){const M=n.get(E);i.deleteTexture(M.__webglTexture);const V=E.source,tt=d.get(V);delete tt[M.__cacheKey],o.memory.textures--}function x(E){const M=n.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),n.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(M.__webglFramebuffer[tt]))for(let st=0;st<M.__webglFramebuffer[tt].length;st++)i.deleteFramebuffer(M.__webglFramebuffer[tt][st]);else i.deleteFramebuffer(M.__webglFramebuffer[tt]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[tt])}else{if(Array.isArray(M.__webglFramebuffer))for(let tt=0;tt<M.__webglFramebuffer.length;tt++)i.deleteFramebuffer(M.__webglFramebuffer[tt]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let tt=0;tt<M.__webglColorRenderbuffer.length;tt++)M.__webglColorRenderbuffer[tt]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[tt]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const V=E.textures;for(let tt=0,st=V.length;tt<st;tt++){const it=n.get(V[tt]);it.__webglTexture&&(i.deleteTexture(it.__webglTexture),o.memory.textures--),n.remove(V[tt])}n.remove(E)}let L=0;function U(){L=0}function F(){const E=L;return E>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+s.maxTextures),L+=1,E}function k(E){const M=[];return M.push(E.wrapS),M.push(E.wrapT),M.push(E.wrapR||0),M.push(E.magFilter),M.push(E.minFilter),M.push(E.anisotropy),M.push(E.internalFormat),M.push(E.format),M.push(E.type),M.push(E.generateMipmaps),M.push(E.premultiplyAlpha),M.push(E.flipY),M.push(E.unpackAlignment),M.push(E.colorSpace),M.join()}function j(E,M){const V=n.get(E);if(E.isVideoTexture&&K(E),E.isRenderTargetTexture===!1&&E.version>0&&V.__version!==E.version){const tt=E.image;if(tt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(tt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(V,E,M);return}}e.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+M)}function X(E,M){const V=n.get(E);if(E.version>0&&V.__version!==E.version){J(V,E,M);return}e.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+M)}function et(E,M){const V=n.get(E);if(E.version>0&&V.__version!==E.version){J(V,E,M);return}e.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+M)}function q(E,M){const V=n.get(E);if(E.version>0&&V.__version!==E.version){ot(V,E,M);return}e.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+M)}const ut={[_i]:i.REPEAT,[di]:i.CLAMP_TO_EDGE,[jo]:i.MIRRORED_REPEAT},ft={[en]:i.NEAREST,[Ou]:i.NEAREST_MIPMAP_NEAREST,[Js]:i.NEAREST_MIPMAP_LINEAR,[Mn]:i.LINEAR,[Qr]:i.LINEAR_MIPMAP_NEAREST,[fi]:i.LINEAR_MIPMAP_LINEAR},gt={[ku]:i.NEVER,[Yu]:i.ALWAYS,[Vu]:i.LESS,[Nc]:i.LEQUAL,[Hu]:i.EQUAL,[qu]:i.GEQUAL,[Wu]:i.GREATER,[Xu]:i.NOTEQUAL};function Nt(E,M){if(M.type===Sn&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===Mn||M.magFilter===Qr||M.magFilter===Js||M.magFilter===fi||M.minFilter===Mn||M.minFilter===Qr||M.minFilter===Js||M.minFilter===fi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(E,i.TEXTURE_WRAP_S,ut[M.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,ut[M.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,ut[M.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,ft[M.magFilter]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,ft[M.minFilter]),M.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,gt[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===en||M.minFilter!==Js&&M.minFilter!==fi||M.type===Sn&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){const V=t.get("EXT_texture_filter_anisotropic");i.texParameterf(E,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function Vt(E,M){let V=!1;E.__webglInit===void 0&&(E.__webglInit=!0,M.addEventListener("dispose",R));const tt=M.source;let st=d.get(tt);st===void 0&&(st={},d.set(tt,st));const it=k(M);if(it!==E.__cacheKey){st[it]===void 0&&(st[it]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,V=!0),st[it].usedTimes++;const Ut=st[E.__cacheKey];Ut!==void 0&&(st[E.__cacheKey].usedTimes--,Ut.usedTimes===0&&S(M)),E.__cacheKey=it,E.__webglTexture=st[it].texture}return V}function J(E,M,V){let tt=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(tt=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(tt=i.TEXTURE_3D);const st=Vt(E,M),it=M.source;e.bindTexture(tt,E.__webglTexture,i.TEXTURE0+V);const Ut=n.get(it);if(it.version!==Ut.__version||st===!0){e.activeTexture(i.TEXTURE0+V);const xt=se.getPrimaries(se.workingColorSpace),Et=M.colorSpace===Yn?null:se.getPrimaries(M.colorSpace),Jt=M.colorSpace===Yn||xt===Et?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Jt);let dt=v(M.image,!1,s.maxTextureSize);dt=vt(M,dt);const Pt=r.convert(M.format,M.colorSpace),Bt=r.convert(M.type);let kt=y(M.internalFormat,Pt,Bt,M.colorSpace,M.isVideoTexture);Nt(tt,M);let Ct;const ne=M.mipmaps,jt=M.isVideoTexture!==!0,ve=Ut.__version===void 0||st===!0,N=it.dataReady,_t=C(M,dt);if(M.isDepthTexture)kt=_(M.format===as,M.type),ve&&(jt?e.texStorage2D(i.TEXTURE_2D,1,kt,dt.width,dt.height):e.texImage2D(i.TEXTURE_2D,0,kt,dt.width,dt.height,0,Pt,Bt,null));else if(M.isDataTexture)if(ne.length>0){jt&&ve&&e.texStorage2D(i.TEXTURE_2D,_t,kt,ne[0].width,ne[0].height);for(let Q=0,rt=ne.length;Q<rt;Q++)Ct=ne[Q],jt?N&&e.texSubImage2D(i.TEXTURE_2D,Q,0,0,Ct.width,Ct.height,Pt,Bt,Ct.data):e.texImage2D(i.TEXTURE_2D,Q,kt,Ct.width,Ct.height,0,Pt,Bt,Ct.data);M.generateMipmaps=!1}else jt?(ve&&e.texStorage2D(i.TEXTURE_2D,_t,kt,dt.width,dt.height),N&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,dt.width,dt.height,Pt,Bt,dt.data)):e.texImage2D(i.TEXTURE_2D,0,kt,dt.width,dt.height,0,Pt,Bt,dt.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){jt&&ve&&e.texStorage3D(i.TEXTURE_2D_ARRAY,_t,kt,ne[0].width,ne[0].height,dt.depth);for(let Q=0,rt=ne.length;Q<rt;Q++)if(Ct=ne[Q],M.format!==_n)if(Pt!==null)if(jt){if(N)if(M.layerUpdates.size>0){const St=Nl(Ct.width,Ct.height,M.format,M.type);for(const yt of M.layerUpdates){const Ht=Ct.data.subarray(yt*St/Ct.data.BYTES_PER_ELEMENT,(yt+1)*St/Ct.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,yt,Ct.width,Ct.height,1,Pt,Ht)}M.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,0,Ct.width,Ct.height,dt.depth,Pt,Ct.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Q,kt,Ct.width,Ct.height,dt.depth,0,Ct.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else jt?N&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,0,Ct.width,Ct.height,dt.depth,Pt,Bt,Ct.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Q,kt,Ct.width,Ct.height,dt.depth,0,Pt,Bt,Ct.data)}else{jt&&ve&&e.texStorage2D(i.TEXTURE_2D,_t,kt,ne[0].width,ne[0].height);for(let Q=0,rt=ne.length;Q<rt;Q++)Ct=ne[Q],M.format!==_n?Pt!==null?jt?N&&e.compressedTexSubImage2D(i.TEXTURE_2D,Q,0,0,Ct.width,Ct.height,Pt,Ct.data):e.compressedTexImage2D(i.TEXTURE_2D,Q,kt,Ct.width,Ct.height,0,Ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):jt?N&&e.texSubImage2D(i.TEXTURE_2D,Q,0,0,Ct.width,Ct.height,Pt,Bt,Ct.data):e.texImage2D(i.TEXTURE_2D,Q,kt,Ct.width,Ct.height,0,Pt,Bt,Ct.data)}else if(M.isDataArrayTexture)if(jt){if(ve&&e.texStorage3D(i.TEXTURE_2D_ARRAY,_t,kt,dt.width,dt.height,dt.depth),N)if(M.layerUpdates.size>0){const Q=Nl(dt.width,dt.height,M.format,M.type);for(const rt of M.layerUpdates){const St=dt.data.subarray(rt*Q/dt.data.BYTES_PER_ELEMENT,(rt+1)*Q/dt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,rt,dt.width,dt.height,1,Pt,Bt,St)}M.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,dt.width,dt.height,dt.depth,Pt,Bt,dt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,kt,dt.width,dt.height,dt.depth,0,Pt,Bt,dt.data);else if(M.isData3DTexture)jt?(ve&&e.texStorage3D(i.TEXTURE_3D,_t,kt,dt.width,dt.height,dt.depth),N&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,dt.width,dt.height,dt.depth,Pt,Bt,dt.data)):e.texImage3D(i.TEXTURE_3D,0,kt,dt.width,dt.height,dt.depth,0,Pt,Bt,dt.data);else if(M.isFramebufferTexture){if(ve)if(jt)e.texStorage2D(i.TEXTURE_2D,_t,kt,dt.width,dt.height);else{let Q=dt.width,rt=dt.height;for(let St=0;St<_t;St++)e.texImage2D(i.TEXTURE_2D,St,kt,Q,rt,0,Pt,Bt,null),Q>>=1,rt>>=1}}else if(ne.length>0){if(jt&&ve){const Q=ct(ne[0]);e.texStorage2D(i.TEXTURE_2D,_t,kt,Q.width,Q.height)}for(let Q=0,rt=ne.length;Q<rt;Q++)Ct=ne[Q],jt?N&&e.texSubImage2D(i.TEXTURE_2D,Q,0,0,Pt,Bt,Ct):e.texImage2D(i.TEXTURE_2D,Q,kt,Pt,Bt,Ct);M.generateMipmaps=!1}else if(jt){if(ve){const Q=ct(dt);e.texStorage2D(i.TEXTURE_2D,_t,kt,Q.width,Q.height)}N&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Pt,Bt,dt)}else e.texImage2D(i.TEXTURE_2D,0,kt,Pt,Bt,dt);m(M)&&p(tt),Ut.__version=it.version,M.onUpdate&&M.onUpdate(M)}E.__version=M.version}function ot(E,M,V){if(M.image.length!==6)return;const tt=Vt(E,M),st=M.source;e.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+V);const it=n.get(st);if(st.version!==it.__version||tt===!0){e.activeTexture(i.TEXTURE0+V);const Ut=se.getPrimaries(se.workingColorSpace),xt=M.colorSpace===Yn?null:se.getPrimaries(M.colorSpace),Et=M.colorSpace===Yn||Ut===xt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Et);const Jt=M.isCompressedTexture||M.image[0].isCompressedTexture,dt=M.image[0]&&M.image[0].isDataTexture,Pt=[];for(let rt=0;rt<6;rt++)!Jt&&!dt?Pt[rt]=v(M.image[rt],!0,s.maxCubemapSize):Pt[rt]=dt?M.image[rt].image:M.image[rt],Pt[rt]=vt(M,Pt[rt]);const Bt=Pt[0],kt=r.convert(M.format,M.colorSpace),Ct=r.convert(M.type),ne=y(M.internalFormat,kt,Ct,M.colorSpace),jt=M.isVideoTexture!==!0,ve=it.__version===void 0||tt===!0,N=st.dataReady;let _t=C(M,Bt);Nt(i.TEXTURE_CUBE_MAP,M);let Q;if(Jt){jt&&ve&&e.texStorage2D(i.TEXTURE_CUBE_MAP,_t,ne,Bt.width,Bt.height);for(let rt=0;rt<6;rt++){Q=Pt[rt].mipmaps;for(let St=0;St<Q.length;St++){const yt=Q[St];M.format!==_n?kt!==null?jt?N&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,St,0,0,yt.width,yt.height,kt,yt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,St,ne,yt.width,yt.height,0,yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):jt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,St,0,0,yt.width,yt.height,kt,Ct,yt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,St,ne,yt.width,yt.height,0,kt,Ct,yt.data)}}}else{if(Q=M.mipmaps,jt&&ve){Q.length>0&&_t++;const rt=ct(Pt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,_t,ne,rt.width,rt.height)}for(let rt=0;rt<6;rt++)if(dt){jt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,Pt[rt].width,Pt[rt].height,kt,Ct,Pt[rt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,ne,Pt[rt].width,Pt[rt].height,0,kt,Ct,Pt[rt].data);for(let St=0;St<Q.length;St++){const Ht=Q[St].image[rt].image;jt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,St+1,0,0,Ht.width,Ht.height,kt,Ct,Ht.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,St+1,ne,Ht.width,Ht.height,0,kt,Ct,Ht.data)}}else{jt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,kt,Ct,Pt[rt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,ne,kt,Ct,Pt[rt]);for(let St=0;St<Q.length;St++){const yt=Q[St];jt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,St+1,0,0,kt,Ct,yt.image[rt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,St+1,ne,kt,Ct,yt.image[rt])}}}m(M)&&p(i.TEXTURE_CUBE_MAP),it.__version=st.version,M.onUpdate&&M.onUpdate(M)}E.__version=M.version}function mt(E,M,V,tt,st,it){const Ut=r.convert(V.format,V.colorSpace),xt=r.convert(V.type),Et=y(V.internalFormat,Ut,xt,V.colorSpace),Jt=n.get(M),dt=n.get(V);if(dt.__renderTarget=M,!Jt.__hasExternalTextures){const Pt=Math.max(1,M.width>>it),Bt=Math.max(1,M.height>>it);st===i.TEXTURE_3D||st===i.TEXTURE_2D_ARRAY?e.texImage3D(st,it,Et,Pt,Bt,M.depth,0,Ut,xt,null):e.texImage2D(st,it,Et,Pt,Bt,0,Ut,xt,null)}e.bindFramebuffer(i.FRAMEBUFFER,E),nt(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,tt,st,dt.__webglTexture,0,O(M)):(st===i.TEXTURE_2D||st>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,tt,st,dt.__webglTexture,it),e.bindFramebuffer(i.FRAMEBUFFER,null)}function lt(E,M,V){if(i.bindRenderbuffer(i.RENDERBUFFER,E),M.depthBuffer){const tt=M.depthTexture,st=tt&&tt.isDepthTexture?tt.type:null,it=_(M.stencilBuffer,st),Ut=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xt=O(M);nt(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,xt,it,M.width,M.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,xt,it,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,it,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ut,i.RENDERBUFFER,E)}else{const tt=M.textures;for(let st=0;st<tt.length;st++){const it=tt[st],Ut=r.convert(it.format,it.colorSpace),xt=r.convert(it.type),Et=y(it.internalFormat,Ut,xt,it.colorSpace),Jt=O(M);V&&nt(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Jt,Et,M.width,M.height):nt(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Jt,Et,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,Et,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function At(E,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,E),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const tt=n.get(M.depthTexture);tt.__renderTarget=M,(!tt.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),j(M.depthTexture,0);const st=tt.__webglTexture,it=O(M);if(M.depthTexture.format===ts)nt(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,st,0,it):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,st,0);else if(M.depthTexture.format===as)nt(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,st,0,it):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,st,0);else throw new Error("Unknown depthTexture format")}function Gt(E){const M=n.get(E),V=E.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==E.depthTexture){const tt=E.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),tt){const st=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,tt.removeEventListener("dispose",st)};tt.addEventListener("dispose",st),M.__depthDisposeCallback=st}M.__boundDepthTexture=tt}if(E.depthTexture&&!M.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");At(M.__webglFramebuffer,E)}else if(V){M.__webglDepthbuffer=[];for(let tt=0;tt<6;tt++)if(e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[tt]),M.__webglDepthbuffer[tt]===void 0)M.__webglDepthbuffer[tt]=i.createRenderbuffer(),lt(M.__webglDepthbuffer[tt],E,!1);else{const st=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,it=M.__webglDepthbuffer[tt];i.bindRenderbuffer(i.RENDERBUFFER,it),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,it)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),lt(M.__webglDepthbuffer,E,!1);else{const tt=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,st=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,st),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,st)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ht(E,M,V){const tt=n.get(E);M!==void 0&&mt(tt.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&Gt(E)}function Z(E){const M=E.texture,V=n.get(E),tt=n.get(M);E.addEventListener("dispose",P);const st=E.textures,it=E.isWebGLCubeRenderTarget===!0,Ut=st.length>1;if(Ut||(tt.__webglTexture===void 0&&(tt.__webglTexture=i.createTexture()),tt.__version=M.version,o.memory.textures++),it){V.__webglFramebuffer=[];for(let xt=0;xt<6;xt++)if(M.mipmaps&&M.mipmaps.length>0){V.__webglFramebuffer[xt]=[];for(let Et=0;Et<M.mipmaps.length;Et++)V.__webglFramebuffer[xt][Et]=i.createFramebuffer()}else V.__webglFramebuffer[xt]=i.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){V.__webglFramebuffer=[];for(let xt=0;xt<M.mipmaps.length;xt++)V.__webglFramebuffer[xt]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(Ut)for(let xt=0,Et=st.length;xt<Et;xt++){const Jt=n.get(st[xt]);Jt.__webglTexture===void 0&&(Jt.__webglTexture=i.createTexture(),o.memory.textures++)}if(E.samples>0&&nt(E)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let xt=0;xt<st.length;xt++){const Et=st[xt];V.__webglColorRenderbuffer[xt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[xt]);const Jt=r.convert(Et.format,Et.colorSpace),dt=r.convert(Et.type),Pt=y(Et.internalFormat,Jt,dt,Et.colorSpace,E.isXRRenderTarget===!0),Bt=O(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,Bt,Pt,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,V.__webglColorRenderbuffer[xt])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),lt(V.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(it){e.bindTexture(i.TEXTURE_CUBE_MAP,tt.__webglTexture),Nt(i.TEXTURE_CUBE_MAP,M);for(let xt=0;xt<6;xt++)if(M.mipmaps&&M.mipmaps.length>0)for(let Et=0;Et<M.mipmaps.length;Et++)mt(V.__webglFramebuffer[xt][Et],E,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Et);else mt(V.__webglFramebuffer[xt],E,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0);m(M)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ut){for(let xt=0,Et=st.length;xt<Et;xt++){const Jt=st[xt],dt=n.get(Jt);e.bindTexture(i.TEXTURE_2D,dt.__webglTexture),Nt(i.TEXTURE_2D,Jt),mt(V.__webglFramebuffer,E,Jt,i.COLOR_ATTACHMENT0+xt,i.TEXTURE_2D,0),m(Jt)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let xt=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(xt=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(xt,tt.__webglTexture),Nt(xt,M),M.mipmaps&&M.mipmaps.length>0)for(let Et=0;Et<M.mipmaps.length;Et++)mt(V.__webglFramebuffer[Et],E,M,i.COLOR_ATTACHMENT0,xt,Et);else mt(V.__webglFramebuffer,E,M,i.COLOR_ATTACHMENT0,xt,0);m(M)&&p(xt),e.unbindTexture()}E.depthBuffer&&Gt(E)}function I(E){const M=E.textures;for(let V=0,tt=M.length;V<tt;V++){const st=M[V];if(m(st)){const it=w(E),Ut=n.get(st).__webglTexture;e.bindTexture(it,Ut),p(it),e.unbindTexture()}}}const G=[],T=[];function at(E){if(E.samples>0){if(nt(E)===!1){const M=E.textures,V=E.width,tt=E.height;let st=i.COLOR_BUFFER_BIT;const it=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ut=n.get(E),xt=M.length>1;if(xt)for(let Et=0;Et<M.length;Et++)e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer);for(let Et=0;Et<M.length;Et++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(st|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(st|=i.STENCIL_BUFFER_BIT)),xt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ut.__webglColorRenderbuffer[Et]);const Jt=n.get(M[Et]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Jt,0)}i.blitFramebuffer(0,0,V,tt,0,0,V,tt,st,i.NEAREST),l===!0&&(G.length=0,T.length=0,G.push(i.COLOR_ATTACHMENT0+Et),E.depthBuffer&&E.resolveDepthBuffer===!1&&(G.push(it),T.push(it),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,T)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,G))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),xt)for(let Et=0;Et<M.length;Et++){e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.RENDERBUFFER,Ut.__webglColorRenderbuffer[Et]);const Jt=n.get(M[Et]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.TEXTURE_2D,Jt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ut.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&l){const M=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function O(E){return Math.min(s.maxSamples,E.samples)}function nt(E){const M=n.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function K(E){const M=o.render.frame;u.get(E)!==M&&(u.set(E,M),E.update())}function vt(E,M){const V=E.colorSpace,tt=E.format,st=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||V!==ls&&V!==Yn&&(se.getTransfer(V)===pe?(tt!==_n||st!==zn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),M}function ct(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=F,this.resetTextureUnits=U,this.setTexture2D=j,this.setTexture2DArray=X,this.setTexture3D=et,this.setTextureCube=q,this.rebindTextures=ht,this.setupRenderTarget=Z,this.updateRenderTargetMipmap=I,this.updateMultisampleRenderTarget=at,this.setupDepthRenderbuffer=Gt,this.setupFrameBufferTexture=mt,this.useMultisampledRTT=nt}function ag(i,t){function e(n,s=Yn){let r;const o=se.getTransfer(s);if(n===zn)return i.UNSIGNED_BYTE;if(n===Da)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ia)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ac)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Tc)return i.BYTE;if(n===Ec)return i.SHORT;if(n===Vs)return i.UNSIGNED_SHORT;if(n===La)return i.INT;if(n===xi)return i.UNSIGNED_INT;if(n===Sn)return i.FLOAT;if(n===bn)return i.HALF_FLOAT;if(n===Cc)return i.ALPHA;if(n===Rc)return i.RGB;if(n===_n)return i.RGBA;if(n===Pc)return i.LUMINANCE;if(n===Lc)return i.LUMINANCE_ALPHA;if(n===ts)return i.DEPTH_COMPONENT;if(n===as)return i.DEPTH_STENCIL;if(n===Ua)return i.RED;if(n===Na)return i.RED_INTEGER;if(n===Dc)return i.RG;if(n===Fa)return i.RG_INTEGER;if(n===Oa)return i.RGBA_INTEGER;if(n===Dr||n===Ir||n===Ur||n===Nr)if(o===pe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Dr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ir)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ur)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Nr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Dr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ir)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ur)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Nr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ko||n===$o||n===Jo||n===Qo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ko)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===$o)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Jo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Qo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ta||n===ea||n===na)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ta||n===ea)return o===pe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===na)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ia||n===sa||n===ra||n===oa||n===aa||n===la||n===ca||n===ua||n===ha||n===da||n===fa||n===pa||n===ma||n===ga)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ia)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===sa)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ra)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===oa)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===aa)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===la)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ca)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ua)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ha)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===da)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===fa)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===pa)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ma)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ga)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Fr||n===va||n===_a)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Fr)return o===pe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===va)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===_a)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ic||n===xa||n===ya||n===Ma)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Fr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===xa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ya)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ma)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===os?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const lg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,cg=`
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

}`;class ug{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new ke,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new we({vertexShader:lg,fragmentShader:cg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new H(new Ue(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class hg extends Si{constructor(t,e){super();const n=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,d=null,f=null,g=null;const v=new ug,m=e.getContextAttributes();let p=null,w=null;const y=[],_=[],C=new W;let R=null;const P=new Ke;P.viewport=new le;const D=new Ke;D.viewport=new le;const S=[P,D],x=new Rd;let L=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let ot=y[J];return ot===void 0&&(ot=new yo,y[J]=ot),ot.getTargetRaySpace()},this.getControllerGrip=function(J){let ot=y[J];return ot===void 0&&(ot=new yo,y[J]=ot),ot.getGripSpace()},this.getHand=function(J){let ot=y[J];return ot===void 0&&(ot=new yo,y[J]=ot),ot.getHandSpace()};function F(J){const ot=_.indexOf(J.inputSource);if(ot===-1)return;const mt=y[ot];mt!==void 0&&(mt.update(J.inputSource,J.frame,c||o),mt.dispatchEvent({type:J.type,data:J.inputSource}))}function k(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",j);for(let J=0;J<y.length;J++){const ot=_[J];ot!==null&&(_[J]=null,y[J].disconnect(ot))}L=null,U=null,v.reset(),t.setRenderTarget(p),f=null,d=null,h=null,s=null,w=null,Vt.stop(),n.isPresenting=!1,t.setPixelRatio(R),t.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",k),s.addEventListener("inputsourceschange",j),m.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(C),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let mt=null,lt=null,At=null;m.depth&&(At=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,mt=m.stencil?as:ts,lt=m.stencil?os:xi);const Gt={colorFormat:e.RGBA8,depthFormat:At,scaleFactor:r};h=new XRWebGLBinding(s,e),d=h.createProjectionLayer(Gt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),w=new cn(d.textureWidth,d.textureHeight,{format:_n,type:zn,depthTexture:new Xc(d.textureWidth,d.textureHeight,lt,void 0,void 0,void 0,void 0,void 0,void 0,mt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const mt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,mt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),w=new cn(f.framebufferWidth,f.framebufferHeight,{format:_n,type:zn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Vt.setContext(s),Vt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function j(J){for(let ot=0;ot<J.removed.length;ot++){const mt=J.removed[ot],lt=_.indexOf(mt);lt>=0&&(_[lt]=null,y[lt].disconnect(mt))}for(let ot=0;ot<J.added.length;ot++){const mt=J.added[ot];let lt=_.indexOf(mt);if(lt===-1){for(let Gt=0;Gt<y.length;Gt++)if(Gt>=_.length){_.push(mt),lt=Gt;break}else if(_[Gt]===null){_[Gt]=mt,lt=Gt;break}if(lt===-1)break}const At=y[lt];At&&At.connect(mt)}}const X=new A,et=new A;function q(J,ot,mt){X.setFromMatrixPosition(ot.matrixWorld),et.setFromMatrixPosition(mt.matrixWorld);const lt=X.distanceTo(et),At=ot.projectionMatrix.elements,Gt=mt.projectionMatrix.elements,ht=At[14]/(At[10]-1),Z=At[14]/(At[10]+1),I=(At[9]+1)/At[5],G=(At[9]-1)/At[5],T=(At[8]-1)/At[0],at=(Gt[8]+1)/Gt[0],O=ht*T,nt=ht*at,K=lt/(-T+at),vt=K*-T;if(ot.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(vt),J.translateZ(K),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),At[10]===-1)J.projectionMatrix.copy(ot.projectionMatrix),J.projectionMatrixInverse.copy(ot.projectionMatrixInverse);else{const ct=ht+K,E=Z+K,M=O-vt,V=nt+(lt-vt),tt=I*Z/E*ct,st=G*Z/E*ct;J.projectionMatrix.makePerspective(M,V,tt,st,ct,E),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function ut(J,ot){ot===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(ot.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let ot=J.near,mt=J.far;v.texture!==null&&(v.depthNear>0&&(ot=v.depthNear),v.depthFar>0&&(mt=v.depthFar)),x.near=D.near=P.near=ot,x.far=D.far=P.far=mt,(L!==x.near||U!==x.far)&&(s.updateRenderState({depthNear:x.near,depthFar:x.far}),L=x.near,U=x.far),P.layers.mask=J.layers.mask|2,D.layers.mask=J.layers.mask|4,x.layers.mask=P.layers.mask|D.layers.mask;const lt=J.parent,At=x.cameras;ut(x,lt);for(let Gt=0;Gt<At.length;Gt++)ut(At[Gt],lt);At.length===2?q(x,P,D):x.projectionMatrix.copy(P.projectionMatrix),ft(J,x,lt)};function ft(J,ot,mt){mt===null?J.matrix.copy(ot.matrixWorld):(J.matrix.copy(mt.matrixWorld),J.matrix.invert(),J.matrix.multiply(ot.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(ot.projectionMatrix),J.projectionMatrixInverse.copy(ot.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=cs*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(J){l=J,d!==null&&(d.fixedFoveation=J),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=J)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(x)};let gt=null;function Nt(J,ot){if(u=ot.getViewerPose(c||o),g=ot,u!==null){const mt=u.views;f!==null&&(t.setRenderTargetFramebuffer(w,f.framebuffer),t.setRenderTarget(w));let lt=!1;mt.length!==x.cameras.length&&(x.cameras.length=0,lt=!0);for(let ht=0;ht<mt.length;ht++){const Z=mt[ht];let I=null;if(f!==null)I=f.getViewport(Z);else{const T=h.getViewSubImage(d,Z);I=T.viewport,ht===0&&(t.setRenderTargetTextures(w,T.colorTexture,d.ignoreDepthValues?void 0:T.depthStencilTexture),t.setRenderTarget(w))}let G=S[ht];G===void 0&&(G=new Ke,G.layers.enable(ht),G.viewport=new le,S[ht]=G),G.matrix.fromArray(Z.transform.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale),G.projectionMatrix.fromArray(Z.projectionMatrix),G.projectionMatrixInverse.copy(G.projectionMatrix).invert(),G.viewport.set(I.x,I.y,I.width,I.height),ht===0&&(x.matrix.copy(G.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),lt===!0&&x.cameras.push(G)}const At=s.enabledFeatures;if(At&&At.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&h){const ht=h.getDepthInformation(mt[0]);ht&&ht.isValid&&ht.texture&&v.init(t,ht,s.renderState)}}for(let mt=0;mt<y.length;mt++){const lt=_[mt],At=y[mt];lt!==null&&At!==void 0&&At.update(lt,ot,c||o)}gt&&gt(J,ot),ot.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ot}),g=null}const Vt=new su;Vt.setAnimationLoop(Nt),this.setAnimationLoop=function(J){gt=J},this.dispose=function(){}}}const ri=new nn,dg=new de;function fg(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,kc(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,w,y,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),h(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,_)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,w,y):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Be&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Be&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const w=t.get(p),y=w.envMap,_=w.envMapRotation;y&&(m.envMap.value=y,ri.copy(_),ri.x*=-1,ri.y*=-1,ri.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(ri.y*=-1,ri.z*=-1),m.envMapRotation.value.setFromMatrix4(dg.makeRotationFromEuler(ri)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,w,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*w,m.scale.value=y*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,w){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Be&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){const w=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function pg(i,t,e,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(w,y){const _=y.program;n.uniformBlockBinding(w,_)}function c(w,y){let _=s[w.id];_===void 0&&(g(w),_=u(w),s[w.id]=_,w.addEventListener("dispose",m));const C=y.program;n.updateUBOMapping(w,C);const R=t.render.frame;r[w.id]!==R&&(d(w),r[w.id]=R)}function u(w){const y=h();w.__bindingPointIndex=y;const _=i.createBuffer(),C=w.__size,R=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,C,R),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,_),_}function h(){for(let w=0;w<a;w++)if(o.indexOf(w)===-1)return o.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(w){const y=s[w.id],_=w.uniforms,C=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let R=0,P=_.length;R<P;R++){const D=Array.isArray(_[R])?_[R]:[_[R]];for(let S=0,x=D.length;S<x;S++){const L=D[S];if(f(L,R,S,C)===!0){const U=L.__offset,F=Array.isArray(L.value)?L.value:[L.value];let k=0;for(let j=0;j<F.length;j++){const X=F[j],et=v(X);typeof X=="number"||typeof X=="boolean"?(L.__data[0]=X,i.bufferSubData(i.UNIFORM_BUFFER,U+k,L.__data)):X.isMatrix3?(L.__data[0]=X.elements[0],L.__data[1]=X.elements[1],L.__data[2]=X.elements[2],L.__data[3]=0,L.__data[4]=X.elements[3],L.__data[5]=X.elements[4],L.__data[6]=X.elements[5],L.__data[7]=0,L.__data[8]=X.elements[6],L.__data[9]=X.elements[7],L.__data[10]=X.elements[8],L.__data[11]=0):(X.toArray(L.__data,k),k+=et.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,U,L.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(w,y,_,C){const R=w.value,P=y+"_"+_;if(C[P]===void 0)return typeof R=="number"||typeof R=="boolean"?C[P]=R:C[P]=R.clone(),!0;{const D=C[P];if(typeof R=="number"||typeof R=="boolean"){if(D!==R)return C[P]=R,!0}else if(D.equals(R)===!1)return D.copy(R),!0}return!1}function g(w){const y=w.uniforms;let _=0;const C=16;for(let P=0,D=y.length;P<D;P++){const S=Array.isArray(y[P])?y[P]:[y[P]];for(let x=0,L=S.length;x<L;x++){const U=S[x],F=Array.isArray(U.value)?U.value:[U.value];for(let k=0,j=F.length;k<j;k++){const X=F[k],et=v(X),q=_%C,ut=q%et.boundary,ft=q+ut;_+=ut,ft!==0&&C-ft<et.storage&&(_+=C-ft),U.__data=new Float32Array(et.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=_,_+=et.storage}}}const R=_%C;return R>0&&(_+=C-R),w.__size=_,w.__cache={},this}function v(w){const y={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(y.boundary=4,y.storage=4):w.isVector2?(y.boundary=8,y.storage=8):w.isVector3||w.isColor?(y.boundary=16,y.storage=12):w.isVector4?(y.boundary=16,y.storage=16):w.isMatrix3?(y.boundary=48,y.storage=48):w.isMatrix4?(y.boundary=64,y.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),y}function m(w){const y=w.target;y.removeEventListener("dispose",m);const _=o.indexOf(y.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(const w in s)i.deleteBuffer(s[w]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}class mg{constructor(t={}){const{canvas:e=uh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,p=null;const w=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ye,this.toneMapping=Kn,this.toneMappingExposure=1;const _=this;let C=!1,R=0,P=0,D=null,S=-1,x=null;const L=new le,U=new le;let F=null;const k=new wt(0);let j=0,X=e.width,et=e.height,q=1,ut=null,ft=null;const gt=new le(0,0,X,et),Nt=new le(0,0,X,et);let Vt=!1;const J=new Va;let ot=!1,mt=!1;this.transmissionResolutionScale=1;const lt=new de,At=new de,Gt=new A,ht=new le,Z={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let I=!1;function G(){return D===null?q:1}let T=n;function at(b,B){return e.getContext(b,B)}try{const b={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Ra}`),e.addEventListener("webglcontextlost",rt,!1),e.addEventListener("webglcontextrestored",St,!1),e.addEventListener("webglcontextcreationerror",yt,!1),T===null){const B="webgl2";if(T=at(B,b),T===null)throw at(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let O,nt,K,vt,ct,E,M,V,tt,st,it,Ut,xt,Et,Jt,dt,Pt,Bt,kt,Ct,ne,jt,ve,N;function _t(){O=new Tm(T),O.init(),jt=new ag(T,O),nt=new _m(T,O,t,jt),K=new rg(T,O),nt.reverseDepthBuffer&&d&&K.buffers.depth.setReversed(!0),vt=new Cm(T),ct=new q0,E=new og(T,O,K,ct,nt,jt,vt),M=new ym(_),V=new wm(_),tt=new Id(T),ve=new gm(T,tt),st=new Em(T,tt,vt,ve),it=new Pm(T,st,tt,vt),kt=new Rm(T,nt,E),dt=new xm(ct),Ut=new X0(_,M,V,O,nt,ve,dt),xt=new fg(_,ct),Et=new Z0,Jt=new tg(O),Bt=new mm(_,M,V,K,it,f,l),Pt=new ig(_,it,nt),N=new pg(T,vt,nt,K),Ct=new vm(T,O,vt),ne=new Am(T,O,vt),vt.programs=Ut.programs,_.capabilities=nt,_.extensions=O,_.properties=ct,_.renderLists=Et,_.shadowMap=Pt,_.state=K,_.info=vt}_t();const Q=new hg(_,T);this.xr=Q,this.getContext=function(){return T},this.getContextAttributes=function(){return T.getContextAttributes()},this.forceContextLoss=function(){const b=O.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=O.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(b){b!==void 0&&(q=b,this.setSize(X,et,!1))},this.getSize=function(b){return b.set(X,et)},this.setSize=function(b,B,Y=!0){if(Q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=b,et=B,e.width=Math.floor(b*q),e.height=Math.floor(B*q),Y===!0&&(e.style.width=b+"px",e.style.height=B+"px"),this.setViewport(0,0,b,B)},this.getDrawingBufferSize=function(b){return b.set(X*q,et*q).floor()},this.setDrawingBufferSize=function(b,B,Y){X=b,et=B,q=Y,e.width=Math.floor(b*Y),e.height=Math.floor(B*Y),this.setViewport(0,0,b,B)},this.getCurrentViewport=function(b){return b.copy(L)},this.getViewport=function(b){return b.copy(gt)},this.setViewport=function(b,B,Y,$){b.isVector4?gt.set(b.x,b.y,b.z,b.w):gt.set(b,B,Y,$),K.viewport(L.copy(gt).multiplyScalar(q).round())},this.getScissor=function(b){return b.copy(Nt)},this.setScissor=function(b,B,Y,$){b.isVector4?Nt.set(b.x,b.y,b.z,b.w):Nt.set(b,B,Y,$),K.scissor(U.copy(Nt).multiplyScalar(q).round())},this.getScissorTest=function(){return Vt},this.setScissorTest=function(b){K.setScissorTest(Vt=b)},this.setOpaqueSort=function(b){ut=b},this.setTransparentSort=function(b){ft=b},this.getClearColor=function(b){return b.copy(Bt.getClearColor())},this.setClearColor=function(){Bt.setClearColor(...arguments)},this.getClearAlpha=function(){return Bt.getClearAlpha()},this.setClearAlpha=function(){Bt.setClearAlpha(...arguments)},this.clear=function(b=!0,B=!0,Y=!0){let $=0;if(b){let z=!1;if(D!==null){const pt=D.texture.format;z=pt===Oa||pt===Fa||pt===Na}if(z){const pt=D.texture.type,bt=pt===zn||pt===xi||pt===Vs||pt===os||pt===Da||pt===Ia,Lt=Bt.getClearColor(),It=Bt.getClearAlpha(),Yt=Lt.r,Zt=Lt.g,Ot=Lt.b;bt?(g[0]=Yt,g[1]=Zt,g[2]=Ot,g[3]=It,T.clearBufferuiv(T.COLOR,0,g)):(v[0]=Yt,v[1]=Zt,v[2]=Ot,v[3]=It,T.clearBufferiv(T.COLOR,0,v))}else $|=T.COLOR_BUFFER_BIT}B&&($|=T.DEPTH_BUFFER_BIT),Y&&($|=T.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),T.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",rt,!1),e.removeEventListener("webglcontextrestored",St,!1),e.removeEventListener("webglcontextcreationerror",yt,!1),Bt.dispose(),Et.dispose(),Jt.dispose(),ct.dispose(),M.dispose(),V.dispose(),it.dispose(),ve.dispose(),N.dispose(),Ut.dispose(),Q.dispose(),Q.removeEventListener("sessionstart",vs),Q.removeEventListener("sessionend",_s),Cn.stop()};function rt(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function St(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;const b=vt.autoReset,B=Pt.enabled,Y=Pt.autoUpdate,$=Pt.needsUpdate,z=Pt.type;_t(),vt.autoReset=b,Pt.enabled=B,Pt.autoUpdate=Y,Pt.needsUpdate=$,Pt.type=z}function yt(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Ht(b){const B=b.target;B.removeEventListener("dispose",Ht),_e(B)}function _e(b){Re(b),ct.remove(b)}function Re(b){const B=ct.get(b).programs;B!==void 0&&(B.forEach(function(Y){Ut.releaseProgram(Y)}),b.isShaderMaterial&&Ut.releaseShaderCache(b))}this.renderBufferDirect=function(b,B,Y,$,z,pt){B===null&&(B=Z);const bt=z.isMesh&&z.matrixWorld.determinant()<0,Lt=Ai(b,B,Y,$,z);K.setMaterial($,bt);let It=Y.index,Yt=1;if($.wireframe===!0){if(It=st.getWireframeAttribute(Y),It===void 0)return;Yt=2}const Zt=Y.drawRange,Ot=Y.attributes.position;let ie=Zt.start*Yt,ce=(Zt.start+Zt.count)*Yt;pt!==null&&(ie=Math.max(ie,pt.start*Yt),ce=Math.min(ce,(pt.start+pt.count)*Yt)),It!==null?(ie=Math.max(ie,0),ce=Math.min(ce,It.count)):Ot!=null&&(ie=Math.max(ie,0),ce=Math.min(ce,Ot.count));const Ae=ce-ie;if(Ae<0||Ae===1/0)return;ve.setup(z,$,Lt,Y,It);let be,oe=Ct;if(It!==null&&(be=tt.get(It),oe=ne,oe.setIndex(be)),z.isMesh)$.wireframe===!0?(K.setLineWidth($.wireframeLinewidth*G()),oe.setMode(T.LINES)):oe.setMode(T.TRIANGLES);else if(z.isLine){let zt=$.linewidth;zt===void 0&&(zt=1),K.setLineWidth(zt*G()),z.isLineSegments?oe.setMode(T.LINES):z.isLineLoop?oe.setMode(T.LINE_LOOP):oe.setMode(T.LINE_STRIP)}else z.isPoints?oe.setMode(T.POINTS):z.isSprite&&oe.setMode(T.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)oi("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),oe.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(O.get("WEBGL_multi_draw"))oe.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{const zt=z._multiDrawStarts,Oe=z._multiDrawCounts,ue=z._multiDrawCount,hn=It?tt.get(It).bytesPerElement:1,Ci=ct.get($).currentProgram.getUniforms();for(let $e=0;$e<ue;$e++)Ci.setValue(T,"_gl_DrawID",$e),oe.render(zt[$e]/hn,Oe[$e])}else if(z.isInstancedMesh)oe.renderInstances(ie,Ae,z.count);else if(Y.isInstancedBufferGeometry){const zt=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Oe=Math.min(Y.instanceCount,zt);oe.renderInstances(ie,Ae,Oe)}else oe.render(ie,Ae)};function re(b,B,Y){b.transparent===!0&&b.side===Te&&b.forceSinglePass===!1?(b.side=Be,b.needsUpdate=!0,un(b,B,Y),b.side=Bn,b.needsUpdate=!0,un(b,B,Y),b.side=Te):un(b,B,Y)}this.compile=function(b,B,Y=null){Y===null&&(Y=b),p=Jt.get(Y),p.init(B),y.push(p),Y.traverseVisible(function(z){z.isLight&&z.layers.test(B.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),b!==Y&&b.traverseVisible(function(z){z.isLight&&z.layers.test(B.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),p.setupLights();const $=new Set;return b.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;const pt=z.material;if(pt)if(Array.isArray(pt))for(let bt=0;bt<pt.length;bt++){const Lt=pt[bt];re(Lt,Y,z),$.add(Lt)}else re(pt,Y,z),$.add(pt)}),p=y.pop(),$},this.compileAsync=function(b,B,Y=null){const $=this.compile(b,B,Y);return new Promise(z=>{function pt(){if($.forEach(function(bt){ct.get(bt).currentProgram.isReady()&&$.delete(bt)}),$.size===0){z(b);return}setTimeout(pt,10)}O.get("KHR_parallel_shader_compile")!==null?pt():setTimeout(pt,10)})};let Ye=null;function Ve(b){Ye&&Ye(b)}function vs(){Cn.stop()}function _s(){Cn.start()}const Cn=new su;Cn.setAnimationLoop(Ve),typeof self<"u"&&Cn.setContext(self),this.setAnimationLoop=function(b){Ye=b,Q.setAnimationLoop(b),b===null?Cn.stop():Cn.start()},Q.addEventListener("sessionstart",vs),Q.addEventListener("sessionend",_s),this.render=function(b,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),Q.enabled===!0&&Q.isPresenting===!0&&(Q.cameraAutoUpdate===!0&&Q.updateCamera(B),B=Q.getCamera()),b.isScene===!0&&b.onBeforeRender(_,b,B,D),p=Jt.get(b,y.length),p.init(B),y.push(p),At.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),J.setFromProjectionMatrix(At),mt=this.localClippingEnabled,ot=dt.init(this.clippingPlanes,mt),m=Et.get(b,w.length),m.init(),w.push(m),Q.enabled===!0&&Q.isPresenting===!0){const pt=_.xr.getDepthSensingMesh();pt!==null&&Jn(pt,B,-1/0,_.sortObjects)}Jn(b,B,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(ut,ft),I=Q.enabled===!1||Q.isPresenting===!1||Q.hasDepthSensing()===!1,I&&Bt.addToRenderList(m,b),this.info.render.frame++,ot===!0&&dt.beginShadows();const Y=p.state.shadowsArray;Pt.render(Y,b,B),ot===!0&&dt.endShadows(),this.info.autoReset===!0&&this.info.reset();const $=m.opaque,z=m.transmissive;if(p.setupLights(),B.isArrayCamera){const pt=B.cameras;if(z.length>0)for(let bt=0,Lt=pt.length;bt<Lt;bt++){const It=pt[bt];Ks($,z,b,It)}I&&Bt.render(b);for(let bt=0,Lt=pt.length;bt<Lt;bt++){const It=pt[bt];xs(m,b,It,It.viewport)}}else z.length>0&&Ks($,z,b,B),I&&Bt.render(b),xs(m,b,B);D!==null&&P===0&&(E.updateMultisampleRenderTarget(D),E.updateRenderTargetMipmap(D)),b.isScene===!0&&b.onAfterRender(_,b,B),ve.resetDefaultState(),S=-1,x=null,y.pop(),y.length>0?(p=y[y.length-1],ot===!0&&dt.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,w.pop(),w.length>0?m=w[w.length-1]:m=null};function Jn(b,B,Y,$){if(b.visible===!1)return;if(b.layers.test(B.layers)){if(b.isGroup)Y=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(B);else if(b.isLight)p.pushLight(b),b.castShadow&&p.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||J.intersectsSprite(b)){$&&ht.setFromMatrixPosition(b.matrixWorld).applyMatrix4(At);const bt=it.update(b),Lt=b.material;Lt.visible&&m.push(b,bt,Lt,Y,ht.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||J.intersectsObject(b))){const bt=it.update(b),Lt=b.material;if($&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),ht.copy(b.boundingSphere.center)):(bt.boundingSphere===null&&bt.computeBoundingSphere(),ht.copy(bt.boundingSphere.center)),ht.applyMatrix4(b.matrixWorld).applyMatrix4(At)),Array.isArray(Lt)){const It=bt.groups;for(let Yt=0,Zt=It.length;Yt<Zt;Yt++){const Ot=It[Yt],ie=Lt[Ot.materialIndex];ie&&ie.visible&&m.push(b,bt,ie,Y,ht.z,Ot)}}else Lt.visible&&m.push(b,bt,Lt,Y,ht.z,null)}}const pt=b.children;for(let bt=0,Lt=pt.length;bt<Lt;bt++)Jn(pt[bt],B,Y,$)}function xs(b,B,Y,$){const z=b.opaque,pt=b.transmissive,bt=b.transparent;p.setupLightsView(Y),ot===!0&&dt.setGlobalState(_.clippingPlanes,Y),$&&K.viewport(L.copy($)),z.length>0&&Ti(z,B,Y),pt.length>0&&Ti(pt,B,Y),bt.length>0&&Ti(bt,B,Y),K.buffers.depth.setTest(!0),K.buffers.depth.setMask(!0),K.buffers.color.setMask(!0),K.setPolygonOffset(!1)}function Ks(b,B,Y,$){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[$.id]===void 0&&(p.state.transmissionRenderTarget[$.id]=new cn(1,1,{generateMipmaps:!0,type:O.has("EXT_color_buffer_half_float")||O.has("EXT_color_buffer_float")?bn:zn,minFilter:fi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:se.workingColorSpace}));const pt=p.state.transmissionRenderTarget[$.id],bt=$.viewport||L;pt.setSize(bt.z*_.transmissionResolutionScale,bt.w*_.transmissionResolutionScale);const Lt=_.getRenderTarget();_.setRenderTarget(pt),_.getClearColor(k),j=_.getClearAlpha(),j<1&&_.setClearColor(16777215,.5),_.clear(),I&&Bt.render(Y);const It=_.toneMapping;_.toneMapping=Kn;const Yt=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),p.setupLightsView($),ot===!0&&dt.setGlobalState(_.clippingPlanes,$),Ti(b,Y,$),E.updateMultisampleRenderTarget(pt),E.updateRenderTargetMipmap(pt),O.has("WEBGL_multisampled_render_to_texture")===!1){let Zt=!1;for(let Ot=0,ie=B.length;Ot<ie;Ot++){const ce=B[Ot],Ae=ce.object,be=ce.geometry,oe=ce.material,zt=ce.group;if(oe.side===Te&&Ae.layers.test($.layers)){const Oe=oe.side;oe.side=Be,oe.needsUpdate=!0,Ei(Ae,Y,$,be,oe,zt),oe.side=Oe,oe.needsUpdate=!0,Zt=!0}}Zt===!0&&(E.updateMultisampleRenderTarget(pt),E.updateRenderTargetMipmap(pt))}_.setRenderTarget(Lt),_.setClearColor(k,j),Yt!==void 0&&($.viewport=Yt),_.toneMapping=It}function Ti(b,B,Y){const $=B.isScene===!0?B.overrideMaterial:null;for(let z=0,pt=b.length;z<pt;z++){const bt=b[z],Lt=bt.object,It=bt.geometry,Yt=$===null?bt.material:$,Zt=bt.group;Lt.layers.test(Y.layers)&&Ei(Lt,B,Y,It,Yt,Zt)}}function Ei(b,B,Y,$,z,pt){b.onBeforeRender(_,B,Y,$,z,pt),b.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),z.onBeforeRender(_,B,Y,$,b,pt),z.transparent===!0&&z.side===Te&&z.forceSinglePass===!1?(z.side=Be,z.needsUpdate=!0,_.renderBufferDirect(Y,B,$,z,b,pt),z.side=Bn,z.needsUpdate=!0,_.renderBufferDirect(Y,B,$,z,b,pt),z.side=Te):_.renderBufferDirect(Y,B,$,z,b,pt),b.onAfterRender(_,B,Y,$,z,pt)}function un(b,B,Y){B.isScene!==!0&&(B=Z);const $=ct.get(b),z=p.state.lights,pt=p.state.shadowsArray,bt=z.state.version,Lt=Ut.getParameters(b,z.state,pt,B,Y),It=Ut.getProgramCacheKey(Lt);let Yt=$.programs;$.environment=b.isMeshStandardMaterial?B.environment:null,$.fog=B.fog,$.envMap=(b.isMeshStandardMaterial?V:M).get(b.envMap||$.environment),$.envMapRotation=$.environment!==null&&b.envMap===null?B.environmentRotation:b.envMapRotation,Yt===void 0&&(b.addEventListener("dispose",Ht),Yt=new Map,$.programs=Yt);let Zt=Yt.get(It);if(Zt!==void 0){if($.currentProgram===Zt&&$.lightsStateVersion===bt)return $s(b,Lt),Zt}else Lt.uniforms=Ut.getUniforms(b),b.onBeforeCompile(Lt,_),Zt=Ut.acquireProgram(Lt,It),Yt.set(It,Zt),$.uniforms=Lt.uniforms;const Ot=$.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Ot.clippingPlanes=dt.uniform),$s(b,Lt),$.needsLights=Rt(b),$.lightsStateVersion=bt,$.needsLights&&(Ot.ambientLightColor.value=z.state.ambient,Ot.lightProbe.value=z.state.probe,Ot.directionalLights.value=z.state.directional,Ot.directionalLightShadows.value=z.state.directionalShadow,Ot.spotLights.value=z.state.spot,Ot.spotLightShadows.value=z.state.spotShadow,Ot.rectAreaLights.value=z.state.rectArea,Ot.ltc_1.value=z.state.rectAreaLTC1,Ot.ltc_2.value=z.state.rectAreaLTC2,Ot.pointLights.value=z.state.point,Ot.pointLightShadows.value=z.state.pointShadow,Ot.hemisphereLights.value=z.state.hemi,Ot.directionalShadowMap.value=z.state.directionalShadowMap,Ot.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Ot.spotShadowMap.value=z.state.spotShadowMap,Ot.spotLightMatrix.value=z.state.spotLightMatrix,Ot.spotLightMap.value=z.state.spotLightMap,Ot.pointShadowMap.value=z.state.pointShadowMap,Ot.pointShadowMatrix.value=z.state.pointShadowMatrix),$.currentProgram=Zt,$.uniformsList=null,Zt}function ys(b){if(b.uniformsList===null){const B=b.currentProgram.getUniforms();b.uniformsList=Or.seqWithValue(B.seq,b.uniforms)}return b.uniformsList}function $s(b,B){const Y=ct.get(b);Y.outputColorSpace=B.outputColorSpace,Y.batching=B.batching,Y.batchingColor=B.batchingColor,Y.instancing=B.instancing,Y.instancingColor=B.instancingColor,Y.instancingMorph=B.instancingMorph,Y.skinning=B.skinning,Y.morphTargets=B.morphTargets,Y.morphNormals=B.morphNormals,Y.morphColors=B.morphColors,Y.morphTargetsCount=B.morphTargetsCount,Y.numClippingPlanes=B.numClippingPlanes,Y.numIntersection=B.numClipIntersection,Y.vertexAlphas=B.vertexAlphas,Y.vertexTangents=B.vertexTangents,Y.toneMapping=B.toneMapping}function Ai(b,B,Y,$,z){B.isScene!==!0&&(B=Z),E.resetTextureUnits();const pt=B.fog,bt=$.isMeshStandardMaterial?B.environment:null,Lt=D===null?_.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:ls,It=($.isMeshStandardMaterial?V:M).get($.envMap||bt),Yt=$.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,Zt=!!Y.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Ot=!!Y.morphAttributes.position,ie=!!Y.morphAttributes.normal,ce=!!Y.morphAttributes.color;let Ae=Kn;$.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(Ae=_.toneMapping);const be=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,oe=be!==void 0?be.length:0,zt=ct.get($),Oe=p.state.lights;if(ot===!0&&(mt===!0||b!==x)){const He=b===x&&$.id===S;dt.setState($,b,He)}let ue=!1;$.version===zt.__version?(zt.needsLights&&zt.lightsStateVersion!==Oe.state.version||zt.outputColorSpace!==Lt||z.isBatchedMesh&&zt.batching===!1||!z.isBatchedMesh&&zt.batching===!0||z.isBatchedMesh&&zt.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&zt.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&zt.instancing===!1||!z.isInstancedMesh&&zt.instancing===!0||z.isSkinnedMesh&&zt.skinning===!1||!z.isSkinnedMesh&&zt.skinning===!0||z.isInstancedMesh&&zt.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&zt.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&zt.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&zt.instancingMorph===!1&&z.morphTexture!==null||zt.envMap!==It||$.fog===!0&&zt.fog!==pt||zt.numClippingPlanes!==void 0&&(zt.numClippingPlanes!==dt.numPlanes||zt.numIntersection!==dt.numIntersection)||zt.vertexAlphas!==Yt||zt.vertexTangents!==Zt||zt.morphTargets!==Ot||zt.morphNormals!==ie||zt.morphColors!==ce||zt.toneMapping!==Ae||zt.morphTargetsCount!==oe)&&(ue=!0):(ue=!0,zt.__version=$.version);let hn=zt.currentProgram;ue===!0&&(hn=un($,B,z));let Ci=!1,$e=!1,Ms=!1;const Me=hn.getUniforms(),sn=zt.uniforms;if(K.useProgram(hn.program)&&(Ci=!0,$e=!0,Ms=!0),$.id!==S&&(S=$.id,$e=!0),Ci||x!==b){K.buffers.depth.getReversed()?(lt.copy(b.projectionMatrix),dh(lt),fh(lt),Me.setValue(T,"projectionMatrix",lt)):Me.setValue(T,"projectionMatrix",b.projectionMatrix),Me.setValue(T,"viewMatrix",b.matrixWorldInverse);const Ze=Me.map.cameraPosition;Ze!==void 0&&Ze.setValue(T,Gt.setFromMatrixPosition(b.matrixWorld)),nt.logarithmicDepthBuffer&&Me.setValue(T,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&Me.setValue(T,"isOrthographic",b.isOrthographicCamera===!0),x!==b&&(x=b,$e=!0,Ms=!0)}if(z.isSkinnedMesh){Me.setOptional(T,z,"bindMatrix"),Me.setOptional(T,z,"bindMatrixInverse");const He=z.skeleton;He&&(He.boneTexture===null&&He.computeBoneTexture(),Me.setValue(T,"boneTexture",He.boneTexture,E))}z.isBatchedMesh&&(Me.setOptional(T,z,"batchingTexture"),Me.setValue(T,"batchingTexture",z._matricesTexture,E),Me.setOptional(T,z,"batchingIdTexture"),Me.setValue(T,"batchingIdTexture",z._indirectTexture,E),Me.setOptional(T,z,"batchingColorTexture"),z._colorsTexture!==null&&Me.setValue(T,"batchingColorTexture",z._colorsTexture,E));const rn=Y.morphAttributes;if((rn.position!==void 0||rn.normal!==void 0||rn.color!==void 0)&&kt.update(z,Y,hn),($e||zt.receiveShadow!==z.receiveShadow)&&(zt.receiveShadow=z.receiveShadow,Me.setValue(T,"receiveShadow",z.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(sn.envMap.value=It,sn.flipEnvMap.value=It.isCubeTexture&&It.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&B.environment!==null&&(sn.envMapIntensity.value=B.environmentIntensity),$e&&(Me.setValue(T,"toneMappingExposure",_.toneMappingExposure),zt.needsLights&&Dt(sn,Ms),pt&&$.fog===!0&&xt.refreshFogUniforms(sn,pt),xt.refreshMaterialUniforms(sn,$,q,et,p.state.transmissionRenderTarget[b.id]),Or.upload(T,ys(zt),sn,E)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Or.upload(T,ys(zt),sn,E),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&Me.setValue(T,"center",z.center),Me.setValue(T,"modelViewMatrix",z.modelViewMatrix),Me.setValue(T,"normalMatrix",z.normalMatrix),Me.setValue(T,"modelMatrix",z.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){const He=$.uniformsGroups;for(let Ze=0,Jr=He.length;Ze<Jr;Ze++){const Qn=He[Ze];N.update(Qn,hn),N.bind(Qn,hn)}}return hn}function Dt(b,B){b.ambientLightColor.needsUpdate=B,b.lightProbe.needsUpdate=B,b.directionalLights.needsUpdate=B,b.directionalLightShadows.needsUpdate=B,b.pointLights.needsUpdate=B,b.pointLightShadows.needsUpdate=B,b.spotLights.needsUpdate=B,b.spotLightShadows.needsUpdate=B,b.rectAreaLights.needsUpdate=B,b.hemisphereLights.needsUpdate=B}function Rt(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(b,B,Y){ct.get(b.texture).__webglTexture=B,ct.get(b.depthTexture).__webglTexture=Y;const $=ct.get(b);$.__hasExternalTextures=!0,$.__autoAllocateDepthBuffer=Y===void 0,$.__autoAllocateDepthBuffer||O.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),$.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(b,B){const Y=ct.get(b);Y.__webglFramebuffer=B,Y.__useDefaultFramebuffer=B===void 0};const Wt=T.createFramebuffer();this.setRenderTarget=function(b,B=0,Y=0){D=b,R=B,P=Y;let $=!0,z=null,pt=!1,bt=!1;if(b){const It=ct.get(b);if(It.__useDefaultFramebuffer!==void 0)K.bindFramebuffer(T.FRAMEBUFFER,null),$=!1;else if(It.__webglFramebuffer===void 0)E.setupRenderTarget(b);else if(It.__hasExternalTextures)E.rebindTextures(b,ct.get(b.texture).__webglTexture,ct.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const Ot=b.depthTexture;if(It.__boundDepthTexture!==Ot){if(Ot!==null&&ct.has(Ot)&&(b.width!==Ot.image.width||b.height!==Ot.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");E.setupDepthRenderbuffer(b)}}const Yt=b.texture;(Yt.isData3DTexture||Yt.isDataArrayTexture||Yt.isCompressedArrayTexture)&&(bt=!0);const Zt=ct.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Zt[B])?z=Zt[B][Y]:z=Zt[B],pt=!0):b.samples>0&&E.useMultisampledRTT(b)===!1?z=ct.get(b).__webglMultisampledFramebuffer:Array.isArray(Zt)?z=Zt[Y]:z=Zt,L.copy(b.viewport),U.copy(b.scissor),F=b.scissorTest}else L.copy(gt).multiplyScalar(q).floor(),U.copy(Nt).multiplyScalar(q).floor(),F=Vt;if(Y!==0&&(z=Wt),K.bindFramebuffer(T.FRAMEBUFFER,z)&&$&&K.drawBuffers(b,z),K.viewport(L),K.scissor(U),K.setScissorTest(F),pt){const It=ct.get(b.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_CUBE_MAP_POSITIVE_X+B,It.__webglTexture,Y)}else if(bt){const It=ct.get(b.texture),Yt=B;T.framebufferTextureLayer(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,It.__webglTexture,Y,Yt)}else if(b!==null&&Y!==0){const It=ct.get(b.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,It.__webglTexture,Y)}S=-1},this.readRenderTargetPixels=function(b,B,Y,$,z,pt,bt){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Lt=ct.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&bt!==void 0&&(Lt=Lt[bt]),Lt){K.bindFramebuffer(T.FRAMEBUFFER,Lt);try{const It=b.texture,Yt=It.format,Zt=It.type;if(!nt.textureFormatReadable(Yt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!nt.textureTypeReadable(Zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=b.width-$&&Y>=0&&Y<=b.height-z&&T.readPixels(B,Y,$,z,jt.convert(Yt),jt.convert(Zt),pt)}finally{const It=D!==null?ct.get(D).__webglFramebuffer:null;K.bindFramebuffer(T.FRAMEBUFFER,It)}}},this.readRenderTargetPixelsAsync=async function(b,B,Y,$,z,pt,bt){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Lt=ct.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&bt!==void 0&&(Lt=Lt[bt]),Lt){const It=b.texture,Yt=It.format,Zt=It.type;if(!nt.textureFormatReadable(Yt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!nt.textureTypeReadable(Zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(B>=0&&B<=b.width-$&&Y>=0&&Y<=b.height-z){K.bindFramebuffer(T.FRAMEBUFFER,Lt);const Ot=T.createBuffer();T.bindBuffer(T.PIXEL_PACK_BUFFER,Ot),T.bufferData(T.PIXEL_PACK_BUFFER,pt.byteLength,T.STREAM_READ),T.readPixels(B,Y,$,z,jt.convert(Yt),jt.convert(Zt),0);const ie=D!==null?ct.get(D).__webglFramebuffer:null;K.bindFramebuffer(T.FRAMEBUFFER,ie);const ce=T.fenceSync(T.SYNC_GPU_COMMANDS_COMPLETE,0);return T.flush(),await hh(T,ce,4),T.bindBuffer(T.PIXEL_PACK_BUFFER,Ot),T.getBufferSubData(T.PIXEL_PACK_BUFFER,0,pt),T.deleteBuffer(Ot),T.deleteSync(ce),pt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(b,B=null,Y=0){b.isTexture!==!0&&(oi("WebGLRenderer: copyFramebufferToTexture function signature has changed."),B=arguments[0]||null,b=arguments[1]);const $=Math.pow(2,-Y),z=Math.floor(b.image.width*$),pt=Math.floor(b.image.height*$),bt=B!==null?B.x:0,Lt=B!==null?B.y:0;E.setTexture2D(b,0),T.copyTexSubImage2D(T.TEXTURE_2D,Y,0,0,bt,Lt,z,pt),K.unbindTexture()};const fe=T.createFramebuffer(),Fe=T.createFramebuffer();this.copyTextureToTexture=function(b,B,Y=null,$=null,z=0,pt=null){b.isTexture!==!0&&(oi("WebGLRenderer: copyTextureToTexture function signature has changed."),$=arguments[0]||null,b=arguments[1],B=arguments[2],pt=arguments[3]||0,Y=null),pt===null&&(z!==0?(oi("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),pt=z,z=0):pt=0);let bt,Lt,It,Yt,Zt,Ot,ie,ce,Ae;const be=b.isCompressedTexture?b.mipmaps[pt]:b.image;if(Y!==null)bt=Y.max.x-Y.min.x,Lt=Y.max.y-Y.min.y,It=Y.isBox3?Y.max.z-Y.min.z:1,Yt=Y.min.x,Zt=Y.min.y,Ot=Y.isBox3?Y.min.z:0;else{const rn=Math.pow(2,-z);bt=Math.floor(be.width*rn),Lt=Math.floor(be.height*rn),b.isDataArrayTexture?It=be.depth:b.isData3DTexture?It=Math.floor(be.depth*rn):It=1,Yt=0,Zt=0,Ot=0}$!==null?(ie=$.x,ce=$.y,Ae=$.z):(ie=0,ce=0,Ae=0);const oe=jt.convert(B.format),zt=jt.convert(B.type);let Oe;B.isData3DTexture?(E.setTexture3D(B,0),Oe=T.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(E.setTexture2DArray(B,0),Oe=T.TEXTURE_2D_ARRAY):(E.setTexture2D(B,0),Oe=T.TEXTURE_2D),T.pixelStorei(T.UNPACK_FLIP_Y_WEBGL,B.flipY),T.pixelStorei(T.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),T.pixelStorei(T.UNPACK_ALIGNMENT,B.unpackAlignment);const ue=T.getParameter(T.UNPACK_ROW_LENGTH),hn=T.getParameter(T.UNPACK_IMAGE_HEIGHT),Ci=T.getParameter(T.UNPACK_SKIP_PIXELS),$e=T.getParameter(T.UNPACK_SKIP_ROWS),Ms=T.getParameter(T.UNPACK_SKIP_IMAGES);T.pixelStorei(T.UNPACK_ROW_LENGTH,be.width),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,be.height),T.pixelStorei(T.UNPACK_SKIP_PIXELS,Yt),T.pixelStorei(T.UNPACK_SKIP_ROWS,Zt),T.pixelStorei(T.UNPACK_SKIP_IMAGES,Ot);const Me=b.isDataArrayTexture||b.isData3DTexture,sn=B.isDataArrayTexture||B.isData3DTexture;if(b.isDepthTexture){const rn=ct.get(b),He=ct.get(B),Ze=ct.get(rn.__renderTarget),Jr=ct.get(He.__renderTarget);K.bindFramebuffer(T.READ_FRAMEBUFFER,Ze.__webglFramebuffer),K.bindFramebuffer(T.DRAW_FRAMEBUFFER,Jr.__webglFramebuffer);for(let Qn=0;Qn<It;Qn++)Me&&(T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,ct.get(b).__webglTexture,z,Ot+Qn),T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,ct.get(B).__webglTexture,pt,Ae+Qn)),T.blitFramebuffer(Yt,Zt,bt,Lt,ie,ce,bt,Lt,T.DEPTH_BUFFER_BIT,T.NEAREST);K.bindFramebuffer(T.READ_FRAMEBUFFER,null),K.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else if(z!==0||b.isRenderTargetTexture||ct.has(b)){const rn=ct.get(b),He=ct.get(B);K.bindFramebuffer(T.READ_FRAMEBUFFER,fe),K.bindFramebuffer(T.DRAW_FRAMEBUFFER,Fe);for(let Ze=0;Ze<It;Ze++)Me?T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,rn.__webglTexture,z,Ot+Ze):T.framebufferTexture2D(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,rn.__webglTexture,z),sn?T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,He.__webglTexture,pt,Ae+Ze):T.framebufferTexture2D(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,He.__webglTexture,pt),z!==0?T.blitFramebuffer(Yt,Zt,bt,Lt,ie,ce,bt,Lt,T.COLOR_BUFFER_BIT,T.NEAREST):sn?T.copyTexSubImage3D(Oe,pt,ie,ce,Ae+Ze,Yt,Zt,bt,Lt):T.copyTexSubImage2D(Oe,pt,ie,ce,Yt,Zt,bt,Lt);K.bindFramebuffer(T.READ_FRAMEBUFFER,null),K.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else sn?b.isDataTexture||b.isData3DTexture?T.texSubImage3D(Oe,pt,ie,ce,Ae,bt,Lt,It,oe,zt,be.data):B.isCompressedArrayTexture?T.compressedTexSubImage3D(Oe,pt,ie,ce,Ae,bt,Lt,It,oe,be.data):T.texSubImage3D(Oe,pt,ie,ce,Ae,bt,Lt,It,oe,zt,be):b.isDataTexture?T.texSubImage2D(T.TEXTURE_2D,pt,ie,ce,bt,Lt,oe,zt,be.data):b.isCompressedTexture?T.compressedTexSubImage2D(T.TEXTURE_2D,pt,ie,ce,be.width,be.height,oe,be.data):T.texSubImage2D(T.TEXTURE_2D,pt,ie,ce,bt,Lt,oe,zt,be);T.pixelStorei(T.UNPACK_ROW_LENGTH,ue),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,hn),T.pixelStorei(T.UNPACK_SKIP_PIXELS,Ci),T.pixelStorei(T.UNPACK_SKIP_ROWS,$e),T.pixelStorei(T.UNPACK_SKIP_IMAGES,Ms),pt===0&&B.generateMipmaps&&T.generateMipmap(Oe),K.unbindTexture()},this.copyTextureToTexture3D=function(b,B,Y=null,$=null,z=0){return b.isTexture!==!0&&(oi("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Y=arguments[0]||null,$=arguments[1]||null,b=arguments[2],B=arguments[3],z=arguments[4]||0),oi('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(b,B,Y,$,z)},this.initRenderTarget=function(b){ct.get(b).__webglFramebuffer===void 0&&E.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?E.setTextureCube(b,0):b.isData3DTexture?E.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?E.setTexture2DArray(b,0):E.setTexture2D(b,0),K.unbindTexture()},this.resetState=function(){R=0,P=0,D=null,K.reset(),ve.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Nn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=se._getDrawingBufferColorSpace(t),e.unpackColorSpace=se._getUnpackColorSpace()}}const oc={type:"change"},Ya={type:"start"},cu={type:"end"},Cr=new Yr,ac=new qn,gg=Math.cos(70*qt.DEG2RAD),Pe=new A,je=2*Math.PI,xe={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Uo=1e-6;class vg extends Ld{constructor(t,e=null){super(t,e),this.state=xe.NONE,this.enabled=!0,this.target=new A,this.cursor=new A,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Qi.ROTATE,MIDDLE:Qi.DOLLY,RIGHT:Qi.PAN},this.touches={ONE:ji.ROTATE,TWO:ji.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new A,this._lastQuaternion=new En,this._lastTargetPosition=new A,this._quat=new En().setFromUnitVectors(t.up,new A(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Ul,this._sphericalDelta=new Ul,this._scale=1,this._panOffset=new A,this._rotateStart=new W,this._rotateEnd=new W,this._rotateDelta=new W,this._panStart=new W,this._panEnd=new W,this._panDelta=new W,this._dollyStart=new W,this._dollyEnd=new W,this._dollyDelta=new W,this._dollyDirection=new A,this._mouse=new W,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=xg.bind(this),this._onPointerDown=_g.bind(this),this._onPointerUp=yg.bind(this),this._onContextMenu=Ag.bind(this),this._onMouseWheel=bg.bind(this),this._onKeyDown=wg.bind(this),this._onTouchStart=Tg.bind(this),this._onTouchMove=Eg.bind(this),this._onMouseDown=Mg.bind(this),this._onMouseMove=Sg.bind(this),this._interceptControlDown=Cg.bind(this),this._interceptControlUp=Rg.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(oc),this.update(),this.state=xe.NONE}update(t=null){const e=this.object.position;Pe.copy(e).sub(this.target),Pe.applyQuaternion(this._quat),this._spherical.setFromVector3(Pe),this.autoRotate&&this.state===xe.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=je:n>Math.PI&&(n-=je),s<-Math.PI?s+=je:s>Math.PI&&(s-=je),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Pe.setFromSpherical(this._spherical),Pe.applyQuaternion(this._quatInverse),e.copy(this.target).add(Pe),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){const a=Pe.length();o=this._clampDistance(a*this._scale);const l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){const a=new A(this._mouse.x,this._mouse.y,0);a.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;const c=new A(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=Pe.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Cr.origin.copy(this.object.position),Cr.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Cr.direction))<gg?this.object.lookAt(this.target):(ac.setFromNormalAndCoplanarPoint(this.object.up,this.target),Cr.intersectPlane(ac,this.target))))}else if(this.object.isOrthographicCamera){const o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Uo||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Uo||this._lastTargetPosition.distanceToSquared(this.target)>Uo?(this.dispatchEvent(oc),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?je/60*this.autoRotateSpeed*t:je/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Pe.setFromMatrixColumn(e,0),Pe.multiplyScalar(-t),this._panOffset.add(Pe)}_panUp(t,e){this.screenSpacePanning===!0?Pe.setFromMatrixColumn(e,1):(Pe.setFromMatrixColumn(e,0),Pe.crossVectors(this.object.up,Pe)),Pe.multiplyScalar(t),this._panOffset.add(Pe)}_pan(t,e){const n=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;Pe.copy(s).sub(this.target);let r=Pe.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(je*this._rotateDelta.x/e.clientHeight),this._rotateUp(je*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(je*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-je*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(je*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-je*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(je*this._rotateDelta.x/e.clientHeight),this._rotateUp(je*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new W,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function _g(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function xg(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function yg(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(cu),this.state=xe.NONE;break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Mg(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Qi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=xe.DOLLY;break;case Qi.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=xe.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=xe.ROTATE}break;case Qi.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=xe.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=xe.PAN}break;default:this.state=xe.NONE}this.state!==xe.NONE&&this.dispatchEvent(Ya)}function Sg(i){switch(this.state){case xe.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case xe.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case xe.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function bg(i){this.enabled===!1||this.enableZoom===!1||this.state!==xe.NONE||(i.preventDefault(),this.dispatchEvent(Ya),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(cu))}function wg(i){this.enabled!==!1&&this._handleKeyDown(i)}function Tg(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case ji.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=xe.TOUCH_ROTATE;break;case ji.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=xe.TOUCH_PAN;break;default:this.state=xe.NONE}break;case 2:switch(this.touches.TWO){case ji.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=xe.TOUCH_DOLLY_PAN;break;case ji.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=xe.TOUCH_DOLLY_ROTATE;break;default:this.state=xe.NONE}break;default:this.state=xe.NONE}this.state!==xe.NONE&&this.dispatchEvent(Ya)}function Eg(i){switch(this._trackPointer(i),this.state){case xe.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case xe.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case xe.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case xe.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=xe.NONE}}function Ag(i){this.enabled!==!1&&i.preventDefault()}function Cg(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Rg(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const uu={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class ps{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Pg=new nu(-1,1,1,-1,0,1);class Lg extends ge{constructor(){super(),this.setAttribute("position",new Xt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Xt([0,2,0,0,2,0],2))}}const Dg=new Lg;class Za{constructor(t){this._mesh=new H(Dg,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Pg)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class hu extends ps{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof we?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Hs.clone(t.uniforms),this.material=new we({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new Za(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class lc extends ps{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class Ig extends ps{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class Ug{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new W);this._width=n.width,this._height=n.height,e=new cn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:bn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new hu(uu),this.copyPass.material.blending=Fn,this.clock=new iu}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let s=0,r=this.passes.length;s<r;s++){const o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}lc!==void 0&&(o instanceof lc?n=!0:o instanceof Ig&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new W);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}const Ng={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class Fg extends ps{constructor(){super();const t=Ng;this.uniforms=Hs.clone(t.uniforms),this.material=new Md({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new Za(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},se.getTransfer(this._outputColorSpace)===pe&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===_c?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===xc?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===yc?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Pa?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Sc?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===bc?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Mc&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class Og extends ps{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new wt}render(t,e,n){const s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}}const Bg={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new wt(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class hs extends ps{constructor(t,e,n,s){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new W(t.x,t.y):new W(256,256),this.clearColor=new wt(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new cn(r,o,{type:bn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){const d=new cn(r,o,{type:bn});d.texture.name="UnrealBloomPass.h"+h,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);const f=new cn(r,o,{type:bn});f.texture.name="UnrealBloomPass.v"+h,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),o=Math.round(o/2)}const a=Bg;this.highPassUniforms=Hs.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new we({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this.getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new W(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new A(1,1,1),new A(1,1,1),new A(1,1,1),new A(1,1,1),new A(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const u=uu;this.copyUniforms=Hs.clone(u.uniforms),this.blendMaterial=new we({uniforms:this.copyUniforms,vertexShader:u.vertexShader,fragmentShader:u.fragmentShader,blending:vn,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new wt,this.oldClearAlpha=1,this.basic=new Tn,this.fsQuad=new Za(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new W(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=hs.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=hs.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=o}getSeparableBlurMaterial(t){const e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new we({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new W(.5,.5)},direction:{value:new W(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(t){return new we({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}hs.BlurDirectionX=new W(1,0);hs.BlurDirectionY=new W(0,1);const an=2.15;function mi(i){return 3.55+Math.sin(i*.08)*1.05}function zg(i){const t=Math.cos(i*.08)*1.05*.08;return Math.atan2(t,1)}const Tt={camera:{fov:40,near:.1,far:120,position:[0,1.78,7.85],target:[0,1.66,.35]},anchors:{totoroPos:[0,0,0],totoroRotY:0,busStopPos:[-2.28,0,.18],busStopRotY:.1,chibiTotoroPos:[-1.92,0,.36],lampPolePos:[-1.52,0,.12],lampBulbPos:[.06,3.46,.18],mossMoundPos:[2.85,0,.02],leftTreePos:[-3.85,0,-1.85],rightTreePos:[2.75,0,-1.8]},colors:{skyTop:"#0d192b",skyMist:"#233b5b",skyBottom:"#0b1422",fog:"#182840",fogDensity:.038,skyLight:"#688cb8",skyAmbient:"#223654",lampWarm:"#ffc85a",totoroFur:"#585049",totoroEyeWhite:"#f5f2e8",totoroPupil:"#141518",umbrellaShaft:"#6e523a",poleBronze:"#38463c",mudWetDark:"#161b22",asphaltDry:"#21232c",asphaltWet:"#14161e",distantTrunk:"#121c2c"},qaViews:{V1:{id:"V1",label:"梦幻柔和 3D 电影主视角（默认）",position:[0,1.78,7.85],target:[0,1.66,.35],fov:40},V2:{id:"V2",label:"大龙猫与半透明雨伞近景特写",position:[.02,1.36,2.55],target:[0,1.28,0],fov:38},V3:{id:"V3",label:"红色稲荷前站牌、小白龙猫与灯柱特写",position:[-1.85,1.02,2.65],target:[-1.92,.88,.25],fov:40},V4:{id:"V4",label:"沿林间公路斜望站台与右侧青苔花丘",position:[3.8,1.65,3.8],target:[-.2,1.25,.2],fov:42},V5:{id:"V5",label:"360° 背面森林环绕检视",position:[-2.6,2.05,-3.75],target:[0,1.15,1.4],fov:44},V6:{id:"V6",label:"高空斜俯瞰弯曲林间公路全景",position:[4.8,4.8,7.2],target:[0,.7,1.4],fov:44}}};function Gg(){return{uTime:{value:0},uSkyLightDir:{value:new A(-.35,.88,.35).normalize()},uLampPos:{value:new A(...Tt.anchors.lampBulbPos)},uLampColor:{value:new wt(Tt.colors.lampWarm)},uLampIntensity:{value:1},uFogColor:{value:new wt(Tt.colors.fog)},uFogDensity:{value:Tt.colors.fogDensity},uWindStrength:{value:1},uBusCabinPos:{value:new A(28,1.75,2)},uBusCabinColor:{value:new wt("#ffaa3c")},uBusCabinIntensity:{value:0},uBusHeadPos:{value:new A(24.8,.9,2)},uBusHeadDir:{value:new A(-1,-.1,0).normalize()},uBusHeadIntensity:{value:0},uBusDoorPos:{value:new A(26,.7,.8)},uBusDoorGlow:{value:0},uClickRipples:{value:[new le(0,0,-99,0),new le(0,0,-99,0),new le(0,0,-99,0),new le(0,0,-99,0)]}}}const Zi=28,Ds=4.65,kg=-32,Vg=.4,du=1.24,cc=new A(-.22,0,.04),uc=-.22,Hg=1/du,hc=new A(.62,.3,.56),dc=-.15,Wg=1/du;function mn(i){const t=qt.clamp(i,0,1);return t*t*t*(t*(t*6-15)+10)}function Rr(i,t,e){const n=Math.PI*2;let s=((t-i+Math.PI)%n+n)%n-Math.PI;return s<-Math.PI&&(s+=n),i+s*qt.clamp(e,0,1)}class Xg{scene;bus;totoro;umbrella;globals;listener;state="idle";stateTime=0;currentBusX=Zi;doorOpenAmount=0;boarded=!1;lastTotoroStepIdx=-1;lastChibiStepIdx=-1;brakeHissed=!1;totoroCurve=null;chibiCurve=null;baseUmbrellaQuat;foldedUmbrellaQuat=new En().setFromEuler(new nn(.26,0,.08));tempQuat=new En;tempPos=new A;tempTan=new A;constructor(t,e,n,s,r,o={}){this.scene=t,this.bus=e,this.totoro=n,this.umbrella=s,this.globals=r,this.listener=o,this.baseUmbrellaQuat=s.root.quaternion.clone(),this.syncBusLightUniforms(!1)}getState(){return this.state}isControllingCharacters(){return this.state==="boarding"||this.state==="door_closing"||this.state==="departing"||this.state==="departed"}isChibiOnGround(){return this.state==="idle"||this.state==="approaching"||this.state==="door_opening"}startArrival(){this.state==="idle"&&(this.currentBusX=Zi,this.doorOpenAmount=0,this.boarded=!1,this.lastTotoroStepIdx=-1,this.lastChibiStepIdx=-1,this.brakeHissed=!1,this.totoroCurve=null,this.chibiCurve=null,this.bus.root.visible=!0,this.bus.setLightsActive(!0),this.bus.setBraking(!1),this.bus.setDoorOpenAmount(0),this.placeBusAlongRoad(Zi,0,0),this.syncBusLightUniforms(!0),this.setState("approaching"))}reset(){this.totoro.root.parent!==this.scene&&this.scene.add(this.totoro.root),this.totoro.chibiGroup.parent!==this.scene&&this.scene.add(this.totoro.chibiGroup),this.totoro.root.position.set(...Tt.anchors.totoroPos),this.totoro.root.rotation.set(0,Tt.anchors.totoroRotY,0),this.totoro.root.scale.setScalar(1),this.totoro.root.visible=!0,this.totoro.chibiGroup.position.set(...Tt.anchors.chibiTotoroPos),this.totoro.chibiGroup.rotation.set(0,.24,0),this.totoro.chibiGroup.scale.setScalar(1),this.totoro.chibiGroup.visible=!0,this.umbrella.canopyGroup.scale.set(1,1,1),this.umbrella.root.scale.set(1,1,1),this.umbrella.root.quaternion.copy(this.baseUmbrellaQuat),this.bus.root.visible=!1,this.bus.bodyGroup.position.set(0,0,0),this.bus.bodyGroup.rotation.set(0,0,0),this.bus.setLightsActive(!1),this.bus.setBraking(!1),this.bus.setDoorOpenAmount(0),this.doorOpenAmount=0,this.currentBusX=Zi,this.boarded=!1,this.lastTotoroStepIdx=-1,this.lastChibiStepIdx=-1,this.brakeHissed=!1,this.totoroCurve=null,this.chibiCurve=null,this.syncBusLightUniforms(!1),this.listener.onBusSoundUpdate?.(!1,Zi,0),this.setState("idle")}jumpToSnapshot(t){this.reset(),this.bus.root.visible=!0,this.bus.setLightsActive(!0),t==="bus_stop"?(this.placeBusAlongRoad(Ds,0,0),this.bus.setBraking(!0),this.doorOpenAmount=1,this.bus.setDoorOpenAmount(1),this.syncBusLightUniforms(!0),this.setState("door_opening"),this.stateTime=.9):t==="bus_board"?(this.placeBusAlongRoad(Ds,0,0),this.bus.setBraking(!0),this.doorOpenAmount=1,this.bus.setDoorOpenAmount(1),this.syncBusLightUniforms(!0),this.buildBoardingCurves(),this.setState("boarding"),this.applyBoardingPose(.5)):t==="bus_depart"&&(this.placeBusAlongRoad(Ds,0,0),this.attachCharactersToBus(),this.doorOpenAmount=0,this.bus.setDoorOpenAmount(0),this.bus.setBraking(!1),this.setState("departing"),this.placeBusAlongRoad(-.5,0,0),this.syncBusLightUniforms(!0))}setState(t){this.state=t,this.stateTime=0,this.listener.onStateChange?.(t)}syncBusLightUniforms(t){if(!t||!this.bus.root.visible){this.globals.uBusCabinIntensity.value=0,this.globals.uBusHeadIntensity.value=0,this.globals.uBusDoorGlow.value=0;return}this.bus.root.updateMatrixWorld(!0),this.globals.uBusCabinPos.value.set(-.25,1.78,0).applyMatrix4(this.bus.root.matrixWorld),this.globals.uBusCabinIntensity.value=1+this.doorOpenAmount*.22,this.globals.uBusHeadPos.value.set(-3.22,.86,0).applyMatrix4(this.bus.root.matrixWorld),this.globals.uBusHeadDir.value.set(-1,-.09,0).transformDirection(this.bus.root.matrixWorld).normalize(),this.globals.uBusHeadIntensity.value=.88,this.globals.uBusDoorPos.value.set(-2.05,.72,-1.26).applyMatrix4(this.bus.root.matrixWorld),this.globals.uBusDoorGlow.value=this.doorOpenAmount*.92}placeBusAlongRoad(t,e,n){const s=this.currentBusX;this.currentBusX=t;const r=mi(t),o=zg(t);this.bus.root.position.set(t,0,r-.85),this.bus.root.rotation.set(0,-o,0),this.bus.bodyGroup.position.y=n,this.bus.bodyGroup.rotation.z=e;const l=-(t-s)/Vg;for(const c of this.bus.wheels)c.rotation.z+=l;this.bus.root.updateMatrixWorld(!0),this.syncBusLightUniforms(!0)}buildBoardingCurves(){this.bus.root.updateMatrixWorld(!0);const t=this.bus.root.matrixWorld,e=(r,o,a)=>new A(r,o,a).applyMatrix4(t),n=this.bus.passengerAnchor.localToWorld(cc.clone()),s=this.bus.passengerAnchor.localToWorld(hc.clone());this.totoroCurve=new tn([new A(...Tt.anchors.totoroPos),new A(1.1,0,.45),e(-2.02,0,-1.95),e(-2.02,.28,-.95),e(-1.85,.48,-.05),e(-1.15,.48,.08),n],!1,"centripetal",.5),this.chibiCurve=new tn([new A(...Tt.anchors.chibiTotoroPos),new A(-.35,0,.65),e(-2.05,0,-1.92),e(-2.02,.28,-.92),e(-1.32,.52,.14),s],!1,"centripetal",.5)}attachCharactersToBus(){this.boarded||(this.boarded=!0,this.bus.passengerAnchor.add(this.totoro.root),this.totoro.root.position.copy(cc),this.totoro.root.rotation.set(0,uc,0),this.totoro.root.scale.setScalar(Hg),this.umbrella.canopyGroup.scale.set(.14,.92,.14),this.umbrella.root.scale.set(.76,.66,.76),this.umbrella.root.quaternion.copy(this.foldedUmbrellaQuat),this.bus.passengerAnchor.add(this.totoro.chibiGroup),this.totoro.chibiGroup.position.copy(hc),this.totoro.chibiGroup.rotation.set(0,dc,0),this.totoro.chibiGroup.scale.setScalar(Wg))}applyBoardingPose(t){(!this.totoroCurve||!this.chibiCurve)&&this.buildBoardingCurves();const e=this.totoroCurve,n=this.chibiCurve,s=this.bus.root.rotation.y,r=mn(t/.32),o=qt.lerp(1,.14,r);if(this.umbrella.canopyGroup.scale.set(o,qt.lerp(1,.92,r),o),this.umbrella.root.scale.set(qt.lerp(1,.76,r),qt.lerp(1,.66,r),qt.lerp(1,.76,r)),this.tempQuat.copy(this.baseUmbrellaQuat).slerp(this.foldedUmbrellaQuat,r),this.umbrella.root.quaternion.copy(this.tempQuat),t>=.995){this.attachCharactersToBus();return}const a=qt.clamp((t-.06)/.88,0,1),l=mn(a);e.getPointAt(l,this.tempPos),e.getTangentAt(l,this.tempTan);const c=Math.pow(Math.sin(a*Math.PI),.75),u=a*Math.PI*9,h=(.5-.5*Math.cos(u*2))*.044*c,d=Math.sin(u)*.042*c,f=Math.sin(qt.clamp((l-.44)/.24,0,1)*Math.PI)*.085,g=Math.atan2(this.tempTan.x,this.tempTan.z),v=Tt.anchors.totoroRotY,m=s+uc;let p=g;a<.16?p=Rr(v,g,mn(a/.16)):a>.74&&(p=Rr(g,m,mn((a-.74)/.26))),this.totoro.root.position.set(this.tempPos.x,this.tempPos.y+h,this.tempPos.z),this.totoro.root.rotation.set(.028*c+f,p,d),this.totoro.root.scale.setScalar(1);const w=qt.clamp((t-.14)/.82,0,1),y=mn(w);n.getPointAt(y,this.tempPos),n.getTangentAt(y,this.tempTan);const _=Math.pow(Math.sin(w*Math.PI),.68),C=Math.sin(w*Math.PI*6),R=C*C*.19*_,P=Math.atan2(this.tempTan.x,this.tempTan.z),D=s+dc;let S=P;w<.14?S=Rr(.24,P,mn(w/.14)):w>.74&&(S=Rr(P,D,mn((w-.74)/.26))),this.totoro.chibiGroup.position.set(this.tempPos.x,this.tempPos.y+R,this.tempPos.z),this.totoro.chibiGroup.rotation.set(.06*_,S,Math.cos(w*Math.PI*6)*.07*_),this.totoro.chibiGroup.scale.setScalar(1)}update(t){if(this.state==="idle"||this.state==="departed"){this.listener.onBusSoundUpdate?.(!1,this.currentBusX,0);return}if(this.stateTime+=t,this.state==="approaching"){const n=Math.min(this.stateTime/4.6,1),s=1-Math.pow(1-n,3.2),r=qt.lerp(Zi,Ds,s),o=n>.65;this.bus.setBraking(o),n>.86&&!this.brakeHissed&&(this.brakeHissed=!0,this.listener.onBusBrakeOrDoor?.("brake"));const a=n>.74?-Math.sin(mn((n-.74)/.26)*Math.PI)*.02:0,l=Math.sin(this.stateTime*7)*.006*(1-n);this.placeBusAlongRoad(r,a,l);const c=Math.pow(1-n,2.2);this.listener.onBusSoundUpdate?.(!0,r,c),n>=1&&(this.bus.bodyGroup.position.y=0,this.bus.bodyGroup.rotation.z=0,this.listener.onBusBrakeOrDoor?.("door_open"),this.setState("door_opening"))}else if(this.state==="door_opening"){const n=Math.min(this.stateTime/.9,1);this.doorOpenAmount=mn(n),this.bus.setDoorOpenAmount(this.doorOpenAmount),this.syncBusLightUniforms(!0),this.listener.onBusSoundUpdate?.(!0,this.currentBusX,0),n>=1&&(this.lastTotoroStepIdx=-1,this.lastChibiStepIdx=-1,this.buildBoardingCurves(),this.setState("boarding"))}else if(this.state==="boarding"){const n=Math.min(this.stateTime/5.2,1);this.bus.root.updateMatrixWorld(!0),this.applyBoardingPose(n);const s=qt.clamp((n-.06)/.88,0,1);if(s>.02&&s<.96){const a=Math.floor(s*9);a>this.lastTotoroStepIdx&&(this.lastTotoroStepIdx=a,this.listener.onTotoroStep?.(s>=.45))}const r=qt.clamp((n-.14)/.82,0,1);if(r>.03&&r<.95){const a=Math.floor(r*6);a>this.lastChibiStepIdx&&(this.lastChibiStepIdx=a,this.listener.onChibiStep?.(r>=.5))}const o=Math.sin(qt.clamp((n-.42)/.25,0,1)*Math.PI)*-.024;this.bus.bodyGroup.position.y=o,this.syncBusLightUniforms(!0),this.listener.onBusSoundUpdate?.(!0,this.currentBusX,0),n>=1&&(this.bus.bodyGroup.position.y=0,this.attachCharactersToBus(),this.listener.onBusBrakeOrDoor?.("door_close"),this.setState("door_closing"))}else if(this.state==="door_closing"){const n=Math.min(this.stateTime/.85,1);this.doorOpenAmount=1-mn(n),this.bus.setDoorOpenAmount(this.doorOpenAmount),this.syncBusLightUniforms(!0),this.listener.onBusSoundUpdate?.(!0,this.currentBusX,0),n>=1&&(this.bus.setBraking(!1),this.setState("departing"))}else if(this.state==="departing"){const n=Math.min(this.stateTime/5.8,1),s=Math.pow(n,2.25),r=qt.lerp(Ds,kg,s),o=n<.26?Math.sin(mn(n/.26)*Math.PI)*.015:0,a=Math.sin(this.stateTime*6.5)*.006*Math.min(n*3,1);this.placeBusAlongRoad(r,o,a);const l=Math.min(1,Math.pow(n,1.25)*1.15);this.listener.onBusSoundUpdate?.(!0,r,l),n>=1&&(this.bus.root.visible=!1,this.bus.setLightsActive(!1),this.syncBusLightUniforms(!1),this.listener.onBusSoundUpdate?.(!1,r,0),this.setState("departed"))}}}const qg=new wt("#fff9dc"),Yg=new wt("#474c52"),Zg=new wt("#ffe39a"),jg=new wt("#2d3338");function No(i){const t=qt.clamp(i,0,1);return t*t*(3-2*t)}class Kg{totoro;umbrella;lamp;busStop;globals;baseUmbrellaAnchorY;baseUmbrellaQuat;tempEuler=new nn;tempQuat=new En;nextBlinkTime=3.2;blinkTimer=-1;nextEarTime=4.8;earTimer=-1;activeEar="left";shakeTimer=-1;chibiHopTimer=-1;propSwapTimer=-1;totoroHopTimer=-1;grinPreview=-1;hopPreviewY=0;lampOn=!0;lampLevel=1;signAngleZ=0;signVelZ=0;signAngleX=0;signVelX=0;signSwayDir=1;constructor(t,e,n,s,r){this.totoro=t,this.umbrella=e,this.lamp=n,this.busStop=s,this.globals=r,this.baseUmbrellaAnchorY=t.umbrellaAnchor.position.y,this.baseUmbrellaQuat=e.root.quaternion.clone()}triggerUmbrellaShake(){this.shakeTimer=0}triggerChibiHop(){this.chibiHopTimer=0}triggerPropSwap(){this.propSwapTimer=0,this.shakeTimer=0}triggerTotoroHopAndGrin(){this.totoroHopTimer=0,this.shakeTimer=0}setTotoroGrinPreview(t,e=0){this.grinPreview=t,this.hopPreviewY=e,this.totoroHopTimer=-1,this.totoro.grinMaterial.uniforms.uGrinOpen.value=Math.max(0,t),this.totoro.root.position.y=e}isLampOn(){return this.lampOn}toggleLamp(){return this.lampOn=!this.lampOn,this.lampOn}setLampOn(t,e=!1){this.lampOn=t,e&&(this.lampLevel=t?1:0)}triggerSignSway(t=1){this.signSwayDir=-this.signSwayDir,this.signVelZ=qt.clamp(this.signVelZ+this.signSwayDir*3.15*t,-4.2,4.2),this.signVelX=qt.clamp(this.signVelX+(this.signSwayDir>0?1.05:-.82)*t,-1.8,1.8)}setSignSwayPreview(t,e=.04){this.signAngleZ=t,this.signAngleX=e,this.signVelZ=0,this.signVelX=0,this.busStop.swayPivot.rotation.set(this.signAngleX,0,this.signAngleZ)}getSignAngle(){return this.signAngleZ}update(t,e,n=!1,s=!1){this.globals.uTime.value=t;const r=Math.sin(t*(Math.PI*2/3.8)),o=1+r*.011,a=1-r*.007;if(this.totoro.umbrellaAnchor.position.y=this.baseUmbrellaAnchorY+r*.008,this.totoro.headLeafPivot.rotation.z=-.02+Math.sin(t*2.1)*.032,this.totoro.headLeafPivot.rotation.x=.2+Math.cos(t*1.7)*.022,!n){const y=this.lampOn?1:0,_=this.lampOn?11:7.5;this.lampLevel+=(y-this.lampLevel)*(1-Math.exp(-_*e)),Math.abs(y-this.lampLevel)<.002&&(this.lampLevel=y)}const c=(1+Math.sin(t*3.7)*.018+Math.sin(t*11.3)*.009+Math.cos(t*23)*.004)*this.lampLevel;if(this.globals.uLampIntensity.value=c,this.lamp.spotLight.intensity=20*c,this.lamp.fillPointLight.intensity=7.8*c,this.lamp.haloSprite.material.opacity=.46*c,this.lamp.bulbMaterial.uniforms.uEmissiveIntensity.value=2.35*c,this.lamp.bulbMaterial.uniforms.uBaseColor.value.copy(Yg).lerp(qg,this.lampLevel),this.lamp.hoodInnerMat.uniforms.uEmissiveIntensity.value=1.05*c,this.lamp.hoodInnerMat.uniforms.uBaseColor.value.copy(jg).lerp(Zg,this.lampLevel),n)this.busStop.swayPivot.rotation.set(this.signAngleX,0,this.signAngleZ);else{const y=Math.min(e,.04),_=-28*this.signAngleZ-1.85*this.signVelZ;this.signVelZ+=_*y,this.signAngleZ+=this.signVelZ*y;const C=-36*this.signAngleX-2.35*this.signVelX;this.signVelX+=C*y,this.signAngleX+=this.signVelX*y;const R=Math.sin(t*1.55)*.0035;this.busStop.swayPivot.rotation.set(this.signAngleX,0,this.signAngleZ+R)}if(n){this.totoro.breathGroup.scale.set(o,a,o),this.totoro.leftEyelid.rotation.x=-1.48,this.totoro.rightEyelid.rotation.x=-1.48,this.totoro.leftEarPivot.rotation.set(-.04,.06,.08),this.totoro.rightEarPivot.rotation.set(-.04,-.06,-.08),this.totoro.grinMaterial.uniforms.uGrinOpen.value=this.grinPreview>=0?this.grinPreview:0,s||(this.totoro.root.position.y=this.grinPreview>=0?this.hopPreviewY:0,this.umbrella.root.quaternion.copy(this.baseUmbrellaQuat),this.totoro.chibiGroup.position.y=0,this.totoro.chibiGroup.rotation.y=.24);return}let u=1,h=1,d=0,f=0;if(s)this.totoroHopTimer=-1,this.totoro.grinMaterial.uniforms.uGrinOpen.value=0;else if(this.totoroHopTimer>=0){this.totoroHopTimer+=e;const y=1.95;if(this.totoroHopTimer>=y)this.totoroHopTimer=-1,this.totoro.root.position.y=0,this.totoro.root.rotation.z=0;else{const _=this.totoroHopTimer;if(_<.14){const C=No(_/.14);this.totoro.root.position.y=0,this.totoro.root.rotation.z=0,u=1+.065*C,h=1-.085*C,d=qt.lerp(0,.55,C)}else if(_<.7){const C=(_-.14)/.56,R=Math.sin(C*Math.PI);this.totoro.root.position.y=R*.36,this.totoro.root.rotation.z=Math.sin(C*Math.PI*2)*.042,u=1-.042*R,h=1+.062*R,d=qt.lerp(.55,1,No(C/.24)),f=R*.15}else if(_<1.56){const C=(_-.7)/.86,R=Math.exp(-C*5.6)*Math.sin(C*Math.PI*2.2);this.totoro.root.position.y=0,this.totoro.root.rotation.z=0,u=1+R*.075,h=1-R*.085,d=1,f=Math.max(0,R)*.1}else{const C=No((_-1.56)/(y-1.56));this.totoro.root.position.y=0,this.totoro.root.rotation.z=0,d=1-C}}this.totoro.grinMaterial.uniforms.uGrinOpen.value=d}else this.totoro.root.position.y=0,this.totoro.root.rotation.z=0,this.totoro.grinMaterial.uniforms.uGrinOpen.value=0;this.totoro.breathGroup.scale.set(o*u,a*h,o*u),this.blinkTimer<0&&t>=this.nextBlinkTime&&d<.05&&(this.blinkTimer=0,this.nextBlinkTime=t+4.5+(Math.sin(t*12.7)+1)*.5*4);let g=-1.48;if(this.blinkTimer>=0){this.blinkTimer+=e;const y=.22;if(this.blinkTimer>=y)this.blinkTimer=-1;else{const _=Math.sin(this.blinkTimer/y*Math.PI);g=qt.lerp(-1.48,.16,_)}}d>.1&&(g=-1.48),this.totoro.leftEyelid.rotation.x=g,this.totoro.rightEyelid.rotation.x=g,this.earTimer<0&&t>=this.nextEarTime&&(this.earTimer=0,this.activeEar=this.activeEar==="left"?"right":"left",this.nextEarTime=t+6+(Math.cos(t*9.3)+1)*.5*5);let v=f,m=-f;if(this.earTimer>=0){this.earTimer+=e;const y=.55;if(this.earTimer>=y)this.earTimer=-1;else{const _=Math.sin(this.earTimer/y*Math.PI),C=Math.sin(this.earTimer*28)*.11*_;this.activeEar==="left"?v+=C:m+=C}}let p=0,w=0;if(this.shakeTimer>=0){this.shakeTimer+=e;const y=.85;if(this.shakeTimer>=y)this.shakeTimer=-1;else{const _=this.shakeTimer/y,C=Math.sin(_*Math.PI)*(1-_*.35);p=Math.sin(this.shakeTimer*22)*.16*C,w=Math.cos(this.shakeTimer*18)*.08*C,v+=Math.sin(this.shakeTimer*24)*.1*C,m-=Math.sin(this.shakeTimer*24)*.1*C}}if(this.totoro.leftEarPivot.rotation.set(-.04,.06,.08+v),this.totoro.rightEarPivot.rotation.set(-.04,-.06,-.08+m),!s){if(this.tempEuler.set(w,0,p),this.tempQuat.setFromEuler(this.tempEuler),this.umbrella.root.quaternion.copy(this.baseUmbrellaQuat).multiply(this.tempQuat),this.propSwapTimer>=0){this.propSwapTimer+=e;const y=.42;if(this.propSwapTimer>=y)this.propSwapTimer=-1,this.umbrella.canopyGroup.scale.set(1,1,1);else{const _=this.propSwapTimer/y,C=1-Math.exp(-_*8.5)*Math.cos(_*Math.PI*3)*.42;this.umbrella.canopyGroup.scale.set(C,.85+.15*C,C)}}if(this.chibiHopTimer>=0){this.chibiHopTimer+=e;const y=.72;if(this.chibiHopTimer>=y)this.chibiHopTimer=-1,this.totoro.chibiGroup.position.y=0,this.totoro.chibiGroup.rotation.y=.24;else{const _=this.chibiHopTimer/y;this.totoro.chibiGroup.position.y=Math.sin(_*Math.PI)*.26,this.totoro.chibiGroup.rotation.y=.24+_*Math.PI*2}}else this.totoro.chibiGroup.position.y=Math.max(0,Math.sin(t*2.2)*.005),this.totoro.chibiGroup.rotation.y=.24+Math.sin(t*1.4)*.04}}}function Ft(i,t={}){const e=new wt(t.color??"#ffffff"),n=new wt(t.shadowColor??"#1b283f"),s=new wt(t.emissiveColor??"#000000"),r=t.shadowMultiply??[.46,.5,.62],o={uTime:i.uTime,uSkyLightDir:i.uSkyLightDir,uLampPos:i.uLampPos,uLampColor:i.uLampColor,uLampIntensity:i.uLampIntensity,uFogColor:i.uFogColor,uFogDensity:i.uFogDensity,uWindStrength:i.uWindStrength,uBusCabinPos:i.uBusCabinPos,uBusCabinColor:i.uBusCabinColor,uBusCabinIntensity:i.uBusCabinIntensity,uBusHeadPos:i.uBusHeadPos,uBusHeadDir:i.uBusHeadDir,uBusHeadIntensity:i.uBusHeadIntensity,uBusDoorPos:i.uBusDoorPos,uBusDoorGlow:i.uBusDoorGlow,uBaseColor:{value:e},uShadowTint:{value:n},uShadowMultiply:{value:new A(...r)},uEmissive:{value:s},uEmissiveIntensity:{value:t.emissiveIntensity??0},uHasMap:{value:t.map?1:0},uMap:{value:t.map??null},uHasAlphaMap:{value:t.alphaMap?1:0},uAlphaMap:{value:t.alphaMap??null},uAlphaTest:{value:t.alphaTest??0},uOpacity:{value:t.opacity??1},uWarmRimStrength:{value:t.warmRimStrength??.35},uLampInfluence:{value:t.lampInfluence??1},uSkyStrength:{value:t.skyStrength??.85},uWetSpecular:{value:t.wetSpecular??.06},uVelvetFuzz:{value:t.velvetFuzz??0},uTranslucentGlow:{value:t.translucentGlow??0},uUmbrellaOcclude:{value:t.umbrellaOcclude??0},uUmbrellaRange:{value:new W(t.umbrellaOccludeRange?.[0]??1.25,t.umbrellaOccludeRange?.[1]??2.35)},uWindSway:{value:t.windSway??0},uGrainStrength:{value:t.grainStrength??.015},uSoftFlat:{value:t.softFlat?1:0},uSculpt3D:{value:t.sculpt3D??0},uFurBump:{value:t.furBump??0},uSkyColor:{value:new wt(Tt.colors.skyLight)},uAmbientColor:{value:new wt(Tt.colors.skyAmbient)}};return new we({uniforms:o,side:t.side??Bn,transparent:t.transparent??!1,depthWrite:!(t.transparent??!1)||(t.alphaTest??0)>0,vertexShader:`
      uniform float uTime;
      uniform float uWindSway;
      uniform float uWindStrength;

      varying vec2 vUv;
      varying vec3 vWorldPos;
      varying vec3 vWorldNormal;
      varying vec3 vInstanceColor;

      void main() {
        vUv = uv;
        vec3 pos = position;
        vec3 norm = normal;

        #ifdef USE_INSTANCING_COLOR
          vInstanceColor = instanceColor;
        #else
          vInstanceColor = vec3(1.0);
        #endif

        mat4 modelMat = modelMatrix;
        #ifdef USE_INSTANCING
          modelMat = modelMatrix * instanceMatrix;
        #endif

        vec4 worldPos = modelMat * vec4(pos, 1.0);

        if (uWindSway > 0.001) {
          float swayFactor = clamp(uv.y, 0.0, 1.0);
          float phase = worldPos.x * 1.9 + worldPos.z * 1.4 + worldPos.y * 0.7;
          float wave = sin(uTime * 1.45 + phase) * 0.65 + sin(uTime * 2.7 + phase * 1.7) * 0.35;
          worldPos.x += wave * uWindSway * uWindStrength * swayFactor * swayFactor;
          worldPos.z += cos(uTime * 1.2 + phase) * 0.5 * uWindSway * uWindStrength * swayFactor * swayFactor;
        }

        vWorldPos = worldPos.xyz;
        vWorldNormal = normalize(mat3(modelMat) * norm);
        gl_Position = projectionMatrix * viewMatrix * worldPos;
      }
    `,fragmentShader:`
      uniform vec3 uSkyLightDir;
      uniform vec3 uLampPos;
      uniform vec3 uLampColor;
      uniform float uLampIntensity;
      uniform vec3 uFogColor;
      uniform float uFogDensity;
      uniform vec3 uBusCabinPos;
      uniform vec3 uBusCabinColor;
      uniform float uBusCabinIntensity;
      uniform vec3 uBusHeadPos;
      uniform vec3 uBusHeadDir;
      uniform float uBusHeadIntensity;
      uniform vec3 uBusDoorPos;
      uniform float uBusDoorGlow;

      uniform vec3 uBaseColor;
      uniform vec3 uShadowTint;
      uniform vec3 uShadowMultiply;
      uniform vec3 uEmissive;
      uniform float uEmissiveIntensity;
      uniform float uHasMap;
      uniform sampler2D uMap;
      uniform float uHasAlphaMap;
      uniform sampler2D uAlphaMap;
      uniform float uAlphaTest;
      uniform float uOpacity;
      uniform float uWarmRimStrength;
      uniform float uLampInfluence;
      uniform float uSkyStrength;
      uniform float uWetSpecular;
      uniform float uVelvetFuzz;
      uniform float uTranslucentGlow;
      uniform float uUmbrellaOcclude;
      uniform vec2 uUmbrellaRange;
      uniform float uGrainStrength;
      uniform float uSoftFlat;
      uniform float uSculpt3D;
      uniform float uFurBump;
      uniform vec3 uSkyColor;
      uniform vec3 uAmbientColor;

      varying vec2 vUv;
      varying vec3 vWorldPos;
      varying vec3 vWorldNormal;
      varying vec3 vInstanceColor;

      float hash21(vec2 p) {
        p = fract(p * vec2(123.34, 456.21));
        p += dot(p, p + 45.32);
        return fract(p.x * p.y);
      }

      // 丝滑柔和 Half-Lambert 包裹光，彻底告别粗糙生硬色块台阶
      float softWrap(float ndl) {
        float halfLambert = ndl * 0.5 + 0.5;
        return smoothstep(0.06, 0.96, halfLambert);
      }

      void main() {
        vec4 texSample = vec4(1.0);
        if (uHasMap > 0.5) {
          texSample = texture2D(uMap, vUv);
        }

        float alpha = texSample.a * uOpacity;
        if (uHasAlphaMap > 0.5) {
          alpha *= texture2D(uAlphaMap, vUv).r;
        }
        if (alpha < uAlphaTest) {
          discard;
        }

        vec3 albedo = uBaseColor * texSample.rgb * vInstanceColor;

        vec3 N = normalize(vWorldNormal);
        if (!gl_FrontFacing) {
          N = -N;
        }
        vec3 V = normalize(cameraPosition - vWorldPos);

        // 0. 极细腻天鹅绒微绒毛法线扰动（高频各向同性柔绒质感，彻底杜绝低频条纹波浪）
        if (uFurBump > 0.001) {
          vec2 fSeed = vUv * vec2(420.0, 260.0);
          float hA = hash21(floor(fSeed)) - 0.5;
          float hB = hash21(floor(fSeed + vec2(17.3, 31.7))) - 0.5;
          float hC = hash21(floor(fSeed + vec2(53.1, 11.9))) - 0.5;
          vec3 bumpVec = vec3(hA, hB * 0.45, hC);
          N = normalize(N + bumpVec * (uFurBump * 0.038));
        }

        float fineGrain = hash21(gl_FragCoord.xy * 0.55) - 0.5;
        float brushMod = 1.0 + fineGrain * uGrainStrength;

        // 1. 深靛蓝暮夜柔和天光漫反射（开启 sculpt3D 时具备真实 3D 曲面明暗交界与顶部/底部立体梯度）
        float skyNdl = dot(N, normalize(uSkyLightDir));
        float softSky = mix(softWrap(skyNdl), 0.80 + 0.20 * clamp(skyNdl, -0.3, 1.0), uSoftFlat);
        float sculptSky = pow(clamp(skyNdl * 0.52 + 0.48, 0.0, 1.0), 1.65);
        // 真实 3D 球面体量：正对视线与上方受光丰满、两侧曲面与下腹自然转入柔和深影
        float ndv = clamp(dot(N, V), 0.0, 1.0);
        float domeForm = mix(0.62, 1.06, pow(ndv, 0.58));
        float verticalWeight = mix(0.54, 1.08, smoothstep(-0.68, 0.62, N.y));
        float skyFactor = mix(softSky, clamp(sculptSky * 0.72 + 0.28 * smoothstep(-0.35, 0.85, N.y), 0.0, 1.0), uSculpt3D);

        if (uUmbrellaOcclude > 0.001) {
          float hNorm = smoothstep(uUmbrellaRange.x, uUmbrellaRange.y, vWorldPos.y);
          float topFacing = smoothstep(-0.1, 0.85, N.y);
          float occ = 1.0 - uUmbrellaOcclude * hNorm * mix(0.28, 0.58, topFacing);
          skyFactor *= occ;
        }

        vec3 coolShadow = albedo * uShadowMultiply;
        vec3 coolLit = albedo * mix(vec3(0.48, 0.58, 0.75), uSkyColor * (0.94 * uSkyStrength), 0.54);
        vec3 color = mix(coolShadow, coolLit, skyFactor);
        if (uSculpt3D > 0.001) {
          color *= mix(1.0, domeForm * verticalWeight, uSculpt3D * 0.72);
        }

        // 2. 头顶正上方暖金路灯关键光（宽幅温馨光域，覆盖龙猫、红色站牌、小白龙猫与周边灌木）
        vec3 toLamp = uLampPos - vWorldPos;
        float dist = length(toLamp);
        vec3 L = toLamp / max(dist, 0.001);

        // 略微向站牌与前景柔和扩散，让红色站牌与周围草木都被暖光温柔照亮
        vec3 lampDir = normalize(vec3(-0.14, -0.95, 0.26));
        float spotCos = dot(-L, lampDir);
        float spotCone = smoothstep(-0.22, 0.56, spotCos);
        float radialAtten = 1.0 / (1.0 + 0.072 * dist + 0.018 * dist * dist);
        float lampAtten = radialAtten * mix(0.38, 1.0, spotCone) * uLampIntensity * uLampInfluence;

        float lampNdl = dot(N, L);
        float baseLampWrap = mix(
          pow(clamp(lampNdl * 0.52 + 0.48, 0.0, 1.0), 1.25),
          smoothstep(-0.28, 0.62, lampNdl),
          uSoftFlat
        );
        // 真实 3D 方向受光：头顶、颧骨、肩背与凸起肚面上沿明朗，侧面与下腹平滑过渡至柔和阴影
        float sculptLampWrap = pow(clamp(lampNdl * 0.56 + 0.44, 0.0, 1.0), 2.0) * mix(0.68, 1.18, pow(ndv, 0.45));
        float lampWrap = mix(baseLampWrap, sculptLampWrap, uSculpt3D);

        vec3 warmDiffuse = albedo * uLampColor * lampWrap * lampAtten * mix(1.36, 1.44, uSculpt3D);
        color += warmDiffuse;

        // 2a. 3D 立体天鹅绒柔和光泽高光（沿头顶/肚面/脸颊弧面产生丝绒漫反射体积感）
        if (uSculpt3D > 0.001) {
          vec3 H_key = normalize(L + V);
          float softSheen = pow(max(dot(N, H_key), 0.0), 8.5) * lampAtten * smoothstep(-0.1, 0.65, lampNdl);
          color += mix(albedo, vec3(1.0), 0.35) * uLampColor * (softSheen * 0.24 * uSculpt3D);

          // 背光侧柔冷月光轮廓边光（增强 3D 前后空间分离度）
          float coolRim = pow(1.0 - ndv, 2.75) * smoothstep(-0.4, 0.6, N.y) * smoothstep(0.45, -0.35, dot(N, L));
          color += uSkyColor * (coolRim * 0.36 * uSculpt3D);
        }

        // 2b. 水洼柔和暖光反照（照亮龙猫圆肚底部、雨伞内侧与站牌，增强温馨包裹感）
        float puddleProx = exp(-dot(vWorldPos.xz - vec2(0.0, 0.95), vWorldPos.xz - vec2(0.0, 0.95)) * 0.16);
        float upBounce = smoothstep(0.35, -0.75, N.y) * smoothstep(3.2, 0.15, vWorldPos.y);
        color += albedo * uLampColor * (puddleProx * upBounce * 0.30 * uLampIntensity * uLampInfluence);

        // 2c. 昭和班车车厢温馨暖光（浓郁琥珀蜂蜜金光，温柔包裹车厢内饰、乘车龙猫与站台周围）
        if (uBusCabinIntensity > 0.001) {
          vec3 toCabin = uBusCabinPos - vWorldPos;
          float cDist = length(toCabin);
          vec3 Lc = toCabin / max(cDist, 0.001);
          float cAtten = (1.0 / (1.0 + 0.18 * cDist + 0.095 * cDist * cDist)) * uBusCabinIntensity * uLampInfluence;
          float cWrap = pow(clamp(dot(N, Lc) * 0.5 + 0.5, 0.0, 1.0), 1.15);
          color += albedo * uBusCabinColor * (cWrap * cAtten * 0.96);

          // 车厢近距柔和暖金氛围漫射（保证乘车龙猫与座椅被暖金包围又不过曝发白）
          float innerGlow = exp(-cDist * cDist * 0.28) * uBusCabinIntensity;
          color += albedo * uBusCabinColor * (innerGlow * 0.22);

          // 车门敞开时溢出的暖光迎宾漫射
          if (uBusDoorGlow > 0.001) {
            vec3 toDoor = uBusDoorPos - vWorldPos;
            float dDist = length(toDoor);
            vec3 Ld = toDoor / max(dDist, 0.001);
            float dAtten = (1.0 / (1.0 + 0.34 * dDist + 0.26 * dDist * dDist)) * uBusDoorGlow * uLampInfluence;
            float dWrap = clamp(dot(N, Ld) * 0.5 + 0.5, 0.0, 1.0);
            color += albedo * vec3(1.0, 0.72, 0.34) * (dWrap * dAtten * 0.58);
          }
        }

        // 2d. 班车车头双大灯照射（柔和暖光轻拂前方龙猫与树影，绝不烧白龙猫肚子）
        if (uBusHeadIntensity > 0.001) {
          vec3 fromHead = vWorldPos - uBusHeadPos;
          float hDist = length(fromHead);
          vec3 hDir = fromHead / max(hDist, 0.001);
          float hCone = smoothstep(0.72, 0.95, dot(hDir, normalize(uBusHeadDir)));
          float hAtten = (1.0 / (1.0 + 0.10 * hDist + 0.032 * hDist * hDist)) * hCone * uBusHeadIntensity * uLampInfluence;
          float hWrap = clamp(dot(N, -hDir) * 0.5 + 0.5, 0.0, 1.0);
          color += albedo * vec3(1.0, 0.78, 0.42) * (hWrap * hAtten * 0.44);
        }

        // 3. 雨伞 / 大荷叶半透明柔和透光晕（路灯穿透叶片或伞面洒下的温暖透光感）
        if (uTranslucentGlow > 0.001) {
          float transmit = pow(max(dot(-N, L), 0.0) * 0.45 + 0.55, 1.35) * lampAtten;
          float viewTransmit = pow(max(dot(-L, V), 0.0), 1.15) * 0.45 + 0.55;
          vec3 glowTint = mix(uLampColor, albedo * uLampColor * 2.1, 0.58);
          color += glowTint * transmit * viewTransmit * uTranslucentGlow * 0.54;
        }

        // 4. 温暖轮廓边缘光（弧形灯杆内缘、龙猫头肩与双耳金边）
        if (uWarmRimStrength > 0.001) {
          float fresnel = pow(1.0 - max(dot(N, V), 0.0), 2.3);
          float facingLamp = smoothstep(-0.35, 0.65, dot(N, L));
          float rimMask = smoothstep(0.18, 0.72, fresnel * facingLamp);
          float rimAtten = 1.0 / (1.0 + 0.06 * dist * dist);
          vec3 rimColor = mix(albedo, vec3(1.0), 0.45) * uLampColor * uWarmRimStrength * rimMask * rimAtten * uLampIntensity;
          color += rimColor;
        }

        // 5. 柔和毛绒天鹅绒光泽（让龙猫宛如真实柔软毛绒玩具/动画立体雕塑）
        if (uVelvetFuzz > 0.001) {
          float fuzz = pow(1.0 - max(dot(N, V), 0.0), 2.6);
          float topMask = smoothstep(-0.25, 0.7, N.y);
          vec3 fuzzTint = mix(uSkyColor * 0.60, uLampColor * 0.85, clamp(lampAtten * 1.15, 0.0, 1.0));
          color += albedo * fuzzTint * fuzz * uVelvetFuzz * mix(0.65, 1.25, topMask);
        }

        // 6. 湿润光泽高光
        if (uWetSpecular > 0.001) {
          vec3 H_sky = normalize(normalize(uSkyLightDir) + V);
          float specSky = pow(max(dot(N, H_sky), 0.0), 24.0) * 0.55;

          vec3 H_lamp = normalize(L + V);
          float specLamp = pow(max(dot(N, H_lamp), 0.0), 28.0) * lampAtten * 1.25;

          color += (uSkyColor * specSky + uLampColor * specLamp) * uWetSpecular;
        }

        color *= brushMod;
        // 电影级高光柔和肩部压缩：多盏暖光叠加时保留醇厚金黄色彩，绝不把龙猫肚子或白窗柱烧成惨白
        vec3 excess = max(color - vec3(0.76), vec3(0.0));
        color = min(color, vec3(0.76)) + excess / (vec3(1.0) + excess * 1.65);
        color += uEmissive * uEmissiveIntensity;

        // 7. 深靛暮夜雨雾衰减
        float viewDist = length(cameraPosition - vWorldPos);
        float heightFade = exp(-max(vWorldPos.y - 1.2, 0.0) * 0.06);
        float fogAmount = 1.0 - exp(-pow(viewDist * uFogDensity, 1.48));
        fogAmount = clamp(fogAmount * mix(0.84, 1.05, heightFade), 0.0, 0.94);
        fogAmount *= 1.0 - clamp(uEmissiveIntensity * 0.45, 0.0, 0.85);
        color = mix(color, uFogColor, fogAmount);

        gl_FragColor = vec4(color, alpha);
      }
    `})}function Xr(i,t={}){return new we({transparent:!0,depthWrite:!1,blending:vn,side:Te,uniforms:{uTime:i.uTime,uColor:{value:new wt(t.color??Tt.colors.lampWarm)},uIntensity:t.intensityUniform??i.uLampIntensity,uBaseOpacity:{value:t.opacity??.27}},vertexShader:`
      varying vec2 vUv;
      varying vec3 vWorldPos;
      varying vec3 vWorldNormal;

      void main() {
        vUv = uv;
        vec4 worldPos = modelMatrix * vec4(position, 1.0);
        vWorldPos = worldPos.xyz;
        vWorldNormal = normalize(mat3(modelMatrix) * normal);
        gl_Position = projectionMatrix * viewMatrix * worldPos;
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform vec3 uColor;
      uniform float uIntensity;
      uniform float uBaseOpacity;

      varying vec2 vUv;
      varying vec3 vWorldPos;
      varying vec3 vWorldNormal;

      void main() {
        vec3 N = normalize(vWorldNormal);
        vec3 V = normalize(cameraPosition - vWorldPos);

        // Fresnel 边缘完全消散，绝对无硬几何边界
        float edgeFade = pow(abs(dot(N, V)), 2.25);
        // vUv.y = 1 在灯罩口，vUv.y = 0 在光锥底端
        float vertFade = smoothstep(0.0, 0.85, vUv.y) * smoothstep(1.0, 0.88, vUv.y);
        // 细微流动雨雾密度变化
        float mist = 0.88 + 0.12 * sin(vWorldPos.y * 5.0 + uTime * 2.2 + vWorldPos.x * 3.0);

        float alpha = edgeFade * vertFade * mist * uBaseOpacity * uIntensity;
        vec3 warmCol = mix(uColor, vec3(1.0, 0.95, 0.78), vUv.y * 0.45);
        gl_FragColor = vec4(warmCol * alpha, alpha);
      }
    `})}function ms(i){let t=i>>>0;return()=>(t=t*1664525+1013904223>>>0,t/4294967296)}function $g(i,t){const s=document.createElement("canvas");s.width=2048,s.height=2048;const r=s.getContext("2d"),o=ms(19885),a=S=>(1-qt.clamp((S-i)/(t-i),0,1))*2048,l=S=>2048*(.5+S/(Math.PI*2)),c=r.createLinearGradient(0,0,0,2048);c.addColorStop(0,"#665d55"),c.addColorStop(.24,"#5a524b"),c.addColorStop(.74,"#544c45"),c.addColorStop(.92,"#413b37"),c.addColorStop(1,"#332e2c"),r.fillStyle=c,r.fillRect(0,0,2048,2048);const u=(S,x,L,U,F)=>{r.save(),r.translate(S,x),r.scale(1,U/L);const k=r.createRadialGradient(0,0,L*.08,0,0,L);k.addColorStop(0,`rgba(24, 22, 26, ${F})`),k.addColorStop(.55,`rgba(24, 22, 26, ${F*.45})`),k.addColorStop(1,"rgba(24, 22, 26, 0.0)"),r.fillStyle=k,r.beginPath(),r.arc(0,0,L,0,Math.PI*2),r.fill(),r.restore()};u(l(-.3),a(1.545),62,54,.34),u(l(.3),a(1.545),62,54,.34),u(l(0),a(1.472),70,38,.24),u(l(-1.28),a(1.06),130,260,.26),u(l(1.25),a(1.16),120,180,.24),r.lineCap="round";for(let S=0;S<5200;S++){const x=o()*2048,L=o()*2048,U=8+o()*20,F=o();r.strokeStyle=F<.48?"rgba(116, 106, 97, 0.16)":"rgba(54, 48, 44, 0.18)",r.lineWidth=1.2+o()*2.2,r.beginPath(),r.moveTo(x,L),r.lineTo(x+(o()-.5)*2.4,L+U),r.stroke()}const h=2048*.5,d=a(1.36),f=a(.14),g=(d+f)*.5,v=(f-d)*.5,m=S=>{const x=Math.sin(S),L=Math.cos(S),F=2048*(.145+.044*Math.max(0,L));return{x:h+x*F,y:g+L*v}},p=()=>{r.beginPath();const S=96;for(let x=0;x<=S;x++){const L=x/S*Math.PI*2,U=m(L);x===0?r.moveTo(U.x,U.y):r.lineTo(U.x,U.y)}r.closePath()};r.save(),p();const w=r.createRadialGradient(h,a(.92),2048*.03,h,a(.76),2048*.24);w.addColorStop(0,"#dfd4bd"),w.addColorStop(.55,"#d2c5ac"),w.addColorStop(.84,"#b8ab95"),w.addColorStop(1,"#968b7a"),r.fillStyle=w,r.fill(),r.clip();const y=r.createLinearGradient(0,a(.5),0,f);y.addColorStop(0,"rgba(42, 38, 36, 0.0)"),y.addColorStop(.62,"rgba(42, 38, 36, 0.14)"),y.addColorStop(1,"rgba(36, 32, 34, 0.34)"),r.fillStyle=y,r.fillRect(h-2048*.25,a(.5),2048*.5,f-a(.5)+40);for(let S=0;S<1400;S++){const x=h+(o()-.5)*2048*.38,L=d+o()*(f-d);r.strokeStyle=o()>.5?"rgba(238, 228, 206, 0.24)":"rgba(166, 154, 134, 0.19)",r.lineWidth=1.6+o()*2.4,r.beginPath(),r.moveTo(x,L),r.lineTo(x+(o()-.5)*3,L+10+o()*16),r.stroke()}r.restore();const _=340;r.save();for(let S=0;S<_;S++){const x=S/_*Math.PI*2+(o()-.5)*.015,L=m(x),U=Math.sin(x),F=Math.cos(x),k=o()>.42;r.globalAlpha=.68+o()*.28,r.fillStyle=k?"#d5c9b2":"#585049";const j=4.5+o()*5.5,X=1.8+o()*2.4,et=k?1:-1;r.beginPath(),r.ellipse(L.x+U*et*2,L.y+F*et*2,X,j,Math.atan2(U,-F)*.35,0,Math.PI*2),r.fill()}r.restore();const C=(S,x,L,U,F=0)=>{r.save(),r.translate(S,x),r.rotate(F);const k=L*.5;r.beginPath(),r.moveTo(-k,U*.45),r.quadraticCurveTo(-k*.32,-U*.44,0,-U*.48),r.quadraticCurveTo(k*.32,-U*.44,k,U*.45),r.quadraticCurveTo(k*.94,U*.62,k*.72,U*.5),r.quadraticCurveTo(k*.28,-U*.02,0,-U*.04),r.quadraticCurveTo(-k*.28,-U*.02,-k*.72,U*.5),r.quadraticCurveTo(-k*.94,U*.62,-k,U*.45),r.closePath(),r.shadowColor="rgba(42, 36, 32, 0.26)",r.shadowBlur=7,r.shadowOffsetY=4;const j=r.createLinearGradient(0,-U*.48,0,U*.55);j.addColorStop(0,"#625950"),j.addColorStop(.45,"#514942"),j.addColorStop(1,"#433c36"),r.fillStyle=j,r.fill(),r.restore()};C(l(-.22),a(1.195),86,40,-.06),C(l(0),a(1.222),90,42,0),C(l(.22),a(1.195),86,40,.06),C(l(-.4),a(1.032),86,42,-.1),C(l(-.135),a(1.066),90,44,-.04),C(l(.135),a(1.066),90,44,.04),C(l(.4),a(1.032),86,42,.1);const R=a(1.572);r.strokeStyle="rgba(32, 28, 26, 0.45)",r.lineCap="round";for(let S=-3;S<=3;S++){const x=h+S*9;r.lineWidth=2,r.beginPath(),r.moveTo(x-2,R+Math.abs(S)*2),r.lineTo(x+2,R-6+Math.abs(S)*2),r.stroke()}const P=a(1.432);r.strokeStyle="rgba(28, 26, 26, 0.72)",r.lineWidth=3.8,r.beginPath(),r.moveTo(h-13,P+2),r.quadraticCurveTo(h,P-2,h+13,P+2),r.stroke();const D=new qe(s);return D.colorSpace=ye,D.anisotropy=8,D}function Jg(){const t=document.createElement("canvas");t.width=512,t.height=512;const e=t.getContext("2d"),n=e.createLinearGradient(0,0,512,512);n.addColorStop(0,"#628344"),n.addColorStop(.5,"#526f3c"),n.addColorStop(1,"#3e572b"),e.fillStyle=n,e.fillRect(0,0,512,512),e.strokeStyle="rgba(164, 196, 118, 0.48)",e.lineWidth=7,e.lineCap="round",e.beginPath(),e.moveTo(512*.5,512*.08),e.lineTo(512*.5,512*.92),e.stroke(),e.lineWidth=4,e.strokeStyle="rgba(155, 188, 110, 0.35)";for(let r=1;r<=5;r++){const o=512*(.14+r*.13);e.beginPath(),e.moveTo(512*.5,o),e.quadraticCurveTo(512*.34,o-16,512*.16,o-36),e.moveTo(512*.5,o),e.quadraticCurveTo(512*.66,o-16,512*.84,o-36),e.stroke()}const s=new qe(t);return s.colorSpace=ye,s}function Qg(){const t=document.createElement("canvas");t.width=1024,t.height=1024;const e=t.getContext("2d"),n=ms(3309);e.fillStyle="#362722",e.fillRect(0,0,1024,1024);for(let r=0;r<420;r++){const o=n()*1024,a=n()*1024,l=4+n()*20,c=50+n()*240,u=n();u<.45?e.fillStyle=`rgba(22, 16, 16, ${.42+n()*.35})`:u<.78?e.fillStyle=`rgba(74, 52, 42, ${.24+n()*.25})`:e.fillStyle=`rgba(38, 56, 36, ${.18+n()*.2})`,e.beginPath(),e.ellipse(o,a,l*.5,c*.5,(n()-.5)*.06,0,Math.PI*2),e.fill()}const s=new qe(t);return s.colorSpace=ye,s.wrapS=_i,s.wrapT=_i,s.repeat.set(2,4),s}function Fo(i){const e=document.createElement("canvas");e.width=512,e.height=512;const n=e.getContext("2d"),s=ms(i==="bush"?6011:i==="canopy"?6022:6033);n.clearRect(0,0,512,512);const r=i==="ivy"?20:i==="bush"?42:46,o=512*.5,a=512*.52;for(let c=0;c<r;c++){const u=s()*Math.PI*2,h=i==="ivy"?s()*512*.3:Math.pow(s(),.72)*512*.34,d=o+Math.cos(u)*h,f=a+Math.sin(u)*h*.88,g=i==="ivy"?32+s()*26:38+s()*44,v=g*(.5+s()*.22),m=u+(s()-.5)*1.1;n.save(),n.translate(d,f),n.rotate(m),n.beginPath(),n.moveTo(-g*.5,0),n.quadraticCurveTo(0,-v,g*.5,0),n.quadraticCurveTo(0,v,-g*.5,0),n.closePath();const p=152+Math.floor(s()*72);n.fillStyle=`rgb(${Math.floor(p*.72)}, ${p}, ${Math.floor(p*.66)})`,n.fill(),n.strokeStyle="rgba(22, 42, 30, 0.35)",n.lineWidth=2,n.stroke(),n.restore()}const l=new qe(e);return l.colorSpace=ye,l}function tv(){const t=document.createElement("canvas");t.width=512,t.height=512;const e=t.getContext("2d"),n=ms(8842);e.clearRect(0,0,512,512);const s=10;for(let o=0;o<s;o++){const a=o/(s-1),l=512*(.28+a*.44),c=(a-.5)*2,u=l+c*140+(n()-.5)*25,h=512*(.2+Math.abs(c)*.22+n()*.14),d=(l+u)*.5+c*35,f=512*.6,g=30+n()*14;e.beginPath(),e.moveTo(l-g*.5,512),e.quadraticCurveTo(d-g*.55,f,u,h),e.quadraticCurveTo(d+g*.55,f,l+g*.5,512),e.closePath();const v=172+Math.floor(n()*52);e.fillStyle=`rgb(${Math.floor(v*.72)}, ${v}, ${Math.floor(v*.68)})`,e.fill()}const r=new qe(t);return r.colorSpace=ye,r}function ev(){const t=document.createElement("canvas");t.width=512,t.height=512;const e=t.getContext("2d"),n=ms(7741);e.fillStyle="#29441f",e.fillRect(0,0,512,512);for(let r=0;r<2600;r++){const o=n()*512,a=n()*512,l=1.5+n()*5,c=n();c<.35?e.fillStyle="rgba(20, 36, 16, 0.42)":c<.72?e.fillStyle="rgba(56, 88, 36, 0.36)":e.fillStyle="rgba(84, 114, 48, 0.25)",e.beginPath(),e.arc(o,a,l,0,Math.PI*2),e.fill()}const s=new qe(t);return s.colorSpace=ye,s.wrapS=_i,s.wrapT=_i,s.repeat.set(3,3),s}function fu(){const t=document.createElement("canvas");t.width=256,t.height=256;const e=t.getContext("2d"),n=e.createRadialGradient(256/2,256/2,4,256/2,256/2,256/2);n.addColorStop(0,"rgba(255, 248, 212, 1.0)"),n.addColorStop(.24,"rgba(255, 206, 108, 0.62)"),n.addColorStop(.58,"rgba(255, 162, 54, 0.16)"),n.addColorStop(1,"rgba(255, 140, 30, 0.0)"),e.fillStyle=n,e.fillRect(0,0,256,256);const s=new qe(t);return s.colorSpace=ye,s}function nv(){const e=document.createElement("canvas");e.width=1024,e.height=384;const n=e.getContext("2d");n.clearRect(0,0,1024,384);const s=()=>{n.beginPath(),n.moveTo(46,174),n.bezierCurveTo(270,54,754,54,978,174),n.bezierCurveTo(790,336,234,336,46,174),n.closePath()};n.save(),s(),n.clip();const r=n.createLinearGradient(0,68,0,316);r.addColorStop(0,"#e6e1d3"),r.addColorStop(.2,"#faf8f1"),r.addColorStop(.76,"#f6f3ea"),r.addColorStop(1,"#ddd7c8"),n.fillStyle=r,n.fillRect(0,0,1024,384);const o=n.createLinearGradient(46,0,978,0);o.addColorStop(0,"rgba(60, 54, 48, 0.24)"),o.addColorStop(.14,"rgba(60, 54, 48, 0.04)"),o.addColorStop(.5,"rgba(255, 255, 255, 0.0)"),o.addColorStop(.86,"rgba(60, 54, 48, 0.04)"),o.addColorStop(1,"rgba(60, 54, 48, 0.24)"),n.fillStyle=o,n.fillRect(0,0,1024,384);const a=[{x:.145,bend:-14,width:6.5},{x:.265,bend:-9,width:7.5},{x:.42,bend:-3,width:8.5},{x:.575,bend:3,width:8.5},{x:.735,bend:9,width:7.5},{x:.855,bend:14,width:6.5}];n.lineCap="round";for(const c of a){const u=1024*c.x;n.strokeStyle="rgba(130, 122, 112, 0.16)",n.lineWidth=c.width+8,n.beginPath(),n.moveTo(u,50),n.quadraticCurveTo(u+c.bend,384*.5,u+c.bend*.45,340),n.stroke(),n.strokeStyle="#2c292a",n.lineWidth=c.width,n.beginPath(),n.moveTo(u,50),n.quadraticCurveTo(u+c.bend,384*.5,u+c.bend*.45,340),n.stroke()}n.restore(),n.save(),s(),n.strokeStyle="#252223",n.lineWidth=10.5,n.lineJoin="round",n.lineCap="round",n.stroke(),n.restore();const l=new qe(e);return l.colorSpace=ye,l.anisotropy=4,l}function iv(){const t=document.createElement("canvas");t.width=1024,t.height=1024;const e=t.getContext("2d"),n=ms(91988),s=1024*.5,r=1024*.5,o=1024*.49,a=e.createRadialGradient(s,r,12,s,r,o);a.addColorStop(0,"#b5dd5c"),a.addColorStop(.14,"#7db83d"),a.addColorStop(.54,"#4e8a2e"),a.addColorStop(.86,"#356826"),a.addColorStop(1,"#264f1f"),e.fillStyle=a,e.fillRect(0,0,1024,1024);for(let h=0;h<420;h++){const d=n()*Math.PI*2,f=Math.sqrt(n())*o,g=s+Math.cos(d)*f,v=r+Math.sin(d)*f,m=14+n()*44;e.fillStyle=n()>.46?"rgba(156, 206, 78, 0.08)":"rgba(26, 62, 22, 0.11)",e.beginPath(),e.arc(g,v,m,0,Math.PI*2),e.fill()}const l=11;e.lineCap="round";for(let h=0;h<l;h++){const d=h/l*Math.PI*2+(n()-.5)*.12,f=(n()-.5)*.18,g=s+Math.cos(d)*o,v=r+Math.sin(d)*o,m=s+Math.cos(d+f*.4)*o*.52,p=r+Math.sin(d+f*.4)*o*.52;e.strokeStyle="rgba(24, 54, 18, 0.30)",e.lineWidth=10,e.beginPath(),e.moveTo(s,r),e.quadraticCurveTo(m,p,g,v),e.stroke(),e.strokeStyle="rgba(196, 232, 108, 0.72)",e.lineWidth=4.6,e.beginPath(),e.moveTo(s,r),e.quadraticCurveTo(m,p,g,v),e.stroke();for(const w of[.42,.68]){const y=s+(m-s)*w*1.45,_=r+(p-r)*w*1.45;for(const C of[-1,1]){const R=d+C*(.36+n()*.18),P=o*(.26-w*.1);e.strokeStyle="rgba(182, 220, 98, 0.46)",e.lineWidth=2.4,e.beginPath(),e.moveTo(y,_),e.lineTo(y+Math.cos(R)*P,_+Math.sin(R)*P),e.stroke()}}}const c=e.createRadialGradient(s,r,2,s,r,44);c.addColorStop(0,"rgba(224, 246, 152, 0.92)"),c.addColorStop(.5,"rgba(168, 214, 92, 0.45)"),c.addColorStop(1,"rgba(168, 214, 92, 0.0)"),e.fillStyle=c,e.beginPath(),e.arc(s,r,44,0,Math.PI*2),e.fill();const u=new qe(t);return u.colorSpace=ye,u.anisotropy=8,u}function sv(i,t="#2a453b",e="#fff5cf",n=90){const o=document.createElement("canvas");o.width=512,o.height=160;const a=o.getContext("2d");a.fillStyle=t,a.fillRect(0,0,512,160),a.strokeStyle="rgba(255, 240, 190, 0.80)",a.lineWidth=6,a.strokeRect(8,8,496,144),a.fillStyle=e,a.font=`700 ${n}px "Yu Mincho", "SimSun", "Microsoft YaHei", serif`,a.textAlign="center",a.textBaseline="middle",a.fillText(i,512/2,160/2+4);const l=new qe(o);return l.colorSpace=ye,l.anisotropy=4,l}function Oo(i,t,e,n,s,r,o){const a=new jr,l=.12;a.moveTo(i+l,e);for(const u of s)u-r>i+l&&u+r<t-l&&(a.lineTo(u-r,e),a.absarc(u,e+.02,r,Math.PI,0,!0));a.lineTo(t-l,e),a.quadraticCurveTo(t,e,t,e+l),a.lineTo(t,n-.04),a.quadraticCurveTo(t,n,t-.06,n),a.lineTo(i+.06,n),a.quadraticCurveTo(i,n,i,n-.04),a.lineTo(i,e+l),a.quadraticCurveTo(i,e,i+l,e);const c=new Zs(a,{depth:o,bevelEnabled:!0,bevelSegments:3,steps:1,bevelSize:.025,bevelThickness:.025});return c.translate(0,0,-o*.5),c}function Is(i,t,e,n,s,r){const o=new jr,a=.14;o.moveTo(i,e),o.lineTo(t,e),o.lineTo(t,n-a),o.quadraticCurveTo(t,n,t-a,n),o.lineTo(i+a,n),o.quadraticCurveTo(i,n,i,n-a),o.closePath();const l=e+.06,c=n-.16,u=.11;for(const[d,f]of s){const g=new wa;g.moveTo(d+u,l),g.lineTo(f-u,l),g.quadraticCurveTo(f,l,f,l+u),g.lineTo(f,c-u),g.quadraticCurveTo(f,c,f-u,c),g.lineTo(d+u,c),g.quadraticCurveTo(d,c,d,c-u),g.lineTo(d,l+u),g.quadraticCurveTo(d,l,d+u,l),o.holes.push(g)}const h=new Zs(o,{depth:r,bevelEnabled:!0,bevelSegments:3,steps:1,bevelSize:.018,bevelThickness:.018});return h.translate(0,0,-r*.5),h}function rv(i){const t=new te;t.name="RetroBusRoot",t.visible=!1,t.scale.setScalar(1.24);const e=new te;e.name="RetroBusBodyGroup",t.add(e);const n={value:0},s={value:0},r=fu(),o=Ft(i,{color:"#466e50",shadowMultiply:[.52,.58,.58],warmRimStrength:.62,lampInfluence:1.32,velvetFuzz:.16,wetSpecular:.22}),a=Ft(i,{color:"#f5e6c4",shadowMultiply:[.68,.66,.66],warmRimStrength:.46,lampInfluence:1.05,velvetFuzz:.12,wetSpecular:.18,side:Te}),l=Ft(i,{color:"#e5b85c",shadowMultiply:[.68,.65,.6],warmRimStrength:.45,lampInfluence:1.15,wetSpecular:.28}),c=Ft(i,{color:"#9c6434",shadowMultiply:[.74,.64,.54],emissiveColor:"#663810",emissiveIntensity:.24,warmRimStrength:.36,lampInfluence:.95}),u=Ft(i,{color:"#c8cecc",shadowMultiply:[.6,.62,.66],warmRimStrength:.48,lampInfluence:.95,wetSpecular:.6}),h=Ft(i,{color:"#25272b",shadowMultiply:[.52,.52,.56],wetSpecular:.12}),d=Ft(i,{color:"#9c6230",shadowMultiply:[.76,.64,.52],emissiveColor:"#7a4514",emissiveIntensity:.38,lampInfluence:.6,wetSpecular:.12}),f=Ft(i,{color:"#b07138",shadowMultiply:[.78,.66,.54],emissiveColor:"#8c4c16",emissiveIntensity:.4,lampInfluence:.6,side:Te}),g=Ft(i,{color:"#f5cb86",shadowMultiply:[.84,.74,.62],emissiveColor:"#e89632",emissiveIntensity:.48,lampInfluence:.45,softFlat:!0,side:Be}),v=Ft(i,{color:"#a3442e",shadowMultiply:[.72,.58,.52],emissiveColor:"#6e2512",emissiveIntensity:.34,lampInfluence:.65,velvetFuzz:.3}),m=Ft(i,{color:"#cc8f48",shadowMultiply:[.76,.66,.54],emissiveColor:"#8f551a",emissiveIntensity:.28,lampInfluence:.55}),p=Ft(i,{color:"#f2dab0",shadowMultiply:[.8,.72,.62],emissiveColor:"#d98e34",emissiveIntensity:.32,lampInfluence:.45,softFlat:!0,side:Te}),w=Ft(i,{color:"#e0b356",emissiveColor:"#9c6b1c",emissiveIntensity:.28,lampInfluence:.55,wetSpecular:.48}),y=Ft(i,{color:"#fae4b4",emissiveColor:"#e0a246",emissiveIntensity:.34,lampInfluence:.45,softFlat:!0}),_=Ft(i,{color:"#ffdf88",emissiveColor:"#ffb338",emissiveIntensity:1.95,softFlat:!0}),C=Ft(i,{color:"#d93228",emissiveColor:"#ff3a28",emissiveIntensity:.55,softFlat:!0}),R=new Sd({color:"#ffd68c",emissive:new wt("#e6902c"),emissiveIntensity:.14,transparent:!0,opacity:.15,roughness:.16,metalness:.05,depthWrite:!1,side:Te}),P=new H(new ae(5.96,.1,2.02),d);P.position.set(0,.44,0),P.receiveShadow=!0,e.add(P);const D=new H(new ae(5.2,.14,1.54),h);D.position.set(0,.34,0),e.add(D);const S=new H(Oo(-3.06,3.08,.38,1.32,[-1.92,1.88],.48,.1),o);S.position.set(0,0,1),S.castShadow=!0,e.add(S);const x=new H(Oo(-3.06,-2.7,.38,1.32,[],.48,.1),o);x.position.set(0,0,-1),e.add(x);const L=new H(Oo(-1.34,3.08,.38,1.32,[1.88],.48,.1),o);L.position.set(0,0,-1),L.castShadow=!0,e.add(L);const U=new H(new ee(1.04,1.06,.9,28,1,!1,Math.PI,Math.PI),o);U.scale.set(.36,1,1),U.position.set(-2.98,.85,0),U.castShadow=!0,e.add(U);const F=new H(new ee(1.04,1.06,.9,28,1,!1,0,Math.PI),o);F.scale.set(.28,1,1),F.position.set(3,.85,0),e.add(F);const k=new jn(.49,.042,10,22,Math.PI);for(const Dt of[-1.92,1.88])for(const Rt of[-1.05,1.05]){const Wt=new H(k,o);Wt.position.set(Dt,.4,Rt),e.add(Wt);const fe=new H(new jn(.515,.016,6,22,Math.PI),l);fe.position.set(Dt,.4,Rt+Math.sign(Rt)*.016),e.add(fe)}const j=new H(new ae(6.02,.085,.05),l);j.position.set(.01,1.29,1.07),e.add(j);const X=new H(new ae(5.98,.032,.04),a);X.position.set(.01,1.21,1.065),e.add(X);const et=new H(new ae(4.38,.085,.05),l);et.position.set(.87,1.29,-1.07),e.add(et);const q=new H(new ee(1.07,1.07,.085,28,1,!1,Math.PI,Math.PI),l);q.scale.set(.36,1,1),q.position.set(-2.98,1.29,0),e.add(q);const ut=new H(new ee(1.07,1.07,.085,28,1,!1,0,Math.PI),l);ut.scale.set(.28,1,1),ut.position.set(3,1.29,0),e.add(ut);const ft=new H(new Ue(5.84,.8),f);ft.rotation.y=Math.PI,ft.position.set(.02,.88,.93),e.add(ft);const gt=new H(new Ue(4.42,.8),f);gt.position.set(.8,.88,-.93),e.add(gt);const Nt=new H(new Ue(1.88,.82),f);Nt.rotation.y=-Math.PI/2,Nt.position.set(2.68,.89,0),e.add(Nt);const Vt=new H(new ae(1.12,.08,.42),d);Vt.position.set(-2.05,.24,-.92),e.add(Vt);const J=Ft(i,{color:"#fff3c4",emissiveColor:"#ffca66",emissiveIntensity:1.25,softFlat:!0}),ot=new H(new ae(1.02,.03,.05),J);ot.position.set(-2.05,.47,-.96),e.add(ot);const mt=[[-2.88,-1.96],[-1.78,-.82],[-.64,.36],[.54,1.54],[1.72,2.86]],lt=new H(Is(-3.06,3.08,1.32,2.48,mt,.1),a);lt.position.set(0,0,1),lt.castShadow=!0,e.add(lt);const At=[[-1.16,-.26],[-.08,.86],[1.04,2],[2.18,2.9]],Gt=new H(Is(-1.34,3.08,1.32,2.48,At,.1),a);Gt.position.set(0,0,-1),Gt.castShadow=!0,e.add(Gt);const ht=new H(Is(-3.06,-2.7,1.32,2.48,[],.1),a);ht.position.set(0,0,-1),e.add(ht);const Z=new H(new ae(1.42,.22,.12),a);Z.position.set(-2.02,2.37,-1),e.add(Z);const I=new H(Is(-.92,.92,1.32,2.48,[[-.84,-.06],[.06,.84]],.1),a);I.rotation.y=Math.PI/2,I.position.set(-3.06,0,0),e.add(I);const G=new H(Is(-.92,.92,1.32,2.48,[[-.8,-.08],[.08,.8]],.1),a);G.rotation.y=Math.PI/2,G.position.set(3.08,0,0),e.add(G);const T=new H(new ae(5.92,.045,.05),c);T.position.set(.01,1.36,1.01),e.add(T);const at=new H(new ae(4.46,.045,.05),c);at.position.set(.79,1.36,-1.01),e.add(at);const O=new H(new ae(5.86,.12,.04),p);O.position.set(.02,2.24,.91),e.add(O);const nt=new H(new ae(4.36,.12,.04),p);nt.position.set(.8,2.24,-.91),e.add(nt);for(const Dt of[-.73,.45,1.63,2.94])for(const Rt of[.91,-.91]){const Wt=new H(new ae(.16,.56,.04),p);Wt.position.set(Dt,2.02,Rt),e.add(Wt)}for(const Dt of[-.46,.46]){const Rt=new H(new ae(.02,.4,.02),h);Rt.rotation.x=.25,Rt.position.set(-3.14,1.54,Dt),e.add(Rt)}const K=new ee(1.06,1.06,6.22,32,1,!1,0,Math.PI);K.rotateZ(Math.PI/2),K.scale(1,.36,1);const vt=new H(K,a);vt.name="BusFullCurvedRoof",vt.position.set(.01,2.46,0),vt.castShadow=!0,vt.receiveShadow=!0,e.add(vt);const ct=new H(new he(1.06,24,14,0,Math.PI,0,Math.PI*.5),a);ct.rotation.y=Math.PI/2,ct.scale.set(1,.36,.28),ct.position.set(-3.1,2.46,0),e.add(ct);const E=new H(new he(1.06,24,14,0,Math.PI,0,Math.PI*.5),a);E.rotation.y=-Math.PI/2,E.scale.set(1,.36,.26),E.position.set(3.12,2.46,0),e.add(E);for(const Dt of[-1.05,1.05]){const Rt=new H(new ae(6.14,.036,.036),l);Rt.position.set(.01,2.46,Dt),e.add(Rt)}const M=new ee(1,1,6.08,24,1,!0,0,Math.PI);M.rotateZ(Math.PI/2),M.scale(1,.3,1);const V=new H(M,g);V.position.set(.01,2.44,0),e.add(V);const tt=new te;tt.position.set(.92,2.83,0);for(const Dt of[-.62,.62]){const Rt=new H(new ee(.016,.016,3,8),u);Rt.rotation.z=Math.PI/2,Rt.position.set(0,.08,Dt),tt.add(Rt);for(const Wt of[-1.4,0,1.4]){const fe=new H(new ee(.014,.018,.11,6),u);fe.position.set(Wt,.02,Dt),tt.add(fe)}}for(const Dt of[-1.5,1.5]){const Rt=new H(new ee(.016,.016,1.24,8),u);Rt.rotation.x=Math.PI/2,Rt.position.set(Dt,.08,0),tt.add(Rt)}for(let Dt=-2;Dt<=2;Dt++){const Rt=new H(new ae(2.94,.022,.09),c);Rt.position.set(0,.01,Dt*.24),tt.add(Rt)}const st=new H(new ae(.68,.24,.48),v);st.position.set(-.55,.14,.12),st.rotation.y=.06,tt.add(st);const it=new H(new ae(.54,.2,.42),c);it.position.set(.32,.12,-.14),it.rotation.y=-.08,tt.add(it),e.add(tt);for(const Dt of[-.56,0,.56]){const Rt=new H(new he(.042,10,8),_);Rt.position.set(-3.19,2.58,Dt),e.add(Rt);const Wt=new H(new he(.038,10,8),C);Wt.position.set(3.21,2.58,Dt),e.add(Wt)}for(const Dt of[-2.35,.05,2.45])for(const Rt of[-1.06,1.06]){const Wt=new H(new ae(.09,.045,.025),_);Wt.position.set(Dt,2.38,Rt),e.add(Wt)}const Ut=new H(new Ue(5.86,.9),R);Ut.position.set(.02,1.84,.98),e.add(Ut);const xt=new H(new Ue(4.42,.9),R);xt.position.set(.79,1.84,-.98),e.add(xt);const Et=new H(new Ue(1.88,.9),R);Et.rotation.y=Math.PI/2,Et.position.set(-3.04,1.84,0),e.add(Et);const Jt=new H(new Ue(1.88,.9),R);Jt.rotation.y=-Math.PI/2,Jt.position.set(3.06,1.84,0),e.add(Jt);for(let Dt=1;Dt<4;Dt++){const Rt=-.78+Dt*1.04;for(const Wt of[-.66,.66]){const fe=new H(new ae(.46,.14,.48),v);fe.position.set(Rt,.72,Wt),e.add(fe);const Fe=new H(new ae(.11,.48,.48),v);Fe.position.set(Rt+.19,.99,Wt),e.add(Fe);const b=new H(new ae(.13,.05,.5),m);b.position.set(Rt+.19,1.24,Wt),e.add(b)}}const dt=new H(new ae(.42,.46,.84),f);dt.position.set(-2.72,.94,.48),e.add(dt);const Pt=Ft(i,{color:"#fff6d0",emissiveColor:"#ffd478",emissiveIntensity:1.4,softFlat:!0}),Bt=new H(new Ws(.08,16),Pt);Bt.rotation.y=Math.PI/2,Bt.position.set(-2.5,1.06,.5),e.add(Bt);const kt=new H(new jn(.16,.018,8,20),m);kt.rotation.set(.35,Math.PI/2,.48),kt.position.set(-2.36,1.18,.5),e.add(kt);const Ct=new ee(.014,.014,4.4,8);Ct.rotateZ(Math.PI/2);const ne=new ee(.006,.006,.16,6),jt=new jn(.048,.009,6,14);for(const Dt of[-.52,.52]){const Rt=new H(Ct,w);Rt.position.set(.25,2.34,Dt),e.add(Rt);for(let Wt=0;Wt<5;Wt++){const fe=-1.35+Wt*.82,Fe=new H(ne,y);Fe.position.set(fe,2.25,Dt),e.add(Fe);const b=new H(jt,y);b.rotation.y=Math.PI/2,b.position.set(fe,2.13,Dt),e.add(b)}}const ve=Ft(i,{color:"#fff2c4",emissiveColor:"#ffc960",emissiveIntensity:1.75,softFlat:!0,grainStrength:0}),N=[];for(const Dt of[-1.85,-.62,.62,1.85]){const Rt=new H(new ee(.16,.18,.04,16),w);Rt.position.set(Dt,2.58,0),e.add(Rt);const Wt=new H(new he(.15,16,10,0,Math.PI*2,Math.PI*.5,Math.PI*.5),ve);Wt.scale.set(1.25,.55,1),Wt.position.set(Dt,2.57,0),e.add(Wt);const fe=new Ki(new pi({map:r,color:"#ffaa38",transparent:!0,opacity:.22,blending:vn,depthWrite:!1}));fe.scale.set(1.55,1.25,1),fe.position.set(Dt,2.15,0),e.add(fe),N.push(fe)}const _t=new Ki(new pi({map:r,color:"#ff9e2c",transparent:!0,opacity:.14,blending:vn,depthWrite:!1}));_t.scale.set(4.2,1.8,1),_t.position.set(0,1.75,.05),e.add(_t),N.push(_t);const Q=new eu("#ffcc6e",0,8,1.25);Q.position.set(0,2.15,0),e.add(Q);const rt=Xr(i,{color:"#ffc45c",opacity:.34,intensityUniform:s}),St=new ee(.28,1.38,2.35,22,1,!0);St.translate(0,-1.17,0);const yt=new H(St,rt);yt.position.set(-2.05,2.28,-1.04),yt.rotation.x=-.34,yt.raycast=()=>{},e.add(yt);const Ht=new Ki(new pi({map:r,color:"#ffd078",transparent:!0,opacity:0,blending:vn,depthWrite:!1}));Ht.scale.set(1.65,1.65,1),Ht.position.set(-2.05,1.35,-1.05),e.add(Ht);const _e=new te;_e.position.set(-2.7,.46,-.98);const Re=new ae(.68,1.78,.06),re=new H(Re,o);re.position.set(.34,.89,0);const Ye=new H(new ae(.46,.78,.07),R);Ye.position.set(.34,1.3,0),_e.add(re,Ye),e.add(_e);const Ve=new te;Ve.position.set(-1.34,.46,-.98);const vs=new H(Re,o);vs.position.set(-.34,.89,0);const _s=new H(new ae(.46,.78,.07),R);_s.position.set(-.34,1.3,0),Ve.add(vs,_s),e.add(Ve);const Cn=Ft(i,{map:sv("稲荷前 · 七国山","#f2e6c8","#232820",52),emissiveColor:"#ffe7aa",emissiveIntensity:.48,softFlat:!0}),Jn=new H(new Ue(.86,.22),Cn);Jn.rotation.y=Math.PI,Jn.position.set(-.88,1.12,-1.08),e.add(Jn);const xs=Dt=>{const Rt=new te;Rt.position.set(Dt,.44,0);const Wt=new H(new ee(.068,.068,2.04,12),u);Wt.rotation.x=Math.PI/2,Rt.add(Wt);for(const fe of[-1.02,1.02]){const Fe=new H(new he(.07,12,10),u);Fe.position.set(0,0,fe),Rt.add(Fe)}e.add(Rt)};xs(-3.36),xs(3.28);for(let Dt=0;Dt<4;Dt++){const Rt=new H(new ee(.016,.016,.86,8),u);Rt.rotation.x=Math.PI/2,Rt.position.set(-3.35,.68+Dt*.085,0),e.add(Rt)}for(const Dt of[-1.14,1.14]){const Rt=new H(new ee(.012,.012,.28,6),u);Rt.rotation.x=Math.PI/2,Rt.position.set(-3.04,1.86,Dt*.96),e.add(Rt);const Wt=new H(new ee(.085,.085,.04,14),u);Wt.rotation.z=Math.PI/2,Wt.scale.set(1,1,.85),Wt.position.set(-3.06,1.86,Dt*1.06),e.add(Wt)}const Ks=Ft(i,{color:"#fff9df",emissiveColor:"#ffebb0",emissiveIntensity:2.55,softFlat:!0}),Ti=Xr(i,{color:"#ffd67d",opacity:.3,intensityUniform:n}),Ei=new ee(.11,1.48,6.8,20,1,!0);Ei.rotateZ(-Math.PI/2),Ei.translate(-3.4,0,0);for(const Dt of[-.74,.74]){const Rt=new H(new ee(.135,.135,.07,18),w);Rt.rotation.z=Math.PI/2,Rt.position.set(-3.26,.84,Dt),e.add(Rt);const Wt=new H(new he(.11,14,12),Ks);Wt.scale.set(.45,1,1),Wt.position.set(-3.29,.84,Dt),e.add(Wt);const fe=new H(Ei,Ti);fe.position.set(-3.3,.84,Dt),fe.rotation.z=.06,fe.raycast=()=>{},e.add(fe);const Fe=new Ki(new pi({map:r,color:"#ffe6a6",transparent:!0,opacity:.55,blending:vn,depthWrite:!1}));Fe.scale.set(.84,.84,1),Fe.position.set(-3.34,.84,Dt),e.add(Fe);const b=new H(new ee(.08,.08,.05,12),C);b.rotation.z=Math.PI/2,b.position.set(3.26,.88,Dt*1.02),e.add(b)}const un=new tu("#ffdf98",0,16,Math.PI*.28,.75,1.35);un.position.set(-3.32,.92,0),un.target.position.set(-10.5,0,0),e.add(un),e.add(un.target);const ys=[],$s=[[-1.92,-.94],[-1.92,.94],[1.88,-.94],[1.88,.94]];for(const[Dt,Rt]of $s){const Wt=new te;Wt.position.set(Dt,.4,Rt);const fe=new H(new ee(.4,.4,.24,28),h);fe.rotation.x=Math.PI/2,fe.castShadow=!0,Wt.add(fe);const Fe=new H(new ee(.3,.3,.25,24),a);Fe.rotation.x=Math.PI/2,Wt.add(Fe);const b=new H(new ee(.22,.22,.26,20),o);b.rotation.x=Math.PI/2,Wt.add(b);const B=new H(new ee(.1,.1,.28,16),u);B.rotation.x=Math.PI/2,Wt.add(B),e.add(Wt),ys.push(Wt)}const Ai=new te;return Ai.name="BusPassengerAnchor",Ai.position.set(-.35,.48,.08),e.add(Ai),{root:t,bodyGroup:e,doorFrontPivot:_e,doorRearPivot:Ve,wheels:ys,passengerAnchor:Ai,headSpotLight:un,cabinLight:Q,taillightMaterial:C,setLightsActive:Dt=>{un.intensity=Dt?20:0,Q.intensity=Dt?9.5:0,n.value=Dt?1.05:0;for(const Rt of N)Rt.visible=Dt;Dt||(s.value=0,Ht.material.opacity=0)},setBraking:Dt=>{C.uniforms.uEmissiveIntensity.value=Dt?2.05:.55},setDoorOpenAmount:Dt=>{const Rt=qt.clamp(Dt,0,1);_e.rotation.y=Rt*1.52,Ve.rotation.y=-Rt*1.52,s.value=Rt*.85,Ht.material.opacity=Rt*.24}}}function js(i){let t=i>>>0;return()=>(t=t*1664525+1013904223>>>0,t/4294967296)}function ov(){const t=document.createElement("canvas");t.width=1024,t.height=1024;const e=t.getContext("2d"),n=js(40119),s=1024/2,r=1024/2,o=1024*.49,a=e.createRadialGradient(s,r-o*.2,30,s,r,o);a.addColorStop(0,"#9a2a24"),a.addColorStop(.75,"#82201c"),a.addColorStop(1,"#581512"),e.fillStyle=a,e.fillRect(0,0,1024,1024);for(let f=0;f<160;f++)e.fillStyle=n()>.5?"rgba(42, 12, 10, 0.08)":"rgba(220, 145, 110, 0.05)",e.beginPath(),e.ellipse(n()*1024,n()*1024,8+n()*40,12+n()*80,0,0,Math.PI*2),e.fill();e.beginPath(),e.arc(s,r,o-24,0,Math.PI*2),e.lineWidth=10,e.strokeStyle="rgba(242, 236, 218, 0.88)",e.stroke();const l=r-o*.3,c=r+o*.34;e.strokeStyle="rgba(242, 236, 218, 0.85)",e.lineWidth=8,e.beginPath(),e.moveTo(s-o*.9,l),e.lineTo(s+o*.9,l),e.moveTo(s-o*.88,c),e.lineTo(s+o*.88,c),e.stroke();const u='"Yu Mincho", "MS Mincho", "NSimSun", "SimSun", serif',h='"Yu Gothic", "SimHei", "Microsoft YaHei", sans-serif';e.textAlign="center",e.textBaseline="middle",e.fillStyle="#f4efe0",e.font=`700 66px ${h}`,e.fillText("七国山行",s,r-o*.55),e.font=`700 185px ${u}`,e.fillText("稲荷前",s,r+o*.03),e.font=`700 64px ${h}`,e.fillStyle="rgba(242, 236, 218, 0.85)",e.fillText("バス停",s,r+o*.58);for(let f=0;f<65;f++){const g=n()*Math.PI*2,v=o*(.82+n()*.16);e.fillStyle=`rgba(68, 28, 16, ${.28+n()*.36})`,e.beginPath(),e.ellipse(s+Math.cos(g)*v,r+Math.sin(g)*v,6+n()*22,6+n()*18,n()*Math.PI,0,Math.PI*2),e.fill()}const d=new qe(t);return d.colorSpace=ye,d.anisotropy=8,d}function av(){const t=document.createElement("canvas");t.width=512,t.height=512;const e=t.getContext("2d"),n=js(9931);e.fillStyle="#5e1a18",e.fillRect(0,0,512,512);for(let r=0;r<120;r++)e.fillStyle=n()>.5?"rgba(92, 46, 24, 0.24)":"rgba(26, 12, 12, 0.26)",e.beginPath(),e.ellipse(n()*512,n()*512,6+n()*24,8+n()*34,n()*Math.PI,0,Math.PI*2),e.fill();const s=new qe(t);return s.colorSpace=ye,s}function lv(){const e=document.createElement("canvas");e.width=512,e.height=768;const n=e.getContext("2d"),s=js(7712);n.fillStyle="#d6cfb9",n.fillRect(0,0,512,768),n.strokeStyle="#6a3822",n.lineWidth=28,n.strokeRect(10,10,492,748),n.strokeStyle="#2b2d29",n.lineWidth=5,n.strokeRect(38,38,436,692),n.fillStyle="#222522",n.font='700 32px "Yu Mincho", "SimSun", serif',n.textAlign="center",n.fillText("時刻表 · 稲荷前",512/2,84),n.beginPath(),n.moveTo(38,112),n.lineTo(474,112),n.stroke();const r=4,o=13,a=50,l=126,c=412,u=586,h=c/r,d=u/o;n.strokeStyle="rgba(38, 42, 39, 0.65)",n.lineWidth=2.5;for(let g=1;g<r;g++)n.beginPath(),n.moveTo(a+g*h,l),n.lineTo(a+g*h,l+u),n.stroke();for(let g=1;g<o;g++)n.beginPath(),n.moveTo(a,l+g*d),n.lineTo(a+c,l+g*d),n.stroke();n.font="600 20px monospace",n.textAlign="left";for(let g=0;g<o;g++){const v=6+g;n.fillStyle="#252825",n.fillText(`${String(v).padStart(2," ")}`,a+12,l+(g+.65)*d);for(let m=1;m<r;m++)if(s()>.24){const p=Math.floor(s()*59);n.fillText(`${String(p).padStart(2,"0")}`,a+m*h+16,l+(g+.65)*d)}}for(let g=0;g<65;g++){const v=s()*512,m=s()*768;n.fillStyle=`rgba(110, 62, 30, ${.08+s()*.2})`,n.beginPath(),n.ellipse(v,m,6+s()*20,8+s()*26,s()*Math.PI,0,Math.PI*2),n.fill()}const f=new qe(e);return f.colorSpace=ye,f.anisotropy=4,f}function cv(){const e=document.createElement("canvas");e.width=256,e.height=512;const n=e.getContext("2d"),s=js(5123),r=n.createLinearGradient(0,0,0,512);r.addColorStop(0,"#5a4a42"),r.addColorStop(.55,"#4b3b34"),r.addColorStop(1,"#3b2b24"),n.fillStyle=r,n.fillRect(0,0,256,512);for(let a=0;a<120;a++)n.fillStyle=s()<.5?"rgba(112, 58, 28, 0.28)":"rgba(32, 26, 24, 0.26)",n.fillRect(s()*256,s()*512,3+s()*14,16+s()*80);const o=new qe(e);return o.colorSpace=ye,o}function uv(){const t=document.createElement("canvas");t.width=512,t.height=512;const e=t.getContext("2d"),n=js(8241);e.fillStyle="#6c6f6a",e.fillRect(0,0,512,512);for(let o=0;o<800;o++){const a=80+Math.floor(n()*45);e.fillStyle=`rgba(${a}, ${a+2}, ${a-2}, ${.14+n()*.2})`,e.fillRect(n()*512,n()*512,3+n()*12,3+n()*10)}const s=e.createLinearGradient(0,512*.65,0,512);s.addColorStop(0,"rgba(36, 54, 30, 0)"),s.addColorStop(1,"rgba(32, 48, 26, 0.72)"),e.fillStyle=s,e.fillRect(0,512*.65,512,512*.35);const r=new qe(t);return r.colorSpace=ye,r}function hv(i){const t=new te;t.name="BusStopRoot",t.position.set(...Tt.anchors.busStopPos),t.rotation.y=Tt.anchors.busStopRotY;const e=Ft(i,{map:uv(),shadowMultiply:[.54,.58,.64],warmRimStrength:.36,lampInfluence:1.48,skyStrength:.85,wetSpecular:.16}),n=[new W(0,0),new W(.18,0),new W(.18,.085),new W(.155,.115),new W(.025,.115),new W(0,.115)],s=new H(new Zn(n,28),e);s.name="BusStopConcreteBase",s.castShadow=!0,s.receiveShadow=!0,t.add(s);const r=.1,o=new te;o.name="BusStopSwayPivot",o.position.set(0,r,0),t.add(o);const a=Ft(i,{map:cv(),shadowMultiply:[.52,.54,.62],warmRimStrength:.62,lampInfluence:1.52,wetSpecular:.32}),l=1.62,c=new H(new ee(.022,.025,l,16),a);c.name="BusStopPole",c.position.set(0,l*.5,0),c.castShadow=!0,o.add(c);const u=Ft(i,{map:lv(),shadowMultiply:[.6,.62,.68],warmRimStrength:.38,lampInfluence:1.62,wetSpecular:.14}),h=Ft(i,{map:av(),shadowMultiply:[.48,.5,.58],warmRimStrength:.42,lampInfluence:1.35,wetSpecular:.22}),d=.175,f=.265,g=.016,v=new te;v.position.set(0,.94-r,.022);const m=new H(new ae(d,f,g),h);m.name="BusStopTimetableBox",m.castShadow=!0,v.add(m);const p=new H(new Ue(d-.004,f-.004),u);p.name="BusStopTimetableFace",p.position.z=g*.5+.0015,v.add(p),o.add(v);const w=.235,y=.02,_=1.48-r,C=new te;C.position.set(0,_,.018);const R=new ee(w,w,y,36);R.rotateX(Math.PI/2);const P=new H(R,h);P.name="BusStopSignRim",P.castShadow=!0,C.add(P);const D=Ft(i,{map:ov(),shadowMultiply:[.64,.66,.72],warmRimStrength:.56,lampInfluence:1.72,wetSpecular:.28}),S=new H(new Ws(w-.002,40),D);S.name="BusStopSignFront",S.position.z=y*.5+.0015,C.add(S);const x=new H(new Ws(w-.002,40),h);x.name="BusStopSignBack",x.rotation.y=Math.PI,x.position.z=-y*.5-.0015,C.add(x),o.add(C);for(const k of[-.13,.13]){const j=new H(new ee(.029,.029,.022,14),a);j.position.set(0,_+k,0),o.add(j)}const L=new Tn({transparent:!0,opacity:0,depthWrite:!1,colorWrite:!1}),U=new H(new ee(.36,.36,.16,16),L);U.rotation.x=Math.PI/2,U.position.set(0,_,.018),U.name="BusStopSignHitTarget",o.add(U);const F=new H(new ee(.18,.18,1.65,12),L);return F.position.set(0,.84,.018),F.name="BusStopPoleHitTarget",o.add(F),{root:t,swayPivot:o,interactiveMeshes:[c,m,p,P,S,x,U,F,s]}}function dv(i){let t=i>>>0;return()=>(t=t*1664525+1013904223>>>0,t/4294967296)}function fc(i,t,e,n,s){const a=[],l=[],c=[];for(let d=0;d<=34;d++){const f=d/34,g=f*i,v=Math.exp(-f*7.5)*.42*t,m=qt.lerp(t,e,Math.pow(f,.72))+v,p=Math.sin(f*Math.PI*.85)*n,w=Math.cos(f*Math.PI*.65)*n*.28;for(let y=0;y<=28;y++){const _=y/28,C=_*Math.PI*2,R=Math.pow(Math.max(0,Math.cos(C*4+s)),2.2)*Math.exp(-f*5.2)*.28,P=Math.sin(C*11+f*3.5+s)*.022+Math.cos(C*19-f*2)*.01,D=m*(1+R)+P;a.push(p+Math.cos(C)*D,g,w+Math.sin(C)*D),l.push(_*2,f*3.5)}}const u=29;for(let d=0;d<34;d++)for(let f=0;f<28;f++){const g=d*u+f,v=g+1,m=(d+1)*u+f,p=m+1;c.push(g,p,v,g,m,p)}const h=new ge;return h.setAttribute("position",new Xt(a,3)),h.setAttribute("uv",new Xt(l,2)),h.setIndex(c),h.computeVertexNormals(),h}function Pr(i,t){const e=new Ue(i,t);e.translate(0,t*.45,0);const n=new Ue(i,t);n.rotateY(Math.PI*.48),n.rotateX(.18),n.translate(0,t*.45,0);const s=e.getAttribute("position"),r=n.getAttribute("position"),o=e.getAttribute("uv"),a=n.getAttribute("uv"),l=e.getAttribute("normal"),c=n.getAttribute("normal"),u=new Float32Array((s.count+r.count)*3);u.set(s.array,0),u.set(r.array,s.count*3);const h=new Float32Array((o.count+a.count)*2);h.set(o.array,0),h.set(a.array,o.count*2);const d=new Float32Array((l.count+c.count)*3);d.set(l.array,0),d.set(c.array,l.count*3);const f=e.getIndex().array,g=n.getIndex().array,v=new Uint16Array(f.length+g.length);v.set(f,0);for(let p=0;p<g.length;p++)v[f.length+p]=g[p]+s.count;const m=new ge;return m.setAttribute("position",new Ne(u,3)),m.setAttribute("uv",new Ne(h,2)),m.setAttribute("normal",new Ne(d,3)),m.setIndex(new Ne(v,1)),m}function fv(i){const t=new te;t.name="ForestRoot";const e=dv(20263609),n=Qg(),s=Ft(i,{map:n,shadowMultiply:[.42,.44,.56],warmRimStrength:.25,lampInfluence:1,skyStrength:.78,wetSpecular:.2,grainStrength:.025}),r=new we({side:Be,depthWrite:!1,uniforms:{uTopCol:{value:new wt(Tt.colors.skyTop)},uMistCol:{value:new wt(Tt.colors.skyMist)},uBotCol:{value:new wt(Tt.colors.skyBottom)}},vertexShader:`
      varying vec3 vLocalDir;
      void main() {
        vLocalDir = normalize(position);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform vec3 uTopCol;
      uniform vec3 uMistCol;
      uniform vec3 uBotCol;
      varying vec3 vLocalDir;
      void main() {
        float h = vLocalDir.y;
        float mistBand = exp(-pow((h - 0.12) * 4.8, 2.0));
        vec3 base = mix(uBotCol, uTopCol, smoothstep(-0.15, 0.55, h));
        vec3 col = mix(base, uMistCol, mistBand * 0.90);
        gl_FragColor = vec4(col, 1.0);
      }
    `}),o=new H(new he(54,32,20),r);o.raycast=()=>{},t.add(o);const a=new te;a.position.set(...Tt.anchors.leftTreePos);const l=new H(fc(8,.56,.38,-.14,4.2),s);l.castShadow=!0,l.receiveShadow=!0,a.add(l);const c=(Z,I,G,T)=>{const at=new tn(I.map(ct=>new A(...ct))),O=new Mi(at,14,G,8,!1),nt=O.getAttribute("position"),K=new A;for(let ct=0;ct<nt.count;ct++){const E=Math.floor(ct/9)/14;at.getPointAt(qt.clamp(E,0,1),K);const M=qt.lerp(1,T/G,E);nt.setXYZ(ct,K.x+(nt.getX(ct)-K.x)*M,K.y+(nt.getY(ct)-K.y)*M,K.z+(nt.getZ(ct)-K.z)*M)}O.computeVertexNormals();const vt=new H(O,s);vt.castShadow=!0,Z.add(vt)};c(a,[[.1,2.75,0],[.85,3.15,-.15],[1.65,3.45,-.35]],.14,.04),c(a,[[-.1,2.25,-.1],[-.95,2.65,-.45],[-1.75,2.95,-.65]],.13,.04),c(a,[[.05,3.55,.15],[.95,3.92,.35],[1.85,4.05,.25]],.12,.035),t.add(a);const u=new te;u.position.set(...Tt.anchors.rightTreePos);const h=new H(fc(8,.58,.4,.14,1.4),s);h.castShadow=!0,h.receiveShadow=!0,u.add(h),c(u,[[-.15,2.85,-.05],[-.95,3.22,-.25],[-1.75,3.48,-.35]],.14,.04),c(u,[[.12,2.15,-.1],[.95,2.55,-.35],[1.85,2.85,-.55]],.13,.04),c(u,[[-.1,3.65,.12],[-1.05,3.98,.22],[-1.95,4.1,.15]],.12,.035),t.add(u);const d=Ft(i,{color:Tt.colors.distantTrunk,shadowMultiply:[.46,.52,.65],warmRimStrength:.06,lampInfluence:.35,skyStrength:.72,wetSpecular:.04,grainStrength:.015}),f=[],g=(Z,I)=>{const G=mi(Z);return!(Math.abs(I-G)<an+1.05||Z>-3.1&&Z<2.2&&I>-1.35&&I<G||I>G&&(Math.abs(Z)<12.5&&I<20.5||I-G<an+5.2))};for(let Z=0;Z<220;Z++){const I=(e()-.5)*56,G=-22+e()*52;g(I,G)&&f.push({x:I,z:G,r:.16+e()*.28,h:7.5+e()*5,tilt:(e()-.5)*.055})}const v=new ee(.72,1.15,1,10);v.translate(0,.5,0);const m=new xn(v,d,f.length),p=new Ee,w=new wt;f.forEach((Z,I)=>{p.position.set(Z.x,0,Z.z),p.rotation.set(0,e()*Math.PI*2,Z.tilt),p.scale.set(Z.r,Z.h,Z.r),p.updateMatrix(),m.setMatrixAt(I,p.matrix)}),m.instanceMatrix.needsUpdate=!0,t.add(m);const y=Fo("bush"),_=Fo("canopy"),C=Fo("ivy"),R=Ft(i,{map:y,alphaTest:.32,side:Te,shadowMultiply:[.46,.55,.62],warmRimStrength:.22,lampInfluence:1.48,skyStrength:.92,windSway:.05}),P=Ft(i,{map:_,alphaTest:.28,side:Te,shadowMultiply:[.44,.54,.66],warmRimStrength:.14,lampInfluence:.85,skyStrength:.88,windSway:.04}),D=Ft(i,{map:C,alphaTest:.3,side:Te,shadowMultiply:[.44,.54,.58],warmRimStrength:.22,lampInfluence:1.25,skyStrength:.88,windSway:.03}),S=new Ue(.46,.46),x=[],L=[{pos:Tt.anchors.leftTreePos,r:.52,dir:1},{pos:Tt.anchors.rightTreePos,r:.54,dir:-1}];for(const Z of L)for(let I=0;I<28;I++){const G=I/28,T=.55+G*3.85,at=Z.dir*(G*Math.PI*2.2-.8)+(e()-.5)*.35,O=qt.lerp(Z.r,Z.r*.78,G)+.05;x.push({pos:new A(Z.pos[0]+Math.cos(at)*O,T,Z.pos[2]+Math.sin(at)*O),rot:new nn((e()-.5)*.25,-at+Math.PI*.5,(e()-.5)*.4),sc:.72+e()*.65,col:e()>.45?"#355e34":"#23462c"})}const U=new xn(S,D,x.length);x.forEach((Z,I)=>{p.position.copy(Z.pos),p.rotation.copy(Z.rot),p.scale.setScalar(Z.sc),p.updateMatrix(),U.setMatrixAt(I,p.matrix),U.setColorAt(I,w.set(Z.col))}),U.instanceMatrix.needsUpdate=!0,U.instanceColor&&(U.instanceColor.needsUpdate=!0),t.add(U);const F=(Z,I,G)=>Z>-2.15&&Z<2.35&&G>-2.05&&G<1.85&&I<4.15,k=[];for(const Z of f){if(Z.z>4&&Math.abs(Z.x)<12&&Z.z<19.5)continue;const I=4;for(let G=0;G<I;G++){const T=G/(I-1),at=qt.lerp(1.95,Math.min(Z.h*.66,5.4),T)+(e()-.5)*.55,O=(1.15-T*.35)*(.75+Z.r*2.2),nt=G===0?2:3;for(let K=0;K<nt;K++){const vt=e()*Math.PI*2,ct=(.18+e()*.85)*O,E=Z.x+Math.cos(vt)*ct,M=at+(e()-.5)*.35,V=Z.z+Math.sin(vt)*ct;if(F(E,M,V))continue;const st=Math.hypot(Z.x,Z.z)<6.8&&at<3.6?["#325838","#264a34","#3f673a"]:["#183430","#1d3d36","#132a2a","#24473b"];k.push({x:E,y:M,z:V,sc:(.95+e()*.95)*(1.05-T*.22),col:st[Math.floor(e()*st.length)]})}}}const j=Pr(1.05,.92),X=new xn(j,P,k.length);k.forEach((Z,I)=>{p.position.set(Z.x,Z.y,Z.z),p.rotation.set((e()-.5)*.45,e()*Math.PI*2,(e()-.5)*.38),p.scale.setScalar(Z.sc),p.updateMatrix(),X.setMatrixAt(I,p.matrix),X.setColorAt(I,w.set(Z.col))}),X.instanceMatrix.needsUpdate=!0,X.instanceColor&&(X.instanceColor.needsUpdate=!0),t.add(X);const et=[{x:-3.2,y:.45,z:-.75,rx:1.2,ry:.7,rz:.9,count:105,warmBias:.15},{x:-1.7,y:.46,z:-1.35,rx:1.3,ry:.72,rz:.9,count:115,warmBias:.3},{x:.1,y:.46,z:-1.65,rx:1.5,ry:.7,rz:.9,count:120,warmBias:.65},{x:1.9,y:.5,z:-1.15,rx:1.3,ry:.74,rz:.9,count:120,warmBias:.75},{x:3.3,y:.48,z:-.55,rx:1.2,ry:.7,rz:.9,count:105,warmBias:.35},{x:-3.8,y:.54,z:-3.5,rx:2.3,ry:.84,rz:1.5,count:115,warmBias:0},{x:-.4,y:.54,z:-3.9,rx:2.6,ry:.85,rz:1.6,count:125,warmBias:.1},{x:3.2,y:.56,z:-3.6,rx:2.3,ry:.85,rz:1.5,count:115,warmBias:.1},{x:-2.4,y:.64,z:-6.2,rx:3.2,ry:.94,rz:1.8,count:105,warmBias:0},{x:2.2,y:.64,z:-6.2,rx:3.2,ry:.94,rz:1.8,count:105,warmBias:0}];for(let Z=-22;Z<=22;Z+=4.2){const I=mi(Z);Math.abs(Z)>3.6&&et.push({x:Z+(e()-.5)*1.2,y:.46,z:I-an-1.15-e()*.9,rx:1.35,ry:.68,rz:.95,count:60,warmBias:.15}),Math.abs(Z)>8.5&&et.push({x:Z+(e()-.5)*1.2,y:.46,z:I+an+2.4+e()*1.2,rx:1.4,ry:.68,rz:1,count:60,warmBias:.15})}et.push({x:-5,y:.58,z:20.4,rx:3,ry:.84,rz:1.6,count:80,warmBias:0},{x:0,y:.58,z:20.6,rx:3,ry:.84,rz:1.6,count:80,warmBias:0},{x:5,y:.58,z:20.4,rx:3,ry:.84,rz:1.6,count:80,warmBias:0});const q=et.reduce((Z,I)=>Z+I.count,0),ut=Pr(.56,.48),ft=new xn(ut,R,q);let gt=0;for(const Z of et)for(let I=0;I<Z.count;I++){const G=e()*Math.PI*2,T=e()*.94,at=Math.sqrt(1-T*T),O=.25+e()*.78,nt=Z.x+Math.cos(G)*at*Z.rx*O,K=Math.max(0,Z.y*.48+T*Z.ry*O-.14),vt=Z.z+Math.sin(G)*at*Z.rz*O;p.position.set(nt,K,vt),p.rotation.set((e()-.5)*.45,e()*Math.PI*2,(e()-.5)*.35);const ct=.75+e()*.75;p.scale.set(ct,ct,ct),p.updateMatrix(),ft.setMatrixAt(gt,p.matrix);const E=qt.clamp(T*.8+Z.warmBias*.6,0,1);Z.warmBias>.45&&E>.5?w.set("#557539").lerp(new wt("#274736"),e()*.35):E>.45?w.set("#284c3e").lerp(new wt("#3b5d42"),e()*.5):w.set("#142a28").lerp(new wt("#1d3a36"),e()*.6),ft.setColorAt(gt,w),gt++}ft.instanceMatrix.needsUpdate=!0,ft.instanceColor&&(ft.instanceColor.needsUpdate=!0),t.add(ft);const Nt=[{x:-3.2,y:3.35,z:-1.45,rx:2.1,ry:1.05,rz:1.4,count:135},{x:-4.4,y:2.25,z:-2.1,rx:1.8,ry:.95,rz:1.3,count:95},{x:2.8,y:3.35,z:-1.35,rx:2.1,ry:1.05,rz:1.4,count:140},{x:4.2,y:2.25,z:-2,rx:1.8,ry:.95,rz:1.3,count:95},{x:-2.6,y:2.35,z:-4.2,rx:2.3,ry:1.05,rz:1.6,count:105},{x:0,y:2.55,z:-5.6,rx:2.8,ry:1.05,rz:1.8,count:95},{x:2.8,y:2.35,z:-4.1,rx:2.3,ry:1.05,rz:1.6,count:105},{x:0,y:3.85,z:-3.2,rx:3.8,ry:1.05,rz:1.9,count:145},{x:-7.2,y:3.5,z:-2.8,rx:4.2,ry:1.45,rz:3,count:120},{x:7.2,y:3.5,z:-2.8,rx:4.2,ry:1.45,rz:3,count:120},{x:0,y:5,z:22.2,rx:14.5,ry:1.4,rz:3.5,count:130}],Vt=[];for(const Z of Nt)for(let I=0;I<Z.count;I++){const G=e()*Math.PI*2,T=Math.sqrt(e()),at=Z.x+Math.cos(G)*T*Z.rx,O=Z.y+(e()-.5)*Z.ry,nt=Z.z+Math.sin(G)*T*Z.rz;F(at,O,nt)||Vt.push({x:at,y:O,z:nt,sc:.85+e()*.95,col:e()>.5?"#204237":"#152e2d"})}const J=Pr(.95,.85),ot=new xn(J,P,Vt.length);Vt.forEach((Z,I)=>{p.position.set(Z.x,Z.y,Z.z),p.rotation.set((e()-.5)*.5,e()*Math.PI*2,(e()-.5)*.4),p.scale.setScalar(Z.sc),p.updateMatrix(),ot.setMatrixAt(I,p.matrix),ot.setColorAt(I,w.set(Z.col))}),ot.instanceMatrix.needsUpdate=!0,ot.instanceColor&&(ot.instanceColor.needsUpdate=!0),t.add(ot);const mt=tv(),lt=Ft(i,{map:mt,alphaTest:.3,side:Te,shadowMultiply:[.46,.56,.52],warmRimStrength:.1,lampInfluence:.95,skyStrength:.82,windSway:.08}),At=[{x:-2.65,y:0,z:.15,sx:.68,sy:.56,ry:.25,color:"#39613b"},{x:-2.28,y:0,z:.02,sx:.56,sy:.46,ry:-.2,color:"#477041"},{x:-1.78,y:0,z:.08,sx:.54,sy:.44,ry:.45,color:"#4d7743"},{x:-1.25,y:0,z:.02,sx:.56,sy:.48,ry:-.35,color:"#4c7542"},{x:-.82,y:0,z:-.25,sx:.62,sy:.52,ry:.2,color:"#3f683d"},{x:.95,y:0,z:-.15,sx:.64,sy:.54,ry:-.3,color:"#456f3f"},{x:1.38,y:0,z:.18,sx:.62,sy:.52,ry:.22,color:"#4e7944"},{x:2.35,y:0,z:.35,sx:.72,sy:.62,ry:-.45,color:"#3a623a"},{x:2.85,y:0,z:-.25,sx:.76,sy:.65,ry:.3,color:"#2f5335"},{x:-3.2,y:0,z:mi(-3.2)+an+.55,sx:.72,sy:.62,ry:.4,color:"#2a4d3a"},{x:3.4,y:0,z:mi(3.4)+an+.55,sx:.72,sy:.62,ry:-.4,color:"#2d523d"}],Gt=Pr(.7,.72),ht=new xn(Gt,lt,At.length);return At.forEach((Z,I)=>{p.position.set(Z.x,Z.y,Z.z),p.rotation.set(.06,Z.ry,0),p.scale.set(Z.sx,Z.sy,Z.sx),p.updateMatrix(),ht.setMatrixAt(I,p.matrix),ht.setColorAt(I,w.set(Z.color))}),ht.instanceMatrix.needsUpdate=!0,ht.instanceColor&&(ht.instanceColor.needsUpdate=!0),t.add(ht),t}function pv(i){return new we({uniforms:{uTime:i.uTime,uLampPos:i.uLampPos,uLampColor:i.uLampColor,uLampIntensity:i.uLampIntensity,uFogColor:i.uFogColor,uFogDensity:i.uFogDensity,uBusCabinPos:i.uBusCabinPos,uBusCabinColor:i.uBusCabinColor,uBusCabinIntensity:i.uBusCabinIntensity,uBusHeadPos:i.uBusHeadPos,uBusHeadDir:i.uBusHeadDir,uBusHeadIntensity:i.uBusHeadIntensity,uBusDoorPos:i.uBusDoorPos,uBusDoorGlow:i.uBusDoorGlow,uClickRipples:i.uClickRipples,uAsphaltDry:{value:new wt(Tt.colors.asphaltDry)},uAsphaltWet:{value:new wt(Tt.colors.asphaltWet)},uRoadLine:{value:new wt("#8e918a")},uMudDark:{value:new wt(Tt.colors.mudWetDark)},uMudWarm:{value:new wt("#5a4834")},uGrassTint:{value:new wt("#14271e")},uPuddleSky:{value:new wt("#2a4569")},uPuddleWarm:{value:new wt("#f7bc58")},uRoadHalfWidth:{value:an},uTotoroPos:{value:new W(Tt.anchors.totoroPos[0],Tt.anchors.totoroPos[2])},uBusStopPos:{value:new W(Tt.anchors.busStopPos[0],Tt.anchors.busStopPos[2])},uChibiPos:{value:new W(Tt.anchors.chibiTotoroPos[0],Tt.anchors.chibiTotoroPos[2])},uLampPolePos:{value:new W(Tt.anchors.lampPolePos[0],Tt.anchors.lampPolePos[2])},uMossPos:{value:new W(Tt.anchors.mossMoundPos[0],Tt.anchors.mossMoundPos[2])},uLeftTreePos:{value:new W(Tt.anchors.leftTreePos[0],Tt.anchors.leftTreePos[2])},uRightTreePos:{value:new W(Tt.anchors.rightTreePos[0],Tt.anchors.rightTreePos[2])}},vertexShader:`
      varying vec3 vWorldPos;
      varying vec3 vWorldNormal;

      void main() {
        vec4 worldPos = modelMatrix * vec4(position, 1.0);
        vWorldPos = worldPos.xyz;
        vWorldNormal = normalize(mat3(modelMatrix) * normal);
        gl_Position = projectionMatrix * viewMatrix * worldPos;
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform vec3 uLampPos;
      uniform vec3 uLampColor;
      uniform float uLampIntensity;
      uniform vec3 uFogColor;
      uniform float uFogDensity;
      uniform vec3 uBusCabinPos;
      uniform vec3 uBusCabinColor;
      uniform float uBusCabinIntensity;
      uniform vec3 uBusHeadPos;
      uniform vec3 uBusHeadDir;
      uniform float uBusHeadIntensity;
      uniform vec3 uBusDoorPos;
      uniform float uBusDoorGlow;
      uniform vec4 uClickRipples[4];

      uniform vec3 uAsphaltDry;
      uniform vec3 uAsphaltWet;
      uniform vec3 uRoadLine;
      uniform vec3 uMudDark;
      uniform vec3 uMudWarm;
      uniform vec3 uGrassTint;
      uniform vec3 uPuddleSky;
      uniform vec3 uPuddleWarm;
      uniform float uRoadHalfWidth;
      uniform vec2 uTotoroPos;
      uniform vec2 uBusStopPos;
      uniform vec2 uChibiPos;
      uniform vec2 uLampPolePos;
      uniform vec2 uMossPos;
      uniform vec2 uLeftTreePos;
      uniform vec2 uRightTreePos;

      varying vec3 vWorldPos;
      varying vec3 vWorldNormal;

      float hash21(vec2 p) {
        p = fract(p * vec2(127.1, 311.7));
        p += dot(p, p + 34.23);
        return fract(p.x * p.y);
      }

      float noise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(hash21(i), hash21(i + vec2(1.0, 0.0)), f.x),
          mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), f.x),
          f.y
        );
      }

      float fbm(vec2 p) {
        float v = 0.0;
        float amp = 0.5;
        mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
        for (int i = 0; i < 4; i++) {
          v += amp * noise(p);
          p = rot * p * 2.05;
          amp *= 0.5;
        }
        return v;
      }

      float puddleEllipse(vec2 xz, vec2 center, vec2 radii, float warp) {
        vec2 d = (xz - center) / radii;
        return 1.0 - smoothstep(0.46, 1.04, length(d) + warp * 0.28);
      }

      // 物理扩散同心波包解析梯度 (dH/dx, dH/dz) 与波峰强度 z
      vec3 evalWavePacket(vec2 xz, vec2 center, float age, float maxRad, float freq, float width, float amp) {
        if (age <= 0.0 || age >= 1.0) return vec3(0.0);
        vec2 diff = xz - center;
        float r = length(diff);
        float front = age * maxRad;
        float distFromFront = r - front;
        if (abs(distFromFront) > width * 2.8) return vec3(0.0);

        float env = exp(-pow(distFromFront / width, 2.0));
        float timeFade = smoothstep(0.0, 0.06, age) * pow(1.0 - age, 1.35);
        float radDecay = 1.0 / (0.28 + r * 2.0);
        float phase = distFromFront * freq;
        // 多圈细密波列梯度（正负坡面在光照下形成真实水波亮暗边！）
        float slope = -sin(phase) * env * timeFade * radDecay * amp;
        float crest = max(cos(phase), 0.0) * env * timeFade * radDecay * amp;
        vec2 dir = diff / max(r, 0.0005);
        return vec3(dir * slope, crest);
      }

      // 计算 14 组雨滴自然交叠波包 + 4 组点击水洼交互涟漪 + 细微风吹微澜的真实法线斜率
      vec3 computeWaterSurface(vec2 xz, float t) {
        vec2 grad = vec2(0.0);
        float crestSum = 0.0;

        for (int i = 0; i < 14; i++) {
          float fi = float(i);
          float rate = 0.62 + fract(fi * 0.173) * 0.34;
          float life = fract(t * rate + fi * 0.293);
          float cycle = floor(t * rate + fi * 0.293);
          vec2 seed = vec2(fi * 19.7 + cycle * 13.1, fi * 31.3 + cycle * 9.7);

          vec2 center;
          float maxR;
          if (i < 8) {
            // 龙猫脚前与路灯下方主水洼密集细腻水波
            center = vec2(
              mix(-1.25, 1.15, hash21(seed)),
              mix(0.42, 1.82, hash21(seed + 5.3))
            );
            maxR = 0.44 + hash21(seed + 2.1) * 0.28;
          } else {
            // 路边及远端小积水自然雨点涟漪
            center = vec2(
              mix(-3.8, 3.6, hash21(seed)),
              mix(0.55, 4.1, hash21(seed + 5.3))
            );
            maxR = 0.48 + hash21(seed + 2.1) * 0.32;
          }

          vec3 wp = evalWavePacket(xz, center, life, maxR, 48.0, 0.095, 0.58);
          grad += wp.xy;
          crestSum += wp.z;
        }

        // 交互点击水洼激起的清晰大涟漪
        for (int k = 0; k < 4; k++) {
          vec4 cr = uClickRipples[k];
          if (cr.w > 0.001) {
            float age = (t - cr.z) / 1.85;
            vec3 cwp = evalWavePacket(xz, cr.xy, age, 1.45, 36.0, 0.16, 1.15 * cr.w);
            grad += cwp.xy;
            crestSum += cwp.z * 1.15;
          }
        }

        // 极细腻雨夜微风毛细水纹（打破死板镜面，赋予流动空气感）
        float capX = cos(xz.x * 24.0 + t * 2.2) * sin(xz.y * 19.0 - t * 1.6) * 0.018;
        float capZ = sin(xz.x * 21.0 - t * 1.9) * cos(xz.y * 25.0 + t * 2.0) * 0.018;
        grad += vec2(capX, capZ);

        return vec3(grad, clamp(crestSum, 0.0, 1.6));
      }

      void main() {
        vec2 xz = vWorldPos.xz;
        float n1 = fbm(xz * 1.45);
        float n2 = fbm(xz * 6.0 + 4.2);
        float grit = noise(xz * 48.0);
        float pebble = noise(xz * 96.0 + 7.3);

        // 1. 弯曲乡间湿润公路（centerZ = 3.55 + sin(x*0.08)*1.05，站台候车区留足空间）
        float roadZ = 3.55 + sin(xz.x * 0.08) * 1.05;
        float roadOffset = xz.y - roadZ;
        float absOff = abs(roadOffset);
        float edgeJitter = (n1 - 0.5) * 0.24 + (n2 - 0.5) * 0.08;
        float roadMask = 1.0 - smoothstep(uRoadHalfWidth - 0.18, uRoadHalfWidth + 0.22, absOff + edgeJitter);

        float shoulderZ = smoothstep(-1.15, -0.15, xz.y) * (1.0 - roadMask) * step(xz.y, roadZ);
        float shoulderX = smoothstep(5.5, 2.5, abs(xz.x + 0.4));
        float northShoulder = shoulderZ * shoulderX;

        // 2. 宽广温馨路灯照明池（温柔覆盖站牌底座、小白龙猫、大龙猫脚前水洼与两侧野草）
        vec3 toLamp = uLampPos - vWorldPos;
        float lampDist = length(toLamp);
        float lampSpot = 1.0 / (1.0 + 0.095 * lampDist + 0.042 * lampDist * lampDist);
        vec2 poolDelta = (xz - vec2(-0.35, 0.85)) / vec2(3.15, 2.25);
        float warmPool = exp(-dot(poolDelta, poolDelta)) * uLampIntensity;

        float dLampL = 1.0 / (1.0 + 0.35 * pow(length(xz - vec2(-14.5, 3.55 + sin(-14.5 * 0.08) * 1.05 - 1.6)), 2.0));
        float dLampR = 1.0 / (1.0 + 0.35 * pow(length(xz - vec2(15.0, 3.55 + sin(15.0 * 0.08) * 1.05 - 1.6)), 2.0));
        float distantGlow = (dLampL + dLampR) * 0.55;

        // 2b. 班车暖光车厢倒影、开门暖光地毯与车头大灯照射路面
        float busCabinPool = 0.0;
        float busDoorCarpet = 0.0;
        float busHeadBeam = 0.0;
        if (uBusCabinIntensity > 0.001) {
          vec2 dCab = (xz - uBusCabinPos.xz) / vec2(3.6, 2.35);
          busCabinPool = exp(-dot(dCab, dCab)) * uBusCabinIntensity;
          if (uBusDoorGlow > 0.001) {
            vec2 dDoor = (xz - uBusDoorPos.xz) / vec2(1.35, 1.45);
            busDoorCarpet = exp(-dot(dDoor, dDoor)) * uBusDoorGlow;
          }
        }
        if (uBusHeadIntensity > 0.001) {
          vec2 headXZ = uBusHeadPos.xz;
          vec2 hFwd = normalize(uBusHeadDir.xz);
          vec2 hRight = vec2(-hFwd.y, hFwd.x);
          vec2 rel = xz - headXZ;
          float along = dot(rel, hFwd);
          float across = dot(rel, hRight);
          if (along > -0.2 && along < 12.0) {
            float halfW = 0.85 + along * 0.24;
            float sideFade = exp(-pow(across / halfW, 2.0) * 1.4);
            float distFade = smoothstep(-0.1, 0.6, along) * exp(-along * 0.20);
            busHeadBeam = sideFade * distFade * uBusHeadIntensity;
          }
        }

        // 3. 柔和接触阴影
        float footL = exp(-dot((xz - (uTotoroPos + vec2(-0.22, 0.14))) / vec2(0.36, 0.26), (xz - (uTotoroPos + vec2(-0.22, 0.14))) / vec2(0.36, 0.26)));
        float footR = exp(-dot((xz - (uTotoroPos + vec2(0.22, 0.14))) / vec2(0.36, 0.26), (xz - (uTotoroPos + vec2(0.22, 0.14))) / vec2(0.36, 0.26)));
        float totoroContact = 1.0 - 0.72 * clamp(footL + footR, 0.0, 1.0);
        float busContact = 1.0 - 0.65 * exp(-dot((xz - uBusStopPos) / vec2(0.30, 0.24), (xz - uBusStopPos) / vec2(0.30, 0.24)));
        float chibiContact = 1.0 - 0.55 * exp(-dot((xz - uChibiPos) / vec2(0.20, 0.18), (xz - uChibiPos) / vec2(0.20, 0.18)));
        float poleContact = 1.0 - 0.65 * exp(-dot((xz - uLampPolePos) / vec2(0.26, 0.24), (xz - uLampPolePos) / vec2(0.26, 0.24)));
        float mossContact = 1.0 - 0.60 * exp(-dot((xz - uMossPos) / vec2(0.95, 0.55), (xz - uMossPos) / vec2(0.95, 0.55)));
        float treeContactL = 1.0 - 0.55 * exp(-dot((xz - uLeftTreePos) / vec2(0.95, 0.75), (xz - uLeftTreePos) / vec2(0.95, 0.75)));
        float treeContactR = 1.0 - 0.55 * exp(-dot((xz - uRightTreePos) / vec2(1.15, 0.85), (xz - uRightTreePos) / vec2(1.15, 0.85)));
        float contactShadow = totoroContact * busContact * chibiContact * poleContact * mossContact * treeContactL * treeContactR;

        // 4. 湿润乡间沥青碎石路面（柔和做旧路肩线，去掉生硬刺眼白杠，更贴合林间雨夜氛围）
        vec3 asphaltBase = mix(uAsphaltWet, uAsphaltDry, grit * 0.55 + n1 * 0.25);
        float tireRut = exp(-pow((absOff - 1.02) * 3.4, 2.0));
        asphaltBase = mix(asphaltBase, uAsphaltWet * 0.72, tireRut * 0.45);

        // 斑驳做旧乡间标线（在站台主水洼处自然淡隐，不破坏水洼与站台浑然一体感）
        float stopFade = smoothstep(1.2, 4.2, length(xz - vec2(-0.3, 0.7)));
        float edgeLineMask = smoothstep(0.052, 0.022, abs(absOff - (uRoadHalfWidth - 0.22))) * mix(0.22, 0.85, stopFade);
        float dashCycle = fract(xz.x * 0.24);
        float dashOn = smoothstep(0.02, 0.06, dashCycle) * (1.0 - smoothstep(0.46, 0.50, dashCycle));
        float centerLineMask = smoothstep(0.054, 0.024, absOff) * dashOn;
        float paintWear = smoothstep(0.32, 0.78, n2 * 0.65 + grit * 0.45);
        float roadLines = clamp(edgeLineMask * 0.55 + centerLineMask * 0.72, 0.0, 1.0) * (0.30 + 0.35 * paintWear);

        vec3 asphaltColor = mix(asphaltBase, uRoadLine, roadLines * 0.48);
        asphaltColor *= (1.0 + uLampColor * (lampSpot * 1.45 * uLampIntensity + distantGlow * 0.85) * 0.64);
        asphaltColor += uLampColor * (warmPool * 0.11);
        asphaltColor += uBusCabinColor * (busCabinPool * 0.22 + busDoorCarpet * 0.34);
        asphaltColor += vec3(1.0, 0.87, 0.60) * (busHeadBeam * 0.32);

        // 5. 候车湿润泥土与细碎雨石反光 + 林间深翠苔土
        vec3 mudColor = mix(uMudDark, uMudWarm, warmPool * 0.90 + busDoorCarpet * 0.65 + n1 * 0.16);
        mudColor *= (1.0 + uLampColor * lampSpot * 0.75 * uLampIntensity);
        mudColor += uBusCabinColor * (busDoorCarpet * 0.24 + busCabinPool * 0.12);

        vec3 forestGround = mix(uGrassTint * 0.82, uMudDark * 0.72, n1 * 0.45);
        forestGround *= (1.0 + uLampColor * lampSpot * 0.36 * uLampIntensity);
        forestGround += uBusCabinColor * (busCabinPool * 0.08 + busHeadBeam * 0.10);

        vec3 dryTerrain = mix(forestGround, mudColor, northShoulder);
        dryTerrain = mix(dryTerrain, asphaltColor, roadMask);

        // 湿润微粒砾石在路灯下呈现的细腻晶莹微闪（还原参考视频地面湿润颗粒氛围）
        float wetSparkle = smoothstep(0.76, 0.94, pebble) * smoothstep(0.45, 0.85, grit) * (warmPool * 0.85 + busCabinPool * 0.5);
        dryTerrain += uLampColor * (wetSparkle * 0.16);
        dryTerrain *= contactShadow;

        // 6. 写实水洼形状与真实物理法线水波反射
        float warp = (n1 - 0.5) * 1.55 + (n2 - 0.5) * 0.48;
        float pHero = puddleEllipse(xz, vec2(-0.10, 1.25), vec2(1.75, 0.86), warp);
        float pBus = puddleEllipse(xz, vec2(-1.80, 0.96), vec2(0.76, 0.38), warp);
        float pRoadL = puddleEllipse(xz, vec2(-2.65, 3.25), vec2(1.30, 0.52), warp);
        float pRoadR = puddleEllipse(xz, vec2(2.45, 3.05), vec2(1.25, 0.48), warp);
        float pRoadFbm = smoothstep(0.66, 0.84, n1 * 0.72 + tireRut * 0.28) * roadMask;

        float puddleRaw = clamp(max(max(pHero, pBus), max(max(pRoadL, pRoadR), pRoadFbm)), 0.0, 1.0);
        puddleRaw *= clamp(roadMask + northShoulder, 0.0, 1.0);

        // 水洼周边真实的湿泥深色浸润边缘
        float wetRim = smoothstep(0.14, 0.42, puddleRaw) * (1.0 - smoothstep(0.42, 0.62, puddleRaw));
        dryTerrain *= (1.0 - wetRim * 0.34);

        float puddleMask = smoothstep(0.32, 0.60, puddleRaw);
        vec3 V = normalize(cameraPosition - vWorldPos);
        vec3 L_lamp = normalize(uLampPos - vWorldPos);

        vec3 color = dryTerrain;
        if (puddleMask > 0.002) {
          vec3 waterSurf = computeWaterSurface(xz, uTime);
          vec2 grad = waterSurf.xy;
          float crest = waterSurf.z;
          // 真实水波扰动法线
          vec3 Nw = normalize(vec3(grad.x * 1.45, 1.0, grad.y * 1.45));
          vec3 R = reflect(-V, Nw);

          float ndv = max(dot(Nw, V), 0.0);
          float fresnel = 0.14 + 0.86 * pow(1.0 - ndv, 3.2);

          // 倒映暮夜微亮蓝天与深林剪影
          float skyReflMask = smoothstep(-0.05, 0.55, R.y);
          vec3 waterDarkBed = dryTerrain * 0.44;
          vec3 skyReflection = mix(vec3(0.08, 0.13, 0.21), uPuddleSky * 1.05, skyReflMask);

          // 真实镜面反射正上方暖金路灯光斑（随水波法线扭曲摇曳、拉出波光粼粼光柱！）
          float reflAlign = max(dot(R, L_lamp), 0.0);
          float lampMirrorTight = pow(reflAlign, 28.0);
          float lampMirrorBroad = pow(reflAlign, 5.2);
          // 叠加真实空间位置衰减，保证高光集中于水洼中路灯的真实倒影区域
          float mirrorZone = exp(-dot((xz - vec2(0.02, 1.08)) / vec2(1.42, 0.92), (xz - vec2(0.02, 1.08)) / vec2(1.42, 0.92)));
          vec3 lampReflCol = uPuddleWarm * ((lampMirrorTight * 1.65 + lampMirrorBroad * 0.82 * mirrorZone) * uLampIntensity);

          // 真实水波波峰亮边与波谷暗边（核心：让每一圈水波都具有清晰立体质感！）
          vec3 H_lamp = normalize(L_lamp + V);
          float ringLampSpec = pow(max(dot(Nw, H_lamp), 0.0), 56.0) * (0.45 + mirrorZone * 1.35) * uLampIntensity;
          vec3 H_sky = normalize(normalize(vec3(-0.25, 0.90, 0.35)) + V);
          float ringSkySpec = pow(max(dot(Nw, H_sky), 0.0), 34.0);
          float slopeMag = clamp(length(grad) * 2.2, 0.0, 1.0);

          // 龙猫在水洼中柔和的深色剪影倒影
          float totoroReflShadow = 1.0 - 0.42 * exp(-dot((xz - vec2(0.0, 0.88)) / vec2(0.62, 0.58), (xz - vec2(0.0, 0.88)) / vec2(0.62, 0.58)));

          vec3 puddleCol = mix(waterDarkBed, skyReflection * totoroReflShadow, clamp(fresnel * 0.88 + 0.18, 0.0, 0.94));
          puddleCol += lampReflCol * mix(0.68, 1.0, totoroReflShadow);
          puddleCol += uPuddleWarm * (ringLampSpec * 1.45 + crest * mirrorZone * 0.38 * uLampIntensity);
          puddleCol += uPuddleSky * (ringSkySpec * 0.65 * (0.35 + slopeMag * 1.45) + crest * 0.24);
          puddleCol += uPuddleWarm * (distantGlow * 0.48);

          // 班车暖光在水波中的扭曲倒影
          if (uBusCabinIntensity > 0.001) {
            vec3 L_bus = normalize(uBusCabinPos - vWorldPos);
            float busRefl = pow(max(dot(R, L_bus), 0.0), 10.0) * uBusCabinIntensity;
            puddleCol += uBusCabinColor * (busRefl * 0.65 + (busCabinPool * 0.42 + busDoorCarpet * 0.58 + busHeadBeam * 0.38) * (0.78 + crest * 0.35));
          }

          color = mix(dryTerrain, puddleCol * mix(0.72, 1.0, contactShadow), puddleMask * 0.94);
        }

        // 7. 潮湿沥青掠射微高光与深靛雨雾
        vec3 H = normalize(L_lamp + V);
        float wetRoadSpec = pow(max(dot(vec3(0.0, 1.0, 0.0), H), 0.0), 22.0) * roadMask * lampSpot * (1.0 - puddleMask);
        color += uLampColor * wetRoadSpec * 0.28 * uLampIntensity;
        if (uBusCabinIntensity > 0.001) {
          vec3 Hbus = normalize(normalize(uBusCabinPos - vWorldPos) + V);
          float busSpec = pow(max(dot(vec3(0.0, 1.0, 0.0), Hbus), 0.0), 16.0) * roadMask * busCabinPool * (1.0 - puddleMask);
          color += uBusCabinColor * busSpec * 0.36;
        }

        float grain = (hash21(gl_FragCoord.xy * 0.5) - 0.5) * 0.016;
        color *= (1.0 + grain);

        float viewDist = length(cameraPosition - vWorldPos);
        float fogAmount = 1.0 - exp(-pow(viewDist * uFogDensity, 1.45));
        color = mix(color, uFogColor, clamp(fogAmount, 0.0, 0.95));

        gl_FragColor = vec4(color, 1.0);
      }
    `})}function mv(i){const t=new te;t.name="MossMoundAndFlowers",t.position.set(...Tt.anchors.mossMoundPos);const e=new he(1,40,24,0,Math.PI*2,0,Math.PI*.54),n=e.getAttribute("position");for(let u=0;u<n.count;u++){const h=n.getX(u),d=n.getY(u),f=n.getZ(u),g=1+Math.sin(h*4.5+f*3.4)*.11+Math.cos(f*6-h*3.1)*.08+Math.sin(h*11-f*9)*.025;n.setXYZ(u,h*.88*g,Math.max(0,d*.28*g),f*.48*g)}e.computeVertexNormals();const s=Ft(i,{map:ev(),shadowMultiply:[.42,.5,.42],warmRimStrength:.18,lampInfluence:.78,skyStrength:.86,wetSpecular:.08,velvetFuzz:.28,grainStrength:.035}),r=new H(e,s);r.rotation.y=-.18,r.receiveShadow=!0,r.castShadow=!0,t.add(r);const o=Ft(i,{color:"#32582c",shadowMultiply:[.5,.6,.5],lampInfluence:.85}),a=Ft(i,{color:"#ece6da",shadowMultiply:[.68,.72,.78],lampInfluence:.95,emissiveColor:"#dcd5c6",emissiveIntensity:.08}),l=Ft(i,{color:"#e6b8c4",shadowMultiply:[.68,.68,.74],lampInfluence:.95}),c=[[-.45,.22,-.32,!0],[-.32,.26,-.38,!1],[-.18,.28,-.26,!0],[-.04,.25,-.4,!0],[.08,.29,-.3,!1],[.22,.24,-.36,!0],[.36,.21,-.28,!1],[.48,.18,-.24,!0],[-.56,.16,-.18,!1],[.14,.27,-.16,!0],[-.12,.24,-.14,!1]];for(const[u,h,d,f]of c){const g=.12+Math.abs(Math.sin(u*12))*.12,v=new H(new ee(.004,.005,g,5),o);v.position.set(u,h+g*.4,d),v.rotation.z=u*.25,t.add(v);const m=new H(new he(.022,8,6),f?a:l);m.scale.set(1.2,.55,1.2),m.position.set(u-Math.sin(u*.25)*g*.35,h+g*.88,d),t.add(m)}return t}function gv(i){const t=new te;t.name="GroundRoot";const e=72,n=140,s=new Ue(e,e,n,n);s.rotateX(-Math.PI/2);const r=s.getAttribute("position");for(let a=0;a<r.count;a++){const l=r.getX(a),c=r.getZ(a),u=mi(l),h=Math.abs(c-u);let d=0;if(h<an){const f=h/an;d=(1-f*f)*.024}else if(h<an+1.4&&c<u)d=0;else{const f=Math.max(0,h-(an+.9)),g=(Math.sin(l*.35+c*.25)+Math.cos(c*.42-l*.28))*.08,v=Math.min(f*.05,.5),m=Math.hypot(l-Tt.anchors.totoroPos[0],c-Tt.anchors.totoroPos[2]),p=Math.hypot(l-Tt.anchors.busStopPos[0],c-Tt.anchors.busStopPos[2]),w=qt.smoothstep(m,1.4,3.2)*qt.smoothstep(p,.9,2.2);d=(v+g)*w}r.setY(a,d)}s.computeVertexNormals();const o=new H(s,pv(i));return o.name="ForestRoadAndGround",o.receiveShadow=!0,t.add(o),t.add(mv(i)),{root:t,groundMesh:o}}function vv(i){const t=new te;t.name="StreetLampRoot";const e=new A(...Tt.anchors.lampPolePos),n=new A(...Tt.anchors.lampBulbPos),s=new A(n.x,n.y+.12,n.z),r=Ft(i,{color:Tt.colors.poleBronze,shadowMultiply:[.42,.48,.56],warmRimStrength:.92,lampInfluence:1.35,wetSpecular:.45,grainStrength:.01}),o=[new W(0,0),new W(.14,0),new W(.14,.055),new W(.105,.075),new W(.095,.22),new W(.068,.28),new W(.056,.42),new W(.044,.46)],a=new H(new Zn(o,24),r);a.position.copy(e),a.castShadow=!0,t.add(a);const l=new tn([new A(e.x,.42,e.z),new A(e.x,1.85,e.z),new A(e.x,3.22,e.z+.02),new A(e.x+.14,3.72,e.z+.04),new A((e.x+s.x)*.5,3.92,(e.z+s.z)*.5+.03),new A(s.x-.14,3.74,s.z-.02),s]),c=56,u=16,h=[],d=[],f=[],g=new A,v=new A,m=new A(0,0,1),p=new A,w=new A,y=new A;for(let ht=0;ht<=c;ht++){const Z=ht/c;l.getPointAt(Z,g),l.getTangentAt(Z,v).normalize(),p.crossVectors(v,m).normalize(),w.crossVectors(p,v).normalize();const I=qt.lerp(.042,.024,Math.pow(Z,.8));for(let G=0;G<=u;G++){const T=G/u*Math.PI*2;y.set(Math.cos(T)*p.x+Math.sin(T)*w.x,Math.cos(T)*p.y+Math.sin(T)*w.y,Math.cos(T)*p.z+Math.sin(T)*w.z).normalize(),h.push(g.x+I*y.x,g.y+I*y.y,g.z+I*y.z),d.push(G/u,Z)}}for(let ht=0;ht<c;ht++)for(let Z=0;Z<u;Z++){const I=ht*(u+1)+Z,G=I+1,T=(ht+1)*(u+1)+Z,at=T+1;f.push(I,at,G,I,T,at)}const _=new ge;_.setAttribute("position",new Xt(h,3)),_.setAttribute("uv",new Xt(d,2)),_.setIndex(f),_.computeVertexNormals();const C=new H(_,r);C.name="ArchedLampPost",C.castShadow=!0,t.add(C);const R=new te;R.position.copy(s),R.rotation.set(0,0,0),t.add(R);const P=Ft(i,{color:"#202c2a",shadowMultiply:[.46,.54,.64],warmRimStrength:0,lampInfluence:0,skyStrength:.95,wetSpecular:.28}),D=Ft(i,{color:"#ffe49c",emissiveColor:"#ffc856",emissiveIntensity:1.05,softFlat:!0,side:Be}),S=[new W(.305,-.116),new W(.285,-.095),new W(.215,-.042),new W(.14,.02),new W(.088,.072),new W(.056,.106),new W(.036,.13),new W(.02,.138)],x=new H(new Zn(S,36),P);x.name="LampHoodOuter",x.castShadow=!0,R.add(x);const L=new H(new jn(.302,.009,10,36),P);L.rotation.x=Math.PI/2,L.position.y=-.116,R.add(L);const U=S.slice(0,4).map(ht=>new W(ht.x*.92,ht.y-.008)),F=new H(new Zn(U,32),D);F.name="LampHoodInner",R.add(F);const k=Ft(i,{color:"#fff9dc",emissiveColor:"#ffeaad",emissiveIntensity:2.35,softFlat:!0,grainStrength:0}),j=new he(.056,20,16);j.scale(1.18,.8,1.18);const X=new H(j,k);X.name="StreetLampBulb",X.position.set(0,-.128,0),R.add(X);const et=new Tn({transparent:!0,opacity:0,depthWrite:!1,colorWrite:!1}),q=new H(new he(.42,12,10),et);q.name="StreetLampHeadHitTarget",q.position.set(0,-.08,0),R.add(q);const ut=3.65,ft=new ee(.24,2.95,ut,36,1,!0);ft.translate(-.18,-ut*.5-.115,.15);const gt=Xr(i,{color:Tt.colors.lampWarm,opacity:.29}),Nt=new H(ft,gt);Nt.raycast=()=>{},R.add(Nt);const Vt=fu(),J=new pi({map:Vt,color:"#ffd876",transparent:!0,opacity:.46,blending:vn,depthWrite:!1}),ot=new Ki(J);ot.scale.set(.58,.24,1),ot.position.set(0,-.148,0),R.add(ot);const mt=new tu("#ffc85a",20,15.5,Math.PI*.54,.85,1.25);mt.position.set(n.x,n.y-.06,n.z+.04),mt.target.position.set(-.35,0,.65),mt.castShadow=!0,mt.shadow.mapSize.set(2048,2048),mt.shadow.bias=-7e-4,mt.shadow.normalBias=.02,mt.shadow.camera.near=.3,mt.shadow.camera.far=13,t.add(mt),t.add(mt.target);const lt=new eu("#ffbe52",7.8,11.5,1.22);lt.position.set(n.x-.12,n.y-.18,n.z+.16),t.add(lt);const At=Ft(i,{color:"#fff9dc",emissiveColor:"#ffeaad",emissiveIntensity:2.1,softFlat:!0,grainStrength:0}),Gt=Xr(i,{color:Tt.colors.lampWarm,opacity:.22,intensityUniform:{value:.88}});for(const ht of[-14.5,15]){const I=mi(ht)-an-.48,G=new tn([new A(ht,0,I),new A(ht,2.75,I),new A(ht,3.35,I+.52),new A(ht,3.05,I+1.05)]);t.add(new H(new Mi(G,20,.032,8,!1),r));const T=new te;T.position.set(ht,3.05,I+1.05),T.add(new H(new Zn(S,18),P));const at=new H(j,At);at.position.set(0,-.128,0),T.add(at);const O=new Ki(new pi({map:Vt,color:"#ffd478",transparent:!0,opacity:.42,blending:vn,depthWrite:!1}));O.scale.set(.5,.22,1),O.position.set(0,-.145,0),T.add(O);const nt=new H(ft,Gt);nt.scale.set(.75,.92,.75),nt.raycast=()=>{},T.add(nt),t.add(T)}return{root:t,spotLight:mt,fillPointLight:lt,bulbMaterial:k,hoodInnerMat:D,haloSprite:ot,coneMaterial:gt,interactiveMeshes:[a,C,x,F,X,q]}}const $n=.02,gs=1.92,_v=new Zr([new W(0,$n),new W(.46,.08),new W(.67,.24),new W(.75,.5),new W(.72,.78),new W(.63,1.06),new W(.52,1.34),new W(.44,1.58),new W(.36,1.76),new W(.2,1.88),new W(0,gs)]),ui=256,pc=(()=>{const i=_v.getPoints(ui*2),t=new Float32Array(ui+1);for(let e=0;e<=ui;e++){const n=qt.lerp($n,gs,e/ui);let s=0;for(let r=0;r<i.length-1;r++)if(n>=i[r].y&&n<=i[r+1].y){const o=Math.max(i[r+1].y-i[r].y,1e-6);s=qt.lerp(i[r].x,i[r+1].x,(n-i[r].y)/o);break}t[e]=s}return t[ui]=0,t})();function xv(i){const e=qt.clamp((i-$n)/(gs-$n),0,1)*ui,n=Math.min(Math.floor(e),ui-1),s=e-n;return qt.lerp(pc[n],pc[n+1],s)}function vi(i,t){const e=xv(i),n=qt.clamp((i-$n)/(gs-$n),0,1),s=Math.sin(t),r=Math.cos(t),o=Math.max(0,r),a=Math.sin(Math.min(n*1.16,1)*Math.PI),l=Math.pow(o,1.28)*a*.118,c=Math.exp(-Math.pow((i-1.455)/.125,2)),u=c*Math.pow(Math.abs(s),1.35)*.03,h=c*Math.exp(-Math.pow((Math.abs(t)-.44)/.24,2))*.022,d=Math.exp(-Math.pow((i-1.488)/.072,2)-Math.pow(t/.24,2))*.032,f=(Math.exp(-Math.pow((i-1.612)/.052,2)-Math.pow((t+.28)/.19,2))+Math.exp(-Math.pow((i-1.612)/.052,2)-Math.pow((t-.28)/.19,2)))*.015,g=Math.exp(-Math.pow((i-1.545)/.058,2)-Math.pow((t+.3)/.125,2)),v=Math.exp(-Math.pow((i-1.545)/.058,2)-Math.pow((t-.3)/.125,2)),m=(g+v)*.021,p=Math.exp(-Math.pow((i-1.33)/.06,2))*Math.pow(o,1.5)*-.008,w=e*s*1.03+Math.sign(s)*u,y=e*r*.94+l+h+d+f+p-m*o;return new A(w,i,y)}function yv(){const e=[],n=[],s=[];for(let a=0;a<=84;a++){const l=a/84,c=qt.lerp($n,gs,l);for(let u=0;u<=96;u++){const h=u/96,d=(h-.5)*Math.PI*2,f=vi(c,d);e.push(f.x,f.y,f.z),n.push(h,l)}}const r=97;for(let a=0;a<84;a++)for(let l=0;l<96;l++){const c=a*r+l,u=c+1,h=(a+1)*r+l,d=h+1;s.push(c,u,d,c,d,h)}const o=new ge;return o.setAttribute("position",new Xt(e,3)),o.setAttribute("uv",new Xt(n,2)),o.setIndex(s),o.computeVertexNormals(),o}function Mv(){const n=[],s=[],r=[];for(let l=0;l<=28;l++){const c=l/28,u=c*.31,h=Math.exp(-c*6.5)*.032,d=Math.sin(Math.pow(c,.62)*Math.PI*.96)*.08+(1-c)*.02+h,f=d*.68;for(let g=0;g<=32;g++){const v=g/32,m=(v-.5)*Math.PI*2,p=Math.sin(m)*d;let w=Math.cos(m)*f;Math.cos(m)>.22&&c>.12&&c<.86&&(w-=Math.cos(m)*Math.sin(c*Math.PI)*.024),n.push(p,u,w),s.push(v,c)}}const o=33;for(let l=0;l<28;l++)for(let c=0;c<32;c++){const u=l*o+c,h=u+1,d=(l+1)*o+c,f=d+1;r.push(u,h,f,u,f,d)}const a=new ge;return a.setAttribute("position",new Xt(n,3)),a.setAttribute("uv",new Xt(s,2)),a.setIndex(r),a.computeVertexNormals(),a}function Sv(){const e=[],n=[],s=[];for(let d=0;d<=18;d++){const f=d/18,g=(f-.5)*2;for(let v=0;v<=24;v++){const m=v/24,p=(m-.5)*2,w=Math.sqrt(Math.max(.02,1-g*g*.82)),y=p*.14*w,_=g*.1*(1-Math.abs(p)*.15),C=-Math.exp(-Math.pow(p*4.5,2))*.01,R=-(y*y*1.4+_*_*1.6)+Math.abs(p)*.016,P=.009*.85;e.push(y,R+C+P*.5,_),n.push(y,R+C-P*.5,_),s.push(m,f)}}const o=475,a=new Float32Array(o*2*3);a.set(e,0),a.set(n,o*3);const l=new Float32Array(o*2*2);l.set(s,0),l.set(s,o*2);const c=[],u=25;for(let d=0;d<18;d++)for(let f=0;f<24;f++){const g=d*u+f,v=g+1,m=(d+1)*u+f,p=m+1;c.push(g,m,p,g,p,v),c.push(o+g,o+p,o+m,o+g,o+v,o+p)}const h=new ge;return h.setAttribute("position",new Xt(a,3)),h.setAttribute("uv",new Xt(l,2)),h.setIndex(c),h.computeVertexNormals(),h}function bv(){const i=new jr;i.moveTo(0,-.019),i.quadraticCurveTo(.05,-.006,.044,.015),i.quadraticCurveTo(.032,.023,0,.021),i.quadraticCurveTo(-.032,.023,-.044,.015),i.quadraticCurveTo(-.05,-.006,0,-.019);const t=new Zs(i,{depth:.012,bevelEnabled:!0,bevelSegments:4,steps:1,bevelSize:.008,bevelThickness:.009});return t.center(),t}function Lr(i,t,e=28,n=20){const s=[],r=[],o=[],a=new A,l=new A,c=new A(0,0,1),u=new A,h=new A,d=new A;for(let v=0;v<=e;v++){const m=v/e;i.getPointAt(m,a),i.getTangentAt(m,l).normalize(),Math.abs(l.dot(c))>.92?c.set(1,0,0):c.set(0,0,1),u.crossVectors(l,c).normalize(),h.crossVectors(u,l).normalize();const p=t(m);for(let w=0;w<=n;w++){const y=w/n,_=y*Math.PI*2;d.set(Math.cos(_)*u.x+Math.sin(_)*h.x,Math.cos(_)*u.y+Math.sin(_)*h.y,Math.cos(_)*u.z+Math.sin(_)*h.z).normalize(),s.push(a.x+p*d.x,a.y+p*d.y,a.z+p*d.z),r.push(y,m)}}const f=n+1;for(let v=0;v<e;v++)for(let m=0;m<n;m++){const p=v*f+m,w=p+1,y=(v+1)*f+m,_=y+1;o.push(p,_,w,p,y,_)}const g=new ge;return g.setAttribute("position",new Xt(s,3)),g.setAttribute("uv",new Xt(r,2)),g.setIndex(o),g.computeVertexNormals(),g}function wv(){const o=[],a=[],l=[],c=new A,u=new A,h=new A;for(let g=0;g<=14;g++){const v=g/14,m=qt.lerp(1.355,1.495,v);for(let p=0;p<=34;p++){const w=p/34,y=qt.lerp(-.56,.56,w),_=vi(m,y),C=vi(m,y+.01),R=vi(m+.005,y);c.subVectors(C,_),u.subVectors(R,_),h.crossVectors(c,u).normalize(),o.push(_.x+h.x*.011,_.y+h.y*.011,_.z+h.z*.011),a.push(w,v)}}const d=35;for(let g=0;g<14;g++)for(let v=0;v<34;v++){const m=g*d+v,p=m+1,w=(g+1)*d+v,y=w+1;l.push(m,p,y,m,y,w)}const f=new ge;return f.setAttribute("position",new Xt(o,3)),f.setAttribute("uv",new Xt(a,2)),f.setIndex(l),f.computeVertexNormals(),f}function Tv(i,t){return new we({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,uniforms:{uMap:{value:t},uGrinOpen:{value:0},uSkyLightDir:i.uSkyLightDir,uSkyColor:{value:new wt(Tt.colors.skyLight)},uLampPos:i.uLampPos,uLampColor:i.uLampColor,uLampIntensity:i.uLampIntensity,uBusCabinPos:i.uBusCabinPos,uBusCabinColor:i.uBusCabinColor,uBusCabinIntensity:i.uBusCabinIntensity,uFogColor:i.uFogColor,uFogDensity:i.uFogDensity},vertexShader:`
      varying vec2 vUv;
      varying vec3 vWorldPos;
      varying vec3 vWorldNormal;

      void main() {
        vUv = uv;
        vec4 worldPos = modelMatrix * vec4(position, 1.0);
        vWorldPos = worldPos.xyz;
        vWorldNormal = normalize(mat3(modelMatrix) * normal);
        gl_Position = projectionMatrix * viewMatrix * worldPos;
      }
    `,fragmentShader:`
      uniform sampler2D uMap;
      uniform float uGrinOpen;
      uniform vec3 uSkyLightDir;
      uniform vec3 uSkyColor;
      uniform vec3 uLampPos;
      uniform vec3 uLampColor;
      uniform float uLampIntensity;
      uniform vec3 uBusCabinPos;
      uniform vec3 uBusCabinColor;
      uniform float uBusCabinIntensity;
      uniform vec3 uFogColor;
      uniform float uFogDensity;

      varying vec2 vUv;
      varying vec3 vWorldPos;
      varying vec3 vWorldNormal;

      void main() {
        if (uGrinOpen <= 0.005) discard;

        // 从嘴中心丝滑横向咧开 + 纵向露齿
        float openX = mix(0.24, 1.0, smoothstep(0.0, 0.60, uGrinOpen));
        float openY = mix(0.05, 1.0, smoothstep(0.06, 1.0, uGrinOpen));
        vec2 sampleUv = vec2(0.5) + (vUv - vec2(0.5)) / vec2(openX, openY);
        if (sampleUv.x < 0.0 || sampleUv.x > 1.0 || sampleUv.y < 0.0 || sampleUv.y > 1.0) discard;

        vec4 tex = texture2D(uMap, sampleUv);
        float alpha = tex.a * smoothstep(0.0, 0.14, uGrinOpen);
        if (alpha < 0.02) discard;

        vec3 N = normalize(vWorldNormal);
        float skyFactor = clamp(dot(N, normalize(uSkyLightDir)) * 0.5 + 0.5, 0.0, 1.0);
        vec3 color = tex.rgb * mix(vec3(0.68, 0.72, 0.80), mix(vec3(0.84, 0.86, 0.90), uSkyColor * 1.15, 0.28), skyFactor);

        // 柔和接收头顶路灯暖光与班车暖光
        vec3 toLamp = uLampPos - vWorldPos;
        float dist = length(toLamp);
        float lampAtten = (1.0 / (1.0 + 0.14 * dist + 0.045 * dist * dist)) * uLampIntensity;
        color += tex.rgb * uLampColor * (lampAtten * 0.42);

        if (uBusCabinIntensity > 0.001) {
          float cDist = length(uBusCabinPos - vWorldPos);
          float cAtten = (1.0 / (1.0 + 0.22 * cDist + 0.10 * cDist * cDist)) * uBusCabinIntensity;
          color += tex.rgb * uBusCabinColor * (cAtten * 0.35);
        }

        // 高光肩部压缩，保证牙齿温润洁白绝不刺眼过曝
        vec3 excess = max(color - vec3(0.76), vec3(0.0));
        color = min(color, vec3(0.76)) + excess / (vec3(1.0) + excess * 1.75);

        float viewDist = length(cameraPosition - vWorldPos);
        float fogAmount = clamp(1.0 - exp(-pow(viewDist * uFogDensity, 1.48)), 0.0, 0.92);
        color = mix(color, uFogColor, fogAmount);

        gl_FragColor = vec4(color, alpha);
      }
    `})}function Ev(i){const t=new te;t.name="TotoroRoot",t.position.set(...Tt.anchors.totoroPos),t.rotation.y=Tt.anchors.totoroRotY;const e=new te;e.name="TotoroBreathGroup",t.add(e);const n=$g($n,gs),s=Ft(i,{map:n,shadowMultiply:[.34,.37,.48],warmRimStrength:.68,lampInfluence:1.18,skyStrength:.98,wetSpecular:.04,velvetFuzz:.38,sculpt3D:1,furBump:.72,umbrellaOcclude:.22,umbrellaOccludeRange:[1.38,1.98],grainStrength:.014}),r=Ft(i,{color:Tt.colors.totoroFur,shadowMultiply:[.32,.35,.46],warmRimStrength:.64,lampInfluence:1.18,skyStrength:.98,wetSpecular:.04,velvetFuzz:.36,sculpt3D:1,furBump:.68,umbrellaOcclude:.22,umbrellaOccludeRange:[1.42,2.25],grainStrength:.014}),o=new H(yv(),s);o.name="TotoroBody",o.castShadow=!0,o.receiveShadow=!0,e.add(o);const a=Mv(),l=new te;l.position.set(-.225,1.77,-.02),l.rotation.set(-.04,.06,.08);const c=new H(a,r);c.name="TotoroEarLeft",c.castShadow=!0,l.add(c),e.add(l);const u=new te;u.position.set(.225,1.77,-.02),u.rotation.set(-.04,-.06,-.08);const h=new H(a,r);h.name="TotoroEarRight",h.castShadow=!0,u.add(h),e.add(u);const d=new te;d.position.set(0,1.912,.095),d.rotation.set(.26,.04,-.02);const f=Jg(),g=Ft(i,{map:f,shadowMultiply:[.5,.58,.54],warmRimStrength:.35,lampInfluence:1.05,skyStrength:.95,wetSpecular:.16}),v=new H(Sv(),g);d.add(v);const m=new tn([new A(0,.002,0),new A(.004,.036,-.004),new A(.014,.062,-.012)]);d.add(new H(new Mi(m,10,.0065,8,!1),g)),e.add(d);const p=Ft(i,{color:Tt.colors.totoroEyeWhite,shadowMultiply:[.52,.56,.68],warmRimStrength:.18,lampInfluence:.68,skyStrength:1,wetSpecular:.72,sculpt3D:.8,grainStrength:0}),w=Ft(i,{color:Tt.colors.totoroPupil,shadowMultiply:[.65,.65,.72],warmRimStrength:.14,lampInfluence:.25,wetSpecular:.85,sculpt3D:.65,grainStrength:0}),y=Ft(i,{color:"#201e22",shadowMultiply:[.45,.45,.54],warmRimStrength:.4,lampInfluence:.75,wetSpecular:.62,sculpt3D:.9,grainStrength:0}),_=Ft(i,{color:"#342e2a",shadowMultiply:[.45,.45,.52],sculpt3D:.7}),C=new Tn({color:"#ffffff"}),R=I=>{const G=I*.3,T=vi(1.545,G),at=new te;at.position.copy(T),at.position.z+=.008,at.rotation.y=G*.76,at.rotation.x=-.15;const O=new H(new jn(.056,.006,8,24),_);O.scale.set(1,.96,.65),O.position.z=-.005,at.add(O);const nt=new he(.055,28,22);nt.scale(1,.96,.68);const K=new H(nt,p);at.add(K);const vt=new he(.021,18,16);vt.scale(1,1,.52);const ct=new H(vt,w);ct.position.set(0,0,.032),at.add(ct);const E=new H(new he(.0062,10,10),C);E.position.set(.0085,.0085,.041),at.add(E);const M=new H(new he(.0028,8,8),C);M.position.set(-.007,-.007,.04),at.add(M);const V=new he(.059,20,14,0,Math.PI*2,0,Math.PI*.52);V.scale(1.04,1,.74);const tt=new H(V,r);return tt.rotation.x=-1.48,at.add(tt),e.add(at),tt},P=R(-1),D=R(1),S=vi(1.515,0),x=new H(bv(),y);x.position.copy(S),x.position.z+=.011,x.scale.set(1.08,1.08,1.45),x.rotation.x=-.14,e.add(x);const L=Tv(i,nv()),U=new H(wv(),L);U.name="TotoroBigGrin",U.renderOrder=3,U.raycast=()=>{},e.add(U);for(const I of[-1,1])[{y:1.515,dy:.048,dz:-.02,len:.42},{y:1.472,dy:.004,dz:-.015,len:.44},{y:1.428,dy:-.042,dz:-.01,len:.4}].forEach(T=>{const at=vi(T.y,I*.48),O=new tn([at.clone().add(new A(-I*.01,0,0)),at.clone().add(new A(I*T.len*.48,T.dy*.45,T.dz*.5)),at.clone().add(new A(I*T.len,T.dy,T.dz))]),nt=Lr(O,K=>qt.lerp(.0055,.0016,K),16,8);e.add(new H(nt,w))});const F=new tn([new A(-.38,1.32,.02),new A(-.56,1.08,.05),new A(-.58,.82,.06),new A(-.52,.62,.05)]),k=Lr(F,I=>{const G=Math.exp(-I*5)*.032;return .112*Math.sin(Math.PI*(.24+.62*I))+.038+G}),j=new H(k,r);j.name="TotoroRightArmIdle",j.castShadow=!0,e.add(j);for(let I=0;I<3;I++){const G=new H(new ns(.007,.026,8),w);G.position.set(-.505-(I-1)*.014,.59,.06-I*.01),G.rotation.x=Math.PI,G.rotation.z=-.25,e.add(G)}const X=new tn([new A(.36,1.24,.08),new A(.5,1.2,.18),new A(.55,1.19,.27),new A(.54,1.22,.34)]),et=Lr(X,I=>qt.lerp(.148,.075,Math.pow(I,.85))),q=new H(et,r);q.name="TotoroLeftArmUmbrella",q.castShadow=!0,e.add(q);const ut=new H(new he(.078,22,18),r);ut.position.set(.54,1.22,.34),ut.scale.set(1.04,.96,1.04),e.add(ut);for(const I of[-1,1]){const G=new te;G.position.set(I*.24,.056,.22),G.rotation.y=I*.14;const T=new he(.155,22,16);T.scale(1.12,.48,1.38);const at=new H(T,r);at.castShadow=!0,G.add(at);for(let O=-1;O<=1;O++){const nt=new H(new ns(.01,.036,8),w);nt.position.set(O*.048,-.022,.205),nt.rotation.x=Math.PI*.52,G.add(nt)}t.add(G)}const ft=new tn([new A(0,.32,-.48),new A(0,.39,-.7),new A(0,.52,-.85),new A(0,.62,-.9)]),gt=Lr(ft,I=>.056+Math.sin(Math.min(I*.9+.14,1)*Math.PI)*.152),Nt=new H(gt,r);Nt.castShadow=!0,e.add(Nt);const Vt=new te;Vt.name="TotoroUmbrellaAnchor",Vt.position.set(.54,1.22,.34),e.add(Vt);const J=new te;J.name="ChibiTotoro",J.position.set(...Tt.anchors.chibiTotoroPos),J.rotation.y=.24;const ot=Ft(i,{color:"#ece6d6",shadowMultiply:[.42,.48,.62],warmRimStrength:.6,lampInfluence:1.12,velvetFuzz:.4,sculpt3D:1,furBump:.45,emissiveColor:"#000000",emissiveIntensity:0}),mt=new Zr([new W(0,0),new W(.095,.015),new W(.138,.075),new W(.142,.145),new W(.122,.215),new W(.092,.275),new W(.05,.312),new W(0,.324)]),lt=new Zn(mt.getPoints(28),32);lt.scale(1,1,.94);const At=new H(lt,ot);At.castShadow=!0,J.add(At);const Gt=[At];for(const I of[-1,1]){const G=new H(new ns(.032,.098,16),ot);G.position.set(I*.052,.338,-.005),G.rotation.z=-I*.16,J.add(G),Gt.push(G);const T=new H(new he(.016,14,14),w);T.position.set(I*.044,.218,.106),J.add(T),Gt.push(T);const at=new H(new he(.0042,8,8),C);at.position.set(I*.044+.005,.224,.119),J.add(at);const O=new H(new he(.034,12,10),ot);O.scale.set(1,.52,1.35),O.position.set(I*.052,.016,.065),J.add(O)}const ht=new H(new he(.048,14,12),ot);ht.position.set(0,.072,-.118),J.add(ht),Gt.push(ht);const Z=new H(new he(.21,12,10),new Tn({transparent:!0,opacity:0,depthWrite:!1,colorWrite:!1}));return Z.position.set(0,.19,0),J.add(Z),Gt.push(Z),{root:t,breathGroup:e,leftEarPivot:l,rightEarPivot:u,headLeafPivot:d,leftEyelid:P,rightEyelid:D,grinMaterial:L,umbrellaAnchor:Vt,chibiGroup:J,interactiveMeshes:[o,c,h,j,q,ut],chibiInteractiveMeshes:Gt}}const Av=.94,Cv=.22,Br=8,hi=1.46;function Ns(i,t){const e=i/(Math.PI*2)*Br%1,n=e<0?e+1:e,s=Math.sin(n*Math.PI),r=1-s*.045*Math.pow(t,1.5),o=s*.025*Math.pow(t,2),a=Av*t*r,l=Math.pow(t,1.55)*Cv-o,c=hi-l;return new A(Math.cos(i)*a,c,Math.sin(i)*a)}function Rv(){const e=[],n=[],s=[];for(let a=0;a<=20;a++){const l=a/20;for(let c=0;c<=64;c++){const u=c/64,h=u*Math.PI*2,d=Ns(h,l);e.push(d.x,d.y,d.z),n.push(u,l)}}const r=65;for(let a=0;a<20;a++)for(let l=0;l<64;l++){const c=a*r+l,u=c+1,h=(a+1)*r+l,d=h+1;s.push(c,d,u,c,h,d)}const o=new ge;return o.setAttribute("position",new Xt(e,3)),o.setAttribute("uv",new Xt(n,2)),o.setIndex(s),o.computeVertexNormals(),o}function pu(i,t){const e=Math.atan2(Math.sin(i-.85),Math.cos(i-.85)),n=Math.exp(-Math.pow(e/.22,2))*.14*Math.pow(t,1.3),s=1+.075*Math.cos(i-.3)+.042*Math.sin(i*3+.5)+.028*Math.cos(i*7-.4)-n,r=1.05*t*s,o=.96*t*s,a=Math.pow(t,1.75)*.21,l=(Math.sin(i*7+.4)*.046+Math.cos(i*11-.2)*.022)*Math.pow(t,1.65),c=Math.cos(i*11)*.008*Math.sin(t*Math.PI),u=hi-.04-a+l+c;return new A(Math.cos(i)*r,u,Math.sin(i)*o)}function Pv(){const e=[],n=[],s=[];for(let a=0;a<=22;a++){const l=a/22;for(let c=0;c<=72;c++){const u=c/72*Math.PI*2,h=pu(u,l);e.push(h.x,h.y,h.z),n.push(.5+Math.cos(u)*l*.48,.5+Math.sin(u)*l*.48)}}const r=73;for(let a=0;a<22;a++)for(let l=0;l<72;l++){const c=a*r+l,u=c+1,h=(a+1)*r+l,d=h+1;s.push(c,d,u,c,h,d)}const o=new ge;return o.setAttribute("position",new Xt(e,3)),o.setAttribute("uv",new Xt(n,2)),o.setIndex(s),o.computeVertexNormals(),o}function Lv(i){const t=new te;t.name="UmbrellaRoot";const e=new A(-.34,1.32,-.14).normalize();t.quaternion.setFromUnitVectors(new A(0,1,0),e);const n=new te;n.name="UmbrellaCanopyGroup",t.add(n);const s=new te;s.name="DarkUmbrellaVisual",n.add(s);const r=new te;r.name="GiantLotusLeafVisual",r.visible=!1,n.add(r);const o=Ft(i,{color:"#1b2029",shadowMultiply:[.42,.46,.56],side:Te,transparent:!1,opacity:1,warmRimStrength:.48,lampInfluence:.72,skyStrength:.88,wetSpecular:.44,translucentGlow:.22,grainStrength:.012}),a=Ft(i,{color:"#343840",shadowMultiply:[.5,.52,.6],warmRimStrength:.28,lampInfluence:.7,wetSpecular:.24}),l=Ft(i,{color:Tt.colors.umbrellaShaft,shadowMultiply:[.52,.5,.55],warmRimStrength:.35,lampInfluence:.9,wetSpecular:.2}),c=new H(Rv(),o);c.name="UmbrellaTranslucentCanopy",c.castShadow=!0,c.receiveShadow=!0,s.add(c);const u=[];for(let x=0;x<Br;x++){const L=x/Br*Math.PI*2+Math.PI/Br,U=Ns(L,.04),F=Ns(L,.55),k=Ns(L,1);u.push(k.clone());const j=new tn([U.clone().add(new A(0,-.02,0)),F.clone().add(new A(0,-.022,0)),k.clone().add(new A(0,-.014,0))]);s.add(new H(new Mi(j,12,.0036,6,!1),a));const X=new A(0,hi-.22,0),et=F.clone().add(new A(0,-.018,0)),q=X.distanceTo(et),ut=new ee(.0028,.0028,q,6),ft=new H(ut,a);ft.position.copy(X).add(et).multiplyScalar(.5),ft.quaternion.setFromUnitVectors(new A(0,1,0),et.clone().sub(X).normalize()),s.add(ft)}const h=new H(new ns(.015,.095,10),l);h.position.set(0,hi+.048,0),s.add(h);const d=hi+.01,f=-.14,g=new H(new ee(.011,.011,d-f,12),l);g.position.set(0,(d+f)*.5,0),s.add(g);const v=new H(new he(.022,12,12),l);v.scale.set(1,1.35,1),v.position.set(0,f-.012,0),s.add(v);const m=Ft(i,{map:iv(),shadowMultiply:[.36,.5,.4],side:Te,warmRimStrength:.58,lampInfluence:1.35,skyStrength:.92,wetSpecular:.48,translucentGlow:1.55,windSway:.018,grainStrength:.014}),p=Ft(i,{color:"#4f7d32",shadowMultiply:[.38,.48,.4],warmRimStrength:.42,lampInfluence:1.15,wetSpecular:.28}),w=new te;w.position.set(0,hi-.04,0),w.rotation.set(.08,0,-.24);const y=Pv();y.translate(0,-1.42,0);const _=new H(y,m);_.name="GiantLotusLeafCanopy",_.castShadow=!0,_.receiveShadow=!0,w.add(_);const C=new H(new he(.036,12,10),p);C.scale.set(1.25,.72,1.25),C.position.set(0,-.022,0),w.add(C),r.add(w);const R=new tn([new A(0,-.15,0),new A(.025,.35,.015),new A(.038,.88,.01),new A(0,hi-.055,0)]),P=new H(new Mi(R,20,.0155,10,!1),p);P.name="GiantLotusLeafStem",P.castShadow=!0,r.add(P);let D="umbrella";const S=x=>{D=x;const L=x==="umbrella";s.visible=L,c.visible=L,g.visible=L,v.visible=L,r.visible=!L,_.visible=!L,P.visible=!L};return S("umbrella"),{root:t,canopyGroup:n,umbrellaVisualGroup:s,leafVisualGroup:r,ribTipLocalPositions:u,sampleCanopyTopLocal:(x,L)=>{if(D==="leaf"){const F=pu(x,L);return F.y+=.012,F}const U=Ns(x,L);return U.y+=.008,U},interactiveMeshes:[c,g,v,_,P],getMode:()=>D,setMode:S}}class Dv{ctx=null;rainMasterGain=null;sfxGain=null;rainGain=null;patterFilter=null;rainEnabled=!1;level="medium";busNodesReady=!1;busEngineGain=null;busEngineOsc1=null;busEngineOsc2=null;busEngineFilter=null;busTireGain=null;busTireFilter=null;ensureContext(){if(this.ctx)return;const t=window.AudioContext||window.webkitAudioContext;this.ctx=new t,this.sfxGain=this.ctx.createGain(),this.sfxGain.gain.value=.78,this.sfxGain.connect(this.ctx.destination),this.rainMasterGain=this.ctx.createGain(),this.rainMasterGain.gain.value=0,this.rainMasterGain.connect(this.ctx.destination);const e=this.ctx.sampleRate,n=e*2,s=this.ctx.createBuffer(1,n,e),r=s.getChannelData(0);let o=0,a=0,l=0,c=0,u=0,h=0,d=0;for(let m=0;m<n;m++){const p=Math.random()*2-1;o=.99886*o+p*.0555179,a=.99332*a+p*.0750759,l=.969*l+p*.153852,c=.8665*c+p*.3104856,u=.55*u+p*.5329522,h=-.7616*h-p*.016898,r[m]=(o+a+l+c+u+h+d+p*.5362)*.08,d=p*.115926}const f=this.ctx.createBufferSource();f.buffer=s,f.loop=!0;const g=this.ctx.createBiquadFilter();g.type="lowpass",g.frequency.value=1100,this.patterFilter=this.ctx.createBiquadFilter(),this.patterFilter.type="bandpass",this.patterFilter.frequency.value=2600,this.patterFilter.Q.value=.8,this.rainGain=this.ctx.createGain(),this.rainGain.gain.value=.45;const v=this.ctx.createGain();v.gain.value=.22,f.connect(g),g.connect(this.rainGain),this.rainGain.connect(this.rainMasterGain),f.connect(this.patterFilter),this.patterFilter.connect(v),v.connect(this.rainMasterGain),f.start()}runSfx(t){if(this.ensureContext(),!this.ctx||!this.sfxGain)return;const e=this.ctx,n=this.sfxGain,s=()=>t(e,n,e.currentTime);e.state==="suspended"?e.resume().then(s):s()}isEnabled(){return this.rainEnabled}async toggle(){return this.rainEnabled=!this.rainEnabled,this.rainEnabled?(this.ensureContext(),this.ctx&&this.ctx.state==="suspended"&&await this.ctx.resume(),this.ctx&&this.rainMasterGain&&this.rainMasterGain.gain.setTargetAtTime(.55,this.ctx.currentTime,.25),this.applyLevel()):this.ctx&&this.rainMasterGain&&this.rainMasterGain.gain.setTargetAtTime(0,this.ctx.currentTime,.2),this.rainEnabled}setRainLevel(t){this.level=t,this.applyLevel()}applyLevel(){if(!this.ctx||!this.rainGain||!this.patterFilter)return;const t=this.level==="light"?.25:this.level==="medium"?.48:.78,e=this.level==="light"?2100:this.level==="medium"?2600:3200;this.rainGain.gain.setTargetAtTime(t,this.ctx.currentTime,.3),this.patterFilter.frequency.setTargetAtTime(e,this.ctx.currentTime,.3)}playUmbrellaShakeSplash(){this.runSfx((t,e,n)=>{const r=Math.floor(t.sampleRate*.34),o=t.createBuffer(1,r,t.sampleRate),a=o.getChannelData(0);for(let h=0;h<r;h++){const d=Math.sin(h/r*Math.PI);a[h]=(Math.random()*2-1)*d*.42}const l=t.createBufferSource();l.buffer=o;const c=t.createBiquadFilter();c.type="bandpass",c.frequency.setValueAtTime(1700,n),c.frequency.exponentialRampToValueAtTime(4200,n+.34);const u=t.createGain();u.gain.value=.32,l.connect(c),c.connect(u),u.connect(e),l.start(n)})}playBusArrivalChime(){this.runSfx((t,e,n)=>{[523.25,659.25,783.99].forEach((r,o)=>{const a=n+o*.14,l=t.createOscillator(),c=t.createGain();l.type="sine",l.frequency.setValueAtTime(r,a),c.gain.setValueAtTime(.001,a),c.gain.exponentialRampToValueAtTime(.18,a+.025),c.gain.exponentialRampToValueAtTime(.001,a+.48),l.connect(c),c.connect(e),l.start(a),l.stop(a+.5)})})}playLampSwitch(t){this.runSfx((e,n,s)=>{const o=Math.floor(e.sampleRate*.022),a=e.createBuffer(1,o,e.sampleRate),l=a.getChannelData(0);for(let f=0;f<o;f++)l[f]=(Math.random()*2-1)*Math.exp(-f/o*6.5);const c=e.createBufferSource();c.buffer=a;const u=e.createBiquadFilter();u.type="bandpass",u.frequency.setValueAtTime(t?2600:1550,s),u.Q.value=1.6;const h=e.createGain();if(h.gain.value=.55,c.connect(u),u.connect(h),h.connect(n),c.start(s),(t?[1320,2180]:[1680,880]).forEach((f,g)=>{const v=s+g*.032,m=e.createOscillator(),p=e.createGain();m.type="triangle",m.frequency.setValueAtTime(f,v),m.frequency.exponentialRampToValueAtTime(f*.78,v+.045),p.gain.setValueAtTime(.001,v),p.gain.exponentialRampToValueAtTime(.24,v+.005),p.gain.exponentialRampToValueAtTime(.001,v+.052),m.connect(p),p.connect(n),m.start(v),m.stop(v+.058)}),t){const f=e.createOscillator(),g=e.createGain();f.type="sine",f.frequency.setValueAtTime(440,s+.03),f.frequency.exponentialRampToValueAtTime(554.37,s+.16),g.gain.setValueAtTime(.001,s+.03),g.gain.exponentialRampToValueAtTime(.08,s+.06),g.gain.exponentialRampToValueAtTime(.001,s+.22),f.connect(g),g.connect(n),f.start(s+.03),f.stop(s+.24)}})}playSignSway(){this.runSfx((t,e,n)=>{const r=Math.floor(t.sampleRate*.024),o=t.createBuffer(1,r,t.sampleRate),a=o.getChannelData(0);for(let v=0;v<r;v++)a[v]=(Math.random()*2-1)*Math.exp(-v/r*8);const l=t.createBufferSource();l.buffer=o;const c=t.createBiquadFilter();c.type="bandpass",c.frequency.setValueAtTime(2400,n),c.Q.value=2;const u=t.createGain();u.gain.value=.42,l.connect(c),c.connect(u),u.connect(e),l.start(n);const h=t.createGain();h.gain.setValueAtTime(1,n),h.connect(e);const d=t.createOscillator(),f=t.createGain();d.frequency.setValueAtTime(5.2,n),f.gain.setValueAtTime(.18,n),d.connect(f),f.connect(h.gain),d.start(n),d.stop(n+.65);const g=[{f0:310,f1:288,amp:.22,dur:.56,type:"triangle"},{f0:545,f1:525,amp:.14,dur:.42,type:"sine"},{f0:890,f1:860,amp:.09,dur:.28,type:"sine"}];for(const v of g){const m=t.createOscillator(),p=t.createGain();m.type=v.type,m.frequency.setValueAtTime(v.f0,n),m.frequency.exponentialRampToValueAtTime(v.f1,n+v.dur),p.gain.setValueAtTime(.001,n),p.gain.exponentialRampToValueAtTime(v.amp,n+.008),p.gain.exponentialRampToValueAtTime(.001,n+v.dur),m.connect(p),p.connect(h),m.start(n),m.stop(n+v.dur+.03)}})}playChibiSqueak(){this.runSfx((t,e,n)=>{const s=t.createOscillator(),r=t.createGain();s.type="sine",s.frequency.setValueAtTime(340,n),s.frequency.exponentialRampToValueAtTime(640,n+.09),r.gain.setValueAtTime(.001,n),r.gain.exponentialRampToValueAtTime(.2,n+.015),r.gain.exponentialRampToValueAtTime(.001,n+.12),s.connect(r),r.connect(e),s.start(n),s.stop(n+.14);const o=[{start:.02,fStart:820,fPeak:1380,fEnd:1160,dur:.15,amp:.24},{start:.17,fStart:1020,fPeak:1560,fEnd:1340,dur:.13,amp:.18}];for(const a of o){const l=n+a.start,c=t.createOscillator(),u=t.createOscillator(),h=t.createGain();c.type="sine",c.frequency.setValueAtTime(a.fStart,l),c.frequency.exponentialRampToValueAtTime(a.fPeak,l+a.dur*.55),c.frequency.exponentialRampToValueAtTime(a.fEnd,l+a.dur),u.type="triangle",u.frequency.setValueAtTime(a.fStart*1.5,l),u.frequency.exponentialRampToValueAtTime(a.fPeak*1.5,l+a.dur*.55);const d=t.createGain();d.gain.value=.22,h.gain.setValueAtTime(.001,l),h.gain.exponentialRampToValueAtTime(a.amp,l+.018),h.gain.exponentialRampToValueAtTime(.001,l+a.dur),c.connect(h),u.connect(d),d.connect(h),h.connect(e),c.start(l),u.start(l),c.stop(l+a.dur+.02),u.stop(l+a.dur+.02)}})}playTotoroGrinHop(){this.runSfx((t,e,n)=>{const s=t.createOscillator(),r=t.createGain();s.type="sine",s.frequency.setValueAtTime(86,n+.06),s.frequency.exponentialRampToValueAtTime(175,n+.18),s.frequency.exponentialRampToValueAtTime(108,n+.3),r.gain.setValueAtTime(.001,n+.06),r.gain.exponentialRampToValueAtTime(.32,n+.09),r.gain.exponentialRampToValueAtTime(.001,n+.33),s.connect(r),r.connect(e),s.start(n+.06),s.stop(n+.36);const o=t.createBiquadFilter();o.type="lowpass",o.frequency.setValueAtTime(680,n),o.Q.value=1.2,o.connect(e);const a=[{t:.14,f0:148,f1:196,dur:.19,amp:.28},{t:.32,f0:176,f1:234,dur:.21,amp:.3},{t:.52,f0:158,f1:204,dur:.28,amp:.25}];for(const l of a){const c=n+l.t,u=t.createOscillator(),h=t.createOscillator(),d=t.createOscillator(),f=t.createGain(),g=t.createGain();u.type="triangle",u.frequency.setValueAtTime(l.f0,c),u.frequency.exponentialRampToValueAtTime(l.f1,c+l.dur*.65),u.frequency.exponentialRampToValueAtTime(l.f0*1.05,c+l.dur),h.type="sine",h.frequency.setValueAtTime(l.f0*1.5,c),h.frequency.exponentialRampToValueAtTime(l.f1*1.5,c+l.dur*.65),d.frequency.setValueAtTime(15,c),f.gain.setValueAtTime(5.5,c),d.connect(f),f.connect(u.frequency);const v=t.createGain();v.gain.value=.28,g.gain.setValueAtTime(.001,c),g.gain.exponentialRampToValueAtTime(l.amp,c+.032),g.gain.exponentialRampToValueAtTime(.001,c+l.dur),u.connect(g),h.connect(v),v.connect(g),g.connect(o),u.start(c),h.start(c),d.start(c),u.stop(c+l.dur+.03),h.stop(c+l.dur+.03),d.stop(c+l.dur+.03)}})}playWaterPlop(){this.runSfx((t,e,n)=>{const s=t.createOscillator(),r=t.createGain();s.type="sine",s.frequency.setValueAtTime(420,n),s.frequency.exponentialRampToValueAtTime(1180,n+.085),r.gain.setValueAtTime(.001,n),r.gain.exponentialRampToValueAtTime(.24,n+.012),r.gain.exponentialRampToValueAtTime(.001,n+.14),s.connect(r),r.connect(e),s.start(n),s.stop(n+.16)})}playPropSwap(t){this.runSfx((e,n,s)=>{const o=Math.floor(e.sampleRate*.22),a=e.createBuffer(1,o,e.sampleRate),l=a.getChannelData(0);for(let g=0;g<o;g++){const v=Math.sin(g/o*Math.PI);l[g]=(Math.random()*2-1)*v*.35}const c=e.createBufferSource();c.buffer=a;const u=e.createBiquadFilter();u.type="bandpass",u.frequency.setValueAtTime(t?1400:2100,s),u.frequency.exponentialRampToValueAtTime(t?2800:3800,s+.22);const h=e.createGain();h.gain.value=.28,c.connect(u),u.connect(h),h.connect(n),c.start(s);const d=e.createOscillator(),f=e.createGain();d.type="triangle",d.frequency.setValueAtTime(t?380:520,s+.02),d.frequency.exponentialRampToValueAtTime(t?660:880,s+.11),f.gain.setValueAtTime(.001,s+.02),f.gain.exponentialRampToValueAtTime(.18,s+.04),f.gain.exponentialRampToValueAtTime(.001,s+.14),d.connect(f),f.connect(n),d.start(s+.02),d.stop(s+.16)})}ensureBusNodes(t,e){if(this.busNodesReady)return;this.busNodesReady=!0,this.busEngineOsc1=t.createOscillator(),this.busEngineOsc1.type="sawtooth",this.busEngineOsc1.frequency.value=46,this.busEngineOsc2=t.createOscillator(),this.busEngineOsc2.type="triangle",this.busEngineOsc2.frequency.value=92;const n=t.createGain();n.gain.value=.45,this.busEngineFilter=t.createBiquadFilter(),this.busEngineFilter.type="lowpass",this.busEngineFilter.frequency.value=180,this.busEngineFilter.Q.value=2.2,this.busEngineGain=t.createGain(),this.busEngineGain.gain.value=0,this.busEngineOsc1.connect(this.busEngineFilter),this.busEngineOsc2.connect(n),n.connect(this.busEngineFilter),this.busEngineFilter.connect(this.busEngineGain),this.busEngineGain.connect(e),this.busEngineOsc1.start(),this.busEngineOsc2.start();const s=t.sampleRate*2,r=t.createBuffer(1,s,t.sampleRate),o=r.getChannelData(0);let a=0;for(let c=0;c<s;c++){const u=Math.random()*2-1;a=a*.68+u*.32,o[c]=a*.9+u*.25}const l=t.createBufferSource();l.buffer=r,l.loop=!0,this.busTireFilter=t.createBiquadFilter(),this.busTireFilter.type="bandpass",this.busTireFilter.frequency.value=1150,this.busTireFilter.Q.value=.75,this.busTireGain=t.createGain(),this.busTireGain.gain.value=0,l.connect(this.busTireFilter),this.busTireFilter.connect(this.busTireGain),this.busTireGain.connect(e),l.start()}updateBusSound(t,e,n){if(!t){if(this.ctx&&this.busNodesReady&&this.busEngineGain&&this.busTireGain){const s=this.ctx.currentTime;this.busEngineGain.gain.setTargetAtTime(0,s,.14),this.busTireGain.gain.setTargetAtTime(0,s,.1)}return}this.runSfx((s,r,o)=>{if(this.ensureBusNodes(s,r),!this.busEngineGain||!this.busEngineOsc1||!this.busEngineOsc2||!this.busEngineFilter||!this.busTireGain||!this.busTireFilter)return;const a=Math.abs(e-1.5),l=1/(1+.0085*a*a),c=Math.max(0,Math.min(1,n)),u=40+c*44;this.busEngineOsc1.frequency.setTargetAtTime(u,o,.08),this.busEngineOsc2.frequency.setTargetAtTime(u*2.02,o,.08),this.busEngineFilter.frequency.setTargetAtTime(150+c*250,o,.08);const h=(.075+c*.12)*l;this.busEngineGain.gain.setTargetAtTime(h,o,.08);const d=Math.pow(c,.72)*.28*l;this.busTireFilter.frequency.setTargetAtTime(850+c*1350,o,.08),this.busTireGain.gain.setTargetAtTime(d,o,.06)})}playBusBrakeOrDoor(t){this.runSfx((e,n,s)=>{const r=t==="brake"?.42:.34,o=Math.floor(e.sampleRate*r),a=e.createBuffer(1,o,e.sampleRate),l=a.getChannelData(0);for(let d=0;d<o;d++){const f=d/o,g=t==="brake"?Math.exp(-f*4.5)*Math.min(f*14,1):Math.sin(f*Math.PI);l[d]=(Math.random()*2-1)*g}const c=e.createBufferSource();c.buffer=a;const u=e.createBiquadFilter();u.type="bandpass",t==="brake"?(u.frequency.setValueAtTime(2800,s),u.frequency.exponentialRampToValueAtTime(1200,s+r),u.Q.value=1.4):(u.frequency.setValueAtTime(t==="door_open"?900:1200,s),u.frequency.exponentialRampToValueAtTime(t==="door_open"?1600:650,s+r),u.Q.value=1.2);const h=e.createGain();h.gain.value=t==="brake"?.16:.12,c.connect(u),u.connect(h),h.connect(n),c.start(s)})}playTotoroFootstep(t){this.runSfx((e,n,s)=>{const r=e.createOscillator(),o=e.createGain();r.type="sine";const a=t?92:76,l=t?50:40;if(r.frequency.setValueAtTime(a,s),r.frequency.exponentialRampToValueAtTime(l,s+.11),o.gain.setValueAtTime(.001,s),o.gain.exponentialRampToValueAtTime(t?.24:.28,s+.012),o.gain.exponentialRampToValueAtTime(.001,s+.14),r.connect(o),o.connect(n),r.start(s),r.stop(s+.16),!t){const u=Math.floor(e.sampleRate*.12),h=e.createBuffer(1,u,e.sampleRate),d=h.getChannelData(0);for(let m=0;m<u;m++){const p=m/u;d[m]=(Math.random()*2-1)*Math.exp(-p*5.2)}const f=e.createBufferSource();f.buffer=h;const g=e.createBiquadFilter();g.type="bandpass",g.frequency.setValueAtTime(1900,s),g.frequency.exponentialRampToValueAtTime(3400,s+.12),g.Q.value=1.1;const v=e.createGain();v.gain.value=.18,f.connect(g),g.connect(v),v.connect(n),f.start(s)}})}playChibiStep(t){this.runSfx((e,n,s)=>{const r=e.createOscillator(),o=e.createGain();r.type="sine",r.frequency.setValueAtTime(t?260:220,s),r.frequency.exponentialRampToValueAtTime(t?170:320,s+.06),o.gain.setValueAtTime(.001,s),o.gain.exponentialRampToValueAtTime(.09,s+.008),o.gain.exponentialRampToValueAtTime(.001,s+.075),r.connect(o),o.connect(n),r.start(s),r.stop(s+.085)})}}function Iv(i){let t=i>>>0;return()=>(t=t*1664525+1013904223>>>0,t/4294967296)}class Uv{points;material;constructor(t,e){const n=Iv(202607),s=64,r=new Float32Array(s*3),o=new Float32Array(s*4);for(let l=0;l<s;l++){let c=0,u=0,h=0,d=18,f=0;if(l<16)c=1.6+n()*3,u=.28+n()*1.65,h=-1.2+n()*2.2,d=18+n()*14;else if(l<30)c=-4.2+n()*3,u=.3+n()*1.95,h=-1.5+n()*2.4,d=17+n()*13;else if(l<48){const g=n()*Math.PI*2,v=Math.sqrt(n())*1.55;c=.05+Math.cos(g)*v,u=.55+n()*2.25,h=.25+Math.sin(g)*v*.85,d=13+n()*10,f=1}else c=(n()-.5)*16,u=.45+n()*2.8,h=-4.5+n()*8.5,Math.abs(c)<2.2&&h>1.2&&(h-=3.2),d=16+n()*14;r[l*3]=c,r[l*3+1]=u,r[l*3+2]=h,o[l*4]=d,o[l*4+1]=n()*Math.PI*2,o[l*4+2]=.55+n()*.85,o[l*4+3]=f}const a=new ge;a.setAttribute("position",new Ne(r,3)),a.setAttribute("aParams",new Ne(o,4)),this.material=new we({transparent:!0,depthWrite:!1,blending:vn,uniforms:{uTime:t.uTime,uLampIntensity:t.uLampIntensity,uPixelRatio:{value:e}},vertexShader:`
        attribute vec4 aParams;
        uniform float uTime;
        uniform float uLampIntensity;
        uniform float uPixelRatio;

        varying float vAlpha;
        varying float vWarmShift;

        void main() {
          float size = aParams.x;
          float phase = aParams.y;
          float speed = aParams.z;
          float isLampMote = aParams.w;

          vec3 pos = position;
          float t = uTime * speed + phase;

          if (isLampMote > 0.5) {
            pos.x += sin(t * 0.9 + phase) * 0.14;
            pos.y += sin(t * 0.65 + phase * 1.3) * 0.16;
            pos.z += cos(t * 0.8 + phase) * 0.12;
          } else {
            pos.x += sin(t * 0.72) * 0.34 + cos(t * 0.31 + phase) * 0.16;
            pos.y += sin(t * 0.95 + phase * 0.7) * 0.24;
            pos.z += cos(t * 0.64 + phase * 1.1) * 0.28;
          }

          vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
          gl_Position = projectionMatrix * mvPos;

          float pulse = 0.45 + 0.55 * pow(0.5 + 0.5 * sin(uTime * (1.2 + speed * 0.9) + phase * 2.3), 1.7);
          float lampFactor = isLampMote > 0.5
            ? uLampIntensity * 0.62
            : mix(1.22, 0.88, clamp(uLampIntensity, 0.0, 1.0));

          vAlpha = pulse * lampFactor;
          vWarmShift = fract(phase * 1.73);

          float dist = max(-mvPos.z, 1.2);
          gl_PointSize = clamp((size * uPixelRatio * 4.4) / dist, 3.0, 34.0);
        }
      `,fragmentShader:`
        varying float vAlpha;
        varying float vWarmShift;

        void main() {
          vec2 p = gl_PointCoord - vec2(0.5);
          float d = length(p);
          if (d > 0.5) discard;

          float core = exp(-d * d * 24.0);
          float halo = exp(-d * d * 6.8) * 0.62;
          float glow = (core + halo) * vAlpha * 0.88;

          vec3 amber = vec3(1.0, 0.72, 0.26);
          vec3 honey = vec3(1.0, 0.88, 0.52);
          vec3 col = mix(amber, honey, vWarmShift * 0.55 + core * 0.48);

          gl_FragColor = vec4(col * glow * 1.25, clamp(glow, 0.0, 1.0));
        }
      `}),this.points=new Wh(a,this.material),this.points.name="CozyForestFireflies",this.points.frustumCulled=!1}setPixelRatio(t){this.material.uniforms.uPixelRatio.value=t}}function Nv(i){return new we({transparent:!0,depthWrite:!1,blending:gi,side:Te,uniforms:{uTime:i.uTime,uLampPos:i.uLampPos,uLampColor:i.uLampColor,uLampIntensity:i.uLampIntensity,uBusCabinPos:i.uBusCabinPos,uBusCabinColor:i.uBusCabinColor,uBusCabinIntensity:i.uBusCabinIntensity,uBusHeadPos:i.uBusHeadPos,uBusHeadDir:i.uBusHeadDir,uBusHeadIntensity:i.uBusHeadIntensity,uCoolColor:{value:new wt("#b6cdd4")},uRainDensity:{value:1}},vertexShader:`
      attribute vec3 aOffset;
      attribute vec4 aParams; // x: speed, y: length, z: width, w: phase

      uniform float uTime;
      uniform float uRainDensity;

      varying vec2 vUv;
      varying vec3 vWorldPos;
      varying float vLayerFade;

      void main() {
        vUv = uv;

        float fallSpan = 5.4;
        float fallSpeed = aParams.x;
        float yCycle = mod(aOffset.y - uTime * fallSpeed + aParams.w * fallSpan, fallSpan) - 0.35;

        // 轻微雨风斜倾 (~1.8 deg)
        vec3 baseCenter = vec3(aOffset.x - yCycle * 0.032, yCycle, aOffset.z);

        // Y 轴面向相机 Billboard，保证 360° 环绕雨丝始终可见
        vec3 toCam = normalize(vec3(cameraPosition.x - baseCenter.x, 0.0, cameraPosition.z - baseCenter.z));
        vec3 rightVec = normalize(cross(vec3(0.0, 1.0, 0.0), toCam));
        vec3 upVec = normalize(vec3(-0.032, 1.0, 0.0));

        vec3 worldPos = baseCenter
          + rightVec * (position.x * aParams.z)
          + upVec * (position.y * aParams.y);

        vWorldPos = worldPos;
        // 顶部与刚触地处柔和淡入淡出
        vLayerFade = smoothstep(-0.25, 0.35, yCycle) * smoothstep(5.05, 4.15, yCycle);
        // 支持动态雨量调节，密度阈值控制隐藏部分雨丝
        if (aParams.w > uRainDensity) {
          vLayerFade = 0.0;
        }

        gl_Position = projectionMatrix * viewMatrix * vec4(worldPos, 1.0);
      }
    `,fragmentShader:`
      uniform vec3 uLampPos;
      uniform vec3 uLampColor;
      uniform float uLampIntensity;
      uniform vec3 uBusCabinPos;
      uniform vec3 uBusCabinColor;
      uniform float uBusCabinIntensity;
      uniform vec3 uBusHeadPos;
      uniform vec3 uBusHeadDir;
      uniform float uBusHeadIntensity;
      uniform vec3 uCoolColor;

      varying vec2 vUv;
      varying vec3 vWorldPos;
      varying float vLayerFade;

      void main() {
        if (vLayerFade <= 0.001) discard;

        // 沿雨丝长度与宽度两端柔滑渐变
        float xProfile = 1.0 - smoothstep(0.0, 0.5, abs(vUv.x - 0.5));
        float yProfile = smoothstep(0.0, 0.18, vUv.y) * smoothstep(1.0, 0.32, vUv.y);

        // 检测雨丝是否落在正上方路灯暖光锥范围内
        vec3 toDrop = vWorldPos - uLampPos;
        float dist = length(toDrop);
        vec3 coneDir = normalize(vec3(0.0, -0.99, 0.12));
        float coneAlign = smoothstep(0.38, 0.90, dot(normalize(toDrop), coneDir));
        float lampGlow = coneAlign * exp(-dist * 0.30) * uLampIntensity;

        // 雨丝同样被温暖的班车车厢与车头大灯染金增亮
        float busGlow = 0.0;
        if (uBusCabinIntensity > 0.001) {
          float bDist = length(vWorldPos - uBusCabinPos);
          busGlow += exp(-bDist * 0.32) * uBusCabinIntensity * 0.85;
        }
        if (uBusHeadIntensity > 0.001) {
          vec3 fromHead = vWorldPos - uBusHeadPos;
          float hDist = length(fromHead);
          float hCone = smoothstep(0.76, 0.96, dot(fromHead / max(hDist, 0.001), normalize(uBusHeadDir)));
          busGlow += hCone * exp(-hDist * 0.22) * uBusHeadIntensity * 0.95;
        }

        float warmMix = clamp(lampGlow * 1.45 + busGlow * 1.25, 0.0, 0.98);
        vec3 warmCol = mix(uLampColor, uBusCabinColor, clamp(busGlow / max(lampGlow + busGlow, 0.001), 0.0, 1.0));
        vec3 col = mix(uCoolColor, warmCol * 1.42, warmMix);
        float alpha = xProfile * yProfile * vLayerFade * mix(0.30, 0.72, clamp(lampGlow + busGlow, 0.0, 1.0));

        gl_FragColor = vec4(col, alpha);
      }
    `})}function Fv(i){let t=i>>>0;return()=>(t=t*1664525+1013904223>>>0,t/4294967296)}class Ov{group=new te;streakMat;canopySplashMesh;canopySplashData=[];ribDropMesh;ribDropData=[];groundSplashMesh;groundSplashData=[];burstMesh;burstSlots=[];umbrellaRig;dummy=new Ee;tempVec=new A;rainLevel="light";constructor(t,e){this.group.name="RainSystem",this.umbrellaRig=e;const n=Fv(7474),s=2200,r=new Ue(1,1),o=new Cd;o.index=r.index,o.attributes.position=r.attributes.position,o.attributes.uv=r.attributes.uv;const a=new Float32Array(s*3),l=new Float32Array(s*4);for(let _=0;_<s;_++){const C=n();let R,P,D,S;C<.3?(R=2+n()*7.5,P=5.4+n()*1.4,D=.24+n()*.14,S=.0052):C<.72?(R=-2.2+n()*4.2,P=4.6+n()*1.2,D=.2+n()*.12,S=.0046):(R=-8+n()*5.8,P=3.8+n()*.9,D=.18+n()*.1,S=.004);const x=10.5;a[_*3]=(n()-.5)*2*x,a[_*3+1]=n()*5.4,a[_*3+2]=R,l[_*4]=P,l[_*4+1]=D,l[_*4+2]=S,l[_*4+3]=n()}o.setAttribute("aOffset",new Hr(a,3)),o.setAttribute("aParams",new Hr(l,4)),o.instanceCount=s,this.streakMat=Nv(t);const c=new H(o,this.streakMat);c.name="RainStreaks",c.frustumCulled=!1,c.raycast=()=>{},this.group.add(c);const u=new Tn({color:"#cfe3ea",transparent:!0,opacity:.42,depthWrite:!1}),h=new he(.0042,6,5),d=36;this.canopySplashMesh=new xn(h,u,d),this.canopySplashMesh.frustumCulled=!1,this.canopySplashMesh.raycast=()=>{};for(let _=0;_<d;_++)this.canopySplashData.push({angle:n()*Math.PI*2,rNorm:.12+n()*.82,phase:n(),speed:1.8+n()*1.6});this.group.add(this.canopySplashMesh);const f=new Tn({color:"#eef9ff",transparent:!0,opacity:.84,depthWrite:!1}),g=new he(.0074,7,7);g.scale(.85,1.35,.85);const v=36;this.ribDropMesh=new xn(g,f,v),this.ribDropMesh.frustumCulled=!1,this.ribDropMesh.raycast=()=>{};const m=Math.max(1,e.ribTipLocalPositions.length);for(let _=0;_<v;_++){const C=_<24?_%m/m*Math.PI*2+(n()-.5)*.08:n()*Math.PI*2;this.ribDropData.push({angle:C,startR:.18+n()*.3,phase:n(),speed:.42+n()*.28})}this.group.add(this.ribDropMesh);const p=64;this.groundSplashMesh=new xn(h,u,p),this.groundSplashMesh.frustumCulled=!1,this.groundSplashMesh.raycast=()=>{};for(let _=0;_<p;_++)this.groundSplashData.push({x:-4.2+n()*8.4,z:-.6+n()*5.2,phase:n(),speed:1.5+n()*1.4});this.group.add(this.groundSplashMesh);const w=84,y=new Tn({color:"#eef6f8",transparent:!0,opacity:.82,depthWrite:!1});this.burstMesh=new xn(g,y,w),this.burstMesh.frustumCulled=!1,this.burstMesh.raycast=()=>{};for(let _=0;_<w;_++)this.burstSlots.push({x:0,y:-10,z:0,vx:0,vy:0,vz:0,life:0,maxLife:1,size:0}),this.dummy.position.set(0,-10,0),this.dummy.scale.set(0,0,0),this.dummy.updateMatrix(),this.burstMesh.setMatrixAt(_,this.dummy.matrix);this.burstMesh.instanceMatrix.needsUpdate=!0,this.group.add(this.burstMesh),this.setLevel("light")}setLevel(t){this.rainLevel=t,this.streakMat.uniforms.uRainDensity.value=t==="light"?.45:t==="medium"?.78:1}getLevel(){return this.rainLevel}triggerUmbrellaBurst(){this.umbrellaRig.root.updateWorldMatrix(!0,!1);const t=this.umbrellaRig.ribTipLocalPositions;for(let e=0;e<this.burstSlots.length;e++){const n=t[e%t.length];this.tempVec.copy(n).applyMatrix4(this.umbrellaRig.canopyGroup.matrixWorld);const s=new A(this.tempVec.x-0,0,this.tempVec.z-.05).normalize(),r=Math.sin(e*12.9898)*43758.5453%1,o=1.15+Math.abs(r)*1.45,a=this.burstSlots[e];a.x=this.tempVec.x,a.y=this.tempVec.y,a.z=this.tempVec.z,a.vx=s.x*o+Math.cos(e)*.25,a.vy=.45+Math.abs(Math.sin(e*3.1))*.75,a.vz=s.z*o+Math.sin(e)*.25,a.maxLife=.65+e%5*.08,a.life=a.maxLife,a.size=.9+e%3*.35}}update(t,e){this.umbrellaRig.canopyGroup.updateWorldMatrix(!0,!1);const n=this.rainLevel==="light"?.5:this.rainLevel==="medium"?.8:1;for(let r=0;r<this.canopySplashData.length;r++){const o=this.canopySplashData[r],a=r/this.canopySplashData.length<=n,l=(t*o.speed+o.phase)%1;if(!a||l>.35)this.dummy.scale.set(0,0,0),this.dummy.position.set(0,-10,0);else{const c=l/.35,u=this.umbrellaRig.sampleCanopyTopLocal(o.angle,o.rNorm);u.applyMatrix4(this.umbrellaRig.canopyGroup.matrixWorld);const h=Math.sin(c*Math.PI)*.055,d=(1-c*.6)*.9;this.dummy.position.set(u.x,u.y+h,u.z),this.dummy.scale.set(d,d*1.2,d)}this.dummy.updateMatrix(),this.canopySplashMesh.setMatrixAt(r,this.dummy.matrix)}this.canopySplashMesh.instanceMatrix.needsUpdate=!0;for(let r=0;r<this.ribDropData.length;r++){const o=this.ribDropData[r],a=(t*o.speed+o.phase)%1;if(a<.62){const l=a/.62,c=o.startR+(1-o.startR)*Math.pow(l,1.32),u=this.umbrellaRig.sampleCanopyTopLocal(o.angle,c);this.tempVec.copy(u).applyMatrix4(this.umbrellaRig.canopyGroup.matrixWorld),this.dummy.position.set(this.tempVec.x,this.tempVec.y+.004,this.tempVec.z);const h=.72+l*.42;this.dummy.scale.set(h,.85+l*.35,h)}else if(a<.74){const l=(a-.62)/.12,c=this.umbrellaRig.sampleCanopyTopLocal(o.angle,1);this.tempVec.copy(c).applyMatrix4(this.umbrellaRig.canopyGroup.matrixWorld),this.dummy.position.set(this.tempVec.x,this.tempVec.y-.014*l,this.tempVec.z);const u=1.12+Math.sin(l*Math.PI)*.22;this.dummy.scale.setScalar(u)}else{const l=a-.74,c=this.umbrellaRig.sampleCanopyTopLocal(o.angle,1);this.tempVec.copy(c).applyMatrix4(this.umbrellaRig.canopyGroup.matrixWorld);const u=this.tempVec.y-.014-l*l*3.8;u>.03?(this.dummy.position.set(this.tempVec.x,u,this.tempVec.z),this.dummy.scale.set(.85,1.55,.85)):(this.dummy.position.set(0,-10,0),this.dummy.scale.set(0,0,0))}this.dummy.updateMatrix(),this.ribDropMesh.setMatrixAt(r,this.dummy.matrix)}this.ribDropMesh.instanceMatrix.needsUpdate=!0;for(let r=0;r<this.groundSplashData.length;r++){const o=this.groundSplashData[r],a=r/this.groundSplashData.length<=n,l=(t*o.speed+o.phase)%1;if(!a||l>.28)this.dummy.position.set(0,-10,0),this.dummy.scale.set(0,0,0);else{const c=l/.28,u=Math.sin(c*Math.PI)*.048,h=(1-c*.5)*.78;this.dummy.position.set(o.x,.01+u,o.z),this.dummy.scale.set(h,h*1.4,h)}this.dummy.updateMatrix(),this.groundSplashMesh.setMatrixAt(r,this.dummy.matrix)}this.groundSplashMesh.instanceMatrix.needsUpdate=!0;let s=!1;for(let r=0;r<this.burstSlots.length;r++){const o=this.burstSlots[r];if(o.life>0){s=!0,o.life=Math.max(0,o.life-e),o.vy-=5.8*e,o.x+=o.vx*e,o.y+=o.vy*e,o.z+=o.vz*e,o.y<=.01&&(o.life=0);const a=o.life>0?o.life/o.maxLife*o.size:0;this.dummy.position.set(o.x,o.y,o.z),this.dummy.scale.setScalar(a),this.dummy.updateMatrix(),this.burstMesh.setMatrixAt(r,this.dummy.matrix)}}s&&(this.burstMesh.instanceMatrix.needsUpdate=!0)}}class Bv{container;busBtn;constructor(t){this.container=document.createElement("div"),this.container.id="totoro-hud",this.container.style.cssText=`
      position: fixed;
      inset: 0;
      pointer-events: none;
      z-index: 20;
      display: flex;
      flex-direction: column;
      justify-content: flex-end;
      align-items: flex-end;
      padding: 18px 22px;
    `,this.busBtn=document.createElement("button"),this.busBtn.type="button",this.busBtn.textContent="进站",this.busBtn.style.cssText=`
      appearance: none;
      pointer-events: auto;
      border: 1px solid rgba(255, 198, 98, 0.55);
      background: rgba(58, 78, 48, 0.84);
      backdrop-filter: blur(12px);
      color: #fff6d8;
      font-size: 13px;
      font-weight: 600;
      letter-spacing: 0.06em;
      padding: 8px 20px;
      border-radius: 999px;
      cursor: pointer;
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.38);
      transition: background 0.18s ease, border-color 0.18s ease, opacity 0.18s ease, transform 0.15s ease;
    `,this.busBtn.onmouseenter=()=>{this.busBtn.disabled||(this.busBtn.style.background="rgba(84, 110, 64, 0.94)",this.busBtn.style.borderColor="rgba(255, 206, 112, 0.78)")},this.busBtn.onmouseleave=()=>{this.busBtn.style.background="rgba(58, 78, 48, 0.84)",this.busBtn.style.borderColor="rgba(255, 198, 98, 0.55)"},this.busBtn.onclick=()=>t.onBusAction(),this.container.appendChild(this.busBtn),document.body.appendChild(this.container)}setBusButtonState(t,e){this.busBtn.textContent=t,this.busBtn.disabled=e,this.busBtn.style.opacity=e?"0.72":"1.0",this.busBtn.style.cursor=e?"default":"pointer"}setVisible(t){this.container.style.display=t?"flex":"none"}}const zv={uniforms:{tDiffuse:{value:null},uDarkness:{value:.24},uOffset:{value:1.02},uWarmTint:{value:new wt("#ffdfa4")}},vertexShader:`
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,fragmentShader:`
    uniform sampler2D tDiffuse;
    uniform float uDarkness;
    uniform float uOffset;
    uniform vec3 uWarmTint;
    varying vec2 vUv;
    void main() {
      vec4 tex = texture2D(tDiffuse, vUv);
      vec2 uv = (vUv - vec2(0.5)) * vec2(uOffset);
      float vig = clamp(1.0 - dot(uv, uv) * uDarkness, 0.0, 1.0);
      // 轻柔吉卜力电影中心暖调微光，整体画面更温润治愈
      float centerGlow = clamp(1.0 - dot(uv * 1.05, uv * 1.05), 0.0, 1.0);
      vec3 col = tex.rgb;
      float luma = dot(col, vec3(0.299, 0.587, 0.114));
      col = mix(col, col * uWarmTint * 1.08, centerGlow * 0.18 * smoothstep(0.04, 0.45, luma));
      col *= mix(0.72, 1.03, vig);
      gl_FragColor = vec4(col, tex.a);
    }
  `},ks=[];window.addEventListener("error",i=>ks.push(i.message));window.addEventListener("unhandledrejection",i=>ks.push(String(i.reason)));function Gv(){const i=document.getElementById("app"),t=Gg(),e=new Oh;e.background=new wt("#0c1728"),e.fog=new ka(Tt.colors.fog,Tt.colors.fogDensity);const n=window.innerWidth,s=window.innerHeight,r=new Ke(Tt.camera.fov,n/s,Tt.camera.near,Tt.camera.far);r.position.set(...Tt.camera.position);const o=new mg({antialias:!0,powerPreference:"high-performance"}),a=Math.min(window.devicePixelRatio,2);o.setPixelRatio(a),o.setSize(n,s),o.shadowMap.enabled=!0,o.shadowMap.type=gc,o.toneMapping=Pa,o.toneMappingExposure=1.1,o.outputColorSpace=ye,o.info.autoReset=!1,i.appendChild(o.domElement);const l=new cn(n,s,{type:bn,samples:4}),c=new Ug(o,l);c.setPixelRatio(a),c.setSize(n,s),c.addPass(new Og(e,r));const u=new hs(new W(n,s),.44,.68,.86);c.addPass(u),c.addPass(new hu(zv)),c.addPass(new Fg);const h=new vg(r,o.domElement);h.enableDamping=!0,h.dampingFactor=.06,h.enablePan=!0,h.panSpeed=.75,h.rotateSpeed=.85,h.zoomSpeed=.9,h.minAzimuthAngle=-1/0,h.maxAzimuthAngle=1/0,h.minPolarAngle=.12,h.maxPolarAngle=Math.PI*.492,h.minDistance=1.6,h.maxDistance=18,h.target.set(...Tt.camera.target),h.update();const d=new Td("#6c90bc","#192434",1.02);e.add(d);const f=gv(t);e.add(f.root),e.add(fv(t));const g=hv(t);e.add(g.root);const v=Ev(t);e.add(v.root),e.add(v.chibiGroup);const m=Lv(t);v.umbrellaAnchor.add(m.root);const p=vv(t);e.add(p.root);const w=rv(t);e.add(w.root);const y=new Ov(t,m);e.add(y.group);const _=new Uv(t,a);e.add(_.points);const C=new Kg(v,m,p,g,t),R=new Dv;let P;const D=new Xg(e,w,v,m,t,{onStateChange:O=>{if(P)switch(O){case"idle":P.setBusButtonState("进站",!1);break;case"approaching":case"door_opening":P.setBusButtonState("班车进站中...",!0);break;case"boarding":P.setBusButtonState("龙猫上车中...",!0);break;case"door_closing":case"departing":P.setBusButtonState("发车驶离中...",!0);break;case"departed":P.setBusButtonState("重新等车",!1);break}},onBusSoundUpdate:(O,nt,K)=>{R.updateBusSound(O,nt,K)},onBusBrakeOrDoor:O=>{R.playBusBrakeOrDoor(O)},onTotoroStep:O=>{R.playTotoroFootstep(O)},onChibiStep:O=>{R.playChibiStep(O)}}),S=()=>{D.isControllingCharacters()||(C.triggerChibiHop(),R.playChibiSqueak())};P=new Bv({onBusAction:()=>{const O=D.getState();O==="idle"?(R.playBusArrivalChime(),D.startArrival()):O==="departed"&&D.reset()}});const x=new Pd,L=new W,U=[...p.interactiveMeshes],F=[...g.interactiveMeshes],k=[...v.interactiveMeshes],j=[...m.interactiveMeshes],X=[...v.chibiInteractiveMeshes],et=[...U,...F,...X,...j,...k];let q=0;const ut=(O,nt)=>{const K=Math.hypot((O+.1)/1.95,(nt-1.15)/1.05),vt=Math.hypot((O+1.8)/.95,(nt-.88)/.55);return K<1.15||vt<1.15},ft=(O,nt,K=1)=>{t.uClickRipples.value[q].set(O,nt,t.uTime.value,K),q=(q+1)%4};let gt={x:0,y:0},Nt=!1,Vt=0;const J=O=>{const nt=o.domElement.getBoundingClientRect();L.x=(O.clientX-nt.left)/nt.width*2-1,L.y=-((O.clientY-nt.top)/nt.height)*2+1,x.setFromCamera(L,r)};o.domElement.addEventListener("pointerdown",O=>{Nt=!0,gt={x:O.clientX,y:O.clientY}}),o.domElement.addEventListener("pointermove",O=>{if(Nt)return;const nt=performance.now();if(nt-Vt<55)return;if(Vt=nt,J(O),x.intersectObjects(et,!1).length>0){o.domElement.style.cursor="pointer";return}const vt=x.intersectObject(f.groundMesh,!1);if(vt.length>0&&ut(vt[0].point.x,vt[0].point.z)){o.domElement.style.cursor="pointer";return}o.domElement.style.cursor="grab"}),o.domElement.addEventListener("pointerup",O=>{if(Nt=!1,Math.hypot(O.clientX-gt.x,O.clientY-gt.y)>6)return;J(O);const K=D.isControllingCharacters()?[...U,...F]:et,vt=x.intersectObjects(K,!1);if(vt.length>0){const E=vt[0].object;if(U.includes(E)){const M=C.toggleLamp();R.playLampSwitch(M);return}if(F.includes(E)){C.triggerSignSway(1),R.playSignSway();return}if(!D.isControllingCharacters()){if(X.includes(E)){S();return}if(j.includes(E)){const M=m.getMode()==="umbrella"?"leaf":"umbrella";m.setMode(M),C.triggerPropSwap(),y.triggerUmbrellaBurst(),R.playPropSwap(M==="leaf");return}if(k.includes(E)){C.triggerTotoroHopAndGrin(),y.triggerUmbrellaBurst(),R.playUmbrellaShakeSplash(),R.playTotoroGrinHop();return}}}const ct=x.intersectObject(f.groundMesh,!1);if(ct.length>0){const E=ct[0].point;ut(E.x,E.z)&&(ft(E.x,E.z,1),R.playWaterPlop())}});const ot=document.createElement("pre");ot.id="qa-stats",ot.style.cssText="position:fixed;left:0;top:0;width:1px;height:1px;overflow:hidden;opacity:0.005;pointer-events:none;margin:0;",i.appendChild(ot);let mt=!1,lt=3.5,At="free";const Gt=()=>{const O=o.info.render.calls,nt=o.info.render.triangles,K=C.isLampOn(),vt=Number(C.getSignAngle().toFixed(3)),ct=JSON.stringify({view:At,busState:D.getState(),lampOn:K,signAngle:vt,drawCalls:O,triangles:nt,errors:ks});ot.textContent=ct,ot.setAttribute("data-stats",ct),mt&&(document.title=`QA:${At}|dc=${O}|tri=${nt}|lamp=${K?1:0}|sign=${vt}|err=${ks.length}`)},ht=(O,nt=3.5)=>{if(mt=!0,lt=nt,At=O,P.setVisible(!1),h.enableDamping=!1,C.setLampOn(!0,!0),C.setSignSwayPreview(0,0),C.setTotoroGrinPreview(-1,0),m.setMode("umbrella"),t.uClickRipples.value.forEach(K=>K.set(0,0,-99,0)),O==="zoomout")D.reset(),r.fov=40,r.position.set(0,2.35,14.2),h.target.set(0,1.35,.2);else if(O==="bus_stop")D.jumpToSnapshot("bus_stop"),r.fov=42,r.position.set(.55,1.85,9.2),h.target.set(1.15,1.35,.9);else if(O==="bus_board")D.jumpToSnapshot("bus_board"),r.fov=42,r.position.set(.65,1.85,8.4),h.target.set(1.35,1.25,.8);else if(O==="bus_depart")D.jumpToSnapshot("bus_depart"),r.fov=42,r.position.set(-.2,1.78,8.2),h.target.set(-.4,1.35,1.4);else if(O==="lamp_off"){D.reset(),C.setLampOn(!1,!0);const K=Tt.qaViews.V1;r.fov=K.fov,r.position.set(...K.position),h.target.set(...K.target)}else if(O==="sign_sway"){D.reset(),C.setSignSwayPreview(.24,.06);const K=Tt.qaViews.V3;r.fov=K.fov,r.position.set(...K.position),h.target.set(...K.target)}else if(O==="totoro_grin"){D.reset(),C.setTotoroGrinPreview(1,.3);const K=Tt.qaViews.V2;r.fov=K.fov,r.position.set(0,1.65,2.75),h.target.set(0,1.58,0)}else if(O==="lotus_leaf"){D.reset(),m.setMode("leaf"),t.uClickRipples.value[0].set(.12,1.12,lt-.55,1);const K=Tt.qaViews.V1;r.fov=K.fov,r.position.set(...K.position),h.target.set(...K.target)}else{D.reset();const K=Tt.qaViews[O];if(!K)return;r.fov=K.fov,r.position.set(...K.position),h.target.set(...K.target)}r.updateProjectionMatrix(),h.update(),C.update(lt,0,!0,D.isControllingCharacters()),y.update(lt,0),o.info.reset(),c.render(),Gt()};window.__TOTORO_QA__={setView:ht,setFreeTime:()=>{mt=!1,h.enableDamping=!0,P.setVisible(!0)},triggerBus:()=>D.startArrival(),toggleLamp:()=>C.toggleLamp(),triggerSignSway:()=>C.triggerSignSway(1),getStats:()=>({drawCalls:o.info.render.calls,triangles:o.info.render.triangles,errors:[...ks],view:At,busState:D.getState(),lampOn:C.isLampOn(),signAngle:C.getSignAngle()})};const Z=new URLSearchParams(window.location.search),I=Z.get("qa"),G=parseFloat(Z.get("t")??"3.5");I&&(I in Tt.qaViews||I==="zoomout"||I==="bus_stop"||I==="bus_board"||I==="bus_depart"||I==="lamp_off"||I==="sign_sway"||I==="totoro_grin"||I==="lotus_leaf")&&ht(I,Number.isFinite(G)?G:3.5),window.addEventListener("resize",()=>{const O=window.innerWidth,nt=window.innerHeight,K=Math.min(window.devicePixelRatio,2);r.aspect=O/nt,r.updateProjectionMatrix(),o.setPixelRatio(K),o.setSize(O,nt),c.setPixelRatio(K),c.setSize(O,nt),u.setSize(O,nt),_.setPixelRatio(K)});const T=new iu,at=()=>{requestAnimationFrame(at);const O=Math.min(T.getDelta(),.05);if(mt){C.update(lt,0,!0,D.isControllingCharacters()),y.update(lt,0),o.info.reset(),c.render(),Gt();return}const nt=T.elapsedTime;h.target.x=qt.clamp(h.target.x,-10,10),h.target.y=qt.clamp(h.target.y,.3,4.5),h.target.z=qt.clamp(h.target.z,-6,8),h.update(),D.update(O),C.update(nt,O,!1,D.isControllingCharacters()),y.update(nt,O),o.info.reset(),c.render()};at()}Gv();
