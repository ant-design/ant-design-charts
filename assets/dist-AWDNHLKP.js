import{B as o0,a as Y,b as zh,c as O,d as He,e as le,f as jh,g as ci,h as Hh,i as xr,j as $h,k as _l,l as Wh,m as qh,n as Re,o as Ui,p as Jo,q as Kh,r as li,s as Xh,t as Yh,u as Zh,v as Fs,w as Ns,x as Jh,y as xl,z as Qh}from"./chunk-BPET4BV7.js";import{c as s0,d as H,i as ve,j as or,k as Bs,l as Ur,o as _r}from"./chunk-QC273G4W.js";import{d as sr}from"./chunk-VUJKWCT3.js";var a0=Symbol.for("@antv/l7@3/loaders");function Sl(){let t=globalThis;return t[a0]??(t[a0]={})}var VF=1/Math.PI*180,kF=1/180*Math.PI,_S={EPSILON:1e-12,debug:!1,precision:4,printTypes:!1,printDegrees:!1,printRowMajor:!0,_cartographicRadians:!1};globalThis.mathgl=globalThis.mathgl||{config:{..._S}};var Rt=globalThis.mathgl.config;function c0(t,{precision:e=Rt.precision}={}){return t=xS(t),`${parseFloat(t.toPrecision(e))}`}function Ds(t){return Array.isArray(t)||ArrayBuffer.isView(t)&&!(t instanceof DataView)}function ed(t,e,r){let n=Rt.EPSILON;r&&(Rt.EPSILON=r);try{if(t===e)return!0;if(Ds(t)&&Ds(e)){if(t.length!==e.length)return!1;for(let i=0;i<t.length;++i)if(!ed(t[i],e[i]))return!1;return!0}return t&&t.equals?t.equals(e):e&&e.equals?e.equals(t):typeof t=="number"&&typeof e=="number"?Math.abs(t-e)<=Rt.EPSILON*Math.max(1,Math.abs(t),Math.abs(e)):!1}finally{Rt.EPSILON=n}}function xS(t){return Math.round(t/Rt.EPSILON)*Rt.EPSILON}var ui=class extends Array{clone(){return new this.constructor().copy(this)}fromArray(e,r=0){for(let n=0;n<this.ELEMENTS;++n)this[n]=e[n+r];return this.check()}toArray(e=[],r=0){for(let n=0;n<this.ELEMENTS;++n)e[r+n]=this[n];return e}toObject(e){return e}from(e){return Array.isArray(e)?this.copy(e):this.fromObject(e)}to(e){return e===this?this:Ds(e)?this.toArray(e):this.toObject(e)}toTarget(e){return e?this.to(e):this}toString(){return this.formatString(Rt)}formatString(e){let r="";for(let n=0;n<this.ELEMENTS;++n)r+=(n>0?", ":"")+c0(this[n],e);return`${e.printTypes?this.constructor.name:""}[${r}]`}equals(e){if(!e||this.length!==e.length)return!1;for(let r=0;r<this.ELEMENTS;++r)if(!ed(this[r],e[r]))return!1;return!0}exactEquals(e){if(!e||this.length!==e.length)return!1;for(let r=0;r<this.ELEMENTS;++r)if(this[r]!==e[r])return!1;return!0}negate(){for(let e=0;e<this.ELEMENTS;++e)this[e]=-this[e];return this.check()}lerp(e,r,n){if(n===void 0)return this.lerp(this,e,r);for(let i=0;i<this.ELEMENTS;++i){let s=e[i],o=typeof r=="number"?r:r[i];this[i]=s+n*(o-s)}return this.check()}min(e){for(let r=0;r<this.ELEMENTS;++r)this[r]=Math.min(e[r],this[r]);return this.check()}max(e){for(let r=0;r<this.ELEMENTS;++r)this[r]=Math.max(e[r],this[r]);return this.check()}clamp(e,r){for(let n=0;n<this.ELEMENTS;++n)this[n]=Math.min(Math.max(this[n],e[n]),r[n]);return this.check()}add(...e){for(let r of e)for(let n=0;n<this.ELEMENTS;++n)this[n]+=r[n];return this.check()}subtract(...e){for(let r of e)for(let n=0;n<this.ELEMENTS;++n)this[n]-=r[n];return this.check()}scale(e){if(typeof e=="number")for(let r=0;r<this.ELEMENTS;++r)this[r]*=e;else for(let r=0;r<this.ELEMENTS&&r<e.length;++r)this[r]*=e[r];return this.check()}multiplyByScalar(e){for(let r=0;r<this.ELEMENTS;++r)this[r]*=e;return this.check()}check(){if(Rt.debug&&!this.validate())throw new Error(`math.gl: ${this.constructor.name} some fields set to invalid numbers'`);return this}validate(){let e=this.length===this.ELEMENTS;for(let r=0;r<this.ELEMENTS;++r)e=e&&Number.isFinite(this[r]);return e}};function SS(t,e){if(t.length!==e)return!1;for(let r=0;r<t.length;++r)if(!Number.isFinite(t[r]))return!1;return!0}function it(t){if(!Number.isFinite(t))throw new Error(`Invalid number ${JSON.stringify(t)}`);return t}function Ps(t,e,r=""){if(Rt.debug&&!SS(t,e))throw new Error(`math.gl: ${r} some fields set to invalid numbers'`);return t}var Os=class extends ui{toString(){let e="[";if(Rt.printRowMajor){e+="row-major:";for(let r=0;r<this.RANK;++r)for(let n=0;n<this.RANK;++n)e+=` ${this[n*this.RANK+r]}`}else{e+="column-major:";for(let r=0;r<this.ELEMENTS;++r)e+=` ${this[r]}`}return e+="]",e}getElementIndex(e,r){return r*this.RANK+e}getElement(e,r){return this[r*this.RANK+e]}setElement(e,r,n){return this[r*this.RANK+e]=it(n),this}getColumn(e,r=new Array(this.RANK).fill(-0)){let n=e*this.RANK;for(let i=0;i<this.RANK;++i)r[i]=this[n+i];return r}setColumn(e,r){let n=e*this.RANK;for(let i=0;i<this.RANK;++i)this[n+i]=r[i];return this}};function td(t,e){if(!t)throw new Error(`math.gl assertion ${e}`)}var wl=class extends ui{get x(){return this[0]}set x(e){this[0]=it(e)}get y(){return this[1]}set y(e){this[1]=it(e)}len(){return Math.sqrt(this.lengthSquared())}magnitude(){return this.len()}lengthSquared(){let e=0;for(let r=0;r<this.ELEMENTS;++r)e+=this[r]*this[r];return e}magnitudeSquared(){return this.lengthSquared()}distance(e){return Math.sqrt(this.distanceSquared(e))}distanceSquared(e){let r=0;for(let n=0;n<this.ELEMENTS;++n){let i=this[n]-e[n];r+=i*i}return it(r)}dot(e){let r=0;for(let n=0;n<this.ELEMENTS;++n)r+=this[n]*e[n];return it(r)}normalize(){let e=this.magnitude();if(e!==0)for(let r=0;r<this.ELEMENTS;++r)this[r]/=e;return this.check()}multiply(...e){for(let r of e)for(let n=0;n<this.ELEMENTS;++n)this[n]*=r[n];return this.check()}divide(...e){for(let r of e)for(let n=0;n<this.ELEMENTS;++n)this[n]/=r[n];return this.check()}lengthSq(){return this.lengthSquared()}distanceTo(e){return this.distance(e)}distanceToSquared(e){return this.distanceSquared(e)}getComponent(e){return td(e>=0&&e<this.ELEMENTS,"index is out of range"),it(this[e])}setComponent(e,r){return td(e>=0&&e<this.ELEMENTS,"index is out of range"),this[e]=r,this.check()}addVectors(e,r){return this.copy(e).add(r)}subVectors(e,r){return this.copy(e).subtract(r)}multiplyVectors(e,r){return this.copy(e).multiply(r)}addScaledVector(e,r){for(let n=0;n<this.ELEMENTS;++n)this[n]+=e[n]*r;return this.check()}};var st=typeof Float32Array<"u"?Float32Array:Array,sn=Math.random;function Sr(t){return t>=0?Math.round(t):t%.5===0?Math.floor(t):Math.round(t)}var tN=Math.PI/180;function l0(){let t=new st(2);return st!==Float32Array&&(t[0]=0,t[1]=0),t}function wS(t){let e=new st(2);return e[0]=t[0],e[1]=t[1],e}function MS(t,e){let r=new st(2);return r[0]=t,r[1]=e,r}function IS(t,e){return t[0]=e[0],t[1]=e[1],t}function AS(t,e,r){return t[0]=e,t[1]=r,t}function TS(t,e,r){return t[0]=e[0]+r[0],t[1]=e[1]+r[1],t}function u0(t,e,r){return t[0]=e[0]-r[0],t[1]=e[1]-r[1],t}function f0(t,e,r){return t[0]=e[0]*r[0],t[1]=e[1]*r[1],t}function h0(t,e,r){return t[0]=e[0]/r[0],t[1]=e[1]/r[1],t}function ES(t,e){return t[0]=Math.ceil(e[0]),t[1]=Math.ceil(e[1]),t}function CS(t,e){return t[0]=Math.floor(e[0]),t[1]=Math.floor(e[1]),t}function LS(t,e,r){return t[0]=Math.min(e[0],r[0]),t[1]=Math.min(e[1],r[1]),t}function RS(t,e,r){return t[0]=Math.max(e[0],r[0]),t[1]=Math.max(e[1],r[1]),t}function BS(t,e){return t[0]=Sr(e[0]),t[1]=Sr(e[1]),t}function FS(t,e,r){return t[0]=e[0]*r,t[1]=e[1]*r,t}function NS(t,e,r,n){return t[0]=e[0]+r[0]*n,t[1]=e[1]+r[1]*n,t}function d0(t,e){let r=e[0]-t[0],n=e[1]-t[1];return Math.sqrt(r*r+n*n)}function p0(t,e){let r=e[0]-t[0],n=e[1]-t[1];return r*r+n*n}function m0(t){let e=t[0],r=t[1];return Math.sqrt(e*e+r*r)}function g0(t){let e=t[0],r=t[1];return e*e+r*r}function DS(t,e){return t[0]=-e[0],t[1]=-e[1],t}function PS(t,e){return t[0]=1/e[0],t[1]=1/e[1],t}function OS(t,e){let r=e[0],n=e[1],i=r*r+n*n;return i>0&&(i=1/Math.sqrt(i)),t[0]=e[0]*i,t[1]=e[1]*i,t}function US(t,e){return t[0]*e[0]+t[1]*e[1]}function VS(t,e,r){let n=e[0]*r[1]-e[1]*r[0];return t[0]=t[1]=0,t[2]=n,t}function kS(t,e,r,n){let i=e[0],s=e[1];return t[0]=i+n*(r[0]-i),t[1]=s+n*(r[1]-s),t}function GS(t,e){e=e===void 0?1:e;let r=sn()*2*Math.PI;return t[0]=Math.cos(r)*e,t[1]=Math.sin(r)*e,t}function zS(t,e,r){let n=e[0],i=e[1];return t[0]=r[0]*n+r[2]*i,t[1]=r[1]*n+r[3]*i,t}function jS(t,e,r){let n=e[0],i=e[1];return t[0]=r[0]*n+r[2]*i+r[4],t[1]=r[1]*n+r[3]*i+r[5],t}function rd(t,e,r){let n=e[0],i=e[1];return t[0]=r[0]*n+r[3]*i+r[6],t[1]=r[1]*n+r[4]*i+r[7],t}function nd(t,e,r){let n=e[0],i=e[1];return t[0]=r[0]*n+r[4]*i+r[12],t[1]=r[1]*n+r[5]*i+r[13],t}function HS(t,e,r,n){let i=e[0]-r[0],s=e[1]-r[1],o=Math.sin(n),a=Math.cos(n);return t[0]=i*a-s*o+r[0],t[1]=i*o+s*a+r[1],t}function $S(t,e){let r=t[0],n=t[1],i=e[0],s=e[1],o=Math.sqrt((r*r+n*n)*(i*i+s*s)),a=o&&(r*i+n*s)/o;return Math.acos(Math.min(Math.max(a,-1),1))}function WS(t){return t[0]=0,t[1]=0,t}function qS(t){return`vec2(${t[0]}, ${t[1]})`}function KS(t,e){return t[0]===e[0]&&t[1]===e[1]}function XS(t,e){let r=t[0],n=t[1],i=e[0],s=e[1];return Math.abs(r-i)<=1e-6*Math.max(1,Math.abs(r),Math.abs(i))&&Math.abs(n-s)<=1e-6*Math.max(1,Math.abs(n),Math.abs(s))}var YS=m0,ZS=u0,JS=f0,QS=h0,ew=d0,tw=p0,rw=g0,nw=(function(){let t=l0();return function(e,r,n,i,s,o){let a,c;for(r||(r=2),n||(n=0),i?c=Math.min(i*r+n,e.length):c=e.length,a=n;a<c;a+=r)t[0]=e[a],t[1]=e[a+1],s(t,t,o),e[a]=t[0],e[a+1]=t[1];return e}})();function y0(t,e,r){let n=e[0],i=e[1],s=r[3]*n+r[7]*i||1;return t[0]=(r[0]*n+r[4]*i)/s,t[1]=(r[1]*n+r[5]*i)/s,t}function Il(t,e,r){let n=e[0],i=e[1],s=e[2],o=r[3]*n+r[7]*i+r[11]*s||1;return t[0]=(r[0]*n+r[4]*i+r[8]*s)/o,t[1]=(r[1]*n+r[5]*i+r[9]*s)/o,t[2]=(r[2]*n+r[6]*i+r[10]*s)/o,t}function b0(t,e,r){let n=e[0],i=e[1];return t[0]=r[0]*n+r[2]*i,t[1]=r[1]*n+r[3]*i,t[2]=e[2],t}function v0(t,e,r){let n=e[0],i=e[1],s=e[2];return t[0]=r[0]*n+r[3]*i+r[6]*s,t[1]=r[1]*n+r[4]*i+r[7]*s,t[2]=r[2]*n+r[5]*i+r[8]*s,t[3]=e[3],t}function Al(){let t=new st(3);return st!==Float32Array&&(t[0]=0,t[1]=0,t[2]=0),t}function iw(t){let e=new st(3);return e[0]=t[0],e[1]=t[1],e[2]=t[2],e}function _0(t){let e=t[0],r=t[1],n=t[2];return Math.sqrt(e*e+r*r+n*n)}function Tl(t,e,r){let n=new st(3);return n[0]=t,n[1]=e,n[2]=r,n}function sw(t,e){return t[0]=e[0],t[1]=e[1],t[2]=e[2],t}function ow(t,e,r,n){return t[0]=e,t[1]=r,t[2]=n,t}function aw(t,e,r){return t[0]=e[0]+r[0],t[1]=e[1]+r[1],t[2]=e[2]+r[2],t}function x0(t,e,r){return t[0]=e[0]-r[0],t[1]=e[1]-r[1],t[2]=e[2]-r[2],t}function S0(t,e,r){return t[0]=e[0]*r[0],t[1]=e[1]*r[1],t[2]=e[2]*r[2],t}function w0(t,e,r){return t[0]=e[0]/r[0],t[1]=e[1]/r[1],t[2]=e[2]/r[2],t}function cw(t,e){return t[0]=Math.ceil(e[0]),t[1]=Math.ceil(e[1]),t[2]=Math.ceil(e[2]),t}function lw(t,e){return t[0]=Math.floor(e[0]),t[1]=Math.floor(e[1]),t[2]=Math.floor(e[2]),t}function uw(t,e,r){return t[0]=Math.min(e[0],r[0]),t[1]=Math.min(e[1],r[1]),t[2]=Math.min(e[2],r[2]),t}function fw(t,e,r){return t[0]=Math.max(e[0],r[0]),t[1]=Math.max(e[1],r[1]),t[2]=Math.max(e[2],r[2]),t}function hw(t,e){return t[0]=Sr(e[0]),t[1]=Sr(e[1]),t[2]=Sr(e[2]),t}function dw(t,e,r){return t[0]=e[0]*r,t[1]=e[1]*r,t[2]=e[2]*r,t}function pw(t,e,r,n){return t[0]=e[0]+r[0]*n,t[1]=e[1]+r[1]*n,t[2]=e[2]+r[2]*n,t}function M0(t,e){let r=e[0]-t[0],n=e[1]-t[1],i=e[2]-t[2];return Math.sqrt(r*r+n*n+i*i)}function I0(t,e){let r=e[0]-t[0],n=e[1]-t[1],i=e[2]-t[2];return r*r+n*n+i*i}function A0(t){let e=t[0],r=t[1],n=t[2];return e*e+r*r+n*n}function mw(t,e){return t[0]=-e[0],t[1]=-e[1],t[2]=-e[2],t}function gw(t,e){return t[0]=1/e[0],t[1]=1/e[1],t[2]=1/e[2],t}function id(t,e){let r=e[0],n=e[1],i=e[2],s=r*r+n*n+i*i;return s>0&&(s=1/Math.sqrt(s)),t[0]=e[0]*s,t[1]=e[1]*s,t[2]=e[2]*s,t}function Qo(t,e){return t[0]*e[0]+t[1]*e[1]+t[2]*e[2]}function Vi(t,e,r){let n=e[0],i=e[1],s=e[2],o=r[0],a=r[1],c=r[2];return t[0]=i*c-s*a,t[1]=s*o-n*c,t[2]=n*a-i*o,t}function yw(t,e,r,n){let i=e[0],s=e[1],o=e[2];return t[0]=i+n*(r[0]-i),t[1]=s+n*(r[1]-s),t[2]=o+n*(r[2]-o),t}function bw(t,e,r,n){let i=Qo(e,r),s=Math.acos(Math.min(Math.max(i,-1),1)),o=Math.sin(s);if(o<=1e-6&&i<0){let l=e[0],u=e[1],f=e[2],h=e[1]*r[2]-e[2]*r[1],d=e[2]*r[0]-e[0]*r[2],p=e[0]*r[1]-e[1]*r[0],m=Math.hypot(h,d,p),g=Math.atan2(m,i);m===0&&(Math.abs(e[0])<.9?(h=0,d=e[2],p=-e[1]):(h=-e[2],d=0,p=e[0]),m=Math.hypot(h,d,p)),h/=m,d/=m,p/=m;let b=Math.cos(n*g),v=Math.sin(n*g);return t[0]=b*l+v*(d*f-p*u),t[1]=b*u+v*(p*l-h*f),t[2]=b*f+v*(h*u-d*l),t}let a=o>1e-6?Math.sin((1-n)*s)/o:1-n,c=o>1e-6?Math.sin(n*s)/o:n;return t[0]=a*e[0]+c*r[0],t[1]=a*e[1]+c*r[1],t[2]=a*e[2]+c*r[2],t}function vw(t,e,r,n,i,s){let o=s*s,a=o*(2*s-3)+1,c=o*(s-2)+s,l=o*(s-1),u=o*(3-2*s);return t[0]=e[0]*a+r[0]*c+n[0]*l+i[0]*u,t[1]=e[1]*a+r[1]*c+n[1]*l+i[1]*u,t[2]=e[2]*a+r[2]*c+n[2]*l+i[2]*u,t}function _w(t,e,r,n,i,s){let o=1-s,a=o*o,c=s*s,l=a*o,u=3*s*a,f=3*c*o,h=c*s;return t[0]=e[0]*l+r[0]*u+n[0]*f+i[0]*h,t[1]=e[1]*l+r[1]*u+n[1]*f+i[1]*h,t[2]=e[2]*l+r[2]*u+n[2]*f+i[2]*h,t}function xw(t,e){e=e===void 0?1:e;let r=sn()*2*Math.PI,n=sn()*2-1,i=Math.sqrt(1-n*n)*e;return t[0]=Math.cos(r)*i,t[1]=Math.sin(r)*i,t[2]=n*e,t}function ea(t,e,r){let n=e[0],i=e[1],s=e[2],o=r[3]*n+r[7]*i+r[11]*s+r[15];return o=o||1,t[0]=(r[0]*n+r[4]*i+r[8]*s+r[12])/o,t[1]=(r[1]*n+r[5]*i+r[9]*s+r[13])/o,t[2]=(r[2]*n+r[6]*i+r[10]*s+r[14])/o,t}function ta(t,e,r){let n=e[0],i=e[1],s=e[2];return t[0]=n*r[0]+i*r[3]+s*r[6],t[1]=n*r[1]+i*r[4]+s*r[7],t[2]=n*r[2]+i*r[5]+s*r[8],t}function sd(t,e,r){let n=r[0],i=r[1],s=r[2],o=r[3],a=e[0],c=e[1],l=e[2],u=i*l-s*c,f=s*a-n*l,h=n*c-i*a,d=i*h-s*f,p=s*u-n*h,m=n*f-i*u,g=o*2;return u*=g,f*=g,h*=g,d*=2,p*=2,m*=2,t[0]=a+u+d,t[1]=c+f+p,t[2]=l+h+m,t}function od(t,e,r,n){let i=[],s=[];return i[0]=e[0]-r[0],i[1]=e[1]-r[1],i[2]=e[2]-r[2],s[0]=i[0],s[1]=i[1]*Math.cos(n)-i[2]*Math.sin(n),s[2]=i[1]*Math.sin(n)+i[2]*Math.cos(n),t[0]=s[0]+r[0],t[1]=s[1]+r[1],t[2]=s[2]+r[2],t}function ad(t,e,r,n){let i=[],s=[];return i[0]=e[0]-r[0],i[1]=e[1]-r[1],i[2]=e[2]-r[2],s[0]=i[2]*Math.sin(n)+i[0]*Math.cos(n),s[1]=i[1],s[2]=i[2]*Math.cos(n)-i[0]*Math.sin(n),t[0]=s[0]+r[0],t[1]=s[1]+r[1],t[2]=s[2]+r[2],t}function cd(t,e,r,n){let i=[],s=[];return i[0]=e[0]-r[0],i[1]=e[1]-r[1],i[2]=e[2]-r[2],s[0]=i[0]*Math.cos(n)-i[1]*Math.sin(n),s[1]=i[0]*Math.sin(n)+i[1]*Math.cos(n),s[2]=i[2],t[0]=s[0]+r[0],t[1]=s[1]+r[1],t[2]=s[2]+r[2],t}function ld(t,e){let r=t[0],n=t[1],i=t[2],s=e[0],o=e[1],a=e[2],c=Math.sqrt((r*r+n*n+i*i)*(s*s+o*o+a*a)),l=c&&Qo(t,e)/c;return Math.acos(Math.min(Math.max(l,-1),1))}function Sw(t){return t[0]=0,t[1]=0,t[2]=0,t}function ww(t){return`vec3(${t[0]}, ${t[1]}, ${t[2]})`}function Mw(t,e){return t[0]===e[0]&&t[1]===e[1]&&t[2]===e[2]}function Iw(t,e){let r=t[0],n=t[1],i=t[2],s=e[0],o=e[1],a=e[2];return Math.abs(r-s)<=1e-6*Math.max(1,Math.abs(r),Math.abs(s))&&Math.abs(n-o)<=1e-6*Math.max(1,Math.abs(n),Math.abs(o))&&Math.abs(i-a)<=1e-6*Math.max(1,Math.abs(i),Math.abs(a))}var Aw=x0,Tw=S0,Ew=w0,Cw=M0,Lw=I0,ud=_0,Rw=A0,Bw=(function(){let t=Al();return function(e,r,n,i,s,o){let a,c;for(r||(r=3),n||(n=0),i?c=Math.min(i*r+n,e.length):c=e.length,a=n;a<c;a+=r)t[0]=e[a],t[1]=e[a+1],t[2]=e[a+2],s(t,t,o),e[a]=t[0],e[a+1]=t[1],e[a+2]=t[2];return e}})();var fd=[0,0,0],El,_e=class t extends wl{static get ZERO(){return El||(El=new t(0,0,0),Object.freeze(El)),El}constructor(e=0,r=0,n=0){super(-0,-0,-0),arguments.length===1&&Ds(e)?this.copy(e):(Rt.debug&&(it(e),it(r),it(n)),this[0]=e,this[1]=r,this[2]=n)}set(e,r,n){return this[0]=e,this[1]=r,this[2]=n,this.check()}copy(e){return this[0]=e[0],this[1]=e[1],this[2]=e[2],this.check()}fromObject(e){return Rt.debug&&(it(e.x),it(e.y),it(e.z)),this[0]=e.x,this[1]=e.y,this[2]=e.z,this.check()}toObject(e){return e.x=this[0],e.y=this[1],e.z=this[2],e}get ELEMENTS(){return 3}get z(){return this[2]}set z(e){this[2]=it(e)}angle(e){return ld(this,e)}cross(e){return Vi(this,this,e),this.check()}rotateX({radians:e,origin:r=fd}){return od(this,this,r,e),this.check()}rotateY({radians:e,origin:r=fd}){return ad(this,this,r,e),this.check()}rotateZ({radians:e,origin:r=fd}){return cd(this,this,r,e),this.check()}transform(e){return this.transformAsPoint(e)}transformAsPoint(e){return ea(this,this,e),this.check()}transformAsVector(e){return Il(this,this,e),this.check()}transformByMatrix3(e){return ta(this,this,e),this.check()}transformByMatrix2(e){return b0(this,this,e),this.check()}transformByQuaternion(e){return sd(this,this,e),this.check()}};function T0(t,e){if(t===e){let r=e[1],n=e[2],i=e[5];t[1]=e[3],t[2]=e[6],t[3]=r,t[5]=e[7],t[6]=n,t[7]=i}else t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8];return t}function E0(t,e){let r=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],f=u*o-a*l,h=-u*s+a*c,d=l*s-o*c,p=r*f+n*h+i*d;return p?(p=1/p,t[0]=f*p,t[1]=(-u*n+i*l)*p,t[2]=(a*n-i*o)*p,t[3]=h*p,t[4]=(u*r-i*c)*p,t[5]=(-a*r+i*s)*p,t[6]=d*p,t[7]=(-l*r+n*c)*p,t[8]=(o*r-n*s)*p,t):null}function C0(t){let e=t[0],r=t[1],n=t[2],i=t[3],s=t[4],o=t[5],a=t[6],c=t[7],l=t[8];return e*(l*s-o*c)+r*(-l*i+o*a)+n*(c*i-s*a)}function hd(t,e,r){let n=e[0],i=e[1],s=e[2],o=e[3],a=e[4],c=e[5],l=e[6],u=e[7],f=e[8],h=r[0],d=r[1],p=r[2],m=r[3],g=r[4],b=r[5],v=r[6],y=r[7],x=r[8];return t[0]=h*n+d*o+p*l,t[1]=h*i+d*a+p*u,t[2]=h*s+d*c+p*f,t[3]=m*n+g*o+b*l,t[4]=m*i+g*a+b*u,t[5]=m*s+g*c+b*f,t[6]=v*n+y*o+x*l,t[7]=v*i+y*a+x*u,t[8]=v*s+y*c+x*f,t}function L0(t,e,r){let n=e[0],i=e[1],s=e[2],o=e[3],a=e[4],c=e[5],l=e[6],u=e[7],f=e[8],h=r[0],d=r[1];return t[0]=n,t[1]=i,t[2]=s,t[3]=o,t[4]=a,t[5]=c,t[6]=h*n+d*o+l,t[7]=h*i+d*a+u,t[8]=h*s+d*c+f,t}function R0(t,e,r){let n=e[0],i=e[1],s=e[2],o=e[3],a=e[4],c=e[5],l=e[6],u=e[7],f=e[8],h=Math.sin(r),d=Math.cos(r);return t[0]=d*n+h*o,t[1]=d*i+h*a,t[2]=d*s+h*c,t[3]=d*o-h*n,t[4]=d*a-h*i,t[5]=d*c-h*s,t[6]=l,t[7]=u,t[8]=f,t}function dd(t,e,r){let n=r[0],i=r[1];return t[0]=n*e[0],t[1]=n*e[1],t[2]=n*e[2],t[3]=i*e[3],t[4]=i*e[4],t[5]=i*e[5],t[6]=e[6],t[7]=e[7],t[8]=e[8],t}function B0(t,e){let r=e[0],n=e[1],i=e[2],s=e[3],o=r+r,a=n+n,c=i+i,l=r*o,u=n*o,f=n*a,h=i*o,d=i*a,p=i*c,m=s*o,g=s*a,b=s*c;return t[0]=1-f-p,t[3]=u-b,t[6]=h+g,t[1]=u+b,t[4]=1-l-p,t[7]=d-m,t[2]=h-g,t[5]=d+m,t[8]=1-l-f,t}var Nw=Object.freeze([1,0,0,0,1,0,0,0,1]),ar=class extends Os{static get IDENTITY(){return Pw()}static get ZERO(){return Dw()}get ELEMENTS(){return 9}get RANK(){return 3}constructor(e){super(-0,-0,-0,-0,-0,-0,-0,-0,-0),arguments.length===1&&Array.isArray(e)?this.copy(e):this.identity()}copy(e){return this[0]=e[0],this[1]=e[1],this[2]=e[2],this[3]=e[3],this[4]=e[4],this[5]=e[5],this[6]=e[6],this[7]=e[7],this[8]=e[8],this.check()}identity(){return this.copy(Nw)}fromObject(e){return this.check()}fromQuaternion(e){return B0(this,e),this.check()}fromMatrix4(e){return this.set(e[0],e[1],e[2],e[4],e[5],e[6],e[8],e[9],e[10])}set(e,r,n,i,s,o,a,c,l){return this[0]=e,this[1]=r,this[2]=n,this[3]=i,this[4]=s,this[5]=o,this[6]=a,this[7]=c,this[8]=l,this.check()}setRowMajor(e,r,n,i,s,o,a,c,l){return this[0]=e,this[1]=i,this[2]=a,this[3]=r,this[4]=s,this[5]=c,this[6]=n,this[7]=o,this[8]=l,this.check()}determinant(){return C0(this)}transpose(){return T0(this,this),this.check()}invert(){return E0(this,this),this.check()}multiplyLeft(e){return hd(this,e,this),this.check()}multiplyRight(e){return hd(this,this,e),this.check()}rotate(e){return R0(this,this,e),this.check()}scale(e){return Array.isArray(e)?dd(this,this,e):dd(this,this,[e,e]),this.check()}translate(e){return L0(this,this,e),this.check()}transform(e,r){let n;switch(e.length){case 2:n=rd(r||[-0,-0],e,this);break;case 3:n=ta(r||[-0,-0,-0],e,this);break;case 4:n=v0(r||[-0,-0,-0,-0],e,this);break;default:throw new Error("Illegal vector")}return Ps(n,e.length),n}},Cl,Ll=null;function Dw(){return Cl||(Cl=new ar([0,0,0,0,0,0,0,0,0]),Object.freeze(Cl)),Cl}function Pw(){return Ll||(Ll=new ar,Object.freeze(Ll)),Ll}function Ow(){let t=new st(16);return st!==Float32Array&&(t[1]=0,t[2]=0,t[3]=0,t[4]=0,t[6]=0,t[7]=0,t[8]=0,t[9]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0),t[0]=1,t[5]=1,t[10]=1,t[15]=1,t}function Uw(t){let e=new st(16);return e[0]=t[0],e[1]=t[1],e[2]=t[2],e[3]=t[3],e[4]=t[4],e[5]=t[5],e[6]=t[6],e[7]=t[7],e[8]=t[8],e[9]=t[9],e[10]=t[10],e[11]=t[11],e[12]=t[12],e[13]=t[13],e[14]=t[14],e[15]=t[15],e}function Vw(t,e){return t[0]=e[0],t[1]=e[1],t[2]=e[2],t[3]=e[3],t[4]=e[4],t[5]=e[5],t[6]=e[6],t[7]=e[7],t[8]=e[8],t[9]=e[9],t[10]=e[10],t[11]=e[11],t[12]=e[12],t[13]=e[13],t[14]=e[14],t[15]=e[15],t}function kw(t,e,r,n,i,s,o,a,c,l,u,f,h,d,p,m){let g=new st(16);return g[0]=t,g[1]=e,g[2]=r,g[3]=n,g[4]=i,g[5]=s,g[6]=o,g[7]=a,g[8]=c,g[9]=l,g[10]=u,g[11]=f,g[12]=h,g[13]=d,g[14]=p,g[15]=m,g}function Gw(t,e,r,n,i,s,o,a,c,l,u,f,h,d,p,m,g){return t[0]=e,t[1]=r,t[2]=n,t[3]=i,t[4]=s,t[5]=o,t[6]=a,t[7]=c,t[8]=l,t[9]=u,t[10]=f,t[11]=h,t[12]=d,t[13]=p,t[14]=m,t[15]=g,t}function F0(t){return t[0]=1,t[1]=0,t[2]=0,t[3]=0,t[4]=0,t[5]=1,t[6]=0,t[7]=0,t[8]=0,t[9]=0,t[10]=1,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,t}function pd(t,e){if(t===e){let r=e[1],n=e[2],i=e[3],s=e[6],o=e[7],a=e[11];t[1]=e[4],t[2]=e[8],t[3]=e[12],t[4]=r,t[6]=e[9],t[7]=e[13],t[8]=n,t[9]=s,t[11]=e[14],t[12]=i,t[13]=o,t[14]=a}else t[0]=e[0],t[1]=e[4],t[2]=e[8],t[3]=e[12],t[4]=e[1],t[5]=e[5],t[6]=e[9],t[7]=e[13],t[8]=e[2],t[9]=e[6],t[10]=e[10],t[11]=e[14],t[12]=e[3],t[13]=e[7],t[14]=e[11],t[15]=e[15];return t}function md(t,e){let r=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],f=e[9],h=e[10],d=e[11],p=e[12],m=e[13],g=e[14],b=e[15],v=r*a-n*o,y=r*c-i*o,x=r*l-s*o,_=n*c-i*a,w=n*l-s*a,E=i*l-s*c,L=u*m-f*p,R=u*g-h*p,N=u*b-d*p,P=f*g-h*m,F=f*b-d*m,k=h*b-d*g,U=v*k-y*F+x*P+_*N-w*R+E*L;return U?(U=1/U,t[0]=(a*k-c*F+l*P)*U,t[1]=(i*F-n*k-s*P)*U,t[2]=(m*E-g*w+b*_)*U,t[3]=(h*w-f*E-d*_)*U,t[4]=(c*N-o*k-l*R)*U,t[5]=(r*k-i*N+s*R)*U,t[6]=(g*x-p*E-b*y)*U,t[7]=(u*E-h*x+d*y)*U,t[8]=(o*F-a*N+l*L)*U,t[9]=(n*N-r*F-s*L)*U,t[10]=(p*w-m*x+b*v)*U,t[11]=(f*x-u*w-d*v)*U,t[12]=(a*R-o*P-c*L)*U,t[13]=(r*P-n*R+i*L)*U,t[14]=(m*y-p*_-g*v)*U,t[15]=(u*_-f*y+h*v)*U,t):null}function zw(t,e){let r=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],f=e[9],h=e[10],d=e[11],p=e[12],m=e[13],g=e[14],b=e[15],v=r*a-n*o,y=r*c-i*o,x=r*l-s*o,_=n*c-i*a,w=n*l-s*a,E=i*l-s*c,L=u*m-f*p,R=u*g-h*p,N=u*b-d*p,P=f*g-h*m,F=f*b-d*m,k=h*b-d*g;return t[0]=a*k-c*F+l*P,t[1]=i*F-n*k-s*P,t[2]=m*E-g*w+b*_,t[3]=h*w-f*E-d*_,t[4]=c*N-o*k-l*R,t[5]=r*k-i*N+s*R,t[6]=g*x-p*E-b*y,t[7]=u*E-h*x+d*y,t[8]=o*F-a*N+l*L,t[9]=n*N-r*F-s*L,t[10]=p*w-m*x+b*v,t[11]=f*x-u*w-d*v,t[12]=a*R-o*P-c*L,t[13]=r*P-n*R+i*L,t[14]=m*y-p*_-g*v,t[15]=u*_-f*y+h*v,t}function gd(t){let e=t[0],r=t[1],n=t[2],i=t[3],s=t[4],o=t[5],a=t[6],c=t[7],l=t[8],u=t[9],f=t[10],h=t[11],d=t[12],p=t[13],m=t[14],g=t[15],b=e*o-r*s,v=e*a-n*s,y=r*a-n*o,x=l*p-u*d,_=l*m-f*d,w=u*m-f*p,E=e*w-r*_+n*x,L=s*w-o*_+a*x,R=l*y-u*v+f*b,N=d*y-p*v+m*b;return c*E-i*L+g*R-h*N}function na(t,e,r){let n=e[0],i=e[1],s=e[2],o=e[3],a=e[4],c=e[5],l=e[6],u=e[7],f=e[8],h=e[9],d=e[10],p=e[11],m=e[12],g=e[13],b=e[14],v=e[15],y=r[0],x=r[1],_=r[2],w=r[3];return t[0]=y*n+x*a+_*f+w*m,t[1]=y*i+x*c+_*h+w*g,t[2]=y*s+x*l+_*d+w*b,t[3]=y*o+x*u+_*p+w*v,y=r[4],x=r[5],_=r[6],w=r[7],t[4]=y*n+x*a+_*f+w*m,t[5]=y*i+x*c+_*h+w*g,t[6]=y*s+x*l+_*d+w*b,t[7]=y*o+x*u+_*p+w*v,y=r[8],x=r[9],_=r[10],w=r[11],t[8]=y*n+x*a+_*f+w*m,t[9]=y*i+x*c+_*h+w*g,t[10]=y*s+x*l+_*d+w*b,t[11]=y*o+x*u+_*p+w*v,y=r[12],x=r[13],_=r[14],w=r[15],t[12]=y*n+x*a+_*f+w*m,t[13]=y*i+x*c+_*h+w*g,t[14]=y*s+x*l+_*d+w*b,t[15]=y*o+x*u+_*p+w*v,t}function yd(t,e,r){let n=r[0],i=r[1],s=r[2],o,a,c,l,u,f,h,d,p,m,g,b;return e===t?(t[12]=e[0]*n+e[4]*i+e[8]*s+e[12],t[13]=e[1]*n+e[5]*i+e[9]*s+e[13],t[14]=e[2]*n+e[6]*i+e[10]*s+e[14],t[15]=e[3]*n+e[7]*i+e[11]*s+e[15]):(o=e[0],a=e[1],c=e[2],l=e[3],u=e[4],f=e[5],h=e[6],d=e[7],p=e[8],m=e[9],g=e[10],b=e[11],t[0]=o,t[1]=a,t[2]=c,t[3]=l,t[4]=u,t[5]=f,t[6]=h,t[7]=d,t[8]=p,t[9]=m,t[10]=g,t[11]=b,t[12]=o*n+u*i+p*s+e[12],t[13]=a*n+f*i+m*s+e[13],t[14]=c*n+h*i+g*s+e[14],t[15]=l*n+d*i+b*s+e[15]),t}function bd(t,e,r){let n=r[0],i=r[1],s=r[2];return t[0]=e[0]*n,t[1]=e[1]*n,t[2]=e[2]*n,t[3]=e[3]*n,t[4]=e[4]*i,t[5]=e[5]*i,t[6]=e[6]*i,t[7]=e[7]*i,t[8]=e[8]*s,t[9]=e[9]*s,t[10]=e[10]*s,t[11]=e[11]*s,t[12]=e[12],t[13]=e[13],t[14]=e[14],t[15]=e[15],t}function vd(t,e,r,n){let i=n[0],s=n[1],o=n[2],a=Math.sqrt(i*i+s*s+o*o),c,l,u,f,h,d,p,m,g,b,v,y,x,_,w,E,L,R,N,P,F,k,U,I;return a<1e-6?null:(a=1/a,i*=a,s*=a,o*=a,l=Math.sin(r),c=Math.cos(r),u=1-c,f=e[0],h=e[1],d=e[2],p=e[3],m=e[4],g=e[5],b=e[6],v=e[7],y=e[8],x=e[9],_=e[10],w=e[11],E=i*i*u+c,L=s*i*u+o*l,R=o*i*u-s*l,N=i*s*u-o*l,P=s*s*u+c,F=o*s*u+i*l,k=i*o*u+s*l,U=s*o*u-i*l,I=o*o*u+c,t[0]=f*E+m*L+y*R,t[1]=h*E+g*L+x*R,t[2]=d*E+b*L+_*R,t[3]=p*E+v*L+w*R,t[4]=f*N+m*P+y*F,t[5]=h*N+g*P+x*F,t[6]=d*N+b*P+_*F,t[7]=p*N+v*P+w*F,t[8]=f*k+m*U+y*I,t[9]=h*k+g*U+x*I,t[10]=d*k+b*U+_*I,t[11]=p*k+v*U+w*I,e!==t&&(t[12]=e[12],t[13]=e[13],t[14]=e[14],t[15]=e[15]),t)}function _d(t,e,r){let n=Math.sin(r),i=Math.cos(r),s=e[4],o=e[5],a=e[6],c=e[7],l=e[8],u=e[9],f=e[10],h=e[11];return e!==t&&(t[0]=e[0],t[1]=e[1],t[2]=e[2],t[3]=e[3],t[12]=e[12],t[13]=e[13],t[14]=e[14],t[15]=e[15]),t[4]=s*i+l*n,t[5]=o*i+u*n,t[6]=a*i+f*n,t[7]=c*i+h*n,t[8]=l*i-s*n,t[9]=u*i-o*n,t[10]=f*i-a*n,t[11]=h*i-c*n,t}function xd(t,e,r){let n=Math.sin(r),i=Math.cos(r),s=e[0],o=e[1],a=e[2],c=e[3],l=e[8],u=e[9],f=e[10],h=e[11];return e!==t&&(t[4]=e[4],t[5]=e[5],t[6]=e[6],t[7]=e[7],t[12]=e[12],t[13]=e[13],t[14]=e[14],t[15]=e[15]),t[0]=s*i-l*n,t[1]=o*i-u*n,t[2]=a*i-f*n,t[3]=c*i-h*n,t[8]=s*n+l*i,t[9]=o*n+u*i,t[10]=a*n+f*i,t[11]=c*n+h*i,t}function Sd(t,e,r){let n=Math.sin(r),i=Math.cos(r),s=e[0],o=e[1],a=e[2],c=e[3],l=e[4],u=e[5],f=e[6],h=e[7];return e!==t&&(t[8]=e[8],t[9]=e[9],t[10]=e[10],t[11]=e[11],t[12]=e[12],t[13]=e[13],t[14]=e[14],t[15]=e[15]),t[0]=s*i+l*n,t[1]=o*i+u*n,t[2]=a*i+f*n,t[3]=c*i+h*n,t[4]=l*i-s*n,t[5]=u*i-o*n,t[6]=f*i-a*n,t[7]=h*i-c*n,t}function jw(t,e){return t[0]=1,t[1]=0,t[2]=0,t[3]=0,t[4]=0,t[5]=1,t[6]=0,t[7]=0,t[8]=0,t[9]=0,t[10]=1,t[11]=0,t[12]=e[0],t[13]=e[1],t[14]=e[2],t[15]=1,t}function Hw(t,e){return t[0]=e[0],t[1]=0,t[2]=0,t[3]=0,t[4]=0,t[5]=e[1],t[6]=0,t[7]=0,t[8]=0,t[9]=0,t[10]=e[2],t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,t}function $w(t,e,r){let n=r[0],i=r[1],s=r[2],o=Math.sqrt(n*n+i*i+s*s),a,c,l;return o<1e-6?null:(o=1/o,n*=o,i*=o,s*=o,c=Math.sin(e),a=Math.cos(e),l=1-a,t[0]=n*n*l+a,t[1]=i*n*l+s*c,t[2]=s*n*l-i*c,t[3]=0,t[4]=n*i*l-s*c,t[5]=i*i*l+a,t[6]=s*i*l+n*c,t[7]=0,t[8]=n*s*l+i*c,t[9]=i*s*l-n*c,t[10]=s*s*l+a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,t)}function Ww(t,e){let r=Math.sin(e),n=Math.cos(e);return t[0]=1,t[1]=0,t[2]=0,t[3]=0,t[4]=0,t[5]=n,t[6]=r,t[7]=0,t[8]=0,t[9]=-r,t[10]=n,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,t}function qw(t,e){let r=Math.sin(e),n=Math.cos(e);return t[0]=n,t[1]=0,t[2]=-r,t[3]=0,t[4]=0,t[5]=1,t[6]=0,t[7]=0,t[8]=r,t[9]=0,t[10]=n,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,t}function Kw(t,e){let r=Math.sin(e),n=Math.cos(e);return t[0]=n,t[1]=r,t[2]=0,t[3]=0,t[4]=-r,t[5]=n,t[6]=0,t[7]=0,t[8]=0,t[9]=0,t[10]=1,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,t}function N0(t,e,r){let n=e[0],i=e[1],s=e[2],o=e[3],a=n+n,c=i+i,l=s+s,u=n*a,f=n*c,h=n*l,d=i*c,p=i*l,m=s*l,g=o*a,b=o*c,v=o*l;return t[0]=1-(d+m),t[1]=f+v,t[2]=h-b,t[3]=0,t[4]=f-v,t[5]=1-(u+m),t[6]=p+g,t[7]=0,t[8]=h+b,t[9]=p-g,t[10]=1-(u+d),t[11]=0,t[12]=r[0],t[13]=r[1],t[14]=r[2],t[15]=1,t}function Xw(t,e){let r=new st(3),n=-e[0],i=-e[1],s=-e[2],o=e[3],a=e[4],c=e[5],l=e[6],u=e[7],f=n*n+i*i+s*s+o*o;return f>0?(r[0]=(a*o+u*n+c*s-l*i)*2/f,r[1]=(c*o+u*i+l*n-a*s)*2/f,r[2]=(l*o+u*s+a*i-c*n)*2/f):(r[0]=(a*o+u*n+c*s-l*i)*2,r[1]=(c*o+u*i+l*n-a*s)*2,r[2]=(l*o+u*s+a*i-c*n)*2),N0(t,e,r),t}function Yw(t,e){return t[0]=e[12],t[1]=e[13],t[2]=e[14],t}function Zw(t,e){let r=e[0],n=e[1],i=e[2],s=e[4],o=e[5],a=e[6],c=e[8],l=e[9],u=e[10];return t[0]=Math.sqrt(r*r+n*n+i*i),t[1]=Math.sqrt(s*s+o*o+a*a),t[2]=Math.sqrt(c*c+l*l+u*u),t}function Jw(t,e){return D0(t,[],[],e)}function D0(t,e,r,n){let{rotation:i,scale:s,translation:o}=ia(n),[a,c,l,u,f,h,d,p,m]=i;for(let v=0;v<3;v++)e[v]=o[v],r[v]=s[v];let g=a+f+m,b=0;return g>0?(b=Math.sqrt(g+1)*2,t[3]=.25*b,t[0]=(h-p)/b,t[1]=(d-l)/b,t[2]=(c-u)/b):a>f&&a>m?(b=Math.sqrt(1+a-f-m)*2,t[3]=(h-p)/b,t[0]=.25*b,t[1]=(c+u)/b,t[2]=(d+l)/b):f>m?(b=Math.sqrt(1+f-a-m)*2,t[3]=(d-l)/b,t[0]=(c+u)/b,t[1]=.25*b,t[2]=(h+p)/b):(b=Math.sqrt(1+m-a-f)*2,t[3]=(c-u)/b,t[0]=(d+l)/b,t[1]=(h+p)/b,t[2]=.25*b),t}function Qw(t,e,r,n){let i=e[0],s=e[1],o=e[2],a=e[3],c=i+i,l=s+s,u=o+o,f=i*c,h=i*l,d=i*u,p=s*l,m=s*u,g=o*u,b=a*c,v=a*l,y=a*u,x=n[0],_=n[1],w=n[2];return t[0]=(1-(p+g))*x,t[1]=(h+y)*x,t[2]=(d-v)*x,t[3]=0,t[4]=(h-y)*_,t[5]=(1-(f+g))*_,t[6]=(m+b)*_,t[7]=0,t[8]=(d+v)*w,t[9]=(m-b)*w,t[10]=(1-(f+p))*w,t[11]=0,t[12]=r[0],t[13]=r[1],t[14]=r[2],t[15]=1,t}function eM(t,e,r,n,i){let s=e[0],o=e[1],a=e[2],c=e[3],l=s+s,u=o+o,f=a+a,h=s*l,d=s*u,p=s*f,m=o*u,g=o*f,b=a*f,v=c*l,y=c*u,x=c*f,_=n[0],w=n[1],E=n[2],L=i[0],R=i[1],N=i[2],P=(1-(m+b))*_,F=(d+x)*_,k=(p-y)*_,U=(d-x)*w,I=(1-(h+b))*w,T=(g+v)*w,C=(p+y)*E,B=(g-v)*E,M=(1-(h+m))*E;return t[0]=P,t[1]=F,t[2]=k,t[3]=0,t[4]=U,t[5]=I,t[6]=T,t[7]=0,t[8]=C,t[9]=B,t[10]=M,t[11]=0,t[12]=r[0]+L-(P*L+U*R+C*N),t[13]=r[1]+R-(F*L+I*R+B*N),t[14]=r[2]+N-(k*L+T*R+M*N),t[15]=1,t}function wd(t,e){let r=e[0],n=e[1],i=e[2],s=e[3],o=r+r,a=n+n,c=i+i,l=r*o,u=n*o,f=n*a,h=i*o,d=i*a,p=i*c,m=s*o,g=s*a,b=s*c;return t[0]=1-f-p,t[1]=u+b,t[2]=h-g,t[3]=0,t[4]=u-b,t[5]=1-l-p,t[6]=d+m,t[7]=0,t[8]=h+g,t[9]=d-m,t[10]=1-l-f,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,t}function Md(t,e,r,n,i,s,o){let a=1/(r-e),c=1/(i-n),l=1/(s-o);return t[0]=s*2*a,t[1]=0,t[2]=0,t[3]=0,t[4]=0,t[5]=s*2*c,t[6]=0,t[7]=0,t[8]=(r+e)*a,t[9]=(i+n)*c,t[10]=(o+s)*l,t[11]=-1,t[12]=0,t[13]=0,t[14]=o*s*2*l,t[15]=0,t}function P0(t,e,r,n,i){let s=1/Math.tan(e/2);if(t[0]=s/r,t[1]=0,t[2]=0,t[3]=0,t[4]=0,t[5]=s,t[6]=0,t[7]=0,t[8]=0,t[9]=0,t[11]=-1,t[12]=0,t[13]=0,t[15]=0,i!=null&&i!==1/0){let o=1/(n-i);t[10]=(i+n)*o,t[14]=2*i*n*o}else t[10]=-1,t[14]=-2*n;return t}var Id=P0;function tM(t,e,r,n,i){let s=1/Math.tan(e/2);if(t[0]=s/r,t[1]=0,t[2]=0,t[3]=0,t[4]=0,t[5]=s,t[6]=0,t[7]=0,t[8]=0,t[9]=0,t[11]=-1,t[12]=0,t[13]=0,t[15]=0,i!=null&&i!==1/0){let o=1/(n-i);t[10]=i*o,t[14]=i*n*o}else t[10]=-1,t[14]=-n;return t}function rM(t,e,r,n){let i=Math.tan(e.upDegrees*Math.PI/180),s=Math.tan(e.downDegrees*Math.PI/180),o=Math.tan(e.leftDegrees*Math.PI/180),a=Math.tan(e.rightDegrees*Math.PI/180),c=2/(o+a),l=2/(i+s);return t[0]=c,t[1]=0,t[2]=0,t[3]=0,t[4]=0,t[5]=l,t[6]=0,t[7]=0,t[8]=-((o-a)*c*.5),t[9]=(i-s)*l*.5,t[10]=n/(r-n),t[11]=-1,t[12]=0,t[13]=0,t[14]=n*r/(r-n),t[15]=0,t}function O0(t,e,r,n,i,s,o){let a=1/(e-r),c=1/(n-i),l=1/(s-o);return t[0]=-2*a,t[1]=0,t[2]=0,t[3]=0,t[4]=0,t[5]=-2*c,t[6]=0,t[7]=0,t[8]=0,t[9]=0,t[10]=2*l,t[11]=0,t[12]=(e+r)*a,t[13]=(i+n)*c,t[14]=(o+s)*l,t[15]=1,t}var Ad=O0;function nM(t,e,r,n,i,s,o){let a=1/(e-r),c=1/(n-i),l=1/(s-o);return t[0]=-2*a,t[1]=0,t[2]=0,t[3]=0,t[4]=0,t[5]=-2*c,t[6]=0,t[7]=0,t[8]=0,t[9]=0,t[10]=l,t[11]=0,t[12]=(e+r)*a,t[13]=(i+n)*c,t[14]=s*l,t[15]=1,t}function U0(t,e,r,n,i,s,o,a,c,l){if(!i&&!s&&!o||!e&&!r&&!n)return ra(t,0,0,0);if((r*o-n*s!==0||n*i-e*o!==0||e*s-r*i!==0)&&(ra(t,r*l-n*c,n*a-e*l,e*c-r*a),t[0]||t[1]||t[2]))return t;let u=Math.abs(a),f=Math.abs(c),h=Math.abs(l),d=u>=f&&u>=h?Math.sign(e)*Math.sign(a):f>=h?Math.sign(r)*Math.sign(c):Math.sign(n)*Math.sign(l);return h<=u&&h<=f?ra(t,d*c,-d*a,0):u<=f?ra(t,0,d*l,-d*c):ra(t,-d*l,0,d*a)}function ra(t,e,r,n){let i=e*e+r*r+n*n;if(i===0||i===1/0){let s=Math.max(Math.abs(e),Math.abs(r),Math.abs(n));!s||s===1/0?i=0:(e/=s,r/=s,n/=s,i=e*e+r*r+n*n)}return i>0?(i=1/Math.sqrt(i),t[0]=e*i,t[1]=r*i,t[2]=n*i):(t[0]=0,t[1]=0,t[2]=0),t}var V0=[0,0,0];function Td(t,e,r,n){let i,s,o,a,c,l,u,f,h,d,p=e[0],m=e[1],g=e[2],b=n[0],v=n[1],y=n[2],x=r[0],_=r[1],w=r[2];if(Math.abs(p-x)<1e-6&&Math.abs(m-_)<1e-6&&Math.abs(g-w)<1e-6)return F0(t);f=p-x,h=m-_,d=g-w;let E=f,L=h,R=d;return i=1/Math.sqrt(f*f+h*h+d*d),f*=i,h*=i,d*=i,[s,o,a]=U0(V0,b,v,y,E,L,R,f,h,d),c=h*a-d*o,l=d*s-f*a,u=f*o-h*s,i=Math.sqrt(c*c+l*l+u*u),i?(i=1/i,c*=i,l*=i,u*=i):(c=0,l=0,u=0),t[0]=s,t[1]=c,t[2]=f,t[3]=0,t[4]=o,t[5]=l,t[6]=h,t[7]=0,t[8]=a,t[9]=u,t[10]=d,t[11]=0,t[12]=-(s*p+o*m+a*g),t[13]=-(c*p+l*m+u*g),t[14]=-(f*p+h*m+d*g),t[15]=1,t}function iM(t,e,r,n){let i=e[0],s=e[1],o=e[2],a=n[0],c=n[1],l=n[2],u=i-r[0],f=s-r[1],h=o-r[2],d=u,p=f,m=h,g=u*u+f*f+h*h;g>0&&(g=1/Math.sqrt(g),u*=g,f*=g,h*=g);let[b,v,y]=U0(V0,a,c,l,d,p,m,u,f,h);return t[0]=b,t[1]=v,t[2]=y,t[3]=0,t[4]=f*y-h*v,t[5]=h*b-u*y,t[6]=u*v-f*b,t[7]=0,t[8]=u,t[9]=f,t[10]=h,t[11]=0,t[12]=i,t[13]=s,t[14]=o,t[15]=1,t}function sM(t){return`mat4(${t[0]}, ${t[1]}, ${t[2]}, ${t[3]}, ${t[4]}, ${t[5]}, ${t[6]}, ${t[7]}, ${t[8]}, ${t[9]}, ${t[10]}, ${t[11]}, ${t[12]}, ${t[13]}, ${t[14]}, ${t[15]})`}function oM(t){return Math.sqrt(t[0]*t[0]+t[1]*t[1]+t[2]*t[2]+t[3]*t[3]+t[4]*t[4]+t[5]*t[5]+t[6]*t[6]+t[7]*t[7]+t[8]*t[8]+t[9]*t[9]+t[10]*t[10]+t[11]*t[11]+t[12]*t[12]+t[13]*t[13]+t[14]*t[14]+t[15]*t[15])}function aM(t,e,r){return t[0]=e[0]+r[0],t[1]=e[1]+r[1],t[2]=e[2]+r[2],t[3]=e[3]+r[3],t[4]=e[4]+r[4],t[5]=e[5]+r[5],t[6]=e[6]+r[6],t[7]=e[7]+r[7],t[8]=e[8]+r[8],t[9]=e[9]+r[9],t[10]=e[10]+r[10],t[11]=e[11]+r[11],t[12]=e[12]+r[12],t[13]=e[13]+r[13],t[14]=e[14]+r[14],t[15]=e[15]+r[15],t}function k0(t,e,r){return t[0]=e[0]-r[0],t[1]=e[1]-r[1],t[2]=e[2]-r[2],t[3]=e[3]-r[3],t[4]=e[4]-r[4],t[5]=e[5]-r[5],t[6]=e[6]-r[6],t[7]=e[7]-r[7],t[8]=e[8]-r[8],t[9]=e[9]-r[9],t[10]=e[10]-r[10],t[11]=e[11]-r[11],t[12]=e[12]-r[12],t[13]=e[13]-r[13],t[14]=e[14]-r[14],t[15]=e[15]-r[15],t}function cM(t,e,r){return t[0]=e[0]*r,t[1]=e[1]*r,t[2]=e[2]*r,t[3]=e[3]*r,t[4]=e[4]*r,t[5]=e[5]*r,t[6]=e[6]*r,t[7]=e[7]*r,t[8]=e[8]*r,t[9]=e[9]*r,t[10]=e[10]*r,t[11]=e[11]*r,t[12]=e[12]*r,t[13]=e[13]*r,t[14]=e[14]*r,t[15]=e[15]*r,t}function lM(t,e,r,n){return t[0]=e[0]+r[0]*n,t[1]=e[1]+r[1]*n,t[2]=e[2]+r[2]*n,t[3]=e[3]+r[3]*n,t[4]=e[4]+r[4]*n,t[5]=e[5]+r[5]*n,t[6]=e[6]+r[6]*n,t[7]=e[7]+r[7]*n,t[8]=e[8]+r[8]*n,t[9]=e[9]+r[9]*n,t[10]=e[10]+r[10]*n,t[11]=e[11]+r[11]*n,t[12]=e[12]+r[12]*n,t[13]=e[13]+r[13]*n,t[14]=e[14]+r[14]*n,t[15]=e[15]+r[15]*n,t}function uM(t,e){return t[0]===e[0]&&t[1]===e[1]&&t[2]===e[2]&&t[3]===e[3]&&t[4]===e[4]&&t[5]===e[5]&&t[6]===e[6]&&t[7]===e[7]&&t[8]===e[8]&&t[9]===e[9]&&t[10]===e[10]&&t[11]===e[11]&&t[12]===e[12]&&t[13]===e[13]&&t[14]===e[14]&&t[15]===e[15]}function fM(t,e){let r=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],f=t[9],h=t[10],d=t[11],p=t[12],m=t[13],g=t[14],b=t[15],v=e[0],y=e[1],x=e[2],_=e[3],w=e[4],E=e[5],L=e[6],R=e[7],N=e[8],P=e[9],F=e[10],k=e[11],U=e[12],I=e[13],T=e[14],C=e[15];return Math.abs(r-v)<=1e-6*Math.max(1,Math.abs(r),Math.abs(v))&&Math.abs(n-y)<=1e-6*Math.max(1,Math.abs(n),Math.abs(y))&&Math.abs(i-x)<=1e-6*Math.max(1,Math.abs(i),Math.abs(x))&&Math.abs(s-_)<=1e-6*Math.max(1,Math.abs(s),Math.abs(_))&&Math.abs(o-w)<=1e-6*Math.max(1,Math.abs(o),Math.abs(w))&&Math.abs(a-E)<=1e-6*Math.max(1,Math.abs(a),Math.abs(E))&&Math.abs(c-L)<=1e-6*Math.max(1,Math.abs(c),Math.abs(L))&&Math.abs(l-R)<=1e-6*Math.max(1,Math.abs(l),Math.abs(R))&&Math.abs(u-N)<=1e-6*Math.max(1,Math.abs(u),Math.abs(N))&&Math.abs(f-P)<=1e-6*Math.max(1,Math.abs(f),Math.abs(P))&&Math.abs(h-F)<=1e-6*Math.max(1,Math.abs(h),Math.abs(F))&&Math.abs(d-k)<=1e-6*Math.max(1,Math.abs(d),Math.abs(k))&&Math.abs(p-U)<=1e-6*Math.max(1,Math.abs(p),Math.abs(U))&&Math.abs(m-I)<=1e-6*Math.max(1,Math.abs(m),Math.abs(I))&&Math.abs(g-T)<=1e-6*Math.max(1,Math.abs(g),Math.abs(T))&&Math.abs(b-C)<=1e-6*Math.max(1,Math.abs(b),Math.abs(C))}var hM=na,dM=k0;function ia(t){if(t.length!==16||Array.from(t).some(i=>!Number.isFinite(i))||t[3]!==0||t[7]!==0||t[11]!==0||t[15]!==1)throw new RangeError("Expected a finite affine matrix");let e=[Math.hypot(t[0],t[1],t[2]),Math.hypot(t[4],t[5],t[6]),Math.hypot(t[8],t[9],t[10])];if(e.some(i=>i===0||!Number.isFinite(i)))throw new RangeError("Singular transform");let r=Array.from({length:9},(i,s)=>t[Math.floor(s/3)*4+s%3]/e[Math.floor(s/3)]);for(let[i,s]of[[0,3],[0,6],[3,6]])if(Math.abs(r[i]*r[s]+r[i+1]*r[s+1]+r[i+2]*r[s+2])>1e-7)throw new RangeError("Sheared transforms do not have a TRS decomposition");if(r[0]*(r[4]*r[8]-r[5]*r[7])-r[3]*(r[1]*r[8]-r[2]*r[7])+r[6]*(r[1]*r[5]-r[2]*r[4])<0){e[0]=-e[0];for(let i=0;i<3;i++)r[i]=-r[i]}return{rotation:r,scale:e,translation:[t[12],t[13],t[14]]}}function G0(){let t=new st(4);return st!==Float32Array&&(t[0]=0,t[1]=0,t[2]=0,t[3]=0),t}function z0(t){let e=new st(4);return e[0]=t[0],e[1]=t[1],e[2]=t[2],e[3]=t[3],e}function j0(t,e,r,n){let i=new st(4);return i[0]=t,i[1]=e,i[2]=r,i[3]=n,i}function H0(t,e){return t[0]=e[0],t[1]=e[1],t[2]=e[2],t[3]=e[3],t}function $0(t,e,r,n,i){return t[0]=e,t[1]=r,t[2]=n,t[3]=i,t}function Ed(t,e,r){return t[0]=e[0]+r[0],t[1]=e[1]+r[1],t[2]=e[2]+r[2],t[3]=e[3]+r[3],t}function W0(t,e,r){return t[0]=e[0]-r[0],t[1]=e[1]-r[1],t[2]=e[2]-r[2],t[3]=e[3]-r[3],t}function q0(t,e,r){return t[0]=e[0]*r[0],t[1]=e[1]*r[1],t[2]=e[2]*r[2],t[3]=e[3]*r[3],t}function K0(t,e,r){return t[0]=e[0]/r[0],t[1]=e[1]/r[1],t[2]=e[2]/r[2],t[3]=e[3]/r[3],t}function pM(t,e){return t[0]=Math.ceil(e[0]),t[1]=Math.ceil(e[1]),t[2]=Math.ceil(e[2]),t[3]=Math.ceil(e[3]),t}function mM(t,e){return t[0]=Math.floor(e[0]),t[1]=Math.floor(e[1]),t[2]=Math.floor(e[2]),t[3]=Math.floor(e[3]),t}function gM(t,e,r){return t[0]=Math.min(e[0],r[0]),t[1]=Math.min(e[1],r[1]),t[2]=Math.min(e[2],r[2]),t[3]=Math.min(e[3],r[3]),t}function yM(t,e,r){return t[0]=Math.max(e[0],r[0]),t[1]=Math.max(e[1],r[1]),t[2]=Math.max(e[2],r[2]),t[3]=Math.max(e[3],r[3]),t}function bM(t,e){return t[0]=Sr(e[0]),t[1]=Sr(e[1]),t[2]=Sr(e[2]),t[3]=Sr(e[3]),t}function Cd(t,e,r){return t[0]=e[0]*r,t[1]=e[1]*r,t[2]=e[2]*r,t[3]=e[3]*r,t}function vM(t,e,r,n){return t[0]=e[0]+r[0]*n,t[1]=e[1]+r[1]*n,t[2]=e[2]+r[2]*n,t[3]=e[3]+r[3]*n,t}function X0(t,e){let r=e[0]-t[0],n=e[1]-t[1],i=e[2]-t[2],s=e[3]-t[3];return Math.sqrt(r*r+n*n+i*i+s*s)}function Y0(t,e){let r=e[0]-t[0],n=e[1]-t[1],i=e[2]-t[2],s=e[3]-t[3];return r*r+n*n+i*i+s*s}function Rl(t){let e=t[0],r=t[1],n=t[2],i=t[3];return Math.sqrt(e*e+r*r+n*n+i*i)}function Bl(t){let e=t[0],r=t[1],n=t[2],i=t[3];return e*e+r*r+n*n+i*i}function _M(t,e){return t[0]=-e[0],t[1]=-e[1],t[2]=-e[2],t[3]=-e[3],t}function xM(t,e){return t[0]=1/e[0],t[1]=1/e[1],t[2]=1/e[2],t[3]=1/e[3],t}function Ld(t,e){let r=e[0],n=e[1],i=e[2],s=e[3],o=r*r+n*n+i*i+s*s;return o>0&&(o=1/Math.sqrt(o)),t[0]=r*o,t[1]=n*o,t[2]=i*o,t[3]=s*o,t}function Rd(t,e){return t[0]*e[0]+t[1]*e[1]+t[2]*e[2]+t[3]*e[3]}function SM(t,e,r,n){let i=r[0]*n[1]-r[1]*n[0],s=r[0]*n[2]-r[2]*n[0],o=r[0]*n[3]-r[3]*n[0],a=r[1]*n[2]-r[2]*n[1],c=r[1]*n[3]-r[3]*n[1],l=r[2]*n[3]-r[3]*n[2],u=e[0],f=e[1],h=e[2],d=e[3];return t[0]=f*l-h*c+d*a,t[1]=-(u*l)+h*o-d*s,t[2]=u*c-f*o+d*i,t[3]=-(u*a)+f*s-h*i,t}function Bd(t,e,r,n){let i=e[0],s=e[1],o=e[2],a=e[3];return t[0]=i+n*(r[0]-i),t[1]=s+n*(r[1]-s),t[2]=o+n*(r[2]-o),t[3]=a+n*(r[3]-a),t}function wM(t,e){e=e===void 0?1:e;let r,n,i,s,o,a;do r=sn()*2-1,n=sn()*2-1,o=r*r+n*n;while(o>=1);do i=sn()*2-1,s=sn()*2-1,a=i*i+s*s;while(a>=1);let c=Math.sqrt((1-o)/a);return t[0]=e*r,t[1]=e*n,t[2]=e*i*c,t[3]=e*s*c,t}function Fd(t,e,r){let n=e[0],i=e[1],s=e[2],o=e[3];return t[0]=r[0]*n+r[4]*i+r[8]*s+r[12]*o,t[1]=r[1]*n+r[5]*i+r[9]*s+r[13]*o,t[2]=r[2]*n+r[6]*i+r[10]*s+r[14]*o,t[3]=r[3]*n+r[7]*i+r[11]*s+r[15]*o,t}function MM(t,e,r){let n=e[0],i=e[1],s=e[2],o=r[0],a=r[1],c=r[2],l=r[3],u=l*n+a*s-c*i,f=l*i+c*n-o*s,h=l*s+o*i-a*n,d=-o*n-a*i-c*s;return t[0]=u*l+d*-o+f*-c-h*-a,t[1]=f*l+d*-a+h*-o-u*-c,t[2]=h*l+d*-c+u*-a-f*-o,t[3]=e[3],t}function IM(t){return t[0]=0,t[1]=0,t[2]=0,t[3]=0,t}function AM(t){return`vec4(${t[0]}, ${t[1]}, ${t[2]}, ${t[3]})`}function Z0(t,e){return t[0]===e[0]&&t[1]===e[1]&&t[2]===e[2]&&t[3]===e[3]}function TM(t,e){let r=t[0],n=t[1],i=t[2],s=t[3],o=e[0],a=e[1],c=e[2],l=e[3];return Math.abs(r-o)<=1e-6*Math.max(1,Math.abs(r),Math.abs(o))&&Math.abs(n-a)<=1e-6*Math.max(1,Math.abs(n),Math.abs(a))&&Math.abs(i-c)<=1e-6*Math.max(1,Math.abs(i),Math.abs(c))&&Math.abs(s-l)<=1e-6*Math.max(1,Math.abs(s),Math.abs(l))}var EM=W0,CM=q0,LM=K0,RM=X0,BM=Y0,FM=Rl,NM=Bl,DM=(function(){let t=G0();return function(e,r,n,i,s,o){let a,c;for(r||(r=4),n||(n=0),i?c=Math.min(i*r+n,e.length):c=e.length,a=n;a<c;a+=r)t[0]=e[a],t[1]=e[a+1],t[2]=e[a+2],t[3]=e[a+3],s(t,t,o),e[a]=t[0],e[a+1]=t[1],e[a+2]=t[2],e[a+3]=t[3];return e}})();var OM=45*Math.PI/180,UM=1,Nd=.1,Dd=500,VM=Object.freeze([1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]),z=class extends Os{static get IDENTITY(){return GM()}static get ZERO(){return kM()}get ELEMENTS(){return 16}get RANK(){return 4}constructor(e){super(-0,-0,-0,-0,-0,-0,-0,-0,-0,-0,-0,-0,-0,-0,-0,-0),arguments.length===1&&Array.isArray(e)?this.copy(e):this.identity()}copy(e){return this[0]=e[0],this[1]=e[1],this[2]=e[2],this[3]=e[3],this[4]=e[4],this[5]=e[5],this[6]=e[6],this[7]=e[7],this[8]=e[8],this[9]=e[9],this[10]=e[10],this[11]=e[11],this[12]=e[12],this[13]=e[13],this[14]=e[14],this[15]=e[15],this.check()}set(e,r,n,i,s,o,a,c,l,u,f,h,d,p,m,g){return this[0]=e,this[1]=r,this[2]=n,this[3]=i,this[4]=s,this[5]=o,this[6]=a,this[7]=c,this[8]=l,this[9]=u,this[10]=f,this[11]=h,this[12]=d,this[13]=p,this[14]=m,this[15]=g,this.check()}setRowMajor(e,r,n,i,s,o,a,c,l,u,f,h,d,p,m,g){return this[0]=e,this[1]=s,this[2]=l,this[3]=d,this[4]=r,this[5]=o,this[6]=u,this[7]=p,this[8]=n,this[9]=a,this[10]=f,this[11]=m,this[12]=i,this[13]=c,this[14]=h,this[15]=g,this.check()}toRowMajor(e){return e[0]=this[0],e[1]=this[4],e[2]=this[8],e[3]=this[12],e[4]=this[1],e[5]=this[5],e[6]=this[9],e[7]=this[13],e[8]=this[2],e[9]=this[6],e[10]=this[10],e[11]=this[14],e[12]=this[3],e[13]=this[7],e[14]=this[11],e[15]=this[15],e}identity(){return this.copy(VM)}fromObject(e){return this.check()}fromQuaternion(e){return wd(this,e),this.check()}fromMatrix3(e){return this.set(e[0],e[1],e[2],0,e[3],e[4],e[5],0,e[6],e[7],e[8],0,0,0,0,1)}frustum(e){let{left:r,right:n,bottom:i,top:s,near:o=Nd,far:a=Dd}=e;return a===1/0?zM(this,r,n,i,s,o):Md(this,r,n,i,s,o,a),this.check()}lookAt(e){let{eye:r,center:n=[0,0,0],up:i=[0,1,0]}=e;return Td(this,r,n,i),this.check()}ortho(e){let{left:r,right:n,bottom:i,top:s,near:o=Nd,far:a=Dd}=e;return Ad(this,r,n,i,s,o,a),this.check()}orthographic(e){let{fovy:r=OM,aspect:n=UM,focalDistance:i=1,near:s=Nd,far:o=Dd}=e;J0(r);let a=r/2,c=i*Math.tan(a),l=c*n;return this.ortho({left:-l,right:l,bottom:-c,top:c,near:s,far:o})}perspective(e){let{fovy:r=45*Math.PI/180,aspect:n=1,near:i=.1,far:s=500}=e;return J0(r),Id(this,r,n,i,s),this.check()}determinant(){return gd(this)}getScale(e=[-0,-0,-0]){return e[0]=Math.sqrt(this[0]*this[0]+this[1]*this[1]+this[2]*this[2]),e[1]=Math.sqrt(this[4]*this[4]+this[5]*this[5]+this[6]*this[6]),e[2]=Math.sqrt(this[8]*this[8]+this[9]*this[9]+this[10]*this[10]),e}getTranslation(e=[-0,-0,-0]){return e[0]=this[12],e[1]=this[13],e[2]=this[14],e}getRotation(e,r){let{rotation:n,scale:i}=ia(this);if(e=e||new Array(16),r)for(let s=0;s<3;s++)r[s]=i[s];for(let s=0;s<16;s++)e[s]=0;for(let s=0;s<9;s++)e[Math.floor(s/3)*4+s%3]=n[s];return e[15]=1,e}getRotationMatrix3(e,r){let{rotation:n,scale:i}=ia(this);if(e=e||new Array(9),r)for(let s=0;s<3;s++)r[s]=i[s];for(let s=0;s<9;s++)e[s]=n[s];return e}transpose(){return pd(this,this),this.check()}invert(){return md(this,this),this.check()}multiplyLeft(e){return na(this,e,this),this.check()}multiplyRight(e){return na(this,this,e),this.check()}rotateX(e){return _d(this,this,e),this.check()}rotateY(e){return xd(this,this,e),this.check()}rotateZ(e){return Sd(this,this,e),this.check()}rotateXYZ(e){return this.rotateX(e[0]).rotateY(e[1]).rotateZ(e[2])}rotateAxis(e,r){return vd(this,this,e,r),this.check()}scale(e){return bd(this,this,Array.isArray(e)?e:[e,e,e]),this.check()}translate(e){return yd(this,this,e),this.check()}transform(e,r){return e.length===4?(r=Fd(r||[-0,-0,-0,-0],e,this),Ps(r,4),r):this.transformAsPoint(e,r)}transformAsPoint(e,r){let{length:n}=e,i;switch(n){case 2:i=nd(r||[-0,-0],e,this);break;case 3:i=ea(r||[-0,-0,-0],e,this);break;default:throw new Error("Illegal vector")}return Ps(i,e.length),i}transformAsVector(e,r){let n;switch(e.length){case 2:n=y0(r||[-0,-0],e,this);break;case 3:n=Il(r||[-0,-0,-0],e,this);break;default:throw new Error("Illegal vector")}return Ps(n,e.length),n}makeRotationX(e){return this.identity().rotateX(e)}makeTranslation(e,r,n){return this.identity().translate([e,r,n])}},Fl,Nl;function kM(){return Fl||(Fl=new z([0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]),Object.freeze(Fl)),Fl}function GM(){return Nl||(Nl=new z,Object.freeze(Nl)),Nl}function J0(t){if(t>Math.PI*2)throw Error("expected radians")}function zM(t,e,r,n,i,s){let o=2*s/(r-e),a=2*s/(i-n),c=(r+e)/(r-e),l=(i+n)/(i-n),u=-1,f=-1,h=-2*s;return t[0]=o,t[1]=0,t[2]=0,t[3]=0,t[4]=0,t[5]=a,t[6]=0,t[7]=0,t[8]=c,t[9]=l,t[10]=u,t[11]=f,t[12]=0,t[13]=0,t[14]=h,t[15]=0,t}function Q0(t){return t[0]=0,t[1]=0,t[2]=0,t[3]=1,t}function Pd(t,e,r){r=r*.5;let n=Math.sin(r);return t[0]=n*e[0],t[1]=n*e[1],t[2]=n*e[2],t[3]=Math.cos(r),t}function Od(t,e,r){let n=e[0],i=e[1],s=e[2],o=e[3],a=r[0],c=r[1],l=r[2],u=r[3];return t[0]=n*u+o*a+i*l-s*c,t[1]=i*u+o*c+s*a-n*l,t[2]=s*u+o*l+n*c-i*a,t[3]=o*u-n*a-i*c-s*l,t}function ey(t,e,r){r*=.5;let n=e[0],i=e[1],s=e[2],o=e[3],a=Math.sin(r),c=Math.cos(r);return t[0]=n*c+o*a,t[1]=i*c+s*a,t[2]=s*c-i*a,t[3]=o*c-n*a,t}function ty(t,e,r){r*=.5;let n=e[0],i=e[1],s=e[2],o=e[3],a=Math.sin(r),c=Math.cos(r);return t[0]=n*c-s*a,t[1]=i*c+o*a,t[2]=s*c+n*a,t[3]=o*c-i*a,t}function ry(t,e,r){r*=.5;let n=e[0],i=e[1],s=e[2],o=e[3],a=Math.sin(r),c=Math.cos(r);return t[0]=n*c+i*a,t[1]=i*c-n*a,t[2]=s*c+o*a,t[3]=o*c-s*a,t}function ny(t,e){let r=e[0],n=e[1],i=e[2];return t[0]=r,t[1]=n,t[2]=i,t[3]=Math.sqrt(Math.abs(1-r*r-n*n-i*i)),t}function Ud(t,e,r,n){let i=e[0],s=e[1],o=e[2],a=e[3],c=r[0],l=r[1],u=r[2],f=r[3],h,d,p,m,g;return h=i*c+s*l+o*u+a*f,h<0&&(h=-h,c=-c,l=-l,u=-u,f=-f),1-h>1e-6?(d=Math.acos(h),g=Math.sin(d),p=Math.sin((1-n)*d)/g,m=Math.sin(n*d)/g):(p=1-n,m=n),t[0]=p*i+m*c,t[1]=p*s+m*l,t[2]=p*o+m*u,t[3]=p*a+m*f,t}function iy(t,e){let r=e[0],n=e[1],i=e[2],s=e[3],o=r*r+n*n+i*i+s*s,a=o?1/o:0;return t[0]=-r*a,t[1]=-n*a,t[2]=-i*a,t[3]=s*a,t}function sy(t,e){return t[0]=-e[0],t[1]=-e[1],t[2]=-e[2],t[3]=e[3],t}function oy(t,e){let r=e[0]+e[4]+e[8],n;if(r>0)n=Math.sqrt(r+1),t[3]=.5*n,n=.5/n,t[0]=(e[5]-e[7])*n,t[1]=(e[6]-e[2])*n,t[2]=(e[1]-e[3])*n;else{let i=0;e[4]>e[0]&&(i=1),e[8]>e[i*3+i]&&(i=2);let s=(i+1)%3,o=(i+2)%3;n=Math.sqrt(e[i*3+i]-e[s*3+s]-e[o*3+o]+1),t[i]=.5*n,n=.5/n,t[3]=(e[s*3+o]-e[o*3+s])*n,t[s]=(e[s*3+i]+e[i*3+s])*n,t[o]=(e[o*3+i]+e[i*3+o])*n}return t}var ay=Ed;var cy=Cd,ly=Rd,uy=Bd,fy=Rl;var hy=Bl;var jM=Ld;var dy=(function(){let t=Al(),e=Tl(1,0,0),r=Tl(0,1,0);return function(n,i,s){let o=Qo(i,s);return o<-.999999?(Vi(t,e,i),ud(t)<1e-6&&Vi(t,r,i),id(t,t),Pd(n,t,Math.PI),n):o>.999999?(n[0]=0,n[1]=0,n[2]=0,n[3]=1,n):(Vi(t,i,s),n[0]=t[0],n[1]=t[1],n[2]=t[2],n[3]=1+o,jM(n,n))}})();function py(t,e,r,n){if(e.length!==4||r.length!==4||[...Array.from(e),...Array.from(r),n].some(h=>!Number.isFinite(h)))throw new RangeError("Expected finite quaternions and step");if(e.length!==4||n<0)throw new RangeError("Expected quaternions and a nonnegative step");let i=Math.max(...Array.from(e,Math.abs)),s=Math.max(...Array.from(r,Math.abs));if(!i||!s)throw new RangeError("Zero quaternion");let o=Array.from(e,h=>h/i),a=Array.from(r,h=>h/s),c=Math.hypot(...o),l=Math.hypot(...a);for(let h=0;h<4;h++)o[h]/=c,a[h]/=l;let u=o.reduce((h,d,p)=>h+d*a[p],0),f=2*Math.acos(Math.min(1,Math.abs(u)));if(t.length<4)throw new RangeError("Result buffer is too short");return Ud(t,o,a,f===0?0:Math.min(1,n/f)),t}var sa=class extends ui{constructor(e=0,r=0,n=0,i=1){super(-0,-0,-0,-0),Array.isArray(e)&&arguments.length===1?this.copy(e):this.set(e,r,n,i)}copy(e){return this[0]=e[0],this[1]=e[1],this[2]=e[2],this[3]=e[3],this.check()}set(e,r,n,i){return this[0]=e,this[1]=r,this[2]=n,this[3]=i,this.check()}fromObject(e){return this[0]=e.x,this[1]=e.y,this[2]=e.z,this[3]=e.w,this.check()}fromMatrix3(e){return oy(this,e),this.check()}fromEuler(e){switch(this.identity(),e.order){case"xyz":return this.rotateX(e.x).rotateY(e.y).rotateZ(e.z);case"yxz":return this.rotateY(e.y).rotateX(e.x).rotateZ(e.z);case"zxy":return this.rotateZ(e.z).rotateX(e.x).rotateY(e.y);case"zyx":return this.rotateZ(e.z).rotateY(e.y).rotateX(e.x);case"yzx":return this.rotateY(e.y).rotateZ(e.z).rotateX(e.x);case"xzy":return this.rotateX(e.x).rotateZ(e.z).rotateY(e.y);default:throw new Error("Unknown Euler angle order")}}fromAxisRotation(e,r){return Pd(this,e,r),this.check()}rotateTowards(e,r){return py(this,this,e,r)}identity(){return Q0(this),this.check()}setAxisAngle(e,r){return this.fromAxisRotation(e,r)}get ELEMENTS(){return 4}get x(){return this[0]}set x(e){this[0]=it(e)}get y(){return this[1]}set y(e){this[1]=it(e)}get z(){return this[2]}set z(e){this[2]=it(e)}get w(){return this[3]}set w(e){this[3]=it(e)}len(){return fy(this)}lengthSquared(){return hy(this)}dot(e){return ly(this,e)}rotationTo(e,r){return dy(this,e,r),this.check()}add(e){return ay(this,this,e),this.check()}calculateW(){return ny(this,this),this.check()}conjugate(){return sy(this,this),this.check()}invert(){return iy(this,this),this.check()}lerp(e,r,n){return n===void 0?this.lerp(this,e,r):(uy(this,e,r,n),this.check())}multiplyRight(e){return Od(this,this,e),this.check()}multiplyLeft(e){return Od(this,e,this),this.check()}normalize(){let e=this.len(),r=e>0?1/e:0;return this[0]=this[0]*r,this[1]=this[1]*r,this[2]=this[2]*r,this[3]=this[3]*r,e===0&&(this[3]=1),this.check()}rotateX(e){return ey(this,this,e),this.check()}rotateY(e){return ty(this,this,e),this.check()}rotateZ(e){return ry(this,this,e),this.check()}scale(e){return cy(this,this,e),this.check()}slerp(e,r,n){let i,s,o;return arguments.length===2?(i=this,s=e,o=r):(i=e,s=r,o=n),Ud(this,i,s,o),this.check()}lengthSq(){return this.lengthSquared()}setFromAxisAngle(e,r){return this.setAxisAngle(e,r)}premultiply(e){return this.multiplyLeft(e)}multiply(e){return this.multiplyRight(e)}};var wt={};sr(wt,{add:()=>aM,adjoint:()=>zw,affineComponents:()=>ia,clone:()=>Uw,copy:()=>Vw,create:()=>Ow,decompose:()=>D0,determinant:()=>gd,equals:()=>fM,exactEquals:()=>uM,frob:()=>oM,fromQuat:()=>wd,fromQuat2:()=>Xw,fromRotation:()=>$w,fromRotationTranslation:()=>N0,fromRotationTranslationScale:()=>Qw,fromRotationTranslationScaleOrigin:()=>eM,fromScaling:()=>Hw,fromTranslation:()=>jw,fromValues:()=>kw,fromXRotation:()=>Ww,fromYRotation:()=>qw,fromZRotation:()=>Kw,frustum:()=>Md,getRotation:()=>Jw,getScaling:()=>Zw,getTranslation:()=>Yw,identity:()=>F0,invert:()=>md,lookAt:()=>Td,mul:()=>hM,multiply:()=>na,multiplyScalar:()=>cM,multiplyScalarAndAdd:()=>lM,ortho:()=>Ad,orthoNO:()=>O0,orthoZO:()=>nM,perspective:()=>Id,perspectiveFromFieldOfView:()=>rM,perspectiveNO:()=>P0,perspectiveZO:()=>tM,rotate:()=>vd,rotateX:()=>_d,rotateY:()=>xd,rotateZ:()=>Sd,scale:()=>bd,set:()=>Gw,str:()=>sM,sub:()=>dM,subtract:()=>k0,targetTo:()=>iM,translate:()=>yd,transpose:()=>pd});var on={};sr(on,{add:()=>TS,angle:()=>$S,ceil:()=>ES,clone:()=>wS,copy:()=>IS,create:()=>l0,cross:()=>VS,dist:()=>ew,distance:()=>d0,div:()=>QS,divide:()=>h0,dot:()=>US,equals:()=>XS,exactEquals:()=>KS,floor:()=>CS,forEach:()=>nw,fromValues:()=>MS,inverse:()=>PS,len:()=>YS,length:()=>m0,lerp:()=>kS,max:()=>RS,min:()=>LS,mul:()=>JS,multiply:()=>f0,negate:()=>DS,normalize:()=>OS,random:()=>GS,rotate:()=>HS,round:()=>BS,scale:()=>FS,scaleAndAdd:()=>NS,set:()=>AS,sqrDist:()=>tw,sqrLen:()=>rw,squaredDistance:()=>p0,squaredLength:()=>g0,str:()=>qS,sub:()=>ZS,subtract:()=>u0,transformMat2:()=>zS,transformMat2d:()=>jS,transformMat3:()=>rd,transformMat4:()=>nd,zero:()=>WS});var ki={};sr(ki,{add:()=>aw,angle:()=>ld,bezier:()=>_w,ceil:()=>cw,clone:()=>iw,copy:()=>sw,create:()=>Al,cross:()=>Vi,dist:()=>Cw,distance:()=>M0,div:()=>Ew,divide:()=>w0,dot:()=>Qo,equals:()=>Iw,exactEquals:()=>Mw,floor:()=>lw,forEach:()=>Bw,fromValues:()=>Tl,hermite:()=>vw,inverse:()=>gw,len:()=>ud,length:()=>_0,lerp:()=>yw,max:()=>fw,min:()=>uw,mul:()=>Tw,multiply:()=>S0,negate:()=>mw,normalize:()=>id,random:()=>xw,rotateX:()=>od,rotateY:()=>ad,rotateZ:()=>cd,round:()=>hw,scale:()=>dw,scaleAndAdd:()=>pw,set:()=>ow,slerp:()=>bw,sqrDist:()=>Lw,sqrLen:()=>Rw,squaredDistance:()=>I0,squaredLength:()=>A0,str:()=>ww,sub:()=>Aw,subtract:()=>x0,transformMat3:()=>ta,transformMat4:()=>ea,transformQuat:()=>sd,zero:()=>Sw});var oa={};sr(oa,{add:()=>Ed,ceil:()=>pM,clone:()=>z0,copy:()=>H0,create:()=>G0,cross:()=>SM,dist:()=>RM,distance:()=>X0,div:()=>LM,divide:()=>K0,dot:()=>Rd,equals:()=>TM,exactEquals:()=>Z0,floor:()=>mM,forEach:()=>DM,fromValues:()=>j0,inverse:()=>xM,len:()=>FM,length:()=>Rl,lerp:()=>Bd,max:()=>yM,min:()=>gM,mul:()=>CM,multiply:()=>q0,negate:()=>_M,normalize:()=>Ld,random:()=>wM,round:()=>bM,scale:()=>Cd,scaleAndAdd:()=>vM,set:()=>$0,sqrDist:()=>BM,sqrLen:()=>NM,squaredDistance:()=>Y0,squaredLength:()=>Bl,str:()=>AM,sub:()=>EM,subtract:()=>W0,transformMat4:()=>Fd,transformQuat:()=>MM,zero:()=>IM});function Us(){return[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]}function fi(t,e){let r=oa.transformMat4([],e,t);return oa.scale(r,r,1/r[3]),r}function aa(t,e,r){return t<e?e:t>r?r:t}function HM(t){return Math.log(t)*Math.LOG2E}var Vd=Math.log2||HM;function an(t,e){if(!t)throw new Error(e||"@math.gl/geospatial/web-mercator: assertion failed.")}var Vr=Math.PI,gy=Vr/4,cn=Vr/180,kd=180/Vr,ca=512,my=4003e4,Bn=85.051129,Gd=1.5;function zd(t){return Math.pow(2,t)}function wr(t){let[e,r]=t;an(Number.isFinite(e)),an(Number.isFinite(r)&&r>=-90&&r<=90,"invalid latitude");let n=e*cn,i=r*cn,s=ca*(n+Vr)/(2*Vr),o=ca*(Vr+Math.log(Math.tan(gy+i*.5)))/(2*Vr);return[s,o]}function ln(t){let[e,r]=t,n=e/ca*(2*Vr)-Vr,i=2*(Math.atan(Math.exp(r/ca*(2*Vr)-Vr))-gy);return[n*kd,i*kd]}function Dl(t){let{latitude:e,longitude:r,highPrecision:n=!1}=t;an(Number.isFinite(e)&&Number.isFinite(r));let i=ca,s=Math.cos(e*cn),o=i/360,a=o/s,c=i/my/s,l={unitsPerMeter:[c,c,c],metersPerUnit:[1/c,1/c,1/c],unitsPerDegree:[o,a,c],degreesPerUnit:[1/o,1/a,1/c]};if(n){let u=cn*Math.tan(e*cn)/s,f=o*u/2,h=i/my*u,d=h/a*c;l.unitsPerDegree2=[0,f,h],l.unitsPerMeter2=[d,0,d]}return l}function jd(t,e){let[r,n,i]=t,[s,o,a]=e,{unitsPerMeter:c,unitsPerMeter2:l}=Dl({longitude:r,latitude:n,highPrecision:!0}),u=wr(t);u[0]+=s*(c[0]+l[0]*o),u[1]+=o*(c[1]+l[1]*o);let f=ln(u),h=(i||0)+(a||0);return Number.isFinite(i)||Number.isFinite(a)?[f[0],f[1],h]:f}function Hd(t){let{height:e,pitch:r,bearing:n,altitude:i,scale:s,center:o}=t,a=Us();wt.translate(a,a,[0,0,-i]),wt.rotateX(a,a,-r*cn),wt.rotateZ(a,a,n*cn);let c=s/e;return wt.scale(a,a,[c,c,c]),o&&wt.translate(a,a,ki.negate([],o)),a}function yy(t){let{width:e,height:r,altitude:n,pitch:i=0,offset:s,center:o,scale:a,nearZMultiplier:c=1,farZMultiplier:l=1}=t,{fovy:u=Vs(Gd)}=t;n!==void 0&&(u=Vs(n));let f=u*cn,h=i*cn,d=Pl(u),p=d;o&&(p+=o[2]*a/Math.cos(h)/r);let m=f*(.5+(s?s[1]:0)/r),g=Math.sin(m)*p/Math.sin(aa(Math.PI/2-h-m,.01,Math.PI-.01)),b=Math.sin(h)*g+p,v=p*10,y=Math.min(b*l,v);return{fov:f,aspect:e/r,focalDistance:d,near:c,far:y}}function $d(t){let{fov:e,aspect:r,near:n,far:i}=yy(t);return wt.perspective([],e,r,n,i)}function Vs(t){return 2*Math.atan(.5/t)*kd}function Pl(t){return .5/Math.tan(.5*t*cn)}function Wd(t,e){let[r,n,i=0]=t;return an(Number.isFinite(r)&&Number.isFinite(n)&&Number.isFinite(i)),fi(e,[r,n,i,1])}function Ol(t,e,r=0){let[n,i,s]=t;if(an(Number.isFinite(n)&&Number.isFinite(i),"invalid pixel coordinate"),Number.isFinite(s))return fi(e,[n,i,s,1]);let o=fi(e,[n,i,0,1]),a=fi(e,[n,i,1,1]),c=o[2],l=a[2],u=c===l?0:((r||0)-c)/(l-c);return on.lerp([],o,a,u)}function by(t){let{width:e,height:r,bounds:n,minExtent:i=0,maxZoom:s=24,offset:o=[0,0]}=t,[[a,c],[l,u]]=n,f=$M(t.padding),h=wr([a,aa(u,-Bn,Bn)]),d=wr([l,aa(c,-Bn,Bn)]),p=[Math.max(Math.abs(d[0]-h[0]),i),Math.max(Math.abs(d[1]-h[1]),i)],m=[e-f.left-f.right-Math.abs(o[0])*2,r-f.top-f.bottom-Math.abs(o[1])*2];an(m[0]>0&&m[1]>0);let g=m[0]/p[0],b=m[1]/p[1],v=Math.min(s,Vd(Math.abs(Math.min(g,b))));an(Number.isFinite(v));let y=2**v,x=(f.left-f.right)/2+o[0],_=(f.top-f.bottom)/2+o[1],w=ln([(d[0]+h[0])/2-x/y,(d[1]+h[1])/2+_/y]);return{longitude:w[0],latitude:w[1],zoom:v}}function $M(t=0){return typeof t=="number"?{top:t,bottom:t,left:t,right:t}:(an(Number.isFinite(t.top)&&Number.isFinite(t.bottom)&&Number.isFinite(t.left)&&Number.isFinite(t.right)),t)}var vy=Math.PI/180;function xy(t,e=0){let{width:r,height:n,unproject:i}=t,s={targetZ:e},o=i([0,n],s),a=i([r,n],s),c,l,u=t.fovy?.5*t.fovy*vy:Math.atan(.5/t.altitude),f=(90-t.pitch)*vy;return u>f-.01?(c=_y(t,0,e),l=_y(t,r,e)):(c=i([0,0],s),l=i([r,0],s)),[o,a,l,c]}function _y(t,e,r){let{pixelUnprojectionMatrix:n}=t,i=fi(n,[e,0,1,1]),s=fi(n,[e,t.height,1,1]),a=(r*t.distanceScales.unitsPerMeter[2]-i[2])/(s[2]-i[2]),c=on.lerp([],i,s,a),l=ln(c);return l.push(r),l}var Gi=class t{constructor(e={width:1,height:1}){this.equals=b=>b instanceof t?b.width===this.width&&b.height===this.height&&wt.equals(b.projectionMatrix,this.projectionMatrix)&&wt.equals(b.viewMatrix,this.viewMatrix):!1,this.project=(b,v={})=>{let{topLeft:y=!0}=v,x=this.projectPosition(b),_=Wd(x,this.pixelProjectionMatrix),[w,E]=_,L=y?E:this.height-E;return b.length===2?[w,L]:[w,L,_[2]]},this.unproject=(b,v={})=>{let{topLeft:y=!0,targetZ:x=void 0}=v,[_,w,E]=b,L=y?w:this.height-w,R=x&&x*this.distanceScales.unitsPerMeter[2],N=Ol([_,L,E],this.pixelUnprojectionMatrix,R),[P,F,k]=this.unprojectPosition(N);return Number.isFinite(E)?[P,F,k]:Number.isFinite(x)?[P,F,x]:[P,F]},this.projectPosition=b=>{let[v,y]=wr(b),x=(b[2]||0)*this.distanceScales.unitsPerMeter[2];return[v,y,x]},this.unprojectPosition=b=>{let[v,y]=ln(b),x=(b[2]||0)*this.distanceScales.metersPerUnit[2];return[v,y,x]};let{width:r,height:n,altitude:i=null,fovy:s=null}=e,{latitude:o=0,longitude:a=0,zoom:c=0,pitch:l=0,bearing:u=0,position:f=null,nearZMultiplier:h=.02,farZMultiplier:d=1.01}=e;r=r||1,n=n||1,s===null&&i===null?(i=Gd,s=Vs(i)):s===null?s=Vs(i):i===null&&(i=Pl(s));let p=zd(c);i=Math.max(.75,i);let m=Dl({longitude:a,latitude:o}),g=wr([a,o]);g.push(0),f&&ki.add(g,g,ki.mul([],f,m.unitsPerMeter)),this.projectionMatrix=$d({width:r,height:n,scale:p,center:g,pitch:l,fovy:s,nearZMultiplier:h,farZMultiplier:d}),this.viewMatrix=Hd({height:n,scale:p,center:g,pitch:l,bearing:u,altitude:i}),this.width=r,this.height=n,this.scale=p,this.latitude=o,this.longitude=a,this.zoom=c,this.pitch=l,this.bearing=u,this.altitude=i,this.fovy=s,this.center=g,this.meterOffset=f||[0,0,0],this.distanceScales=m,this._initMatrices(),Object.freeze(this)}_initMatrices(){let{width:e,height:r,projectionMatrix:n,viewMatrix:i}=this,s=Us();wt.multiply(s,s,n),wt.multiply(s,s,i),this.viewProjectionMatrix=s;let o=Us();wt.scale(o,o,[e/2,-r/2,1]),wt.translate(o,o,[1,-1,0]),wt.multiply(o,o,s);let a=wt.invert(Us(),o);if(!a)throw new Error("Pixel project matrix not invertible");this.pixelProjectionMatrix=o,this.pixelUnprojectionMatrix=a}projectFlat(e){return wr(e)}unprojectFlat(e){return ln(e)}getMapCenterByLngLatPosition({lngLat:e,pos:r}){let n=Ol(r,this.pixelUnprojectionMatrix),i=wr(e),s=on.add([],i,on.negate([],n)),o=on.add([],this.center,s);return ln(o)}fitBounds(e,r={}){let{width:n,height:i}=this,{longitude:s,latitude:o,zoom:a}=by(Object.assign({width:n,height:i,bounds:e},r));return new t({width:n,height:i,longitude:s,latitude:o,zoom:a})}getBounds(e){let r=this.getBoundingRegion(e),n=Math.min(...r.map(a=>a[0])),i=Math.max(...r.map(a=>a[0])),s=Math.min(...r.map(a=>a[1])),o=Math.max(...r.map(a=>a[1]));return[[n,s],[i,o]]}getBoundingRegion(e={}){return xy(this,e.z||0)}};var la=class{name;playing=!0;speed=1;startTime=0;constructor(e={}){this.name=e.name||"unnamed",Object.assign(this,e)}setTime(e){if(!this.playing)return;let n=(e/1e3-this.startTime)*this.speed;this.applyTime(n)}},ua=class{clips;animations;constructor(e){this.clips=e,this.animations=e}animate(e){Y.warn(`${this.constructor.name}#animate is deprecated. Use ${this.constructor.name}#setTime instead`)(),this.setTime(e)}setTime(e){this.clips.forEach(r=>r.setTime(e))}getAnimations(){return this.clips}};function Kd(t,e,r="vector"){let{input:n,output:i,interpolation:s="LINEAR"}=e;if(!n.length||!i.length||!Number.isFinite(t))return null;let o=n.length-1;if(t<=n[0]||o===0)return qd(i,s,0,r);if(t>=n[o])return qd(i,s,o,r);let a=0,c=o;for(;c-a>1;){let d=Math.floor((a+c)/2);n[d]<=t?a=d:c=d}let l=n[a],f=n[c]-l;if(f<=0||s==="STEP")return qd(i,s,a,r);let h=(t-l)/f;switch(s){case"LINEAR":{let d=i[a],p=i[c];return!d||!p?null:r==="quaternion"?Ul(d,p,h):WM(d,p,h)}case"CUBICSPLINE":{let d=i[a*3+1],p=i[a*3+2],m=i[c*3],g=i[c*3+1];if(!d||!p||!m||!g)return null;let b=qM(d,p,m,g,f,h);return r==="quaternion"?ks(b):b}default:return null}}function Ul(t,e,r){let n=ks(t),i=ks(e),s=n.reduce((f,h,d)=>f+h*i[d],0),o=s<0?-1:1;if(s=Math.min(Math.abs(s),1),s>.9995)return ks(n.map((f,h)=>f+r*(i[h]*o-f)));let a=Math.acos(s),c=Math.sin(a),l=Math.sin((1-r)*a)/c,u=Math.sin(r*a)/c*o;return ks(n.map((f,h)=>f*l+i[h]*u))}function qd(t,e,r,n){let i=t[e==="CUBICSPLINE"?r*3+1:r];return i?n==="quaternion"?ks(i):[...i]:null}function WM(t,e,r){return t.map((n,i)=>(1-r)*n+r*e[i])}function qM(t,e,r,n,i,s){let o=s*s,a=o*s;return t.map((c,l)=>(2*a-3*o+1)*c+(a-2*o+s)*e[l]*i+(-2*a+3*o)*n[l]+(a-o)*r[l]*i)}function ks(t){let e=Math.hypot(...t);return e>0?t.map(r=>r/e):[0,0,0,1]}var kr=class{name;times;values;interpolation;valueType;binding;constructor(e){this.name=e.name||e.binding.id||"unnamed",this.times=e.times,this.values=e.values,this.interpolation=e.interpolation||"LINEAR",this.valueType=e.valueType||"vector",this.binding=e.binding}get duration(){return this.times[this.times.length-1]||0}get sampler(){return{input:this.times,output:this.values,interpolation:this.interpolation}}evaluate(e){return Kd(e,this.sampler,this.valueType)}};var Fn=class{name;tracks;duration;constructor(e){this.name=e.name||"unnamed",this.tracks=e.tracks,this.duration=e.duration??Math.max(0,...e.tracks.map(r=>r.duration))}};var fa=class{clip;mixer;time=0;timeScale;weight;loop;repetitions;paused=!1;playing=!1;elapsedTime=0;fade=null;constructor(e,r,n={}){this.mixer=e,this.clip=r,this.loop=n.loop||"repeat",this.repetitions=n.repetitions??Number.POSITIVE_INFINITY,this.timeScale=n.timeScale??1,this.weight=n.weight??1}play(){return this.playing=!0,this.paused=!1,this}pause(){return this.paused=!0,this}resume(){return this.playing=!0,this.paused=!1,this}stop(){return this.playing=!1,this.paused=!1,this.fade=null,this.reset()}reset(){return this.elapsedTime=0,this.time=0,this}setTime(e){return this.elapsedTime=e,this.time=this.resolveLocalTime(e),this}setLoop(e,r=Number.POSITIVE_INFINITY){return this.loop=e,this.repetitions=r,this.time=this.resolveLocalTime(this.elapsedTime),this}setEffectiveWeight(e){return this.weight=Math.max(0,e),this.fade=null,this}setEffectiveTimeScale(e){return this.timeScale=e,this}fadeIn(e){return this.scheduleFade(1,e)}fadeOut(e){return this.scheduleFade(0,e)}crossFadeTo(e,r){return e.weight=0,e.play().fadeIn(r),this.fadeOut(r)}crossFadeFrom(e,r){return e.crossFadeTo(this,r),this}advance(e){!this.playing||this.paused||(this.advanceFade(Math.abs(e)),this.elapsedTime+=e*this.timeScale,this.time=this.resolveLocalTime(this.elapsedTime),this.hasFinished()&&(this.playing=!1))}get shouldApply(){return(this.playing||this.hasFinished())&&this.weight>0}scheduleFade(e,r){return r<=0?(this.weight=e,this.fade=null,this):(this.fade={duration:r,elapsedTime:0,startWeight:this.weight,endWeight:e},this)}advanceFade(e){if(!this.fade)return;this.fade.elapsedTime+=e;let r=Math.min(this.fade.elapsedTime/this.fade.duration,1);this.weight=this.fade.startWeight+(this.fade.endWeight-this.fade.startWeight)*r,r===1&&(this.fade=null)}hasFinished(){let e=this.clip.duration;return e<=0?this.loop==="once":this.loop==="once"?this.elapsedTime>=e||this.elapsedTime<0:Number.isFinite(this.repetitions)&&Math.abs(this.elapsedTime)>=e*this.repetitions}resolveLocalTime(e){let r=this.clip.duration;if(r<=0)return 0;if(this.loop==="once")return Math.min(Math.max(e,0),r);if(Number.isFinite(this.repetitions)&&Math.abs(e)>=r*this.repetitions)return this.loop==="ping-pong"&&this.repetitions%2===0||e<0?0:r;let n=e>=0&&e<r?e:(e%r+r)%r;if(this.loop==="repeat")return n;let i=Math.floor(e/r);return Math.abs(i%2)===0?n:r-n}},un=class{time=0;timeScale=1;clips=new Map;actions=new Map;initialValues=new Map;constructor(e=[]){e.forEach(r=>this.addClip(r))}addClip(e){return this.clips.set(e.name,e),this}clipAction(e,r){let n=typeof e=="string"?this.clips.get(e):e;if(!n)throw new Error(`Unknown animation clip: ${e}`);this.addClip(n);let i=this.actions.get(n);return i||(i=new fa(this,n,r),this.actions.set(n,i)),i}getAction(e){let r=this.clips.get(e);return r?this.actions.get(r):void 0}update(e){return this.advance(e),this.applyValues(),this}advance(e){let r=e*this.timeScale;return this.time+=r,this.actions.forEach(n=>n.advance(r)),this}setTime(e){return this.time=e,this.actions.forEach(r=>{r.paused||r.setTime(e*r.timeScale)}),this.applyValues(),this}stopAllAction(){return this.actions.forEach(e=>e.stop()),this}applyValues(){let e=new Map;this.actions.forEach(r=>{!r.shouldApply&&!(r.playing&&r.weight===0)||r.clip.tracks.forEach(n=>{let i=n.evaluate(r.time);if(!i)return;let s=n.binding.id||n.binding;if(!this.initialValues.has(s)){let l=n.binding.getValue?.();l&&this.initialValues.set(s,[...l])}if(r.weight===0&&!this.initialValues.has(s))return;let o=e.get(s);if(!o){e.set(s,{binding:n.binding,value:[...i],valueType:n.valueType,weight:r.weight});return}if(r.weight===0)return;let a=o.weight+r.weight,c=r.weight/a;o.value=n.valueType==="quaternion"?Ul(o.value,i,c):o.value.map((l,u)=>l+(i[u]-l)*c),o.weight=a})}),e.forEach(({binding:r,value:n,valueType:i,weight:s},o)=>{let a=s<1?this.initialValues.get(o):void 0;a&&a.length===n.length&&(n=i==="quaternion"?Ul(a,n,s):n.map((c,l)=>a[l]+(c-a[l])*s)),r.setValue(n)})}};function Vl(t,e,r={},n){let i=(d,p=0)=>({layout:null,estimatedByteLength:p,fallbackReason:d});if(r.enabled===!1)return i("disabled");if(!t.length)return i("no-animations");let s=r.sampleRate??30,o=r.maxFrames??8192,a=r.maxBytes??64*1024*1024;if(!Number.isFinite(s)||s<=0||!Number.isSafeInteger(o)||o<=0||!Number.isSafeInteger(a)||a<=0)return i("invalid-options");if(new Set(t.map(d=>d.name)).size!==t.length)return i("unsupported-scene");let c=0,l=[];for(let{name:d,duration:p}of t){if(!Number.isFinite(p)||p<0)return i("invalid-animation");let m=Math.max(1,Math.ceil(p*s)+1);if(!Number.isSafeInteger(m)||c+m>o)return i("frame-budget");l.push({name:d,duration:p,frameOffset:c,frameCount:m}),c+=m}let u=0,f=0,h=0;for(let{jointCount:d,morphTargetCount:p,count:m=1}of e){if(!Number.isSafeInteger(d)||d<0||!Number.isSafeInteger(p)||p<0||!Number.isSafeInteger(m)||m<1)return i("invalid-options");let g=ha(d,p),b=c*g*16;h=Math.max(h,g),f=Math.max(f,b),u+=b*m}if(!Number.isSafeInteger(u)||u>a)return i("byte-budget",u);if(n?.type==="webgpu"){if(f>Math.min(n.limits.maxBufferSize,n.limits.maxStorageBufferBindingSize))return i("buffer-limit",u)}else if(n&&(h>n.limits.maxTextureDimension2D||c>n.limits.maxTextureDimension2D))return i("texture-limit",u);return{layout:{sampleRate:s,frameCount:c,clips:l},estimatedByteLength:u}}function ha(t,e){return 4+t*4+e}function Xd(t,e,r){let n=Math.min(Math.max(e,0)*r,t.frameCount-1),i=Math.floor(n),s=Math.min(i+1,t.frameCount-1);return[t.frameOffset+i,t.frameOffset+s,n-i]}var Yd={};function hi(t="id"){Yd[t]=Yd[t]||1;let e=Yd[t]++;return`${t}-${e}`}function Zd(t,e){if(!t)throw new Error(e)}var di=class extends He{id;matrix=new z;display=!0;selectable=!0;hoverable=!0;position=new _e;rotation=new _e;scale=new _e(1,1,1);metadata={};userData={};props={};constructor(e={}){super();let{id:r}=e;this.id=r||hi(this.constructor.name),this._setScenegraphNodeProps(e),this._initializeOwner(e.owner)}getBounds(){return null}delete(){this.destroy()}setProps(e){return this._setScenegraphNodeProps(e),this}toString(){return`{type: ScenegraphNode, id: ${this.id})}`}setPosition(e){return Zd(e.length===3,"setPosition requires vector argument"),this.position=e,this}setRotation(e){return Zd(e.length===3||e.length===4,"setRotation requires vector argument"),this.rotation=e,this}setScale(e){return Zd(e.length===3,"setScale requires vector argument"),this.scale=e,this}setMatrix(e,r=!0){r?this.matrix.copy(e):this.matrix=e}setMatrixComponents(e){let{position:r,rotation:n,scale:i,update:s=!0}=e;return r&&this.setPosition(r),n&&this.setRotation(n),i&&this.setScale(i),s&&this.updateMatrix(),this}updateMatrix(){if(this.matrix.identity(),this.matrix.translate(this.position),this.rotation.length===4){let e=new z().fromQuaternion(this.rotation);this.matrix.multiplyRight(e)}else this.matrix.rotateXYZ(this.rotation);return this.matrix.scale(this.scale),this}update({position:e,rotation:r,scale:n}={}){return e&&this.setPosition(e),r&&this.setRotation(r),n&&this.setScale(n),this.updateMatrix(),this}getCoordinateUniforms(e,r){r=r||this.matrix;let n=new z(e).multiplyRight(r),i=n.invert(),s=i.transpose();return{viewMatrix:e,modelMatrix:r,objectMatrix:r,worldMatrix:n,worldInverseMatrix:i,worldInverseTransposeMatrix:s}}_setScenegraphNodeProps(e){e.selectable!==void 0&&(this.selectable=e.selectable),e.hoverable!==void 0&&(this.hoverable=e.hoverable),e.display!==void 0&&(this.display=e.display),e?.position&&this.setPosition(e.position),e?.rotation&&this.setRotation(e.rotation),e?.scale&&this.setScale(e.scale),this.updateMatrix(),e?.matrix&&this.setMatrix(e.matrix),Object.assign(this.props,e)}};function pi(){return[[1/0,1/0,1/0],[-1/0,-1/0,-1/0]]}function mi(t,e,r){let n=new z().copy(r);for(let i=0;i<8;i++){let s=new _e(e[i&1?1:0][0],e[i&2?1:0][1],e[i&4?1:0][2]);n.transformAsPoint(s,s);for(let o=0;o<3;o++)t[0][o]=Math.min(t[0][o],s[o]),t[1][o]=Math.max(t[1][o],s[o])}}function Gs(t){return Number.isFinite(t[0][0])}var Ee=class t extends di{children=[];transformSource;constructor(e={}){e=Array.isArray(e)?{children:e}:e;let{children:r=[]}=e;Y.assert(r.every(n=>n instanceof di),"every child must an instance of ScenegraphNode"),super({...e,owner:void 0}),this.transformSource=e.transformSource??null,this._initializeOwner(e.owner);try{this.add(r)}catch(n){for(let i of this.children)i.owner===this&&i.transferOwnershipTo(void 0);throw this.destroy(),n}}getBounds(){let e=pi();return this.traverse((r,{worldMatrix:n})=>{let i=r.getBounds();if(!i)return;let s=new z(n).multiplyRight(r.matrix);mi(e,i,s)}),Gs(e)?e:null}onDestroy(){this.children=[]}add(...e){Y.assert(!this.destroyed,"Cannot add children to a destroyed group");for(let r of e)Array.isArray(r)?this.add(...r):this.children.push(this.adopt(r));return this}remove(e){let r=this.children,n=r.indexOf(e);return n>-1&&r.splice(n,1),this}removeAll(){return this.children=[],this}findNode(e){let r=this.findNodes(e);if(r.length>1)throw new Error(`Ambiguous scenegraph path: ${e} (${r.length} matches)`);return r[0]}findNodes(e){let r=e.startsWith("/"),n=e==="/"?[]:(r?e.slice(1):e).split("/").map(c=>{if(!c||/~(?![01])/.test(c))throw new Error(`Invalid scenegraph path: ${e}`);return c.replace(/~1/g,"/").replace(/~0/g,"~")}),i=[],s=[],o=new Set,a=[{node:this,depth:0}];for(;a.length;){let{node:c,depth:l}=a.pop();if(c.destroyed)continue;O(!o.has(c)),o.add(c),s.length=l,s.push(c.id);let u=s.length-n.length;if((r?u===1:u>=0)&&n.every((f,h)=>f===s[u+h])&&i.push(c),c instanceof t)for(let f=c.children.length-1;f>=0;f--)a.push({node:c.children[f],depth:l+1})}return i}traverse(e,{worldMatrix:r=new z}={}){if(this.destroyed||!this.display)return;let n=new z(r).multiplyRight(this.matrix);for(let i of this.children)i.destroyed||!i.display||(i instanceof t?i.traverse(e,{worldMatrix:n}):e(i,{worldMatrix:n}))}traverseDepthSorted(e,{viewMatrix:r,worldMatrix:n=new z,order:i="back-to-front"}){let s=new z(r),o=[];this.traverse((c,l)=>{let u=c.getBounds(),f=new z(l.worldMatrix).multiplyRight(c.matrix);o.push({node:c,context:{worldMatrix:f,bounds:u,depth:Sy(u,f,s)},index:o.length})},{worldMatrix:new z(n)});let a=i==="back-to-front"?-1:1;o.sort((c,l)=>a*(c.context.depth-l.context.depth)||c.index-l.index);for(let{node:c,context:l}of o)e(c,l)}preorderTraversal(e,{worldMatrix:r=new z}={}){if(this.destroyed)return;let n=new z(r).multiplyRight(this.matrix);e(this,{worldMatrix:n});for(let i of this.children)i.destroyed||(i instanceof t?i.preorderTraversal(e,{worldMatrix:n}):e(i,{worldMatrix:n}))}};function Sy(t,e,r){let n=t?new _e(t[0]).add(t[1]).scale(.5):new _e;return e.transformAsPoint(n,n),r.transformAsPoint(n,n),-n[2]}var ot=class extends di{model;gpuAnimation;instanceMatrices;bounds=null;constructor(e){super({...e,owner:void 0}),this.model=e.model,this.gpuAnimation=e.gpuAnimation,this.instanceMatrices=e.instanceMatrices||null,this.bounds=e.bounds?this.instanceMatrices?KM(e.bounds,this.instanceMatrices):e.bounds:null,this.setProps(e),this._initializeOwner(e.owner);try{this.adopt(this.model),this.gpuAnimation&&this.adopt(this.gpuAnimation)}catch(r){throw this.destroy(),r}}getBounds(){return this.bounds}draw(e){return!this.destroyed&&this.model.draw(e)}};function KM(t,e){let r=pi();for(let n of e)mi(r,t,n);return Gs(r)?r:null}var XM=Object.getOwnPropertyDescriptor(Object.getPrototypeOf(Uint8Array.prototype),Symbol.toStringTag).get;function wy(t){return ArrayBuffer.isView(t)?XM.call(t):void 0}function kl(t){let e=wy(t);return e!==void 0&&e!=="BigInt64Array"&&e!=="BigUint64Array"}var YM=0,da=class{constructor(e){this.userData={},this.id=e.id||`geometry-${++YM}`,this.topology=e.topology,this.attributes={};let r=e.indices?My(e.indices):void 0;for(let[n,i]of Object.entries(e.attributes||{})){let s=My(i);if((n==="POSITION"||n==="positions")&&(s.size||(s.size=3)),n==="indices"){if(r)throw new Error("Geometry has multiple index attributes");r=s}else this.attributes[n]=s}if(r){if(!(r.value instanceof Uint16Array||r.value instanceof Uint32Array))throw new Error("Geometry indices must be a Uint16Array or Uint32Array");r.size=1,this.indices=r,ZM(r,this.attributes)}if(this.vertexCount=e.vertexCount??JM(this.attributes,this.indices),!Number.isInteger(this.vertexCount)||this.vertexCount<0)throw new Error("Geometry vertexCount must be a non-negative integer")}getVertexCount(){return this.vertexCount}getAttributes(){return this.indices?{indices:this.indices,...this.attributes}:this.attributes}};function My(t){let e=kl(t)?{value:t}:{...t};if(!kl(e.value))throw new Error("Geometry attributes must contain a typed-array value");if(e.size!==void 0&&(!Number.isInteger(e.size)||e.size<1))throw new Error("Geometry attribute size must be a positive integer");if(e.size&&e.value.length%e.size!==0)throw new Error("Geometry attribute length must be divisible by its size");return e}function ZM(t,e){let r=-1;for(let n of t.value)r=Math.max(r,Number(n));for(let[n,i]of Object.entries(e))if(!i.constant&&i.size){let s=i.value.length/i.size;if(r>=s)throw new Error(`Geometry index ${r} exceeds ${n} vertex count ${s}`)}}function JM(t,e){if(e)return e.value.length;let r=1/0;for(let n of Object.values(t))!n.constant&&n.size&&(r=Math.min(r,n.value.length/n.size));if(!Number.isFinite(r))throw new Error("Geometry has no countable attributes");return r}var fn=class extends da{bufferLayout;constructor(e){let r={},n=new Map;for(let[o,a]of Object.entries(e.attributes)){let c=zi(o),l=n.get(c);l&&delete r[l],n.set(c,o),r[o]=a}let i=e.indices,s=i instanceof Uint8Array?new Uint16Array(i):i&&!ArrayBuffer.isView(i)&&i.value instanceof Uint8Array?{...i,value:new Uint16Array(i.value)}:i;super({...e,attributes:r,indices:s});for(let[o,a]of Object.entries(r))!ArrayBuffer.isView(a)&&Object.isExtensible(a)&&o!=="indices"&&(Object.assign(a,this.attributes[o]),this.attributes[o]=a);this.bufferLayout=e.bufferLayout||Jd(this.attributes)}};function zi(t){switch(t){case"POSITION":return"positions";case"NORMAL":return"normals";case"TEXCOORD_0":return"texCoords";case"TEXCOORD_1":return"texCoords1";case"COLOR_0":return"colors";default:return t}}function Jd(t){let e=[];for(let[r,n]of Object.entries(t)){if(!n)continue;let{value:i,size:s,normalized:o}=n;if(s===void 0)throw new Error(`Attribute ${r} is missing a size`);e.push({name:zi(r),format:xr.getVertexFormatFromAttribute(i,s,o)})}return e}function pa(t,e={}){let r=e.bufferName||"geometry";if(QM(t,r))return t;let n=e.minAttributeAlignment||4,i=eI(t,e.attributes),s=[],o=0,a=1/0;for(let[u,f]of i){if(!f)continue;if(f.constant)throw new Error(`Attribute ${u} is constant`);let{value:h,size:d,normalized:p}=f;if(!ArrayBuffer.isView(h))throw new Error(`Attribute ${u} is missing typed array data`);if(d===void 0)throw new Error(`Attribute ${u} is missing a size`);let m=xr.getVertexFormatFromAttribute(h,d,p),g=xr.getVertexFormatInfo(m);o=Iy(o,n),s.push({sourceName:u,attributeName:zi(u),value:h,size:d,format:m,byteOffset:o,byteLength:g.byteLength}),o+=g.byteLength;let b=h.length/d;if(!Number.isInteger(b))throw new Error(`Attribute ${u} length is not divisible by size`);a=Math.min(a,b)}if(s.length===0||!Number.isFinite(a))throw new Error(`Geometry ${t.id} has no interleavable attributes`);let c=Iy(o,n),l=new ArrayBuffer(a*c);for(let u of s)tI(l,a,c,u);return new fn({id:t.id,topology:t.topology||"triangle-list",vertexCount:t.vertexCount,indices:t.indices,attributes:{[r]:{value:new Uint8Array(l),size:c,byteStride:c}},bufferLayout:[{name:r,stepMode:"vertex",byteStride:c,attributes:s.map(u=>({attribute:u.attributeName,format:u.format,byteOffset:u.byteOffset}))}]})}function QM(t,e){if(t.bufferLayout?.length!==1)return!1;let r=t.bufferLayout[0];return r.name===e&&!!r.attributes?.length&&!!t.attributes[e]}function eI(t,e){let r=new Map,n=e||Object.keys(t.attributes);for(let i of n){let s=t.attributes[i];s&&r.set(zi(i),[i,s])}return Array.from(r.values())}function tI(t,e,r,n){let i=n.value.constructor,s=i.BYTES_PER_ELEMENT;if(n.byteOffset%s!==0||r%s!==0)throw new Error(`Attribute ${n.sourceName} is not aligned to its component type`);let o=new i(t),a=n.value,c=n.byteOffset/s,l=r/s;for(let u=0;u<e;u++){let f=u*n.size,h=u*l+c;for(let d=0;d<n.size;d++)o[h+d]=a[f+d]}}function Iy(t,e){return Math.ceil(t/e)*e}function zs(t){let e=t.value;if(e instanceof Float32Array)return e;let r=new Float32Array(e.length),n=Ay(e),i=e instanceof Int8Array||e instanceof Int16Array||e instanceof Int32Array;for(let s=0;s<e.length;s++){let o=Number(e[s]);r[s]=t.normalized&&n?i?Math.max(o/n,-1):o/n:o}return r}function Qd(t,e,r){let n={};for(let i of["POSITION","NORMAL","TANGENT"]){let s=t[i];if(!s)continue;let o=new Float32Array(s),a=i==="TANGENT"?4:3,c=Math.floor(s.length/a);for(let l=0;l<Math.min(e.length,r.length);l++){let u=r[l],f=e[l][i];if(!u||!f)continue;let h=i==="TANGENT"&&f.length===c*4?4:3;for(let d=0;d<c;d++){let p=d*a,m=d*h;for(let g=0;g<3;g++)o[p+g]+=(f[m+g]||0)*u}}i!=="POSITION"&&nI(o,a),n[i]=o}return n}function Gl(t,e,r,n){let i={};for(let f of["POSITION","NORMAL","TANGENT"]){let h=e.attributes[f];h&&(i[f]=zs(h))}let s=Qd(i,r,n),o={};for(let[f,h]of Object.entries(e.attributes))h&&(o[f]=h);for(let f of["POSITION","NORMAL","TANGENT"]){let h=s[f],d=o[f];h&&d&&(o[f]={...d,value:rI(d,h)})}let a=new fn({id:e.id,topology:e.topology||"triangle-list",vertexCount:e.vertexCount,indices:e.indices,attributes:o,bufferLayout:e.bufferLayout}),l=pa(a).attributes.geometry?.value,u=t._gpuGeometry?.attributes.geometry||t.bufferAttributes.geometry;if(l&&u){u.write(l);return}for(let f of["POSITION","NORMAL","TANGENT"]){let h=s[f];if(h){let d=f==="POSITION"?"positions":f==="NORMAL"?"normals":"TANGENT";t.bufferAttributes[d]?.write(h)}}}function rI(t,e){if(t.value instanceof Float32Array)return e;let r=t.value.slice(),n=Ay(r),i=r instanceof Int8Array||r instanceof Int16Array||r instanceof Int32Array;for(let s=0;s<e.length;s++){let o=e[s];r[s]=t.normalized&&n?Math.round(Math.max(i?-1:0,Math.min(1,o))*n):o}return r}function Ay(t){return t instanceof Int8Array?127:t instanceof Uint8Array||t instanceof Uint8ClampedArray?255:t instanceof Int16Array?32767:t instanceof Uint16Array?65535:t instanceof Int32Array?2147483647:t instanceof Uint32Array?4294967295:0}function nI(t,e){for(let r=0;r<t.length;r+=e){let n=Math.hypot(t[r],t[r+1],t[r+2]);n>0&&(t[r]/=n,t[r+1]/=n,t[r+2]/=n)}}function ji(t,e){t.userData.morphWeights=[...e];let r=t.userData.morphMeshes||[];for(let n of r)n.preorderTraversal(i=>{if(!(i instanceof ot))return;let s=i.userData.morphTargets;if(!s)return;let o=i.userData.morphWeightTransport;if(o){iI(o,e),i.userData.morphWeights=[...e];return}Gl(i.model,s.geometry,s.targets,e),i.userData.morphWeights=[...e]})}function iI(t,e){t.values.fill(0),t.values.set(e.slice(0,t.values.length)),t.data instanceof le?t.data.write(t.values):t.data.writeData(t.values,{width:t.packedTargetCount,height:1})}function js(t,e,r={}){return{id:r.id,...e==="translation"||e==="rotation"||e==="scale"||e==="weights"?{poseTarget:{node:t,property:e}}:{},getValue:()=>{switch(e){case"translation":return Array.from(t.position);case"rotation":return Array.from(t.rotation);case"scale":return Array.from(t.scale);case"weights":return Array.from(t.userData.morphWeights??[]);case"visibility":return[t.display?1:0];case"selectable":return[t.selectable?1:0];case"hoverable":return[t.hoverable?1:0]}},setValue:n=>{switch(e){case"translation":t.setPosition(n).updateMatrix();break;case"rotation":t.setRotation(n).updateMatrix();break;case"scale":t.setScale(n).updateMatrix();break;case"weights":ji(t,n);break;case"selectable":t.setProps({selectable:n[0]!==0});break;case"hoverable":t.setProps({hoverable:n[0]!==0});break;case"visibility":t.setProps({display:n[0]!==0}),r.onVisibilityChange?.();break}}}}function ma(t){let{joints:e,meshNode:r,worldMatrices:n,inverseBindMatrices:i,target:s}=t,o=e.length,a=s&&s.length===o*16?s:new Float32Array(o*16),c=r?n.get(r)||r.matrix:void 0,l=c?new z(c).invert():null;for(let u=0;u<o;u++){let f=e[u],h=n.get(f)||f.matrix,d=l?new z(l).multiplyRight(h):new z(h),p=u*16;if(i&&i.length>=p+16){let m=new z;for(let g=0;g<16;g++)m[g]=i[p+g];d.multiplyRight(m)}a.set(d,p)}return a}var ga=class extends He{layout;animationJointCount;morphTargetCount;animationFrames;animationFrameValues;animationFrameStride;animationParameters;animationParameterBuffer;animationBlend;animationBlendBuffer;constructor(e,r,n,i,s=1,o="scenegraph-animation"){super(),this.layout=r,this.animationJointCount=n,this.morphTargetCount=i,this.animationFrameStride=ha(n,i),this.animationFrameValues=new Float32Array(r.frameCount*this.animationFrameStride*4),this.animationParameters=new Float32Array(s*4),this.animationBlend=new Float32Array(s*4);try{this.animationFrames=this.adopt(zl(e,`${o}-frames`,this.animationFrameValues,this.animationFrameStride,r.frameCount)),this.animationParameterBuffer=this.adopt(e.createBuffer({id:`${o}-instanceAnimationFrames`,data:this.animationParameters,usage:le.VERTEX|le.COPY_DST})),this.animationBlendBuffer=this.adopt(e.createBuffer({id:`${o}-instanceAnimationBlend`,data:this.animationBlend,usage:le.VERTEX|le.COPY_DST}))}catch(a){throw this.destroy(),a}}get defines(){return{HAS_GPU_CROWD_ANIMATION:!0,CROWD_ANIMATION_FRAME_STRIDE:this.animationFrameStride}}get bindings(){return{gpuAnimationFrames:this.animationFrames}}get attributes(){return{instanceAnimationFrames:this.animationParameterBuffer,instanceAnimationBlend:this.animationBlendBuffer}}get bufferLayout(){return[{name:"instanceAnimationFrames",format:"float32x4",stepMode:"instance"},{name:"instanceAnimationBlend",format:"float32x4",stepMode:"instance"}]}upload(){this.animationFrames instanceof le?this.animationFrames.write(this.animationFrameValues):this.animationFrames.writeData(this.animationFrameValues,{width:this.animationFrameStride,height:this.layout.frameCount})}};function zl(t,e,r,n,i){if(t.type==="webgpu")return t.createBuffer({id:e,data:r,usage:le.STORAGE|le.COPY_DST});let s=t.createTexture({id:e,format:"rgba32float",width:n,height:i,usage:Re.SAMPLE|Re.COPY_DST,sampler:{minFilter:"nearest",magFilter:"nearest",mipmapFilter:"nearest"}});try{return s.writeData(r,{width:n,height:i}),s}catch(o){throw s.destroy(),o}}function ep(t){return new Fn({name:t.name,duration:t.duration,tracks:t.tracks.filter(e=>!e.binding.poseTarget)})}function tp({scenes:t,clips:e,layout:r,targets:n,skins:i=[]}){let s=new Map,o=h=>{let d=s.get(h);if(d)return d;let p=new Ee({id:h.id});s.set(h,p),Ty(h,p);for(let m of h.children)m instanceof Ee&&p.add(o(m));return p},a=t.map(o),c=Ey(a),l=n.map(({node:h,resources:d,relativeToBindPose:p})=>{let m=s.get(h);O(m&&d.layout===r);let g=i.find(v=>v.node===h);O(!g||!d.animationJointCount||g.joints.length<=d.animationJointCount);let b=g?.joints.map(o);return{pose:m,resources:d,inverseBind:p?new z(c.get(m)).invert():null,joints:b,inverseBindMatrices:g?.inverseBindMatrices}});try{let h=new un,d=new Map;for(let p of r.clips){h.stopAllAction();for(let[v,y]of s)Ty(v,y);let m=e.find(v=>v.name===p.name);O(m);let g=m.tracks.flatMap(v=>{let y=v.binding.poseTarget,x=y&&s.get(y.node);if(!x||!y)return[];let _=d.get(v.binding);return _||(_=js(x,y.property,{id:v.binding.id}),d.set(v.binding,_)),[new kr({...v,binding:_})]}),b=h.clipAction(new Fn({name:p.name,duration:p.duration,tracks:g})).setLoop("once",1).play();for(let v=0;v<p.frameCount;v++){b.setTime(Math.min(v/r.sampleRate,p.duration)),h.update(0);let y=Ey(a);for(let{pose:x,resources:_,inverseBind:w,joints:E,inverseBindMatrices:L}of l){let R=(p.frameOffset+v)*_.animationFrameStride*4,N=_.animationFrameValues,P=y.get(x);N.set(w?new z(w).multiplyRight(P):P,R),E&&_.animationJointCount&&ma({joints:E,meshNode:x,worldMatrices:y,inverseBindMatrices:L,target:N.subarray(R+16,R+16+E.length*16)});let F=x.userData.morphWeights,k=R+16+_.animationJointCount*16;for(let U=0;U<_.morphTargetCount;U++)N[k+U*4]=F?.[U]??0}}}for(let{resources:p}of n)p.upload()}finally{for(let h of s.values())h.destroy()}let u=n.map(h=>h.resources),f=new Map(r.clips.map(h=>[h.name,h]));return h=>sI(h,r,f,u)}function sI(t,e,r,n){let i=t.getAnimations().filter(h=>h.action.shouldApply&&h.action.weight>0);O(i.length<=2);let s=i.find(h=>h.name===t.activeClip)||i[0],o=s&&r.get(s.name)||e.clips[0],a=i.find(h=>h!==s),c=a&&r.get(a.name),l=Xd(o,s?.action.time||0,e.sampleRate),u=c&&a?Xd(c,a.action.time,e.sampleRate):[0,0,0],f=(s?.action.weight||0)+(a?.action.weight||0);for(let h of n)h.animationParameters.set([...l,s?.action.weight||1]),h.animationBlend.set([...u,c&&a&&f>0?a.action.weight/f:0]),h.animationParameterBuffer.write(h.animationParameters),h.animationBlendBuffer.write(h.animationBlend)}function Ty(t,e){e.setProps({position:Array.from(t.position),rotation:Array.from(t.rotation),scale:Array.from(t.scale),matrix:Array.from(t.matrix)}),e.userData.morphWeights=t.userData.morphWeights}function Ey(t){let e=new Map;for(let r of t)r.preorderTraversal((n,{worldMatrix:i})=>{n instanceof Ee&&e.set(n,i)});return e}var cr="(?:var<\\s*(uniform|storage(?:\\s*,\\s*[A-Za-z_][A-Za-z0-9_]*)?)\\s*>|var)\\s+([A-Za-z_][A-Za-z0-9_]*)";var Hs=[new RegExp(`@binding\\(\\s*(auto|\\d+)\\s*\\)\\s*@group\\(\\s*(\\d+)\\s*\\)\\s*${cr}`,"g"),new RegExp(`@group\\(\\s*(\\d+)\\s*\\)\\s*@binding\\(\\s*(auto|\\d+)\\s*\\)\\s*${cr}`,"g")],jl=[new RegExp(`@binding\\(\\s*(auto|\\d+)\\s*\\)\\s*@group\\(\\s*(\\d+)\\s*\\)\\s*${cr}`,"g"),new RegExp(`@group\\(\\s*(\\d+)\\s*\\)\\s*@binding\\(\\s*(auto|\\d+)\\s*\\)\\s*${cr}`,"g")],Cy=[new RegExp(`@binding\\(\\s*(\\d+)\\s*\\)\\s*@group\\(\\s*(\\d+)\\s*\\)\\s*${cr}`,"g"),new RegExp(`@group\\(\\s*(\\d+)\\s*\\)\\s*@binding\\(\\s*(\\d+)\\s*\\)\\s*${cr}`,"g")],oI=[new RegExp(`@binding\\(\\s*(auto)\\s*\\)\\s*@group\\(\\s*(\\d+)\\s*\\)\\s*${cr}`,"g"),new RegExp(`@group\\(\\s*(\\d+)\\s*\\)\\s*@binding\\(\\s*(auto)\\s*\\)\\s*${cr}`,"g"),new RegExp(`@binding\\(\\s*(auto)\\s*\\)\\s*@group\\(\\s*(\\d+)\\s*\\)(?:[\\s\\n\\r]*@[A-Za-z_][^\\n\\r]*)*[\\s\\n\\r]*${cr}`,"g"),new RegExp(`@group\\(\\s*(\\d+)\\s*\\)\\s*@binding\\(\\s*(auto)\\s*\\)(?:[\\s\\n\\r]*@[A-Za-z_][^\\n\\r]*)*[\\s\\n\\r]*${cr}`,"g")];function Mr(t){let e=t.split(""),r=0,n=0,i=!1,s=!1,o=!1;for(;r<t.length;){let a=t[r],c=t[r+1];if(s){o?o=!1:a==="\\"?o=!0:a==='"'&&(s=!1),r++;continue}if(i){a===`
`||a==="\r"?i=!1:e[r]=" ",r++;continue}if(n>0){if(a==="/"&&c==="*"){e[r]=" ",e[r+1]=" ",n++,r+=2;continue}if(a==="*"&&c==="/"){e[r]=" ",e[r+1]=" ",n--,r+=2;continue}a!==`
`&&a!=="\r"&&(e[r]=" "),r++;continue}if(a==='"'){s=!0,r++;continue}if(a==="/"&&c==="/"){e[r]=" ",e[r+1]=" ",i=!0,r+=2;continue}if(a==="/"&&c==="*"){e[r]=" ",e[r+1]=" ",n=1,r+=2;continue}r++}return e.join("")}function Hi(t,e){let r=Mr(t),n=[];for(let i of e){i.lastIndex=0;let s;for(s=i.exec(r);s;){let o=i===e[0],a=s.index,c=s[0].length;n.push({match:t.slice(a,a+c),index:a,length:c,bindingToken:s[o?1:2],groupToken:s[o?2:1],accessDeclaration:s[3]?.trim(),name:s[4]}),s=i.exec(r)}}return n.sort((i,s)=>i.index-s.index)}function rp(t,e,r){let n=Hi(t,e);if(!n.length)return t;let i="",s=0;for(let o of n)i+=t.slice(s,o.index),i+=r(o),s=o.index+o.length;return i+=t.slice(s),i}function np(t){return/@binding\(\s*auto\s*\)/.test(Mr(t))}function Ly(t,e){return Hi(t,e===Hs||e===jl?oI:e).find(n=>n.bindingToken==="auto")}function Ry(t,e={}){let r=By(t),n=aI(r);if(!n)return null;let i=cI(r,n);if(!i)return null;let s=uI(r,n,i);if(!s)return null;if(e.scanVertexAttributes===!1)return{attributes:[],bindings:s};let o=lI(r,n);if(!o)return null;let a=mI(r,n,i,o,e.vertexEntryPoint);return a?{attributes:a,bindings:s}:null}function By(t){let e=Mr(t),r=/[A-Za-z_][A-Za-z0-9_]*|(?:0[xX][0-9A-Fa-f]+|\d+)|[@(){}<>\[\]:,;=]/g,n=[],i=r.exec(e);for(;i;)n.push({value:i[0],index:i.index}),i=r.exec(e);return n}function aI(t){let e=[],r=0;for(let n of t){if(n.value==="}"&&r===0)return null;e.push(r),n.value==="{"?r++:n.value==="}"&&r--}return r===0?e:null}function cI(t,e){let r=new Map;for(let n=0;n<t.length;n++){if(e[n]!==0||t[n].value!=="alias")continue;let i=t[n+1]?.value;if(!ya(i)||t[n+2]?.value!=="="||r.has(i))return null;let s=Dy(t,e,n+3,";");if(s<0||s===n+3)return null;r.set(i,Hl(t.slice(n+3,s))),n=s}return r}function lI(t,e){let r=new Map;for(let n=0;n<t.length;n++){if(e[n]!==0||t[n].value!=="struct")continue;let i=t[n+1]?.value,s=n+2;if(!ya(i)||r.has(i)||t[s]?.value!=="{")return null;let o=ap(t,s,"{","}");if(o<0)return null;r.set(i,t.slice(s+1,o)),n=o}return r}function uI(t,e,r){let n=[],i=new Set,s=new Set;for(let o=0;o<t.length;o++){if(e[o]!==0||t[o].value!=="var")continue;let a=Py(t,e,o),c=t.slice(a,o),l=ip(c,"group"),u=ip(c,"binding");if(l===null||u===null||l===void 0!=(u===void 0))return null;if(l===void 0||u===void 0)continue;let f=o+1,h=[];if(t[f]?.value==="<"){let v=ap(t,f,"<",">");if(v<0)return null;let y=$l(t.slice(f+1,v),",");if(!y)return null;h=y.map(Hl),f=v+1}let d=t[f]?.value;if(!ya(d)||t[f+1]?.value!==":")return null;let p=Dy(t,e,f+2,";");if(p<0||p===f+2)return null;let m=op(Hl(t.slice(f+2,p)),r);if(!m)return null;let g=fI({name:d,group:l,location:u,addressSpace:h,resourceType:m}),b=`${l}:${u}`;if(!g||i.has(b)||s.has(d))return null;n.push(g),i.add(b),s.add(d),o=p}return pI(n),n.sort((o,a)=>o.group-a.group||o.location-a.location||o.name.localeCompare(a.name))}function fI(t){let{name:e,group:r,location:n,addressSpace:i,resourceType:s}=t,o={name:e,group:r,location:n};if(i[0]==="uniform"&&i.length===1)return{...o,type:"uniform"};if(i[0]==="storage"&&i.length<=2){let a=i[1]||"read";return a==="read"?{...o,type:"read-only-storage"}:a==="read_write"?{...o,type:"storage"}:null}return i.length>0?null:s==="sampler"||s==="sampler_comparison"?{...o,type:"sampler",...s==="sampler_comparison"?{samplerType:"comparison"}:{}}:s==="texture_external"?{...o,type:"external-texture"}:hI(o,s)||dI(o,s)}function hI(t,e){let r=/^texture_storage_(1d|2d|2d_array|3d)<([A-Za-z0-9_]+),(read|write|read_write)>$/.exec(e);if(!r)return null;let n={read:"read-only",write:"write-only",read_write:"read-write"}[r[3]];return{...t,type:"storage",format:r[2],access:n,viewDimension:sp(r[1])}}function dI(t,e){let r=/^texture_(multisampled_)?(1d|2d|2d_array|cube|cube_array|3d)<(f32|i32|u32)>$/.exec(e);if(r){if(r[1]&&r[2]!=="2d")return null;let i={f32:"float",i32:"sint",u32:"uint"}[r[3]];return{...t,type:"texture",viewDimension:sp(r[2]),sampleType:i,multisampled:!!r[1]}}let n=/^texture_depth_(multisampled_)?(2d|2d_array|cube|cube_array)$/.exec(e);return!n||n[1]&&n[2]!=="2d"?null:{...t,type:"texture",viewDimension:sp(n[2]),sampleType:"depth",multisampled:!!n[1]}}function pI(t){for(let e of t){if(e.type!=="sampler"||e.samplerType||!e.name.endsWith("Sampler"))continue;let r=e.name.slice(0,-7);t.find(i=>i.type==="texture"&&i.name===r&&i.group===e.group)?.sampleType==="depth"&&(e.samplerType="non-filtering")}}function mI(t,e,r,n,i){let s=gI(t,e);if(!s)return null;let o=s.filter(d=>d.vertex),a=i?o.find(d=>d.name===i):o.length===1?o[0]:void 0;if(!a)return o.length===0&&!i?[]:null;let c=$l(a.parameters,",");if(!c)return null;let l=[],u=new Set,f=new Set,h=new Set;for(let d of c)if(d.length>0&&!Fy({declaration:d,aliases:r,structures:n,attributes:l,attributeLocations:u,attributeNames:f,visitedStructures:h}))return null;return l.sort((d,p)=>d.location-p.location||d.name.localeCompare(p.name))}function gI(t,e){let r=[],n=new Set;for(let i=0;i<t.length;i++){if(e[i]!==0||t[i].value!=="fn")continue;let s=t[i+1]?.value,o=i+2;if(!ya(s)||n.has(s)||t[o]?.value!=="(")return null;let a=ap(t,o,"(",")");if(a<0)return null;let c=Py(t,e,i);r.push({name:s,vertex:Ny(t.slice(c,i),"vertex"),parameters:t.slice(o+1,a)}),n.add(s),i=a}return r}function Fy(t){let{declaration:e,aliases:r,structures:n,attributes:i,attributeLocations:s,attributeNames:o,visitedStructures:a}=t,c=vI(e,":");if(c<1||c===e.length-1)return!1;let l=_I(e.slice(0,c)),u=ip(e.slice(0,c),"location"),f=Ny(e.slice(0,c),"builtin"),h=op(Hl(e.slice(c+1)),r);if(!l||u===null||!h||u!==void 0&&f)return!1;if(u!==void 0){let m=bI(h);return!m||s.has(u)||o.has(l)?!1:(i.push({name:l,location:u,type:m}),s.add(u),o.add(l),!0)}if(f)return!0;let d=n.get(h);if(!d||a.has(h))return!1;let p=$l(d,",");if(!p)return!1;a.add(h);for(let m of p)if(m.length>0&&!Fy({...t,declaration:m}))return!1;return a.delete(h),!0}function op(t,e,r=new Set){let n=By(t),i="";for(let s of n){let o=e.get(s.value);if(!o){i+=yI(s.value);continue}if(r.has(s.value))return null;let a=new Set(r);a.add(s.value);let c=op(o,e,a);if(!c)return null;i+=c}return i}function yI(t){let e=/^(vec[234]|mat[234]x[234])([fiuh])$/.exec(t);if(!e)return t;let r={f:"f32",i:"i32",u:"u32",h:"f16"}[e[2]];return`${e[1]}<${r}>`}function bI(t){return/^(?:i32|u32|f32|f16|vec[234]<(?:i32|u32|f32|f16)>)$/.test(t)?t:null}function ip(t,e){let r;for(let n=0;n<t.length;n++)if(!(t[n].value!=="@"||t[n+1]?.value!==e)){if(r!==void 0||t[n+2]?.value!=="("||!/^\d+$/.test(t[n+3]?.value||"")||t[n+4]?.value!==")")return null;r=Number(t[n+3].value)}return r}function Ny(t,e){return t.some((r,n)=>r.value==="@"&&t[n+1]?.value===e)}function sp(t){return t.replace("_","-")}function ap(t,e,r,n){let i=0;for(let s=e;s<t.length;s++)if(t[s].value===r)i++;else if(t[s].value===n&&--i===0)return s;return-1}function $l(t,e){let r=[],n=0,i={"(":0,"<":0,"[":0,"{":0},s=Object.keys(i),o={")":"(",">":"<","]":"[","}":"{"};for(let a=0;a<t.length;a++){let c=t[a].value;if(c===e&&s.every(l=>i[l]===0)){r.push(t.slice(n,a)),n=a+1;continue}if(c in i)i[c]++;else if(c in o){let l=o[c];if(i[l]--,i[l]<0)return null}}return s.every(a=>i[a]===0)?(r.push(t.slice(n)),r):null}function vI(t,e){let r=$l(t,e);return r&&r.length===2?r[0].length:-1}function Dy(t,e,r,n){for(let i=r;i<t.length;i++)if(e[i]===0&&t[i].value===n)return i;return-1}function Py(t,e,r){for(let n=r-1;n>=0;n--)if(t[n].value===";"&&e[n]===0||t[n].value==="}"&&e[n]===1)return n+1;return 0}function _I(t){for(let e=t.length-1;e>=0;e--)if(ya(t[e].value))return t[e].value;return null}function Hl(t){return t.map(e=>e.value).join("")}function ya(t){return!!(t&&/^[A-Za-z_][A-Za-z0-9_]*$/.test(t))}function Bt(t,e){if(!t){let r=new Error(e||"shaders: assertion failed.");throw Error.captureStackTrace?.(r,Bt),r}}var cp={number:{type:"number",validate(t,e){return Number.isFinite(t)&&typeof e=="object"&&(e.max===void 0||t<=e.max)&&(e.min===void 0||t>=e.min)}},array:{type:"array",validate(t,e){return Array.isArray(t)||ArrayBuffer.isView(t)}}};function Uy(t){let e={};for(let[r,n]of Object.entries(t))e[r]=xI(n);return e}function xI(t){let e=Oy(t);if(e!=="object")return{value:t,...cp[e],type:e};if(typeof t=="object")return t?t.type!==void 0?{...t,...cp[t.type],type:t.type}:t.value===void 0?{type:"object",value:t}:(e=Oy(t.value),{...t,...cp[e],type:e}):{type:"object",value:null};throw new Error("props")}function Oy(t){return Array.isArray(t)||ArrayBuffer.isView(t)?"array":typeof t}function ba(t){t.map(e=>SI(e))}function SI(t){if(t.instance)return;ba(t.dependencies||[]);let{propTypes:e={},deprecations:r=[]}=t,n={parsedDeprecations:wI(r),normalizedInjections:{vertex:{},fragment:{}}};e&&(n.propValidators=Uy(e)),t.instance=n;let i={};e&&(i=Object.entries(e).reduce((s,[o,a])=>{let c=a?.value;return c&&(s[o]=c),s},{})),t.defaultUniforms={...t.defaultUniforms,...i}}function Wl(t,e,r){t.deprecations?.forEach(n=>{n.regex?.test(e)&&(n.deprecated?r.deprecated(n.old,n.new)():r.removed(n.old,n.new)())})}function wI(t){return t.forEach(e=>{e.type==="function"?e.regex=new RegExp(`\\b${e.old}\\(`):e.regex=new RegExp(`${e.type} ${e.old};`)}),t}function Ir(t){let e=new Set,r=new Set,n=[],i=new Map;function s(c){let l=i.get(c.name);if(l&&l!==c)throw new Error(`Shader module name collision: Multiple different module objects share the name "${c.name}". Each module object must have a unique name.`);i.set(c.name,c)}function o(c,l){if(r.has(c)){let f=[...l,c.name].join(" -> ");throw new Error(`Shader module dependency cycle detected: ${f}`)}if(e.has(c))return;s(c),r.add(c);let u=[...l,c.name];if(c.dependencies)for(let f of c.dependencies)o(f,u);r.delete(c),e.add(c),n.push(c)}for(let c of t)o(c,[]);let a=new Set;for(let c of n)c.implements!==void 0&&(Bt(!a.has(c.implements)),a.add(c.implements));return ba(n),n}var Vy=`#ifdef MODULE_LOGDEPTH
  logdepth_adjustPosition(gl_Position);
#endif
`,ky=`#ifdef MODULE_MATERIAL
  fragColor = material_filterColor(fragColor);
#endif

#ifdef MODULE_LIGHTING
  fragColor = lighting_filterColor(fragColor);
#endif

#ifdef MODULE_FOG
  fragColor = fog_filterColor(fragColor);
#endif

#ifdef MODULE_PICKING
  fragColor = picking_filterHighlightColor(fragColor);
  fragColor = picking_filterPickingColor(fragColor);
#endif

#ifdef MODULE_LOGDEPTH
  logdepth_setFragDepth();
#endif
`;var MI={vertex:Vy,fragment:ky},Gy=/void\s+main\s*\([^)]*\)\s*\{\n?/,zy=/}\n?[^{}]*$/,lp=[],va="__LUMA_INJECT_DECLARATIONS__";function $s(t,e,r){let n={};for(let i of t){let s=i[e];if(s===void 0)continue;if(i.stage!=="vertex"&&i.stage!=="fragment"||i.target.includes(":"))throw new Error("Shader injection targets require an explicit stage and unqualified target");let o=`${i.stage==="vertex"?"vs":"fs"}:${i.target}`;if(!/^(vs|fs):(?:#(?:decl|main-start|main-end)|[A-Za-z_][A-Za-z0-9_]*)$/.test(o))throw new Error(`Shader injection target "${o}" must be a named shader injection target`);n[o]||=[],n[o].push({injection:s,order:i.order??0,...r?{pluginName:r}:{}})}return n}function Ws(t,e,r,n=!1,i="glsl",s={}){let o=e==="vertex";for(let a in r){let c=r[a];c.sort((u,f)=>u.order-f.order),lp.length=c.length;for(let u=0,f=c.length;u<f;++u)lp[u]=c[u].injection;let l=`${lp.join(`
`)}
`;switch(a){case"vs:#decl":(i==="wgsl"||o)&&(t=t.replace(va,l));break;case"vs:#main-start":(i==="wgsl"||o)&&(t=i==="wgsl"?ql(t,"vertex",l,"start",s.vertex):t.replace(Gy,u=>u+l));break;case"vs:#main-end":(i==="wgsl"||o)&&(t=i==="wgsl"?ql(t,"vertex",l,"end",s.vertex):t.replace(zy,u=>l+u));break;case"fs:#decl":(i==="wgsl"||!o)&&(t=t.replace(va,l));break;case"fs:#main-start":(i==="wgsl"||!o)&&(t=i==="wgsl"?ql(t,"fragment",l,"start",s.fragment):t.replace(Gy,u=>u+l));break;case"fs:#main-end":(i==="wgsl"||!o)&&(t=i==="wgsl"?ql(t,"fragment",l,"end",s.fragment):t.replace(zy,u=>l+u));break;default:t=t.replace(a,u=>u+l)}}return t=t.replace(va,""),n&&(t=t.replace(/\}\s*$/,a=>a+MI[e])),t}function ql(t,e,r,n,i){let s=II(t,e,i);if(!s)return t;if(n==="start"){let o=s.openBraceIndex+1;return`${t.slice(0,o)}
${r}${t.slice(o)}`}return`${t.slice(0,s.closeBraceIndex)}${r}${t.slice(s.closeBraceIndex)}`}function II(t,e,r){let n=e==="vertex"?"@vertex":"@fragment",i=t.indexOf(n);if(i<0)return null;let s=r?t.search(new RegExp(`\\bfn\\s+${AI(r)}\\s*\\(`)):t.indexOf("fn",i);if(s<0)return null;let o=t.indexOf("{",s);if(o<0)return null;let a=0;for(let c=o;c<t.length;c++){let l=t[c];if(l==="{")a++;else if(l==="}"&&(a--,a===0))return{openBraceIndex:o,closeBraceIndex:c}}return null}function AI(t){return t.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}function Kl(t=[],e){let r={modules:[],injectionTargets:[],defines:{},injections:{},vertexInputs:{},interStageVariables:{}};for(let s of t)TI(r,s,e);let{vertexInputs:n,interStageVariables:i}=r;for(let s of Object.keys(i))if(n[s])throw new Error(`ShaderPlugin name "${s}" cannot be both a vertex input and a varying`);return r}function Xl(t=[],e=[],r={}){let n=[...t],i=new Map;for(let s of n){let o=i.get(s.name);o&&o!==s&&r.onConflict?.(s.name,o,s),o||i.set(s.name,s)}for(let s of e){let o=i.get(s.name);o&&o!==s&&r.onConflict?.(s.name,o,s),o||(n.push(s),i.set(s.name,s))}return n}function TI(t,e,r){e.module&&t.modules.push(e.module),e.defines&&Object.assign(t.defines,e.defines);for(let[s,o]of Object.entries(e.vertexInputs||{})){jy(s,"vertex input");let a=t.vertexInputs[s];if(a&&a!==o)throw new Error(`ShaderPlugin vertex input "${s}" has conflicting types "${a}" and "${o}"`);t.vertexInputs[s]=o}for(let[s,o]of Object.entries(e.interStageVariables||{})){jy(s,"varying");let a=EI(s,o),c=t.interStageVariables[s];if(c&&(c.type!==a.type||c.interpolation!==a.interpolation))throw new Error(`ShaderPlugin varying "${s}" has conflicting declarations "${c.type}/${c.interpolation}" and "${a.type}/${a.interpolation}"`);t.interStageVariables[s]=a}for(let s of e.injectionTargets||[]){let o=s[r];if(!o)continue;let a=`${s.stage==="vertex"?"vs":"fs"}:${s.name}`;if(!/^(vs|fs):[A-Za-z_][A-Za-z0-9_]*$/.test(a))throw new Error(`Invalid ShaderPlugin injection target ${a}`);let c=t.injectionTargets.find(u=>u.stage===s.stage&&u.name===s.name),l=c?.[r];if(l&&(l.parameters!==o.parameters||(l.returnType||"void")!==(o.returnType||"void")||l.header!==o.header||l.footer!==o.footer))throw new Error(`Conflicting ShaderPlugin injection target ${a}`);c||t.injectionTargets.push({name:s.name,stage:s.stage,[r]:o})}let n=Array.isArray(e.injections)?e.injections:Object.entries(e.injections||{}).flatMap(([s,o])=>{let a=CI(s,r);if(a===void 0)return[];let[c,...l]=a.split(":");if(c!=="vs"&&c!=="fs")throw new Error(`Invalid ShaderPlugin injection ${s}`);return[{stage:c==="vs"?"vertex":"fragment",target:l.join(":"),[r]:o}]}),i=$s(n,r,e.name);for(let[s,o]of Object.entries(i))t.injections[s]||=[],t.injections[s].push(...o)}function jy(t,e){if(!/^[A-Za-z_][A-Za-z0-9_]*$/.test(t)||t.startsWith("_luma_"))throw new Error(`ShaderPlugin ${e} "${t}" must be a valid non-reserved identifier`)}function EI(t,e){let{primitiveType:r}=ci.getAttributeShaderTypeInfo(e.type),n=r==="i32"||r==="u32",i=e.interpolation||(n?"flat":"smooth");if(n&&i==="smooth")throw new Error(`ShaderPlugin integer varying "${t}" must use flat interpolation`);return{type:e.type,interpolation:i}}function CI(t,e){let r=/^(glsl|wgsl):([\s\S]+)$/.exec(t);return r?r[1]===e?r[2]:void 0:t}var LI=/^(?:uniform\s+)?(?:(?:lowp|mediump|highp)\s+)?[A-Za-z0-9_]+(?:<[^>]+>)?\s+([A-Za-z0-9_]+)(?:\s*\[[^\]]+\])?\s*;/,RI=/((?:layout\s*\([^)]*\)\s*)*)uniform\s+([A-Za-z_][A-Za-z0-9_]*)\s*\{([\s\S]*?)\}\s*([A-Za-z_][A-Za-z0-9_]*)?\s*;/g;function qs(t){return`${t.name}Uniforms`}function up(t,e){let r=e==="wgsl"?t.source:e==="vertex"?t.vs:t.fs;if(!r)return null;let n=qs(t);return BI(r,e==="wgsl"?"wgsl":"glsl",n)}function fp(t,e){let r=Object.keys(t.uniformTypes||{});if(!r.length)return null;let n=up(t,e);return n?{moduleName:t.name,uniformBlockName:qs(t),stage:e,expectedUniformNames:r,actualUniformNames:n,matches:DI(r,n)}:null}function Yl(t,e,r={}){let n=fp(t,e);if(!n||n.matches)return n;let i=PI(n);return r.log?.error?.(i,n)(),r.throwOnError!==!1&&Bt(!1,i),n}function Ks(t){let e=[],r=$y(t);for(let n of r.matchAll(RI)){let i=n[1]?.trim()||null;e.push({blockName:n[2],body:n[3],instanceName:n[4]||null,layoutQualifier:i,hasLayoutQualifier:!!i,isStd140:!!(i&&/\blayout\s*\([^)]*\bstd140\b[^)]*\)/.exec(i))})}return e}function Zl(t,e,r,n){let i=Ks(t).filter(o=>!o.isStd140),s=new Set;for(let o of i){if(s.has(o.blockName))continue;s.add(o.blockName);let a=n?.label?`${n.label} `:"",c=o.hasLayoutQualifier?`declares ${OI(o.layoutQualifier)} instead of layout(std140)`:"does not declare layout(std140)",l=`${a}${e} shader uniform block ${o.blockName} ${c}. luma.gl host-side shader block packing assumes explicit layout(std140) for GLSL uniform blocks. Add \`layout(std140)\` to the block declaration.`;r?.warn?.(l,o)()}return i}function BI(t,e,r){let n=$y(t),i=e==="wgsl"?FI(n,r):NI(n,r);if(!i)return null;let s=[],o=e==="wgsl"?i.split(/;|,(?=\s*[A-Za-z0-9_]+\s*:)/):i.replace(/^\s*#.*$/gm,"").split(";");for(let a of o){let c=a.replace(/\s+/g," ").trim(),l=e==="wgsl"?c.match(/^([A-Za-z0-9_]+)\s*:/):`${c};`.match(LI);l&&s.push(l[1])}return s}function FI(t,e){let r=new RegExp(`\\bstruct\\s+${e}\\b`,"m").exec(t);if(!r)return null;let n=t.indexOf("{",r.index);if(n<0)return null;let i=0;for(let s=n;s<t.length;s++){let o=t[s];if(o==="{"){i++;continue}if(o==="}"&&(i--,i===0))return t.slice(n+1,s)}return null}function NI(t,e){return Ks(t).find(n=>n.blockName===e)?.body||null}function DI(t,e){if(t.length!==e.length)return!1;for(let r=0;r<t.length;r++)if(t[r]!==e[r])return!1;return!0}function PI(t){let{expectedUniformNames:e,actualUniformNames:r}=t,n=e.filter(a=>!r.includes(a)),i=r.filter(a=>!e.includes(a)),s=[`Expected ${e.length} fields, found ${r.length}.`],o=UI(e,r);return o&&s.push(o),n.length&&s.push(`Missing from shader block (${n.length}): ${Hy(n)}.`),i.length&&s.push(`Unexpected in shader block (${i.length}): ${Hy(i)}.`),e.length<=12&&r.length<=12&&(n.length||i.length)&&(s.push(`Expected: ${e.join(", ")}.`),s.push(`Actual: ${r.join(", ")}.`)),`${t.moduleName}: ${t.stage} shader uniform block ${t.uniformBlockName} does not match module.uniformTypes. ${s.join(" ")}`}function $y(t){return t.replace(/\/\*[\s\S]*?\*\//g,"").replace(/\/\/.*$/gm,"")}function OI(t){return t.replace(/\s+/g," ").trim()}function UI(t,e){let r=Math.min(t.length,e.length);for(let n=0;n<r;n++)if(t[n]!==e[n])return`First mismatch at field ${n+1}: expected ${t[n]}, found ${e[n]}.`;return t.length>e.length?`Shader block ends after field ${e.length}; expected next field ${t[e.length]}.`:e.length>t.length?`Shader block has extra field ${e.length}: ${e[t.length]}.`:null}function Hy(t,e=8){if(t.length<=e)return t.join(", ");let r=t.length-e;return`${t.slice(0,e).join(", ")}, ... (${r} more)`}var Wy=[new RegExp(`@binding\\(\\s*(\\d+)\\s*\\)\\s*@group\\(\\s*(\\d+)\\s*\\)\\s*${cr}\\s*:\\s*([^;]+);`,"g"),new RegExp(`@group\\(\\s*(\\d+)\\s*\\)\\s*@binding\\(\\s*(\\d+)\\s*\\)\\s*${cr}\\s*:\\s*([^;]+);`,"g")];function Xy(t,e=[]){let r=Mr(t),n=new Map;for(let s of e)n.set(qy(s.name,s.group,s.location),s.moduleName);let i=[];for(let s of Wy){s.lastIndex=0;let o;for(o=s.exec(r);o;){let a=s===Wy[0],c=Number(o[a?1:2]),l=Number(o[a?2:1]),u=o[3]?.trim(),f=o[4],h=o[5].trim(),d=n.get(qy(f,l,c));i.push(VI({name:f,group:l,binding:c,owner:d?"module":"application",moduleName:d,accessDeclaration:u,resourceType:h})),o=s.exec(r)}}return i.sort((s,o)=>s.group!==o.group?s.group-o.group:s.binding!==o.binding?s.binding-o.binding:s.name.localeCompare(o.name))}function VI(t){let e={name:t.name,group:t.group,binding:t.binding,owner:t.owner,kind:"unknown",moduleName:t.moduleName,resourceType:t.resourceType};if(t.accessDeclaration){let r=t.accessDeclaration.split(",").map(n=>n.trim());if(r[0]==="uniform")return{...e,kind:"uniform",access:"uniform"};if(r[0]==="storage"){let n=r[1]||"read_write";return{...e,kind:n==="read"?"read-only-storage":"storage",access:n}}}return t.resourceType==="sampler"||t.resourceType==="sampler_comparison"?{...e,kind:"sampler",samplerKind:t.resourceType==="sampler_comparison"?"comparison":"filtering"}:t.resourceType.startsWith("texture_storage_")?{...e,kind:"storage-texture",access:GI(t.resourceType),viewDimension:Ky(t.resourceType)}:t.resourceType.startsWith("texture_")?{...e,kind:"texture",viewDimension:Ky(t.resourceType),sampleType:kI(t.resourceType),multisampled:t.resourceType.startsWith("texture_multisampled_")}:e}function qy(t,e,r){return`${e}:${r}:${t}`}function Ky(t){if(t.includes("cube_array"))return"cube-array";if(t.includes("2d_array"))return"2d-array";if(t.includes("cube"))return"cube";if(t.includes("3d"))return"3d";if(t.includes("2d"))return"2d";if(t.includes("1d"))return"1d"}function kI(t){if(t.startsWith("texture_depth_"))return"depth";if(t.includes("<i32>"))return"sint";if(t.includes("<u32>"))return"uint";if(t.includes("<f32>"))return"float"}function GI(t){return/,\s*([A-Za-z_][A-Za-z0-9_]*)\s*>$/.exec(t)?.[1]}function Ql(t,e=""){let r=new Map,n=Object.values(t).flatMap(s=>Object.entries(s).map(([o,a])=>`${o.slice(3)}
${a.signature}
${a.header||""}
${a.footer||""}`)),i=new Set(Mr(`${e}
${n.join(`
`)}`).match(/[_\p{XID_Start}][\p{XID_Continue}]*/gu));for(let s of Object.keys(t.vertex)){let o=s.slice(3);t.fragment[`fs:${o}`]&&r.set(o,{vertex:Jl(`_luma_vertex_target_${o}`,i),fragment:Jl(`_luma_fragment_target_${o}`,i)})}return r}function Yy(t,e,r=Ql(e)){if(!r.size)return t;let n=Mr(t),i=new Map,s=/((?:@\w+(?:\([^)]*\))?\s*)*)\bfn\s+([_\p{XID_Start}][\p{XID_Continue}]*)\s*\(/gu;for(let h=s.exec(n);h;h=s.exec(n)){let d=n.indexOf("{",s.lastIndex),p=d+1,m=1;for(;p<n.length&&m;p++)n[p]==="{"&&m++,n[p]==="}"&&m--;Bt(d>=0&&m===0);let g=h[2],b=h.index+h[0].lastIndexOf(g),v=Array.from(n.slice(d+1,p-1).matchAll(/([_\p{XID_Start}][\p{XID_Continue}]*)\s*\(/gu),y=>y[1]);i.set(g,{name:g,start:h.index,end:p,nameStart:b,bodyStart:d,calls:v,stages:new Set,entryStage:/@vertex\b/.test(h[1])?"vertex":/@fragment\b/.test(h[1])?"fragment":void 0}),s.lastIndex=p}function o(h,d){let p=i.get(h);if(!(!p||p.stages.has(d))){p.stages.add(d);for(let m of p.calls)o(r.get(m)?.[d]||m,d)}}for(let h of i.values())h.entryStage&&o(h.name,h.entryStage);for(let h of["vertex","fragment"])for(let d of Object.keys(e[h])){let p=d.slice(3);o(r.get(p)?.[h]||p,h)}let a=new Set,c=!0;for(;c;){c=!1;for(let h of i.values())!a.has(h.name)&&h.calls.some(d=>r.has(d)||a.has(d))&&(a.add(h.name),c=!0)}let l=new Map,u=new Set(n.match(/[_\p{XID_Start}][\p{XID_Continue}]*/gu));for(let h of a)i.get(h)?.stages.size===2&&l.set(h,{vertex:Jl(`_luma_vertex_helper_${h}`,u),fragment:Jl(`_luma_fragment_helper_${h}`,u)});function f(h,d){let p=r.get(h)?.[d];return p||l.get(h)?.[d]||h}for(let h of[...i.values()].reverse()){if(!a.has(h.name))continue;if(!h.stages.size)throw new Error(`Cannot infer WGSL target stage in ${h.name}`);let d=[],p=h.start;for(let m of h.stages){let g=t.slice(p,h.end),v=[...n.slice(h.bodyStart+1,h.end-1).matchAll(/([_\p{XID_Start}][\p{XID_Continue}]*)\s*\(/gu)];for(let x of v.reverse()){let _=h.bodyStart+1+x.index-p,w=f(x[1],m);g=g.slice(0,_)+w+g.slice(_+x[1].length)}let y=h.nameStart-p;g=g.slice(0,y)+f(h.name,m)+g.slice(y+h.name.length),d.push(g)}t=t.slice(0,p)+d.join(`
`)+t.slice(h.end)}return t}function Jl(t,e){let r=t,n=0;for(;e.has(r);)r=`${t}_${++n}`;return e.add(r),r}var _a=`

${va}
`;function eu(t){return function(r){let n={};for(let i of t){let s=i.getUniforms?.(r,n);Object.assign(n,s)}return n}}function Xs(t,e,r,n){for(let i in t){let s=/^(v|f)s:(#)?([\w-]+)$/.exec(i);if(s){let o=s[2],a=s[3],c=o?a==="decl"?r:n:e;c[i]=c[i]||[],c[i].push(...t[i])}else n[i]=n[i]||[],n[i].push(...t[i])}}function tu(t,e,r){let n;switch(e){case"vertex":n=t.vs||"";break;case"fragment":n=t.fs||"";break;case"wgsl":n=t.source||"";break;default:Bt(!1)}if(!t.name)throw new Error("Shader module must have a name");Yl(t,e,{log:r});let i=t.name.toUpperCase().replace(/[^0-9a-z]/gi,"_"),s=`// ----- MODULE ${t.name} ---------------

`;return e!=="wgsl"&&(s+=`#define MODULE_${i}
`),s+=`${n}
`,s}var $i="([a-zA-Z_][a-zA-Z0-9_]*)",zI=/^\s*\#\s*if\s+(.+?)\s*(?:\/\/.*)?$/,jI=new RegExp(`^\\s*\\#\\s*ifdef\\s*${$i}\\s*$`),HI=new RegExp(`^\\s*\\#\\s*ifndef\\s*${$i}\\s*(?:\\/\\/.*)?$`),$I=/^\s*\#\s*else\s*(?:\/\/.*)?$/,WI=/^\s*\#\s*endif\s*$/,qI=new RegExp(`^\\s*\\#\\s*ifdef\\s*${$i}\\s*(?:\\/\\/.*)?$`),KI=/^\s*\#\s*endif\s*(?:\/\/.*)?$/;function Ys(t,e){let r=t.split(`
`),n=[],i=[],s=!0;for(let o of r){let a=o.match(zI),c=o.match(qI)||o.match(jI),l=o.match(HI),u=o.match($I),f=o.match(KI)||o.match(WI);if(a){let h=XI(a[1],e?.defines||{}),d=s&&h;i.push({parentActive:s,branchTaken:h,active:d}),s=d}else if(c||l){let h=(c||l)?.[1],d=!!e?.defines?.[h],p=c?d:!d,m=s&&p;i.push({parentActive:s,branchTaken:p,active:m}),s=m}else if(u){let h=i[i.length-1];if(!h)throw new Error("Encountered #else without matching #if, #ifdef or #ifndef");h.active=h.parentActive&&!h.branchTaken,h.branchTaken=!0,s=h.active}else f?(i.pop(),s=i.length?i[i.length-1].active:!0):s&&n.push(o)}if(i.length>0)throw new Error("Unterminated conditional block in shader source");return n.join(`
`)}function XI(t,e){let r=t.trim();if(/^[+-]?\d+(?:\.\d+)?$/.test(r))return Number(r)!==0;if(r==="true")return!0;if(r==="false")return!1;let n="(?:[A-Za-z_][A-Za-z0-9_]*|[+-]?\\d+(?:\\.\\d+)?)",i=r.match(new RegExp(`^(${n})\\s*(==|!=|<=|>=|<|>)\\s*(${n})$`));if(i){let l=h=>/^[A-Za-z_]/.test(h)?Number(e[h]??0):Number(h),u=l(i[1]),f=l(i[3]);switch(i[2]){case"==":return u===f;case"!=":return u!==f;case"<=":return u<=f;case">=":return u>=f;case"<":return u<f;case">":return u>f}}let s=r.match(new RegExp(`^!\\s*${$i}$`));if(s)return!e[s[1]];let o=r.match(new RegExp(`^${$i}$`));if(o)return!!e[o[1]];let a=r.match(new RegExp(`^defined\\s*\\(\\s*${$i}\\s*\\)$`));if(a)return e[a[1]]!==void 0;let c=r.match(new RegExp(`^!\\s*defined\\s*\\(\\s*${$i}\\s*\\)$`));if(c)return e[c[1]]===void 0;throw new Error(`Unsupported #if expression "${t}"`)}function Qy(t,e){let r=[];for(let[n,i]of Object.entries(e))YI(t,n),r.push(`in ${ru(i)} ${n};`);return r.join(`
`)}function eb(t,e,r){let n=Object.entries(r);if(n.length===0)return{source:t,declarations:"",initialization:""};let i=ZI(t,e),s=t.slice(i.openParenthesis+1,i.closeParenthesis),o=JI(t,s),a=new Set(o.locations),c=[],l=[],u=[];for(let[m,g]of n){if(o.names.has(m)||tA(t,m))throw new Error(`ShaderPlugin vertex input "${m}" conflicts with an existing WGSL shader input or variable`);let b=rA(a);a.add(b);let v=`_luma_${m}`;c.push(`@location(${b}) ${v}: ${g}`),l.push(`var<private> ${m}: ${g};`),u.push(`${m} = ${v};`)}let f=s.trim()?`,
  `:`
  `,h=s.trim()?"":`
`,d=`${s}${f}${c.join(`,
  `)}${h}`;return{source:t.slice(0,i.openParenthesis+1)+d+t.slice(i.closeParenthesis),declarations:l.join(`
`),initialization:u.join(`
`)}}function ru(t){let{primitiveType:e,components:r}=ci.getAttributeShaderTypeInfo(t),n=e==="i32"?"int":e==="u32"?"uint":"float";return r===1?n:`${n==="int"?"i":n==="uint"?"u":""}vec${r}`}function YI(t,e){let r=nu(e);if(new RegExp(`\\b(?:in|attribute)\\s+(?:(?:lowp|mediump|highp)\\s+)?[A-Za-z_][A-Za-z0-9_]*\\s+${r}\\s*(?:\\[|;)`).test(t))throw new Error(`ShaderPlugin vertex input "${e}" conflicts with an existing GLSL input`)}function ZI(t,e){let n=new RegExp(`\\bfn\\s+${nu(e)}\\s*\\(`,"g").exec(t);if(!n)throw new Error(`ShaderPlugin vertex inputs require WGSL vertex entry point "${e}"`);let i=t.indexOf("(",n.index),s=tb(t,i,"(",")");if(s<0)throw new Error(`Unable to parse WGSL vertex entry point "${e}" parameters`);return{openParenthesis:i,closeParenthesis:s}}function JI(t,e){let r=Zy(e),n=new Set(Jy(e)),i=QI(e);for(let s of i){let o=eA(t,s);if(o!==null){r.push(...Zy(o));for(let a of Jy(o))n.add(a)}}return{locations:r,names:n}}function Zy(t){let e=[],r=/@location\s*\(\s*(\d+)\s*\)/g,n=r.exec(t);for(;n;)e.push(Number(n[1])),n=r.exec(t);return e}function Jy(t){let e=[],r=/(?:^|,)\s*(?:@[A-Za-z_][\w]*(?:\([^)]*\))?\s*)*([A-Za-z_][\w]*)\s*:/gm,n=r.exec(t);for(;n;)e.push(n[1]),n=r.exec(t);return e}function QI(t){let e=[],r=/:\s*([A-Za-z_][\w]*)\b/g,n=r.exec(t);for(;n;)e.push(n[1]),n=r.exec(t);return e}function eA(t,e){let n=new RegExp(`\\bstruct\\s+${nu(e)}\\s*\\{`,"g").exec(t);if(!n)return null;let i=t.indexOf("{",n.index),s=tb(t,i,"{","}");return s<0?null:t.slice(i+1,s)}function tA(t,e){let r=nu(e),n=new RegExp(`\\b(?:var(?:<[^>]+>)?|let|const)\\s+${r}\\b`,"g"),i=n.exec(t);for(;i;){if(nA(t,i.index)===0)return!0;i=n.exec(t)}return!1}function rA(t){let e=0;for(;t.has(e);)e++;return e}function tb(t,e,r,n){let i=0,s=0,o=!1;for(let a=e;a<t.length;a++){let c=t[a],l=t[a+1];if(o){c===`
`&&(o=!1);continue}if(s>0){c==="/"&&l==="*"?(s++,a++):c==="*"&&l==="/"&&(s--,a++);continue}if(c==="/"&&l==="/"){o=!0,a++;continue}if(c==="/"&&l==="*"){s=1,a++;continue}if(c===r&&i++,c===n&&--i===0)return a}return-1}function nA(t,e){let r=0,n=0,i=!1;for(let s=0;s<e;s++){let o=t[s],a=t[s+1];if(i){o===`
`&&(i=!1);continue}if(n>0){o==="/"&&a==="*"?(n++,s++):o==="*"&&a==="/"&&(n--,s++);continue}o==="/"&&a==="/"?(i=!0,s++):o==="/"&&a==="*"?(n=1,s++):o==="{"?r++:o==="}"&&r--}return r}function nu(t){return t.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}function rb(t,e,r){let n=[],i=[];for(let[s,o]of Object.entries(r)){gA(t,s);let a=o.interpolation==="flat"?"flat ":"",c=e==="vertex"?"out":"in";n.push(`${a}${c} ${ru(o.type)} ${s};`),e==="vertex"&&i.push(`${s} = ${pA(o.type)};`)}return{declarations:n.join(`
`),initialization:i.join(`
`)}}function nb(t,e,r,n){let i=Object.entries(n);if(i.length===0)return{source:t,declarations:"",vertexInitialization:"",fragmentInitialization:""};let s=t,o=iu(s,e,"vertex"),a=iA(s,o),c=iu(s,r,"fragment"),l=sA(s,c),u=hp(s,a),f=l?hp(s,l.type):null,h=new Set([...su(o.parameters),...su(u.body),...su(c.parameters),...su(f?.body||"")]),d=new Set([...dp(u.body),...dp(f?.body||""),...dp(c.parameters)]),p=[],m=[],g=[],b=[],v=[];for(let[_,w]of i){if(h.has(_)||hA(s,_))throw new Error(`ShaderPlugin varying "${_}" conflicts with existing WGSL stage I/O or a module variable`);let E=dA(d);d.add(E);let L=w.interpolation==="flat"?" @interpolate(flat)":"";if(p.push(`  @location(${E})${L} ${_}: ${w.type},`),g.push(`var<private> ${_}: ${w.type};`),b.push(`${_} = ${mA(w.type)};`),l)v.push(`${_} = ${l.name}.${_};`);else{let R=`_luma_${_}`;if(h.has(R))throw new Error(`ShaderPlugin varying "${_}" conflicts with a generated fragment parameter`);m.push(`@location(${E})${L} ${R}: ${w.type}`),v.push(`${_} = ${R};`)}}oA(s,a,o.openBrace,o.closeBrace),s=aA(s,a,o,i.map(([_])=>_)),o=iu(s,e,"vertex"),s=cA(s,o,i.map(([_])=>_));let x=(!l||a===l.type?[a]:[a,l.type]).map(_=>hp(s,_).closeBrace).sort((_,w)=>w-_);for(let _ of x)s=s.slice(0,_)+`${p.join(`
`)}
`+s.slice(_);if(c=iu(s,r,"fragment"),m.length){let _=c.parameters,w=Mr(_).trimEnd();if(w.trim()&&!w.endsWith(",")){let E=w.length;_=`${_.slice(0,E)},${_.slice(E)}`}s=s.slice(0,c.openParenthesis+1)+_+`
  `+m.join(`,
  `)+`
`+s.slice(c.closeParenthesis)}return{source:s,declarations:g.join(`
`),vertexInitialization:b.join(`
`),fragmentInitialization:v.join(`
`)}}function iu(t,e,r){let i=new RegExp(`\\bfn\\s+${Zs(e)}\\s*\\(`,"g").exec(t);if(!i)throw new Error(`ShaderPlugin interStageVariables require WGSL ${r} entry point "${e}"`);let s=t.indexOf("(",i.index),o=ou(t,s,"(",")"),a=t.indexOf("{",o),c=ou(t,a,"{","}");if(o<0||a<0||c<0)throw new Error(`Unable to parse WGSL ${r} entry point "${e}"`);return{openParenthesis:s,closeParenthesis:o,openBrace:a,closeBrace:c,parameters:t.slice(s+1,o)}}function iA(t,e){let r=t.slice(e.closeParenthesis+1,e.openBrace),n=/->\s*([A-Za-z_][\w]*)\s*$/.exec(r.trim());if(!n||pp(t,n[1])===null)throw new Error("ShaderPlugin interStageVariables require the WGSL vertex entry point to return a named struct");return n[1]}function sA(t,e){let r=[];for(let n of fA(Mr(e.parameters),",")){let i=/(?:@[A-Za-z_][\w]*(?:\([^)]*\))?\s*)*([A-Za-z_][\w]*)\s*:\s*([A-Za-z_][\w]*)\s*$/.exec(n.trim());i&&pp(t,i[2])&&r.push({name:i[1],type:i[2]})}if(r.length>1)throw new Error(`ShaderPlugin interStageVariables require exactly one named WGSL fragment input struct; found ${r.length}`);return r[0]||null}function hp(t,e){let r=pp(t,e);if(!r)throw new Error(`Unable to find WGSL stage I/O struct "${e}"`);return r}function pp(t,e){let n=new RegExp(`\\bstruct\\s+${Zs(e)}\\s*\\{`,"g").exec(t);if(!n)return null;let i=t.indexOf("{",n.index),s=ou(t,i,"{","}");return s<0?null:{openBrace:i,closeBrace:s,body:t.slice(i+1,s)}}function oA(t,e,r,n){let i=new RegExp(`\\b${Zs(e)}\\s*\\(`,"g"),s=i.exec(t);for(;s;){if(s.index<r||s.index>n)throw new Error(`ShaderPlugin varying output struct "${e}" is constructed outside the selected vertex entry point`);s=i.exec(t)}}function aA(t,e,r,n){let i=new RegExp(`\\b${Zs(e)}\\s*\\(`,"g"),s=[],o=i.exec(t);for(;o;){if(o.index>r.openBrace&&o.index<r.closeBrace){let a=t.indexOf("(",o.index),c=ou(t,a,"(",")");if(c<0||c>r.closeBrace)throw new Error(`Unable to parse WGSL output constructor "${e}"`);s.push({openParenthesis:a,closeParenthesis:c})}o=i.exec(t)}for(let a of s.sort((c,l)=>l.closeParenthesis-c.closeParenthesis)){let l=t.slice(a.openParenthesis+1,a.closeParenthesis).trim()?", ":"";t=t.slice(0,a.closeParenthesis)+l+n.join(", ")+t.slice(a.closeParenthesis)}return t}function cA(t,e,r){let n=lA(t,e.openBrace+1,e.closeBrace);for(let i=n.length-1;i>=0;i--){let s=n[i],o=t.slice(s.expressionStart,s.semicolon).trim();if(!o)throw new Error("ShaderPlugin varying vertex entry point cannot use an empty return");let a=`_luma_vertexOutput${i}`,c=r.map(u=>`${a}.${u} = ${u};`).join(`
`),l=`{
var ${a} = ${o};
${c}
return ${a};
}`;t=t.slice(0,s.start)+l+t.slice(s.semicolon+1)}return t}function lA(t,e,r){let n=[],i=e;for(;i<r;)if(i=mp(t,i,r),t.slice(i,i+6)==="return"&&!/[A-Za-z0-9_]/.test(t[i+6]||"")){let s=i+6,o=uA(t,s,r);if(o<0)throw new Error("Unable to parse WGSL return statement in selected vertex entry point");n.push({start:i,expressionStart:s,semicolon:o}),i=o+1}else i++;return n}function uA(t,e,r){let n=0,i=0;for(let s=e;s<r;s++){let o=mp(t,s,r);if(o!==s){s=o-1;continue}let a=t[s];if(a==="("&&n++,a===")"&&n--,a==="["&&i++,a==="]"&&i--,a===";"&&n===0&&i===0)return s}return-1}function mp(t,e,r){let n=e;if(t[n]==="/"&&t[n+1]==="/"){let i=t.indexOf(`
`,n+2);return i<0||i>r?r:i+1}if(t[n]==="/"&&t[n+1]==="*"){let i=1;for(n+=2;n<r&&i>0;)t[n]==="/"&&t[n+1]==="*"?(i++,n+=2):t[n]==="*"&&t[n+1]==="/"?(i--,n+=2):n++}return n}function fA(t,e){let r=[],n=0,i=0,s=0;for(let o=0;o<t.length;o++){let a=t[o];a==="("&&i++,a===")"&&i--,a==="<"&&s++,a===">"&&s--,a===e&&i===0&&s===0&&(r.push(t.slice(n,o)),n=o+1)}return r.push(t.slice(n)),r}function dp(t){let e=[],r=/@location\s*\(\s*(\d+)\s*\)/g,n=r.exec(t);for(;n;)e.push(Number(n[1])),n=r.exec(t);return e}function su(t){let e=[],r=/(?:^|,)\s*(?:@[A-Za-z_][\w]*(?:\([^)]*\))?\s*)*([A-Za-z_][\w]*)\s*:/gm,n=r.exec(t);for(;n;)e.push(n[1]),n=r.exec(t);return e}function hA(t,e){let r=new RegExp(`\\b(?:var(?:<[^>]+>)?|let|const)\\s+${Zs(e)}\\b`,"g"),n=r.exec(t);for(;n;){if(yA(t,n.index)===0)return!0;n=r.exec(t)}return!1}function dA(t){let e=0;for(;t.has(e);)e++;return e}function pA(t){let{primitiveType:e,components:r}=ci.getAttributeShaderTypeInfo(t),n=e==="u32"?"0u":e==="i32"?"0":"0.0";return r===1?n:`${ru(t)}(${n})`}function mA(t){let{primitiveType:e,components:r}=ci.getAttributeShaderTypeInfo(t),n=`${e}(0)`;return r===1?n:`${t}(${n})`}function gA(t,e){if(new RegExp(`\\b(?:flat\\s+|smooth\\s+)?(?:in|out|varying)\\s+(?:(?:lowp|mediump|highp)\\s+)?[A-Za-z_][A-Za-z0-9_]*\\s+${Zs(e)}\\s*(?:\\[|;)`).test(t))throw new Error(`ShaderPlugin varying "${e}" conflicts with existing GLSL stage I/O`)}function ou(t,e,r,n){let i=0,s=0,o=!1;for(let a=e;a<t.length;a++){let c=t[a],l=t[a+1];if(o){c===`
`&&(o=!1);continue}if(s>0){c==="/"&&l==="*"?(s++,a++):c==="*"&&l==="/"&&(s--,a++);continue}if(c==="/"&&l==="/"){o=!0,a++;continue}if(c==="/"&&l==="*"){s=1,a++;continue}if(c===r&&i++,c===n&&--i===0)return a}return-1}function yA(t,e){let r=0;for(let n=0;n<e;n++){let i=mp(t,n,e);if(i!==n){n=i-1;continue}t[n]==="{"&&r++,t[n]==="}"&&r--}return r}function Zs(t){return t.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}function au(t,e,r="glsl"){let n="";for(let i in t){let s=t[i],o=s.returnType||"void",a=r==="wgsl"?"fn":o,c=r==="wgsl"&&o!=="void"?` -> ${o}`:"";if(n+=`${a} ${s.signature}${c} {
`,s.header&&(n+=`  ${s.header}`),e[i]){let l=e[i];l.sort((u,f)=>u.order-f.order);for(let u of l)n+=`  ${u.injection}
`}s.footer&&(n+=`  ${s.footer}`),n+=`}
`}return n}function xa(t,e=[],r="glsl"){let n={vertex:{},fragment:{}};for(let i of t){let s=i[r];if(s){let o=i.stage==="vertex"?"vs":"fs";n[i.stage][`${o}:${i.name}`]={...s,signature:`${i.name}(${s.parameters})`}}}for(let i of e){let s=xa([i],[],r);for(let o of["vertex","fragment"])for(let[a,c]of Object.entries(s[o])){let l=n[o][a];if(l&&(l.signature!==c.signature||(l.returnType||"void")!==(c.returnType||"void")))throw new Error(`Conflicting ShaderPlugin injection target ${a}`);n[o][a]=l||c}}return n}function bA(t,e){return!!(e.startsWith("vs:")?t.vertex:t.fragment)[e]}function cu(t,e,r){let n=r==="vertex"?"vs:":r==="fragment"?"fs:":null;for(let i in e)if(!(n&&!i.startsWith(n))&&!bA(t,i)){let s=[...new Set(e[i].map(o=>o.pluginName).filter(Boolean))];throw new Error(`Unknown shader injection target ${i}${s.length?` (plugins: ${s.join(", ")})`:""}`)}}var Sa=100;function sb(t){let e=Ir(t.modules||[]),{source:r,bindingAssignments:n}=vA(t.platformInfo,{...t,source:t.source,stage:"vertex",modules:e});return{source:r,getUniforms:eu(e),bindingAssignments:n}}function vA(t,e){let{source:r,stage:n,modules:i,defines:s={},injectionTargets:o=[],inject:a={},pluginInjections:c={},pluginVertexInputs:l={},pluginInterStageVariables:u={},vertexEntryPoint:f="vertexMain",fragmentEntryPoint:h="fragmentMain",log:d}=e;Bt(typeof r=="string","shader source must be a string");let p=Ys(r,{defines:s}),m=eb(p,f,l),g=nb(m.source,f,h,u),b=g.source,v="",y=xa(o,e.pluginInjectionTargets,"wgsl"),x={},_={},w={};Xs(c,x,_,w);let E=Array.isArray(a)?$s(a,"wgsl"):{};Xs(E,x,_,w);let L=Array.isArray(a)?{}:a;for(let T in L){let C=typeof L[T]=="string"?{injection:L[T],order:0}:L[T],B=/^(v|f)s:(#)?([\w-]+)$/.exec(T);if(B){let M=B[2],A=B[3];M?A==="decl"?_[T]=[..._[T]||[],C]:w[T]=[...w[T]||[],C]:x[T]=[...x[T]||[],C]}else w[T]=[...w[T]||[],C]}_A(m.declarations,m.initialization,_,w),xA(g,_,w),cu(y,x);let R=i.map(T=>({module:T,source:Ys(tu(T,"wgsl",d),{defines:s})})),N=IA(b),P=MA(N.source),F=CA(R,e._bindingRegistry,P),k=[],U=R.map(({module:T,source:C})=>{let B=AA(C,T,{usedBindingsByGroup:P,bindingRegistry:e._bindingRegistry,reservedBindingKeysByGroup:F});return k.push(...B.bindingAssignments),{module:T,source:B.source}});for(let{module:T,source:C}of U)d&&Wl(T,b,d),v+=C;v+=_a,v=Ws(v,n,SA(_),!1,"wgsl",{vertex:f,fragment:h});let I=Ql(y,[v,N.source,...Object.values(x).flat().map(T=>T.injection),...Object.values(w).flat().map(T=>T.injection)].join(`
`));return v+=wA(y,x,I),v+=FA(k),v+=N.source,v=Ws(v,n,w,!1,"wgsl",{vertex:f,fragment:h}),v=Yy(v,y,I),BA(v),{source:v,bindingAssignments:k}}function _A(t,e,r,n){t&&(r["vs:#decl"]=r["vs:#decl"]||[],r["vs:#decl"].push({injection:t,order:Number.MIN_SAFE_INTEGER})),e&&(n["vs:#main-start"]=n["vs:#main-start"]||[],n["vs:#main-start"].push({injection:e,order:Number.MIN_SAFE_INTEGER}))}function xA(t,e,r){t.declarations&&(e["vs:#decl"]=e["vs:#decl"]||[],e["vs:#decl"].push({injection:t.declarations,order:Number.MIN_SAFE_INTEGER})),t.vertexInitialization&&(r["vs:#main-start"]=r["vs:#main-start"]||[],r["vs:#main-start"].push({injection:t.vertexInitialization,order:Number.MIN_SAFE_INTEGER})),t.fragmentInitialization&&(r["fs:#main-start"]=r["fs:#main-start"]||[],r["fs:#main-start"].push({injection:t.fragmentInitialization,order:Number.MIN_SAFE_INTEGER}))}function SA(t){let e=[...t["vs:#decl"]||[],...t["fs:#decl"]||[]];return e.length?{"vs:#decl":e}:{}}function wA(t,e,r=Ql(t)){return["vertex","fragment"].map(n=>{let i=Object.fromEntries(Object.entries(t[n]).map(([s,o])=>{let a=s.slice(3),c=r.get(a)?.[n]||a;return[s,{...o,signature:c+o.signature.slice(a.length)}]}));return au(i,e,"wgsl")}).join("")}function MA(t){let e=new Map;for(let r of Hi(t,Cy)){let n=Number(r.bindingToken),i=Number(r.groupToken);yp(i,n,r.name),Js(e,i,n,`application binding "${r.name}"`)}return e}function IA(t){let e=Hi(t,jl),r=new Map;for(let s of e){if(s.bindingToken==="auto")continue;let o=Number(s.bindingToken),a=Number(s.groupToken);yp(a,o,s.name),Js(r,a,o,`application binding "${s.name}"`)}let n={sawSupportedBindingDeclaration:e.length>0},i=rp(t,jl,s=>EA(s,r,n));if(np(t)&&!n.sawSupportedBindingDeclaration)throw new Error('Unsupported @binding(auto) declaration form in application WGSL. Use adjacent "@group(N)" and "@binding(auto)" decorators followed by a bindable "var" declaration.');return{source:i}}function AA(t,e,r){let n=[],s={sawSupportedBindingDeclaration:Hi(t,Hs).length>0,nextHintedBindingLocation:typeof e.firstBindingSlot=="number"?e.firstBindingSlot:null},o=rp(t,Hs,a=>TA(a,{module:e,context:r,bindingAssignments:n,relocationState:s}));if(np(t)&&!s.sawSupportedBindingDeclaration)throw new Error(`Unsupported @binding(auto) declaration form in module "${e.name}". Use adjacent "@group(N)" and "@binding(auto)" decorators followed by a bindable "var" declaration.`);return{source:o,bindingAssignments:n}}function TA(t,e){let{module:r,context:n,bindingAssignments:i,relocationState:s}=e,{match:o,bindingToken:a,groupToken:c,name:l}=t,u=Number(c);if(a==="auto"){let d=lu(u,r.name,l),p=n.bindingRegistry?.get(d),m=p!==void 0?p:LA(u,n.usedBindingsByGroup,r.name,s.nextHintedBindingLocation??void 0,n.bindingRegistry);return gp(r.name,u,m,l),p!==void 0&&ib(n.reservedBindingKeysByGroup,u,m,d)?(i.push({moduleName:r.name,name:l,group:u,location:m}),o.replace(/@binding\(\s*auto\s*\)/,`@binding(${m})`)):(Js(n.usedBindingsByGroup,u,m,`module "${r.name}" binding "${l}"`),n.bindingRegistry?.set(d,m),i.push({moduleName:r.name,name:l,group:u,location:m}),s.nextHintedBindingLocation!==null&&p===void 0&&(s.nextHintedBindingLocation=m+1),o.replace(/@binding\(\s*auto\s*\)/,`@binding(${m})`))}let f=Number(a);gp(r.name,u,f,l);let h=lu(u,r.name,l);return ib(n.reservedBindingKeysByGroup,u,f,h)||Js(n.usedBindingsByGroup,u,f,`module "${r.name}" binding "${l}"`),i.push({moduleName:r.name,name:l,group:u,location:f}),o}function EA(t,e,r){let{match:n,bindingToken:i,groupToken:s,name:o}=t,a=Number(s);if(i==="auto"){let c=RA(a,e);return yp(a,c,o),Js(e,a,c,`application binding "${o}"`),n.replace(/@binding\(\s*auto\s*\)/,`@binding(${c})`)}return r.sawSupportedBindingDeclaration=!0,n}function CA(t,e,r){let n=new Map,i=[];function s(o,a,c,l){Js(r,o,a,l);let u=n.get(o)||new Map;u.set(a,c),n.set(o,u)}for(let{module:o,source:a}of t)for(let c of Hi(a,Hs)){let l=Number(c.groupToken);if(c.bindingToken==="auto"){i.push({module:o,name:c.name,group:l});continue}let u=Number(c.bindingToken);gp(o.name,l,u,c.name),s(l,u,lu(l,o.name,c.name),`module "${o.name}" binding "${c.name}"`)}for(let{module:o,name:a,group:c}of i){let l=lu(c,o.name,a),u=e?.get(l);u!==void 0&&s(c,u,l,`registered module binding "${l}"`)}return n}function ib(t,e,r,n){let i=t.get(e);if(!i)return!1;let s=i.get(r);if(!s)return!1;if(s!==n)throw new Error(`Registered module binding "${n}" collided with "${s}": group ${e}, binding ${r}.`);return i.delete(r),!0}function yp(t,e,r){if(t===0&&e>=Sa)throw new Error(`Application binding "${r}" in group 0 uses reserved binding ${e}. Application-owned explicit group-0 bindings must stay below ${Sa}.`)}function gp(t,e,r,n){if(e===0&&r<Sa)throw new Error(`Module "${t}" binding "${n}" in group 0 uses reserved application binding ${r}. Module-owned explicit group-0 bindings must be ${Sa} or higher.`)}function Js(t,e,r,n){let i=t.get(e)||new Set;if(i.has(r))throw new Error(`Duplicate WGSL binding assignment for ${n}: group ${e}, binding ${r}.`);i.add(r),t.set(e,i)}function LA(t,e,r,n,i){let s=e.get(t)||new Set,o=new Set,a=`${t}:`,c=`${a}${r}:`;for(let[u,f]of i||[])u.startsWith(c)&&o.add(f);let l=n??(t===0?Sa:s.size>0?Math.max(...s)+1:0);for(;s.has(l)||o.has(l);)l++;for(let[u,f]of i||[])f===l&&u.startsWith(a)&&i?.delete(u);return l}function RA(t,e){let r=e.get(t)||new Set,n=0;for(;r.has(n);)n++;return n}function BA(t){let e=Ly(t,Hs);if(!e)return;let r=NA(t,e.index);throw r?new Error(`Unresolved @binding(auto) for module "${r}" binding "${e.name}" remained in assembled WGSL source.`):DA(t,e.index)?new Error(`Unresolved @binding(auto) for application binding "${e.name}" remained in assembled WGSL source.`):new Error(`Unresolved @binding(auto) remained in assembled WGSL source near "${PA(e.match)}".`)}function FA(t){if(t.length===0)return"";let e=`// ----- MODULE WGSL BINDING ASSIGNMENTS ---------------
`;for(let r of t)e+=`// ${r.moduleName}.${r.name} -> @group(${r.group}) @binding(${r.location})
`;return e+=`
`,e}function lu(t,e,r){return`${t}:${e}:${r}`}function NA(t,e){let r=/^\/\/ ----- MODULE ([^\n]+) ---------------$/gm,n,i;for(i=r.exec(t);i&&i.index<=e;)n=i[1],i=r.exec(t);return n}function DA(t,e){let r=t.indexOf(_a);return r>=0?e>r:!0}function PA(t){return t.replace(/\s+/g," ").trim()}function ob(t,e){return{name:OA(t,e),language:"glsl",version:UA(t)}}function OA(t,e="unnamed"){let n=/#define[^\S\r\n]*SHADER_NAME[^\S\r\n]*([A-Za-z0-9_-]+)\s*/.exec(t);return n?n[1]:e}function UA(t){let e=100,r=t.match(/[^\s]+/g);if(r&&r.length>=2&&r[0]==="#version"){let n=parseInt(r[1],10);Number.isFinite(n)&&(e=n)}if(e!==100&&e!==300)throw new Error(`Invalid GLSL version ${e}`);return e}function ab(t){switch(t?.gpu.toLowerCase()){case"apple":return`#define APPLE_GPU
// Apple optimizes away the calculation necessary for emulated fp64
#define LUMA_FP64_CODE_ELIMINATION_WORKAROUND 1
#define LUMA_FP32_TAN_PRECISION_WORKAROUND 1
// Intel GPU doesn't have full 32 bits precision in same cases, causes overflow
#define LUMA_FP64_HIGH_BITS_OVERFLOW_WORKAROUND 1
`;case"nvidia":return`#define NVIDIA_GPU
// Nvidia optimizes away the calculation necessary for emulated fp64
#define LUMA_FP64_CODE_ELIMINATION_WORKAROUND 1
`;case"intel":return`#define INTEL_GPU
// Intel optimizes away the calculation necessary for emulated fp64
#define LUMA_FP64_CODE_ELIMINATION_WORKAROUND 1
// Intel's built-in 'tan' function doesn't have acceptable precision
#define LUMA_FP32_TAN_PRECISION_WORKAROUND 1
// Intel GPU doesn't have full 32 bits precision in same cases, causes overflow
#define LUMA_FP64_HIGH_BITS_OVERFLOW_WORKAROUND 1
`;case"amd":return`#define AMD_GPU
`;default:return`#define DEFAULT_GPU
// Prevent driver from optimizing away the calculation necessary for emulated fp64
#define LUMA_FP64_CODE_ELIMINATION_WORKAROUND 1
// Headless Chrome's software shader 'tan' function doesn't have acceptable precision
#define LUMA_FP32_TAN_PRECISION_WORKAROUND 1
// If the GPU doesn't have full 32 bits precision, will causes overflow
#define LUMA_FP64_HIGH_BITS_OVERFLOW_WORKAROUND 1
`}}function lb(t,e){if(Number(t.match(/^#version[ \t]+(\d+)/m)?.[1]||100)!==300)throw new Error("luma.gl v9 only supports GLSL 3.00 shader sources");switch(e){case"vertex":return t=cb(t,VA),t;case"fragment":return t=cb(t,kA),t;default:throw new Error(e)}}var ub=[[/^(#version[ \t]+(100|300[ \t]+es))?[ \t]*\n/,`#version 300 es
`],[/\btexture(2D|2DProj|Cube)Lod(EXT)?\(/g,"textureLod("],[/\btexture(2D|2DProj|Cube)(EXT)?\(/g,"texture("]],VA=[...ub,[bp("attribute"),"in $1"],[bp("varying"),"out $1"]],kA=[...ub,[bp("varying"),"in $1"]];function cb(t,e){for(let[r,n]of e)t=t.replace(r,n);return t}function bp(t){return new RegExp(`\\b${t}[ \\t]+(\\w+[ \\t]+\\w+(\\[\\w+\\])?;)`,"g")}var GA=`precision highp float;
`;function hb(t){let{vs:e,fs:r}=t,n=Ir(t.modules||[]);return{vs:fb(t.platformInfo,{...t,source:e,stage:"vertex",modules:n}),fs:fb(t.platformInfo,{...t,source:r,stage:"fragment",modules:n}),getUniforms:eu(n)}}function fb(t,e){let{source:r,stage:n,language:i="glsl",modules:s,defines:o={},injectionTargets:a=[],inject:c={},pluginInjections:l={},pluginVertexInputs:u={},pluginInterStageVariables:f={},prologue:h=!0,log:d}=e;Bt(typeof r=="string","shader source must be a string");let p=i==="glsl"?ob(r).version:-1,m=t.shaderLanguageVersion,g=p===100?"#version 100":"#version 300 es",v=r.split(`
`).slice(1).join(`
`),y={};s.forEach(F=>{Object.assign(y,F.defines)}),Object.assign(y,o);let x="";switch(i){case"wgsl":break;case"glsl":x=h?`${g}

// ----- PROLOGUE -------------------------
${`#define SHADER_TYPE_${n.toUpperCase()}`}

${ab(t)}
${n==="fragment"?GA:""}

// ----- APPLICATION DEFINES -------------------------

${zA(y)}

`:`${g}
`;break}let _=xa(a,e.pluginInjectionTargets,"glsl"),w={},E={},L={};Xs(l,w,E,L);let R=Array.isArray(c)?$s(c,"glsl"):{};Xs(R,w,E,L);let N=Array.isArray(c)?{}:c;for(let F in N){let k=typeof N[F]=="string"?{injection:N[F],order:0}:N[F],U=/^(v|f)s:(#)?([\w-]+)$/.exec(F);if(U){let I=U[2],T=U[3];I?T==="decl"?E[F]=[...E[F]||[],k]:L[F]=[...L[F]||[],k]:w[F]=[...w[F]||[],k]}else L[F]=[...L[F]||[],k]}if(n==="vertex"){let F=Qy(v,u);F&&(x+=`${F}
`)}let P=rb(v,n,f);P.declarations&&(x+=`${P.declarations}
`),P.initialization&&(L["vs:#main-start"]=L["vs:#main-start"]||[],L["vs:#main-start"].push({injection:P.initialization,order:Number.MIN_SAFE_INTEGER}));for(let F of s){d&&Wl(F,v,d);let k=tu(F,n,d);x+=k}return cu(_,w,n),x+="// ----- MAIN SHADER SOURCE -------------------------",x+=_a,x=Ws(x,n,E),x+=au(_[n],w),x+=v,x=Ws(x,n,L),i==="glsl"&&p!==m&&(x=lb(x,n)),i==="glsl"&&Zl(x,n,d),x.trim()}function zA(t={}){let e="";for(let r in t){let n=t[r];(n||Number.isFinite(n))&&(e+=`#define ${r.toUpperCase()} ${t[r]}
`)}return e}var Qs=class{_shaderTranspilers=new Map;_injectionTargets=[];_defaultModules=[];addShaderTranspiler(e){this._shaderTranspilers.set(e.sourceLanguage,e)}removeShaderTranspiler(e){this._shaderTranspilers.delete(e)}_transpileShader(e,r,n,i){let s=e.sourceLanguage||this.shaderLanguage;if(s===this.shaderLanguage)return Bt(!Ir(r).some(h=>h.sourceLanguage&&h.sourceLanguage!==this.shaderLanguage)),{code:n||"",modules:r};let o=this._shaderTranspilers.get(s);Bt(o);let a=Ir(r);Bt(!a.some(h=>h.sourceLanguage&&h.sourceLanguage!==s&&h.sourceLanguage!==this.shaderLanguage));let c=a.filter(h=>h.sourceLanguage===s).map(h=>h.source||"").join(`
`),l={vertex:e.vertexEntryPoint,fragment:e.fragmentEntryPoint,compute:e.computeEntryPoint},u=n==null?{code:""}:o.transpile({source:[c,n].filter(Boolean).join(`
`),target:this.shaderLanguage,stage:i,entryPoints:l,platformInfo:e.platformInfo}),f=a.map(h=>({...h,dependencies:void 0,...h.sourceLanguage===s?{source:void 0,vs:void 0,fs:void 0}:{}}));return{...u,modules:f}}addDefaultModule(e){this._defaultModules.find(r=>r.name===(typeof e=="string"?e:e.name))||this._defaultModules.push(e)}removeDefaultModule(e){let r=typeof e=="string"?e:e.name;this._defaultModules=this._defaultModules.filter(n=>n.name!==r)}addShaderInjectionTarget(e){this._injectionTargets.push(e)}resetShaderInjectionTargets(){this._injectionTargets.length=0}_getModuleList(e=[]){let r=new Array(this._defaultModules.length+e.length),n={},i=0;for(let s=0,o=this._defaultModules.length;s<o;++s){let a=this._defaultModules[s],c=a.name;r[i++]=a,n[c]=!0}for(let s=0,o=e.length;s<o;++s){let a=e[s],c=a.name;n[c]||(r[i++]=a,n[c]=!0)}return r.length=i,ba(r),r}};var wa=class extends Qs{shaderLanguage="glsl";assembleGLSLShaderPair(e){let r=this._getModuleList(e.modules),n=[...this._injectionTargets,...e.injectionTargets||[]],i=this._transpileShader(e,r,e.vs,"vertex"),s=this._transpileShader(e,r,e.fs,"fragment");return{...hb({...e,vs:i.code,fs:e.fs==null?void 0:s.code,modules:i.modules,injectionTargets:n}),modules:r}}};var Ma=class t extends Qs{shaderLanguage="wgsl";_wgslBindingRegistry=new Map;assembleWGSLShader(e){let r=this._getModuleList(e.modules),n=[...this._injectionTargets,...e.injectionTargets||[]],i=this._transpileShader(e,r,e.source,e.shaderStage??(e.computeEntryPoint?"compute":void 0)),s={vertex:i.entryPoints?.vertex??e.vertexEntryPoint,fragment:i.entryPoints?.fragment??e.fragmentEntryPoint,compute:i.entryPoints?.compute??e.computeEntryPoint},o=t.getShaderPreprocessorDefines(e,r),a=e.platformInfo.shaderLanguage==="wgsl"&&i.code?Ys(i.code,{defines:o}):i.code,{source:c,getUniforms:l,bindingAssignments:u}=sb({...e,source:a,vertexEntryPoint:s.vertex,fragmentEntryPoint:s.fragment,defines:o,_bindingRegistry:this._wgslBindingRegistry,modules:i.modules,injectionTargets:n}),f=e.platformInfo.shaderLanguage==="wgsl"?Ys(c,{defines:o}):c;return{source:f,entryPoints:s,getUniforms:l,modules:r,bindingAssignments:u,bindingTable:Xy(f,u),shaderLayout:Ry(f,{vertexEntryPoint:s.vertex,scanVertexAttributes:e.scanVertexAttributes})}}static getShaderPreprocessorDefines(e,r){return{...t.getPlatformPreprocessorDefines(e.platformInfo),...r.reduce((n,i)=>(Object.assign(n,i.defines),n),{}),...e.defines}}static getPlatformPreprocessorDefines(e){let r=e.limits||{};return{LUMA_SUPPORTS_VERTEX_STORAGE_BUFFERS:e.type==="webgpu"&&(r.maxStorageBuffersInVertexStage||0)>0,LUMA_FP32_TAN_PRECISION_WORKAROUND:e.type==="webgpu"&&e.gpu.toLowerCase()!=="nvidia"&&e.gpu.toLowerCase()!=="amd",LUMA_FP64_INTEGER_ARITHMETIC:e.type==="webgpu"&&e.gpu.toLowerCase()==="apple"}}};function Ia(t,e=!0){return t??e}function gi(t=[0,0,0],e=!0){if(HA(t)&&t.length===3)return t;let r=jA(t,e)?255:1;return[t[0]/r,t[1]/r,t[2]/r]}function jA(t,e){return Array.isArray(t)?e:"BYTES_PER_ELEMENT"in t&&t.BYTES_PER_ELEMENT===1}function HA(t){let e=Object.prototype.toString.call(t);return ArrayBuffer.isView(t)&&(e==="[object Float16Array]"||e==="[object Float32Array]"||e==="[object Float64Array]")}var Aa={name:"normalTransform",vs:`
vec3 normalTransform_direction(mat3 transform, vec3 normal) {
  mat3 cofactors = mat3(
    cross(transform[1], transform[2]),
    cross(transform[2], transform[0]),
    cross(transform[0], transform[1])
  );
  vec3 direction = cofactors * normal;
  return dot(transform[0], cofactors[0]) < 0.0 ? -direction : direction;
}
`,source:`
fn normalTransform_direction(transform: mat3x3f, normal: vec3f) -> vec3f {
  let cofactors = mat3x3f(
    cross(transform[1], transform[2]),
    cross(transform[2], transform[0]),
    cross(transform[0], transform[1])
  );
  let direction = cofactors * normal;
  return select(direction, -direction, dot(transform[0], cofactors[0]) < 0.0);
}
`};var lr=64,$A=`
struct skinUniforms {
  jointMatrix: array<mat4x4<f32>, ${lr}>,
};

@group(0) @binding(auto) var<uniform> skin: skinUniforms;

#ifdef HAS_INSTANCED_SKIN
@group(0) @binding(auto) var<storage, read> skinJointMatrices: array<mat4x4<f32>>;

fn getInstancedSkinMatrix(
  weights: vec4f,
  joints: vec4u,
  instanceIndex: u32,
  jointsPerInstance: u32
) -> mat4x4<f32> {
  let firstJoint = instanceIndex * jointsPerInstance;
  return (weights.x * skinJointMatrices[firstJoint + joints.x])
       + (weights.y * skinJointMatrices[firstJoint + joints.y])
       + (weights.z * skinJointMatrices[firstJoint + joints.z])
       + (weights.w * skinJointMatrices[firstJoint + joints.w]);
}
#else
#ifdef HAS_LARGE_SKIN
@group(0) @binding(auto) var<storage, read> skinJointMatrices: array<mat4x4<f32>>;
#endif
#endif

fn getSkinMatrix(weights: vec4f, joints: vec4u) -> mat4x4<f32> {
#ifdef HAS_LARGE_SKIN
  return (weights.x * skinJointMatrices[joints.x])
       + (weights.y * skinJointMatrices[joints.y])
       + (weights.z * skinJointMatrices[joints.z])
       + (weights.w * skinJointMatrices[joints.w]);
#else
  return (weights.x * skin.jointMatrix[joints.x])
       + (weights.y * skin.jointMatrix[joints.y])
       + (weights.z * skin.jointMatrix[joints.z])
       + (weights.w * skin.jointMatrix[joints.w]);
#endif
}
`,WA=`
layout(std140) uniform skinUniforms {
  mat4 jointMatrix[SKIN_MAX_JOINTS];
} skin;

#ifdef HAS_INSTANCED_SKIN
uniform highp sampler2D skinJointMatrices;

mat4 getInstancedJointMatrix(uint jointIndex, uint instanceIndex) {
  int firstColumn = int(jointIndex * 4u);
  int row = int(instanceIndex);
  return mat4(
    texelFetch(skinJointMatrices, ivec2(firstColumn, row), 0),
    texelFetch(skinJointMatrices, ivec2(firstColumn + 1, row), 0),
    texelFetch(skinJointMatrices, ivec2(firstColumn + 2, row), 0),
    texelFetch(skinJointMatrices, ivec2(firstColumn + 3, row), 0)
  );
}

mat4 getInstancedSkinMatrix(
  vec4 weights,
  uvec4 joints,
  uint instanceIndex,
  uint jointsPerInstance
) {
  return (weights.x * getInstancedJointMatrix(joints.x, instanceIndex))
       + (weights.y * getInstancedJointMatrix(joints.y, instanceIndex))
       + (weights.z * getInstancedJointMatrix(joints.z, instanceIndex))
       + (weights.w * getInstancedJointMatrix(joints.w, instanceIndex));
}
#else
#ifdef HAS_LARGE_SKIN
uniform highp sampler2D skinJointMatrices;

mat4 getSkinJointMatrix(uint jointIndex) {
  int firstColumn = int(jointIndex * 4u);
  return mat4(
    texelFetch(skinJointMatrices, ivec2(firstColumn, 0), 0),
    texelFetch(skinJointMatrices, ivec2(firstColumn + 1, 0), 0),
    texelFetch(skinJointMatrices, ivec2(firstColumn + 2, 0), 0),
    texelFetch(skinJointMatrices, ivec2(firstColumn + 3, 0), 0)
  );
}
#endif
#endif

mat4 getSkinMatrix(vec4 weights, uvec4 joints) {
#ifdef HAS_LARGE_SKIN
  return (weights.x * getSkinJointMatrix(joints.x))
       + (weights.y * getSkinJointMatrix(joints.y))
       + (weights.z * getSkinJointMatrix(joints.z))
       + (weights.w * getSkinJointMatrix(joints.w));
#else
  return (weights.x * skin.jointMatrix[joints.x])
       + (weights.y * skin.jointMatrix[joints.y])
       + (weights.z * skin.jointMatrix[joints.z])
       + (weights.w * skin.jointMatrix[joints.w]);
#endif
}

`,qA="",uu={props:{},uniforms:{},bindings:{},name:"skin",bindingLayout:[{name:"skin",group:0},{name:"skinJointMatrices",group:0,visibility:1}],dependencies:[],source:$A,vs:WA,fs:qA,defines:{SKIN_MAX_JOINTS:lr},getUniforms:(t={},e)=>{let{jointMatrices:r,skinJointMatrices:n,scenegraphsFromGLTF:i,skinIndex:s=0,meshWorldMatrix:o}=t,a=n?{skinJointMatrices:n}:{};if(r)return{jointMatrix:KA(r),...a};let c=i?.gltf?.skins?.[s];if(!c)return{jointMatrix:[],...a};let{inverseBindMatrices:l,joints:u,skeleton:f}=c,h=i.gltfNodeIndexToNodeMap,d=new Map,p=f===void 0?void 0:h?.get(f),m=p?[p]:i.scenes||[];for(let y of m)y.preorderTraversal((x,{worldMatrix:_})=>{d.set(x.id,_)});let g=o?new z(o).invert():null,b=new Float32Array(lr*16),v=l?.value;for(let y=0;y<Math.min(u.length,lr);y++){let x=h?.get(u[y]);if(!x)continue;let _=d.get(x.id)||x.matrix,w=g?new z(g).multiplyRight(_):new z(_);v&&v.length>=(y+1)*16&&w.multiplyRight(new z(Array.from(v.slice(y*16,(y+1)*16)))),b.set(w,y*16)}return{jointMatrix:b,...a}},uniformTypes:{jointMatrix:["mat4x4<f32>",lr]}};function KA(t){let e=new Float32Array(lr*16);return e.set(t instanceof Float32Array?t.subarray(0,e.length):t.slice(0,e.length)),e}var XA=`
#ifdef HAS_GPU_CROWD_ANIMATION
@group(0) @binding(auto) var<storage, read> gpuAnimationFrames: array<vec4f>;

fn readGPUAnimationFrame(frame: u32, offset: u32, frameStride: u32) -> vec4f {
  return gpuAnimationFrames[frame * frameStride + offset];
}

fn sampleGPUAnimationFrame(
  frames: vec4f,
  blend: vec4f,
  offset: u32,
  frameStride: u32
) -> vec4f {
  let first = mix(
    readGPUAnimationFrame(u32(frames.x), offset, frameStride),
    readGPUAnimationFrame(u32(frames.y), offset, frameStride),
    frames.z
  );
  if (blend.w <= 0.0) {
    return first;
  }
  let second = mix(
    readGPUAnimationFrame(u32(blend.x), offset, frameStride),
    readGPUAnimationFrame(u32(blend.y), offset, frameStride),
    blend.z
  );
  return mix(first, second, blend.w);
}

fn sampleGPUAnimationMatrix(
  frames: vec4f,
  blend: vec4f,
  firstColumn: u32,
  frameStride: u32
) -> mat4x4f {
  return mat4x4f(
    sampleGPUAnimationFrame(frames, blend, firstColumn, frameStride),
    sampleGPUAnimationFrame(frames, blend, firstColumn + 1u, frameStride),
    sampleGPUAnimationFrame(frames, blend, firstColumn + 2u, frameStride),
    sampleGPUAnimationFrame(frames, blend, firstColumn + 3u, frameStride)
  );
}

fn getGPUAnimatedSkinMatrix(
  weights: vec4f,
  joints: vec4u,
  frames: vec4f,
  blend: vec4f,
  frameStride: u32
) -> mat4x4f {
  return weights.x * sampleGPUAnimationMatrix(frames, blend, 4u + joints.x * 4u, frameStride)
       + weights.y * sampleGPUAnimationMatrix(frames, blend, 4u + joints.y * 4u, frameStride)
       + weights.z * sampleGPUAnimationMatrix(frames, blend, 4u + joints.z * 4u, frameStride)
       + weights.w * sampleGPUAnimationMatrix(frames, blend, 4u + joints.w * 4u, frameStride);
}
#endif

#ifdef HAS_INSTANCED_MORPH
@group(0) @binding(auto) var<storage, read> gpuMorphTargets: array<vec4f>;

#ifndef HAS_GPU_CROWD_ANIMATION
@group(0) @binding(auto) var<storage, read> gpuMorphWeights: array<vec4f>;
#endif

fn getGPUCrowdMorphWeight(
  instanceIndex: u32,
  targetIndex: u32,
  targetCount: u32,
  jointsPerInstance: u32,
  frames: vec4f,
  blend: vec4f,
  frameStride: u32
) -> f32 {
#ifdef HAS_GPU_CROWD_ANIMATION
  let offset = 4u + jointsPerInstance * 4u + targetIndex;
  return sampleGPUAnimationFrame(frames, blend, offset, frameStride).x;
#else
  let packedCount = (targetCount + 3u) / 4u;
  let packedWeights = gpuMorphWeights[instanceIndex * packedCount + targetIndex / 4u];
  return packedWeights[targetIndex % 4u];
#endif
}

fn getGPUCrowdMorphDelta(
  instanceIndex: u32,
  vertexIndex: u32,
  attributeIndex: u32,
  vertexCount: u32,
  targetCount: u32,
  jointsPerInstance: u32,
  frames: vec4f,
  blend: vec4f,
  frameStride: u32
) -> vec3f {
  var result = vec3f(0.0);
  for (var targetIndex = 0u; targetIndex < targetCount; targetIndex++) {
    let weight = getGPUCrowdMorphWeight(
      instanceIndex,
      targetIndex,
      targetCount,
      jointsPerInstance,
      frames,
      blend,
      frameStride
    );
    let offset = (targetIndex * 3u + attributeIndex) * vertexCount + vertexIndex;
    result += gpuMorphTargets[offset].xyz * weight;
  }
  return result;
}
#endif
`,YA=`
#ifdef HAS_GPU_CROWD_ANIMATION
uniform highp sampler2D gpuAnimationFrames;

vec4 sampleGPUAnimationFrame(vec4 frames, vec4 blend, int offset) {
  vec4 first = mix(
    texelFetch(gpuAnimationFrames, ivec2(offset, int(frames.x)), 0),
    texelFetch(gpuAnimationFrames, ivec2(offset, int(frames.y)), 0),
    frames.z
  );
  if (blend.w <= 0.0) {
    return first;
  }
  vec4 second = mix(
    texelFetch(gpuAnimationFrames, ivec2(offset, int(blend.x)), 0),
    texelFetch(gpuAnimationFrames, ivec2(offset, int(blend.y)), 0),
    blend.z
  );
  return mix(first, second, blend.w);
}

mat4 sampleGPUAnimationMatrix(vec4 frames, vec4 blend, int firstColumn) {
  return mat4(
    sampleGPUAnimationFrame(frames, blend, firstColumn),
    sampleGPUAnimationFrame(frames, blend, firstColumn + 1),
    sampleGPUAnimationFrame(frames, blend, firstColumn + 2),
    sampleGPUAnimationFrame(frames, blend, firstColumn + 3)
  );
}

mat4 getGPUAnimatedSkinMatrix(vec4 weights, uvec4 joints, vec4 frames, vec4 blend) {
  return weights.x * sampleGPUAnimationMatrix(frames, blend, 4 + int(joints.x) * 4)
       + weights.y * sampleGPUAnimationMatrix(frames, blend, 4 + int(joints.y) * 4)
       + weights.z * sampleGPUAnimationMatrix(frames, blend, 4 + int(joints.z) * 4)
       + weights.w * sampleGPUAnimationMatrix(frames, blend, 4 + int(joints.w) * 4);
}
#endif

#ifdef HAS_INSTANCED_MORPH
uniform highp sampler2D gpuMorphTargets;

#ifndef HAS_GPU_CROWD_ANIMATION
uniform highp sampler2D gpuMorphWeights;
#endif

float getGPUCrowdMorphWeight(
  uint instanceIndex,
  uint targetIndex,
  uint jointsPerInstance,
  vec4 frames,
  vec4 blend
) {
#ifdef HAS_GPU_CROWD_ANIMATION
  int offset = 4 + int(jointsPerInstance) * 4 + int(targetIndex);
  return sampleGPUAnimationFrame(frames, blend, offset).x;
#else
  vec4 packedWeights = texelFetch(
    gpuMorphWeights,
    ivec2(int(targetIndex / 4u), int(instanceIndex)),
    0
  );
  return packedWeights[int(targetIndex % 4u)];
#endif
}

vec3 getGPUCrowdMorphDelta(
  uint instanceIndex,
  uint vertexIndex,
  uint attributeIndex,
  uint targetCount,
  uint jointsPerInstance,
  vec4 frames,
  vec4 blend
) {
  vec3 result = vec3(0.0);
  for (uint targetIndex = 0u; targetIndex < targetCount; targetIndex++) {
    float weight = getGPUCrowdMorphWeight(
      instanceIndex,
      targetIndex,
      jointsPerInstance,
      frames,
      blend
    );
    result += texelFetch(
      gpuMorphTargets,
      ivec2(int(vertexIndex), int(targetIndex * 3u + attributeIndex)),
      0
    ).xyz * weight;
  }
  return result;
}
#endif
`,fu={name:"gpuAnimation",props:{},uniforms:{},bindings:{},source:XA,vs:YA,fs:"",bindingLayout:[{name:"gpuAnimationFrames",group:0,visibility:1},{name:"gpuMorphTargets",group:0,visibility:1},{name:"gpuMorphWeights",group:0,visibility:1}],getUniforms(t={}){return t}};var yi=4;function vp(){return{color:[0,0,0],position:[0,0,0],halfAxisX:[0,0,0],halfAxisY:[0,0,0],normal:[0,0,-1],disk:0}}var hu={color:"vec3<f32>",position:"vec3<f32>",halfAxisX:"vec3<f32>",halfAxisY:"vec3<f32>",normal:"vec3<f32>",disk:"i32"};function Ta(t,e=!1){return Array.from({length:yi},(r,n)=>{let i=t[n];if(!i)return vp();let s=gi(i.color||(e?[255,255,255]:[1,1,1]),e);return{position:i.position,halfAxisX:i.halfAxisX,halfAxisY:i.halfAxisY,normal:i.normal,disk:i.type==="disk"?1:0,color:s.map(o=>o*(i.intensity??1e3))}})}var _p=`precision highp int;

// #if (defined(SHADER_TYPE_FRAGMENT) && defined(LIGHTING_FRAGMENT)) || (defined(SHADER_TYPE_VERTEX) && defined(LIGHTING_VERTEX))
struct AmbientLight {
  vec3 color;
};

struct PointLight {
  vec3 color;
  vec3 position;
  vec3 attenuation; // 2nd order x:Constant-y:Linear-z:Exponential
};

struct SpotLight {
  vec3 color;
  vec3 position;
  vec3 direction;
  vec3 attenuation;
  vec2 coneCos;
};

struct DirectionalLight {
  vec3 color;
  vec3 direction;
};

struct UniformLight {
  vec3 color;
  vec3 position;
  vec3 direction;
  vec3 attenuation;
  vec2 coneCos;
};

struct AreaLightUniform {
  vec3 color; vec3 position; vec3 halfAxisX; vec3 halfAxisY; vec3 normal; int disk;
};

layout(std140) uniform lightingUniforms {
  int enabled;
  int directionalLightCount;
  int pointLightCount;
  int spotLightCount;
  vec3 ambientColor;
  UniformLight lights[5];
  int areaLightCount;
  AreaLightUniform areaLights[4];
} lighting;

PointLight lighting_getPointLight(int index) {
  UniformLight light = lighting.lights[index];
  return PointLight(light.color, light.position, light.attenuation);
}

SpotLight lighting_getSpotLight(int index) {
  UniformLight light = lighting.lights[lighting.pointLightCount + index];
  return SpotLight(light.color, light.position, light.direction, light.attenuation, light.coneCos);
}

DirectionalLight lighting_getDirectionalLight(int index) {
  UniformLight light =
    lighting.lights[lighting.pointLightCount + lighting.spotLightCount + index];
  return DirectionalLight(light.color, light.direction);
}

float getPointLightAttenuation(PointLight pointLight, float distance) {
  return pointLight.attenuation.x
       + pointLight.attenuation.y * distance
       + pointLight.attenuation.z * distance * distance;
}

float getSpotLightAttenuation(SpotLight spotLight, vec3 positionWorldspace) {
  vec3 light_direction = normalize(positionWorldspace - spotLight.position);
  float coneFactor = smoothstep(
    spotLight.coneCos.y,
    spotLight.coneCos.x,
    dot(normalize(spotLight.direction), light_direction)
  );
  float distanceAttenuation = getPointLightAttenuation(
    PointLight(spotLight.color, spotLight.position, spotLight.attenuation),
    distance(spotLight.position, positionWorldspace)
  );
  return distanceAttenuation / max(coneFactor, 0.0001);
}

// #endif
`;var db=`// #if (defined(SHADER_TYPE_FRAGMENT) && defined(LIGHTING_FRAGMENT)) || (defined(SHADER_TYPE_VERTEX) && defined(LIGHTING_VERTEX))
const MAX_LIGHTS: i32 = 5;

struct AmbientLight {
  color: vec3<f32>,
};

struct PointLight {
  color: vec3<f32>,
  position: vec3<f32>,
  attenuation: vec3<f32>, // 2nd order x:Constant-y:Linear-z:Exponential
};

struct SpotLight {
  color: vec3<f32>,
  position: vec3<f32>,
  direction: vec3<f32>,
  attenuation: vec3<f32>,
  coneCos: vec2<f32>,
};

struct DirectionalLight {
  color: vec3<f32>,
  direction: vec3<f32>,
};

struct UniformLight {
  color: vec3<f32>,
  position: vec3<f32>,
  direction: vec3<f32>,
  attenuation: vec3<f32>,
  coneCos: vec2<f32>,
};

struct AreaLightUniform {
  color: vec3f, position: vec3f, halfAxisX: vec3f, halfAxisY: vec3f, normal: vec3f, disk: i32,
};

struct lightingUniforms {
  enabled: i32,
  directionalLightCount: i32,
  pointLightCount: i32,
  spotLightCount: i32,
  ambientColor: vec3<f32>,
  lights: array<UniformLight, 5>,
  areaLightCount: i32,
  areaLights: array<AreaLightUniform, 4>,
};

@group(2) @binding(auto) var<uniform> lighting : lightingUniforms;

fn lighting_getPointLight(index: i32) -> PointLight {
  let light = lighting.lights[index];
  return PointLight(light.color, light.position, light.attenuation);
}

fn lighting_getSpotLight(index: i32) -> SpotLight {
  let light = lighting.lights[lighting.pointLightCount + index];
  return SpotLight(light.color, light.position, light.direction, light.attenuation, light.coneCos);
}

fn lighting_getDirectionalLight(index: i32) -> DirectionalLight {
  let light = lighting.lights[lighting.pointLightCount + lighting.spotLightCount + index];
  return DirectionalLight(light.color, light.direction);
}

fn getPointLightAttenuation(pointLight: PointLight, distance: f32) -> f32 {
  return pointLight.attenuation.x
       + pointLight.attenuation.y * distance
       + pointLight.attenuation.z * distance * distance;
}

fn getSpotLightAttenuation(spotLight: SpotLight, positionWorldspace: vec3<f32>) -> f32 {
  let lightDirection = normalize(positionWorldspace - spotLight.position);
  let coneFactor = smoothstep(
    spotLight.coneCos.y,
    spotLight.coneCos.x,
    dot(normalize(spotLight.direction), lightDirection)
  );
  let distanceAttenuation = getPointLightAttenuation(
    PointLight(spotLight.color, spotLight.position, spotLight.attenuation),
    distance(spotLight.position, positionWorldspace)
  );
  return distanceAttenuation / max(coneFactor, 0.0001);
}
`;var Wi=5,ZA={color:"vec3<f32>",position:"vec3<f32>",direction:"vec3<f32>",attenuation:"vec3<f32>",coneCos:"vec2<f32>"},Ea={props:{},uniforms:{},name:"lighting",defines:{},uniformTypes:{enabled:"i32",directionalLightCount:"i32",pointLightCount:"i32",spotLightCount:"i32",ambientColor:"vec3<f32>",lights:[ZA,Wi],areaLightCount:"i32",areaLights:[hu,yi]},defaultUniforms:pu(),bindingLayout:[{name:"lighting",group:2}],firstBindingSlot:0,source:db,vs:_p,fs:_p,getUniforms:JA};function JA(t,e={}){t=t&&{...t};let r=(t?.lights||[]).filter(u=>u.type==="rect"||u.type==="disk");if(!t)return pu();t.lights&&(t={...t,...eT(t.lights),lights:void 0});let{useByteColors:n,ambientLight:i,pointLights:s,spotLights:o,directionalLights:a}=t||{};if(!(i||s&&s.length>0||o&&o.length>0||a&&a.length>0)&&r.length===0)return{...pu(),enabled:0};let l={...pu(),...QA({useByteColors:n,ambientLight:i,pointLights:s,spotLights:o,directionalLights:a})};return l.areaLightCount=Math.min(r.length,yi),l.areaLights=Ta(r,Ia(t.useByteColors,!0)),t.enabled!==void 0&&(l.enabled=t.enabled?1:0),l}function QA({useByteColors:t,ambientLight:e,pointLights:r=[],spotLights:n=[],directionalLights:i=[]}){let s=pb(),o=0,a=0,c=0,l=0;for(let u of r){if(o>=Wi)break;s[o]={...s[o],color:du(u,t),position:u.position,attenuation:u.attenuation||[1,0,0]},o++,a++}for(let u of n){if(o>=Wi)break;s[o]={...s[o],color:du(u,t),position:u.position,direction:u.direction,attenuation:u.attenuation||[1,0,0],coneCos:rT(u)},o++,c++}for(let u of i){if(o>=Wi)break;s[o]={...s[o],color:du(u,t),direction:u.direction},o++,l++}return r.length+n.length+i.length>Wi&&console.warn(`MAX_LIGHTS exceeded, truncating to ${Wi}`),{ambientColor:du(e,t),directionalLightCount:l,pointLightCount:a,spotLightCount:c,lights:s}}function eT(t){let e={pointLights:[],spotLights:[],directionalLights:[]};for(let r of t||[])switch(r.type){case"ambient":e.ambientLight=r;break;case"directional":e.directionalLights?.push(r);break;case"point":e.pointLights?.push(r);break;case"spot":e.spotLights?.push(r);break;default:}return e}function du(t={},e){let{color:r=[0,0,0],intensity:n=1}=t;return gi(r,Ia(e,!0)).map(s=>s*n)}function pu(){return{enabled:1,directionalLightCount:0,pointLightCount:0,spotLightCount:0,ambientColor:[.1,.1,.1],lights:pb(),areaLightCount:0,areaLights:Ta([])}}function pb(){return Array.from({length:Wi},()=>tT())}function tT(){return{color:[1,1,1],position:[1,1,2],direction:[1,1,1],attenuation:[1,0,0],coneCos:[1,0]}}function rT(t){let e=t.innerConeAngle??0,r=t.outerConeAngle??Math.PI/4;return[Math.cos(e),Math.cos(r)]}var nT=`#ifdef USE_IBL
@group(2) @binding(auto) var pbr_diffuseEnvSampler: texture_cube<f32>;
@group(2) @binding(auto) var pbr_diffuseEnvSamplerSampler: sampler;
@group(2) @binding(auto) var pbr_specularEnvSampler: texture_cube<f32>;
@group(2) @binding(auto) var pbr_specularEnvSamplerSampler: sampler;
@group(2) @binding(auto) var pbr_brdfLUT: texture_2d<f32>;
@group(2) @binding(auto) var pbr_brdfLUTSampler: sampler;
#endif
`,mb=`#ifdef USE_IBL
uniform samplerCube pbr_diffuseEnvSampler;
uniform samplerCube pbr_specularEnvSampler;
uniform sampler2D pbr_brdfLUT;
#endif
`,xp={name:"ibl",firstBindingSlot:32,bindingLayout:[{name:"pbr_diffuseEnvSampler",group:2},{name:"pbr_specularEnvSampler",group:2},{name:"pbr_brdfLUT",group:2}],source:nT,vs:mb,fs:mb};var Sp=`
#ifdef USE_AREA_LIGHT_LTC
uniform sampler2D areaLTCMatrix;
uniform sampler2D areaLTCAmplitude;
// GGX fit and Fresnel decomposition: Heitz, Dupuy, Hill and Neubelt, SIGGRAPH 2016.
// Explicit bilinear lookup avoids requiring filterable float32 textures on WebGPU.
vec4 areaLTC_lookup(sampler2D table, vec2 coordinate) {
  vec2 position = clamp(coordinate, 0.0, 1.0) * 63.0;
  ivec2 lower = ivec2(floor(position));
  ivec2 upper = min(lower + ivec2(1), ivec2(63));
  vec2 fraction = fract(position);
  return mix(mix(texelFetch(table, lower, 0), texelFetch(table, ivec2(upper.x, lower.y), 0), fraction.x),
             mix(texelFetch(table, ivec2(lower.x, upper.y), 0), texelFetch(table, upper, 0), fraction.x), fraction.y);
}

// Exact horizon clipping followed by the spherical polygon edge integral.
// Disk support uses an inscribed 32-gon; the area error is below 0.65 percent.
float areaLTC_integral(AreaLightUniform light, vec3 receiver, vec3 normal, vec3 view, mat3 inverseTransform) {
  if (dot(light.normal, receiver - light.position) <= 0.0) return 0.0;
  vec3 tangent = view - normal * dot(view, normal);
  if (dot(tangent, tangent) < 1e-8) {
    vec3 axis = abs(normal.z) < 0.9 ? vec3(0.0, 0.0, 1.0) : vec3(0.0, 1.0, 0.0);
    tangent = cross(axis, normal);
  }
  tangent = normalize(tangent);
  mat3 transform = inverseTransform * transpose(mat3(tangent, -cross(normal, tangent), normal));
  vec3 vertices[33];
  int count = light.disk != 0 ? 32 : 4;
  for (int index = 0; index < 32; index++) {
    if (index >= count) break;
    vec2 coordinate;
    if (light.disk != 0) {
      float angle = float(index) * 6.28318530718 / 32.0;
      coordinate = vec2(cos(angle), -sin(angle));
    } else {
      coordinate = index == 0 ? vec2(1.0, -1.0) : index == 1 ? vec2(-1.0, -1.0) : index == 2 ? vec2(-1.0, 1.0) : vec2(1.0, 1.0);
    }
    vertices[index] = transform * (light.position + coordinate.x * light.halfAxisX + coordinate.y * light.halfAxisY - receiver);
  }
  vec3 clipped[34];
  int clippedCount = 0;
  for (int index = 0; index < 32; index++) {
    if (index >= count) break;
    vec3 start = vertices[index];
    vec3 end = vertices[(index + 1) % count];
    if (start.z > 0.0) { clipped[clippedCount] = start; clippedCount++; }
    if ((start.z > 0.0) != (end.z > 0.0)) {
      clipped[clippedCount] = mix(start, end, start.z / (start.z - end.z));
      clippedCount++;
    }
  }
  if (clippedCount < 3) return 0.0;
  vec3 integral = vec3(0.0);
  for (int index = 0; index < 34; index++) {
    if (index >= clippedCount) break;
    vec3 start = normalize(clipped[index]);
    vec3 end = normalize(clipped[(index + 1) % clippedCount]);
    vec3 edge = cross(start, end);
    float sine = length(edge);
    if (sine > 1e-7) integral += edge * (acos(clamp(dot(start, end), -1.0, 1.0)) / sine);
  }
  return min(abs(integral.z) / 6.28318530718, 1.0);
}

vec3 areaLTC_specular(AreaLightUniform light, vec3 receiver, vec3 normal, vec3 view, float roughness, vec3 reflectance0, vec3 reflectance90) {
  vec2 coordinate = vec2(roughness, sqrt(1.0 - clamp(dot(normal, view), 0.0, 1.0)));
  vec4 coefficients = areaLTC_lookup(areaLTCMatrix, coordinate);
  vec4 amplitude = areaLTC_lookup(areaLTCAmplitude, coordinate);
  mat3 inverseTransform = mat3(vec3(coefficients.x, 0.0, coefficients.y), vec3(0.0, 1.0, 0.0), vec3(coefficients.z, 0.0, coefficients.w));
  vec3 fresnel = reflectance0 * amplitude.x + (reflectance90 - reflectance0) * amplitude.y;
  return light.color * fresnel * areaLTC_integral(light, receiver, normal, view, inverseTransform);
}

vec3 areaLTC_evaluate(int index, vec3 receiver, vec3 normal, vec3 view, float roughness, vec3 diffuseColor, vec3 reflectance0, vec3 reflectance90) {
  AreaLightUniform light = areaLighting_getLight(index);
  float diffuseIntegral = areaLTC_integral(light, receiver, normal, view, mat3(1.0));
  return light.color * diffuseColor * (vec3(1.0) - reflectance0) * diffuseIntegral +
    areaLTC_specular(light, receiver, normal, view, roughness, reflectance0, reflectance90);
}
#endif
`,gb=`
#ifdef USE_AREA_LIGHT_LTC
@group(2) @binding(auto) var areaLTCMatrix: texture_2d<f32>;
@group(2) @binding(auto) var areaLTCAmplitude: texture_2d<f32>;
fn areaLTC_lookup(table: texture_2d<f32>, coordinate: vec2f) -> vec4f {
  let position = clamp(coordinate, vec2f(0.0), vec2f(1.0)) * 63.0;
  let lower = vec2i(floor(position));
  let upper = min(lower + vec2i(1), vec2i(63));
  let fraction = fract(position);
  return mix(mix(textureLoad(table, lower, 0), textureLoad(table, vec2i(upper.x, lower.y), 0), fraction.x),
             mix(textureLoad(table, vec2i(lower.x, upper.y), 0), textureLoad(table, upper, 0), fraction.x), fraction.y);
}
fn areaLTC_integral(light: AreaLightUniform, receiver: vec3f, normal: vec3f, view: vec3f, inverseTransform: mat3x3f) -> f32 {
  if (dot(light.normal, receiver - light.position) <= 0.0) { return 0.0; }
  var tangent = view - normal * dot(view, normal);
  if (dot(tangent, tangent) < 1e-8) {
    let axis = select(vec3f(0.0, 1.0, 0.0), vec3f(0.0, 0.0, 1.0), abs(normal.z) < 0.9);
    tangent = cross(axis, normal);
  }
  tangent = normalize(tangent);
  let transform = inverseTransform * transpose(mat3x3f(tangent, -cross(normal, tangent), normal));
  var vertices: array<vec3f, 33>;
  let count = select(4, 32, light.disk != 0);
  for (var index = 0; index < 32; index++) {
    if (index >= count) { break; }
    var coordinate: vec2f;
    if (light.disk != 0) {
      let angle = f32(index) * 6.28318530718 / 32.0;
      coordinate = vec2f(cos(angle), -sin(angle));
    } else {
      coordinate = vec2f(1.0, 1.0);
      if (index == 0) { coordinate = vec2f(1.0, -1.0); }
      if (index == 1) { coordinate = vec2f(-1.0, -1.0); }
      if (index == 2) { coordinate = vec2f(-1.0, 1.0); }
    }
    vertices[index] = transform * (light.position + coordinate.x * light.halfAxisX + coordinate.y * light.halfAxisY - receiver);
  }
  var clipped: array<vec3f, 34>;
  var clippedCount = 0;
  for (var index = 0; index < 32; index++) {
    if (index >= count) { break; }
    let start = vertices[index];
    let end = vertices[(index + 1) % count];
    if (start.z > 0.0) { clipped[clippedCount] = start; clippedCount++; }
    if ((start.z > 0.0) != (end.z > 0.0)) {
      clipped[clippedCount] = mix(start, end, start.z / (start.z - end.z));
      clippedCount++;
    }
  }
  if (clippedCount < 3) { return 0.0; }
  var integral = vec3f(0.0);
  for (var index = 0; index < 34; index++) {
    if (index >= clippedCount) { break; }
    let start = normalize(clipped[index]);
    let end = normalize(clipped[(index + 1) % clippedCount]);
    let edge = cross(start, end);
    let sine = length(edge);
    if (sine > 1e-7) { integral += edge * (acos(clamp(dot(start, end), -1.0, 1.0)) / sine); }
  }
  return min(abs(integral.z) / 6.28318530718, 1.0);
}
fn areaLTC_specular(light: AreaLightUniform, receiver: vec3f, normal: vec3f, view: vec3f, roughness: f32, reflectance0: vec3f, reflectance90: vec3f) -> vec3f {
  let coordinate = vec2f(roughness, sqrt(1.0 - clamp(dot(normal, view), 0.0, 1.0)));
  let coefficients = areaLTC_lookup(areaLTCMatrix, coordinate);
  let amplitude = areaLTC_lookup(areaLTCAmplitude, coordinate);
  let inverseTransform = mat3x3f(vec3f(coefficients.x, 0.0, coefficients.y), vec3f(0.0, 1.0, 0.0), vec3f(coefficients.z, 0.0, coefficients.w));
  let fresnel = reflectance0 * amplitude.x + (reflectance90 - reflectance0) * amplitude.y;
  return light.color * fresnel * areaLTC_integral(light, receiver, normal, view, inverseTransform);
}
fn areaLTC_evaluate(index: i32, receiver: vec3f, normal: vec3f, view: vec3f, roughness: f32, diffuseColor: vec3f, reflectance0: vec3f, reflectance90: vec3f) -> vec3f {
  let light = areaLighting_getLight(index);
  let diffuseIntegral = areaLTC_integral(light, receiver, normal, view, mat3x3f(vec3f(1.0,0.0,0.0),vec3f(0.0,1.0,0.0),vec3f(0.0,0.0,1.0)));
  return light.color * diffuseColor * (vec3f(1.0) - reflectance0) * diffuseIntegral +
    areaLTC_specular(light, receiver, normal, view, roughness, reflectance0, reflectance90);
}
#endif
`;var wp=`
layout(std140) uniform areaLightingUniforms {
  int lightCount;
  int sampleCount;
  AreaLightUniform lights[4];
} areaLighting;

int areaLighting_getLightCount() { return lighting.areaLightCount + areaLighting.lightCount; }
AreaLightUniform areaLighting_getLight(int index) {
  if (index < lighting.areaLightCount) return lighting.areaLights[index];
  return areaLighting.lights[index - lighting.areaLightCount];
}

PointLight areaLighting_getSample(int lightIndex, int sampleIndex, vec3 receiver) {
  AreaLightUniform light = areaLighting_getLight(lightIndex);
  int grid = int(sqrt(float(areaLighting.sampleCount)));
  vec2 coordinate = (vec2(float(sampleIndex % grid), float(sampleIndex / grid)) + 0.5) / float(grid);
  float area = 4.0 * length(light.halfAxisX) * length(light.halfAxisY);
  if (light.disk != 0) {
    float radius = sqrt(coordinate.y);
    float angle = coordinate.x * 6.28318530718;
    coordinate = radius * vec2(cos(angle), sin(angle));
    area *= 0.785398163397;
  } else {
    coordinate = coordinate * 2.0 - 1.0;
  }
  vec3 position = light.position + coordinate.x * light.halfAxisX + coordinate.y * light.halfAxisY;
  vec3 displacement = receiver - position;
  float distanceSquared = max(dot(displacement, displacement), 0.000001);
  float emissionCosine = max(dot(light.normal, displacement * inversesqrt(distanceSquared)), 0.0);
  return PointLight(light.color * (area * emissionCosine / (float(areaLighting.sampleCount) * distanceSquared)), position, vec3(1.0, 0.0, 0.0));
}
`,yb=`
struct AreaLightingUniforms {
  lightCount: i32,
  sampleCount: i32,
  lights: array<AreaLightUniform, 4>,
};
@group(2) @binding(auto) var<uniform> areaLighting: AreaLightingUniforms;

fn areaLighting_getLightCount() -> i32 { return lighting.areaLightCount + areaLighting.lightCount; }
fn areaLighting_getLight(index: i32) -> AreaLightUniform {
  if (index < lighting.areaLightCount) { return lighting.areaLights[index]; }
  return areaLighting.lights[index - lighting.areaLightCount];
}

fn areaLighting_getSample(lightIndex: i32, sampleIndex: i32, receiver: vec3f) -> PointLight {
  let light = areaLighting_getLight(lightIndex);
  let grid = i32(sqrt(f32(areaLighting.sampleCount)));
  var coordinate = (vec2f(f32(sampleIndex % grid), f32(sampleIndex / grid)) + 0.5) / f32(grid);
  var area = 4.0 * length(light.halfAxisX) * length(light.halfAxisY);
  if (light.disk != 0) {
    let radius = sqrt(coordinate.y);
    let angle = coordinate.x * 6.28318530718;
    coordinate = radius * vec2f(cos(angle), sin(angle));
    area *= 0.785398163397;
  } else {
    coordinate = coordinate * 2.0 - 1.0;
  }
  let position = light.position + coordinate.x * light.halfAxisX + coordinate.y * light.halfAxisY;
  let displacement = receiver - position;
  let distanceSquared = max(dot(displacement, displacement), 0.000001);
  let emissionCosine = max(dot(light.normal, displacement * inverseSqrt(distanceSquared)), 0.0);
  return PointLight(light.color * (area * emissionCosine / (f32(areaLighting.sampleCount) * distanceSquared)), position, vec3f(1.0, 0.0, 0.0));
}
`;var Mp={name:"areaLighting",props:{},uniforms:{},dependencies:[Ea],defaultUniforms:{lightCount:0,sampleCount:64,lights:Array.from({length:yi},vp)},uniformTypes:{lightCount:"i32",sampleCount:"i32",lights:[hu,yi]},bindingLayout:[{name:"areaLighting",group:2},{name:"areaLTCMatrix",group:2},{name:"areaLTCAmplitude",group:2}],source:yb+gb,vs:wp+Sp,fs:wp+Sp,getUniforms(t={}){let e=t.lights||[];return{lightCount:Math.min(e.length,yi),sampleCount:t.sampleCount||64,lights:Ta(e,t.useByteColors)}}};var bb=`out vec3 pbr_vPosition;
out vec2 pbr_vUV0;
out vec2 pbr_vUV1;

#ifdef HAS_NORMALS
# ifdef HAS_TANGENTS
out mat3 pbr_vTBN;
# else
out vec3 pbr_vNormal;
# endif
#endif

// The caller supplies surface data in the same coordinate space as lighting and camera.
void pbr_setSurfaceInputs(vec3 position, vec3 normal, mat3 tangentFrame, vec2 uv0, vec2 uv1) {
  pbr_vPosition = position;
#ifdef HAS_NORMALS
#ifdef HAS_TANGENTS
  pbr_vTBN = tangentFrame;
#else
  pbr_vNormal = normal;
#endif
#endif
  pbr_vUV0 = uv0;
  pbr_vUV1 = uv1;
}

#ifndef PBR_USE_EXPLICIT_SURFACE
void pbr_setPositionNormalTangentUV(vec4 position, vec4 normal, vec4 tangent, vec2 uv0, vec2 uv1) {
  vec4 transformedPosition = pbrProjection.modelMatrix * position;
  vec3 transformedNormal = vec3(0.0, 0.0, 1.0);
  mat3 tangentFrame = mat3(1.0);
#ifdef HAS_NORMALS
  transformedNormal = normalize(vec3(pbrProjection.normalMatrix * vec4(normal.xyz, 0.0)));
#ifdef HAS_TANGENTS
  vec3 transformedTangent = normalize(vec3(pbrProjection.modelMatrix * vec4(tangent.xyz, 0.0)));
  vec3 bitangent = cross(transformedNormal, transformedTangent) * tangent.w;
  tangentFrame = mat3(transformedTangent, bitangent, transformedNormal);
#endif
#endif
#ifndef HAS_UV
  uv0 = vec2(0.0);
#endif
  pbr_setSurfaceInputs(transformedPosition.xyz / transformedPosition.w, transformedNormal, tangentFrame, uv0, uv1);
}
#endif
`,vb=`precision highp float;

layout(std140) uniform pbrMaterialUniforms {
  // Material is unlit
  bool unlit;

  // Base color map
  bool baseColorMapEnabled;
  vec4 baseColorFactor;

  bool normalMapEnabled;  
  float normalScale; // #ifdef HAS_NORMALMAP

  bool emissiveMapEnabled;
  vec3 emissiveFactor; // #ifdef HAS_EMISSIVEMAP

  vec2 metallicRoughnessValues;
  bool metallicRoughnessMapEnabled;

  bool occlusionMapEnabled;
  float occlusionStrength; // #ifdef HAS_OCCLUSIONMAP
  
  bool alphaCutoffEnabled;
  float alphaCutoff; // #ifdef ALPHA_CUTOFF

  vec3 specularColorFactor;
  float specularIntensityFactor;
  bool specularColorMapEnabled;
  bool specularIntensityMapEnabled;

  float ior;

  float transmissionFactor;
  bool transmissionMapEnabled;

  float thicknessFactor;
  float attenuationDistance;
  vec3 attenuationColor;

  float clearcoatFactor;
  float clearcoatRoughnessFactor;
  bool clearcoatMapEnabled;
  bool clearcoatRoughnessMapEnabled;

  vec3 sheenColorFactor;
  float sheenRoughnessFactor;
  bool sheenColorMapEnabled;
  bool sheenRoughnessMapEnabled;

  float iridescenceFactor;
  float iridescenceIor;
  vec2 iridescenceThicknessRange;
  bool iridescenceMapEnabled;

  float anisotropyStrength;
  float anisotropyRotation;
  vec2 anisotropyDirection;
  bool anisotropyMapEnabled;

  float emissiveStrength;
  float dispersion;
  
  // IBL
  bool IBLenabled;
  vec2 scaleIBLAmbient; // #ifdef USE_IBL
  
  // debugging flags used for shader output of intermediate PBR variables
  // #ifdef PBR_DEBUG
  vec4 scaleDiffBaseMR;
  vec4 scaleFGDSpec;
  // #endif

  int baseColorUVSet;
  mat3 baseColorUVTransform;
  int metallicRoughnessUVSet;
  mat3 metallicRoughnessUVTransform;
  int normalUVSet;
  mat3 normalUVTransform;
  int occlusionUVSet;
  mat3 occlusionUVTransform;
  int emissiveUVSet;
  mat3 emissiveUVTransform;
  int specularColorUVSet;
  mat3 specularColorUVTransform;
  int specularIntensityUVSet;
  mat3 specularIntensityUVTransform;
  int transmissionUVSet;
  mat3 transmissionUVTransform;
  int thicknessUVSet;
  mat3 thicknessUVTransform;
  int clearcoatUVSet;
  mat3 clearcoatUVTransform;
  int clearcoatRoughnessUVSet;
  mat3 clearcoatRoughnessUVTransform;
  int clearcoatNormalUVSet;
  mat3 clearcoatNormalUVTransform;
  int sheenColorUVSet;
  mat3 sheenColorUVTransform;
  int sheenRoughnessUVSet;
  mat3 sheenRoughnessUVTransform;
  int iridescenceUVSet;
  mat3 iridescenceUVTransform;
  int iridescenceThicknessUVSet;
  mat3 iridescenceThicknessUVTransform;
  int anisotropyUVSet;
  mat3 anisotropyUVTransform;

  float bumpFactor;
  bool bumpMapEnabled;
  float diffuseTransmissionFactor;
  bool diffuseTransmissionMapEnabled;
  vec3 diffuseTransmissionColorFactor;
  bool diffuseTransmissionColorMapEnabled;
  vec3 multiscatterColorFactor;
  bool multiscatterColorMapEnabled;
  float scatterAnisotropy;

  int bumpUVSet;
  mat3 bumpUVTransform;
  int diffuseTransmissionUVSet;
  mat3 diffuseTransmissionUVTransform;
  int diffuseTransmissionColorUVSet;
  mat3 diffuseTransmissionColorUVTransform;
  int multiscatterColorUVSet;
  mat3 multiscatterColorUVTransform;
  bool lightmapMapEnabled;
  float lightmapIntensity;
  int lightmapUVSet;
  mat3 lightmapUVTransform;
  float scatterStrengthFactor;
} pbrMaterial;

// Samplers
#ifdef HAS_BASECOLORMAP
uniform sampler2D pbr_baseColorSampler;
#endif
#ifdef HAS_NORMALMAP
uniform sampler2D pbr_normalSampler;
#endif
#ifdef HAS_EMISSIVEMAP
uniform sampler2D pbr_emissiveSampler;
#endif
#ifdef HAS_LIGHTMAP
uniform sampler2D pbr_lightmapSampler;
#endif
#ifdef HAS_METALROUGHNESSMAP
uniform sampler2D pbr_metallicRoughnessSampler;
#endif
#ifdef HAS_OCCLUSIONMAP
uniform sampler2D pbr_occlusionSampler;
#endif
#ifdef HAS_SPECULARCOLORMAP
uniform sampler2D pbr_specularColorSampler;
#endif
#ifdef HAS_SPECULARINTENSITYMAP
uniform sampler2D pbr_specularIntensitySampler;
#endif
#ifdef HAS_TRANSMISSIONMAP
uniform sampler2D pbr_transmissionSampler;
#endif
#ifdef HAS_THICKNESSMAP
uniform sampler2D pbr_thicknessSampler;
#endif
#ifdef HAS_CLEARCOATMAP
uniform sampler2D pbr_clearcoatSampler;
#endif
#ifdef HAS_CLEARCOATROUGHNESSMAP
uniform sampler2D pbr_clearcoatRoughnessSampler;
#endif
#ifdef HAS_CLEARCOATNORMALMAP
uniform sampler2D pbr_clearcoatNormalSampler;
#endif
#ifdef HAS_SHEENCOLORMAP
uniform sampler2D pbr_sheenColorSampler;
#endif
#ifdef HAS_SHEENROUGHNESSMAP
uniform sampler2D pbr_sheenRoughnessSampler;
#endif
#ifdef HAS_IRIDESCENCEMAP
uniform sampler2D pbr_iridescenceSampler;
#endif
#ifdef HAS_IRIDESCENCETHICKNESSMAP
uniform sampler2D pbr_iridescenceThicknessSampler;
#endif
#ifdef HAS_ANISOTROPYMAP
uniform sampler2D pbr_anisotropySampler;
#endif
#ifdef HAS_BUMPMAP
uniform sampler2D pbr_bumpSampler;
#endif
#ifdef HAS_DIFFUSETRANSMISSIONMAP
uniform sampler2D pbr_diffuseTransmissionSampler;
#endif
#ifdef HAS_DIFFUSETRANSMISSIONCOLORMAP
uniform sampler2D pbr_diffuseTransmissionColorSampler;
#endif
#ifdef HAS_MULTISCATTERCOLORMAP
uniform sampler2D pbr_multiscatterColorSampler;
#endif
// Inputs from vertex shader

in vec3 pbr_vPosition;
in vec2 pbr_vUV0;
in vec2 pbr_vUV1;

#ifdef HAS_NORMALS
#ifdef HAS_TANGENTS
in mat3 pbr_vTBN;
#else
in vec3 pbr_vNormal;
#endif
#endif

// Encapsulate the various inputs used by the various functions in the shading equation
// We store values in this struct to simplify the integration of alternative implementations
// of the shading terms, outlined in the Readme.MD Appendix.
struct PBRInfo {
  float NdotL;                  // cos angle between normal and light direction
  float NdotV;                  // cos angle between normal and view direction
  float NdotH;                  // cos angle between normal and half vector
  float LdotH;                  // cos angle between light direction and half vector
  float VdotH;                  // cos angle between view direction and half vector
  float perceptualRoughness;    // roughness value, as authored by the model creator (input to shader)
  float metalness;              // metallic value at the surface
  vec3 reflectance0;            // full reflectance color (normal incidence angle)
  vec3 reflectance90;           // reflectance color at grazing angle
  float alphaRoughness;         // roughness mapped to a more linear change in the roughness (proposed by [2])
  vec3 diffuseColor;            // color contribution from diffuse lighting
  vec3 specularColor;           // color contribution from specular lighting
  vec3 n;                       // normal at surface point
  vec3 v;                       // vector from surface point to camera
  vec3 l;                       // direction from the surface toward the current light
  vec3 h;                       // half vector between the current light and camera
};

const float M_PI = 3.141592653589793;
const float c_MinRoughness = 0.04;

// Widen sub-pixel specular lobes using the screen-space normal footprint.
// This is geometric specular antialiasing: the normal variance is converted
// into an additional squared perceptual roughness before evaluating BRDFs.
float widenSpecularRoughness(float perceptualRoughness, vec3 normal)
{
  vec3 normalDerivativeX = dFdx(normal);
  vec3 normalDerivativeY = dFdy(normal);
  float normalVariance =
    dot(normalDerivativeX, normalDerivativeX) +
    dot(normalDerivativeY, normalDerivativeY);
  float kernelRoughnessSquared = min(2.0 * normalVariance, 1.0);
  return clamp(
    sqrt(perceptualRoughness * perceptualRoughness + kernelRoughnessSquared),
    c_MinRoughness,
    1.0
  );
}

vec3 calculateFinalColor(PBRInfo pbrInfo, vec3 lightColor);

vec4 SRGBtoLINEAR(vec4 srgbIn)
{
#ifdef MANUAL_SRGB
#ifdef SRGB_FAST_APPROXIMATION
  vec3 linOut = pow(srgbIn.xyz,vec3(2.2));
#else // SRGB_FAST_APPROXIMATION
  vec3 bLess = step(vec3(0.04045),srgbIn.xyz);
  vec3 linOut = mix( srgbIn.xyz/vec3(12.92), pow((srgbIn.xyz+vec3(0.055))/vec3(1.055),vec3(2.4)), bLess );
#endif //SRGB_FAST_APPROXIMATION
  return vec4(linOut,srgbIn.w);;
#else //MANUAL_SRGB
  return srgbIn;
#endif //MANUAL_SRGB
}

vec2 getMaterialUV(int uvSet, mat3 uvTransform)
{
  vec2 baseUV = uvSet == 1 ? pbr_vUV1 : pbr_vUV0;
  return (uvTransform * vec3(baseUV, 1.0)).xy;
}

// Returns the linear base color texel, with white as the disabled-map multiplier.
vec4 pbr_sampleBaseColorMap()
{
#ifdef HAS_BASECOLORMAP
  if (pbrMaterial.baseColorMapEnabled) {
    vec2 uv = getMaterialUV(pbrMaterial.baseColorUVSet, pbrMaterial.baseColorUVTransform);
    return SRGBtoLINEAR(texture(pbr_baseColorSampler, uv));
  }
#endif
  return vec4(1.0);
}

// Returns the metallic-roughness texel, with white as the disabled-map multiplier.
vec4 pbr_sampleMetallicRoughnessMap()
{
#ifdef HAS_METALROUGHNESSMAP
  if (pbrMaterial.metallicRoughnessMapEnabled) {
    vec2 uv = getMaterialUV(
      pbrMaterial.metallicRoughnessUVSet,
      pbrMaterial.metallicRoughnessUVTransform
    );
    return texture(pbr_metallicRoughnessSampler, uv);
  }
#endif
  return vec4(1.0);
}

// Build the tangent basis from interpolated attributes or screen-space derivatives.
mat3 getTBN(vec2 uv)
{
#ifndef HAS_TANGENTS
  vec3 pos_dx = dFdx(pbr_vPosition);
  vec3 pos_dy = dFdy(pbr_vPosition);
  vec3 tex_dx = dFdx(vec3(uv, 0.0));
  vec3 tex_dy = dFdy(vec3(uv, 0.0));
  float uvDeterminant = tex_dx.s * tex_dy.t - tex_dy.s * tex_dx.t;
  // Texture coordinates that do not vary across the pixel give no tangent direction, and the
  // division would be 0 / 0. Constant or collapsed UVs and a missing TEXCOORD_0 all do this.
  // Use the screen-space x direction instead, as the Khronos sample renderer does, so the
  // normal stays finite.
  vec3 t = pos_dx;
  if (uvDeterminant != 0.0) {
    t = (tex_dy.t * pos_dx - tex_dx.t * pos_dy) / uvDeterminant;
  }

#ifdef HAS_NORMALS
  vec3 ng = normalize(pbr_vNormal);
#else
  vec3 ng = cross(pos_dx, pos_dy);
#endif

  t = t - ng * dot(ng, t);
  // The fallback derivative can be parallel to an authored shading normal. Rounding then leaves a
  // tiny residual instead of zero, so compare it with the derivative it was projected from.
  if (uvDeterminant == 0.0 && dot(t, t) <= 1.0e-6 * dot(pos_dx, pos_dx)) {
    vec3 axis = abs(ng.x) < 0.5 ? vec3(1.0, 0.0, 0.0) : vec3(0.0, 1.0, 0.0);
    t = cross(ng, axis);
  }
  t = normalize(t);
  vec3 b = normalize(cross(ng, t));
  mat3 tbn = mat3(t, b, ng);
#else // HAS_TANGENTS
  mat3 tbn = pbr_vTBN;
#endif

#ifdef DOUBLE_SIDED
#ifdef HAS_NORMALS
  // Derivative normals already face the viewer; only flip an authored basis.
  if (!gl_FrontFacing) tbn = mat3(-tbn[0], -tbn[1], -tbn[2]);
#endif
#endif
  return tbn;
}

// Find the normal for this fragment, pulling either from a predefined normal map
// or from the interpolated mesh normal and tangent attributes.
vec3 getMappedNormal(sampler2D normalSampler, mat3 tbn, float normalScale, vec2 uv)
{
  vec3 n = texture(normalSampler, uv).rgb;
  return normalize(tbn * ((2.0 * n - 1.0) * vec3(normalScale, normalScale, 1.0)));
}

vec3 getNormal(mat3 tbn, vec2 uv)
{
  // The tbn matrix is linearly interpolated, so we need to re-normalize
  vec3 n = normalize(tbn[2].xyz);
#ifdef HAS_NORMALMAP
  if (pbrMaterial.normalMapEnabled) {
    n = getMappedNormal(pbr_normalSampler, tbn, pbrMaterial.normalScale, uv);
  }
#endif

#ifdef HAS_BUMPMAP
  vec2 bumpUV = getMaterialUV(pbrMaterial.bumpUVSet, pbrMaterial.bumpUVTransform);
  vec2 bumpTexelSize = 1.0 / vec2(textureSize(pbr_bumpSampler, 0));
  float bumpHeight = texture(pbr_bumpSampler, bumpUV).r;
  vec2 bumpGradient = vec2(
    texture(pbr_bumpSampler, bumpUV + vec2(bumpTexelSize.x, 0.0)).r - bumpHeight,
    texture(pbr_bumpSampler, bumpUV + vec2(0.0, bumpTexelSize.y)).r - bumpHeight
  );
  n = normalize(n - pbrMaterial.bumpFactor *
    (tbn[0] * bumpGradient.x + tbn[1] * bumpGradient.y));
#endif

  return n;
}

vec3 getClearcoatNormal(mat3 tbn, vec3 baseNormal, vec2 uv)
{
#ifdef HAS_CLEARCOATNORMALMAP
  return getMappedNormal(pbr_clearcoatNormalSampler, tbn, 1.0, uv);
#else
  return baseNormal;
#endif
}

// Calculation of the lighting contribution from an optional Image Based Light source.
// Precomputed Environment Maps are required uniform inputs and are computed as outlined in [1].
// See our README.md on Environment Maps [3] for additional discussion.
#ifdef USE_IBL
/** Maps a shading-space direction into the cubemap basis, then applies environment yaw. */
vec3 pbr_getEnvironmentDirection(vec3 direction, mat3 shadingToEnvironment) {
  vec3 environmentDirection = shadingToEnvironment * direction;
#ifdef USE_SCENE_ENVIRONMENT
  float rotationSine = sin(pbrScene.environmentRotation);
  float rotationCosine = cos(pbrScene.environmentRotation);
  mat2 environmentRotation = mat2(rotationCosine, rotationSine, -rotationSine, rotationCosine);
  return vec3(environmentRotation * environmentDirection.xz, environmentDirection.y).xzy;
#else
  return environmentDirection;
#endif
}

vec3 getIBLContribution(PBRInfo pbrInfo, vec3 n, vec3 reflection, mat3 shadingToEnvironment)
{
#ifdef USE_SCENE_ENVIRONMENT
  float maximumMipLevel = max(pbrScene.environmentMipCount - 1.0, 0.0);
#else
  float maximumMipLevel = 9.0;
#endif
  vec3 environmentNormal = pbr_getEnvironmentDirection(n, shadingToEnvironment);
  vec3 environmentReflection = pbr_getEnvironmentDirection(reflection, shadingToEnvironment);
  float lod = pbrInfo.perceptualRoughness * maximumMipLevel;
  // retrieve a scale and bias to F0. See [1], Figure 3
  vec4 brdfSample = texture(pbr_brdfLUT,
    vec2(pbrInfo.NdotV, 1.0 - pbrInfo.perceptualRoughness));
  vec4 diffuseSample = texture(pbr_diffuseEnvSampler, environmentNormal);

#ifdef USE_TEX_LOD
  vec4 specularSample = textureLod(pbr_specularEnvSampler, environmentReflection, lod);
#else
  vec4 specularSample = texture(pbr_specularEnvSampler, environmentReflection);
#endif

#ifdef USE_SCENE_ENVIRONMENT
  vec3 brdf = brdfSample.rgb;
  vec3 diffuseLight = diffuseSample.rgb;
  vec3 specularLight = specularSample.rgb;
#else
  vec3 brdf = SRGBtoLINEAR(brdfSample).rgb;
  vec3 diffuseLight = SRGBtoLINEAR(diffuseSample).rgb;
  vec3 specularLight = SRGBtoLINEAR(specularSample).rgb;
#endif

  vec3 diffuse = diffuseLight * pbrInfo.diffuseColor;
  vec3 specular = specularLight * (pbrInfo.specularColor * brdf.x + brdf.y);

  // For presentation, this allows us to disable IBL terms
  diffuse *= pbrMaterial.scaleIBLAmbient.x;
  specular *= pbrMaterial.scaleIBLAmbient.y;

#ifdef USE_SCENE_ENVIRONMENT
  return (diffuse + specular) * max(pbrScene.environmentIntensity, 0.0);
#else
  return diffuse + specular;
#endif
}
#endif

// Basic Lambertian diffuse
// Implementation from Lambert's Photometria https://archive.org/details/lambertsphotome00lambgoog
// See also [1], Equation 1
vec3 diffuse(PBRInfo pbrInfo)
{
  return pbrInfo.diffuseColor / M_PI;
}

// The following equation models the Fresnel reflectance term of the spec equation (aka F())
// Implementation of fresnel from [4], Equation 15
vec3 specularReflection(PBRInfo pbrInfo)
{
  return pbrInfo.reflectance0 +
    (pbrInfo.reflectance90 - pbrInfo.reflectance0) *
    pow(clamp(1.0 - pbrInfo.VdotH, 0.0, 1.0), 5.0);
}

// This calculates the specular geometric attenuation (aka G()),
// where rougher material will reflect less light back to the viewer.
// This implementation is based on [1] Equation 4, and we adopt their modifications to
// alphaRoughness as input as originally proposed in [2].
float geometricOcclusion(PBRInfo pbrInfo)
{
  float NdotL = pbrInfo.NdotL;
  float NdotV = pbrInfo.NdotV;
  float r = pbrInfo.alphaRoughness;

  float attenuationL = 2.0 * NdotL / (NdotL + sqrt(r * r + (1.0 - r * r) * (NdotL * NdotL)));
  float attenuationV = 2.0 * NdotV / (NdotV + sqrt(r * r + (1.0 - r * r) * (NdotV * NdotV)));
  return attenuationL * attenuationV;
}

// The following equation(s) model the distribution of microfacet normals across
// the area being drawn (aka D())
// Implementation from "Average Irregularity Representation of a Roughened Surface
// for Ray Reflection" by T. S. Trowbridge, and K. P. Reitz
// Follows the distribution function recommended in the SIGGRAPH 2013 course notes
// from EPIC Games [1], Equation 3.
float microfacetDistribution(PBRInfo pbrInfo)
{
  float roughnessSq = pbrInfo.alphaRoughness * pbrInfo.alphaRoughness;
  float f = (pbrInfo.NdotH * roughnessSq - pbrInfo.NdotH) * pbrInfo.NdotH + 1.0;
  return roughnessSq / (M_PI * f * f);
}

float maxComponent(vec3 value)
{
  return max(max(value.r, value.g), value.b);
}

float getDielectricF0(float ior)
{
  float clampedIor = max(ior, 1.0);
  float ratio = (clampedIor - 1.0) / (clampedIor + 1.0);
  return ratio * ratio;
}

vec2 normalizeDirection(vec2 direction)
{
  float directionLength = length(direction);
  return directionLength > 0.0001 ? direction / directionLength : vec2(1.0, 0.0);
}

vec2 rotateDirection(vec2 direction, float rotation)
{
  float s = sin(rotation);
  float c = cos(rotation);
  return vec2(direction.x * c - direction.y * s, direction.x * s + direction.y * c);
}

vec3 encodeLinearSRGB(vec3 linearColor)
{
  vec3 positiveColor = max(linearColor, vec3(0.0));
  return mix(
    positiveColor * 12.92,
    1.055 * pow(positiveColor, vec3(1.0 / 2.4)) - 0.055,
    greaterThan(positiveColor, vec3(0.0031308))
  );
}

vec3 toneMapKhronosPBRNeutral(vec3 color)
{
  const float startCompression = 0.76;
  float darkestChannel = min(color.r, min(color.g, color.b));
  float offset = darkestChannel < 0.08
    ? darkestChannel - 6.25 * darkestChannel * darkestChannel
    : 0.04;
  color -= vec3(offset);

  float peak = maxComponent(color);
  if (peak < startCompression) {
    return color;
  }

  float compressionRange = 1.0 - startCompression;
  float compressedPeak = 1.0 - compressionRange * compressionRange /
    (peak + compressionRange - startCompression);
  color *= compressedPeak / max(peak, 0.0001);
  float desaturation = 1.0 - 1.0 / (0.15 * (peak - compressedPeak) + 1.0);
  return mix(color, vec3(compressedPeak), desaturation);
}

vec3 applySceneColorManagement(vec3 sceneColor)
{
#ifdef USE_SCENE_COLOR_MANAGEMENT
  vec3 color = max(sceneColor, vec3(0.0)) * max(pbrScene.exposure, 0.0);
  if (pbrScene.toneMapMode == 1) {
    color /= vec3(1.0) + color;
  } else if (pbrScene.toneMapMode == 2) {
    color = toneMapKhronosPBRNeutral(color);
  } else if (pbrScene.toneMapMode == 3) {
    color = clamp(
      (color * (2.51 * color + 0.03)) / (color * (2.43 * color + 0.59) + 0.14),
      vec3(0.0),
      vec3(1.0)
    );
  }
  return pbrScene.outputEncoding == 0 ? color : encodeLinearSRGB(color);
#else
  return pow(max(sceneColor, vec3(0.0)), vec3(1.0 / 2.2));
#endif
}

float dielectricSchlick(float reflectance, float cosine)
{
  return reflectance + (1.0 - reflectance) * pow(clamp(1.0 - cosine, 0.0, 1.0), 5.0);
}

vec3 evaluateIridescenceSensitivity(float opticalPathDifference, vec3 phaseShift)
{
  float phase = 2.0 * M_PI * opticalPathDifference * 1.0e-9;
  vec3 sensitivity = vec3(5.4856e-13, 4.4201e-13, 5.2481e-13);
  vec3 position = vec3(1.6810e6, 1.7953e6, 2.2084e6);
  vec3 variance = vec3(4.3278e9, 9.3046e9, 6.6121e9);
  vec3 xyz = sensitivity * sqrt(2.0 * M_PI * variance) *
    cos(position * phase + phaseShift) * exp(-phase * phase * variance);
  xyz.x += 9.7470e-14 * sqrt(2.0 * M_PI * 4.5282e9) *
    cos(2.2399e6 * phase + phaseShift.x) * exp(-4.5282e9 * phase * phase);
  xyz /= 1.0685e-7;
  return mat3(
    3.2404542, -0.9692660, 0.0556434,
    -1.5371385, 1.8760108, -0.2040259,
    -0.4985314, 0.0415560, 1.0572252
  ) * xyz;
}

vec3 getIridescenceTint(float iridescence, float thickness, float NdotV, vec3 baseReflectance)
{
  if (iridescence <= 0.0 || thickness <= 0.0) {
    return baseReflectance;
  }

  float filmIor = max(pbrMaterial.iridescenceIor, 1.0);
  float sineSquared = (1.0 - NdotV * NdotV) / (filmIor * filmIor);
  float cosineSquared = 1.0 - sineSquared;
  if (cosineSquared <= 0.0) {
    return mix(baseReflectance, vec3(1.0), iridescence);
  }
  float filmCosine = sqrt(cosineSquared);
  float firstInterfaceReflectance = dielectricSchlick(getDielectricF0(filmIor), NdotV);
  float transmittedEnergy = 1.0 - firstInterfaceReflectance;

  vec3 baseIor = (vec3(1.0) + sqrt(clamp(baseReflectance, vec3(0.0), vec3(0.9999)))) /
    (vec3(1.0) - sqrt(clamp(baseReflectance, vec3(0.0), vec3(0.9999))));
  vec3 secondInterfaceF0 = (baseIor - vec3(filmIor)) / (baseIor + vec3(filmIor));
  secondInterfaceF0 *= secondInterfaceF0;
  vec3 secondInterfaceReflectance = secondInterfaceF0 +
    (vec3(1.0) - secondInterfaceF0) * pow(1.0 - filmCosine, 5.0);
  vec3 phaseShift = vec3(M_PI);
  phaseShift += mix(vec3(0.0), vec3(M_PI), lessThan(baseIor, vec3(filmIor)));
  float opticalPathDifference = 2.0 * filmIor * thickness * filmCosine;
  vec3 combinedReflectance = clamp(
    firstInterfaceReflectance * secondInterfaceReflectance,
    vec3(0.00001),
    vec3(0.9999)
  );
  vec3 recurringAmplitude = sqrt(combinedReflectance);
  vec3 interfaceResponse = transmittedEnergy * transmittedEnergy * secondInterfaceReflectance /
    (vec3(1.0) - combinedReflectance);
  vec3 reflectedSpectrum = vec3(firstInterfaceReflectance) + interfaceResponse;
  vec3 harmonicAmplitude = interfaceResponse - vec3(transmittedEnergy);
  for (int harmonic = 1; harmonic <= 2; harmonic++) {
    harmonicAmplitude *= recurringAmplitude;
    reflectedSpectrum += harmonicAmplitude * 2.0 * evaluateIridescenceSensitivity(
      float(harmonic) * opticalPathDifference,
      float(harmonic) * phaseShift
    );
  }
  return mix(baseReflectance, clamp(reflectedSpectrum, vec3(0.0), vec3(1.0)), iridescence);
}

vec3 getVolumeAttenuation(float thickness)
{
  if (thickness <= 0.0) {
    return vec3(1.0);
  }

  vec3 attenuationCoefficient =
    -log(max(pbrMaterial.attenuationColor, vec3(0.0001))) /
    max(pbrMaterial.attenuationDistance, 0.0001);
  return exp(-attenuationCoefficient * thickness);
}

// KHR_materials_volume_scatter is an active draft. This evaluates a local,
// thickness-aware single-scattering approximation rather than random walk.
vec3 getDiffuseTransmissionAttenuation(
  PBRInfo pbrInfo,
  vec3 multiscatterColor,
  float thickness
)
{
  vec3 volumeAttenuation = getVolumeAttenuation(thickness);
  float scatteringStrength = maxComponent(multiscatterColor);
  if (thickness <= 0.0 || scatteringStrength <= 0.0001) {
    return volumeAttenuation;
  }

  float anisotropy = clamp(pbrMaterial.scatterAnisotropy, -0.95, 0.95);
  float scatteringCosine = clamp(dot(-pbrInfo.v, pbrInfo.l), -1.0, 1.0);
  float phaseDenominator = max(
    1.0 + anisotropy * anisotropy - 2.0 * anisotropy * scatteringCosine,
    0.0001
  );
  float phaseWeight = clamp(
    (1.0 - anisotropy * anisotropy) / pow(phaseDenominator, 1.5),
    0.0,
    4.0
  );
  float scatteringDepth = thickness / max(pbrMaterial.attenuationDistance, 0.0001);
  float scatteringProbability = 1.0 - exp(-scatteringDepth);
  vec3 scatteringColor = clamp(multiscatterColor, vec3(0.0), vec3(1.0));
  return mix(
    volumeAttenuation,
    volumeAttenuation * mix(vec3(1.0), scatteringColor * phaseWeight, scatteringColor),
    scatteringProbability
  );
}

vec3 calculateDiffuseTransmissionLight(
  PBRInfo pbrInfo,
  vec3 lightColor,
  vec3 diffuseTransmissionColor,
  float diffuseTransmission,
  vec3 multiscatterColor,
  float thickness
)
{
  float oppositeHemisphere = max(dot(-pbrInfo.n, pbrInfo.l), 0.0);
  if (oppositeHemisphere <= 0.0 || diffuseTransmission <= 0.0) {
    return vec3(0.0);
  }

  vec3 nonReflectedEnergy = vec3(1.0) - clamp(pbrInfo.reflectance0, vec3(0.0), vec3(1.0));
  vec3 attenuatedColor = getDiffuseTransmissionAttenuation(
    pbrInfo,
    multiscatterColor,
    thickness
  );
  return lightColor * diffuseTransmissionColor * nonReflectedEnergy *
    attenuatedColor * (diffuseTransmission * oppositeHemisphere / M_PI);
}

#ifdef USE_IBL
vec3 calculateDiffuseTransmissionIBL(
  PBRInfo pbrInfo,
  vec3 diffuseTransmissionColor,
  float diffuseTransmission,
  vec3 multiscatterColor,
  float thickness,
  mat3 shadingToEnvironment
)
{
  if (diffuseTransmission <= 0.0) {
    return vec3(0.0);
  }

  vec3 oppositeNormal = pbr_getEnvironmentDirection(-pbrInfo.n, shadingToEnvironment);
#ifdef USE_SCENE_ENVIRONMENT
  vec3 environmentColor = texture(pbr_diffuseEnvSampler, oppositeNormal).rgb *
    max(pbrScene.environmentIntensity, 0.0);
#else
  vec3 environmentColor = SRGBtoLINEAR(texture(pbr_diffuseEnvSampler, oppositeNormal)).rgb;
#endif
  vec3 nonReflectedEnergy = vec3(1.0) - clamp(pbrInfo.reflectance0, vec3(0.0), vec3(1.0));
  return environmentColor * diffuseTransmissionColor * nonReflectedEnergy *
    getDiffuseTransmissionAttenuation(pbrInfo, multiscatterColor, thickness) *
    diffuseTransmission * pbrMaterial.scaleIBLAmbient.x;
}
#endif

#ifdef USE_TRANSMISSION_FRAMEBUFFER
vec3 sampleTransmittedSceneColor(
  vec3 position,
  vec3 normal,
  vec3 viewDirection,
  float thickness,
  float perceptualRoughness,
  float indexOfRefraction
)
{
  vec3 refractionDirection = refract(
    -viewDirection,
    normal,
    1.0 / max(indexOfRefraction, 1.0)
  );
  vec3 refractedPosition = position + refractionDirection * thickness;
  vec4 clipPosition = pbrScene.projectionMatrix *
    pbrScene.viewMatrix * vec4(refractedPosition, 1.0);
  vec2 textureCoordinate = clipPosition.xy / max(clipPosition.w, 0.0001) * 0.5 + 0.5;
  textureCoordinate = clamp(textureCoordinate, vec2(0.001), vec2(0.999));

  vec2 blurRadius = perceptualRoughness * perceptualRoughness * 8.0 /
    max(pbrScene.framebufferSize, vec2(1.0));
  vec3 sceneColor = texture(pbr_transmissionFramebufferSampler, textureCoordinate).rgb * 0.4;
  sceneColor += texture(
    pbr_transmissionFramebufferSampler,
    textureCoordinate + vec2(blurRadius.x, 0.0)
  ).rgb * 0.15;
  sceneColor += texture(
    pbr_transmissionFramebufferSampler,
    textureCoordinate - vec2(blurRadius.x, 0.0)
  ).rgb * 0.15;
  sceneColor += texture(
    pbr_transmissionFramebufferSampler,
    textureCoordinate + vec2(0.0, blurRadius.y)
  ).rgb * 0.15;
  sceneColor += texture(
    pbr_transmissionFramebufferSampler,
    textureCoordinate - vec2(0.0, blurRadius.y)
  ).rgb * 0.15;
  return max(sceneColor, vec3(0.0));
}

vec3 getTransmittedSceneColor(
  vec3 position,
  vec3 normal,
  vec3 viewDirection,
  float thickness,
  float perceptualRoughness
)
{
  if (pbrMaterial.dispersion <= 0.0) {
    return sampleTransmittedSceneColor(
      position,
      normal,
      viewDirection,
      thickness,
      perceptualRoughness,
      pbrMaterial.ior
    );
  }

  float halfSpread = (max(pbrMaterial.ior, 1.0) - 1.0) * 0.025 * pbrMaterial.dispersion;
  vec3 indicesOfRefraction = max(
    vec3(pbrMaterial.ior - halfSpread, pbrMaterial.ior, pbrMaterial.ior + halfSpread),
    vec3(1.0)
  );
  return vec3(
    sampleTransmittedSceneColor(
      position, normal, viewDirection, thickness, perceptualRoughness, indicesOfRefraction.r
    ).r,
    sampleTransmittedSceneColor(
      position, normal, viewDirection, thickness, perceptualRoughness, indicesOfRefraction.g
    ).g,
    sampleTransmittedSceneColor(
      position, normal, viewDirection, thickness, perceptualRoughness, indicesOfRefraction.b
    ).b
  );
}
#endif

PBRInfo createClearcoatPBRInfo(PBRInfo basePBRInfo, vec3 clearcoatNormal, float clearcoatRoughness)
{
  float perceptualRoughness = clamp(clearcoatRoughness, c_MinRoughness, 1.0);
  float alphaRoughness = perceptualRoughness * perceptualRoughness;
  float NdotV = clamp(abs(dot(clearcoatNormal, basePBRInfo.v)), 0.001, 1.0);

  return PBRInfo(
    basePBRInfo.NdotL,
    NdotV,
    basePBRInfo.NdotH,
    basePBRInfo.LdotH,
    basePBRInfo.VdotH,
    perceptualRoughness,
    0.0,
    vec3(0.04),
    vec3(1.0),
    alphaRoughness,
    vec3(0.0),
    vec3(0.04),
    clearcoatNormal,
    basePBRInfo.v,
    basePBRInfo.l,
    basePBRInfo.h
  );
}

vec3 calculateClearcoatContribution(
  PBRInfo pbrInfo,
  vec3 lightColor,
  vec3 clearcoatNormal,
  float clearcoatFactor,
  float clearcoatRoughness
) {
  if (clearcoatFactor <= 0.0) {
    return vec3(0.0);
  }

  PBRInfo clearcoatPBRInfo = createClearcoatPBRInfo(pbrInfo, clearcoatNormal, clearcoatRoughness);
  return calculateFinalColor(clearcoatPBRInfo, lightColor) * clearcoatFactor;
}

#ifdef USE_IBL
vec3 calculateClearcoatIBLContribution(
  PBRInfo pbrInfo,
  vec3 clearcoatNormal,
  vec3 reflection,
  float clearcoatFactor,
  float clearcoatRoughness,
  mat3 shadingToEnvironment
) {
  if (clearcoatFactor <= 0.0) {
    return vec3(0.0);
  }

  PBRInfo clearcoatPBRInfo = createClearcoatPBRInfo(pbrInfo, clearcoatNormal, clearcoatRoughness);
  return getIBLContribution(clearcoatPBRInfo, clearcoatNormal, reflection, shadingToEnvironment) * clearcoatFactor;
}
#endif

vec3 calculateSheenContribution(
  PBRInfo pbrInfo,
  vec3 lightColor,
  vec3 sheenColor,
  float sheenRoughness
) {
  if (maxComponent(sheenColor) <= 0.0) {
    return vec3(0.0);
  }

  float alpha = max(sheenRoughness * sheenRoughness, 0.0001);
  float inverseAlpha = 1.0 / alpha;
  float sineSquared = max(1.0 - pbrInfo.NdotH * pbrInfo.NdotH, 0.0);
  float distribution = (2.0 + inverseAlpha) * pow(sineSquared, inverseAlpha * 0.5) /
    (2.0 * M_PI);
  float visibility = 1.0 / max(
    4.0 * (pbrInfo.NdotL + pbrInfo.NdotV - pbrInfo.NdotL * pbrInfo.NdotV),
    0.0001
  );
  return pbrInfo.NdotL * lightColor * sheenColor * distribution * visibility *
    (1.0 - pbrInfo.metalness);
}

vec3 calculateAnisotropicLightColor(
  PBRInfo pbrInfo,
  vec3 lightColor,
  vec3 anisotropyTangent,
  float anisotropyStrength
) {
  if (anisotropyStrength <= 0.0) {
    return calculateFinalColor(pbrInfo, lightColor);
  }

  vec3 anisotropyBitangent = normalize(cross(pbrInfo.n, anisotropyTangent));
  float tangentRoughness = mix(
    pbrInfo.alphaRoughness,
    1.0,
    anisotropyStrength * anisotropyStrength
  );
  float bitangentRoughness = clamp(pbrInfo.alphaRoughness, 0.001, 1.0);
  float roughnessProduct = tangentRoughness * bitangentRoughness;
  vec3 distributionVector = vec3(
    bitangentRoughness * dot(anisotropyTangent, pbrInfo.h),
    tangentRoughness * dot(anisotropyBitangent, pbrInfo.h),
    roughnessProduct * pbrInfo.NdotH
  );
  float distributionFactor = roughnessProduct /
    max(dot(distributionVector, distributionVector), 1.0e-20);
  float distribution = roughnessProduct * distributionFactor * distributionFactor / M_PI;
  float viewMask = pbrInfo.NdotL * length(vec3(
    tangentRoughness * dot(anisotropyTangent, pbrInfo.v),
    bitangentRoughness * dot(anisotropyBitangent, pbrInfo.v),
    pbrInfo.NdotV
  ));
  float lightMask = pbrInfo.NdotV * length(vec3(
    tangentRoughness * dot(anisotropyTangent, pbrInfo.l),
    bitangentRoughness * dot(anisotropyBitangent, pbrInfo.l),
    pbrInfo.NdotL
  ));
  float visibility = clamp(0.5 / max(viewMask + lightMask, 0.000001), 0.0, 1.0);
  vec3 fresnel = specularReflection(pbrInfo);
  vec3 diffuseContribution = (vec3(1.0) - fresnel) * diffuse(pbrInfo);
  return pbrInfo.NdotL * lightColor *
    (diffuseContribution + fresnel * distribution * visibility);
}

vec3 getAnisotropicReflection(PBRInfo pbrInfo, vec3 anisotropyTangent, float anisotropyStrength)
{
  if (anisotropyStrength <= 0.0) {
    return -normalize(reflect(pbrInfo.v, pbrInfo.n));
  }
  vec3 anisotropyBitangent = normalize(cross(pbrInfo.n, anisotropyTangent));
  vec3 anisotropicNormal = normalize(cross(anisotropyBitangent, pbrInfo.v));
  anisotropicNormal = normalize(cross(anisotropicNormal, anisotropyBitangent));
  float bend = anisotropyStrength * (1.0 - pbrInfo.perceptualRoughness);
  return -normalize(reflect(pbrInfo.v, normalize(mix(pbrInfo.n, anisotropicNormal, bend))));
}

vec3 calculateMaterialLightColor(
  PBRInfo pbrInfo,
  vec3 lightColor,
  vec3 clearcoatNormal,
  float clearcoatFactor,
  float clearcoatRoughness,
  vec3 sheenColor,
  float sheenRoughness,
  vec3 anisotropyTangent,
  float anisotropyStrength
) {
  vec3 color = calculateAnisotropicLightColor(
    pbrInfo,
    lightColor,
    anisotropyTangent,
    anisotropyStrength
  );
  color += calculateClearcoatContribution(
    pbrInfo,
    lightColor,
    clearcoatNormal,
    clearcoatFactor,
    clearcoatRoughness
  );
  color += calculateSheenContribution(pbrInfo, lightColor, sheenColor, sheenRoughness);
  return color;
}

void PBRInfo_setAmbientLight(inout PBRInfo pbrInfo) {
  pbrInfo.NdotL = 1.0;
  pbrInfo.NdotH = 0.0;
  pbrInfo.LdotH = 0.0;
  pbrInfo.VdotH = 1.0;
  pbrInfo.l = pbrInfo.n;
  pbrInfo.h = pbrInfo.n;
}

void PBRInfo_setDirectionalLight(inout PBRInfo pbrInfo, vec3 lightDirection) {
  vec3 n = pbrInfo.n;
  vec3 v = pbrInfo.v;
  vec3 l = normalize(lightDirection);             // Vector from surface point to light
  vec3 h = normalize(l+v);                        // Half vector between both l and v

  pbrInfo.NdotL = clamp(dot(n, l), 0.001, 1.0);
  pbrInfo.NdotH = clamp(dot(n, h), 0.0, 1.0);
  pbrInfo.LdotH = clamp(dot(l, h), 0.0, 1.0);
  pbrInfo.VdotH = clamp(dot(v, h), 0.0, 1.0);
  pbrInfo.l = l;
  pbrInfo.h = h;
}

void PBRInfo_setPointLight(inout PBRInfo pbrInfo, PointLight pointLight) {
  vec3 light_direction = normalize(pointLight.position - pbr_vPosition);
  PBRInfo_setDirectionalLight(pbrInfo, light_direction);
}

void PBRInfo_setSpotLight(inout PBRInfo pbrInfo, SpotLight spotLight) {
  vec3 light_direction = normalize(spotLight.position - pbr_vPosition);
  PBRInfo_setDirectionalLight(pbrInfo, light_direction);
}

vec3 calculateFinalColor(PBRInfo pbrInfo, vec3 lightColor) {
  // Calculate the shading terms for the microfacet specular shading model
  vec3 F = specularReflection(pbrInfo);
  float G = geometricOcclusion(pbrInfo);
  float D = microfacetDistribution(pbrInfo);

  // Calculation of analytical lighting contribution
  vec3 diffuseContrib = (1.0 - F) * diffuse(pbrInfo);
  vec3 specContrib = F * G * D / (4.0 * pbrInfo.NdotL * pbrInfo.NdotV);
  // Obtain final intensity as reflectance (BRDF) scaled by the energy of the light (cosine law)
  return pbrInfo.NdotL * lightColor * (diffuseContrib + specContrib);
}

// Visibility for the first four spotlights; environment and other lights are unaffected.
float pbr_ambientVisibility = 1.0;

/**
 * Evaluates PBR with explicit view and environment coordinates and light visibility.
 * @param vertexColor - Linear vertex color multiplied into the base color.
 * @param viewDirection - Direction from the surface toward the eye, in shading space.
 * @param shadingToEnvironment - Rotation applied to environment directions before scene yaw.
 * @param directionalVisibility - Visibility of the directional light contribution.
 * @param pointVisibility - Visibility of the first four point lights.
 * @param spotVisibility - Visibility of the first four spotlights.
 */
vec4 pbr_filterColorWithViewAndShadows(vec4 vertexColor, vec3 viewDirection, mat3 shadingToEnvironment, float directionalVisibility, vec4 pointVisibility, vec4 spotVisibility)
{
  vec2 normalUV = getMaterialUV(pbrMaterial.normalUVSet, pbrMaterial.normalUVTransform);
  vec2 occlusionUV = getMaterialUV(pbrMaterial.occlusionUVSet, pbrMaterial.occlusionUVTransform);
  vec2 emissiveUV = getMaterialUV(pbrMaterial.emissiveUVSet, pbrMaterial.emissiveUVTransform);
  vec2 lightmapUV = getMaterialUV(pbrMaterial.lightmapUVSet, pbrMaterial.lightmapUVTransform);
  vec2 specularColorUV = getMaterialUV(
    pbrMaterial.specularColorUVSet,
    pbrMaterial.specularColorUVTransform
  );
  vec2 specularIntensityUV = getMaterialUV(
    pbrMaterial.specularIntensityUVSet,
    pbrMaterial.specularIntensityUVTransform
  );
  vec2 transmissionUV = getMaterialUV(
    pbrMaterial.transmissionUVSet,
    pbrMaterial.transmissionUVTransform
  );
  vec2 thicknessUV = getMaterialUV(pbrMaterial.thicknessUVSet, pbrMaterial.thicknessUVTransform);
  vec2 clearcoatUV = getMaterialUV(pbrMaterial.clearcoatUVSet, pbrMaterial.clearcoatUVTransform);
  vec2 clearcoatRoughnessUV = getMaterialUV(
    pbrMaterial.clearcoatRoughnessUVSet,
    pbrMaterial.clearcoatRoughnessUVTransform
  );
  vec2 clearcoatNormalUV = getMaterialUV(
    pbrMaterial.clearcoatNormalUVSet,
    pbrMaterial.clearcoatNormalUVTransform
  );
  vec2 sheenColorUV = getMaterialUV(
    pbrMaterial.sheenColorUVSet,
    pbrMaterial.sheenColorUVTransform
  );
  vec2 sheenRoughnessUV = getMaterialUV(
    pbrMaterial.sheenRoughnessUVSet,
    pbrMaterial.sheenRoughnessUVTransform
  );
  vec2 iridescenceUV = getMaterialUV(
    pbrMaterial.iridescenceUVSet,
    pbrMaterial.iridescenceUVTransform
  );
  vec2 iridescenceThicknessUV = getMaterialUV(
    pbrMaterial.iridescenceThicknessUVSet,
    pbrMaterial.iridescenceThicknessUVTransform
  );
  vec2 anisotropyUV = getMaterialUV(
    pbrMaterial.anisotropyUVSet,
    pbrMaterial.anisotropyUVTransform
  );
  vec2 diffuseTransmissionUV = getMaterialUV(
    pbrMaterial.diffuseTransmissionUVSet,
    pbrMaterial.diffuseTransmissionUVTransform
  );
  vec2 diffuseTransmissionColorUV = getMaterialUV(
    pbrMaterial.diffuseTransmissionColorUVSet,
    pbrMaterial.diffuseTransmissionColorUVTransform
  );
  vec2 multiscatterColorUV = getMaterialUV(
    pbrMaterial.multiscatterColorUVSet,
    pbrMaterial.multiscatterColorUVTransform
  );

  // The albedo may be defined from a base texture or a flat color
  vec4 baseColor = pbr_sampleBaseColorMap() * pbrMaterial.baseColorFactor * vertexColor;

#ifdef ALPHA_CUTOFF
  if (baseColor.a < pbrMaterial.alphaCutoff) {
    discard;
  }
#endif

  vec3 color = vec3(0, 0, 0);

  float transmission = 0.0;

  vec3 lightmapIrradiance = vec3(0.0);
#ifdef HAS_LIGHTMAP
  if (pbrMaterial.lightmapMapEnabled) {
    lightmapIrradiance = texture(pbr_lightmapSampler, lightmapUV).rgb * pbrMaterial.lightmapIntensity;
  }
#endif

  if(pbrMaterial.unlit){
    color.rgb = baseColor.rgb;
#ifdef HAS_LIGHTMAP
    if (pbrMaterial.lightmapMapEnabled) {
      color *= lightmapIrradiance / M_PI * pbr_ambientVisibility;
#ifdef HAS_OCCLUSIONMAP
      if (pbrMaterial.occlusionMapEnabled) {
        float ao = texture(pbr_occlusionSampler, occlusionUV).r;
        color = mix(color, color * ao, pbrMaterial.occlusionStrength);
      }
#endif
    }
#endif
  }
  else{
    // Metallic and Roughness material properties are packed together
    // In glTF, these factors can be specified by fixed scalar values
    // or from a metallic-roughness map
    // Roughness is stored in green and metallic in blue.
    vec4 metallicRoughnessSample = pbr_sampleMetallicRoughnessMap();
    float perceptualRoughness = metallicRoughnessSample.g * pbrMaterial.metallicRoughnessValues.y;
    float metallic = metallicRoughnessSample.b * pbrMaterial.metallicRoughnessValues.x;
    perceptualRoughness = clamp(perceptualRoughness, c_MinRoughness, 1.0);
    metallic = clamp(metallic, 0.0, 1.0);
    mat3 tbn = getTBN(normalUV);
    vec3 n = getNormal(tbn, normalUV);                          // normal at surface point
    perceptualRoughness = widenSpecularRoughness(perceptualRoughness, n);
    vec3 v = normalize(viewDirection);  // Vector from surface point to camera
    float NdotV = clamp(abs(dot(n, v)), 0.001, 1.0);
#ifdef USE_MATERIAL_EXTENSIONS
    bool useExtendedPBR =
      pbrMaterial.specularColorMapEnabled ||
      pbrMaterial.specularIntensityMapEnabled ||
      abs(pbrMaterial.specularIntensityFactor - 1.0) > 0.0001 ||
      maxComponent(abs(pbrMaterial.specularColorFactor - vec3(1.0))) > 0.0001 ||
      abs(pbrMaterial.ior - 1.5) > 0.0001 ||
      pbrMaterial.dispersion > 0.0001 ||
      pbrMaterial.transmissionMapEnabled ||
      pbrMaterial.transmissionFactor > 0.0001 ||
      pbrMaterial.diffuseTransmissionMapEnabled ||
      pbrMaterial.diffuseTransmissionColorMapEnabled ||
      pbrMaterial.diffuseTransmissionFactor > 0.0001 ||
      pbrMaterial.multiscatterColorMapEnabled ||
      maxComponent(pbrMaterial.multiscatterColorFactor) > 0.0001 ||
      pbrMaterial.clearcoatMapEnabled ||
      pbrMaterial.clearcoatRoughnessMapEnabled ||
      pbrMaterial.clearcoatFactor > 0.0001 ||
      pbrMaterial.clearcoatRoughnessFactor > 0.0001 ||
      pbrMaterial.sheenColorMapEnabled ||
      pbrMaterial.sheenRoughnessMapEnabled ||
      maxComponent(pbrMaterial.sheenColorFactor) > 0.0001 ||
      pbrMaterial.sheenRoughnessFactor > 0.0001 ||
      pbrMaterial.iridescenceMapEnabled ||
      pbrMaterial.iridescenceFactor > 0.0001 ||
      abs(pbrMaterial.iridescenceIor - 1.3) > 0.0001 ||
      abs(pbrMaterial.iridescenceThicknessRange.x - 100.0) > 0.0001 ||
      abs(pbrMaterial.iridescenceThicknessRange.y - 400.0) > 0.0001 ||
      pbrMaterial.anisotropyMapEnabled ||
      pbrMaterial.anisotropyStrength > 0.0001 ||
      abs(pbrMaterial.anisotropyRotation) > 0.0001 ||
      length(pbrMaterial.anisotropyDirection - vec2(1.0, 0.0)) > 0.0001;
#else
    bool useExtendedPBR = false;
#endif

    if (!useExtendedPBR) {
      // Keep the baseline metallic-roughness implementation byte-for-byte equivalent in behavior.
      float alphaRoughness = perceptualRoughness * perceptualRoughness;

      vec3 f0 = vec3(0.04);
      vec3 diffuseColor = baseColor.rgb * (vec3(1.0) - f0);
      diffuseColor *= 1.0 - metallic;
      vec3 specularColor = mix(f0, baseColor.rgb, metallic);

      float reflectance = max(max(specularColor.r, specularColor.g), specularColor.b);
      float reflectance90 = clamp(reflectance * 25.0, 0.0, 1.0);
      vec3 specularEnvironmentR0 = specularColor.rgb;
      vec3 specularEnvironmentR90 = vec3(1.0, 1.0, 1.0) * reflectance90;
      vec3 reflection = -normalize(reflect(v, n));

      PBRInfo pbrInfo = PBRInfo(
        0.0, // NdotL
        NdotV,
        0.0, // NdotH
        0.0, // LdotH
        0.0, // VdotH
        perceptualRoughness,
        metallic,
        specularEnvironmentR0,
        specularEnvironmentR90,
        alphaRoughness,
        diffuseColor,
        specularColor,
        n,
        v,
        n,
        n
      );

#ifdef USE_LIGHTS
      PBRInfo_setAmbientLight(pbrInfo);
      color += calculateFinalColor(pbrInfo, lighting.ambientColor * pbr_ambientVisibility);

      for(int i = 0; i < lighting.directionalLightCount; i++) {
        if (i < lighting.directionalLightCount) {
          PBRInfo_setDirectionalLight(pbrInfo, -lighting_getDirectionalLight(i).direction);
          color += calculateFinalColor(pbrInfo, lighting_getDirectionalLight(i).color * (i == 0 ? clamp(directionalVisibility, 0.0, 1.0) : 1.0));
        }
      }

      for(int i = 0; i < lighting.pointLightCount; i++) {
        if (i < lighting.pointLightCount) {
          PBRInfo_setPointLight(pbrInfo, lighting_getPointLight(i));
          float attenuation = getPointLightAttenuation(lighting_getPointLight(i), distance(lighting_getPointLight(i).position, pbr_vPosition));
          color += calculateFinalColor(pbrInfo, lighting_getPointLight(i).color * (i < 4 ? clamp(pointVisibility[min(i, 3)], 0.0, 1.0) : 1.0) / attenuation);
        }
      }

      for(int i = 0; i < lighting.spotLightCount; i++) {
        if (i < lighting.spotLightCount) {
          PBRInfo_setSpotLight(pbrInfo, lighting_getSpotLight(i));
          float attenuation = getSpotLightAttenuation(lighting_getSpotLight(i), pbr_vPosition);
          color += calculateFinalColor(pbrInfo, lighting_getSpotLight(i).color * (i < 4 ? clamp(spotVisibility[min(i, 3)], 0.0, 1.0) : 1.0) / attenuation);
        }
      }
      for (int areaIndex = 0; areaIndex < areaLighting_getLightCount(); areaIndex++) {
#ifdef USE_AREA_LIGHT_LTC
        color += areaLTC_evaluate(areaIndex, pbr_vPosition, pbrInfo.n, pbrInfo.v, pbrInfo.perceptualRoughness, pbrInfo.diffuseColor, pbrInfo.reflectance0, pbrInfo.reflectance90);
#else
        for (int sampleIndex = 0; sampleIndex < areaLighting.sampleCount; sampleIndex++) {
          PointLight sampleLight = areaLighting_getSample(areaIndex, sampleIndex, pbr_vPosition);
          if (dot(sampleLight.color, sampleLight.color) > 0.0) {
            PBRInfo_setPointLight(pbrInfo, sampleLight);
            color += calculateFinalColor(pbrInfo, sampleLight.color);
          }
        }
#endif
      }
#endif

vec3 indirectBaseColor = color;
#ifdef USE_IBL
      if (pbrMaterial.IBLenabled) {
        color += getIBLContribution(pbrInfo, n, reflection, shadingToEnvironment);
      }
#endif

      // The pinned KHR_lightmap draft explicitly defines c_diff = (1 - metallic) * baseColor.
      color += baseColor.rgb * (1.0 - metallic) * lightmapIrradiance / M_PI;
      color = indirectBaseColor + (color - indirectBaseColor) * pbr_ambientVisibility;

#ifdef HAS_OCCLUSIONMAP
      if (pbrMaterial.occlusionMapEnabled) {
        float ao = texture(pbr_occlusionSampler, occlusionUV).r;
        color = mix(color, color * ao, pbrMaterial.occlusionStrength);
      }
#endif

      vec3 emissive = pbrMaterial.emissiveFactor;
#ifdef HAS_EMISSIVEMAP
      if (pbrMaterial.emissiveMapEnabled) {
        emissive *= SRGBtoLINEAR(texture(pbr_emissiveSampler, emissiveUV)).rgb;
      }
#endif
      color += emissive * pbrMaterial.emissiveStrength;

#ifdef PBR_DEBUG
      color = mix(color, baseColor.rgb, pbrMaterial.scaleDiffBaseMR.y);
      color = mix(color, vec3(metallic), pbrMaterial.scaleDiffBaseMR.z);
      color = mix(color, vec3(perceptualRoughness), pbrMaterial.scaleDiffBaseMR.w);
#endif

      return vec4(applySceneColorManagement(color), baseColor.a);
    }

    float specularIntensity = pbrMaterial.specularIntensityFactor;
#ifdef HAS_SPECULARINTENSITYMAP
    if (pbrMaterial.specularIntensityMapEnabled) {
      specularIntensity *= texture(pbr_specularIntensitySampler, specularIntensityUV).a;
    }
#endif

    vec3 specularFactor = pbrMaterial.specularColorFactor;
#ifdef HAS_SPECULARCOLORMAP
    if (pbrMaterial.specularColorMapEnabled) {
      specularFactor *= SRGBtoLINEAR(texture(pbr_specularColorSampler, specularColorUV)).rgb;
    }
#endif

    transmission = pbrMaterial.transmissionFactor;
#ifdef HAS_TRANSMISSIONMAP
    if (pbrMaterial.transmissionMapEnabled) {
      transmission *= texture(pbr_transmissionSampler, transmissionUV).r;
    }
#endif
    transmission = clamp(transmission * (1.0 - metallic), 0.0, 1.0);
    float thickness = max(pbrMaterial.thicknessFactor, 0.0);
#ifdef HAS_THICKNESSMAP
    thickness *= texture(pbr_thicknessSampler, thicknessUV).g;
#endif

    float diffuseTransmission = clamp(pbrMaterial.diffuseTransmissionFactor, 0.0, 1.0);
#ifdef HAS_DIFFUSETRANSMISSIONMAP
    if (pbrMaterial.diffuseTransmissionMapEnabled) {
      diffuseTransmission *= texture(pbr_diffuseTransmissionSampler, diffuseTransmissionUV).a;
    }
#endif
    diffuseTransmission *= (1.0 - metallic) * (1.0 - transmission);
    vec3 diffuseTransmissionColor = pbrMaterial.diffuseTransmissionColorFactor;
#ifdef HAS_DIFFUSETRANSMISSIONCOLORMAP
    if (pbrMaterial.diffuseTransmissionColorMapEnabled) {
      diffuseTransmissionColor *= SRGBtoLINEAR(
        texture(pbr_diffuseTransmissionColorSampler, diffuseTransmissionColorUV)
      ).rgb;
    }
#endif
    vec3 multiscatterColor = pbrMaterial.multiscatterColorFactor;
#ifdef HAS_MULTISCATTERCOLORMAP
    if (pbrMaterial.multiscatterColorMapEnabled) {
      multiscatterColor *= SRGBtoLINEAR(
        texture(pbr_multiscatterColorSampler, multiscatterColorUV)
      ).rgb;
    }
#endif

    float originalTransmission = transmission;
    float scatterReflection = 0.0;
#ifdef HAS_MATERIAL_SCATTER
    // The draft permits the two-hemisphere approximation for volumes. Keep the
    // sampled thickness for attenuation of the scattered and refracted light.
    float strength = clamp(pbrMaterial.scatterStrengthFactor, 0.0, 1.0);
#ifdef HAS_DIFFUSETRANSMISSIONMAP
    if (pbrMaterial.diffuseTransmissionMapEnabled) {
      strength *= texture(pbr_diffuseTransmissionSampler, diffuseTransmissionUV).a;
    }
#endif
    float anisotropy = pbrMaterial.scatterAnisotropy;
    scatterReflection = originalTransmission * strength * (1.0 - anisotropy) * 0.5;
    diffuseTransmission = originalTransmission * strength * (1.0 + anisotropy) * 0.5;
    diffuseTransmissionColor = multiscatterColor;
    transmission *= 1.0 - strength;
#endif

    float clearcoatFactor = pbrMaterial.clearcoatFactor;
    float clearcoatRoughness = pbrMaterial.clearcoatRoughnessFactor;
#ifdef HAS_CLEARCOATMAP
    if (pbrMaterial.clearcoatMapEnabled) {
      clearcoatFactor *= texture(pbr_clearcoatSampler, clearcoatUV).r;
    }
#endif
#ifdef HAS_CLEARCOATROUGHNESSMAP
    if (pbrMaterial.clearcoatRoughnessMapEnabled) {
      clearcoatRoughness *= texture(pbr_clearcoatRoughnessSampler, clearcoatRoughnessUV).g;
    }
#endif
    clearcoatFactor = clamp(clearcoatFactor, 0.0, 1.0);
    clearcoatRoughness = clamp(clearcoatRoughness, c_MinRoughness, 1.0);
    vec3 clearcoatNormal = getClearcoatNormal(getTBN(clearcoatNormalUV), n, clearcoatNormalUV);
    clearcoatRoughness = widenSpecularRoughness(clearcoatRoughness, clearcoatNormal);

    vec3 sheenColor = pbrMaterial.sheenColorFactor;
    float sheenRoughness = pbrMaterial.sheenRoughnessFactor;
#ifdef HAS_SHEENCOLORMAP
    if (pbrMaterial.sheenColorMapEnabled) {
      sheenColor *= SRGBtoLINEAR(texture(pbr_sheenColorSampler, sheenColorUV)).rgb;
    }
#endif
#ifdef HAS_SHEENROUGHNESSMAP
    if (pbrMaterial.sheenRoughnessMapEnabled) {
      sheenRoughness *= texture(pbr_sheenRoughnessSampler, sheenRoughnessUV).a;
    }
#endif
    sheenRoughness = clamp(sheenRoughness, c_MinRoughness, 1.0);

    float iridescence = pbrMaterial.iridescenceFactor;
#ifdef HAS_IRIDESCENCEMAP
    if (pbrMaterial.iridescenceMapEnabled) {
      iridescence *= texture(pbr_iridescenceSampler, iridescenceUV).r;
    }
#endif
    iridescence = clamp(iridescence, 0.0, 1.0);
    float iridescenceThickness = pbrMaterial.iridescenceThicknessRange.y;
#ifdef HAS_IRIDESCENCETHICKNESSMAP
    iridescenceThickness = mix(
      pbrMaterial.iridescenceThicknessRange.x,
      pbrMaterial.iridescenceThicknessRange.y,
      texture(pbr_iridescenceThicknessSampler, iridescenceThicknessUV).g
    );
#endif

    float anisotropyStrength = clamp(pbrMaterial.anisotropyStrength, 0.0, 1.0);
    vec2 anisotropyDirection = normalizeDirection(pbrMaterial.anisotropyDirection);
#ifdef HAS_ANISOTROPYMAP
    if (pbrMaterial.anisotropyMapEnabled) {
      vec3 anisotropySample = texture(pbr_anisotropySampler, anisotropyUV).rgb;
      anisotropyStrength *= anisotropySample.b;
      vec2 mappedDirection = anisotropySample.rg * 2.0 - 1.0;
      if (length(mappedDirection) > 0.0001) {
        anisotropyDirection = normalize(mappedDirection);
      }
    }
#endif
    anisotropyDirection = rotateDirection(anisotropyDirection, pbrMaterial.anisotropyRotation);
    vec3 anisotropyTangent = normalize(tbn[0] * anisotropyDirection.x + tbn[1] * anisotropyDirection.y);
    if (length(anisotropyTangent) < 0.0001) {
      anisotropyTangent = normalize(tbn[0]);
    }
    // Roughness is authored as perceptual roughness; as is convention,
    // convert to material roughness by squaring the perceptual roughness [2].
    float alphaRoughness = perceptualRoughness * perceptualRoughness;

    float dielectricF0 = getDielectricF0(pbrMaterial.ior);
    vec3 dielectricSpecularF0 = min(
      vec3(dielectricF0) * specularFactor * specularIntensity,
      vec3(1.0)
    );
    dielectricSpecularF0 = getIridescenceTint(
      iridescence,
      iridescenceThickness,
      NdotV,
      dielectricSpecularF0
    );
    vec3 diffuseColor = baseColor.rgb * (vec3(1.0) - dielectricSpecularF0);
    diffuseColor *= (1.0 - metallic) * (1.0 - transmission) * (1.0 - diffuseTransmission);
#ifdef HAS_MATERIAL_SCATTER
    diffuseColor = (baseColor.rgb * (1.0 - metallic) * (1.0 - originalTransmission) +
      multiscatterColor * scatterReflection) * (vec3(1.0) - dielectricSpecularF0);
#endif
    vec3 metallicReflectance = getIridescenceTint(iridescence, iridescenceThickness, NdotV, baseColor.rgb);
    vec3 specularColor = mix(dielectricSpecularF0, metallicReflectance, metallic);

    float clearcoatViewFresnel = dielectricSchlick(
      0.04,
      clamp(abs(dot(clearcoatNormal, v)), 0.0, 1.0)
    );
    float sheenDirectionalAlbedo = maxComponent(sheenColor) *
      (0.157 + 0.343 * (1.0 - NdotV)) * (1.0 - sheenRoughness * 0.5);
    float baseLayerEnergy = (1.0 - clearcoatFactor * clearcoatViewFresnel) *
      (1.0 - clamp(sheenDirectionalAlbedo, 0.0, 1.0));
    diffuseColor *= baseLayerEnergy;
    specularColor *= baseLayerEnergy;

    // Compute reflectance.
    float reflectance = max(max(specularColor.r, specularColor.g), specularColor.b);

    // For typical incident reflectance range (between 4% to 100%) set the grazing
    // reflectance to 100% for typical fresnel effect.
    // For very low reflectance range on highly diffuse objects (below 4%),
    // incrementally reduce grazing reflecance to 0%.
    float reflectance90 = clamp(reflectance * 25.0, 0.0, 1.0);
    vec3 specularEnvironmentR0 = specularColor.rgb;
    vec3 specularEnvironmentR90 = vec3(1.0, 1.0, 1.0) * reflectance90;
    vec3 reflection = -normalize(reflect(v, n));

    PBRInfo pbrInfo = PBRInfo(
      0.0, // NdotL
      NdotV,
      0.0, // NdotH
      0.0, // LdotH
      0.0, // VdotH
      perceptualRoughness,
      metallic,
      specularEnvironmentR0,
      specularEnvironmentR90,
      alphaRoughness,
      diffuseColor,
      specularColor,
      n,
      v,
      n,
      n
    );


#ifdef USE_LIGHTS
    // Apply ambient light
    PBRInfo_setAmbientLight(pbrInfo);
    // A uniform ambient light has no half-vector for a directional anisotropic highlight.
    color += calculateMaterialLightColor(
      pbrInfo,
      lighting.ambientColor * pbr_ambientVisibility,
      clearcoatNormal,
      clearcoatFactor,
      clearcoatRoughness,
      sheenColor,
      sheenRoughness,
      anisotropyTangent,
      0.0
    );

    // Apply directional light
    for(int i = 0; i < lighting.directionalLightCount; i++) {
      if (i < lighting.directionalLightCount) {
        PBRInfo_setDirectionalLight(pbrInfo, -lighting_getDirectionalLight(i).direction);
        color += calculateMaterialLightColor(
          pbrInfo,
          lighting_getDirectionalLight(i).color * (i == 0 ? clamp(directionalVisibility, 0.0, 1.0) : 1.0),
          clearcoatNormal,
          clearcoatFactor,
          clearcoatRoughness,
          sheenColor,
          sheenRoughness,
          anisotropyTangent,
          anisotropyStrength
        );
        color += calculateDiffuseTransmissionLight(
          pbrInfo,
          lighting_getDirectionalLight(i).color * (i == 0 ? clamp(directionalVisibility, 0.0, 1.0) : 1.0),
          diffuseTransmissionColor,
          diffuseTransmission,
          multiscatterColor,
          thickness
        );
      }
    }

    // Apply point light
    for(int i = 0; i < lighting.pointLightCount; i++) {
      if (i < lighting.pointLightCount) {
        PBRInfo_setPointLight(pbrInfo, lighting_getPointLight(i));
        float attenuation = getPointLightAttenuation(lighting_getPointLight(i), distance(lighting_getPointLight(i).position, pbr_vPosition));
        color += calculateMaterialLightColor(
          pbrInfo,
          lighting_getPointLight(i).color * (i < 4 ? clamp(pointVisibility[min(i, 3)], 0.0, 1.0) : 1.0) / attenuation,
          clearcoatNormal,
          clearcoatFactor,
          clearcoatRoughness,
          sheenColor,
          sheenRoughness,
          anisotropyTangent,
          anisotropyStrength
        );
        color += calculateDiffuseTransmissionLight(
          pbrInfo,
          lighting_getPointLight(i).color * (i < 4 ? clamp(pointVisibility[min(i, 3)], 0.0, 1.0) : 1.0) / attenuation,
          diffuseTransmissionColor,
          diffuseTransmission,
          multiscatterColor,
          thickness
        );
      }
    }

    for(int i = 0; i < lighting.spotLightCount; i++) {
      if (i < lighting.spotLightCount) {
        PBRInfo_setSpotLight(pbrInfo, lighting_getSpotLight(i));
        float attenuation = getSpotLightAttenuation(lighting_getSpotLight(i), pbr_vPosition);
        color += calculateMaterialLightColor(
          pbrInfo,
          lighting_getSpotLight(i).color * (i < 4 ? clamp(spotVisibility[min(i, 3)], 0.0, 1.0) : 1.0) / attenuation,
          clearcoatNormal,
          clearcoatFactor,
          clearcoatRoughness,
          sheenColor,
          sheenRoughness,
          anisotropyTangent,
          anisotropyStrength
        );
        color += calculateDiffuseTransmissionLight(
          pbrInfo,
          lighting_getSpotLight(i).color * (i < 4 ? clamp(spotVisibility[min(i, 3)], 0.0, 1.0) : 1.0) / attenuation,
          diffuseTransmissionColor,
          diffuseTransmission,
          multiscatterColor,
          thickness
        );
      }
    }
      for (int areaIndex = 0; areaIndex < areaLighting_getLightCount(); areaIndex++) {
#ifdef USE_AREA_LIGHT_LTC
        // Unsupported fits retain numerical integration rather than silently dropping material lobes.
        if (anisotropyStrength <= 0.0001 && dot(sheenColor, sheenColor) <= 0.000001 && diffuseTransmission <= 0.0001) {
        color += areaLTC_evaluate(areaIndex, pbr_vPosition, pbrInfo.n, pbrInfo.v, pbrInfo.perceptualRoughness, pbrInfo.diffuseColor, pbrInfo.reflectance0, pbrInfo.reflectance90);
        color += clearcoatFactor * areaLTC_specular(areaLighting_getLight(areaIndex), pbr_vPosition, clearcoatNormal, pbrInfo.v, clearcoatRoughness, vec3(0.04), vec3(1.0));
        } else {
        for (int sampleIndex = 0; sampleIndex < areaLighting.sampleCount; sampleIndex++) {
          PointLight sampleLight = areaLighting_getSample(areaIndex, sampleIndex, pbr_vPosition);
          if (dot(sampleLight.color, sampleLight.color) > 0.0) {
            PBRInfo_setPointLight(pbrInfo, sampleLight);
            color += calculateMaterialLightColor(pbrInfo, sampleLight.color, clearcoatNormal,
              clearcoatFactor, clearcoatRoughness, sheenColor, sheenRoughness, anisotropyTangent, anisotropyStrength);
            color += calculateDiffuseTransmissionLight(pbrInfo, sampleLight.color,
              diffuseTransmissionColor, diffuseTransmission, multiscatterColor, thickness);
          }
        }

        }
#else
        for (int sampleIndex = 0; sampleIndex < areaLighting.sampleCount; sampleIndex++) {
          PointLight sampleLight = areaLighting_getSample(areaIndex, sampleIndex, pbr_vPosition);
          if (dot(sampleLight.color, sampleLight.color) > 0.0) {
            PBRInfo_setPointLight(pbrInfo, sampleLight);
            color += calculateMaterialLightColor(pbrInfo, sampleLight.color, clearcoatNormal,
              clearcoatFactor, clearcoatRoughness, sheenColor, sheenRoughness, anisotropyTangent, anisotropyStrength);
            color += calculateDiffuseTransmissionLight(pbrInfo, sampleLight.color,
              diffuseTransmissionColor, diffuseTransmission, multiscatterColor, thickness);
          }
        }

#endif
      }
#endif

    vec3 indirectBaseColor = color;
    // Calculate lighting contribution from image based lighting source (IBL)
#ifdef USE_IBL
    if (pbrMaterial.IBLenabled) {
      color += getIBLContribution(
        pbrInfo,
        n,
        getAnisotropicReflection(pbrInfo, anisotropyTangent, anisotropyStrength),
        shadingToEnvironment
      );
      color += calculateClearcoatIBLContribution(
        pbrInfo,
        clearcoatNormal,
        -normalize(reflect(v, clearcoatNormal)),
        clearcoatFactor,
        clearcoatRoughness,
        shadingToEnvironment
      );
      color += calculateDiffuseTransmissionIBL(
        pbrInfo,
        diffuseTransmissionColor,
        diffuseTransmission,
        multiscatterColor,
        thickness,
        shadingToEnvironment
      );
      color += sheenColor * pbrMaterial.scaleIBLAmbient.x * (1.0 - sheenRoughness) * 0.25;
    }
#endif

#ifdef HAS_MATERIAL_SCATTER
    color += (baseColor.rgb * (1.0 - metallic) * (1.0 - originalTransmission) +
      multiscatterColor * scatterReflection) * baseLayerEnergy * lightmapIrradiance / M_PI;
#else
    color += baseColor.rgb * (1.0 - metallic) * (1.0 - transmission) *
      (1.0 - diffuseTransmission) * baseLayerEnergy * lightmapIrradiance / M_PI;
#endif

    color = indirectBaseColor + (color - indirectBaseColor) * pbr_ambientVisibility;

 // Apply optional PBR terms for additional (optional) shading
#ifdef HAS_OCCLUSIONMAP
    if (pbrMaterial.occlusionMapEnabled) {
      float ao = texture(pbr_occlusionSampler, occlusionUV).r;
      color = mix(color, color * ao, pbrMaterial.occlusionStrength);
    }
#endif

    vec3 emissive = pbrMaterial.emissiveFactor;
#ifdef HAS_EMISSIVEMAP
    if (pbrMaterial.emissiveMapEnabled) {
      emissive *= SRGBtoLINEAR(texture(pbr_emissiveSampler, emissiveUV)).rgb;
    }
#endif
    color += emissive * pbrMaterial.emissiveStrength;

    if (transmission > 0.0) {
#ifdef USE_TRANSMISSION_FRAMEBUFFER
      float dielectricFresnel = getDielectricF0(pbrMaterial.ior);
      float transmissionFresnel = dielectricFresnel +
        (1.0 - dielectricFresnel) * pow(1.0 - NdotV, 5.0);
      vec3 transmittedColor = getTransmittedSceneColor(
        pbr_vPosition,
        n,
        v,
        thickness,
        perceptualRoughness
      );
      color += transmittedColor * getVolumeAttenuation(thickness) *
        transmission * (1.0 - transmissionFresnel);
#else
      color = mix(color, color * getVolumeAttenuation(thickness), transmission);
#endif
    }

    // This section uses mix to override final color for reference app visualization
    // of various parameters in the lighting equation.
#ifdef PBR_DEBUG
    // TODO: Figure out how to debug multiple lights

    // color = mix(color, F, pbr_scaleFGDSpec.x);
    // color = mix(color, vec3(G), pbr_scaleFGDSpec.y);
    // color = mix(color, vec3(D), pbr_scaleFGDSpec.z);
    // color = mix(color, specContrib, pbr_scaleFGDSpec.w);

    // color = mix(color, diffuseContrib, pbr_scaleDiffBaseMR.x);
    color = mix(color, baseColor.rgb, pbrMaterial.scaleDiffBaseMR.y);
    color = mix(color, vec3(metallic), pbrMaterial.scaleDiffBaseMR.z);
    color = mix(color, vec3(perceptualRoughness), pbrMaterial.scaleDiffBaseMR.w);
#endif

  }

#ifdef USE_TRANSMISSION_FRAMEBUFFER
  float alpha = clamp(baseColor.a, 0.0, 1.0);
#else
  float alpha = clamp(baseColor.a * (1.0 - transmission), 0.0, 1.0);
#endif
  return vec4(applySceneColorManagement(color), alpha);
}

// Depth-only passes use the same base-color alpha, vertex color and UV transform.
void pbr_discardMaskedFragment(vec4 vertexColor) {
#ifdef ALPHA_CUTOFF
  float alpha = pbrMaterial.baseColorFactor.a * vertexColor.a * pbr_sampleBaseColorMap().a;
  if (alpha < pbrMaterial.alphaCutoff) {discard;}
#endif
}

/**
 * Evaluates PBR using the caller's view and environment coordinates.
 * @param vertexColor - Linear vertex color multiplied into the base color.
 * @param viewDirection - Direction from the surface toward the eye, in shading space.
 * @param shadingToEnvironment - Rotation from shading space to the cubemap's +Y-up space.
 */
vec4 pbr_filterColorWithView(vec4 vertexColor, vec3 viewDirection, mat3 shadingToEnvironment) {
  return pbr_filterColorWithViewAndShadows(vertexColor, viewDirection, shadingToEnvironment, 1.0, vec4(1.0), vec4(1.0));
}

/** Derives a perspective view direction from the camera position and uses the identity environment basis. */
vec4 pbr_filterColorWithCameraAndShadows(vec4 vertexColor, vec3 cameraPosition, float directionalVisibility, vec4 pointVisibility, vec4 spotVisibility) {
  return pbr_filterColorWithViewAndShadows(
    vertexColor, cameraPosition - pbr_vPosition,
    mat3(1.0), directionalVisibility, pointVisibility, spotVisibility
  );
}

vec4 pbr_filterColorWithCamera(vec4 vertexColor, vec3 cameraPosition) {
  return pbr_filterColorWithCameraAndShadows(vertexColor, cameraPosition, 1.0, vec4(1.0), vec4(1.0));
}

#ifndef PBR_USE_EXPLICIT_SURFACE
vec4 pbr_filterColorWithShadows(vec4 vertexColor, float directionalVisibility, vec4 pointVisibility, vec4 spotVisibility) {
  return pbr_filterColorWithCameraAndShadows(vertexColor, pbrProjection.camera, directionalVisibility, pointVisibility, spotVisibility);
}

vec4 pbr_filterColorWithSpotShadows(vec4 vertexColor, vec4 spotVisibility) {
  return pbr_filterColorWithShadows(vertexColor, 1.0, vec4(1.0), spotVisibility);
}

vec4 pbr_filterColor(vec4 vertexColor) {
  return pbr_filterColorWithSpotShadows(vertexColor, vec4(1.0));
}
#endif
`;var _b=`#ifdef DOUBLE_SIDED
var<private> pbr_frontFacing: bool = true;
#endif

// Initialize double-sided lighting from the fragment entry point's facing builtin.
fn pbr_setFrontFacing(frontFacing: bool) {
#ifdef DOUBLE_SIDED
  pbr_frontFacing = frontFacing;
#endif
}

struct PBRFragmentInputs {
  pbr_vPosition: vec3f,
  pbr_vUV0: vec2f,
  pbr_vUV1: vec2f,
  pbr_vTBN: mat3x3f,
  pbr_vNormal: vec3f
};

var<private> fragmentInputs: PBRFragmentInputs;

// The caller supplies surface data in the same coordinate space as lighting and camera.
fn pbr_setSurfaceInputs(position: vec3f, normal: vec3f, tangentFrame: mat3x3f, uv0: vec2f, uv1: vec2f) {
  fragmentInputs.pbr_vPosition = position;
  fragmentInputs.pbr_vNormal = normal;
  fragmentInputs.pbr_vTBN = tangentFrame;
  fragmentInputs.pbr_vUV0 = uv0;
  fragmentInputs.pbr_vUV1 = uv1;
}

#ifndef PBR_USE_EXPLICIT_SURFACE
fn pbr_setPositionNormalTangentUV(
  position: vec4f,
  normal: vec4f,
  tangent: vec4f,
  uv0: vec2f,
  uv1: vec2f
) {
  let transformedPosition = pbrProjection.modelMatrix * position;
  var transformedNormal = vec3f(0.0, 0.0, 1.0);
  var tangentFrame = mat3x3f(
    vec3f(1.0, 0.0, 0.0),
    vec3f(0.0, 1.0, 0.0),
    vec3f(0.0, 0.0, 1.0)
  );
#ifdef HAS_NORMALS
  transformedNormal = normalize((pbrProjection.normalMatrix * vec4f(normal.xyz, 0.0)).xyz);
#ifdef HAS_TANGENTS
  let transformedTangent = normalize((pbrProjection.modelMatrix * vec4f(tangent.xyz, 0.0)).xyz);
  let bitangent = cross(transformedNormal, transformedTangent) * tangent.w;
  tangentFrame = mat3x3f(transformedTangent, bitangent, transformedNormal);
#endif
#endif
  var resolvedUV0 = vec2f(0.0);
#ifdef HAS_UV
  resolvedUV0 = uv0;
#endif
  pbr_setSurfaceInputs(transformedPosition.xyz / transformedPosition.w, transformedNormal, tangentFrame, resolvedUV0, uv1);
}
#endif

struct pbrMaterialUniforms {
  // Material is unlit
  unlit: u32,

  // Base color map
  baseColorMapEnabled: u32,
  baseColorFactor: vec4f,

  normalMapEnabled : u32,
  normalScale: f32,  // #ifdef HAS_NORMALMAP

  emissiveMapEnabled: u32,
  emissiveFactor: vec3f, // #ifdef HAS_EMISSIVEMAP

  metallicRoughnessValues: vec2f,
  metallicRoughnessMapEnabled: u32,

  occlusionMapEnabled: i32,
  occlusionStrength: f32, // #ifdef HAS_OCCLUSIONMAP
  
  alphaCutoffEnabled: i32,
  alphaCutoff: f32, // #ifdef ALPHA_CUTOFF

  specularColorFactor: vec3f,
  specularIntensityFactor: f32,
  specularColorMapEnabled: i32,
  specularIntensityMapEnabled: i32,

  ior: f32,

  transmissionFactor: f32,
  transmissionMapEnabled: i32,

  thicknessFactor: f32,
  attenuationDistance: f32,
  attenuationColor: vec3f,

  clearcoatFactor: f32,
  clearcoatRoughnessFactor: f32,
  clearcoatMapEnabled: i32,
  clearcoatRoughnessMapEnabled: i32,

  sheenColorFactor: vec3f,
  sheenRoughnessFactor: f32,
  sheenColorMapEnabled: i32,
  sheenRoughnessMapEnabled: i32,

  iridescenceFactor: f32,
  iridescenceIor: f32,
  iridescenceThicknessRange: vec2f,
  iridescenceMapEnabled: i32,

  anisotropyStrength: f32,
  anisotropyRotation: f32,
  anisotropyDirection: vec2f,
  anisotropyMapEnabled: i32,

  emissiveStrength: f32,
  dispersion: f32,
  
  // IBL
  IBLenabled: i32,
  scaleIBLAmbient: vec2f, // #ifdef USE_IBL
  
  // debugging flags used for shader output of intermediate PBR variables
  // #ifdef PBR_DEBUG
  scaleDiffBaseMR: vec4f,
  scaleFGDSpec: vec4f,
  // #endif

  baseColorUVSet: i32,
  baseColorUVTransform: mat3x3f,
  metallicRoughnessUVSet: i32,
  metallicRoughnessUVTransform: mat3x3f,
  normalUVSet: i32,
  normalUVTransform: mat3x3f,
  occlusionUVSet: i32,
  occlusionUVTransform: mat3x3f,
  emissiveUVSet: i32,
  emissiveUVTransform: mat3x3f,
  specularColorUVSet: i32,
  specularColorUVTransform: mat3x3f,
  specularIntensityUVSet: i32,
  specularIntensityUVTransform: mat3x3f,
  transmissionUVSet: i32,
  transmissionUVTransform: mat3x3f,
  thicknessUVSet: i32,
  thicknessUVTransform: mat3x3f,
  clearcoatUVSet: i32,
  clearcoatUVTransform: mat3x3f,
  clearcoatRoughnessUVSet: i32,
  clearcoatRoughnessUVTransform: mat3x3f,
  clearcoatNormalUVSet: i32,
  clearcoatNormalUVTransform: mat3x3f,
  sheenColorUVSet: i32,
  sheenColorUVTransform: mat3x3f,
  sheenRoughnessUVSet: i32,
  sheenRoughnessUVTransform: mat3x3f,
  iridescenceUVSet: i32,
  iridescenceUVTransform: mat3x3f,
  iridescenceThicknessUVSet: i32,
  iridescenceThicknessUVTransform: mat3x3f,
  anisotropyUVSet: i32,
  anisotropyUVTransform: mat3x3f,

  bumpFactor: f32,
  bumpMapEnabled: i32,
  diffuseTransmissionFactor: f32,
  diffuseTransmissionMapEnabled: i32,
  diffuseTransmissionColorFactor: vec3f,
  diffuseTransmissionColorMapEnabled: i32,
  multiscatterColorFactor: vec3f,
  multiscatterColorMapEnabled: i32,
  scatterAnisotropy: f32,

  bumpUVSet: i32,
  bumpUVTransform: mat3x3f,
  diffuseTransmissionUVSet: i32,
  diffuseTransmissionUVTransform: mat3x3f,
  diffuseTransmissionColorUVSet: i32,
  diffuseTransmissionColorUVTransform: mat3x3f,
  multiscatterColorUVSet: i32,
  multiscatterColorUVTransform: mat3x3f,
  lightmapMapEnabled: u32,
  lightmapIntensity: f32,
  lightmapUVSet: i32,
  lightmapUVTransform: mat3x3f,
  scatterStrengthFactor: f32,
}

@group(3) @binding(auto) var<uniform> pbrMaterial : pbrMaterialUniforms;

// Samplers
#ifdef HAS_BASECOLORMAP
@group(3) @binding(auto) var pbr_baseColorSampler: texture_2d<f32>;
@group(3) @binding(auto) var pbr_baseColorSamplerSampler: sampler;
#endif
#ifdef HAS_NORMALMAP
@group(3) @binding(auto) var pbr_normalSampler: texture_2d<f32>;
@group(3) @binding(auto) var pbr_normalSamplerSampler: sampler;
#endif
#ifdef HAS_EMISSIVEMAP
@group(3) @binding(auto) var pbr_emissiveSampler: texture_2d<f32>;
@group(3) @binding(auto) var pbr_emissiveSamplerSampler: sampler;
#endif
#ifdef HAS_LIGHTMAP
@group(3) @binding(auto) var pbr_lightmapSampler: texture_2d<f32>;
@group(3) @binding(auto) var pbr_lightmapSamplerSampler: sampler;
#endif
#ifdef HAS_METALROUGHNESSMAP
@group(3) @binding(auto) var pbr_metallicRoughnessSampler: texture_2d<f32>;
@group(3) @binding(auto) var pbr_metallicRoughnessSamplerSampler: sampler;
#endif
#ifdef HAS_OCCLUSIONMAP
@group(3) @binding(auto) var pbr_occlusionSampler: texture_2d<f32>;
@group(3) @binding(auto) var pbr_occlusionSamplerSampler: sampler;
#endif
#ifdef HAS_SPECULARCOLORMAP
@group(3) @binding(auto) var pbr_specularColorSampler: texture_2d<f32>;
@group(3) @binding(auto) var pbr_specularColorSamplerSampler: sampler;
#endif
#ifdef HAS_SPECULARINTENSITYMAP
@group(3) @binding(auto) var pbr_specularIntensitySampler: texture_2d<f32>;
@group(3) @binding(auto) var pbr_specularIntensitySamplerSampler: sampler;
#endif
#ifdef HAS_TRANSMISSIONMAP
@group(3) @binding(auto) var pbr_transmissionSampler: texture_2d<f32>;
@group(3) @binding(auto) var pbr_transmissionSamplerSampler: sampler;
#endif
#ifdef HAS_THICKNESSMAP
@group(3) @binding(auto) var pbr_thicknessSampler: texture_2d<f32>;
@group(3) @binding(auto) var pbr_thicknessSamplerSampler: sampler;
#endif
#ifdef HAS_CLEARCOATMAP
@group(3) @binding(auto) var pbr_clearcoatSampler: texture_2d<f32>;
@group(3) @binding(auto) var pbr_clearcoatSamplerSampler: sampler;
#endif
#ifdef HAS_CLEARCOATROUGHNESSMAP
@group(3) @binding(auto) var pbr_clearcoatRoughnessSampler: texture_2d<f32>;
@group(3) @binding(auto) var pbr_clearcoatRoughnessSamplerSampler: sampler;
#endif
#ifdef HAS_CLEARCOATNORMALMAP
@group(3) @binding(auto) var pbr_clearcoatNormalSampler: texture_2d<f32>;
@group(3) @binding(auto) var pbr_clearcoatNormalSamplerSampler: sampler;
#endif
#ifdef HAS_SHEENCOLORMAP
@group(3) @binding(auto) var pbr_sheenColorSampler: texture_2d<f32>;
@group(3) @binding(auto) var pbr_sheenColorSamplerSampler: sampler;
#endif
#ifdef HAS_SHEENROUGHNESSMAP
@group(3) @binding(auto) var pbr_sheenRoughnessSampler: texture_2d<f32>;
@group(3) @binding(auto) var pbr_sheenRoughnessSamplerSampler: sampler;
#endif
#ifdef HAS_IRIDESCENCEMAP
@group(3) @binding(auto) var pbr_iridescenceSampler: texture_2d<f32>;
@group(3) @binding(auto) var pbr_iridescenceSamplerSampler: sampler;
#endif
#ifdef HAS_IRIDESCENCETHICKNESSMAP
@group(3) @binding(auto) var pbr_iridescenceThicknessSampler: texture_2d<f32>;
@group(3) @binding(auto) var pbr_iridescenceThicknessSamplerSampler: sampler;
#endif
#ifdef HAS_ANISOTROPYMAP
@group(3) @binding(auto) var pbr_anisotropySampler: texture_2d<f32>;
@group(3) @binding(auto) var pbr_anisotropySamplerSampler: sampler;
#endif
#ifdef HAS_BUMPMAP
@group(3) @binding(auto) var pbr_bumpSampler: texture_2d<f32>;
@group(3) @binding(auto) var pbr_bumpSamplerSampler: sampler;
#endif
#ifdef HAS_DIFFUSETRANSMISSIONMAP
@group(3) @binding(auto) var pbr_diffuseTransmissionSampler: texture_2d<f32>;
@group(3) @binding(auto) var pbr_diffuseTransmissionSamplerSampler: sampler;
#endif
#ifdef HAS_DIFFUSETRANSMISSIONCOLORMAP
@group(3) @binding(auto) var pbr_diffuseTransmissionColorSampler: texture_2d<f32>;
@group(3) @binding(auto) var pbr_diffuseTransmissionColorSamplerSampler: sampler;
#endif
#ifdef HAS_MULTISCATTERCOLORMAP
@group(3) @binding(auto) var pbr_multiscatterColorSampler: texture_2d<f32>;
@group(3) @binding(auto) var pbr_multiscatterColorSamplerSampler: sampler;
#endif
// Encapsulate the various inputs used by the various functions in the shading equation
// We store values in this struct to simplify the integration of alternative implementations
// of the shading terms, outlined in the Readme.MD Appendix.
struct PBRInfo {
  NdotL: f32,                  // cos angle between normal and light direction
  NdotV: f32,                  // cos angle between normal and view direction
  NdotH: f32,                  // cos angle between normal and half vector
  LdotH: f32,                  // cos angle between light direction and half vector
  VdotH: f32,                  // cos angle between view direction and half vector
  perceptualRoughness: f32,    // roughness value, as authored by the model creator (input to shader)
  metalness: f32,              // metallic value at the surface
  reflectance0: vec3f,            // full reflectance color (normal incidence angle)
  reflectance90: vec3f,           // reflectance color at grazing angle
  alphaRoughness: f32,         // roughness mapped to a more linear change in the roughness (proposed by [2])
  diffuseColor: vec3f,            // color contribution from diffuse lighting
  specularColor: vec3f,           // color contribution from specular lighting
  n: vec3f,                       // normal at surface point
  v: vec3f,                       // vector from surface point to camera
  l: vec3f,                       // direction from the surface toward the current light
  h: vec3f                        // half vector between the current light and camera
};

const M_PI = 3.141592653589793;
const c_MinRoughness = 0.04;

// Widen sub-pixel specular lobes using the screen-space normal footprint.
// This is geometric specular antialiasing: the normal variance is converted
// into an additional squared perceptual roughness before evaluating BRDFs.
fn widenSpecularRoughness(perceptualRoughness: f32, normal: vec3f) -> f32 {
  let normalDerivativeX = dpdx(normal);
  let normalDerivativeY = dpdy(normal);
  let normalVariance =
    dot(normalDerivativeX, normalDerivativeX) +
    dot(normalDerivativeY, normalDerivativeY);
  let kernelRoughnessSquared = min(2.0 * normalVariance, 1.0);
  return clamp(
    sqrt(perceptualRoughness * perceptualRoughness + kernelRoughnessSquared),
    c_MinRoughness,
    1.0
  );
}

fn SRGBtoLINEAR(srgbIn: vec4f ) -> vec4f
{
  var linOut: vec3f = srgbIn.xyz;
#ifdef MANUAL_SRGB
  let bLess: vec3f = step(vec3f(0.04045), srgbIn.xyz);
  linOut = mix(
    srgbIn.xyz / vec3f(12.92),
    pow((srgbIn.xyz + vec3f(0.055)) / vec3f(1.055), vec3f(2.4)),
    bLess
  );
#ifdef SRGB_FAST_APPROXIMATION
  linOut = pow(srgbIn.xyz, vec3f(2.2));
#endif
#endif
  return vec4f(linOut, srgbIn.w);
}

fn getMaterialUV(uvSet: i32, uvTransform: mat3x3f) -> vec2f
{
  var baseUV = fragmentInputs.pbr_vUV0;
  if (uvSet == 1) {
    baseUV = fragmentInputs.pbr_vUV1;
  }
  return (uvTransform * vec3f(baseUV, 1.0)).xy;
}

// Returns the linear base color texel, or white when the map is not bound or is disabled.
// Every shader that reads the base color map calls this, so they all honor the same flag.
fn pbr_sampleBaseColorMap() -> vec4f
{
#ifdef HAS_BASECOLORMAP
  if (pbrMaterial.baseColorMapEnabled != 0u) {
    let uv = getMaterialUV(pbrMaterial.baseColorUVSet, pbrMaterial.baseColorUVTransform);
    return SRGBtoLINEAR(textureSample(pbr_baseColorSampler, pbr_baseColorSamplerSampler, uv));
  }
#endif
  return vec4f(1.0);
}

// Returns the metallic-roughness texel, or white when the map is not bound or is disabled.
// Roughness is stored in the green channel and metallic in the blue channel.
fn pbr_sampleMetallicRoughnessMap() -> vec4f
{
#ifdef HAS_METALROUGHNESSMAP
  if (pbrMaterial.metallicRoughnessMapEnabled != 0u) {
    let uv = getMaterialUV(
      pbrMaterial.metallicRoughnessUVSet,
      pbrMaterial.metallicRoughnessUVTransform
    );
    return textureSample(pbr_metallicRoughnessSampler, pbr_metallicRoughnessSamplerSampler, uv);
  }
#endif
  return vec4f(1.0);
}

// Build the tangent basis from interpolated attributes or screen-space derivatives.
fn getTBN(uv: vec2f) -> mat3x3f
{
  let pos_dx: vec3f = dpdx(fragmentInputs.pbr_vPosition);
  let pos_dy: vec3f = dpdy(fragmentInputs.pbr_vPosition);
  let tex_dx: vec3f = dpdx(vec3f(uv, 0.0));
  let tex_dy: vec3f = dpdy(vec3f(uv, 0.0));
  let uvDeterminant: f32 = tex_dx.x * tex_dy.y - tex_dy.x * tex_dx.y;
  // Texture coordinates that do not vary across the pixel give no tangent direction, and the
  // division would be 0 / 0. Constant or collapsed UVs and a missing TEXCOORD_0 all do this.
  // Use the screen-space x direction instead, as the Khronos sample renderer does, so the
  // normal stays finite.
  var t: vec3f = pos_dx;
  if (uvDeterminant != 0.0) {
    t = (tex_dy.y * pos_dx - tex_dx.y * pos_dy) / uvDeterminant;
  }

  var ng: vec3f = cross(pos_dy, pos_dx);
#ifdef HAS_NORMALS
  ng = normalize(fragmentInputs.pbr_vNormal);
#endif
  t = t - ng * dot(ng, t);
  // The fallback derivative can be parallel to an authored shading normal. Rounding then leaves a
  // tiny residual instead of zero, so compare it with the derivative it was projected from.
  if (uvDeterminant == 0.0 && dot(t, t) <= 1.0e-6 * dot(pos_dx, pos_dx)) {
    let axis = select(vec3f(0.0, 1.0, 0.0), vec3f(1.0, 0.0, 0.0), abs(ng.x) < 0.5);
    t = cross(ng, axis);
  }
  t = normalize(t);
  var b: vec3f = normalize(cross(ng, t));
  var tbn: mat3x3f = mat3x3f(t, b, ng);
#ifdef HAS_TANGENTS
  tbn = fragmentInputs.pbr_vTBN;
#endif

#ifdef DOUBLE_SIDED
#ifdef HAS_NORMALS
  // Derivative normals already face the viewer; only flip an authored basis.
  if (!pbr_frontFacing) { tbn = mat3x3f(-tbn[0], -tbn[1], -tbn[2]); }
#endif
#endif
  return tbn;
}

// Find the normal for this fragment, pulling either from a predefined normal map
// or from the interpolated mesh normal and tangent attributes.
fn getMappedNormal(
  normalSampler: texture_2d<f32>,
  normalSamplerBinding: sampler,
  tbn: mat3x3f,
  normalScale: f32,
  uv: vec2f
) -> vec3f
{
  let n = textureSample(normalSampler, normalSamplerBinding, uv).rgb;
  return normalize(tbn * ((2.0 * n - 1.0) * vec3f(normalScale, normalScale, 1.0)));
}

fn getNormal(tbn: mat3x3f, uv: vec2f) -> vec3f
{
  // The tbn matrix is linearly interpolated, so we need to re-normalize
  var n: vec3f = normalize(tbn[2].xyz);
#ifdef HAS_NORMALMAP
  if (pbrMaterial.normalMapEnabled != 0u) {
    n = getMappedNormal(
      pbr_normalSampler,
      pbr_normalSamplerSampler,
      tbn,
      pbrMaterial.normalScale,
      uv
    );
  }
#endif

#ifdef HAS_BUMPMAP
  let bumpUV = getMaterialUV(pbrMaterial.bumpUVSet, pbrMaterial.bumpUVTransform);
  let bumpTexelSize = 1.0 / vec2f(textureDimensions(pbr_bumpSampler, 0));
  let bumpHeight = textureSample(pbr_bumpSampler, pbr_bumpSamplerSampler, bumpUV).r;
  let bumpGradient = vec2f(
    textureSample(
      pbr_bumpSampler,
      pbr_bumpSamplerSampler,
      bumpUV + vec2f(bumpTexelSize.x, 0.0)
    ).r - bumpHeight,
    textureSample(
      pbr_bumpSampler,
      pbr_bumpSamplerSampler,
      bumpUV + vec2f(0.0, bumpTexelSize.y)
    ).r - bumpHeight
  );
  n = normalize(n - pbrMaterial.bumpFactor *
    (tbn[0] * bumpGradient.x + tbn[1] * bumpGradient.y));
#endif

  return n;
}

fn getClearcoatNormal(tbn: mat3x3f, baseNormal: vec3f, uv: vec2f) -> vec3f
{
#ifdef HAS_CLEARCOATNORMALMAP
  return getMappedNormal(
    pbr_clearcoatNormalSampler,
    pbr_clearcoatNormalSamplerSampler,
    tbn,
    1.0,
    uv
  );
#else
  return baseNormal;
#endif
}

// Calculation of the lighting contribution from an optional Image Based Light source.
// Precomputed Environment Maps are required uniform inputs and are computed as outlined in [1].
// See our README.md on Environment Maps [3] for additional discussion.
#ifdef USE_IBL
/** Maps a shading-space direction into the cubemap basis, then applies environment yaw. */
fn pbr_getEnvironmentDirection(direction: vec3f, shadingToEnvironment: mat3x3f) -> vec3f {
  let environmentDirection = shadingToEnvironment * direction;
#ifdef USE_SCENE_ENVIRONMENT
  let rotationSine = sin(pbrScene.environmentRotation);
  let rotationCosine = cos(pbrScene.environmentRotation);
  let environmentRotation = mat2x2f(
    vec2f(rotationCosine, rotationSine),
    vec2f(-rotationSine, rotationCosine)
  );
  let rotatedDirection = environmentRotation * environmentDirection.xz;
  return vec3f(rotatedDirection.x, environmentDirection.y, rotatedDirection.y);
#else
  return environmentDirection;
#endif
}

fn getIBLContribution(pbrInfo: PBRInfo, n: vec3f, reflection: vec3f, shadingToEnvironment: mat3x3f) -> vec3f
{
#ifdef USE_SCENE_ENVIRONMENT
  let maximumMipLevel = max(pbrScene.environmentMipCount - 1.0, 0.0);
#else
  let maximumMipLevel = 9.0;
#endif
  let environmentNormal = pbr_getEnvironmentDirection(n, shadingToEnvironment);
  let environmentReflection = pbr_getEnvironmentDirection(reflection, shadingToEnvironment);
  let lod = pbrInfo.perceptualRoughness * maximumMipLevel;
  // retrieve a scale and bias to F0. See [1], Figure 3
  let brdfSample = textureSampleLevel(
    pbr_brdfLUT,
    pbr_brdfLUTSampler,
    vec2f(pbrInfo.NdotV, 1.0 - pbrInfo.perceptualRoughness),
    0.0
  );
  let diffuseSample = textureSampleLevel(
    pbr_diffuseEnvSampler,
    pbr_diffuseEnvSamplerSampler,
    environmentNormal,
    0.0
  );
  var specularSample = textureSampleLevel(
    pbr_specularEnvSampler,
    pbr_specularEnvSamplerSampler,
    environmentReflection,
    0.0
  );
#ifdef USE_TEX_LOD
  specularSample = textureSampleLevel(
    pbr_specularEnvSampler,
    pbr_specularEnvSamplerSampler,
    environmentReflection,
    lod
  );
#endif

#ifdef USE_SCENE_ENVIRONMENT
  let brdf = brdfSample.rgb;
  let diffuseLight = diffuseSample.rgb;
  let specularLight = specularSample.rgb;
#else
  let brdf = SRGBtoLINEAR(brdfSample).rgb;
  let diffuseLight = SRGBtoLINEAR(diffuseSample).rgb;
  let specularLight = SRGBtoLINEAR(specularSample).rgb;
#endif

  let diffuse = diffuseLight * pbrInfo.diffuseColor * pbrMaterial.scaleIBLAmbient.x;
  let specular =
    specularLight * (pbrInfo.specularColor * brdf.x + brdf.y) * pbrMaterial.scaleIBLAmbient.y;

#ifdef USE_SCENE_ENVIRONMENT
  return (diffuse + specular) * max(pbrScene.environmentIntensity, 0.0);
#else
  return diffuse + specular;
#endif
}
#endif

// Basic Lambertian diffuse
// Implementation from Lambert's Photometria https://archive.org/details/lambertsphotome00lambgoog
// See also [1], Equation 1
fn diffuse(pbrInfo: PBRInfo) -> vec3<f32> {
  return pbrInfo.diffuseColor / M_PI;
}

// The following equation models the Fresnel reflectance term of the spec equation (aka F())
// Implementation of fresnel from [4], Equation 15
fn specularReflection(pbrInfo: PBRInfo) -> vec3<f32> {
  return pbrInfo.reflectance0 +
    (pbrInfo.reflectance90 - pbrInfo.reflectance0) *
    pow(clamp(1.0 - pbrInfo.VdotH, 0.0, 1.0), 5.0);
}

// This calculates the specular geometric attenuation (aka G()),
// where rougher material will reflect less light back to the viewer.
// This implementation is based on [1] Equation 4, and we adopt their modifications to
// alphaRoughness as input as originally proposed in [2].
fn geometricOcclusion(pbrInfo: PBRInfo) -> f32 {
  let NdotL: f32 = pbrInfo.NdotL;
  let NdotV: f32 = pbrInfo.NdotV;
  let r: f32 = pbrInfo.alphaRoughness;

  let attenuationL = 2.0 * NdotL / (NdotL + sqrt(r * r + (1.0 - r * r) * (NdotL * NdotL)));
  let attenuationV = 2.0 * NdotV / (NdotV + sqrt(r * r + (1.0 - r * r) * (NdotV * NdotV)));
  return attenuationL * attenuationV;
}

// The following equation(s) model the distribution of microfacet normals across
// the area being drawn (aka D())
// Implementation from "Average Irregularity Representation of a Roughened Surface
// for Ray Reflection" by T. S. Trowbridge, and K. P. Reitz
// Follows the distribution function recommended in the SIGGRAPH 2013 course notes
// from EPIC Games [1], Equation 3.
fn microfacetDistribution(pbrInfo: PBRInfo) -> f32 {
  let roughnessSq = pbrInfo.alphaRoughness * pbrInfo.alphaRoughness;
  let f = (pbrInfo.NdotH * roughnessSq - pbrInfo.NdotH) * pbrInfo.NdotH + 1.0;
  return roughnessSq / (M_PI * f * f);
}

fn maxComponent(value: vec3f) -> f32 {
  return max(max(value.r, value.g), value.b);
}

fn getDielectricF0(ior: f32) -> f32 {
  let clampedIor = max(ior, 1.0);
  let ratio = (clampedIor - 1.0) / (clampedIor + 1.0);
  return ratio * ratio;
}

fn normalizeDirection(direction: vec2f) -> vec2f {
  let directionLength = length(direction);
  if (directionLength > 0.0001) {
    return direction / directionLength;
  }

  return vec2f(1.0, 0.0);
}

fn rotateDirection(direction: vec2f, rotation: f32) -> vec2f {
  let s = sin(rotation);
  let c = cos(rotation);
  return vec2f(direction.x * c - direction.y * s, direction.x * s + direction.y * c);
}

fn encodeLinearSRGB(linearColor: vec3f) -> vec3f {
  let positiveColor = max(linearColor, vec3f(0.0));
  return select(
    positiveColor * 12.92,
    1.055 * pow(positiveColor, vec3f(1.0 / 2.4)) - 0.055,
    positiveColor > vec3f(0.0031308)
  );
}

fn toneMapKhronosPBRNeutral(inputColor: vec3f) -> vec3f {
  let startCompression = 0.76;
  let darkestChannel = min(inputColor.r, min(inputColor.g, inputColor.b));
  let offset = select(
    0.04,
    darkestChannel - 6.25 * darkestChannel * darkestChannel,
    darkestChannel < 0.08
  );
  var color = inputColor - vec3f(offset);
  let peak = maxComponent(color);
  if (peak < startCompression) {
    return color;
  }

  let compressionRange = 1.0 - startCompression;
  let compressedPeak = 1.0 - compressionRange * compressionRange /
    (peak + compressionRange - startCompression);
  color *= compressedPeak / max(peak, 0.0001);
  let desaturation = 1.0 - 1.0 / (0.15 * (peak - compressedPeak) + 1.0);
  return mix(color, vec3f(compressedPeak), desaturation);
}

fn applySceneColorManagement(sceneColor: vec3f) -> vec3f {
#ifdef USE_SCENE_COLOR_MANAGEMENT
  var color = max(sceneColor, vec3f(0.0)) * max(pbrScene.exposure, 0.0);
  if (pbrScene.toneMapMode == 1) {
    color /= vec3f(1.0) + color;
  } else if (pbrScene.toneMapMode == 2) {
    color = toneMapKhronosPBRNeutral(color);
  } else if (pbrScene.toneMapMode == 3) {
    color = clamp(
      (color * (2.51 * color + 0.03)) / (color * (2.43 * color + 0.59) + 0.14),
      vec3f(0.0),
      vec3f(1.0)
    );
  }
  if (pbrScene.outputEncoding == 0) {
    return color;
  }
  return encodeLinearSRGB(color);
#else
  return pow(max(sceneColor, vec3f(0.0)), vec3f(1.0 / 2.2));
#endif
}

fn dielectricSchlick(reflectance: f32, cosine: f32) -> f32 {
  return reflectance + (1.0 - reflectance) * pow(clamp(1.0 - cosine, 0.0, 1.0), 5.0);
}

fn evaluateIridescenceSensitivity(opticalPathDifference: f32, phaseShift: vec3f) -> vec3f {
  let phase = 2.0 * M_PI * opticalPathDifference * 1.0e-9;
  let sensitivity = vec3f(5.4856e-13, 4.4201e-13, 5.2481e-13);
  let position = vec3f(1.6810e6, 1.7953e6, 2.2084e6);
  let variance = vec3f(4.3278e9, 9.3046e9, 6.6121e9);
  var xyz = sensitivity * sqrt(2.0 * M_PI * variance) *
    cos(position * phase + phaseShift) * exp(-phase * phase * variance);
  xyz.x += 9.7470e-14 * sqrt(2.0 * M_PI * 4.5282e9) *
    cos(2.2399e6 * phase + phaseShift.x) * exp(-4.5282e9 * phase * phase);
  xyz /= 1.0685e-7;
  return mat3x3f(
    vec3f(3.2404542, -0.9692660, 0.0556434),
    vec3f(-1.5371385, 1.8760108, -0.2040259),
    vec3f(-0.4985314, 0.0415560, 1.0572252)
  ) * xyz;
}

fn getIridescenceTint(
  iridescence: f32,
  thickness: f32,
  NdotV: f32,
  baseReflectance: vec3f
) -> vec3f {
  if (iridescence <= 0.0 || thickness <= 0.0) {
    return baseReflectance;
  }

  let filmIor = max(pbrMaterial.iridescenceIor, 1.0);
  let sineSquared = (1.0 - NdotV * NdotV) / (filmIor * filmIor);
  let cosineSquared = 1.0 - sineSquared;
  if (cosineSquared <= 0.0) {
    return mix(baseReflectance, vec3f(1.0), iridescence);
  }
  let filmCosine = sqrt(cosineSquared);
  let firstInterfaceReflectance = dielectricSchlick(getDielectricF0(filmIor), NdotV);
  let transmittedEnergy = 1.0 - firstInterfaceReflectance;
  let squareRootReflectance = sqrt(clamp(baseReflectance, vec3f(0.0), vec3f(0.9999)));
  let baseIor = (vec3f(1.0) + squareRootReflectance) /
    (vec3f(1.0) - squareRootReflectance);
  var secondInterfaceF0 = (baseIor - vec3f(filmIor)) / (baseIor + vec3f(filmIor));
  secondInterfaceF0 *= secondInterfaceF0;
  let secondInterfaceReflectance = secondInterfaceF0 +
    (vec3f(1.0) - secondInterfaceF0) * pow(1.0 - filmCosine, 5.0);
  let phaseShift = vec3f(M_PI) + select(
    vec3f(0.0),
    vec3f(M_PI),
    baseIor < vec3f(filmIor)
  );
  let opticalPathDifference = 2.0 * filmIor * thickness * filmCosine;
  let combinedReflectance = clamp(
    firstInterfaceReflectance * secondInterfaceReflectance,
    vec3f(0.00001),
    vec3f(0.9999)
  );
  let recurringAmplitude = sqrt(combinedReflectance);
  let interfaceResponse = transmittedEnergy * transmittedEnergy * secondInterfaceReflectance /
    (vec3f(1.0) - combinedReflectance);
  var reflectedSpectrum = vec3f(firstInterfaceReflectance) + interfaceResponse;
  var harmonicAmplitude = interfaceResponse - vec3f(transmittedEnergy);
  for (var harmonic = 1; harmonic <= 2; harmonic++) {
    harmonicAmplitude *= recurringAmplitude;
    reflectedSpectrum += harmonicAmplitude * 2.0 * evaluateIridescenceSensitivity(
      f32(harmonic) * opticalPathDifference,
      f32(harmonic) * phaseShift
    );
  }
  return mix(baseReflectance, clamp(reflectedSpectrum, vec3f(0.0), vec3f(1.0)), iridescence);
}

fn getVolumeAttenuation(thickness: f32) -> vec3f {
  if (thickness <= 0.0) {
    return vec3f(1.0);
  }

  let attenuationCoefficient =
    -log(max(pbrMaterial.attenuationColor, vec3f(0.0001))) /
    max(pbrMaterial.attenuationDistance, 0.0001);
  return exp(-attenuationCoefficient * thickness);
}

// KHR_materials_volume_scatter is an active draft. This evaluates a local,
// thickness-aware single-scattering approximation rather than random walk.
fn getDiffuseTransmissionAttenuation(
  pbrInfo: PBRInfo,
  multiscatterColor: vec3f,
  thickness: f32
) -> vec3f {
  let volumeAttenuation = getVolumeAttenuation(thickness);
  let scatteringStrength = maxComponent(multiscatterColor);
  if (thickness <= 0.0 || scatteringStrength <= 0.0001) {
    return volumeAttenuation;
  }

  let anisotropy = clamp(pbrMaterial.scatterAnisotropy, -0.95, 0.95);
  let scatteringCosine = clamp(dot(-pbrInfo.v, pbrInfo.l), -1.0, 1.0);
  let phaseDenominator = max(
    1.0 + anisotropy * anisotropy - 2.0 * anisotropy * scatteringCosine,
    0.0001
  );
  let phaseWeight = clamp(
    (1.0 - anisotropy * anisotropy) / pow(phaseDenominator, 1.5),
    0.0,
    4.0
  );
  let scatteringDepth = thickness / max(pbrMaterial.attenuationDistance, 0.0001);
  let scatteringProbability = 1.0 - exp(-scatteringDepth);
  let scatteringColor = clamp(multiscatterColor, vec3f(0.0), vec3f(1.0));
  return mix(
    volumeAttenuation,
    volumeAttenuation * mix(vec3f(1.0), scatteringColor * phaseWeight, scatteringColor),
    scatteringProbability
  );
}

fn calculateDiffuseTransmissionLight(
  pbrInfo: PBRInfo,
  lightColor: vec3f,
  diffuseTransmissionColor: vec3f,
  diffuseTransmission: f32,
  multiscatterColor: vec3f,
  thickness: f32
) -> vec3f {
  let oppositeHemisphere = max(dot(-pbrInfo.n, pbrInfo.l), 0.0);
  if (oppositeHemisphere <= 0.0 || diffuseTransmission <= 0.0) {
    return vec3f(0.0);
  }

  let nonReflectedEnergy = vec3f(1.0) - clamp(pbrInfo.reflectance0, vec3f(0.0), vec3f(1.0));
  let attenuatedColor = getDiffuseTransmissionAttenuation(
    pbrInfo,
    multiscatterColor,
    thickness
  );
  return lightColor * diffuseTransmissionColor * nonReflectedEnergy *
    attenuatedColor * (diffuseTransmission * oppositeHemisphere / M_PI);
}

#ifdef USE_IBL
fn calculateDiffuseTransmissionIBL(
  pbrInfo: PBRInfo,
  diffuseTransmissionColor: vec3f,
  diffuseTransmission: f32,
  multiscatterColor: vec3f,
  thickness: f32,
  shadingToEnvironment: mat3x3f
) -> vec3f {
  if (diffuseTransmission <= 0.0) {
    return vec3f(0.0);
  }

  let oppositeNormal = pbr_getEnvironmentDirection(-pbrInfo.n, shadingToEnvironment);
#ifdef USE_SCENE_ENVIRONMENT
  let environmentColor = textureSampleLevel(
    pbr_diffuseEnvSampler,
    pbr_diffuseEnvSamplerSampler,
    oppositeNormal,
    0.0
  ).rgb * max(pbrScene.environmentIntensity, 0.0);
#else
  let environmentColor = SRGBtoLINEAR(
    textureSampleLevel(pbr_diffuseEnvSampler, pbr_diffuseEnvSamplerSampler, oppositeNormal, 0.0)
  ).rgb;
#endif
  let nonReflectedEnergy = vec3f(1.0) - clamp(pbrInfo.reflectance0, vec3f(0.0), vec3f(1.0));
  return environmentColor * diffuseTransmissionColor * nonReflectedEnergy *
    getDiffuseTransmissionAttenuation(pbrInfo, multiscatterColor, thickness) *
    diffuseTransmission * pbrMaterial.scaleIBLAmbient.x;
}
#endif

#ifdef USE_TRANSMISSION_FRAMEBUFFER
fn sampleTransmittedSceneColor(
  position: vec3f,
  normal: vec3f,
  viewDirection: vec3f,
  thickness: f32,
  perceptualRoughness: f32,
  indexOfRefraction: f32
) -> vec3f {
  let refractionDirection = refract(
    -viewDirection,
    normal,
    1.0 / max(indexOfRefraction, 1.0)
  );
  let refractedPosition = position + refractionDirection * thickness;
  let clipPosition = pbrScene.projectionMatrix *
    pbrScene.viewMatrix * vec4f(refractedPosition, 1.0);
  var textureCoordinate = clipPosition.xy / max(clipPosition.w, 0.0001) * 0.5 + 0.5;
  textureCoordinate.y = 1.0 - textureCoordinate.y;
  textureCoordinate = clamp(textureCoordinate, vec2f(0.001), vec2f(0.999));

  let blurRadius = perceptualRoughness * perceptualRoughness * 8.0 /
    max(pbrScene.framebufferSize, vec2f(1.0));
  var sceneColor = textureSampleLevel(
    pbr_transmissionFramebufferSampler,
    pbr_transmissionFramebufferSamplerSampler,
    textureCoordinate,
    0.0
  ).rgb * 0.4;
  sceneColor += textureSampleLevel(
    pbr_transmissionFramebufferSampler,
    pbr_transmissionFramebufferSamplerSampler,
    textureCoordinate + vec2f(blurRadius.x, 0.0),
    0.0
  ).rgb * 0.15;
  sceneColor += textureSampleLevel(
    pbr_transmissionFramebufferSampler,
    pbr_transmissionFramebufferSamplerSampler,
    textureCoordinate - vec2f(blurRadius.x, 0.0),
    0.0
  ).rgb * 0.15;
  sceneColor += textureSampleLevel(
    pbr_transmissionFramebufferSampler,
    pbr_transmissionFramebufferSamplerSampler,
    textureCoordinate + vec2f(0.0, blurRadius.y),
    0.0
  ).rgb * 0.15;
  sceneColor += textureSampleLevel(
    pbr_transmissionFramebufferSampler,
    pbr_transmissionFramebufferSamplerSampler,
    textureCoordinate - vec2f(0.0, blurRadius.y),
    0.0
  ).rgb * 0.15;
  return max(sceneColor, vec3f(0.0));
}

fn getTransmittedSceneColor(
  position: vec3f,
  normal: vec3f,
  viewDirection: vec3f,
  thickness: f32,
  perceptualRoughness: f32
) -> vec3f {
  if (pbrMaterial.dispersion <= 0.0) {
    return sampleTransmittedSceneColor(
      position,
      normal,
      viewDirection,
      thickness,
      perceptualRoughness,
      pbrMaterial.ior
    );
  }

  let halfSpread = (max(pbrMaterial.ior, 1.0) - 1.0) * 0.025 * pbrMaterial.dispersion;
  let indicesOfRefraction = max(
    vec3f(pbrMaterial.ior - halfSpread, pbrMaterial.ior, pbrMaterial.ior + halfSpread),
    vec3f(1.0)
  );
  return vec3f(
    sampleTransmittedSceneColor(
      position, normal, viewDirection, thickness, perceptualRoughness, indicesOfRefraction.r
    ).r,
    sampleTransmittedSceneColor(
      position, normal, viewDirection, thickness, perceptualRoughness, indicesOfRefraction.g
    ).g,
    sampleTransmittedSceneColor(
      position, normal, viewDirection, thickness, perceptualRoughness, indicesOfRefraction.b
    ).b
  );
}
#endif

fn createClearcoatPBRInfo(
  basePBRInfo: PBRInfo,
  clearcoatNormal: vec3f,
  clearcoatRoughness: f32
) -> PBRInfo {
  let perceptualRoughness = clamp(clearcoatRoughness, c_MinRoughness, 1.0);
  let alphaRoughness = perceptualRoughness * perceptualRoughness;
  let NdotV = clamp(abs(dot(clearcoatNormal, basePBRInfo.v)), 0.001, 1.0);

  return PBRInfo(
    basePBRInfo.NdotL,
    NdotV,
    basePBRInfo.NdotH,
    basePBRInfo.LdotH,
    basePBRInfo.VdotH,
    perceptualRoughness,
    0.0,
    vec3f(0.04),
    vec3f(1.0),
    alphaRoughness,
    vec3f(0.0),
    vec3f(0.04),
    clearcoatNormal,
    basePBRInfo.v,
    basePBRInfo.l,
    basePBRInfo.h
  );
}

fn calculateClearcoatContribution(
  pbrInfo: PBRInfo,
  lightColor: vec3f,
  clearcoatNormal: vec3f,
  clearcoatFactor: f32,
  clearcoatRoughness: f32
) -> vec3f {
  if (clearcoatFactor <= 0.0) {
    return vec3f(0.0);
  }

  let clearcoatPBRInfo = createClearcoatPBRInfo(pbrInfo, clearcoatNormal, clearcoatRoughness);
  return calculateFinalColor(clearcoatPBRInfo, lightColor) * clearcoatFactor;
}

#ifdef USE_IBL
fn calculateClearcoatIBLContribution(
  pbrInfo: PBRInfo,
  clearcoatNormal: vec3f,
  reflection: vec3f,
  clearcoatFactor: f32,
  clearcoatRoughness: f32,
  shadingToEnvironment: mat3x3f
) -> vec3f {
  if (clearcoatFactor <= 0.0) {
    return vec3f(0.0);
  }

  let clearcoatPBRInfo = createClearcoatPBRInfo(pbrInfo, clearcoatNormal, clearcoatRoughness);
  return getIBLContribution(clearcoatPBRInfo, clearcoatNormal, reflection, shadingToEnvironment) * clearcoatFactor;
}
#endif

fn calculateSheenContribution(
  pbrInfo: PBRInfo,
  lightColor: vec3f,
  sheenColor: vec3f,
  sheenRoughness: f32
) -> vec3f {
  if (maxComponent(sheenColor) <= 0.0) {
    return vec3f(0.0);
  }

  let alpha = max(sheenRoughness * sheenRoughness, 0.0001);
  let inverseAlpha = 1.0 / alpha;
  let sineSquared = max(1.0 - pbrInfo.NdotH * pbrInfo.NdotH, 0.0);
  let distribution = (2.0 + inverseAlpha) * pow(sineSquared, inverseAlpha * 0.5) /
    (2.0 * M_PI);
  let visibility = 1.0 / max(
    4.0 * (pbrInfo.NdotL + pbrInfo.NdotV - pbrInfo.NdotL * pbrInfo.NdotV),
    0.0001
  );
  return pbrInfo.NdotL * lightColor * sheenColor * distribution * visibility *
    (1.0 - pbrInfo.metalness);
}

fn calculateAnisotropicLightColor(
  pbrInfo: PBRInfo,
  lightColor: vec3f,
  anisotropyTangent: vec3f,
  anisotropyStrength: f32
) -> vec3f {
  if (anisotropyStrength <= 0.0) {
    return calculateFinalColor(pbrInfo, lightColor);
  }

  let anisotropyBitangent = normalize(cross(pbrInfo.n, anisotropyTangent));
  let tangentRoughness = mix(
    pbrInfo.alphaRoughness,
    1.0,
    anisotropyStrength * anisotropyStrength
  );
  let bitangentRoughness = clamp(pbrInfo.alphaRoughness, 0.001, 1.0);
  let roughnessProduct = tangentRoughness * bitangentRoughness;
  let distributionVector = vec3f(
    bitangentRoughness * dot(anisotropyTangent, pbrInfo.h),
    tangentRoughness * dot(anisotropyBitangent, pbrInfo.h),
    roughnessProduct * pbrInfo.NdotH
  );
  let distributionFactor = roughnessProduct /
    max(dot(distributionVector, distributionVector), 1.0e-20);
  let distribution = roughnessProduct * distributionFactor * distributionFactor / M_PI;
  let viewMask = pbrInfo.NdotL * length(vec3f(
    tangentRoughness * dot(anisotropyTangent, pbrInfo.v),
    bitangentRoughness * dot(anisotropyBitangent, pbrInfo.v),
    pbrInfo.NdotV
  ));
  let lightMask = pbrInfo.NdotV * length(vec3f(
    tangentRoughness * dot(anisotropyTangent, pbrInfo.l),
    bitangentRoughness * dot(anisotropyBitangent, pbrInfo.l),
    pbrInfo.NdotL
  ));
  let visibility = clamp(0.5 / max(viewMask + lightMask, 0.000001), 0.0, 1.0);
  let fresnel = specularReflection(pbrInfo);
  let diffuseContribution = (vec3f(1.0) - fresnel) * diffuse(pbrInfo);
  return pbrInfo.NdotL * lightColor *
    (diffuseContribution + fresnel * distribution * visibility);
}

fn getAnisotropicReflection(
  pbrInfo: PBRInfo,
  anisotropyTangent: vec3f,
  anisotropyStrength: f32
) -> vec3f {
  if (anisotropyStrength <= 0.0) {
    return -normalize(reflect(pbrInfo.v, pbrInfo.n));
  }
  let anisotropyBitangent = normalize(cross(pbrInfo.n, anisotropyTangent));
  var anisotropicNormal = normalize(cross(anisotropyBitangent, pbrInfo.v));
  anisotropicNormal = normalize(cross(anisotropicNormal, anisotropyBitangent));
  let bend = anisotropyStrength * (1.0 - pbrInfo.perceptualRoughness);
  return -normalize(reflect(pbrInfo.v, normalize(mix(pbrInfo.n, anisotropicNormal, bend))));
}

fn calculateMaterialLightColor(
  pbrInfo: PBRInfo,
  lightColor: vec3f,
  clearcoatNormal: vec3f,
  clearcoatFactor: f32,
  clearcoatRoughness: f32,
  sheenColor: vec3f,
  sheenRoughness: f32,
  anisotropyTangent: vec3f,
  anisotropyStrength: f32
) -> vec3f {
  var color = calculateAnisotropicLightColor(
    pbrInfo,
    lightColor,
    anisotropyTangent,
    anisotropyStrength
  );
  color += calculateClearcoatContribution(
    pbrInfo,
    lightColor,
    clearcoatNormal,
    clearcoatFactor,
    clearcoatRoughness
  );
  color += calculateSheenContribution(pbrInfo, lightColor, sheenColor, sheenRoughness);
  return color;
}

fn PBRInfo_setAmbientLight(pbrInfo: ptr<function, PBRInfo>) {
  (*pbrInfo).NdotL = 1.0;
  (*pbrInfo).NdotH = 0.0;
  (*pbrInfo).LdotH = 0.0;
  (*pbrInfo).VdotH = 1.0;
  (*pbrInfo).l = (*pbrInfo).n;
  (*pbrInfo).h = (*pbrInfo).n;
}

fn PBRInfo_setDirectionalLight(pbrInfo: ptr<function, PBRInfo>, lightDirection: vec3<f32>) {
  let n = (*pbrInfo).n;
  let v = (*pbrInfo).v;
  let l = normalize(lightDirection);             // Vector from surface point to light
  let h = normalize(l + v);                      // Half vector between both l and v

  (*pbrInfo).NdotL = clamp(dot(n, l), 0.001, 1.0);
  (*pbrInfo).NdotH = clamp(dot(n, h), 0.0, 1.0);
  (*pbrInfo).LdotH = clamp(dot(l, h), 0.0, 1.0);
  (*pbrInfo).VdotH = clamp(dot(v, h), 0.0, 1.0);
  (*pbrInfo).l = l;
  (*pbrInfo).h = h;
}

fn PBRInfo_setPointLight(pbrInfo: ptr<function, PBRInfo>, pointLight: PointLight) {
  let light_direction = normalize(pointLight.position - fragmentInputs.pbr_vPosition);
  PBRInfo_setDirectionalLight(pbrInfo, light_direction);
}

fn PBRInfo_setSpotLight(pbrInfo: ptr<function, PBRInfo>, spotLight: SpotLight) {
  let light_direction = normalize(spotLight.position - fragmentInputs.pbr_vPosition);
  PBRInfo_setDirectionalLight(pbrInfo, light_direction);
}

fn calculateFinalColor(pbrInfo: PBRInfo, lightColor: vec3<f32>) -> vec3<f32> {
  // Calculate the shading terms for the microfacet specular shading model
  let F = specularReflection(pbrInfo);
  let G = geometricOcclusion(pbrInfo);
  let D = microfacetDistribution(pbrInfo);

  // Calculation of analytical lighting contribution
  let diffuseContrib = (1.0 - F) * diffuse(pbrInfo);
  let specContrib = F * G * D / (4.0 * pbrInfo.NdotL * pbrInfo.NdotV);
  // Obtain final intensity as reflectance (BRDF) scaled by the energy of the light (cosine law)
  return pbrInfo.NdotL * lightColor * (diffuseContrib + specContrib);
}

// Visibility for the first four spotlights; environment and other lights are unaffected.
var<private> pbr_ambientVisibility: f32 = 1.0;

/**
 * Evaluates PBR with explicit view and environment coordinates and light visibility.
 * @param vertexColor - Linear vertex color multiplied into the base color.
 * @param viewDirection - Direction from the surface toward the eye, in shading space.
 * @param shadingToEnvironment - Rotation applied to environment directions before scene yaw.
 * @param directionalVisibility - Visibility of the directional light contribution.
 * @param pointVisibility - Visibility of the first four point lights.
 * @param spotVisibility - Visibility of the first four spotlights.
 */
fn pbr_filterColorWithViewAndShadows(vertexColor: vec4f, viewDirection: vec3f, shadingToEnvironment: mat3x3f, directionalVisibility: f32, pointVisibility: vec4f, spotVisibility: vec4f) -> vec4f {
  let normalUV = getMaterialUV(pbrMaterial.normalUVSet, pbrMaterial.normalUVTransform);
  let occlusionUV = getMaterialUV(pbrMaterial.occlusionUVSet, pbrMaterial.occlusionUVTransform);
  let emissiveUV = getMaterialUV(pbrMaterial.emissiveUVSet, pbrMaterial.emissiveUVTransform);
  let lightmapUV = getMaterialUV(pbrMaterial.lightmapUVSet, pbrMaterial.lightmapUVTransform);
  let specularColorUV = getMaterialUV(
    pbrMaterial.specularColorUVSet,
    pbrMaterial.specularColorUVTransform
  );
  let specularIntensityUV = getMaterialUV(
    pbrMaterial.specularIntensityUVSet,
    pbrMaterial.specularIntensityUVTransform
  );
  let transmissionUV = getMaterialUV(
    pbrMaterial.transmissionUVSet,
    pbrMaterial.transmissionUVTransform
  );
  let thicknessUV = getMaterialUV(pbrMaterial.thicknessUVSet, pbrMaterial.thicknessUVTransform);
  let clearcoatUV = getMaterialUV(pbrMaterial.clearcoatUVSet, pbrMaterial.clearcoatUVTransform);
  let clearcoatRoughnessUV = getMaterialUV(
    pbrMaterial.clearcoatRoughnessUVSet,
    pbrMaterial.clearcoatRoughnessUVTransform
  );
  let clearcoatNormalUV = getMaterialUV(
    pbrMaterial.clearcoatNormalUVSet,
    pbrMaterial.clearcoatNormalUVTransform
  );
  let sheenColorUV = getMaterialUV(
    pbrMaterial.sheenColorUVSet,
    pbrMaterial.sheenColorUVTransform
  );
  let sheenRoughnessUV = getMaterialUV(
    pbrMaterial.sheenRoughnessUVSet,
    pbrMaterial.sheenRoughnessUVTransform
  );
  let iridescenceUV = getMaterialUV(
    pbrMaterial.iridescenceUVSet,
    pbrMaterial.iridescenceUVTransform
  );
  let iridescenceThicknessUV = getMaterialUV(
    pbrMaterial.iridescenceThicknessUVSet,
    pbrMaterial.iridescenceThicknessUVTransform
  );
  let anisotropyUV = getMaterialUV(
    pbrMaterial.anisotropyUVSet,
    pbrMaterial.anisotropyUVTransform
  );
  let diffuseTransmissionUV = getMaterialUV(
    pbrMaterial.diffuseTransmissionUVSet,
    pbrMaterial.diffuseTransmissionUVTransform
  );
  let diffuseTransmissionColorUV = getMaterialUV(
    pbrMaterial.diffuseTransmissionColorUVSet,
    pbrMaterial.diffuseTransmissionColorUVTransform
  );
  let multiscatterColorUV = getMaterialUV(
    pbrMaterial.multiscatterColorUVSet,
    pbrMaterial.multiscatterColorUVTransform
  );

  // The albedo may be defined from a base texture or a flat color
  var baseColor: vec4<f32> = pbr_sampleBaseColorMap() * pbrMaterial.baseColorFactor * vertexColor;

  #ifdef ALPHA_CUTOFF
  if (baseColor.a < pbrMaterial.alphaCutoff) {
    discard;
  }
  #endif

  var color = vec3<f32>(0.0, 0.0, 0.0);
  var transmission = 0.0;

  var lightmapIrradiance = vec3<f32>(0.0);
  #ifdef HAS_LIGHTMAP
  if (pbrMaterial.lightmapMapEnabled != 0u) {
    lightmapIrradiance = textureSample(pbr_lightmapSampler, pbr_lightmapSamplerSampler, lightmapUV).rgb * pbrMaterial.lightmapIntensity;
  }
  #endif

  if (pbrMaterial.unlit != 0u) {
    color = baseColor.rgb;
    #ifdef HAS_LIGHTMAP
    if (pbrMaterial.lightmapMapEnabled != 0u) {
      color *= lightmapIrradiance / M_PI * pbr_ambientVisibility;
      #ifdef HAS_OCCLUSIONMAP
      if (pbrMaterial.occlusionMapEnabled != 0) {
        let ao = textureSample(pbr_occlusionSampler, pbr_occlusionSamplerSampler, occlusionUV).r;
        color = mix(color, color * ao, pbrMaterial.occlusionStrength);
      }
      #endif
    }
    #endif
  } else {
    // Metallic and Roughness material properties are packed together
    // In glTF, these factors can be specified by fixed scalar values
    // or from a metallic-roughness map
    // Roughness is stored in the 'g' channel, metallic is stored in the 'b' channel.
    // This layout intentionally reserves the 'r' channel for (optional) occlusion map data
    let mrSample = pbr_sampleMetallicRoughnessMap();
    var perceptualRoughness = mrSample.g * pbrMaterial.metallicRoughnessValues.y;
    var metallic = mrSample.b * pbrMaterial.metallicRoughnessValues.x;
    perceptualRoughness = clamp(perceptualRoughness, c_MinRoughness, 1.0);
    metallic = clamp(metallic, 0.0, 1.0);
    let tbn = getTBN(normalUV);
    let n = getNormal(tbn, normalUV);                          // normal at surface point
    perceptualRoughness = widenSpecularRoughness(perceptualRoughness, n);
#ifdef USE_SCENE_PROBE_CAMERA
    let v = normalize(sceneProbeOrigin[0].xyz - fragmentInputs.pbr_vPosition);
#else
    let v = normalize(viewDirection);
#endif  // Vector from surface point to camera
    let NdotV = clamp(abs(dot(n, v)), 0.001, 1.0);
    var useExtendedPBR = false;
    #ifdef USE_MATERIAL_EXTENSIONS
    // These tests only read uniforms. Boolean | avoids the deeply nested short-circuit
    // control flow that stalls WebKit shader compilation for extended materials.
    useExtendedPBR =
      (pbrMaterial.specularColorMapEnabled != 0) |
      (pbrMaterial.specularIntensityMapEnabled != 0) |
      (abs(pbrMaterial.specularIntensityFactor - 1.0) > 0.0001) |
      (maxComponent(abs(pbrMaterial.specularColorFactor - vec3f(1.0))) > 0.0001) |
      (abs(pbrMaterial.ior - 1.5) > 0.0001) |
      (pbrMaterial.dispersion > 0.0001) |
      (pbrMaterial.transmissionMapEnabled != 0) |
      (pbrMaterial.transmissionFactor > 0.0001) |
      (pbrMaterial.diffuseTransmissionMapEnabled != 0) |
      (pbrMaterial.diffuseTransmissionColorMapEnabled != 0) |
      (pbrMaterial.diffuseTransmissionFactor > 0.0001) |
      (pbrMaterial.multiscatterColorMapEnabled != 0) |
      (maxComponent(pbrMaterial.multiscatterColorFactor) > 0.0001) |
      (pbrMaterial.clearcoatMapEnabled != 0) |
      (pbrMaterial.clearcoatRoughnessMapEnabled != 0) |
      (pbrMaterial.clearcoatFactor > 0.0001) |
      (pbrMaterial.clearcoatRoughnessFactor > 0.0001) |
      (pbrMaterial.sheenColorMapEnabled != 0) |
      (pbrMaterial.sheenRoughnessMapEnabled != 0) |
      (maxComponent(pbrMaterial.sheenColorFactor) > 0.0001) |
      (pbrMaterial.sheenRoughnessFactor > 0.0001) |
      (pbrMaterial.iridescenceMapEnabled != 0) |
      (pbrMaterial.iridescenceFactor > 0.0001) |
      (abs(pbrMaterial.iridescenceIor - 1.3) > 0.0001) |
      (abs(pbrMaterial.iridescenceThicknessRange.x - 100.0) > 0.0001) |
      (abs(pbrMaterial.iridescenceThicknessRange.y - 400.0) > 0.0001) |
      (pbrMaterial.anisotropyMapEnabled != 0) |
      (pbrMaterial.anisotropyStrength > 0.0001) |
      (abs(pbrMaterial.anisotropyRotation) > 0.0001) |
      (length(pbrMaterial.anisotropyDirection - vec2f(1.0, 0.0)) > 0.0001);
    #endif

    if (!useExtendedPBR) {
      let alphaRoughness = perceptualRoughness * perceptualRoughness;

      let f0 = vec3<f32>(0.04);
      var diffuseColor = baseColor.rgb * (vec3<f32>(1.0) - f0);
      diffuseColor *= 1.0 - metallic;
      let specularColor = mix(f0, baseColor.rgb, metallic);

      let reflectance = max(max(specularColor.r, specularColor.g), specularColor.b);
      let reflectance90 = clamp(reflectance * 25.0, 0.0, 1.0);
      let specularEnvironmentR0 = specularColor;
      let specularEnvironmentR90 = vec3<f32>(1.0, 1.0, 1.0) * reflectance90;
      let reflection = -normalize(reflect(v, n));

      var pbrInfo = PBRInfo(
        0.0, // NdotL
        NdotV,
        0.0, // NdotH
        0.0, // LdotH
        0.0, // VdotH
        perceptualRoughness,
        metallic,
        specularEnvironmentR0,
        specularEnvironmentR90,
        alphaRoughness,
        diffuseColor,
        specularColor,
        n,
        v,
        n,
        n
      );

      #ifdef USE_LIGHTS
      PBRInfo_setAmbientLight(&pbrInfo);
      color += calculateFinalColor(pbrInfo, lighting.ambientColor * pbr_ambientVisibility);

      for (var i = 0; i < lighting.directionalLightCount; i++) {
        if (i < lighting.directionalLightCount) {
          PBRInfo_setDirectionalLight(&pbrInfo, -lighting_getDirectionalLight(i).direction);
          color += calculateFinalColor(pbrInfo, lighting_getDirectionalLight(i).color * select(1.0, clamp(directionalVisibility, 0.0, 1.0), i == 0));
        }
      }

      for (var i = 0; i < lighting.pointLightCount; i++) {
        if (i < lighting.pointLightCount) {
          PBRInfo_setPointLight(&pbrInfo, lighting_getPointLight(i));
          let attenuation = getPointLightAttenuation(
            lighting_getPointLight(i),
            distance(lighting_getPointLight(i).position, fragmentInputs.pbr_vPosition)
          );
          color += calculateFinalColor(pbrInfo, lighting_getPointLight(i).color * select(1.0, clamp(pointVisibility[min(i, 3)], 0.0, 1.0), i < 4) / attenuation);
        }
      }

      for (var i = 0; i < lighting.spotLightCount; i++) {
        if (i < lighting.spotLightCount) {
          PBRInfo_setSpotLight(&pbrInfo, lighting_getSpotLight(i));
          let attenuation = getSpotLightAttenuation(
            lighting_getSpotLight(i),
            fragmentInputs.pbr_vPosition
          );
          color += calculateFinalColor(pbrInfo, lighting_getSpotLight(i).color * select(1.0, clamp(spotVisibility[min(i, 3)], 0.0, 1.0), i < 4) / attenuation);
        }
      }
      for (var areaIndex: i32 = 0; areaIndex < areaLighting_getLightCount(); areaIndex++) {
#ifdef USE_AREA_LIGHT_LTC
        color += areaLTC_evaluate(areaIndex, fragmentInputs.pbr_vPosition, pbrInfo.n, pbrInfo.v, pbrInfo.perceptualRoughness, pbrInfo.diffuseColor, pbrInfo.reflectance0, pbrInfo.reflectance90);
#else
        for (var sampleIndex: i32 = 0; sampleIndex < areaLighting.sampleCount; sampleIndex++) {
          let sampleLight = areaLighting_getSample(areaIndex, sampleIndex, fragmentInputs.pbr_vPosition);
          if (dot(sampleLight.color, sampleLight.color) > 0.0) {
            PBRInfo_setPointLight(&pbrInfo, sampleLight);
            color += calculateFinalColor(pbrInfo, sampleLight.color);
          }
        }
#endif
      }
      #endif

      let indirectBaseColor = color;
#ifdef USE_IBL
      if (pbrMaterial.IBLenabled != 0) {
        color += getIBLContribution(pbrInfo, n, reflection, shadingToEnvironment);
      }
      #endif

      // The pinned KHR_lightmap draft explicitly defines c_diff = (1 - metallic) * baseColor.
      color += baseColor.rgb * (1.0 - metallic) * lightmapIrradiance / M_PI;
      color = indirectBaseColor + (color - indirectBaseColor) * pbr_ambientVisibility;

      #ifdef HAS_OCCLUSIONMAP
      if (pbrMaterial.occlusionMapEnabled != 0) {
        let ao = textureSample(pbr_occlusionSampler, pbr_occlusionSamplerSampler, occlusionUV).r;
        color = mix(color, color * ao, pbrMaterial.occlusionStrength);
      }
      #endif

      var emissive = pbrMaterial.emissiveFactor;
      #ifdef HAS_EMISSIVEMAP
      if (pbrMaterial.emissiveMapEnabled != 0u) {
        emissive *= SRGBtoLINEAR(
          textureSample(pbr_emissiveSampler, pbr_emissiveSamplerSampler, emissiveUV)
        ).rgb;
      }
      #endif
      color += emissive * pbrMaterial.emissiveStrength;

      #ifdef PBR_DEBUG
      color = mix(color, baseColor.rgb, pbrMaterial.scaleDiffBaseMR.y);
      color = mix(color, vec3<f32>(metallic), pbrMaterial.scaleDiffBaseMR.z);
      color = mix(color, vec3<f32>(perceptualRoughness), pbrMaterial.scaleDiffBaseMR.w);
      #endif

      return vec4<f32>(applySceneColorManagement(color), baseColor.a);
    }

    var specularIntensity = pbrMaterial.specularIntensityFactor;
    #ifdef HAS_SPECULARINTENSITYMAP
    if (pbrMaterial.specularIntensityMapEnabled != 0) {
      specularIntensity *= textureSample(
        pbr_specularIntensitySampler,
        pbr_specularIntensitySamplerSampler,
        specularIntensityUV
      ).a;
    }
    #endif

    var specularFactor = pbrMaterial.specularColorFactor;
    #ifdef HAS_SPECULARCOLORMAP
    if (pbrMaterial.specularColorMapEnabled != 0) {
      specularFactor *= SRGBtoLINEAR(
        textureSample(
          pbr_specularColorSampler,
          pbr_specularColorSamplerSampler,
          specularColorUV
        )
      ).rgb;
    }
    #endif

    transmission = pbrMaterial.transmissionFactor;
    #ifdef HAS_TRANSMISSIONMAP
    if (pbrMaterial.transmissionMapEnabled != 0) {
      transmission *= textureSample(
        pbr_transmissionSampler,
        pbr_transmissionSamplerSampler,
        transmissionUV
      ).r;
    }
    #endif
    transmission = clamp(transmission * (1.0 - metallic), 0.0, 1.0);
    var thickness = max(pbrMaterial.thicknessFactor, 0.0);
    #ifdef HAS_THICKNESSMAP
    thickness *= textureSample(
      pbr_thicknessSampler,
      pbr_thicknessSamplerSampler,
      thicknessUV
    ).g;
    #endif

    var diffuseTransmission = clamp(pbrMaterial.diffuseTransmissionFactor, 0.0, 1.0);
    #ifdef HAS_DIFFUSETRANSMISSIONMAP
    if (pbrMaterial.diffuseTransmissionMapEnabled != 0) {
      diffuseTransmission *= textureSample(
        pbr_diffuseTransmissionSampler,
        pbr_diffuseTransmissionSamplerSampler,
        diffuseTransmissionUV
      ).a;
    }
    #endif
    diffuseTransmission *= (1.0 - metallic) * (1.0 - transmission);
    var diffuseTransmissionColor = pbrMaterial.diffuseTransmissionColorFactor;
    #ifdef HAS_DIFFUSETRANSMISSIONCOLORMAP
    if (pbrMaterial.diffuseTransmissionColorMapEnabled != 0) {
      diffuseTransmissionColor *= SRGBtoLINEAR(
        textureSample(
          pbr_diffuseTransmissionColorSampler,
          pbr_diffuseTransmissionColorSamplerSampler,
          diffuseTransmissionColorUV
        )
      ).rgb;
    }
    #endif
    var multiscatterColor = pbrMaterial.multiscatterColorFactor;
    #ifdef HAS_MULTISCATTERCOLORMAP
    if (pbrMaterial.multiscatterColorMapEnabled != 0) {
      multiscatterColor *= SRGBtoLINEAR(
        textureSample(
          pbr_multiscatterColorSampler,
          pbr_multiscatterColorSamplerSampler,
          multiscatterColorUV
        )
      ).rgb;
    }
    #endif

    let originalTransmission = transmission;
    var scatterReflection = 0.0;
#ifdef HAS_MATERIAL_SCATTER
    // The draft permits the two-hemisphere approximation for volumes. Keep the
    // sampled thickness for attenuation of the scattered and refracted light.
    var strength = clamp(pbrMaterial.scatterStrengthFactor, 0.0, 1.0);
#ifdef HAS_DIFFUSETRANSMISSIONMAP
    if (pbrMaterial.diffuseTransmissionMapEnabled != 0) {
      strength *= textureSample(
      pbr_diffuseTransmissionSampler,
      pbr_diffuseTransmissionSamplerSampler,
      diffuseTransmissionUV
    ).a;
    }
#endif
    let anisotropy = pbrMaterial.scatterAnisotropy;
    scatterReflection = originalTransmission * strength * (1.0 - anisotropy) * 0.5;
    diffuseTransmission = originalTransmission * strength * (1.0 + anisotropy) * 0.5;
    diffuseTransmissionColor = multiscatterColor;
    transmission *= 1.0 - strength;
#endif

    var clearcoatFactor = pbrMaterial.clearcoatFactor;
    var clearcoatRoughness = pbrMaterial.clearcoatRoughnessFactor;
    #ifdef HAS_CLEARCOATMAP
    if (pbrMaterial.clearcoatMapEnabled != 0) {
      clearcoatFactor *= textureSample(
        pbr_clearcoatSampler,
        pbr_clearcoatSamplerSampler,
        clearcoatUV
      ).r;
    }
    #endif
    #ifdef HAS_CLEARCOATROUGHNESSMAP
    if (pbrMaterial.clearcoatRoughnessMapEnabled != 0) {
      clearcoatRoughness *= textureSample(
        pbr_clearcoatRoughnessSampler,
        pbr_clearcoatRoughnessSamplerSampler,
        clearcoatRoughnessUV
      ).g;
    }
    #endif
    clearcoatFactor = clamp(clearcoatFactor, 0.0, 1.0);
    clearcoatRoughness = clamp(clearcoatRoughness, c_MinRoughness, 1.0);
    let clearcoatNormal = getClearcoatNormal(getTBN(clearcoatNormalUV), n, clearcoatNormalUV);
    clearcoatRoughness = widenSpecularRoughness(clearcoatRoughness, clearcoatNormal);

    var sheenColor = pbrMaterial.sheenColorFactor;
    var sheenRoughness = pbrMaterial.sheenRoughnessFactor;
    #ifdef HAS_SHEENCOLORMAP
    if (pbrMaterial.sheenColorMapEnabled != 0) {
      sheenColor *= SRGBtoLINEAR(
        textureSample(
          pbr_sheenColorSampler,
          pbr_sheenColorSamplerSampler,
          sheenColorUV
        )
      ).rgb;
    }
    #endif
    #ifdef HAS_SHEENROUGHNESSMAP
    if (pbrMaterial.sheenRoughnessMapEnabled != 0) {
      sheenRoughness *= textureSample(
        pbr_sheenRoughnessSampler,
        pbr_sheenRoughnessSamplerSampler,
        sheenRoughnessUV
      ).a;
    }
    #endif
    sheenRoughness = clamp(sheenRoughness, c_MinRoughness, 1.0);

    var iridescence = pbrMaterial.iridescenceFactor;
    #ifdef HAS_IRIDESCENCEMAP
    if (pbrMaterial.iridescenceMapEnabled != 0) {
      iridescence *= textureSample(
        pbr_iridescenceSampler,
        pbr_iridescenceSamplerSampler,
        iridescenceUV
      ).r;
    }
    #endif
    iridescence = clamp(iridescence, 0.0, 1.0);
    var iridescenceThickness = pbrMaterial.iridescenceThicknessRange.y;
    #ifdef HAS_IRIDESCENCETHICKNESSMAP
    iridescenceThickness = mix(
      pbrMaterial.iridescenceThicknessRange.x,
      pbrMaterial.iridescenceThicknessRange.y,
      textureSample(
        pbr_iridescenceThicknessSampler,
        pbr_iridescenceThicknessSamplerSampler,
        iridescenceThicknessUV
      ).g
    );
    #endif

    var anisotropyStrength = clamp(pbrMaterial.anisotropyStrength, 0.0, 1.0);
    var anisotropyDirection = normalizeDirection(pbrMaterial.anisotropyDirection);
    #ifdef HAS_ANISOTROPYMAP
    if (pbrMaterial.anisotropyMapEnabled != 0) {
      let anisotropySample = textureSample(
        pbr_anisotropySampler,
        pbr_anisotropySamplerSampler,
        anisotropyUV
      ).rgb;
      anisotropyStrength *= anisotropySample.b;
      let mappedDirection = anisotropySample.rg * 2.0 - 1.0;
      if (length(mappedDirection) > 0.0001) {
        anisotropyDirection = normalize(mappedDirection);
      }
    }
    #endif
    anisotropyDirection = rotateDirection(anisotropyDirection, pbrMaterial.anisotropyRotation);
    var anisotropyTangent =
      normalize(tbn[0] * anisotropyDirection.x + tbn[1] * anisotropyDirection.y);
    if (length(anisotropyTangent) < 0.0001) {
      anisotropyTangent = normalize(tbn[0]);
    }
    // Roughness is authored as perceptual roughness; as is convention,
    // convert to material roughness by squaring the perceptual roughness [2].
    let alphaRoughness = perceptualRoughness * perceptualRoughness;

    let dielectricF0 = getDielectricF0(pbrMaterial.ior);
    var dielectricSpecularF0 = min(
      vec3f(dielectricF0) * specularFactor * specularIntensity,
      vec3f(1.0)
    );
    dielectricSpecularF0 = getIridescenceTint(
      iridescence,
      iridescenceThickness,
      NdotV,
      dielectricSpecularF0
    );
    var diffuseColor = baseColor.rgb * (vec3f(1.0) - dielectricSpecularF0);
    diffuseColor *= (1.0 - metallic) * (1.0 - transmission) * (1.0 - diffuseTransmission);
#ifdef HAS_MATERIAL_SCATTER
    diffuseColor = (baseColor.rgb * (1.0 - metallic) * (1.0 - originalTransmission) +
      multiscatterColor * scatterReflection) * (vec3f(1.0) - dielectricSpecularF0);
#endif
    let metallicReflectance = getIridescenceTint(iridescence, iridescenceThickness, NdotV, baseColor.rgb);
    var specularColor = mix(dielectricSpecularF0, metallicReflectance, metallic);

    let clearcoatViewFresnel = dielectricSchlick(
      0.04,
      clamp(abs(dot(clearcoatNormal, v)), 0.0, 1.0)
    );
    let sheenDirectionalAlbedo = maxComponent(sheenColor) *
      (0.157 + 0.343 * (1.0 - NdotV)) * (1.0 - sheenRoughness * 0.5);
    let baseLayerEnergy = (1.0 - clearcoatFactor * clearcoatViewFresnel) *
      (1.0 - clamp(sheenDirectionalAlbedo, 0.0, 1.0));
    diffuseColor *= baseLayerEnergy;
    specularColor *= baseLayerEnergy;

    // Compute reflectance.
    let reflectance = max(max(specularColor.r, specularColor.g), specularColor.b);

    // For typical incident reflectance range (between 4% to 100%) set the grazing
    // reflectance to 100% for typical fresnel effect.
    // For very low reflectance range on highly diffuse objects (below 4%),
    // incrementally reduce grazing reflectance to 0%.
    let reflectance90 = clamp(reflectance * 25.0, 0.0, 1.0);
    let specularEnvironmentR0 = specularColor;
    let specularEnvironmentR90 = vec3<f32>(1.0, 1.0, 1.0) * reflectance90;
    let reflection = -normalize(reflect(v, n));

    var pbrInfo = PBRInfo(
      0.0, // NdotL
      NdotV,
      0.0, // NdotH
      0.0, // LdotH
      0.0, // VdotH
      perceptualRoughness,
      metallic,
      specularEnvironmentR0,
      specularEnvironmentR90,
      alphaRoughness,
      diffuseColor,
      specularColor,
      n,
      v,
      n,
      n
    );

    #ifdef USE_LIGHTS
    // Apply ambient light
    PBRInfo_setAmbientLight(&pbrInfo);
    // A uniform ambient light has no half-vector for a directional anisotropic highlight.
    color += calculateMaterialLightColor(
      pbrInfo,
      lighting.ambientColor * pbr_ambientVisibility,
      clearcoatNormal,
      clearcoatFactor,
      clearcoatRoughness,
      sheenColor,
      sheenRoughness,
      anisotropyTangent,
      0.0
    );

    // Apply directional light
    for (var i = 0; i < lighting.directionalLightCount; i++) {
      if (i < lighting.directionalLightCount) {
        PBRInfo_setDirectionalLight(&pbrInfo, -lighting_getDirectionalLight(i).direction);
        color += calculateMaterialLightColor(
          pbrInfo,
          lighting_getDirectionalLight(i).color * select(1.0, clamp(directionalVisibility, 0.0, 1.0), i == 0),
          clearcoatNormal,
          clearcoatFactor,
          clearcoatRoughness,
          sheenColor,
          sheenRoughness,
          anisotropyTangent,
          anisotropyStrength
        );
        color += calculateDiffuseTransmissionLight(
          pbrInfo,
          lighting_getDirectionalLight(i).color * select(1.0, clamp(directionalVisibility, 0.0, 1.0), i == 0),
          diffuseTransmissionColor,
          diffuseTransmission,
          multiscatterColor,
          thickness
        );
      }
    }

    // Apply point light
    for (var i = 0; i < lighting.pointLightCount; i++) {
      if (i < lighting.pointLightCount) {
        PBRInfo_setPointLight(&pbrInfo, lighting_getPointLight(i));
        let attenuation = getPointLightAttenuation(
          lighting_getPointLight(i),
          distance(lighting_getPointLight(i).position, fragmentInputs.pbr_vPosition)
        );
        color += calculateMaterialLightColor(
          pbrInfo,
          lighting_getPointLight(i).color * select(1.0, clamp(pointVisibility[min(i, 3)], 0.0, 1.0), i < 4) / attenuation,
          clearcoatNormal,
          clearcoatFactor,
          clearcoatRoughness,
          sheenColor,
          sheenRoughness,
          anisotropyTangent,
          anisotropyStrength
        );
        color += calculateDiffuseTransmissionLight(
          pbrInfo,
          lighting_getPointLight(i).color * select(1.0, clamp(pointVisibility[min(i, 3)], 0.0, 1.0), i < 4) / attenuation,
          diffuseTransmissionColor,
          diffuseTransmission,
          multiscatterColor,
          thickness
        );
      }
    }

    for (var i = 0; i < lighting.spotLightCount; i++) {
      if (i < lighting.spotLightCount) {
        PBRInfo_setSpotLight(&pbrInfo, lighting_getSpotLight(i));
        let attenuation = getSpotLightAttenuation(lighting_getSpotLight(i), fragmentInputs.pbr_vPosition);
        color += calculateMaterialLightColor(
          pbrInfo,
          lighting_getSpotLight(i).color * select(1.0, clamp(spotVisibility[min(i, 3)], 0.0, 1.0), i < 4) / attenuation,
          clearcoatNormal,
          clearcoatFactor,
          clearcoatRoughness,
          sheenColor,
          sheenRoughness,
          anisotropyTangent,
          anisotropyStrength
        );
        color += calculateDiffuseTransmissionLight(
          pbrInfo,
          lighting_getSpotLight(i).color * select(1.0, clamp(spotVisibility[min(i, 3)], 0.0, 1.0), i < 4) / attenuation,
          diffuseTransmissionColor,
          diffuseTransmission,
          multiscatterColor,
          thickness
        );
      }
    }
      for (var areaIndex: i32 = 0; areaIndex < areaLighting_getLightCount(); areaIndex++) {
#ifdef USE_AREA_LIGHT_LTC
        // Unsupported fits retain numerical integration rather than silently dropping material lobes.
        if (anisotropyStrength <= 0.0001 && dot(sheenColor, sheenColor) <= 0.000001 && diffuseTransmission <= 0.0001) {
        color += areaLTC_evaluate(areaIndex, fragmentInputs.pbr_vPosition, pbrInfo.n, pbrInfo.v, pbrInfo.perceptualRoughness, pbrInfo.diffuseColor, pbrInfo.reflectance0, pbrInfo.reflectance90);
        color += clearcoatFactor * areaLTC_specular(areaLighting_getLight(areaIndex), fragmentInputs.pbr_vPosition, clearcoatNormal, pbrInfo.v, clearcoatRoughness, vec3f(0.04), vec3f(1.0));
        } else {
        for (var sampleIndex: i32 = 0; sampleIndex < areaLighting.sampleCount; sampleIndex++) {
          let sampleLight = areaLighting_getSample(areaIndex, sampleIndex, fragmentInputs.pbr_vPosition);
          if (dot(sampleLight.color, sampleLight.color) > 0.0) {
            PBRInfo_setPointLight(&pbrInfo, sampleLight);
            color += calculateMaterialLightColor(pbrInfo, sampleLight.color, clearcoatNormal,
              clearcoatFactor, clearcoatRoughness, sheenColor, sheenRoughness, anisotropyTangent, anisotropyStrength);
            color += calculateDiffuseTransmissionLight(pbrInfo, sampleLight.color,
              diffuseTransmissionColor, diffuseTransmission, multiscatterColor, thickness);
          }
        }

        }
#else
        for (var sampleIndex: i32 = 0; sampleIndex < areaLighting.sampleCount; sampleIndex++) {
          let sampleLight = areaLighting_getSample(areaIndex, sampleIndex, fragmentInputs.pbr_vPosition);
          if (dot(sampleLight.color, sampleLight.color) > 0.0) {
            PBRInfo_setPointLight(&pbrInfo, sampleLight);
            color += calculateMaterialLightColor(pbrInfo, sampleLight.color, clearcoatNormal,
              clearcoatFactor, clearcoatRoughness, sheenColor, sheenRoughness, anisotropyTangent, anisotropyStrength);
            color += calculateDiffuseTransmissionLight(pbrInfo, sampleLight.color,
              diffuseTransmissionColor, diffuseTransmission, multiscatterColor, thickness);
          }
        }

#endif
      }
    #endif

    let indirectBaseColor = color;
    // Calculate lighting contribution from image based lighting source (IBL)
    #ifdef USE_IBL
    if (pbrMaterial.IBLenabled != 0) {
      color += getIBLContribution(
        pbrInfo,
        n,
        getAnisotropicReflection(pbrInfo, anisotropyTangent, anisotropyStrength),
        shadingToEnvironment
      );
      color += calculateClearcoatIBLContribution(
        pbrInfo,
        clearcoatNormal,
        -normalize(reflect(v, clearcoatNormal)),
        clearcoatFactor,
        clearcoatRoughness,
        shadingToEnvironment
      );
      color += calculateDiffuseTransmissionIBL(
        pbrInfo,
        diffuseTransmissionColor,
        diffuseTransmission,
        multiscatterColor,
        thickness,
        shadingToEnvironment
      );
      color += sheenColor * pbrMaterial.scaleIBLAmbient.x * (1.0 - sheenRoughness) * 0.25;
    }
    #endif

#ifdef HAS_MATERIAL_SCATTER
    color += (baseColor.rgb * (1.0 - metallic) * (1.0 - originalTransmission) +
      multiscatterColor * scatterReflection) * baseLayerEnergy * lightmapIrradiance / M_PI;
#else
    color += baseColor.rgb * (1.0 - metallic) * (1.0 - transmission) *
      (1.0 - diffuseTransmission) * baseLayerEnergy * lightmapIrradiance / M_PI;
#endif

    color = indirectBaseColor + (color - indirectBaseColor) * pbr_ambientVisibility;

    // Apply optional PBR terms for additional (optional) shading
    #ifdef HAS_OCCLUSIONMAP
    if (pbrMaterial.occlusionMapEnabled != 0) {
      let ao = textureSample(pbr_occlusionSampler, pbr_occlusionSamplerSampler, occlusionUV).r;
      color = mix(color, color * ao, pbrMaterial.occlusionStrength);
    }
    #endif

    var emissive = pbrMaterial.emissiveFactor;
    #ifdef HAS_EMISSIVEMAP
    if (pbrMaterial.emissiveMapEnabled != 0u) {
      emissive *= SRGBtoLINEAR(
        textureSample(pbr_emissiveSampler, pbr_emissiveSamplerSampler, emissiveUV)
      ).rgb;
    }
    #endif
    color += emissive * pbrMaterial.emissiveStrength;

    if (transmission > 0.0) {
      #ifdef USE_TRANSMISSION_FRAMEBUFFER
      let dielectricFresnel = getDielectricF0(pbrMaterial.ior);
      let transmissionFresnel = dielectricFresnel +
        (1.0 - dielectricFresnel) * pow(1.0 - NdotV, 5.0);
      let transmittedColor = getTransmittedSceneColor(
        fragmentInputs.pbr_vPosition,
        n,
        v,
        thickness,
        perceptualRoughness
      );
      color += transmittedColor * getVolumeAttenuation(thickness) *
        transmission * (1.0 - transmissionFresnel);
      #else
      color = mix(color, color * getVolumeAttenuation(thickness), transmission);
      #endif
    }

    // This section uses mix to override final color for reference app visualization
    // of various parameters in the lighting equation.
    #ifdef PBR_DEBUG
    // TODO: Figure out how to debug multiple lights

    // color = mix(color, F, pbr_scaleFGDSpec.x);
    // color = mix(color, vec3(G), pbr_scaleFGDSpec.y);
    // color = mix(color, vec3(D), pbr_scaleFGDSpec.z);
    // color = mix(color, specContrib, pbr_scaleFGDSpec.w);

    // color = mix(color, diffuseContrib, pbr_scaleDiffBaseMR.x);
    color = mix(color, baseColor.rgb, pbrMaterial.scaleDiffBaseMR.y);
    color = mix(color, vec3<f32>(metallic), pbrMaterial.scaleDiffBaseMR.z);
    color = mix(color, vec3<f32>(perceptualRoughness), pbrMaterial.scaleDiffBaseMR.w);
    #endif
  }

  #ifdef USE_TRANSMISSION_FRAMEBUFFER
  let alpha = clamp(baseColor.a, 0.0, 1.0);
  #else
  let alpha = clamp(baseColor.a * (1.0 - transmission), 0.0, 1.0);
  #endif
  return vec4<f32>(applySceneColorManagement(color), alpha);
}

// Depth-only passes use the same base-color alpha, vertex color and UV transform.
fn pbr_discardMaskedFragment(vertexColor: vec4f) {
#ifdef ALPHA_CUTOFF
  let alpha = pbrMaterial.baseColorFactor.a * vertexColor.a * pbr_sampleBaseColorMap().a;
  if (alpha < pbrMaterial.alphaCutoff) {discard;}
#endif
}

/**
 * Evaluates PBR using the caller's view and environment coordinates.
 * @param vertexColor - Linear vertex color multiplied into the base color.
 * @param viewDirection - Direction from the surface toward the eye, in shading space.
 * @param shadingToEnvironment - Rotation from shading space to the cubemap's +Y-up space.
 */
fn pbr_filterColorWithView(vertexColor: vec4f, viewDirection: vec3f, shadingToEnvironment: mat3x3f) -> vec4f {
  return pbr_filterColorWithViewAndShadows(vertexColor, viewDirection, shadingToEnvironment, 1.0, vec4f(1.0), vec4f(1.0));
}

/** Derives a perspective view direction from the camera position and uses the identity environment basis. */
fn pbr_filterColorWithCameraAndShadows(vertexColor: vec4f, cameraPosition: vec3f, directionalVisibility: f32, pointVisibility: vec4f, spotVisibility: vec4f) -> vec4f {
  return pbr_filterColorWithViewAndShadows(
    vertexColor, cameraPosition - fragmentInputs.pbr_vPosition,
    mat3x3f(vec3f(1.0, 0.0, 0.0), vec3f(0.0, 1.0, 0.0), vec3f(0.0, 0.0, 1.0)), directionalVisibility, pointVisibility, spotVisibility
  );
}

fn pbr_filterColorWithCamera(vertexColor: vec4f, cameraPosition: vec3f) -> vec4f {
  return pbr_filterColorWithCameraAndShadows(vertexColor, cameraPosition, 1.0, vec4f(1.0), vec4f(1.0));
}

#ifndef PBR_USE_EXPLICIT_SURFACE
fn pbr_filterColorWithShadows(vertexColor: vec4<f32>, directionalVisibility: f32, pointVisibility: vec4f, spotVisibility: vec4f) -> vec4<f32> {
  return pbr_filterColorWithCameraAndShadows(vertexColor, pbrProjection.camera, directionalVisibility, pointVisibility, spotVisibility);
}

fn pbr_filterColorWithSpotShadows(vertexColor: vec4f, spotVisibility: vec4f) -> vec4f {
  return pbr_filterColorWithShadows(vertexColor, 1.0, vec4f(1.0), spotVisibility);
}

fn pbr_filterColor(vertexColor: vec4<f32>) -> vec4<f32> {
  return pbr_filterColorWithSpotShadows(vertexColor, vec4f(1.0));
}
#endif
`;var xb=`#ifndef PBR_USE_EXPLICIT_SURFACE
layout(std140) uniform pbrProjectionUniforms {
  mat4 modelViewProjectionMatrix;
  mat4 modelMatrix;
  mat4 normalMatrix;
  vec3 camera;
} pbrProjection;
#endif
`,iT=`#ifndef PBR_USE_EXPLICIT_SURFACE
struct pbrProjectionUniforms {
  modelViewProjectionMatrix: mat4x4<f32>,
  modelMatrix: mat4x4<f32>,
  normalMatrix: mat4x4<f32>,
  camera: vec3<f32>
};

@group(0) @binding(auto) var<uniform> pbrProjection: pbrProjectionUniforms;
#endif
`,Sb={name:"pbrProjection",bindingLayout:[{name:"pbrProjection",group:0}],source:iT,vs:xb,fs:xb,getUniforms:t=>t,uniformTypes:{modelViewProjectionMatrix:"mat4x4<f32>",modelMatrix:"mat4x4<f32>",normalMatrix:"mat4x4<f32>",camera:"vec3<f32>"}};var Ib={NONE:0,REINHARD:1,KHRONOS_PBR_NEUTRAL:2,ACES:3},wb=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],Mb=`layout(std140) uniform pbrSceneUniforms {
  float exposure;
  highp int toneMapMode;
  float environmentIntensity;
  float environmentRotation;
  float environmentMipCount;
  highp int outputEncoding;
  vec2 framebufferSize;
  mat4 viewMatrix;
  mat4 projectionMatrix;
} pbrScene;

#ifdef USE_TRANSMISSION_FRAMEBUFFER
uniform sampler2D pbr_transmissionFramebufferSampler;
#endif
`,sT=`struct pbrSceneUniforms {
  exposure: f32,
  toneMapMode: i32,
  environmentIntensity: f32,
  environmentRotation: f32,
  environmentMipCount: f32,
  outputEncoding: i32,
  framebufferSize: vec2<f32>,
  viewMatrix: mat4x4<f32>,
  projectionMatrix: mat4x4<f32>
};

@group(1) @binding(auto) var<uniform> pbrScene: pbrSceneUniforms;

#ifdef USE_TRANSMISSION_FRAMEBUFFER
@group(1) @binding(auto) var pbr_transmissionFramebufferSampler: texture_2d<f32>;
@group(1) @binding(auto) var pbr_transmissionFramebufferSamplerSampler: sampler;
#endif
`,Ip={name:"pbrScene",bindingLayout:[{name:"pbrScene",group:1},{name:"pbr_transmissionFramebufferSampler",group:1}],source:sT,vs:Mb,fs:Mb,getUniforms:t=>t,uniformTypes:{exposure:"f32",toneMapMode:"i32",environmentIntensity:"f32",environmentRotation:"f32",environmentMipCount:"f32",outputEncoding:"i32",framebufferSize:"vec2<f32>",viewMatrix:"mat4x4<f32>",projectionMatrix:"mat4x4<f32>"},defaultUniforms:{exposure:1,toneMapMode:Ib.KHRONOS_PBR_NEUTRAL,environmentIntensity:1,environmentRotation:Math.PI*.5,environmentMipCount:1,outputEncoding:1,framebufferSize:[1,1],viewMatrix:wb,projectionMatrix:wb}};var qi={props:{},uniforms:{},defaultUniforms:{unlit:!1,baseColorMapEnabled:!1,baseColorFactor:[1,1,1,1],normalMapEnabled:!1,normalScale:1,emissiveMapEnabled:!1,lightmapMapEnabled:!1,emissiveFactor:[0,0,0],metallicRoughnessValues:[1,1],metallicRoughnessMapEnabled:!1,occlusionMapEnabled:!1,occlusionStrength:1,alphaCutoffEnabled:!1,alphaCutoff:.5,IBLenabled:!1,scaleIBLAmbient:[1,1],scaleDiffBaseMR:[0,0,0,0],scaleFGDSpec:[0,0,0,0],specularColorFactor:[1,1,1],specularIntensityFactor:1,specularColorMapEnabled:!1,specularIntensityMapEnabled:!1,ior:1.5,transmissionFactor:0,transmissionMapEnabled:!1,thicknessFactor:0,attenuationDistance:1e9,attenuationColor:[1,1,1],clearcoatFactor:0,clearcoatRoughnessFactor:0,clearcoatMapEnabled:!1,clearcoatRoughnessMapEnabled:!1,sheenColorFactor:[0,0,0],sheenRoughnessFactor:0,sheenColorMapEnabled:!1,sheenRoughnessMapEnabled:!1,iridescenceFactor:0,iridescenceIor:1.3,iridescenceThicknessRange:[100,400],iridescenceMapEnabled:!1,anisotropyStrength:0,anisotropyRotation:0,anisotropyDirection:[1,0],anisotropyMapEnabled:!1,emissiveStrength:1,lightmapIntensity:1,scatterStrengthFactor:0,dispersion:0,baseColorUVSet:0,baseColorUVTransform:[1,0,0,0,1,0,0,0,1],metallicRoughnessUVSet:0,metallicRoughnessUVTransform:[1,0,0,0,1,0,0,0,1],normalUVSet:0,normalUVTransform:[1,0,0,0,1,0,0,0,1],occlusionUVSet:0,occlusionUVTransform:[1,0,0,0,1,0,0,0,1],emissiveUVSet:0,lightmapUVSet:0,emissiveUVTransform:[1,0,0,0,1,0,0,0,1],lightmapUVTransform:[1,0,0,0,1,0,0,0,1],specularColorUVSet:0,specularColorUVTransform:[1,0,0,0,1,0,0,0,1],specularIntensityUVSet:0,specularIntensityUVTransform:[1,0,0,0,1,0,0,0,1],transmissionUVSet:0,transmissionUVTransform:[1,0,0,0,1,0,0,0,1],thicknessUVSet:0,thicknessUVTransform:[1,0,0,0,1,0,0,0,1],clearcoatUVSet:0,clearcoatUVTransform:[1,0,0,0,1,0,0,0,1],clearcoatRoughnessUVSet:0,clearcoatRoughnessUVTransform:[1,0,0,0,1,0,0,0,1],clearcoatNormalUVSet:0,clearcoatNormalUVTransform:[1,0,0,0,1,0,0,0,1],sheenColorUVSet:0,sheenColorUVTransform:[1,0,0,0,1,0,0,0,1],sheenRoughnessUVSet:0,sheenRoughnessUVTransform:[1,0,0,0,1,0,0,0,1],iridescenceUVSet:0,iridescenceUVTransform:[1,0,0,0,1,0,0,0,1],iridescenceThicknessUVSet:0,iridescenceThicknessUVTransform:[1,0,0,0,1,0,0,0,1],anisotropyUVSet:0,anisotropyUVTransform:[1,0,0,0,1,0,0,0,1],bumpFactor:1,bumpMapEnabled:!1,diffuseTransmissionFactor:0,diffuseTransmissionMapEnabled:!1,diffuseTransmissionColorFactor:[1,1,1],diffuseTransmissionColorMapEnabled:!1,multiscatterColorFactor:[0,0,0],multiscatterColorMapEnabled:!1,scatterAnisotropy:0,bumpUVSet:0,bumpUVTransform:[1,0,0,0,1,0,0,0,1],diffuseTransmissionUVSet:0,diffuseTransmissionUVTransform:[1,0,0,0,1,0,0,0,1],diffuseTransmissionColorUVSet:0,diffuseTransmissionColorUVTransform:[1,0,0,0,1,0,0,0,1],multiscatterColorUVSet:0,multiscatterColorUVTransform:[1,0,0,0,1,0,0,0,1]},name:"pbrMaterial",firstBindingSlot:0,bindingLayout:[{name:"pbrMaterial",group:3},{name:"pbr_baseColorSampler",group:3},{name:"pbr_normalSampler",group:3},{name:"pbr_emissiveSampler",group:3},{name:"pbr_lightmapSampler",group:3},{name:"pbr_metallicRoughnessSampler",group:3},{name:"pbr_occlusionSampler",group:3},{name:"pbr_specularColorSampler",group:3},{name:"pbr_specularIntensitySampler",group:3},{name:"pbr_transmissionSampler",group:3},{name:"pbr_thicknessSampler",group:3},{name:"pbr_clearcoatSampler",group:3},{name:"pbr_clearcoatRoughnessSampler",group:3},{name:"pbr_clearcoatNormalSampler",group:3},{name:"pbr_sheenColorSampler",group:3},{name:"pbr_sheenRoughnessSampler",group:3},{name:"pbr_iridescenceSampler",group:3},{name:"pbr_iridescenceThicknessSampler",group:3},{name:"pbr_anisotropySampler",group:3},{name:"pbr_bumpSampler",group:3},{name:"pbr_diffuseTransmissionSampler",group:3},{name:"pbr_diffuseTransmissionColorSampler",group:3},{name:"pbr_multiscatterColorSampler",group:3}],dependencies:[Ea,Mp,xp,Sb,Ip],source:_b,vs:bb,fs:vb,defines:{LIGHTING_FRAGMENT:!0,HAS_NORMALMAP:!1,HAS_EMISSIVEMAP:!1,HAS_LIGHTMAP:!1,HAS_OCCLUSIONMAP:!1,HAS_BASECOLORMAP:!1,HAS_METALROUGHNESSMAP:!1,HAS_SPECULARCOLORMAP:!1,HAS_SPECULARINTENSITYMAP:!1,HAS_TRANSMISSIONMAP:!1,HAS_THICKNESSMAP:!1,HAS_CLEARCOATMAP:!1,HAS_CLEARCOATROUGHNESSMAP:!1,HAS_CLEARCOATNORMALMAP:!1,HAS_SHEENCOLORMAP:!1,HAS_SHEENROUGHNESSMAP:!1,HAS_IRIDESCENCEMAP:!1,HAS_IRIDESCENCETHICKNESSMAP:!1,HAS_ANISOTROPYMAP:!1,HAS_BUMPMAP:!1,HAS_DIFFUSETRANSMISSIONMAP:!1,HAS_DIFFUSETRANSMISSIONCOLORMAP:!1,HAS_MULTISCATTERCOLORMAP:!1,USE_MATERIAL_EXTENSIONS:!1,ALPHA_CUTOFF:!1,USE_IBL:!1,PBR_DEBUG:!1},getUniforms:t=>t,uniformTypes:{unlit:"i32",baseColorMapEnabled:"i32",baseColorFactor:"vec4<f32>",normalMapEnabled:"i32",normalScale:"f32",emissiveMapEnabled:"i32",emissiveFactor:"vec3<f32>",metallicRoughnessValues:"vec2<f32>",metallicRoughnessMapEnabled:"i32",occlusionMapEnabled:"i32",occlusionStrength:"f32",alphaCutoffEnabled:"i32",alphaCutoff:"f32",specularColorFactor:"vec3<f32>",specularIntensityFactor:"f32",specularColorMapEnabled:"i32",specularIntensityMapEnabled:"i32",ior:"f32",transmissionFactor:"f32",transmissionMapEnabled:"i32",thicknessFactor:"f32",attenuationDistance:"f32",attenuationColor:"vec3<f32>",clearcoatFactor:"f32",clearcoatRoughnessFactor:"f32",clearcoatMapEnabled:"i32",clearcoatRoughnessMapEnabled:"i32",sheenColorFactor:"vec3<f32>",sheenRoughnessFactor:"f32",sheenColorMapEnabled:"i32",sheenRoughnessMapEnabled:"i32",iridescenceFactor:"f32",iridescenceIor:"f32",iridescenceThicknessRange:"vec2<f32>",iridescenceMapEnabled:"i32",anisotropyStrength:"f32",anisotropyRotation:"f32",anisotropyDirection:"vec2<f32>",anisotropyMapEnabled:"i32",emissiveStrength:"f32",dispersion:"f32",IBLenabled:"i32",scaleIBLAmbient:"vec2<f32>",scaleDiffBaseMR:"vec4<f32>",scaleFGDSpec:"vec4<f32>",baseColorUVSet:"i32",baseColorUVTransform:"mat3x3<f32>",metallicRoughnessUVSet:"i32",metallicRoughnessUVTransform:"mat3x3<f32>",normalUVSet:"i32",normalUVTransform:"mat3x3<f32>",occlusionUVSet:"i32",occlusionUVTransform:"mat3x3<f32>",emissiveUVSet:"i32",emissiveUVTransform:"mat3x3<f32>",specularColorUVSet:"i32",specularColorUVTransform:"mat3x3<f32>",specularIntensityUVSet:"i32",specularIntensityUVTransform:"mat3x3<f32>",transmissionUVSet:"i32",transmissionUVTransform:"mat3x3<f32>",thicknessUVSet:"i32",thicknessUVTransform:"mat3x3<f32>",clearcoatUVSet:"i32",clearcoatUVTransform:"mat3x3<f32>",clearcoatRoughnessUVSet:"i32",clearcoatRoughnessUVTransform:"mat3x3<f32>",clearcoatNormalUVSet:"i32",clearcoatNormalUVTransform:"mat3x3<f32>",sheenColorUVSet:"i32",sheenColorUVTransform:"mat3x3<f32>",sheenRoughnessUVSet:"i32",sheenRoughnessUVTransform:"mat3x3<f32>",iridescenceUVSet:"i32",iridescenceUVTransform:"mat3x3<f32>",iridescenceThicknessUVSet:"i32",iridescenceThicknessUVTransform:"mat3x3<f32>",anisotropyUVSet:"i32",anisotropyUVTransform:"mat3x3<f32>",bumpFactor:"f32",bumpMapEnabled:"i32",diffuseTransmissionFactor:"f32",diffuseTransmissionMapEnabled:"i32",diffuseTransmissionColorFactor:"vec3<f32>",diffuseTransmissionColorMapEnabled:"i32",multiscatterColorFactor:"vec3<f32>",multiscatterColorMapEnabled:"i32",scatterAnisotropy:"f32",bumpUVSet:"i32",bumpUVTransform:"mat3x3<f32>",diffuseTransmissionUVSet:"i32",diffuseTransmissionUVTransform:"mat3x3<f32>",diffuseTransmissionColorUVSet:"i32",diffuseTransmissionColorUVTransform:"mat3x3<f32>",multiscatterColorUVSet:"i32",multiscatterColorUVTransform:"mat3x3<f32>",lightmapMapEnabled:"i32",lightmapIntensity:"f32",lightmapUVSet:"i32",lightmapUVTransform:"mat3x3<f32>",scatterStrengthFactor:"f32"}};var mu=class extends He{device;buffer;byteOffset=0;constructor(e,r){super(r),this.device=e}prepare(e){if(!this.buffer||this.buffer.byteLength<e){let r=Math.max(1024,(this.buffer?.byteLength??0)*2,e),n=this.adopt(this.device.createBuffer({id:"batch-uniforms",byteLength:r,usage:le.UNIFORM|le.COPY_DST}));this.buffer&&this.destroyResourceIfOwned(this.buffer),this.buffer=n}this.byteOffset=0}getAlignedByteLength(e){let r=this.device.limits.minUniformBufferOffsetAlignment||1;return Math.ceil(e/r)*r}write(e){O(this.buffer&&this.byteOffset+e.byteLength<=this.buffer.byteLength);let r={buffer:this.buffer,offset:this.byteOffset,size:e.byteLength};return this.buffer.write(e,r.offset),this.byteOffset+=this.getAlignedByteLength(e.byteLength),r}onDestroy(){this.buffer=void 0,this.byteOffset=0}};function Ab(t,e){let r={},n="Values";if(t.attributes.length===0&&!t.varyings?.length)return{"No attributes or varyings":{[n]:"N/A"}};for(let i of t.attributes)if(i){let s=`${i.location} ${i.name}: ${i.type}`;r[`in ${s}`]={[n]:i.stepMode||"vertex"}}for(let i of t.varyings||[]){let s=`${i.location} ${i.name}`;r[`out ${s}`]={[n]:JSON.stringify(i)}}return r}var Tb="__debugFramebufferState";function Cb(t,e,r){if(t.device.type!=="webgl")return;let n=lT(t.device);if(!n.flushing){if(fT(t)){aT(t,r,n);return}e&&uT(e)&&e.handle!==null&&(n.queuedFramebuffers.includes(e)||n.queuedFramebuffers.push(e))}}function aT(t,e,r){if(r.queuedFramebuffers.length===0)return;let n=t.device,{gl:i}=n,s=i.getParameter(36010),o=i.getParameter(36006),[a,c]=t.device.getDefaultCanvasContext().getDrawingBufferSize(),l=Eb(e.top,8),u=Eb(e.left,8);r.flushing=!0;try{for(let f of r.queuedFramebuffers){let[h,d,p,m,g]=cT({framebuffer:f,targetWidth:a,targetHeight:c,topPx:l,leftPx:u,minimap:e.minimap});i.bindFramebuffer(36008,f.handle),i.bindFramebuffer(36009,null),i.blitFramebuffer(0,0,f.width,f.height,h,d,p,m,16384,9728),l+=g+8}}finally{i.bindFramebuffer(36008,s),i.bindFramebuffer(36009,o),r.flushing=!1}}function cT(t){let{framebuffer:e,targetWidth:r,targetHeight:n,topPx:i,leftPx:s,minimap:o}=t,a=o?Math.max(Math.floor(r/4),1):r,c=o?Math.max(Math.floor(n/4),1):n,l=Math.min(a/e.width,c/e.height),u=Math.max(Math.floor(e.width*l),1),f=Math.max(Math.floor(e.height*l),1),h=s,d=Math.max(n-i-f,0),p=h+u,m=d+f;return[h,d,p,m,f]}function lT(t){return t.userData[Tb]||={flushing:!1,queuedFramebuffers:[]},t.userData[Tb]}function uT(t){return"colorAttachments"in t}function fT(t){let e=t.props.framebuffer;return!e||e.handle===null}function Eb(t,e){if(!t)return e;let r=Number.parseInt(t,10);return Number.isFinite(r)?r:e}function eo(t,e,r){if(t===e)return!0;if(!r||!t||!e)return!1;if(Array.isArray(t)){if(!Array.isArray(e)||t.length!==e.length)return!1;for(let n=0;n<t.length;n++)if(!eo(t[n],e[n],r-1))return!1;return!0}if(Array.isArray(e))return!1;if(typeof t=="object"&&typeof e=="object"){let n=t,i=e,s=Object.keys(t),o=Object.keys(e);if(s.length!==o.length)return!1;for(let a of s)if(!e.hasOwnProperty(a)||!eo(n[a],i[a],r-1))return!1;return!0}return!1}var gu=class{bufferLayouts;constructor(e){this.bufferLayouts=e}getBufferLayout(e){return this.bufferLayouts.find(r=>r.name===e)||null}getAttributeNamesForBuffer(e){return Ns(e)}mergeBufferLayouts(e,r){let n=[...e];for(let i of r){let s=n.findIndex(o=>o.name===i.name);s<0?n.push(i):n[s]=i}return n}};function Ap(t,e){let r=Jh(t),n=e.slice();return n.sort((i,s)=>{let o=xl(Ns(i).map(c=>r[c])),a=xl(Ns(s).map(c=>r[c]));return o-a}),n}function Tp(t,e){if(!t||!e.some(n=>n.bindingLayout?.length))return t;let r={...t,bindings:t.bindings.map(n=>({...n}))};"attributes"in(t||{})&&(r.attributes=t?.attributes||[]);for(let n of e)for(let i of n.bindingLayout||[])for(let s of hT(i.name)){let o=r.bindings.find(a=>a.name===s);o?.group===0&&(o.group=i.group),o&&i.visibility!==void 0&&(o.visibility=i.visibility),o?.type==="texture"&&i.sampleType!==void 0&&(o.sampleType=i.sampleType)}return r}function Lb(t,e,r=[]){return t?e?{...t,attributes:t.attributes.length?mT(t.attributes,e.attributes.filter(n=>r.includes(n.name))):e.attributes,bindings:pT(t.bindings,e.bindings)}:t:e}function Ca(t){return!!(t.uniformTypes&&!dT(t.uniformTypes))}function Rb(t){let e=[];for(let r of t){let n=qs(r),i=new Set([r.vs,r.fs].flatMap(o=>o?Ks(o).filter(a=>a.isStd140).map(a=>a.blockName):[])),s=i.has(n)?n:i.size===1?i.values().next().value:void 0;Ca(r)&&s&&e.push({name:s,uniformTypes:r.uniformTypes})}return e}function Bb(t,e){let r=[],n=new Set;for(let i of[...t||[],...e||[]])n.has(i.name)||(n.add(i.name),r.push(i));return r}function hT(t){let e=new Set([t,`${t}Uniforms`]);return t.endsWith("Uniforms")||e.add(`${t}Sampler`),[...e]}function dT(t){for(let e in t)return!1;return!0}function pT(t,e){let r=t.map(s=>({...s})),n=new Set(t.map(s=>s.name)),i=new Set(t.map(s=>`${s.group}:${s.location}`));for(let s of e){let o=`${s.group}:${s.location}`;!n.has(s.name)&&!i.has(o)&&r.push({...s})}return r}function mT(t,e){let r=t.map(s=>({...s})),n=new Map(t.map(s=>[s.name,s])),i=new Map(t.map(s=>[s.location,s]));for(let s of e){let o=n.get(s.name);if(o){if(o.type!==s.type||o.location!==s.location)throw new Error(`Shader attribute "${s.name}" conflicts with its inferred type or location`);continue}let a=i.get(s.location);if(a)throw new Error(`Shader attributes "${a.name}" and "${s.name}" both use location ${s.location}`);r.push({...s})}return r}function gT(t){return Object.freeze({...t,type:"texture",...t.extent?{extent:Object.freeze({...t.extent,..."scale"in t.extent&&t.extent.scale?{scale:Object.freeze([...t.extent.scale])}:{}})}:{}})}function yT(t,e={}){return Object.freeze({type:"vector",format:t,...e,...e.chunkLengths?{chunkLengths:Object.freeze([...e.chunkLengths])}:{}})}var Fb={texture:gT,scalar(t){return Object.freeze({type:"scalar",format:t})},vector:yT};var Ep={};function yu(t="id"){Ep[t]=Ep[t]||1;let e=Ep[t]++;return`${t}-${e}`}var bT=le.DEBUG_DATA_MAX_LENGTH,at=class extends He{device;id;ready;usage;props;isReady=!0;generation=0;updateTimestamp;debugData=new ArrayBuffer(0);_debugDataEnabled;_maxDebugDataByteLength;_buffer;get buffer(){return this._buffer}get byteLength(){return this._buffer.byteLength}get[Symbol.toStringTag](){return"DynamicBuffer"}toString(){return`DynamicBuffer:"${this.id}":${this.byteLength}B`}toJSON(){return this.toString()}constructor(e,r){super();let{debugData:n=!1,buffer:i,owner:s,...o}=r;if(i&&i.device!==e)throw new Error("DynamicBuffer adopted buffers must belong to the supplied device");if(i&&(o.byteLength!==void 0||o.data!==void 0))throw new Error("DynamicBuffer cannot combine an adopted buffer with byteLength or data");let a=r.id||i?.id||yu("dynamic-buffer"),c={...o,id:a,usage:o.usage??i?.usage,indexType:o.indexType??i?.indexType};(c.usage||0)&le.INDEX&&!c.indexType&&(o.data instanceof Uint32Array?c.indexType="uint32":o.data instanceof Uint16Array?c.indexType="uint16":o.data instanceof Uint8Array&&(c.indexType="uint8")),delete c.data,delete c.byteOffset,this.device=e,this.id=a,this.props=c,this.usage=c.usage||0,this._debugDataEnabled=!!n,this._maxDebugDataByteLength=typeof n=="object"&&n.maxByteLength!==void 0?n.maxByteLength:bT,this._buffer=i??this.device.createBuffer({...o,id:a}),this.ready=Promise.resolve(this._buffer),this.updateTimestamp=this._buffer.updateTimestamp,this._resetDebugData(this._buffer.byteLength),o.data&&this._writeDebugData(o.data,o.byteOffset||0);try{this.adopt(this._buffer),s!==void 0&&this.transferOwnershipTo(s)}catch(l){throw i?.owner===this&&i.transferOwnershipTo(void 0),this.destroy(),l}}write(e,r=0){this._buffer.write(e,r),this._touch(),this._writeDebugData(e,r)}async mapAndWriteAsync(e,r=0,n=this.byteLength-r){let i=null;await this._buffer.mapAndWriteAsync(async(s,o)=>{await e(s,o),i=new Uint8Array(s.slice(0,n))},r,n),this._touch(),i&&this._writeDebugData(i,r)}async readAsync(e=0,r=this.byteLength-e){let n=await this._buffer.readAsync(e,r);return this._writeDebugData(n,e)&&this._touch(),n}async mapAndReadAsync(e,r=0,n=this.byteLength-r){let i=null,s=await this._buffer.mapAndReadAsync(async(o,a)=>(i=new Uint8Array(o.slice(0)),await e(o,a)),r,n);return i&&this._writeDebugData(i,r)&&this._touch(),s}resize(e){O(!this.destroyed);let{byteLength:r,preserveData:n=!1}=e;if(r===this.byteLength)return!1;let i=Math.min(e.copyByteLength??Math.min(this.byteLength,r),this.byteLength,r),s=this._buffer,o=this.debugData.slice(0),{data:a,byteOffset:c,...l}=this.props,u=this.device.createBuffer({...l,byteLength:r});try{this.takeOwnershipOf(u),n&&i>0&&this._copyBufferContents(s,u,i)}catch(f){throw u.destroy(),f}return this._buffer=u,this._resetDebugData(r),n&&o.byteLength>0&&this._writeDebugData(o,0),this.destroyResourceIfOwned(s),this.generation++,this._touch(),!0}ensureSize(e,r){return e<=this.byteLength?!1:this.resize({byteLength:e,preserveData:r?.preserveData})}getBinding(e){return e?.offset===void 0&&e?.size===void 0?this._buffer:{buffer:this._buffer,offset:e?.offset,size:e?.size}}onDestroy(){this.debugData=new ArrayBuffer(0)}_copyBufferContents(e,r,n){let i=this.device.type==="webgpu"?Math.ceil(n/4)*4:n,s=this.device.createCommandEncoder();s.copyBufferToBuffer({sourceBuffer:e,destinationBuffer:r,size:i}),this.device.submit(s.finish())}_touch(){this.updateTimestamp=this.device.incrementTimestamp()}_resetDebugData(e){if(!this._debugDataEnabled){this.debugData=new ArrayBuffer(0);return}this.debugData=new ArrayBuffer(Math.min(e,this._maxDebugDataByteLength))}_writeDebugData(e,r){if(!this._debugDataEnabled||this.debugData.byteLength===0||r>=this.debugData.byteLength)return!1;let n=ArrayBuffer.isView(e)?new Uint8Array(e.buffer,e.byteOffset,e.byteLength):new Uint8Array(e),i=new Uint8Array(this.debugData),s=Math.min(n.byteLength,i.byteLength-r);return i.set(n.subarray(0,s),r),s>0}};function Nn(t){return t!==null&&typeof t=="object"&&"buffer"in t}function Cp(t){return t instanceof at?t:Nn(t)&&t.buffer instanceof at?t.buffer:null}function Nb(t){return t instanceof at?t.buffer:t}function La(t){return{buffer:Nb(t.buffer),offset:t.offset,size:t.size}}var Lp={"+X":0,"-X":1,"+Y":2,"-Y":3,"+Z":4,"-Z":5};function Ra(t){return t?Array.isArray(t)?t[0]??null:t:null}function Db(t){let{dimension:e,data:r}=t;if(!r)return null;switch(e){case"1d":{let n=Ra(r);if(!n)return null;let{width:i}=Ba(n);return{width:i,height:1}}case"2d":{if(ArrayBuffer.isView(r))return null;let n=Ra(r);return n?Ba(n):null}case"3d":case"2d-array":{if(!Array.isArray(r)||r.length===0)return null;let n=Ra(r[0]);return n?Ba(n):null}case"cube":{let n=Object.keys(r)[0]??null;if(!n)return null;let i=r[n],s=Ra(i);return s?Ba(s):null}case"cube-array":{if(!Array.isArray(r)||r.length===0)return null;let n=r[0],i=Object.keys(n)[0]??null;if(!i)return null;let s=Ra(n[i]);return s?Ba(s):null}default:return null}}function Ba(t){if(_l(t))return Wh(t);if(typeof t=="object"&&"width"in t&&"height"in t)return{width:t.width,height:t.height};throw new Error("Unsupported mip-level data")}function vT(t){return typeof t=="object"&&t!==null&&"data"in t&&"width"in t&&"height"in t}function _T(t){return ArrayBuffer.isView(t)}function Rp(t){let{textureFormat:e,format:r}=t;if(e&&r&&e!==r)throw new Error(`Conflicting texture formats "${e}" and "${r}" provided for the same mip level`);return e??r}function Pb(t){let e=Lp[t];if(e===void 0)throw new Error(`Invalid cube face: ${t}`);return e}function xT(t,e){return 6*t+Pb(e)}function Bp(t){throw new Error("setTexture1DData not supported in WebGL.")}function ST(t){return Array.isArray(t)?t:[t]}function Ki(t,e,r,n){let i=ST(e),s=t,o=[];for(let a=0;a<i.length;a++){let c=i[a];if(_l(c))o.push({type:"external-image",image:c,z:s,mipLevel:a});else if(vT(c))o.push({type:"texture-data",data:c,textureFormat:Rp(c),z:s,mipLevel:a});else if(_T(c)&&r)o.push({type:"texture-data",data:{data:c,width:Math.max(1,r.width>>a),height:Math.max(1,r.height>>a),...n?{format:n}:{}},textureFormat:n,z:s,mipLevel:a});else throw new Error("Unsupported 2D mip-level payload")}return o}function Fp(t){let e=[];for(let r=0;r<t.length;r++)e.push(...Ki(r,t[r]));return e}function Np(t){let e=[];for(let r=0;r<t.length;r++)e.push(...Ki(r,t[r]));return e}function Dp(t){let e=[];for(let[r,n]of Object.entries(t)){let i=Pb(r);e.push(...Ki(i,n))}return e}function Pp(t){let e=[];return t.forEach((r,n)=>{for(let[i,s]of Object.entries(r)){let o=xT(n,i);e.push(...Ki(o,s))}}),e}var Xi=class t extends He{device;id;props;_texture=null;_sampler=null;_view=null;ready;isReady=!1;generation=0;updateTimestamp;loadController=new AbortController;resolveReady=()=>{};rejectReady;get texture(){if(!this._texture)throw new Error("Texture not initialized yet");return this._texture}get sampler(){if(!this._sampler)throw new Error("Sampler not initialized yet");return this._sampler}get view(){if(!this._view)throw new Error("View not initialized yet");return this._view}get[Symbol.toStringTag](){return"DynamicTexture"}toString(){let e=this._texture?.width??this.props.width??"?",r=this._texture?.height??this.props.height??"?";return`DynamicTexture:"${this.id}":${e}x${r}px:(${this.isReady?"ready":"loading..."})`}resolveTextureBinding(e){return this.isReady?this.texture:null}constructor(e,r){super(),this.device=e;let n=yu("dynamic-texture"),i=r;this.props={...t.defaultProps,id:n,...r,data:null},this.id=this.props.id,this.ready=new Promise((s,o)=>{this.resolveReady=s,this.rejectReady=o}),this.updateTimestamp=this.device.incrementTimestamp(),this._initializeOwner(r.owner),this.initAsync(i)}async initAsync(e){let r=e.signal?AbortSignal.any([e.signal,this.loadController.signal]):this.loadController.signal,n,i=new Promise((o,a)=>{n=a}),s=()=>n(r.reason);try{let{data:o}=e,a=typeof o=="function"?r.aborted?void 0:o(r):o;r.addEventListener("abort",s,{once:!0}),r.aborted&&s();let c=await Promise.race([i,Op(a)]);r.throwIfAborted();let l={dimension:e.dimension??"2d",data:c??null},u=l.data?wT({...l,width:e.width,height:e.height,format:e.format}):[],f="format"in e&&e.format!==void 0,h="usage"in e&&e.usage!==void 0,p=(()=>{if(this.props.width&&this.props.height)return{width:this.props.width,height:this.props.height};let w=Db(l);return w||{width:this.props.width||1,height:this.props.height||1}})();if(!p||p.width<=0||p.height<=0)throw new Error(`${this} size could not be determined or was zero`);let m=MT(this.device,u,p,{format:f?e.format:void 0}),g=m.format??this.props.format,b={...this.props,owner:this,...p,format:g,mipLevels:1,data:void 0};this.device.isTextureFormatCompressed(g)&&!h&&(b.usage=Re.SAMPLE|Re.COPY_DST);let v=this.props.mipmaps&&!m.hasExplicitMipChain&&!this.device.isTextureFormatCompressed(g);if(this.device.type==="webgpu"&&v){let w=this.props.dimension==="3d"?Re.SAMPLE|Re.STORAGE|Re.COPY_DST|Re.COPY_SRC:Re.SAMPLE|Re.RENDER|Re.COPY_DST|Re.COPY_SRC;b.usage|=w}let y=this.device.getMipLevelCount(b.width,b.height),x=m.hasExplicitMipChain?m.mipLevels:this.props.mipLevels==="auto"?y:Math.max(1,Math.min(y,this.props.mipLevels??1)),_={...b,mipLevels:x};this._texture=this.device.createTexture(_),this._sampler=this.texture.sampler,this._view=this.texture.view,this._touchGeneration(),m.subresources.length&&this._setTextureSubresources(m.subresources),this.props.mipmaps&&!m.hasExplicitMipChain&&!v&&Y.warn(`${this} skipping auto-generated mipmaps for compressed texture format`)(),v&&this.generateMipmaps(),this.isReady=!0,this.resolveReady(this.texture),Y.info(1,`${this} created`)()}catch(o){let a=r.aborted?r.reason:o instanceof Error?o:new Error(String(o));r.aborted&&this.ready.catch(()=>{}),this.rejectReady?.(a),this.rejectReady=void 0,this.destroy()}finally{r.removeEventListener("abort",s)}}onDestroy(){this.isReady||this.loadController.abort(),!this.isReady&&this.rejectReady&&(this.ready.catch(()=>{}),this.rejectReady(new Error("DynamicTexture destroyed before ready"))),this._texture&&(this._texture=null,this._sampler=null,this._view=null),this.isReady=!1}generateMipmaps(){this.device.type==="webgl"?(this.texture.generateMipmapsWebGL(),this._touch()):this.device.type==="webgpu"?(this.device.generateMipmapsWebGPU(this.texture),this._touch()):Y.warn(`${this} mipmaps not supported on ${this.device.type}`)}setSampler(e={}){this._checkReady(),this.texture.setSampler(e),this._sampler=this.texture.sampler,this._touchGeneration()}async readBuffer(e={}){this.isReady||await this.ready;let r=e.width??this.texture.width,n=e.height??this.texture.height,i=e.depthOrArrayLayers??this.texture.depth,s=this.texture.computeMemoryLayout({width:r,height:n,depthOrArrayLayers:i}),o=this.device.createBuffer({byteLength:s.byteLength,usage:le.COPY_DST|le.MAP_READ});this.texture.readBuffer({...e,width:r,height:n,depthOrArrayLayers:i},o);let a=this.device.createFence();return await a.signaled,a.destroy(),o}async readAsync(e={}){this.isReady||await this.ready;let r=e.width??this.texture.width,n=e.height??this.texture.height,i=e.depthOrArrayLayers??this.texture.depth,s=this.texture.computeMemoryLayout({width:r,height:n,depthOrArrayLayers:i}),o=await this.readBuffer(e),a=await o.readAsync(0,s.byteLength);return o.destroy(),a.buffer instanceof ArrayBuffer?a.buffer:a.slice().buffer}resize(e){if(this._checkReady(),e.width===this.texture.width&&e.height===this.texture.height)return!1;let r=this.texture;return this._texture=r.clone({...e,owner:this}),this._sampler=this.texture.sampler,this._view=this.texture.view,this.destroyResourceIfOwned(r),this._touchGeneration(),Y.info(`${this} resized`),!0}getCubeFaceIndex(e){let r=Lp[e];if(r===void 0)throw new Error(`Invalid cube face: ${e}`);return r}getCubeArrayFaceIndex(e,r){return 6*e+this.getCubeFaceIndex(r)}setTexture1DData(e){if(this._checkReady(),this.texture.props.dimension!=="1d")throw new Error(`${this} is not 1d`);let r=Bp(e);this._setTextureSubresources(r)}setTexture2DData(e,r=0){if(this._checkReady(),this.texture.props.dimension!=="2d")throw new Error(`${this} is not 2d`);let n=Ki(r,e);this._setTextureSubresources(n)}setTexture3DData(e){if(this.texture.props.dimension!=="3d")throw new Error(`${this} is not 3d`);let r=Fp(e);this._setTextureSubresources(r)}setTextureArrayData(e){if(this.texture.props.dimension!=="2d-array")throw new Error(`${this} is not 2d-array`);let r=Np(e);this._setTextureSubresources(r)}setTextureCubeData(e){if(this.texture.props.dimension!=="cube")throw new Error(`${this} is not cube`);let r=Dp(e);this._setTextureSubresources(r)}setTextureCubeArrayData(e){if(this.texture.props.dimension!=="cube-array")throw new Error(`${this} is not cube-array`);let r=Pp(e);this._setTextureSubresources(r)}_setTextureSubresources(e){for(let r of e){let{z:n,mipLevel:i}=r;switch(r.type){case"external-image":let{image:s,flipY:o}=r;this.texture.copyExternalImage({image:s,z:n,mipLevel:i,flipY:o});break;case"texture-data":let{data:a,textureFormat:c}=r;if(c&&c!==this.texture.format)throw new Error(`${this} mip level ${i} uses format "${c}" but texture format is "${this.texture.format}"`);this.texture.writeData(a.data,{x:0,y:0,z:n,width:a.width,height:a.height,depthOrArrayLayers:1,mipLevel:i});break;default:throw new Error("Unsupported 2D mip-level payload")}}e.length>0&&this._touch()}_checkReady(){this.isReady||Y.warn(`${this} Cannot perform this operation before ready`)}_touch(){this.updateTimestamp=this.device.incrementTimestamp()}_touchGeneration(){this.generation++,this._touch()}static defaultProps={...Re.defaultProps,owner:void 0,signal:void 0,dimension:"2d",data:null,mipmaps:!1}};function wT(t){if(!t.data)return[];let e=t.width&&t.height?{width:t.width,height:t.height}:void 0,r="format"in t?t.format:void 0;switch(t.dimension){case"1d":return Bp(t.data);case"2d":return Ki(0,t.data,e,r);case"3d":return Fp(t.data);case"2d-array":return Np(t.data);case"cube":return Dp(t.data);case"cube-array":return Pp(t.data);default:throw new Error(`Unhandled dimension ${t.dimension}`)}}function MT(t,e,r,n){if(e.length===0)return{subresources:e,mipLevels:1,format:n.format,hasExplicitMipChain:!1};let i=new Map;for(let u of e){let f=i.get(u.z)??[];f.push(u),i.set(u.z,f)}let s=e.some(u=>u.mipLevel>0),o=n.format,a=Number.POSITIVE_INFINITY,c=[];for(let[u,f]of i){let h=[...f].sort((v,y)=>v.mipLevel-y.mipLevel),d=h[0];if(!d||d.mipLevel!==0)throw new Error(`DynamicTexture: slice ${u} is missing mip level 0`);let p=Ub(t,d);if(p.width!==r.width||p.height!==r.height)throw new Error(`DynamicTexture: slice ${u} base level dimensions ${p.width}x${p.height} do not match expected ${r.width}x${r.height}`);let m=Ob(d);if(m){if(o&&o!==m)throw new Error(`DynamicTexture: slice ${u} base level format "${m}" does not match texture format "${o}"`);o=m}let g=t.getMipLevelCount(p.width,p.height),b=0;for(let v=0;v<h.length;v++){let y=h[v];if(!y||y.mipLevel!==v||v>=g)break;let x=Ub(t,y),_=Math.max(1,p.width>>v),w=Math.max(1,p.height>>v);if(x.width!==_||x.height!==w)break;let E=Ob(y);if(E&&(o||(o=E),E!==o))break;b++,c.push(y)}a=Math.min(a,b)}let l=Number.isFinite(a)?Math.max(1,a):1;return{subresources:c.filter(u=>u.mipLevel<l),mipLevels:l,format:o,hasExplicitMipChain:s}}function Ob(t){if(t.type==="texture-data")return t.textureFormat??Rp(t.data)}function Ub(t,e){switch(e.type){case"external-image":return t.getExternalImageSize(e.image);case"texture-data":return{width:e.data.width,height:e.data.height};default:throw new Error("Unsupported texture subresource")}}async function Op(t){if(t=await t,Array.isArray(t))return await Promise.all(t.map(Op));if(t&&typeof t=="object"&&t.constructor===Object){let e=t,r=await Promise.all(Object.values(e).map(Op)),n=Object.keys(e),i={};for(let s=0;s<n.length;s++)i[n[s]]=r[s];return i}return t}function Gr(t){return t!==null&&typeof t=="object"&&"resolveTextureBinding"in t&&typeof t.resolveTextureBinding=="function"}function Vb(t){return t?.type==="texture"||t?.type==="external-texture"}function Fa(t,e,r){let n=Yh(t,e,{ignoreWarnings:!0});return Vb(n)?n:t.bindings.length===0&&r?.fallbackGroup!==void 0?{type:"texture",name:e,group:r.fallbackGroup,location:0}:null}function Na(t){return{type:t.type,shaderLanguage:t.info.shadingLanguage,shaderLanguageVersion:t.info.shadingLanguageVersion,gpu:t.info.gpu,limits:t.limits,features:t.features}}var NV={...Fb};function Up(t,e,r){for(let[n,i]of Object.entries(e)){if(!i)continue;if(!i.format)throw new Error(`${t} GPUVector "${n}" requires a format`);let s=r.find(f=>f.name===n);if(!s)throw new Error(`${t} GPUVector "${n}" requires a Model buffer layout`);let o=s.attributes??[];if(o.length>1)throw new Error(`${t} GPUVector "${n}" does not support interleaved layouts`);let a=o[0],c=s.format??a?.format,l=kb(t,n,i.format),u=s.byteStride??l.byteLength;if(c!==i.format||u!==i.byteStride||i.rowByteLength!==l.byteLength)throw new Error(`${t} GPUVector "${n}" must match its Model buffer layout`)}}function bu(t,e){let r=Object.entries(e).filter(o=>o[1]!==void 0);if(r.length===0)return[];let[n,i]=r[0];for(let[o,a]of r){if(!a.format)throw new Error(`${t} GPUVector "${o}" requires a format`);if(kb(t,o,a.format),a.length!==i.length)throw new Error(`${t} GPUVector "${o}" rows must match "${n}" rows`);if(a.data.length!==i.data.length)throw new Error(`${t} GPUVector chunk counts must align`)}let s=0;return i.data.map((o,a)=>{let c={};for(let[u,f]of r){let h=f.data[a];if(!h||h.length!==o.length)throw new Error(`${t} GPUVector chunk ${a} row counts must align`);if(h.format!==f.format||h.byteStride!==f.byteStride||h.rowByteLength!==f.rowByteLength)throw new Error(`${t} GPUVector "${u}" chunk layout must be stable`);c[u]=h}let l={batchIndex:a,rowIndexOffset:s,rowCount:o.length,data:c};return s+=o.length,l})}function kb(t,e,r){if(r.includes("<"))throw new Error(`${t} GPUVector "${e}" requires a fixed-width scalar format`);return xr.getVertexFormatInfo(r)}function bi(t){let e;for(let r of Object.values(t)){if(!r||"isConstant"in r)continue;let n=0;for(let i of r.data)n+=i.length;if(O(n===r.length),e){O(r.length===e.length&&r.data.length===e.data.length);for(let i=0;i<r.data.length;i++)O(r.data[i].length===e.data[i].length)}else e=r}}function zb(t,e,r,n,i,s){let o=e.inputs,a=r.inputs,c=e.sourceLayouts,l=r.sourceLayouts,u=e.layouts,f=r.layouts,h=r.stepMode,d=e.batchCount,p=r.batchCount,m=Array.from({length:d},(w,E)=>e.getBatch(E)),g=Array.from({length:p},(w,E)=>r.getBatch(E)),b=Gb(m),v=Gb(g),y=t.vertexCount,x=t.instanceCount,_=!0;try{let w=t.isInstanced&&r.vertexCount===void 0,E=w?d*p:Math.max(d,p);if(d===0||p===0)return!0;for(let L=0;L<E;L++){let R=w?Math.floor(L/p):Math.min(L,d-1),N=w?L%p:Math.min(L,p-1);e.setInputs(m[R],u,"vertex"),r.setInputs(g[N],f,h),n();let P=e.rowCount!==void 0?b[R]:r.vertexCount!==void 0?v[N]:0;s==="vertex"&&t.setVertexCount(Math.max(0,Math.min(e.rowCount??r.vertexCount??y,y-P))),s==="instance"&&r.instanceCount!==void 0&&t.setInstanceCount(Math.max(0,Math.min(r.instanceCount,x-v[N]))),!(!t.indexBuffer&&t.vertexCount===0||t.isInstanced&&t.instanceCount===0)&&(_=i()&&_)}}finally{e.setInputs(o,c,"vertex"),r.setInputs(a,l,h),n(),t.setVertexCount(y),t.setInstanceCount(x)}return _}function Gb(t){let e=0;return t.map(r=>{let n=e;for(let i of Object.values(r))if(i&&"data"in i){e+=i.length;break}return n})}var Da=class extends He{device;id;inputs={};sourceLayouts;stepMode="vertex";claimedNames=new Set;layouts=[];buffers={};byteOffsets={};constants={};rowCount;vertexCount;instanceCount;constantBuffers={};constructor(e,r,n){super(n),this.device=e,this.id=r}setInputs(e,r,n,i=!0){if(i)bi(e);else for(let l of Object.values(e))l&&!Mt(l)&&O(l.data.length===1);this.claimedNames.clear(),this.inputs=e,this.sourceLayouts=r,this.stepMode=n,this.rowCount=void 0,this.vertexCount=void 0,this.instanceCount=void 0;let s=r??Object.entries(e).flatMap(([l,u])=>u&&!Mt(u)&&u.bufferLayout?[{...u.bufferLayout,name:l}]:[]),o=Object.entries(e).flatMap(([l,u])=>{if(!u||s.some(d=>d.name===l||d.attributes?.some(p=>p.attribute===l)))return[];O(u.format);let f=u.format,h=Mt(u)?0:u.byteStride;return[{name:l,stepMode:n,byteStride:h,attributes:[{attribute:l,format:f,byteOffset:0}]}]}),a=[...s,...AT(e,o)];for(let[l,u]of Object.entries(e))if(u){if(!Mt(u)&&!Array.isArray(u.data))throw new TypeError(`Expected a GPU vector or constant for ${l}`);!Mt(u)&&i&&((a.find(d=>d.name===l||d.attributes?.some(p=>p.attribute===l))?.stepMode??n)==="instance"?(O(this.instanceCount===void 0||this.instanceCount===u.length),this.instanceCount=u.length):(O(this.vertexCount===void 0||this.vertexCount===u.length),this.vertexCount=u.length),this.rowCount=n==="instance"?this.instanceCount:this.vertexCount),this.claimedNames.add(l)}this.layouts=a.flatMap(l=>{let u=e[l.name],f=l.attributes??(l.format?[{attribute:l.name,format:l.format,byteOffset:0}]:[]),h=f.filter(p=>Mt(e[p.attribute])),d={...l,stepMode:l.stepMode??n};return this.device.type!=="webgpu"||u&&!Mt(u)&&u.bufferLayout||!h.length||h.length===f.length?[{...d,byteStride:h.length===f.length&&h.length?0:d.byteStride}]:[{...d,attributes:f.filter(p=>!Mt(e[p.attribute]))},{...d,name:`${l.name}-constants`,byteStride:0,attributes:h}]}),this.buffers={},this.byteOffsets={},this.constants={};let c=new Set;for(let l of this.layouts){this.claimedNames.add(l.name);let u=l.attributes??(l.format?[{attribute:l.name,format:l.format,byteOffset:0}]:[]);for(let d of u)this.claimedNames.add(d.attribute);let f=e[l.name];if(f&&!Mt(f)){let d=f.bufferLayout||!f.format?0:(u.find(p=>p.attribute===l.name)??u[0])?.byteOffset??0;this.bindVector(l.name,f,d)}let h=0;for(let d of u){let p=e[d.attribute]??(d.attribute===l.name?e[l.name]:void 0);p&&(O(p.format===void 0||p.format===d.format),Mt(p)?(this.constants[d.attribute]=IT(p),h=Math.max(h,(d.byteOffset??0)+p.byteLength)):this.buffers[l.name]||this.bindVector(l.name,p,d.byteOffset??0))}if(this.device.type==="webgpu"&&h&&!this.buffers[l.name]){let d=new Uint8Array(Math.ceil(h/4)*4);for(let m of u){let g=e[m.attribute];Mt(g)&&d.set(new Uint8Array(g.value.buffer,g.value.byteOffset,g.byteLength),m.byteOffset??0)}let p=this.constantBuffers[l.name];if(!p||p.byteLength<d.byteLength){let m=p;p=this.adopt(this.device.createBuffer({id:`${this.id}-${l.name}-constant`,byteLength:d.byteLength,usage:le.VERTEX|le.COPY_DST|le.COPY_SRC})),this.constantBuffers[l.name]=p,m&&this.destroyResourceIfOwned(m)}p.write(d),this.buffers[l.name]=p,c.add(l.name)}}for(let[l,u]of Object.entries(this.constantBuffers))c.has(l)||(this.destroyResourceIfOwned(u),delete this.constantBuffers[l])}get batchCount(){let e=Object.values(this.inputs).find(r=>r&&!Mt(r));return e&&!Mt(e)?e.data.length:1}getBatch(e){return Object.fromEntries(Object.entries(this.inputs).map(([r,n])=>{if(!n||Mt(n))return[r,n];let i=n.data[e];return[r,{...n,length:i?.length??0,data:i?[i]:[]}]}))}onDestroy(){this.constantBuffers={}}bindVector(e,r,n){let i=r.data[0];if(!i)return;let s=i.byteOffset-n;O(s>=0),this.buffers[e]=i.buffer,this.byteOffsets[e]=s}};function Mt(t){return!!(t&&"isConstant"in t&&t.isConstant)}function IT(t){let e=xr.getVertexFormatInfo(t.format);if(t.format==="snorm10-10-10-2"){let n=t.value[0];return new Float32Array([Math.max(-1,(n<<22>>22)/511),Math.max(-1,(n<<12>>22)/511),Math.max(-1,(n<<2>>22)/511),Math.max(-1,n>>30)])}if(t.format==="unorm10-10-10-2"){let n=t.value[0];return new Float32Array([(n&1023)/1023,(n>>>10&1023)/1023,(n>>>20&1023)/1023,(n>>>30)/3])}let r=Array.from(t.value);if(t.format==="unorm8x4-bgra"&&([r[0],r[2]]=[r[2],r[0]]),e.normalized){let n=t.value.BYTES_PER_ELEMENT*8,i=2**n-1;return new Float32Array(r.map(s=>e.signed?(s+2**(n-1))/i*2-1:s/i))}return e.integer?e.signed?new Int32Array(r):new Uint32Array(r):new Float32Array(r)}function AT(t,e){let r=[],n,i=0,s=[...e].sort((o,a)=>{let c=t[o.name],l=t[a.name];return(c&&!Mt(c)?c.data[0]?.byteOffset??0:0)-(l&&!Mt(l)?l.data[0]?.byteOffset??0:0)});for(let o of s){let a=t[o.name],c=o.attributes[0];if(Mt(a)){n||(n={...o,attributes:[]},r.push(n));let u=Math.min(4,a.byteLength);i=Math.ceil(i/u)*u,n.attributes.push({...c,byteOffset:i}),i+=a.byteLength;continue}let l=r.find(u=>{let f=t[u.name];if(!f||Mt(f)||!f.data.length||!a.data.length)return!1;let h=a.data[0].byteOffset-f.data[0].byteOffset;return u.stepMode===o.stepMode&&u.byteStride===o.byteStride&&h>=0&&h+a.rowByteLength<=a.byteStride&&a.data.every((d,p)=>{let m=f.data[p];return d.buffer===m.buffer&&d.byteStride===m.byteStride&&d.byteOffset-m.byteOffset===h})});if(l){let u=t[l.name];l.attributes.push({...c,byteOffset:a.data[0].byteOffset-u.data[0].byteOffset})}else r.push({...o,attributes:[...o.attributes]})}return r}function TT(t){return(Array.isArray(t)?t.length===0||typeof t[0]=="number":ArrayBuffer.isView(t)&&!(t instanceof DataView))||typeof t=="number"||typeof t=="boolean"}function jb(t,e={}){let r={bindings:{},uniforms:{}};return Object.keys(t).forEach(n=>{let i=t[n];Object.prototype.hasOwnProperty.call(e,n)||TT(i)?r.uniforms[n]=i:r.bindings[n]=i}),r}var Dn=class{options={disableWarnings:!1};modules;moduleUniforms;moduleBindings;directBindings={};constructor(e,r){Object.assign(this.options,r);let n=Ir(Object.values(e).filter(ET));for(let i of n)e[i.name]=i;Y.log(1,"Creating ShaderInputs with modules",Object.keys(e))(),this.modules=e,this.moduleUniforms={},this.moduleBindings={};for(let[i,s]of Object.entries(e))s&&(this._addModule(s),s.name&&i!==s.name&&!this.options.disableWarnings&&Y.warn(`Module name: ${i} vs ${s.name}`)())}destroy(){}setProps(e){e.bindings&&Object.assign(this.directBindings,e.bindings);for(let r of Object.keys(e)){if(r==="bindings")continue;let n=r,i=e[n]||{},s=this.modules[n];if(!s)this.options.disableWarnings||Y.warn(`Module ${r} not found`)();else{let o=this.moduleUniforms[n],a=this.moduleBindings[n],c=s.getUniforms?.(i,o)||i,{uniforms:l,bindings:u}=jb(c,s.uniformTypes);this.moduleUniforms[n]=Hb(o,l,s.uniformTypes),this.moduleBindings[n]={...a,...u}}}}getModules(){return Object.values(this.modules)}addModules(e){let r=Ir(e);for(let n of r){let i=n.name;this.modules[i]||(this.modules[i]=n,this._addModule(n))}}getUniformValues(){return this.moduleUniforms}getBindingValues(){let e={};for(let r of Object.values(this.moduleBindings))Object.assign(e,r);return Object.assign(e,this.directBindings),e}getModuleBindingValues(e){let r=this.moduleBindings[e];return r?{...r}:{}}getDebugTable(){let e={};for(let[r,n]of Object.entries(this.moduleUniforms))for(let[i,s]of Object.entries(n))e[`${r}.${i}`]={type:this.modules[r].uniformTypes?.[i],value:String(s)};return e}_addModule(e){let r=e.name;this.moduleUniforms[r]=Hb({},e.defaultUniforms||{},e.uniformTypes),this.moduleBindings[r]={}}};function Hb(t={},e={},r={}){let n={...t};for(let[i,s]of Object.entries(e))s!==void 0&&(n[i]=Vp(t[i],s,r[i]));return n}function Vp(t,e,r){if(!r||typeof r=="string")return Pa(e);if(Array.isArray(r)){if(kp(e)||!Array.isArray(e))return Pa(e);let o=Array.isArray(t)&&!kp(t)?[...t]:[],a=o.slice();for(let c=0;c<e.length;c++){let l=e[c];l!==void 0&&(a[c]=Vp(o[c],l,r[0]))}return a}if(!Gp(e))return Pa(e);let n=r,i=Gp(t)?t:{},s={...i};for(let[o,a]of Object.entries(e))a!==void 0&&(s[o]=Vp(i[o],a,n[o]));return s}function Pa(t){return ArrayBuffer.isView(t)?Array.prototype.slice.call(t):Array.isArray(t)?kp(t)?t.slice():t.map(r=>r===void 0?void 0:Pa(r)):Gp(t)?Object.fromEntries(Object.entries(t).map(([e,r])=>[e,r===void 0?void 0:Pa(r)])):t}function kp(t){return ArrayBuffer.isView(t)||Array.isArray(t)&&(t.length===0||typeof t[0]=="number")}function Gp(t){return!!t&&typeof t=="object"&&!Array.isArray(t)&&!ArrayBuffer.isView(t)}function ET(t){return!!t?.dependencies}var hn=2,CT=1e4,zp="render pipeline initialization failed",LT=["stencil8","depth16unorm","depth24plus","depth24plus-stencil8","depth32float","depth32float-stencil8"],to=class t extends He{static async createAsync(e,r){let n=!li.getAsyncCompilation(e),i=n?li.beginAsyncCompilation(e):li.getAsyncCompilation(e),s;try{s=new this(e,r)}finally{n&&li.endAsyncCompilation(e,i)}try{return n?await Promise.all(i):await s._pipelineInitialization,s}catch(o){throw s.destroy(),o}}static defaultProps={...Kh.defaultProps,inferDrawCount:"no",enforceMatchingVectorLengths:!0,geometry:null,attributeVectors:void 0,source:void 0,sourceLanguage:void 0,vs:null,fs:null,id:"unnamed",handle:void 0,userData:{},defines:{},modules:[],plugins:[],indexBuffer:null,indexCount:void 0,firstVertex:0,firstIndex:0,attributes:{},constantAttributes:{},bindings:{},uniforms:{},varyings:[],isInstanced:void 0,instanceCount:0,vertexCount:0,shaderInputs:void 0,pipelineFactory:void 0,shaderFactory:void 0,transformFeedback:void 0,shaderAssembler:void 0,debugShaders:void 0,disableWarnings:void 0};device;id;source;vs;fs;pipelineFactory;shaderFactory;userData={};parameters;_drawPipelineOverrides;topology;bufferLayout;isInstanced=void 0;instanceCount=0;vertexCount;indexCount;firstVertex;firstIndex;indexBuffer=null;bufferAttributes={};constantAttributes={};bindings={};vertexArray;transformFeedback=null;pipeline;shaderInputs;_uniformStore;_attributeInfos={};props;batchUniformBuffer;geometryVectorBindings;attributeVectorBindings;explicitBufferLayout=[];constructorDrawCounts;constructorDrawOffsets;drawingVectorBatches=!1;indexVector=null;currentAttributes={};currentAttributeByteOffsets={};_dynamicIndexBufferSource=null;_dynamicAttributeBufferSources={};_colorAttachmentFormats;_depthStencilAttachmentFormat;_pipelineNeedsUpdate="newly created";_pipelineRequest=0;_installedPipelineRequest=0;_needsRedraw="initializing";_drawBlockedReason=!1;_vertexCountSet=!1;_lastDrawTimestamp=-1;_bindingTable=[];_pipelineInitialization;get[Symbol.toStringTag](){return"Model"}toString(){return`Model(${this.id})`}constructor(e,r){super(),this.constructorDrawOffsets={firstVertex:r.firstVertex,firstIndex:r.firstIndex};let n=this.constructor.defaultProps;this.constructorDrawCounts={vertexCount:r.vertexCount??(n.vertexCount||void 0),instanceCount:r.instanceCount??(n.instanceCount||void 0)};let i=n.shaderAssembler,s=Object.hasOwn(r,"vertexCount");this.props={...n,...r,shaderAssembler:r.shaderAssembler??(i&&jp(i,e.info.shadingLanguage)?i:e.info.shadingLanguage==="wgsl"?new Ma:new wa)},this._vertexCountSet=s,r=this.props,this.id=r.id||hi("model"),this.device=e,Object.assign(this.userData,r.userData),this.vertexCount=this.props.vertexCount,this.indexCount=this.props.indexCount,this.firstVertex=this.props.firstVertex,this.firstIndex=this.props.firstIndex,this.instanceCount=this.props.instanceCount,this.topology=this.props.topology,this.bufferLayout=this.props.bufferLayout,this.parameters=this.props.parameters,this._colorAttachmentFormats=this.props.colorAttachmentFormats,this.isInstanced=r.isInstanced??(r.instanceCount?!0:void 0),this.explicitBufferLayout=this.bufferLayout,this.geometryVectorBindings=new Da(e,`${this.id}-geometry`,{owner:this}),this.attributeVectorBindings=new Da(e,`${this.id}-attributes`,{owner:this});try{this._initializeProps(r);let o=Na(e),a=Kl(this.props.plugins,o.shaderLanguage),c=Xl(this.props.modules,a.modules),l=Object.fromEntries(c.map(m=>[m.name,m])),u=r.shaderInputs||new Dn(l,{disableWarnings:this.props.disableWarnings});r.shaderInputs&&a.modules.length>0&&u.addModules(a.modules),this.setShaderInputs(u);let f=Bb(this.props.modules,u.getModules()),h={...a.defines,...this.props.defines};if(this.device.type==="webgl"&&(this.props._uniformBlockLayouts=Rb(f)),this.props.shaderLayout=Tp(this.props.shaderLayout,f)||null,this.device.type==="webgpu"&&this.props.source){let m=this.props.shaderAssembler;O(jp(m,"wgsl"));let{source:g,getUniforms:b,bindingTable:v,entryPoints:y={},shaderLayout:x}=m.assembleWGSLShader({platformInfo:o,...this.props,modules:f,defines:h,pluginInjectionTargets:a.injectionTargets,pluginInjections:a.injections,pluginVertexInputs:a.vertexInputs,pluginInterStageVariables:a.interStageVariables});this.source=g,this.props.vertexEntryPoint=y.vertex||this.props.vertexEntryPoint,this.props.fragmentEntryPoint=y.fragment||this.props.fragmentEntryPoint,this._getModuleUniforms=b,this._bindingTable=v;let _=x??e.getShaderLayout?.(this.source),w=RT(_,a.vertexInputs),E=Lb(this.props.shaderLayout,w,Object.keys(a.vertexInputs));this.props.shaderLayout=Tp(E||null,f)||null}else{let m=this.props.shaderAssembler;O(jp(m,"glsl"));let{vs:g,fs:b,getUniforms:v}=m.assembleGLSLShaderPair({platformInfo:o,...this.props,modules:f,defines:h,pluginInjectionTargets:a.injectionTargets,pluginInjections:a.injections,pluginVertexInputs:a.vertexInputs,pluginInterStageVariables:a.interStageVariables});this.vs=g,this.fs=b,this._getModuleUniforms=v,this._bindingTable=[]}this.pipelineFactory=r.pipelineFactory||li.getDefaultPipelineFactory(this.device),this.shaderFactory=r.shaderFactory||Xh.getDefaultShaderFactory(this.device);let p=li.getAsyncCompilation(this.device);p?(this._pipelineInitialization=this._initializePipelineAsync(r),p.push(this._pipelineInitialization)):(this.pipeline=this._updatePipeline(),this._initializePipelineResources(r))}catch(o){try{t.prototype.destroy.call(this)}finally{throw o}}}_initializeProps(e){e.geometry&&this.setGeometry(e.geometry),e.attributeVectors&&this.setAttributeVectors(e.attributeVectors)}_usesManagedUniformBuffer(e){return!0}async _initializePipelineAsync(e){if(await this._updatePipelineAsync(),this.destroyed)throw new Error("Model destroyed during pipeline initialization");this._initializePipelineResources(e)}_initializeAttributes(){this.applyVectorAttributes(),this.indexVector&&this.bindIndexVector()}_initializePipelineResources(e){this.vertexArray=this.adopt(this.device.createVertexArray({shaderLayout:this.pipeline.shaderLayout,bufferLayout:this.pipeline.bufferLayout})),this._initializeAttributes(),e.indexBuffer&&this.setIndexBuffer(e.indexBuffer),e.indexCount!==void 0&&this.setIndexCount(e.indexCount),this.constructorDrawOffsets.firstVertex!==void 0&&(this.firstVertex=this.constructorDrawOffsets.firstVertex),this.constructorDrawOffsets.firstIndex!==void 0&&(this.firstIndex=this.constructorDrawOffsets.firstIndex),e.isInstanced!==void 0&&(this.isInstanced=e.isInstanced),this.constructorDrawCounts.instanceCount!==void 0&&this.setInstanceCount(this.constructorDrawCounts.instanceCount),this.constructorDrawCounts.vertexCount!==void 0&&this.setVertexCount(this.constructorDrawCounts.vertexCount),e.attributes&&this.setAttributes(e.attributes),e.constantAttributes&&this.setConstantAttributes(e.constantAttributes),e.bindings&&this.applyBindings(e.bindings),e.transformFeedback&&(this.transformFeedback=e.transformFeedback)}onBeforeDestroy(){this.pipeline&&(this.pipelineFactory.release(this.pipeline),this._releasePipelineShaders(this.pipeline.vs,this.pipeline.fs??null))}needsRedraw(){this._getBindingsUpdateTimestamp()>this._lastDrawTimestamp&&this.setNeedsRedraw("contents of bound textures or buffers updated");let e=this._needsRedraw;return this._needsRedraw=!1,e}setNeedsRedraw(e){this._needsRedraw||=e}getBindingDebugTable(){return this._bindingTable}predraw(e){this._syncDynamicBuffers(),this.updateShaderInputs(e),this.pipeline=this._updatePipeline()}draw(e,r){return r?this._withDrawParameters(e,r,()=>this._draw(e)):this._draw(e)}_withDrawParameters(e,{pipelineParameters:r,renderPassParameters:n},i){let s=this._drawPipelineOverrides,o=n&&e.getParameters();try{return r&&(this._drawPipelineOverrides=s?{...s,...r}:r),n&&e.setParameters(n),i()}finally{this._drawPipelineOverrides=s,o&&e.setParameters(o)}}drawIndirect(e,r,n=0,i){return O(this.device.type==="webgpu"&&(r.usage&le.INDIRECT)!==0),i?this._withDrawParameters(e,i,()=>this._draw(e,r,n)):this._draw(e,r,n)}_draw(e,r,n=0){if(this.indexVector?.length===0)return this._lastDrawTimestamp=this.device.timestamp,this._needsRedraw=!1,!0;if(!this.drawingVectorBatches&&(this.geometryVectorBindings.batchCount!==1||this.attributeVectorBindings.batchCount!==1))return r&&O(this.geometryVectorBindings.batchCount<=1&&this.attributeVectorBindings.batchCount<=1),this.drawVectorGroups(e);if(this._drawBlockedReason&&!this._pipelineNeedsUpdate)return Y.info(hn,`>>> DRAWING ABORTED ${this.id}: ${this._drawBlockedReason}`)(),!1;let i=this._areBindingsLoading();if(i)return Y.info(hn,`>>> DRAWING ABORTED ${this.id}: ${i} not loaded`)(),!1;this._syncAttachmentFormats(e);try{e.pushDebugGroup(`${this}.predraw(${e})`),this.device.type==="webgpu"?(this.updateShaderInputs(),this._syncDynamicBuffers(),this.pipeline=this._updatePipeline()):this.predraw(this.device.commandEncoder)}finally{e.popDebugGroup()}let s,o=this.pipeline.isErrored,a;try{e.pushDebugGroup(`${this}.draw(${e})`),this._logDrawCallStart(),this.pipeline=this._updatePipeline(),o=this.pipeline.isErrored;let c=this._drawPipelineOverrides?{...this._getDrawParameters(),...this._drawPipelineOverrides}:this._getDrawParameters();!o&&this.device.type==="webgpu"&&this._drawPipelineOverrides&&(a=this.pipelineFactory.createRenderPipeline({...this.pipeline.props,parameters:this._getPipelineParameters(c)}));let l=a??this.pipeline;if(l.isErrored)Y.info(hn,`>>> DRAWING ABORTED ${this.id}: ${zp}`)(),s=!1;else{let u=this.vertexArray.getDrawValidationError();if(u)Y.info(hn,`>>> DRAWING ABORTED ${this.id}: ${u}`)(),this._drawBlockedReason=u,s=!1;else{let f=this._getCurrentShaderLayout(),h=this._getBindings(f),d=this._getBindGroups(f,h),{indexBuffer:p}=this.vertexArray,m=p?this.indexCount??(this._vertexCountSet?this.vertexCount:p.byteLength/(p.indexType==="uint32"?4:2)):void 0;e.setPipeline(l),e.setBindings(d,{_bindGroupCacheKeys:this._getBindGroupCacheKeys()}),e.setVertexArray(this.vertexArray),r?(p?e.drawIndexedIndirect(r,n):e.drawIndirect(r,n),s=!0):s=this.isInstanced===!0&&this.instanceCount===0?!0:e.draw({isInstanced:this.isInstanced,vertexCount:this.vertexCount,instanceCount:this.isInstanced?this.instanceCount:void 0,indexCount:m,firstVertex:this.firstVertex,firstIndex:this.firstIndex,transformFeedback:this.transformFeedback||void 0,uniforms:this.props.uniforms,parameters:c,topology:this.topology})}}}finally{e.popDebugGroup(),this._logDrawCallEnd(),a&&this.pipelineFactory.release(a)}return this._logFramebuffer(e),s?(this._lastDrawTimestamp=this.device.timestamp,this._needsRedraw=!1):o?(this._needsRedraw=zp,this._drawBlockedReason=zp):this._drawBlockedReason?this._needsRedraw=this._drawBlockedReason:this._needsRedraw="waiting for resource initialization",s}setGeometry(e){e&&this.setTopology(e.topology),this.setGeometryVectors(e?.attributes??{},e?.bufferLayout),this.setIndexVector(e?.indices??null),e?.vertexCount!==void 0&&this.setVertexCount(e.vertexCount)}setGeometryVectors(e,r){r??=this.getExplicitVectorLayouts(e)??this.getExplicitVectorLayouts(e,this.geometryVectorBindings.sourceLayouts),this.validateVectorLengthPolicy(),this.props.enforceMatchingVectorLengths&&bi(e),this.props.enforceMatchingVectorLengths&&(!this.isInstanced||this.attributeVectorBindings.vertexCount!==void 0)&&bi([...Object.values(e),...Object.values(this.attributeVectorBindings.inputs)]),this.geometryVectorBindings.setInputs(e,r,"vertex",this.props.enforceMatchingVectorLengths),this.claimVectorLayouts(this.geometryVectorBindings),this.syncVectorBindings();let n=this.geometryVectorBindings.rowCount;O(n===void 0||this.attributeVectorBindings.vertexCount===void 0||n===this.attributeVectorBindings.vertexCount),this.props.inferDrawCount==="vertex"&&this.setVertexCount(n??this.attributeVectorBindings.vertexCount??0)}setAttributeVectors(e,r){r??=this.getExplicitVectorLayouts(e)??this.getExplicitVectorLayouts(e,this.attributeVectorBindings.sourceLayouts),this.isInstanced===void 0&&(r?.some(s=>s.stepMode==="instance")||Object.values(e).some(s=>s&&"data"in s&&s.bufferLayout?.stepMode==="instance"))&&(this.isInstanced=!0);let n=!this.isInstanced||Object.entries(e).some(([s,o])=>o&&"data"in o&&(r?.find(a=>a.name===s||a.attributes?.some(c=>c.attribute===s))?.stepMode??o.bufferLayout?.stepMode)==="vertex");this.validateVectorLengthPolicy(),n&&this.props.enforceMatchingVectorLengths&&bi([...Object.values(this.geometryVectorBindings.inputs),...Object.values(e)]),this.attributeVectorBindings.setInputs(e,r,this.isInstanced?"instance":"vertex",this.props.enforceMatchingVectorLengths),this.claimVectorLayouts(this.attributeVectorBindings),this.syncVectorBindings(),this.props.inferDrawCount==="instance"&&this.attributeVectorBindings.instanceCount!==void 0&&this.setInstanceCount(this.attributeVectorBindings.instanceCount);let i=this.attributeVectorBindings.vertexCount;if(i!==void 0&&this.props.inferDrawCount==="vertex"){let s=this.geometryVectorBindings.rowCount;O(s===void 0||s===i),s===void 0&&this.setVertexCount(i)}}setGPUAttributes(e,r){this.setAttributeVectors(e,r)}setIndexVector(e){e&&(O(e.format==="uint8"||e.format==="uint16"||e.format==="uint32"),O(e.data.length<=1),O(e.byteStride===(e.format==="uint32"?4:e.format==="uint16"?2:1))),this.indexVector=e,this.vertexArray&&this.bindIndexVector()}bindIndexVector(){let e=this.indexVector,r=e?.data[0];if(r&&this.indexVector){let n=r.buffer instanceof at?r.buffer.buffer:r.buffer;O(n.indexType===this.indexVector.format&&r.byteOffset%this.indexVector.byteStride===0)}this.indexVector=null,this.setIndexBuffer(r?.buffer??null),this.indexVector=e,this.indexCount=e?.length,this.setDrawOffsets({firstVertex:r?.byteOffset??0,firstIndex:r?r.byteOffset/this.indexVector.byteStride:0})}claimVectorLayouts(e){this.explicitBufferLayout=this.explicitBufferLayout.filter(r=>!e.claimedNames.has(r.name)&&!r.attributes?.some(n=>e.claimedNames.has(n.attribute)))}getExplicitVectorLayouts(e,r=this.explicitBufferLayout){let n=new Set(Object.keys(e)),i=r.filter(s=>n.has(s.name)||s.attributes?.some(o=>n.has(o.attribute)));return i.length?i:void 0}getVectorBufferLayout(){let e=[this.geometryVectorBindings,this.attributeVectorBindings];return[...this.explicitBufferLayout.filter(n=>!e.some(i=>i.claimedNames.has(n.name)||n.attributes?.some(s=>i.claimedNames.has(s.attribute)))),...this.geometryVectorBindings.layouts,...this.attributeVectorBindings.layouts]}syncVectorBindings(){let e=this.getVectorBufferLayout();this.vertexArray?(this.applyBufferLayout(e),this.applyVectorAttributes()):this.bufferLayout=e}applyVectorAttributes(){let e=new Set(this.bufferLayout.map(r=>r.name));for(let r of Object.keys(this.currentAttributes))e.has(r)||delete this.currentAttributes[r];this.setAttributes({...this.currentAttributes,...this.geometryVectorBindings.buffers,...this.attributeVectorBindings.buffers},{byteOffsets:{...this.currentAttributeByteOffsets,...this.geometryVectorBindings.byteOffsets,...this.attributeVectorBindings.byteOffsets},disableWarnings:!0}),this.device.type==="webgl"&&this.setConstantAttributes({...this.geometryVectorBindings.constants,...this.attributeVectorBindings.constants})}setGPUVectors(e,r){let n=bu(this.id,e);O(n.length<=1),Up(this.id,e,this.bufferLayout),n[0]&&this.setGPUData(n[0].data),this.setBatchDrawCount(n[0]?.rowCount??0,r?.count)}drawVectorGroups(e){let r=this.drawingVectorBatches,n=this._vertexCountSet;this.drawingVectorBatches=!0;try{let i=zb(this,this.geometryVectorBindings,this.attributeVectorBindings,()=>this.syncVectorBindings(),()=>t.prototype.draw.call(this,e),this.props.inferDrawCount);return i&&(this._lastDrawTimestamp=this.device.timestamp,this._needsRedraw=!1),i}finally{this._vertexCountSet=n,this.drawingVectorBatches=r}}drawBatches(e,r,n){return n?this._withDrawParameters(e,n,()=>this.drawExplicitBatches(e,r)):this.drawExplicitBatches(e,r)}drawExplicitBatches(e,{vectors:r,onBatch:n}){let i=bu(this.id,r);Up(this.id,r,this.bufferLayout);for(let m of Object.keys(r))O(!r[m]||this.currentAttributes[m]);let s={...this.currentAttributes},o={...this.currentAttributeByteOffsets},a={...this.bindings},c=this.instanceCount,l=this.vertexCount,u=this.isInstanced,f=this._vertexCountSet,h=this.drawingVectorBatches,d=this.device.type==="webgpu"&&i.length?new Fs(this.device,this.shaderInputs.modules):void 0;if(d&&this._uniformStore.uniformBuffers.size){this.batchUniformBuffer??=new mu(this.device,{owner:this});let m=0;for(let g of this._uniformStore.uniformBuffers.keys())m+=this.batchUniformBuffer.getAlignedByteLength(d.getUniformBufferData(g).byteLength);this.batchUniformBuffer.prepare(m*i.length)}this.drawingVectorBatches=!0;let p=!0;try{for(let m of i){this.setGPUData(m.data),this.setBatchDrawCount(m.rowCount),n?.(m);let g={};try{if(d){d.setUniforms(this.shaderInputs.getUniformValues());for(let[b,v]of this._uniformStore.uniformBuffers){let y=`${b}Uniforms`;this.bindings[y]===v&&(g[y]=v,this.applyBindings({[y]:this.batchUniformBuffer.write(d.getUniformBufferData(b))}))}}p=t.prototype.draw.call(this,e)&&p}finally{this.applyBindings(g)}}}finally{d?.destroy(),this.setAttributes(s,{byteOffsets:o});for(let m of Object.keys(this.bindings))m in a||delete this.bindings[m];this.applyBindings(a),this.setInstanceCount(c),this.setVertexCount(l),this.isInstanced=u,this._vertexCountSet=f,this.drawingVectorBatches=h}return p}setGPUData(e){this.setAttributes(Object.fromEntries(Object.entries(e).map(([r,n])=>[r,n.buffer])),{byteOffsets:Object.fromEntries(Object.entries(e).map(([r,n])=>{let i=this.bufferLayout.find(o=>o.name===r),s=n.byteOffset-(i?.attributes?.[0]?.byteOffset??0);return O(s>=0),[r,s]}))})}validateVectorLengthPolicy(){O(this.props.enforceMatchingVectorLengths!==!1||this.props.inferDrawCount==="no")}setBatchDrawCount(e,r=this.props.inferDrawCount==="no"?"none":this.props.inferDrawCount){r==="instance"?this.setInstanceCount(e):r==="vertex"&&this.setVertexCount(e)}setTopology(e){e!==this.topology&&(this.topology=e,this._setPipelineNeedsUpdate("topology"))}setBufferLayout(e){this.explicitBufferLayout=e;let r=this.geometryVectorBindings,n=this.attributeVectorBindings,i=this.getExplicitVectorLayouts(r.inputs)??r.sourceLayouts,s=this.getExplicitVectorLayouts(n.inputs)??n.sourceLayouts;r.setInputs(r.inputs,i,"vertex",this.props.enforceMatchingVectorLengths),n.setInputs(n.inputs,s,this.isInstanced?"instance":"vertex",this.props.enforceMatchingVectorLengths),this.props.enforceMatchingVectorLengths&&(!this.isInstanced||n.vertexCount!==void 0)&&bi([...Object.values(r.inputs),...Object.values(n.inputs)]),this.claimVectorLayouts(r),this.claimVectorLayouts(n),this.applyBufferLayout(this.getVectorBufferLayout())}applyBufferLayout(e){if(e=Ap(this.pipeline.shaderLayout,e),eo(e,this.bufferLayout,-1))return;this.bufferLayout=e,this._setPipelineNeedsUpdate("bufferLayout"),this.pipeline=this._updatePipeline();let r=this.vertexArray;this.vertexArray=this.adopt(this.device.createVertexArray({shaderLayout:this.pipeline.shaderLayout,bufferLayout:this.pipeline.bufferLayout})),this.destroyResourceIfOwned(r),this._dynamicAttributeBufferSources={},this.applyVectorAttributes(),this.indexBuffer&&this.vertexArray.setIndexBuffer(this.indexBuffer)}setParameters(e){eo(e,this.parameters,2)||(this.parameters=e,this.device.type==="webgl"?this.setNeedsRedraw("parameters"):this._setPipelineNeedsUpdate("parameters"))}setInstanceCount(e){this.instanceCount=e,this.isInstanced===void 0&&e>0&&(this.isInstanced=!0),this.setNeedsRedraw("instanceCount")}setVertexCount(e){this.vertexCount=e,this._vertexCountSet=!0,this.setNeedsRedraw("vertexCount")}setIndexCount(e){this.indexCount=e,this.setNeedsRedraw("indexCount")}setDrawOffsets({firstVertex:e,firstIndex:r}){this.firstVertex=e,this.firstIndex=r,this.setNeedsRedraw("drawOffsets")}setShaderInputs(e){let r=new Fs(this.device,e.modules,{owner:this}),n={};try{for(let[s,o]of Object.entries(e.modules))Ca(o)&&this._usesManagedUniformBuffer(s)&&(n[`${s}Uniforms`]=r.getManagedUniformBuffer(s))}catch(s){throw r.destroy(),s}let i=this._uniformStore;if(i?.owner===this){let s=new Set(Array.from(i.uniformBuffers.values()).filter(o=>o.owner===i));for(let[o,a]of Object.entries(this.bindings)){let c=Nn(a)?a.buffer:a;c instanceof le&&s.has(c)&&delete this.bindings[o]}}this.shaderInputs=e,this._uniformStore=r,Object.assign(this.bindings,n),i&&this.destroyResourceIfOwned(i),this.setNeedsRedraw("shaderInputs")}updateShaderInputs(e){this._uniformStore.setUniforms(this.shaderInputs.getUniformValues(),e),this.applyBindings(this._getShaderInputBindings()),this.setNeedsRedraw("shaderInputs")}_getShaderInputBindings(){return this.shaderInputs.getBindingValues()}setBindings(e){this.applyBindings(e)}applyBindings(e){Object.assign(this.bindings,e),this.setNeedsRedraw("bindings")}setTransformFeedback(e){this.transformFeedback=e,this.setNeedsRedraw("transformFeedback")}setIndexBuffer(e){this.indexVector&&(this.indexCount=void 0,this.firstVertex=0,this.firstIndex=0),this.indexVector=null;let r=e instanceof at?e.buffer:e;this.indexBuffer=r,this._dynamicIndexBufferSource=e instanceof at?{source:e,generation:e.generation}:null,this.vertexArray.setIndexBuffer(r),this.setNeedsRedraw("indexBuffer")}setAttributes(e,r){Object.assign(this.currentAttributes,e);for(let s of Object.keys(e))this.currentAttributeByteOffsets[s]=r?.byteOffsets?.[s]??0;this._drawBlockedReason=!1;let n=r?.disableWarnings??this.props.disableWarnings;e.indices&&Y.warn(`Model:${this.id} setAttributes() - indexBuffer should be set using setIndexBuffer()`)(),this.bufferLayout=Ap(this.pipeline.shaderLayout,this.bufferLayout);let i=new gu(this.bufferLayout);for(let[s,o]of Object.entries(e)){let a=o instanceof at?o.buffer:o,c=i.getBufferLayout(s);if(!c){n||Y.warn(`Model(${this.id}): Missing layout for buffer "${s}".`)();continue}let l=i.getAttributeNamesForBuffer(c),u=!1;for(let f of l){let h=this._attributeInfos[f];if(h){let d=this.device.type==="webgpu"?this.vertexArray.getBufferSlot(h.bufferName):h.location;if(d===null){n||Y.warn(`Model(${this.id}): Missing vertex array slot for buffer "${h.bufferName}".`)();continue}let p=r?.byteOffsets?.[s]??0;this.vertexArray.setBuffer(d,a,p),o instanceof at?this._dynamicAttributeBufferSources[d]={source:o,generation:o.generation,byteOffset:p}:delete this._dynamicAttributeBufferSources[d],u=!0}}!u&&!n&&Y.warn(`Model(${this.id}): Ignoring buffer "${a.id}" for unknown attribute "${s}"`)()}this.setNeedsRedraw("attributes")}setConstantAttributes(e,r){for(let[n,i]of Object.entries(e)){let s=this._attributeInfos[n];s?this.vertexArray.setConstantWebGL(s.location,i):(r?.disableWarnings??this.props.disableWarnings)||Y.warn(`Model "${this.id}: Ignoring constant supplied for unknown attribute "${n}"`)()}this.setNeedsRedraw("constants")}_areBindingsLoading(){for(let e of Object.values(this.bindings))if(Gr(e)&&!e.isReady)return e.id;return!1}_getBindings(e=this._getCurrentShaderLayout()){let r={};for(let[n,i]of Object.entries(this.bindings)){let s=BT(n,i,e);s&&(r[n]=s)}return r}_getBindGroups(e=this._getCurrentShaderLayout(),r=this._getBindings(e)){return e.bindings.length?Zh(e,r):{0:r}}_getBindGroupCacheKeys(){return{}}_getBindingsUpdateTimestamp(){let e=0;this._dynamicIndexBufferSource&&(e=Math.max(e,this._dynamicIndexBufferSource.source.updateTimestamp));for(let r of Object.values(this._dynamicAttributeBufferSources))e=Math.max(e,r.source.updateTimestamp);for(let r of Object.values(this.bindings))r instanceof Ui?e=Math.max(e,r.texture.updateTimestamp):r instanceof le||r instanceof Re||r instanceof Jo||r instanceof at?e=Math.max(e,r.updateTimestamp):Gr(r)?e=r.isReady?Math.max(e,r.updateTimestamp):1/0:Nn(r)&&(e=Math.max(e,(r.buffer instanceof at,r.buffer.updateTimestamp)));return e}_setPipelineNeedsUpdate(e){this._pipelineNeedsUpdate||=e,this._drawBlockedReason=!1,this.setNeedsRedraw(e)}_getDrawParameters(){return this.parameters}_updatePipeline(){let e=this._preparePipelineUpdate();if(e){let r;try{r=this.pipelineFactory.createRenderPipeline(e.props)}catch(n){throw this._releasePipelineShaders(e.vertexShader,e.fragmentShader),this._pipelineNeedsUpdate="pipeline creation failed",n}this._finishPipelineUpdate(r,e.request)}return this.pipeline}async _updatePipelineAsync(){let e=this._preparePipelineUpdate();if(e){let r;try{r=await this.pipelineFactory.createRenderPipelineAsync(e.props)}catch(n){if(this._releasePipelineShaders(e.vertexShader,e.fragmentShader),!this.destroyed&&e.request<this._installedPipelineRequest)return this.pipeline;throw this._pipelineNeedsUpdate="asynchronous pipeline creation failed",n}if(this.destroyed)throw this.pipelineFactory.release(r),this._releasePipelineShaders(e.vertexShader,e.fragmentShader),new Error("Model destroyed during pipeline initialization");if(e.request<this._installedPipelineRequest)return this.pipelineFactory.release(r),this._releasePipelineShaders(e.vertexShader,e.fragmentShader),this.pipeline;this._finishPipelineUpdate(r,e.request)}return this.pipeline}_getPipelineParameters(e=this._getDrawParameters()){let r=this._depthStencilAttachmentFormat;if(r===!1){let{clearDepth:i,depthBias:s,depthBiasClamp:o,depthBiasSlopeScale:a,depthCompare:c,depthFormat:l,depthWriteEnabled:u,stencilBack:f,stencilCompare:h,stencilDepthFailOperation:d,stencilFailOperation:p,stencilFront:m,stencilPassOperation:g,stencilReadMask:b,stencilWriteMask:v,...y}=e;return y}let n=r&&e.depthFormat&&r!==e.depthFormat;if(this.device.type==="webgpu"&&!this.topology.startsWith("triangle")&&("depthBias"in e||"depthBiasSlopeScale"in e||"depthBiasClamp"in e)){let{depthBias:i,depthBiasSlopeScale:s,depthBiasClamp:o,...a}=e;return n&&(a.depthFormat=r),a}return n?{...e,depthFormat:r}:e}_preparePipelineUpdate(){if(!this._pipelineNeedsUpdate)return null;let e=++this._pipelineRequest;this.pipeline&&Y.log(1,`GPUVectorModel ${this.id}: Recreating pipeline because "${this._pipelineNeedsUpdate}".`)(),this._pipelineNeedsUpdate=!1;let r=null,n=null;try{r=this.shaderFactory.createShader({id:`${this.id}-vertex`,stage:"vertex",source:this.source||this.vs,debugShaders:this.props.debugShaders}),this.source?n=r:this.fs&&(n=this.shaderFactory.createShader({id:`${this.id}-fragment`,stage:"fragment",source:this.fs,debugShaders:this.props.debugShaders}))}catch(i){throw this._releasePipelineShaders(r,n),this._pipelineNeedsUpdate="shader creation failed",i}return{request:e,props:{...this.props,bindings:void 0,bufferLayout:this.bufferLayout,colorAttachmentFormats:this._colorAttachmentFormats,depthStencilAttachmentFormat:this._depthStencilAttachmentFormat===!1?void 0:this._depthStencilAttachmentFormat??this.props.depthStencilAttachmentFormat,topology:this.topology,parameters:this._getPipelineParameters(),bindGroups:void 0,vs:r,fs:n},vertexShader:r,fragmentShader:n}}_finishPipelineUpdate(e,r){let n=this.pipeline;this.pipeline=e,this._installedPipelineRequest=r,n&&(this.pipelineFactory.release(n),this._releasePipelineShaders(n.vs,n.fs??null)),this._attributeInfos=Qh(e.shaderLayout,this.bufferLayout)}_releasePipelineShaders(e,r){e&&this.shaderFactory.release(e),r&&r!==e&&this.shaderFactory.release(r)}_lastLogTime=0;_logOpen=!1;_logDrawCallStart(){let e=Y.level>3?0:CT;Y.level<2||Date.now()-this._lastLogTime<e||(this._lastLogTime=Date.now(),this._logOpen=!0,Y.group(hn,`>>> DRAWING MODEL ${this.id}`,{collapsed:Y.level<=2})())}_logDrawCallEnd(){if(this._logOpen){let e=Ab(this.pipeline.shaderLayout,this.id);Y.table(hn,e)();let r=this.shaderInputs.getDebugTable();Y.table(hn,r)();let n=this._getAttributeDebugTable();Y.table(hn,this._attributeInfos)(),Y.table(hn,n)(),Y.groupEnd(hn)(),this._logOpen=!1}}_drawCount=0;_logFramebuffer(e){let r=this.device.props.debugFramebuffers;if(this._drawCount++,!r)return;let n=e.props.framebuffer;Cb(e,n,{id:n?.id||`${this.id}-framebuffer`,minimap:!0})}_getAttributeDebugTable(){let e={};for(let[r,n]of Object.entries(this._attributeInfos)){let i=this.vertexArray.attributes[n.location];e[n.location]={name:r,type:n.shaderType,values:i?this._getBufferOrConstantValues(i,n.bufferDataType):"null"}}if(this.vertexArray.indexBuffer){let{indexBuffer:r}=this.vertexArray,n=r.indexType==="uint32"?new Uint32Array(r.debugData):new Uint16Array(r.debugData);e.indices={name:"indices",type:r.indexType,values:n.toString()}}return e}_getBufferOrConstantValues(e,r){let n=Hh.getTypedArrayConstructor(r);return(e instanceof le?new n(e.debugData):e).toString()}_getCurrentShaderLayout(){return this.pipeline?.shaderLayout||this.props.shaderLayout||{bindings:[]}}_syncDynamicBuffers(){if(this._dynamicIndexBufferSource&&this._dynamicIndexBufferSource.generation!==this._dynamicIndexBufferSource.source.generation){let e=this._dynamicIndexBufferSource.source.buffer;this.indexBuffer=e,this.vertexArray.setIndexBuffer(e),this._dynamicIndexBufferSource.generation=this._dynamicIndexBufferSource.source.generation,this.setNeedsRedraw("dynamic index buffer")}for(let[e,r]of Object.entries(this._dynamicAttributeBufferSources))r.generation!==r.source.generation&&(this.vertexArray.setBuffer(Number(e),r.source.buffer,r.byteOffset),r.generation=r.source.generation,this.setNeedsRedraw("dynamic attribute buffer"))}_syncAttachmentFormats(e){if(this.device.type!=="webgpu")return;let r=e.framebuffer||e.props.framebuffer,n=e.props,i=n.colorAttachmentFormats??r?.colorAttachments?.map(a=>FT(a?.texture?.format)),s=r?.depthStencilAttachment,o=n.depthStencilAttachmentFormat??(r?s?NT(s.props?.format??s.texture?.format):!1:void 0);(!eo(this._colorAttachmentFormats,i,1)||this._depthStencilAttachmentFormat!==o)&&(this._colorAttachmentFormats=i,this._depthStencilAttachmentFormat=o,this._setPipelineNeedsUpdate("attachment formats"))}};function jp(t,e){return t.shaderLanguage!==void 0&&t.shaderLanguage!==e?!1:e==="glsl"?"assembleGLSLShaderPair"in t&&typeof t.assembleGLSLShaderPair=="function":"assembleWGSLShader"in t&&typeof t.assembleWGSLShader=="function"}function RT(t,e){return!t||Object.keys(e).length===0?t:{...t,attributes:t.attributes.map(r=>{let n=r.name.startsWith("_luma_")?r.name.slice(6):null;return n&&e[n]?{...r,name:n}:r})}}function BT(t,e,r){if(Gr(e)){let n=Fa(r,t,{fallbackGroup:0});return n?e.resolveTextureBinding(n):null}return e instanceof at?e.buffer:Nn(e)?La(e):e}function FT(t){return t&&!$b(t)?t:null}function NT(t){return t&&$b(t)?t:void 0}function $b(t){return LT.includes(t)}var Yi=class extends He{id;userData={};topology;bufferLayout=[];vertexCount;indices;attributes;constructor(e,r=[...Object.values(e.attributes),...e.indices?[e.indices]:[]]){if(super(),this.id=e.id||hi("geometry"),this.topology=e.topology,this.indices=e.indices||null,this.attributes=e.attributes,this.vertexCount=e.vertexCount,this.bufferLayout=e.bufferLayout||[],this.indices&&!(this.indices.usage&le.INDEX))throw new Error("Index buffer must have INDEX usage");try{for(let n of r)this.adopt(n);e.owner!==void 0&&this.transferOwnershipTo(e.owner)}catch(n){for(let i of this.ownedResources)i.transferOwnershipTo(void 0);throw n}}getVertexCount(){return this.vertexCount}getAttributes(){return this.attributes}getIndexes(){return this.indices||null}_calculateVertexCount(e){return e.byteLength/12}};function Oa(t,e,r){if(e instanceof Yi)return e;let n=pa(e),i=DT(t,n),s={};try{let o=PT(t,n);return s=o.attributes,new Yi({owner:r?.owner,topology:n.topology||"triangle-list",bufferLayout:o.bufferLayout,vertexCount:n.vertexCount,indices:i,attributes:s})}catch(o){i?.destroy();for(let a of Object.values(s))a.destroy();throw o}}function DT(t,e){if(!e.indices)return;let r=e.indices.value;return t.createBuffer({usage:le.INDEX,data:r})}function PT(t,e){let r={};try{for(let[n,i]of Object.entries(e.attributes)){let s=e.bufferLayout?.find(o=>o.name===n)?.name||zi(n);i&&(r[s]=t.createBuffer({data:i.value,id:`${n}-buffer`}))}return{attributes:r,bufferLayout:e.bufferLayout||Jd(e.attributes),vertexCount:e.vertexCount}}catch(n){for(let i of Object.values(r))i.destroy();throw n}}var jt=class extends He{attributes;indices;topology;vertexCount;bufferLayout;constructor(e){super(e),this.attributes=e.attributes,this.indices=e.indices??null,this.topology=e.topology??"triangle-list",this.vertexCount=e.vertexCount,this.bufferLayout=e.bufferLayout}};function Hp(t,e){let r={};for(let[a,c]of Object.entries(t.attributes)){let l=t.bufferLayout.find(d=>d.name===a),u=l?.format,f=l?.byteStride??(u?xr.getVertexFormatInfo(u).byteLength:0),h=t.indices&&f?Math.floor(c.byteLength/f):t.vertexCount;r[a]={name:a,format:u,length:h,byteStride:f,rowByteLength:f,bufferLayout:l,data:[{buffer:c,byteOffset:0,length:h,format:u,byteStride:f,rowByteLength:f}]}}if(t.indices){let a=Math.min(...Object.values(r).map(c=>c.length));for(let[c,l]of Object.entries(r))r[c]={...l,length:a,data:l.data.map(u=>({...u,length:a}))}}let n=t.indices,i=n?.indexType==="uint32"?4:n?.indexType==="uint8"?1:2,s=n?n.byteLength/i:0,o=n?{name:"indices",format:n.indexType,length:s,byteStride:i,rowByteLength:i,data:[{buffer:n,byteOffset:0,length:s,format:n.indexType,byteStride:i,rowByteLength:i}]}:null;return new jt({owner:e?.owner,attributes:r,indices:o,topology:t.topology,vertexCount:t.vertexCount,bufferLayout:t.bufferLayout})}var xe=class extends to{static defaultProps={...to.defaultProps,material:void 0};get sourceGeometry(){return this.sourceGeometryValue}constructor(e,r){let n=r.geometry===void 0?new.target.defaultProps.geometry:r.geometry;Wb(n);let i=n&&!(n instanceof jt)?Oa(e,n):null;try{let o=i?Hp(i):n;super(e,{...r,geometry:o instanceof jt?o:null})}catch(o){throw i&&i.owner===void 0&&i.destroy(),o}let s=i??(n instanceof jt?n:null);s&&this.adopt(s),this._gpuGeometry=i,this.sourceGeometryValue=r.sourceGeometry??n,i&&this.setIndexCount(this.props.indexCount);try{r.bindings&&this.adoptTextureBindings(r.bindings)}catch(o){throw super.destroy(),o}}adoptTextureBindings(e){let r=[];try{for(let n of Object.values(e)){if(!(n instanceof Re))continue;let i=n.owner;this.adopt(n),i===void 0&&r.push(n)}}catch(n){for(let i of r)i.transferOwnershipTo(void 0);throw n}}_initializeProps(e){this.material=e.material||null,this._gpuGeometry=null,this.sourceGeometryValue=null,e.geometry&&super.setGeometry(e.geometry),super._initializeProps({...e,geometry:null})}_initializeAttributes(){super._initializeAttributes(),this._gpuGeometry&&super.setIndexCount(this.indexCountOverride)}onBeforeDestroy(){try{super.onBeforeDestroy()}finally{this._gpuGeometry=null,this.sourceGeometryValue=null}}setGeometry(e){Wb(e);let r=this.getOwnedGeometry(this._gpuGeometry??this.props.geometry),n=e&&!(e instanceof jt)?Oa(this.device,e):null,i=n?Hp(n):e;try{super.setGeometry(i instanceof jt?i:null)}catch(o){throw n&&n.owner===void 0&&n!==e&&n.destroy(),o}let s=n??(e instanceof jt?e:null);s&&this.adopt(s),this._gpuGeometry=n,this.props.geometry=i instanceof jt?i:null,r&&r!==this.getOwnedGeometry(s)&&r.destroy(),e instanceof jt||super.setIndexCount(this.indexCountOverride),this.sourceGeometryValue=e}getOwnedGeometry(e){for(let r=e;r;r=r.owner)if(r.owner===this)return r}setIndexCount(e){this.indexCountOverride=e,super.setIndexCount(e)}setMaterial(e){this.material=e,this.setNeedsRedraw("material")}_usesManagedUniformBuffer(e){return!this.material?.ownsModule(e)}updateShaderInputs(e){super.updateShaderInputs(e),this.material?.updateShaderInputs(e)}_getShaderInputBindings(){let e=super._getShaderInputBindings(),r=this.material;return r?Object.fromEntries(Object.entries(e).filter(([n])=>!r.ownsBinding(n))):e}_areBindingsLoading(){let e=super._areBindingsLoading();if(e)return e;for(let r of Object.values(this.material?.bindings||{}))if(Gr(r)&&!r.isReady)return r.id;return!1}_getBindGroups(e=this._getCurrentShaderLayout(),r=this._getBindings(e)){let n=super._getBindGroups(e,r);for(let[i,s]of Object.entries(this.material?.getBindingsByGroup(e)||{})){let o=Number(i);n[o]={...n[o]||{},...s}}return n}_getBindGroupCacheKeys(){let e=this.material?.getBindGroupCacheKey(3);return e?{3:e}:{}}_getBindingsUpdateTimestamp(){return Math.max(super._getBindingsUpdateTimestamp(),this.material?.getBindingsUpdateTimestamp()||0)}};function Wb(t){(t instanceof jt||t instanceof Yi)&&O(!t.destroyed)}var ro=class extends ua{mixer;activeClip;onUpdate;previousTimeSeconds;constructor(e,r,n={}){if(super(e),this.mixer=r,this.onUpdate=n.onUpdate,this.activeClip=e[0]?.name,n.autoplay===!1)for(let i of e)i.playing=!1,i.action.stop();else n.autoplay==="first"&&this.activeClip&&this.selectClip(this.activeClip)}setUpdateHandler(e){return this.onUpdate=e,this}setTime(e){let r=e/1e3,n=this.previousTimeSeconds===void 0?0:r-this.previousTimeSeconds;this.previousTimeSeconds=r;let i=n*this.mixer.timeScale;this.clips.forEach(s=>{if(!s.playing){s.action.stop();return}if(s.action.paused)return;s.action.resume();let o=Math.max(0,r-s.startTime)*s.speed;s.action.setTime(o-i*s.action.timeScale)}),this.mixer.update(n),this.onUpdate?.()}update(e){this.mixer.update(e),this.onUpdate?.()}selectClip(e,r={}){let n=this.clips.find(o=>o.name===e);if(!n)throw new Error(`Unknown animation clip: ${e}`);let i=this.clips.find(o=>o.name===this.activeClip),s=r.crossFadeDuration||0;for(let o of this.clips)o!==n&&!(s>0&&o===i)&&(o.playing=!1,o.action.stop());return n.playing=!0,s>0&&i&&i!==n?(i.playing=!0,i.action.crossFadeTo(n.action,s)):n.action.reset().setEffectiveWeight(1).play(),this.activeClip=e,n}},no=class extends la{clip;mixer;action;constructor(e,r=new un){super({name:e.name}),this.clip=e,this.mixer=r,this.action=r.clipAction(e).play()}applyTime(e){this.action.setTime(e),this.mixer.update(0)}};function zr(t){let e=new ar().set(1,0,0,0,1,0,t.offset[0],t.offset[1],1),r=new ar().set(Math.cos(t.rotation),-Math.sin(t.rotation),0,Math.sin(t.rotation),Math.cos(t.rotation),0,0,0,1),n=new ar().set(t.scale[0],0,0,0,t.scale[1],0,0,0,1);return Array.from(e.multiplyRight(r).multiplyRight(n))}function vu(t,e,r){return{id:r,getValue:()=>OT(t[0],e),setValue:n=>{for(let i of t)UT(i,e,n)}}}function _u(t,e,r=new Map,n){return{id:n,setValue:i=>{for(let s of t)GT(s,e,i,r)}}}function xu(t,e,r={}){return{id:r.id,getValue:()=>{let n=t[e];return Array.isArray(n)?r.component===void 0?[...n]:[n[r.component]]:typeof n=="number"?[n]:[]},setValue:n=>{if(r.component!==void 0){let i=[...t[e]||[1,1,1]];i[r.component]=n[0],t[e]=i}else t[e]=n.length===1?n[0]:[...n];r.onChange?.()}}}function OT(t,e){let n=t.shaderInputs.getUniformValues().pbrMaterial?.[e.property];return Array.isArray(n)?e.component===void 0?[...n]:[n[e.component]]:typeof n=="number"?[n]:[]}function UT(t,e,r){let n=e.component!==void 0?{[e.property]:kT(VT(t,e.property),e.component,r[0])}:{[e.property]:r.length===1?r[0]:r};t.setProps({pbrMaterial:n})}function VT(t,e){let n=t.shaderInputs.getUniformValues().pbrMaterial?.[e];return Array.isArray(n)?[...n]:[]}function kT(t,e,r){let n=[...t];return n[e]=r,n}function GT(t,e,r,n){let i=zT(n,t,e);switch(e.path){case"offset":e.component!==void 0?i.offset[e.component]=r[0]:i.offset=[r[0],r[1]];break;case"rotation":i.rotation=r[0];break;case"scale":e.component!==void 0?i.scale[e.component]=r[0]:i.scale=[r[0],r[1]];break}t.setProps({pbrMaterial:{[e.uniform]:zr(i)}})}function zT(t,e,r){let n=t.get(e)||{},i=n[r.textureSlot];return i||(i={offset:[...r.baseTransform.offset],rotation:r.baseTransform.rotation,scale:[...r.baseTransform.scale]},n[r.textureSlot]=i,t.set(e,n)),i}function Su(t,e){let r=()=>{let i=t.get(e);if(!i||!i.every(s=>typeof s=="number"||typeof s=="boolean"))throw new Error("Missing numeric animation property");return i},n=typeof r()[0]=="boolean";return{id:e,getValue:()=>r().map(Number),setValue:i=>{if(!t.set(e,n?[i[0]!==0]:[...i]))throw new Error("Animation property is not writable")}}}var io=class{entries=new Map;set(e,r,n){let i=this.entries.get(e);i||(i=new Map,this.entries.set(e,i)),i.set(r,n)}get(e,r=0){return this.entries.get(e)?.get(r)}};var so=class{bindings;gpuDriven=new Set;scenes;constructor(e){this.scenes=e.scenes,this.bindings=e.bindings,this.update()}update(){if(this.gpuDriven.size===this.bindings.length)return;let e=new Map;for(let r of this.scenes)r.preorderTraversal((n,{worldMatrix:i})=>{n instanceof Ee&&e.set(n,new z(i))});for(let r of this.bindings)if(!this.gpuDriven.has(r)){ma({joints:r.joints,meshNode:r.node,worldMatrices:e,inverseBindMatrices:r.inverseBindMatrices,target:r.jointMatrices}),r.skinJointMatrices&&(r.skinJointMatrices instanceof le?r.skinJointMatrices.write(r.jointMatrices):r.skinJointMatrices.writeData(r.jointMatrices,{width:r.joints.length*4,height:1}));for(let n of r.models)n.model.shaderInputs.setProps({skin:r.skinJointMatrices?{jointMatrices:[],skinJointMatrices:r.skinJointMatrices}:{jointMatrices:r.jointMatrices}})}}claimGPUPalette(e){if(!this.bindings.includes(e)||!(e.skinJointMatrices instanceof le))throw new Error("GPU skinning requires an owned storage palette");if(this.gpuDriven.has(e))throw new Error("Skin palette already has a GPU producer");this.gpuDriven.add(e);let r=!1;return()=>{r||(r=!0,this.gpuDriven.delete(e))}}getBinding(e){return this.bindings.find(r=>r.node===e)}destroy(){for(let e of this.bindings)e.skinJointMatrices?.destroy()}};function wu(t,e,r){if(t.type==="webgpu")return t.createBuffer({id:`${e}-skin-joint-matrices`,byteLength:r.byteLength,usage:le.STORAGE|le.COPY_DST});let n=r.length/4;if(n>t.limits.maxTextureDimension2D)throw new Error("Skin palette exceeds the device texture width limit");return t.createTexture({id:`${e}-skin-joint-matrices`,format:"rgba32float",width:n,height:1,usage:Re.SAMPLE|Re.COPY_DST,sampler:{minFilter:"nearest",magFilter:"nearest",mipmapFilter:"nearest"}})}var oo=class{variants;names;activeVariant=null;bindings;constructor(e){this.variants=e.variants,this.names=this.variants.map(r=>r.name),this.bindings=e.bindings}selectVariant(e){let r=this.variants.find(n=>n.name===e);if(!r)throw new Error(`Unknown material variant: ${e}`);for(let{modelNode:n,...i}of this.bindings){let s=i.mappings.get(r.index);n.model.setMaterial(s?.material||i.defaultMaterial),n.model.setParameters(s?.parameters||i.defaultParameters)}this.activeVariant=e}resetVariant(){for(let{modelNode:e,...r}of this.bindings)e.model.setMaterial(r.defaultMaterial),e.model.setParameters(r.defaultParameters);this.activeVariant=null}};var Zi=class{scenes;bindings=new Map;cameraDepths=new Map;constructor(e){this.scenes=e.scenes;for(let r of e.bindings){let{definition:n}=r,i=new _e(n.viewDirection||[0,0,1]),s=new _e(n.up||[0,1,0]);O(i.magnitude()>0&&s.magnitude()>0),O(new _e(i).normalize().cross(new _e(s).normalize()).magnitude()>1e-6),this.bindings.set(r.node,r)}}getDrawEntries(e){let{sceneIndex:r=0,cameraId:n="default"}=e,i=this.scenes[r];O(i);let s=new z(e.viewMatrix),o=new z(s).invert(),a=new _e(o.getTranslation()),c=new _e(1,0,0).transformAsVector(o).normalize(),l=new _e(0,1,0).transformAsVector(o).normalize(),u=this.cameraDepths.get(n);u||(u=new Map,this.cameraDepths.set(n,u));let f=new Set,h=[],d=(p,m,g,b=0)=>{if(!p.display)return;let v=new z(m).multiplyRight(p.matrix),y=this.bindings.get(p),x=g||!!y?.definition.overlay;if(y?.definition.overlay&&(b=new _e(v.getTranslation()).distance(a)),y){f.add(p);let _=new _e(v.getTranslation()),w=new _e(a).subtract(_);w.magnitude()<1e-8&&w.copy([o[8],o[9],o[10]]),y.definition.rotationAxis==="y"&&(w[1]=0,w.magnitude()<1e-8&&w.copy([0,0,1])),w.normalize();let E=y.definition.rotationAxis==="y"?new _e(0,1,0):new _e(w).cross(c);E.magnitude()<1e-8&&(E=new _e(l).subtract(new _e(w).scale(l.dot(w)))),E.normalize();let L=Kb(w,E),R=y.matrixAuthored?new _e(p.matrix.getScale()):new _e(p.scale);y.matrixAuthored&&p.matrix.determinant()<0&&(R[0]=-R[0]);let N=new _e(y.definition.viewDirection||[0,0,1]).multiply(R),P=new _e(y.definition.up||[0,1,0]).multiply(R),F=N.magnitude()>1e-8&&P.magnitude()>1e-8&&new _e(N).normalize().cross(new _e(P).normalize()).magnitude()>1e-8,k=Kb(F?N:new _e(y.definition.viewDirection||[0,0,1]),F?P:new _e(y.definition.up||[0,1,0]));if(y.definition.scaleWithDistance){let U=Math.abs(new _e(_).transformAsPoint(s)[2]);!u.has(p)&&U>1e-8&&u.set(p,U);let I=u.get(p);I!==void 0&&R.scale(U/I)}v=new z().translate(_).multiplyRight(L).multiplyRight(k.transpose()).scale(R)}if(p instanceof Ee)for(let _ of p.children)d(_,v,x,b);else h.push({node:p,modelMatrix:v,overlay:x,distance:b,depth:-new _e(v.getTranslation()).transformAsPoint(s)[2]})};d(i,new z,!1);for(let p of u.keys())f.has(p)||u.delete(p);return h.sort((p,m)=>Number(p.overlay)-Number(m.overlay)||(p.overlay?m.distance-p.distance||m.depth-p.depth:0)),h}resetCamera(e="default"){this.cameraDepths.delete(e)}destroy(){this.bindings.clear(),this.cameraDepths.clear()}};function Kb(t,e){t=new _e(t).normalize();let r=new _e(e).cross(t).normalize();return e=new _e(t).cross(r).normalize(),new z([r[0],r[1],r[2],0,e[0],e[1],e[2],0,t[0],t[1],t[2],0,0,0,0,1])}var Ua=class{bindings;useByteColors;lights=[];constructor(e,r=!0){this.bindings=e,this.useByteColors=r,this.update()}update(){this.lights.length=0,this.collectLights(this.lights)}getSceneLights(e){let r=[];return e.display&&this.collectLights(r,e),r}collectLights(e,r){for(let{path:n,definition:i}of this.bindings){let s=r?n.findIndex(l=>r.children.includes(l)):0;if(s<0||s>=n.length)continue;let o=s===0?n:n.slice(s);if(o.some(l=>!l.display))continue;let a=r?new z(r.matrix):new z;for(let l of o)a.multiplyRight(l.matrix);let c=jT(i,a,this.useByteColors);c&&e.push(c)}}};function jT(t,e,r){let n=HT(t.color||[1,1,1],r),i=t.intensity??1;switch(t.type){case"directional":return WT(e,n,i);case"point":return $T(e,n,i,t.range);case"spot":return qT(e,n,i,t.range,t.spot);default:return}}function HT(t,e){return e?t.map(r=>r*255):gi(t,!1)}function $T(t,e,r,n){return{type:"point",position:Yb(t),color:e,intensity:r,attenuation:Xb(n)}}function WT(t,e,r){return{type:"directional",direction:Zb(t),color:e,intensity:r}}function qT(t,e,r,n,i={}){let s=Yb(t),o=Zb(t);return{type:"spot",position:s,direction:o,color:e,intensity:r,attenuation:Xb(n),innerConeAngle:i.innerConeAngle??0,outerConeAngle:i.outerConeAngle??Math.PI/4}}function Xb(t){return t!==void 0&&t>0?[1,0,1/(t*t)]:[1e-6,0,1]}function Yb(t){return t.transformAsPoint([0,0,0])}function Zb(t){return t.transformAsVector([0,0,-1])}function Mu(t){if(!t.every(Number.isFinite)||Math.abs(t[3])+Math.abs(t[7])+Math.abs(t[11])>1e-7||Math.abs(t[15]-1)>1e-7)throw new Error("Expected an affine transform");let e=[Math.hypot(t[0],t[1],t[2]),Math.hypot(t[4],t[5],t[6]),Math.hypot(t[8],t[9],t[10])];if(e.every(i=>i===0))return{position:[t[12],t[13],t[14]],rotation:[0,0,0,1],scale:e};if(e.some(i=>i<1e-10))throw new Error("Singular collider transforms are unsupported");t.determinant()<0&&(e[0]=-e[0]);let r=[t[0]/e[0],t[1]/e[0],t[2]/e[0],t[4]/e[1],t[5]/e[1],t[6]/e[1],t[8]/e[2],t[9]/e[2],t[10]/e[2]];for(let[i,s]of[[0,1],[0,2],[1,2]]){let o=r[i*3]*r[s*3]+r[i*3+1]*r[s*3+1]+r[i*3+2]*r[s*3+2];if(Math.abs(o)>1e-5)throw new Error("Sheared collider transforms are unsupported")}let n=new sa().fromMatrix3(r).normalize();return{position:[t[12],t[13],t[14]],rotation:[n[0],n[1],n[2],n[3]],scale:e}}var ao=class{joints;constructor(e){this.joints=e}resolve(e,r){let n=new Map,i=new Map,s=(a,c,l)=>{if(n.has(a))throw new Error("Joint scene must be a tree");let u=new z(c).multiplyRight(a.matrix),f=r.has(a)?a:l;if(n.set(a,u),i.set(a,f),a instanceof Ee)for(let h of a.children)s(h,u,f)};for(let a of e)s(a,new z,null);let o=a=>{let c=n.get(a);if(!c)throw new Error("Joint attachment is outside the scene");let l=i.get(a)??null,u=new z(c);if(l){let h=Mu(n.get(l));u=new z().translate(h.position).multiplyRight(new z().fromQuaternion(h.rotation)).invert().multiplyRight(u)}let f=Mu(u);return{body:l,position:f.position,orientation:f.rotation}};return this.joints.map(a=>({joint:a,first:o(a.first),second:o(a.second)}))}};var Iu={name:"publishedTransforms",uniformTypes:{bodyIndex:"i32",viewProjection:"mat4x4<f32>"},defaultUniforms:{bodyIndex:-1},source:`
struct PublishedTransforms {bodyIndex:i32,viewProjection:mat4x4f}
@group(0) @binding(auto) var<uniform> publishedTransforms:PublishedTransforms;
@group(0) @binding(auto) var<storage,read> publishedBodyMatrices:array<mat4x4f>;
`,bindingLayout:[{name:"publishedBodyMatrices",group:0}]};var Au=class extends Ee{release;constructor(e,r){super({owner:e}),this.release=r}onBeforeDestroy(){let e=this.release;this.release=null,e?.()}},Va=class extends He{root=new Ee({owner:this});scenes=[];defaultSceneIndex=0;nodesByIndex=new Map;nodesById=new Map;meshesByNode=new Map;lodLevelsByNodeIndex=new Map;batches=new Map;placementAssets=new Map;instantiate(e){O(!this.destroyed&&!this.root.destroyed&&!e.destroyed);let r=this.batches.get(e);r||(r={batch:e.createBatch().transferOwnershipTo(this),count:0},this.batches.set(e,r)),r.count++;let n=new Au(this,()=>this.releasePlacement(n));return this.placementAssets.set(n,e),this.root.add(n),n}draw(e,r){let n=new Map;if(!this.root.display)return 0;for(let s of this.root.children){if(!(s instanceof Au)||!s.display)continue;let o=this.placementAssets.get(s);if(!o)continue;let a=n.get(o)??[];a.push(new z(this.root.matrix).multiplyRight(s.matrix)),n.set(o,a)}let i=0;for(let[s,o]of n)O(!s.destroyed),i+=this.batches.get(s).batch.draw(e,o,r);return i}releasePlacement(e){let r=this.placementAssets.get(e);if(!r)return;this.placementAssets.delete(e),this.root.remove(e);let n=this.batches.get(r);--n.count===0&&(this.batches.delete(r),this.destroyResourceIfOwned(n.batch))}onDestroy(){this.placementAssets.clear(),this.batches.clear()}};_r();var Yp={};sr(Yp,{compareArrayLike:()=>Xp,joinUint8Arrays:()=>fr,memcpy:()=>Ga,rebaseValueOffsets:()=>Fu,toArrayBufferView:()=>me,toArrayBufferViewAsyncIterator:()=>$r,toArrayBufferViewIterator:()=>dn,toBigInt64Array:()=>za,toBigUint64Array:()=>t2,toFloat32Array:()=>r2,toFloat32ArrayAsyncIterator:()=>b2,toFloat32ArrayIterator:()=>u2,toFloat64Array:()=>n2,toFloat64ArrayAsyncIterator:()=>v2,toFloat64ArrayIterator:()=>f2,toInt16Array:()=>JT,toInt16ArrayAsyncIterator:()=>p2,toInt16ArrayIterator:()=>o2,toInt32Array:()=>Ji,toInt32ArrayAsyncIterator:()=>m2,toInt32ArrayIterator:()=>a2,toInt8Array:()=>ZT,toInt8ArrayAsyncIterator:()=>d2,toInt8ArrayIterator:()=>s2,toUint16Array:()=>QT,toUint16ArrayAsyncIterator:()=>g2,toUint16ArrayIterator:()=>c2,toUint32Array:()=>e2,toUint32ArrayAsyncIterator:()=>y2,toUint32ArrayIterator:()=>l2,toUint8Array:()=>Z,toUint8ArrayAsyncIterator:()=>Kp,toUint8ArrayIterator:()=>qp,toUint8ClampedArray:()=>i2,toUint8ClampedArrayAsyncIterator:()=>_2,toUint8ClampedArrayIterator:()=>h2});_r();var Jb=new TextDecoder("utf-8"),co=Jb.decode.bind(Jb),KT=new TextEncoder,ur=t=>KT.encode(t);var XT=t=>typeof t=="number",Qb=t=>typeof t=="boolean",bt=t=>typeof t=="function",Ht=t=>t!=null&&Object(t)===t,jr=t=>Ht(t)&&bt(t.then);var Hr=t=>Ht(t)&&bt(t[Symbol.iterator]),Ar=t=>Ht(t)&&bt(t[Symbol.asyncIterator]),Tu=t=>Ht(t)&&Ht(t.schema);var Eu=t=>Ht(t)&&"done"in t&&"value"in t;var Cu=t=>Ht(t)&&bt(t.stat)&&XT(t.fd);var Lu=t=>Ht(t)&&ka(t.body),Ru=t=>"_getDOMStream"in t&&"_getNodeStream"in t,ev=t=>Ht(t)&&bt(t.abort)&&bt(t.getWriter)&&!Ru(t),ka=t=>Ht(t)&&bt(t.cancel)&&bt(t.getReader)&&!Ru(t),tv=t=>Ht(t)&&bt(t.end)&&bt(t.write)&&Qb(t.writable)&&!Ru(t),Bu=t=>Ht(t)&&bt(t.read)&&bt(t.pipe)&&Qb(t.readable)&&!Ru(t),rv=t=>Ht(t)&&bt(t.clear)&&bt(t.bytes)&&bt(t.position)&&bt(t.setPosition)&&bt(t.capacity)&&bt(t.getBufferIdentifier)&&bt(t.createLong);var Wp=typeof SharedArrayBuffer<"u"?SharedArrayBuffer:ArrayBuffer;function YT(t){let e=t[0]?[t[0]]:[],r,n,i,s;for(let o,a,c=0,l=0,u=t.length;++c<u;){if(o=e[l],a=t[c],!o||!a||o.buffer!==a.buffer||a.byteOffset<o.byteOffset){a&&(e[++l]=a);continue}if({byteOffset:r,byteLength:i}=o,{byteOffset:n,byteLength:s}=a,r+i<n||n+s<r){a&&(e[++l]=a);continue}e[l]=new Uint8Array(o.buffer,r,n-r+s)}return e}function Ga(t,e,r=0,n=e.byteLength){let i=t.byteLength,s=new Uint8Array(t.buffer,t.byteOffset,i),o=new Uint8Array(e.buffer,e.byteOffset,Math.min(n,i));return s.set(o,r),t}function fr(t,e){let r=YT(t),n=r.reduce((u,f)=>u+f.byteLength,0),i,s,o,a=0,c=-1,l=Math.min(e||Number.POSITIVE_INFINITY,n);for(let u=r.length;++c<u;){if(i=r[c],s=i.subarray(0,Math.min(i.length,l-a)),l<=a+s.length){s.length<i.length?r[c]=i.subarray(s.length):s.length===i.length&&c++,o?Ga(o,s,a):o=s;break}Ga(o||(o=new Uint8Array(l)),s,a),a+=s.length}return[o||new Uint8Array(0),r.slice(c),n-(o?o.byteLength:0)]}function me(t,e){let r=Eu(e)?e.value:e;return r instanceof t?t===Uint8Array?new t(r.buffer,r.byteOffset,r.byteLength):r:r?(typeof r=="string"&&(r=ur(r)),r instanceof ArrayBuffer?new t(r):r instanceof Wp?new t(r):rv(r)?me(t,r.bytes()):ArrayBuffer.isView(r)?r.byteLength<=0?new t(0):new t(r.buffer,r.byteOffset,r.byteLength/t.BYTES_PER_ELEMENT):t.from(r)):new t(0)}var ZT=t=>me(Int8Array,t),JT=t=>me(Int16Array,t),Ji=t=>me(Int32Array,t),za=t=>me(BigInt64Array,t),Z=t=>me(Uint8Array,t),QT=t=>me(Uint16Array,t),e2=t=>me(Uint32Array,t),t2=t=>me(BigUint64Array,t),r2=t=>me(Float32Array,t),n2=t=>me(Float64Array,t),i2=t=>me(Uint8ClampedArray,t),$p=t=>(t.next(),t);function*dn(t,e){let r=function*(i){yield i},n=typeof e=="string"||ArrayBuffer.isView(e)||e instanceof ArrayBuffer||e instanceof Wp?r(e):Hr(e)?e:r(e);return yield*$p((function*(i){let s=null;do s=i.next(yield me(t,s));while(!s.done)})(n[Symbol.iterator]())),new t}var s2=t=>dn(Int8Array,t),o2=t=>dn(Int16Array,t),a2=t=>dn(Int32Array,t),qp=t=>dn(Uint8Array,t),c2=t=>dn(Uint16Array,t),l2=t=>dn(Uint32Array,t),u2=t=>dn(Float32Array,t),f2=t=>dn(Float64Array,t),h2=t=>dn(Uint8ClampedArray,t);function $r(t,e){return or(this,arguments,function*(){if(jr(e))return yield ve(yield ve(yield*Bs(Ur($r(t,yield ve(e))))));let n=function(o){return or(this,arguments,function*(){yield yield ve(yield ve(o))})},i=function(o){return or(this,arguments,function*(){yield ve(yield*Bs(Ur($p((function*(a){let c=null;do c=a.next(yield c?.value);while(!c.done)})(o[Symbol.iterator]())))))})},s=typeof e=="string"||ArrayBuffer.isView(e)||e instanceof ArrayBuffer||e instanceof Wp?n(e):Hr(e)?i(e):Ar(e)?e:n(e);return yield ve(yield*Bs(Ur($p((function(o){return or(this,arguments,function*(){let a=null;do a=yield ve(o.next(yield yield ve(me(t,a))));while(!a.done)})})(s[Symbol.asyncIterator]()))))),yield ve(new t)})}var d2=t=>$r(Int8Array,t),p2=t=>$r(Int16Array,t),m2=t=>$r(Int32Array,t),Kp=t=>$r(Uint8Array,t),g2=t=>$r(Uint16Array,t),y2=t=>$r(Uint32Array,t),b2=t=>$r(Float32Array,t),v2=t=>$r(Float64Array,t),_2=t=>$r(Uint8ClampedArray,t);function Fu(t,e,r){if(t!==0){r=r.slice(0,e);let n=typeof r[0]=="bigint"?BigInt(t):t;for(let i=-1,s=r.length;++i<s;)r[i]+=n}return r.subarray(0,e)}function Xp(t,e){let r=0,n=t.length;if(n!==e.length)return!1;if(n>0)do if(t[r]!==e[r])return!1;while(++r<n);return!0}var Ft={fromIterable(t){return Nu(x2(t))},fromAsyncIterable(t){return Nu(S2(t))},fromDOMStream(t){return Nu(w2(t))},fromNodeStream(t){return Nu(M2(t))},toDOMStream(t,e){throw new Error('"toDOMStream" not available in this environment')},toNodeStream(t,e){throw new Error('"toNodeStream" not available in this environment')}},Nu=t=>(t.next(),t);function*x2(t){let e,r=!1,n=[],i,s,o,a=0;function c(){return s==="peek"?fr(n,o)[0]:([i,n,a]=fr(n,o),i)}({cmd:s,size:o}=(yield null)||{cmd:"read",size:0});let l=qp(t)[Symbol.iterator]();try{do if({done:e,value:i}=Number.isNaN(o-a)?l.next():l.next(o-a),!e&&i.byteLength>0&&(n.push(i),a+=i.byteLength),e||o<=a)do({cmd:s,size:o}=yield c());while(o<a);while(!e)}catch(u){r=!0,typeof l.throw=="function"&&l.throw(u)}finally{r===!1&&typeof l.return=="function"&&l.return(null)}return null}function S2(t){return or(this,arguments,function*(){let r,n=!1,i=[],s,o,a,c=0;function l(){return o==="peek"?fr(i,a)[0]:([s,i,c]=fr(i,a),s)}({cmd:o,size:a}=(yield yield ve(null))||{cmd:"read",size:0});let u=Kp(t)[Symbol.asyncIterator]();try{do if({done:r,value:s}=Number.isNaN(a-c)?yield ve(u.next()):yield ve(u.next(a-c)),!r&&s.byteLength>0&&(i.push(s),c+=s.byteLength),r||a<=c)do({cmd:o,size:a}=yield yield ve(l()));while(a<c);while(!r)}catch(f){n=!0,typeof u.throw=="function"&&(yield ve(u.throw(f)))}finally{n===!1&&typeof u.return=="function"&&(yield ve(u.return(new Uint8Array(0))))}return yield ve(null)})}function w2(t){return or(this,arguments,function*(){let r=!1,n=!1,i=[],s,o,a,c=0;function l(){return o==="peek"?fr(i,a)[0]:([s,i,c]=fr(i,a),s)}({cmd:o,size:a}=(yield yield ve(null))||{cmd:"read",size:0});let u=new Jp(t);try{do if({done:r,value:s}=Number.isNaN(a-c)?yield ve(u.read()):yield ve(u.read(a-c)),!r&&s.byteLength>0&&(i.push(Z(s)),c+=s.byteLength),r||a<=c)do({cmd:o,size:a}=yield yield ve(l()));while(a<c);while(!r)}catch(f){n=!0,yield ve(u.cancel(f))}finally{n===!1?yield ve(u.cancel()):t.locked&&u.releaseLock()}return yield ve(null)})}var Jp=class{constructor(e){this.source=e,this.reader=null,this.reader=this.source.getReader(),this.reader.closed.catch(()=>{})}get closed(){return this.reader?this.reader.closed.catch(()=>{}):Promise.resolve()}releaseLock(){this.reader&&this.reader.releaseLock(),this.reader=null}cancel(e){return H(this,void 0,void 0,function*(){let{reader:r,source:n}=this;r&&(yield r.cancel(e).catch(()=>{})),n&&n.locked&&this.releaseLock()})}read(e){return H(this,void 0,void 0,function*(){if(e===0)return{done:this.reader==null,value:new Uint8Array(0)};let r=yield this.reader.read();return!r.done&&(r.value=Z(r)),r})}},Zp=(t,e)=>{let r=i=>n([e,i]),n;return[e,r,new Promise(i=>(n=i)&&t.once(e,r))]};function M2(t){return or(this,arguments,function*(){let r=[],n="error",i=!1,s=null,o,a,c=0,l=[],u;function f(){return o==="peek"?fr(l,a)[0]:([u,l,c]=fr(l,a),u)}if({cmd:o,size:a}=(yield yield ve(null))||{cmd:"read",size:0},t.isTTY)return yield yield ve(new Uint8Array(0)),yield ve(null);try{r[0]=Zp(t,"end"),r[1]=Zp(t,"error");do{if(r[2]=Zp(t,"readable"),[n,s]=yield ve(Promise.race(r.map(d=>d[2]))),n==="error")break;if((i=n==="end")||(Number.isFinite(a-c)?(u=Z(t.read(a-c)),u.byteLength<a-c&&(u=Z(t.read()))):u=Z(t.read()),u.byteLength>0&&(l.push(u),c+=u.byteLength)),i||a<=c)do({cmd:o,size:a}=yield yield ve(f()));while(a<c)}while(!i)}finally{yield ve(h(r,n==="error"?s:null))}return yield ve(null);function h(d,p){return u=l=null,new Promise((m,g)=>{for(let[b,v]of d)t.off(b,v);try{let b=t.destroy;b&&b.call(t,p),p=void 0}catch(b){p=b||p}finally{p!=null?g(p):m()}})}})}var Ve;(function(t){t[t.V1=0]="V1",t[t.V2=1]="V2",t[t.V3=2]="V3",t[t.V4=3]="V4",t[t.V5=4]="V5"})(Ve||(Ve={}));var $e;(function(t){t[t.Sparse=0]="Sparse",t[t.Dense=1]="Dense"})($e||($e={}));var ze;(function(t){t[t.HALF=0]="HALF",t[t.SINGLE=1]="SINGLE",t[t.DOUBLE=2]="DOUBLE"})(ze||(ze={}));var ct;(function(t){t[t.DAY=0]="DAY",t[t.MILLISECOND=1]="MILLISECOND"})(ct||(ct={}));var K;(function(t){t[t.SECOND=0]="SECOND",t[t.MILLISECOND=1]="MILLISECOND",t[t.MICROSECOND=2]="MICROSECOND",t[t.NANOSECOND=3]="NANOSECOND"})(K||(K={}));var Ke;(function(t){t[t.YEAR_MONTH=0]="YEAR_MONTH",t[t.DAY_TIME=1]="DAY_TIME",t[t.MONTH_DAY_NANO=2]="MONTH_DAY_NANO"})(Ke||(Ke={}));var pn=new Int32Array(2),Du=new Float32Array(pn.buffer),Pu=new Float64Array(pn.buffer),lo=new Uint16Array(new Uint8Array([1,0]).buffer)[0]===1;var ja;(function(t){t[t.UTF8_BYTES=1]="UTF8_BYTES",t[t.UTF16_STRING=2]="UTF16_STRING"})(ja||(ja={}));var Nt=class t{constructor(e){this.bytes_=e,this.position_=0,this.text_decoder_=new TextDecoder}static allocate(e){return new t(new Uint8Array(e))}clear(){this.position_=0}bytes(){return this.bytes_}position(){return this.position_}setPosition(e){this.position_=e}capacity(){return this.bytes_.length}readInt8(e){return this.readUint8(e)<<24>>24}readUint8(e){return this.bytes_[e]}readInt16(e){return this.readUint16(e)<<16>>16}readUint16(e){return this.bytes_[e]|this.bytes_[e+1]<<8}readInt32(e){return this.bytes_[e]|this.bytes_[e+1]<<8|this.bytes_[e+2]<<16|this.bytes_[e+3]<<24}readUint32(e){return this.readInt32(e)>>>0}readInt64(e){return BigInt.asIntN(64,BigInt(this.readUint32(e))+(BigInt(this.readUint32(e+4))<<BigInt(32)))}readUint64(e){return BigInt.asUintN(64,BigInt(this.readUint32(e))+(BigInt(this.readUint32(e+4))<<BigInt(32)))}readFloat32(e){return pn[0]=this.readInt32(e),Du[0]}readFloat64(e){return pn[lo?0:1]=this.readInt32(e),pn[lo?1:0]=this.readInt32(e+4),Pu[0]}writeInt8(e,r){this.bytes_[e]=r}writeUint8(e,r){this.bytes_[e]=r}writeInt16(e,r){this.bytes_[e]=r,this.bytes_[e+1]=r>>8}writeUint16(e,r){this.bytes_[e]=r,this.bytes_[e+1]=r>>8}writeInt32(e,r){this.bytes_[e]=r,this.bytes_[e+1]=r>>8,this.bytes_[e+2]=r>>16,this.bytes_[e+3]=r>>24}writeUint32(e,r){this.bytes_[e]=r,this.bytes_[e+1]=r>>8,this.bytes_[e+2]=r>>16,this.bytes_[e+3]=r>>24}writeInt64(e,r){this.writeInt32(e,Number(BigInt.asIntN(32,r))),this.writeInt32(e+4,Number(BigInt.asIntN(32,r>>BigInt(32))))}writeUint64(e,r){this.writeUint32(e,Number(BigInt.asUintN(32,r))),this.writeUint32(e+4,Number(BigInt.asUintN(32,r>>BigInt(32))))}writeFloat32(e,r){Du[0]=r,this.writeInt32(e,pn[0])}writeFloat64(e,r){Pu[0]=r,this.writeInt32(e,pn[lo?0:1]),this.writeInt32(e+4,pn[lo?1:0])}getBufferIdentifier(){if(this.bytes_.length<this.position_+4+4)throw new Error("FlatBuffers: ByteBuffer is too short to contain an identifier.");let e="";for(let r=0;r<4;r++)e+=String.fromCharCode(this.readInt8(this.position_+4+r));return e}__offset(e,r){let n=e-this.readInt32(e);return r<this.readInt16(n)?this.readInt16(n+r):0}__union(e,r){return e.bb_pos=r+this.readInt32(r),e.bb=this,e}__string(e,r){e+=this.readInt32(e);let n=this.readInt32(e);e+=4;let i=this.bytes_.subarray(e,e+n);return r===ja.UTF8_BYTES?i:this.text_decoder_.decode(i)}__union_with_string(e,r){return typeof e=="string"?this.__string(r):this.__union(e,r)}__indirect(e){return e+this.readInt32(e)}__vector(e){return e+this.readInt32(e)+4}__vector_len(e){return this.readInt32(e+this.readInt32(e))}__has_identifier(e){if(e.length!=4)throw new Error("FlatBuffers: file identifier must be length "+4);for(let r=0;r<4;r++)if(e.charCodeAt(r)!=this.readInt8(this.position()+4+r))return!1;return!0}createScalarList(e,r){let n=[];for(let i=0;i<r;++i){let s=e(i);s!==null&&n.push(s)}return n}createObjList(e,r){let n=[];for(let i=0;i<r;++i){let s=e(i);s!==null&&n.push(s.unpack())}return n}};var Qi=class t{constructor(e){this.minalign=1,this.vtable=null,this.vtable_in_use=0,this.isNested=!1,this.object_start=0,this.vtables=[],this.vector_num_elems=0,this.force_defaults=!1,this.string_maps=null,this.text_encoder=new TextEncoder;let r;e?r=e:r=1024,this.bb=Nt.allocate(r),this.space=r}clear(){this.bb.clear(),this.space=this.bb.capacity(),this.minalign=1,this.vtable=null,this.vtable_in_use=0,this.isNested=!1,this.object_start=0,this.vtables=[],this.vector_num_elems=0,this.force_defaults=!1,this.string_maps=null}forceDefaults(e){this.force_defaults=e}dataBuffer(){return this.bb}asUint8Array(){return this.bb.bytes().subarray(this.bb.position(),this.bb.position()+this.offset())}prep(e,r){e>this.minalign&&(this.minalign=e);let n=~(this.bb.capacity()-this.space+r)+1&e-1;for(;this.space<n+e+r;){let i=this.bb.capacity();this.bb=t.growByteBuffer(this.bb),this.space+=this.bb.capacity()-i}this.pad(n)}pad(e){for(let r=0;r<e;r++)this.bb.writeInt8(--this.space,0)}writeInt8(e){this.bb.writeInt8(this.space-=1,e)}writeInt16(e){this.bb.writeInt16(this.space-=2,e)}writeInt32(e){this.bb.writeInt32(this.space-=4,e)}writeInt64(e){this.bb.writeInt64(this.space-=8,e)}writeFloat32(e){this.bb.writeFloat32(this.space-=4,e)}writeFloat64(e){this.bb.writeFloat64(this.space-=8,e)}addInt8(e){this.prep(1,0),this.writeInt8(e)}addInt16(e){this.prep(2,0),this.writeInt16(e)}addInt32(e){this.prep(4,0),this.writeInt32(e)}addInt64(e){this.prep(8,0),this.writeInt64(e)}addFloat32(e){this.prep(4,0),this.writeFloat32(e)}addFloat64(e){this.prep(8,0),this.writeFloat64(e)}addFieldInt8(e,r,n){(this.force_defaults||r!=n)&&(this.addInt8(r),this.slot(e))}addFieldInt16(e,r,n){(this.force_defaults||r!=n)&&(this.addInt16(r),this.slot(e))}addFieldInt32(e,r,n){(this.force_defaults||r!=n)&&(this.addInt32(r),this.slot(e))}addFieldInt64(e,r,n){(this.force_defaults||r!==n)&&(this.addInt64(r),this.slot(e))}addFieldFloat32(e,r,n){(this.force_defaults||r!=n)&&(this.addFloat32(r),this.slot(e))}addFieldFloat64(e,r,n){(this.force_defaults||r!=n)&&(this.addFloat64(r),this.slot(e))}addFieldOffset(e,r,n){(this.force_defaults||r!=n)&&(this.addOffset(r),this.slot(e))}addFieldStruct(e,r,n){r!=n&&(this.nested(r),this.slot(e))}nested(e){if(e!=this.offset())throw new TypeError("FlatBuffers: struct must be serialized inline.")}notNested(){if(this.isNested)throw new TypeError("FlatBuffers: object serialization must not be nested.")}slot(e){this.vtable!==null&&(this.vtable[e]=this.offset())}offset(){return this.bb.capacity()-this.space}static growByteBuffer(e){let r=e.capacity();if(r&3221225472)throw new Error("FlatBuffers: cannot grow buffer beyond 2 gigabytes.");let n=r<<1,i=Nt.allocate(n);return i.setPosition(n-r),i.bytes().set(e.bytes(),n-r),i}addOffset(e){this.prep(4,0),this.writeInt32(this.offset()-e+4)}startObject(e){this.notNested(),this.vtable==null&&(this.vtable=[]),this.vtable_in_use=e;for(let r=0;r<e;r++)this.vtable[r]=0;this.isNested=!0,this.object_start=this.offset()}endObject(){if(this.vtable==null||!this.isNested)throw new Error("FlatBuffers: endObject called without startObject");this.addInt32(0);let e=this.offset(),r=this.vtable_in_use-1;for(;r>=0&&this.vtable[r]==0;r--);let n=r+1;for(;r>=0;r--)this.addInt16(this.vtable[r]!=0?e-this.vtable[r]:0);let i=2;this.addInt16(e-this.object_start);let s=(n+i)*2;this.addInt16(s);let o=0,a=this.space;e:for(r=0;r<this.vtables.length;r++){let c=this.bb.capacity()-this.vtables[r];if(s==this.bb.readInt16(c)){for(let l=2;l<s;l+=2)if(this.bb.readInt16(a+l)!=this.bb.readInt16(c+l))continue e;o=this.vtables[r];break}}return o?(this.space=this.bb.capacity()-e,this.bb.writeInt32(this.space,o-e)):(this.vtables.push(this.offset()),this.bb.writeInt32(this.bb.capacity()-e,this.offset()-e)),this.isNested=!1,e}finish(e,r,n){let i=n?4:0;if(r){let s=r;if(this.prep(this.minalign,8+i),s.length!=4)throw new TypeError("FlatBuffers: file identifier must be length "+4);for(let o=3;o>=0;o--)this.writeInt8(s.charCodeAt(o))}this.prep(this.minalign,4+i),this.addOffset(e),i&&this.addInt32(this.bb.capacity()-this.space),this.bb.setPosition(this.space)}finishSizePrefixed(e,r){this.finish(e,r,!0)}requiredField(e,r){let n=this.bb.capacity()-e,i=n-this.bb.readInt32(n);if(!(r<this.bb.readInt16(i)&&this.bb.readInt16(i+r)!=0))throw new TypeError("FlatBuffers: field "+r+" must be set")}startVector(e,r,n){this.notNested(),this.vector_num_elems=r,this.prep(4,e*r),this.prep(n,e*r)}endVector(){return this.writeInt32(this.vector_num_elems),this.offset()}createSharedString(e){if(!e)return 0;if(this.string_maps||(this.string_maps=new Map),this.string_maps.has(e))return this.string_maps.get(e);let r=this.createString(e);return this.string_maps.set(e,r),r}createString(e){if(e==null)return 0;let r;return e instanceof Uint8Array?r=e:r=this.text_encoder.encode(e),this.addInt8(0),this.startVector(1,r.length,1),this.bb.setPosition(this.space-=r.length),this.bb.bytes().set(r,this.space),this.endVector()}createByteVector(e){return e==null?0:(this.startVector(1,e.length,1),this.bb.setPosition(this.space-=e.length),this.bb.bytes().set(e,this.space),this.endVector())}createObjectOffset(e){return e===null?0:typeof e=="string"?this.createString(e):e.pack(this)}createObjectOffsetList(e){let r=[];for(let n=0;n<e.length;++n){let i=e[n];if(i!==null)r.push(this.createObjectOffset(i));else throw new TypeError("FlatBuffers: Argument for createObjectOffsetList cannot contain null.")}return r}createStructOffsetList(e,r){return r(this,e.length),this.createObjectOffsetList(e.slice().reverse()),this.endVector()}};var es;(function(t){t[t.BUFFER=0]="BUFFER"})(es||(es={}));var $t;(function(t){t[t.LZ4_FRAME=0]="LZ4_FRAME",t[t.ZSTD=1]="ZSTD"})($t||($t={}));var Pn=class t{constructor(){this.bb=null,this.bb_pos=0}__init(e,r){return this.bb_pos=e,this.bb=r,this}static getRootAsBodyCompression(e,r){return(r||new t).__init(e.readInt32(e.position())+e.position(),e)}static getSizePrefixedRootAsBodyCompression(e,r){return e.setPosition(e.position()+4),(r||new t).__init(e.readInt32(e.position())+e.position(),e)}codec(){let e=this.bb.__offset(this.bb_pos,4);return e?this.bb.readInt8(this.bb_pos+e):$t.LZ4_FRAME}method(){let e=this.bb.__offset(this.bb_pos,6);return e?this.bb.readInt8(this.bb_pos+e):es.BUFFER}static startBodyCompression(e){e.startObject(2)}static addCodec(e,r){e.addFieldInt8(0,r,$t.LZ4_FRAME)}static addMethod(e,r){e.addFieldInt8(1,r,es.BUFFER)}static endBodyCompression(e){return e.endObject()}static createBodyCompression(e,r,n){return t.startBodyCompression(e),t.addCodec(e,r),t.addMethod(e,n),t.endBodyCompression(e)}};var uo=class{constructor(){this.bb=null,this.bb_pos=0}__init(e,r){return this.bb_pos=e,this.bb=r,this}offset(){return this.bb.readInt64(this.bb_pos)}length(){return this.bb.readInt64(this.bb_pos+8)}static sizeOf(){return 16}static createBuffer(e,r,n){return e.prep(8,16),e.writeInt64(BigInt(n??0)),e.writeInt64(BigInt(r??0)),e.offset()}};var fo=class{constructor(){this.bb=null,this.bb_pos=0}__init(e,r){return this.bb_pos=e,this.bb=r,this}length(){return this.bb.readInt64(this.bb_pos)}nullCount(){return this.bb.readInt64(this.bb_pos+8)}static sizeOf(){return 16}static createFieldNode(e,r,n){return e.prep(8,16),e.writeInt64(BigInt(n??0)),e.writeInt64(BigInt(r??0)),e.offset()}};var Pt=class t{constructor(){this.bb=null,this.bb_pos=0}__init(e,r){return this.bb_pos=e,this.bb=r,this}static getRootAsRecordBatch(e,r){return(r||new t).__init(e.readInt32(e.position())+e.position(),e)}static getSizePrefixedRootAsRecordBatch(e,r){return e.setPosition(e.position()+4),(r||new t).__init(e.readInt32(e.position())+e.position(),e)}length(){let e=this.bb.__offset(this.bb_pos,4);return e?this.bb.readInt64(this.bb_pos+e):BigInt("0")}nodes(e,r){let n=this.bb.__offset(this.bb_pos,6);return n?(r||new fo).__init(this.bb.__vector(this.bb_pos+n)+e*16,this.bb):null}nodesLength(){let e=this.bb.__offset(this.bb_pos,6);return e?this.bb.__vector_len(this.bb_pos+e):0}buffers(e,r){let n=this.bb.__offset(this.bb_pos,8);return n?(r||new uo).__init(this.bb.__vector(this.bb_pos+n)+e*16,this.bb):null}buffersLength(){let e=this.bb.__offset(this.bb_pos,8);return e?this.bb.__vector_len(this.bb_pos+e):0}compression(e){let r=this.bb.__offset(this.bb_pos,10);return r?(e||new Pn).__init(this.bb.__indirect(this.bb_pos+r),this.bb):null}variadicBufferCounts(e){let r=this.bb.__offset(this.bb_pos,12);return r?this.bb.readInt64(this.bb.__vector(this.bb_pos+r)+e*8):BigInt(0)}variadicBufferCountsLength(){let e=this.bb.__offset(this.bb_pos,12);return e?this.bb.__vector_len(this.bb_pos+e):0}static startRecordBatch(e){e.startObject(5)}static addLength(e,r){e.addFieldInt64(0,r,BigInt("0"))}static addNodes(e,r){e.addFieldOffset(1,r,0)}static startNodesVector(e,r){e.startVector(16,r,8)}static addBuffers(e,r){e.addFieldOffset(2,r,0)}static startBuffersVector(e,r){e.startVector(16,r,8)}static addCompression(e,r){e.addFieldOffset(3,r,0)}static addVariadicBufferCounts(e,r){e.addFieldOffset(4,r,0)}static createVariadicBufferCountsVector(e,r){e.startVector(8,r.length,8);for(let n=r.length-1;n>=0;n--)e.addInt64(r[n]);return e.endVector()}static startVariadicBufferCountsVector(e,r){e.startVector(8,r,8)}static endRecordBatch(e){return e.endObject()}};var On=class t{constructor(){this.bb=null,this.bb_pos=0}__init(e,r){return this.bb_pos=e,this.bb=r,this}static getRootAsDictionaryBatch(e,r){return(r||new t).__init(e.readInt32(e.position())+e.position(),e)}static getSizePrefixedRootAsDictionaryBatch(e,r){return e.setPosition(e.position()+4),(r||new t).__init(e.readInt32(e.position())+e.position(),e)}id(){let e=this.bb.__offset(this.bb_pos,4);return e?this.bb.readInt64(this.bb_pos+e):BigInt("0")}data(e){let r=this.bb.__offset(this.bb_pos,6);return r?(e||new Pt).__init(this.bb.__indirect(this.bb_pos+r),this.bb):null}isDelta(){let e=this.bb.__offset(this.bb_pos,8);return e?!!this.bb.readInt8(this.bb_pos+e):!1}static startDictionaryBatch(e){e.startObject(3)}static addId(e,r){e.addFieldInt64(0,r,BigInt("0"))}static addData(e,r){e.addFieldOffset(1,r,0)}static addIsDelta(e,r){e.addFieldInt8(2,+r,0)}static endDictionaryBatch(e){return e.endObject()}};var vi;(function(t){t[t.Little=0]="Little",t[t.Big=1]="Big"})(vi||(vi={}));var Ha;(function(t){t[t.DenseArray=0]="DenseArray"})(Ha||(Ha={}));var qr=class t{constructor(){this.bb=null,this.bb_pos=0}__init(e,r){return this.bb_pos=e,this.bb=r,this}static getRootAsInt(e,r){return(r||new t).__init(e.readInt32(e.position())+e.position(),e)}static getSizePrefixedRootAsInt(e,r){return e.setPosition(e.position()+4),(r||new t).__init(e.readInt32(e.position())+e.position(),e)}bitWidth(){let e=this.bb.__offset(this.bb_pos,4);return e?this.bb.readInt32(this.bb_pos+e):0}isSigned(){let e=this.bb.__offset(this.bb_pos,6);return e?!!this.bb.readInt8(this.bb_pos+e):!1}static startInt(e){e.startObject(2)}static addBitWidth(e,r){e.addFieldInt32(0,r,0)}static addIsSigned(e,r){e.addFieldInt8(1,+r,0)}static endInt(e){return e.endObject()}static createInt(e,r,n){return t.startInt(e),t.addBitWidth(e,r),t.addIsSigned(e,n),t.endInt(e)}};var mn=class t{constructor(){this.bb=null,this.bb_pos=0}__init(e,r){return this.bb_pos=e,this.bb=r,this}static getRootAsDictionaryEncoding(e,r){return(r||new t).__init(e.readInt32(e.position())+e.position(),e)}static getSizePrefixedRootAsDictionaryEncoding(e,r){return e.setPosition(e.position()+4),(r||new t).__init(e.readInt32(e.position())+e.position(),e)}id(){let e=this.bb.__offset(this.bb_pos,4);return e?this.bb.readInt64(this.bb_pos+e):BigInt("0")}indexType(e){let r=this.bb.__offset(this.bb_pos,6);return r?(e||new qr).__init(this.bb.__indirect(this.bb_pos+r),this.bb):null}isOrdered(){let e=this.bb.__offset(this.bb_pos,8);return e?!!this.bb.readInt8(this.bb_pos+e):!1}dictionaryKind(){let e=this.bb.__offset(this.bb_pos,10);return e?this.bb.readInt16(this.bb_pos+e):Ha.DenseArray}static startDictionaryEncoding(e){e.startObject(4)}static addId(e,r){e.addFieldInt64(0,r,BigInt("0"))}static addIndexType(e,r){e.addFieldOffset(1,r,0)}static addIsOrdered(e,r){e.addFieldInt8(2,+r,0)}static addDictionaryKind(e,r){e.addFieldInt16(3,r,Ha.DenseArray)}static endDictionaryEncoding(e){return e.endObject()}};var Je=class t{constructor(){this.bb=null,this.bb_pos=0}__init(e,r){return this.bb_pos=e,this.bb=r,this}static getRootAsKeyValue(e,r){return(r||new t).__init(e.readInt32(e.position())+e.position(),e)}static getSizePrefixedRootAsKeyValue(e,r){return e.setPosition(e.position()+4),(r||new t).__init(e.readInt32(e.position())+e.position(),e)}key(e){let r=this.bb.__offset(this.bb_pos,4);return r?this.bb.__string(this.bb_pos+r,e):null}value(e){let r=this.bb.__offset(this.bb_pos,6);return r?this.bb.__string(this.bb_pos+r,e):null}static startKeyValue(e){e.startObject(2)}static addKey(e,r){e.addFieldOffset(0,r,0)}static addValue(e,r){e.addFieldOffset(1,r,0)}static endKeyValue(e){return e.endObject()}static createKeyValue(e,r,n){return t.startKeyValue(e),t.addKey(e,r),t.addValue(e,n),t.endKeyValue(e)}};var $a=class t{constructor(){this.bb=null,this.bb_pos=0}__init(e,r){return this.bb_pos=e,this.bb=r,this}static getRootAsBinary(e,r){return(r||new t).__init(e.readInt32(e.position())+e.position(),e)}static getSizePrefixedRootAsBinary(e,r){return e.setPosition(e.position()+4),(r||new t).__init(e.readInt32(e.position())+e.position(),e)}static startBinary(e){e.startObject(0)}static endBinary(e){return e.endObject()}static createBinary(e){return t.startBinary(e),t.endBinary(e)}};var Wa=class t{constructor(){this.bb=null,this.bb_pos=0}__init(e,r){return this.bb_pos=e,this.bb=r,this}static getRootAsBinaryView(e,r){return(r||new t).__init(e.readInt32(e.position())+e.position(),e)}static getSizePrefixedRootAsBinaryView(e,r){return e.setPosition(e.position()+4),(r||new t).__init(e.readInt32(e.position())+e.position(),e)}static startBinaryView(e){e.startObject(0)}static endBinaryView(e){return e.endObject()}static createBinaryView(e){return t.startBinaryView(e),t.endBinaryView(e)}};var qa=class t{constructor(){this.bb=null,this.bb_pos=0}__init(e,r){return this.bb_pos=e,this.bb=r,this}static getRootAsBool(e,r){return(r||new t).__init(e.readInt32(e.position())+e.position(),e)}static getSizePrefixedRootAsBool(e,r){return e.setPosition(e.position()+4),(r||new t).__init(e.readInt32(e.position())+e.position(),e)}static startBool(e){e.startObject(0)}static endBool(e){return e.endObject()}static createBool(e){return t.startBool(e),t.endBool(e)}};var _i=class t{constructor(){this.bb=null,this.bb_pos=0}__init(e,r){return this.bb_pos=e,this.bb=r,this}static getRootAsDate(e,r){return(r||new t).__init(e.readInt32(e.position())+e.position(),e)}static getSizePrefixedRootAsDate(e,r){return e.setPosition(e.position()+4),(r||new t).__init(e.readInt32(e.position())+e.position(),e)}unit(){let e=this.bb.__offset(this.bb_pos,4);return e?this.bb.readInt16(this.bb_pos+e):ct.MILLISECOND}static startDate(e){e.startObject(1)}static addUnit(e,r){e.addFieldInt16(0,r,ct.MILLISECOND)}static endDate(e){return e.endObject()}static createDate(e,r){return t.startDate(e),t.addUnit(e,r),t.endDate(e)}};var gn=class t{constructor(){this.bb=null,this.bb_pos=0}__init(e,r){return this.bb_pos=e,this.bb=r,this}static getRootAsDecimal(e,r){return(r||new t).__init(e.readInt32(e.position())+e.position(),e)}static getSizePrefixedRootAsDecimal(e,r){return e.setPosition(e.position()+4),(r||new t).__init(e.readInt32(e.position())+e.position(),e)}precision(){let e=this.bb.__offset(this.bb_pos,4);return e?this.bb.readInt32(this.bb_pos+e):0}scale(){let e=this.bb.__offset(this.bb_pos,6);return e?this.bb.readInt32(this.bb_pos+e):0}bitWidth(){let e=this.bb.__offset(this.bb_pos,8);return e?this.bb.readInt32(this.bb_pos+e):128}static startDecimal(e){e.startObject(3)}static addPrecision(e,r){e.addFieldInt32(0,r,0)}static addScale(e,r){e.addFieldInt32(1,r,0)}static addBitWidth(e,r){e.addFieldInt32(2,r,128)}static endDecimal(e){return e.endObject()}static createDecimal(e,r,n,i){return t.startDecimal(e),t.addPrecision(e,r),t.addScale(e,n),t.addBitWidth(e,i),t.endDecimal(e)}};var xi=class t{constructor(){this.bb=null,this.bb_pos=0}__init(e,r){return this.bb_pos=e,this.bb=r,this}static getRootAsDuration(e,r){return(r||new t).__init(e.readInt32(e.position())+e.position(),e)}static getSizePrefixedRootAsDuration(e,r){return e.setPosition(e.position()+4),(r||new t).__init(e.readInt32(e.position())+e.position(),e)}unit(){let e=this.bb.__offset(this.bb_pos,4);return e?this.bb.readInt16(this.bb_pos+e):K.MILLISECOND}static startDuration(e){e.startObject(1)}static addUnit(e,r){e.addFieldInt16(0,r,K.MILLISECOND)}static endDuration(e){return e.endObject()}static createDuration(e,r){return t.startDuration(e),t.addUnit(e,r),t.endDuration(e)}};var Si=class t{constructor(){this.bb=null,this.bb_pos=0}__init(e,r){return this.bb_pos=e,this.bb=r,this}static getRootAsFixedSizeBinary(e,r){return(r||new t).__init(e.readInt32(e.position())+e.position(),e)}static getSizePrefixedRootAsFixedSizeBinary(e,r){return e.setPosition(e.position()+4),(r||new t).__init(e.readInt32(e.position())+e.position(),e)}byteWidth(){let e=this.bb.__offset(this.bb_pos,4);return e?this.bb.readInt32(this.bb_pos+e):0}static startFixedSizeBinary(e){e.startObject(1)}static addByteWidth(e,r){e.addFieldInt32(0,r,0)}static endFixedSizeBinary(e){return e.endObject()}static createFixedSizeBinary(e,r){return t.startFixedSizeBinary(e),t.addByteWidth(e,r),t.endFixedSizeBinary(e)}};var wi=class t{constructor(){this.bb=null,this.bb_pos=0}__init(e,r){return this.bb_pos=e,this.bb=r,this}static getRootAsFixedSizeList(e,r){return(r||new t).__init(e.readInt32(e.position())+e.position(),e)}static getSizePrefixedRootAsFixedSizeList(e,r){return e.setPosition(e.position()+4),(r||new t).__init(e.readInt32(e.position())+e.position(),e)}listSize(){let e=this.bb.__offset(this.bb_pos,4);return e?this.bb.readInt32(this.bb_pos+e):0}static startFixedSizeList(e){e.startObject(1)}static addListSize(e,r){e.addFieldInt32(0,r,0)}static endFixedSizeList(e){return e.endObject()}static createFixedSizeList(e,r){return t.startFixedSizeList(e),t.addListSize(e,r),t.endFixedSizeList(e)}};var Mi=class t{constructor(){this.bb=null,this.bb_pos=0}__init(e,r){return this.bb_pos=e,this.bb=r,this}static getRootAsFloatingPoint(e,r){return(r||new t).__init(e.readInt32(e.position())+e.position(),e)}static getSizePrefixedRootAsFloatingPoint(e,r){return e.setPosition(e.position()+4),(r||new t).__init(e.readInt32(e.position())+e.position(),e)}precision(){let e=this.bb.__offset(this.bb_pos,4);return e?this.bb.readInt16(this.bb_pos+e):ze.HALF}static startFloatingPoint(e){e.startObject(1)}static addPrecision(e,r){e.addFieldInt16(0,r,ze.HALF)}static endFloatingPoint(e){return e.endObject()}static createFloatingPoint(e,r){return t.startFloatingPoint(e),t.addPrecision(e,r),t.endFloatingPoint(e)}};var Ii=class t{constructor(){this.bb=null,this.bb_pos=0}__init(e,r){return this.bb_pos=e,this.bb=r,this}static getRootAsInterval(e,r){return(r||new t).__init(e.readInt32(e.position())+e.position(),e)}static getSizePrefixedRootAsInterval(e,r){return e.setPosition(e.position()+4),(r||new t).__init(e.readInt32(e.position())+e.position(),e)}unit(){let e=this.bb.__offset(this.bb_pos,4);return e?this.bb.readInt16(this.bb_pos+e):Ke.YEAR_MONTH}static startInterval(e){e.startObject(1)}static addUnit(e,r){e.addFieldInt16(0,r,Ke.YEAR_MONTH)}static endInterval(e){return e.endObject()}static createInterval(e,r){return t.startInterval(e),t.addUnit(e,r),t.endInterval(e)}};var Ka=class t{constructor(){this.bb=null,this.bb_pos=0}__init(e,r){return this.bb_pos=e,this.bb=r,this}static getRootAsLargeBinary(e,r){return(r||new t).__init(e.readInt32(e.position())+e.position(),e)}static getSizePrefixedRootAsLargeBinary(e,r){return e.setPosition(e.position()+4),(r||new t).__init(e.readInt32(e.position())+e.position(),e)}static startLargeBinary(e){e.startObject(0)}static endLargeBinary(e){return e.endObject()}static createLargeBinary(e){return t.startLargeBinary(e),t.endLargeBinary(e)}};var Xa=class t{constructor(){this.bb=null,this.bb_pos=0}__init(e,r){return this.bb_pos=e,this.bb=r,this}static getRootAsLargeList(e,r){return(r||new t).__init(e.readInt32(e.position())+e.position(),e)}static getSizePrefixedRootAsLargeList(e,r){return e.setPosition(e.position()+4),(r||new t).__init(e.readInt32(e.position())+e.position(),e)}static startLargeList(e){e.startObject(0)}static endLargeList(e){return e.endObject()}static createLargeList(e){return t.startLargeList(e),t.endLargeList(e)}};var Ya=class t{constructor(){this.bb=null,this.bb_pos=0}__init(e,r){return this.bb_pos=e,this.bb=r,this}static getRootAsLargeUtf8(e,r){return(r||new t).__init(e.readInt32(e.position())+e.position(),e)}static getSizePrefixedRootAsLargeUtf8(e,r){return e.setPosition(e.position()+4),(r||new t).__init(e.readInt32(e.position())+e.position(),e)}static startLargeUtf8(e){e.startObject(0)}static endLargeUtf8(e){return e.endObject()}static createLargeUtf8(e){return t.startLargeUtf8(e),t.endLargeUtf8(e)}};var Za=class t{constructor(){this.bb=null,this.bb_pos=0}__init(e,r){return this.bb_pos=e,this.bb=r,this}static getRootAsList(e,r){return(r||new t).__init(e.readInt32(e.position())+e.position(),e)}static getSizePrefixedRootAsList(e,r){return e.setPosition(e.position()+4),(r||new t).__init(e.readInt32(e.position())+e.position(),e)}static startList(e){e.startObject(0)}static endList(e){return e.endObject()}static createList(e){return t.startList(e),t.endList(e)}};var Ai=class t{constructor(){this.bb=null,this.bb_pos=0}__init(e,r){return this.bb_pos=e,this.bb=r,this}static getRootAsMap(e,r){return(r||new t).__init(e.readInt32(e.position())+e.position(),e)}static getSizePrefixedRootAsMap(e,r){return e.setPosition(e.position()+4),(r||new t).__init(e.readInt32(e.position())+e.position(),e)}keysSorted(){let e=this.bb.__offset(this.bb_pos,4);return e?!!this.bb.readInt8(this.bb_pos+e):!1}static startMap(e){e.startObject(1)}static addKeysSorted(e,r){e.addFieldInt8(0,+r,0)}static endMap(e){return e.endObject()}static createMap(e,r){return t.startMap(e),t.addKeysSorted(e,r),t.endMap(e)}};var Ja=class t{constructor(){this.bb=null,this.bb_pos=0}__init(e,r){return this.bb_pos=e,this.bb=r,this}static getRootAsNull(e,r){return(r||new t).__init(e.readInt32(e.position())+e.position(),e)}static getSizePrefixedRootAsNull(e,r){return e.setPosition(e.position()+4),(r||new t).__init(e.readInt32(e.position())+e.position(),e)}static startNull(e){e.startObject(0)}static endNull(e){return e.endObject()}static createNull(e){return t.startNull(e),t.endNull(e)}};var Qa=class t{constructor(){this.bb=null,this.bb_pos=0}__init(e,r){return this.bb_pos=e,this.bb=r,this}static getRootAsStruct_(e,r){return(r||new t).__init(e.readInt32(e.position())+e.position(),e)}static getSizePrefixedRootAsStruct_(e,r){return e.setPosition(e.position()+4),(r||new t).__init(e.readInt32(e.position())+e.position(),e)}static startStruct_(e){e.startObject(0)}static endStruct_(e){return e.endObject()}static createStruct_(e){return t.startStruct_(e),t.endStruct_(e)}};var Un=class t{constructor(){this.bb=null,this.bb_pos=0}__init(e,r){return this.bb_pos=e,this.bb=r,this}static getRootAsTime(e,r){return(r||new t).__init(e.readInt32(e.position())+e.position(),e)}static getSizePrefixedRootAsTime(e,r){return e.setPosition(e.position()+4),(r||new t).__init(e.readInt32(e.position())+e.position(),e)}unit(){let e=this.bb.__offset(this.bb_pos,4);return e?this.bb.readInt16(this.bb_pos+e):K.MILLISECOND}bitWidth(){let e=this.bb.__offset(this.bb_pos,6);return e?this.bb.readInt32(this.bb_pos+e):32}static startTime(e){e.startObject(2)}static addUnit(e,r){e.addFieldInt16(0,r,K.MILLISECOND)}static addBitWidth(e,r){e.addFieldInt32(1,r,32)}static endTime(e){return e.endObject()}static createTime(e,r,n){return t.startTime(e),t.addUnit(e,r),t.addBitWidth(e,n),t.endTime(e)}};var Vn=class t{constructor(){this.bb=null,this.bb_pos=0}__init(e,r){return this.bb_pos=e,this.bb=r,this}static getRootAsTimestamp(e,r){return(r||new t).__init(e.readInt32(e.position())+e.position(),e)}static getSizePrefixedRootAsTimestamp(e,r){return e.setPosition(e.position()+4),(r||new t).__init(e.readInt32(e.position())+e.position(),e)}unit(){let e=this.bb.__offset(this.bb_pos,4);return e?this.bb.readInt16(this.bb_pos+e):K.SECOND}timezone(e){let r=this.bb.__offset(this.bb_pos,6);return r?this.bb.__string(this.bb_pos+r,e):null}static startTimestamp(e){e.startObject(2)}static addUnit(e,r){e.addFieldInt16(0,r,K.SECOND)}static addTimezone(e,r){e.addFieldOffset(1,r,0)}static endTimestamp(e){return e.endObject()}static createTimestamp(e,r,n){return t.startTimestamp(e),t.addUnit(e,r),t.addTimezone(e,n),t.endTimestamp(e)}};var Kr=class t{constructor(){this.bb=null,this.bb_pos=0}__init(e,r){return this.bb_pos=e,this.bb=r,this}static getRootAsUnion(e,r){return(r||new t).__init(e.readInt32(e.position())+e.position(),e)}static getSizePrefixedRootAsUnion(e,r){return e.setPosition(e.position()+4),(r||new t).__init(e.readInt32(e.position())+e.position(),e)}mode(){let e=this.bb.__offset(this.bb_pos,4);return e?this.bb.readInt16(this.bb_pos+e):$e.Sparse}typeIds(e){let r=this.bb.__offset(this.bb_pos,6);return r?this.bb.readInt32(this.bb.__vector(this.bb_pos+r)+e*4):0}typeIdsLength(){let e=this.bb.__offset(this.bb_pos,6);return e?this.bb.__vector_len(this.bb_pos+e):0}typeIdsArray(){let e=this.bb.__offset(this.bb_pos,6);return e?new Int32Array(this.bb.bytes().buffer,this.bb.bytes().byteOffset+this.bb.__vector(this.bb_pos+e),this.bb.__vector_len(this.bb_pos+e)):null}static startUnion(e){e.startObject(2)}static addMode(e,r){e.addFieldInt16(0,r,$e.Sparse)}static addTypeIds(e,r){e.addFieldOffset(1,r,0)}static createTypeIdsVector(e,r){e.startVector(4,r.length,4);for(let n=r.length-1;n>=0;n--)e.addInt32(r[n]);return e.endVector()}static startTypeIdsVector(e,r){e.startVector(4,r,4)}static endUnion(e){return e.endObject()}static createUnion(e,r,n){return t.startUnion(e),t.addMode(e,r),t.addTypeIds(e,n),t.endUnion(e)}};var ec=class t{constructor(){this.bb=null,this.bb_pos=0}__init(e,r){return this.bb_pos=e,this.bb=r,this}static getRootAsUtf8(e,r){return(r||new t).__init(e.readInt32(e.position())+e.position(),e)}static getSizePrefixedRootAsUtf8(e,r){return e.setPosition(e.position()+4),(r||new t).__init(e.readInt32(e.position())+e.position(),e)}static startUtf8(e){e.startObject(0)}static endUtf8(e){return e.endObject()}static createUtf8(e){return t.startUtf8(e),t.endUtf8(e)}};var tc=class t{constructor(){this.bb=null,this.bb_pos=0}__init(e,r){return this.bb_pos=e,this.bb=r,this}static getRootAsUtf8View(e,r){return(r||new t).__init(e.readInt32(e.position())+e.position(),e)}static getSizePrefixedRootAsUtf8View(e,r){return e.setPosition(e.position()+4),(r||new t).__init(e.readInt32(e.position())+e.position(),e)}static startUtf8View(e){e.startObject(0)}static endUtf8View(e){return e.endObject()}static createUtf8View(e){return t.startUtf8View(e),t.endUtf8View(e)}};var Oe;(function(t){t[t.NONE=0]="NONE",t[t.Null=1]="Null",t[t.Int=2]="Int",t[t.FloatingPoint=3]="FloatingPoint",t[t.Binary=4]="Binary",t[t.Utf8=5]="Utf8",t[t.Bool=6]="Bool",t[t.Decimal=7]="Decimal",t[t.Date=8]="Date",t[t.Time=9]="Time",t[t.Timestamp=10]="Timestamp",t[t.Interval=11]="Interval",t[t.List=12]="List",t[t.Struct_=13]="Struct_",t[t.Union=14]="Union",t[t.FixedSizeBinary=15]="FixedSizeBinary",t[t.FixedSizeList=16]="FixedSizeList",t[t.Map=17]="Map",t[t.Duration=18]="Duration",t[t.LargeBinary=19]="LargeBinary",t[t.LargeUtf8=20]="LargeUtf8",t[t.LargeList=21]="LargeList",t[t.RunEndEncoded=22]="RunEndEncoded",t[t.BinaryView=23]="BinaryView",t[t.Utf8View=24]="Utf8View",t[t.ListView=25]="ListView",t[t.LargeListView=26]="LargeListView"})(Oe||(Oe={}));var Ot=class t{constructor(){this.bb=null,this.bb_pos=0}__init(e,r){return this.bb_pos=e,this.bb=r,this}static getRootAsField(e,r){return(r||new t).__init(e.readInt32(e.position())+e.position(),e)}static getSizePrefixedRootAsField(e,r){return e.setPosition(e.position()+4),(r||new t).__init(e.readInt32(e.position())+e.position(),e)}name(e){let r=this.bb.__offset(this.bb_pos,4);return r?this.bb.__string(this.bb_pos+r,e):null}nullable(){let e=this.bb.__offset(this.bb_pos,6);return e?!!this.bb.readInt8(this.bb_pos+e):!1}typeType(){let e=this.bb.__offset(this.bb_pos,8);return e?this.bb.readUint8(this.bb_pos+e):Oe.NONE}type(e){let r=this.bb.__offset(this.bb_pos,10);return r?this.bb.__union(e,this.bb_pos+r):null}dictionary(e){let r=this.bb.__offset(this.bb_pos,12);return r?(e||new mn).__init(this.bb.__indirect(this.bb_pos+r),this.bb):null}children(e,r){let n=this.bb.__offset(this.bb_pos,14);return n?(r||new t).__init(this.bb.__indirect(this.bb.__vector(this.bb_pos+n)+e*4),this.bb):null}childrenLength(){let e=this.bb.__offset(this.bb_pos,14);return e?this.bb.__vector_len(this.bb_pos+e):0}customMetadata(e,r){let n=this.bb.__offset(this.bb_pos,16);return n?(r||new Je).__init(this.bb.__indirect(this.bb.__vector(this.bb_pos+n)+e*4),this.bb):null}customMetadataLength(){let e=this.bb.__offset(this.bb_pos,16);return e?this.bb.__vector_len(this.bb_pos+e):0}static startField(e){e.startObject(7)}static addName(e,r){e.addFieldOffset(0,r,0)}static addNullable(e,r){e.addFieldInt8(1,+r,0)}static addTypeType(e,r){e.addFieldInt8(2,r,Oe.NONE)}static addType(e,r){e.addFieldOffset(3,r,0)}static addDictionary(e,r){e.addFieldOffset(4,r,0)}static addChildren(e,r){e.addFieldOffset(5,r,0)}static createChildrenVector(e,r){e.startVector(4,r.length,4);for(let n=r.length-1;n>=0;n--)e.addOffset(r[n]);return e.endVector()}static startChildrenVector(e,r){e.startVector(4,r,4)}static addCustomMetadata(e,r){e.addFieldOffset(6,r,0)}static createCustomMetadataVector(e,r){e.startVector(4,r.length,4);for(let n=r.length-1;n>=0;n--)e.addOffset(r[n]);return e.endVector()}static startCustomMetadataVector(e,r){e.startVector(4,r,4)}static endField(e){return e.endObject()}};var Yt=class t{constructor(){this.bb=null,this.bb_pos=0}__init(e,r){return this.bb_pos=e,this.bb=r,this}static getRootAsSchema(e,r){return(r||new t).__init(e.readInt32(e.position())+e.position(),e)}static getSizePrefixedRootAsSchema(e,r){return e.setPosition(e.position()+4),(r||new t).__init(e.readInt32(e.position())+e.position(),e)}endianness(){let e=this.bb.__offset(this.bb_pos,4);return e?this.bb.readInt16(this.bb_pos+e):vi.Little}fields(e,r){let n=this.bb.__offset(this.bb_pos,6);return n?(r||new Ot).__init(this.bb.__indirect(this.bb.__vector(this.bb_pos+n)+e*4),this.bb):null}fieldsLength(){let e=this.bb.__offset(this.bb_pos,6);return e?this.bb.__vector_len(this.bb_pos+e):0}customMetadata(e,r){let n=this.bb.__offset(this.bb_pos,8);return n?(r||new Je).__init(this.bb.__indirect(this.bb.__vector(this.bb_pos+n)+e*4),this.bb):null}customMetadataLength(){let e=this.bb.__offset(this.bb_pos,8);return e?this.bb.__vector_len(this.bb_pos+e):0}features(e){let r=this.bb.__offset(this.bb_pos,10);return r?this.bb.readInt64(this.bb.__vector(this.bb_pos+r)+e*8):BigInt(0)}featuresLength(){let e=this.bb.__offset(this.bb_pos,10);return e?this.bb.__vector_len(this.bb_pos+e):0}static startSchema(e){e.startObject(4)}static addEndianness(e,r){e.addFieldInt16(0,r,vi.Little)}static addFields(e,r){e.addFieldOffset(1,r,0)}static createFieldsVector(e,r){e.startVector(4,r.length,4);for(let n=r.length-1;n>=0;n--)e.addOffset(r[n]);return e.endVector()}static startFieldsVector(e,r){e.startVector(4,r,4)}static addCustomMetadata(e,r){e.addFieldOffset(2,r,0)}static createCustomMetadataVector(e,r){e.startVector(4,r.length,4);for(let n=r.length-1;n>=0;n--)e.addOffset(r[n]);return e.endVector()}static startCustomMetadataVector(e,r){e.startVector(4,r,4)}static addFeatures(e,r){e.addFieldOffset(3,r,0)}static createFeaturesVector(e,r){e.startVector(8,r.length,8);for(let n=r.length-1;n>=0;n--)e.addInt64(r[n]);return e.endVector()}static startFeaturesVector(e,r){e.startVector(8,r,8)}static endSchema(e){return e.endObject()}static createSchema(e,r,n,i,s){return t.startSchema(e),t.addEndianness(e,r),t.addFields(e,n),t.addCustomMetadata(e,i),t.addFeatures(e,s),t.endSchema(e)}};var we;(function(t){t[t.NONE=0]="NONE",t[t.Schema=1]="Schema",t[t.DictionaryBatch=2]="DictionaryBatch",t[t.RecordBatch=3]="RecordBatch",t[t.Tensor=4]="Tensor",t[t.SparseTensor=5]="SparseTensor"})(we||(we={}));var S;(function(t){t[t.NONE=0]="NONE",t[t.Null=1]="Null",t[t.Int=2]="Int",t[t.Float=3]="Float",t[t.Binary=4]="Binary",t[t.Utf8=5]="Utf8",t[t.Bool=6]="Bool",t[t.Decimal=7]="Decimal",t[t.Date=8]="Date",t[t.Time=9]="Time",t[t.Timestamp=10]="Timestamp",t[t.Interval=11]="Interval",t[t.List=12]="List",t[t.Struct=13]="Struct",t[t.Union=14]="Union",t[t.FixedSizeBinary=15]="FixedSizeBinary",t[t.FixedSizeList=16]="FixedSizeList",t[t.Map=17]="Map",t[t.Duration=18]="Duration",t[t.LargeBinary=19]="LargeBinary",t[t.LargeUtf8=20]="LargeUtf8",t[t.LargeList=21]="LargeList",t[t.BinaryView=23]="BinaryView",t[t.Utf8View=24]="Utf8View",t[t.Dictionary=-1]="Dictionary",t[t.Int8=-2]="Int8",t[t.Int16=-3]="Int16",t[t.Int32=-4]="Int32",t[t.Int64=-5]="Int64",t[t.Uint8=-6]="Uint8",t[t.Uint16=-7]="Uint16",t[t.Uint32=-8]="Uint32",t[t.Uint64=-9]="Uint64",t[t.Float16=-10]="Float16",t[t.Float32=-11]="Float32",t[t.Float64=-12]="Float64",t[t.DateDay=-13]="DateDay",t[t.DateMillisecond=-14]="DateMillisecond",t[t.TimestampSecond=-15]="TimestampSecond",t[t.TimestampMillisecond=-16]="TimestampMillisecond",t[t.TimestampMicrosecond=-17]="TimestampMicrosecond",t[t.TimestampNanosecond=-18]="TimestampNanosecond",t[t.TimeSecond=-19]="TimeSecond",t[t.TimeMillisecond=-20]="TimeMillisecond",t[t.TimeMicrosecond=-21]="TimeMicrosecond",t[t.TimeNanosecond=-22]="TimeNanosecond",t[t.DenseUnion=-23]="DenseUnion",t[t.SparseUnion=-24]="SparseUnion",t[t.IntervalDayTime=-25]="IntervalDayTime",t[t.IntervalYearMonth=-26]="IntervalYearMonth",t[t.DurationSecond=-27]="DurationSecond",t[t.DurationMillisecond=-28]="DurationMillisecond",t[t.DurationMicrosecond=-29]="DurationMicrosecond",t[t.DurationNanosecond=-30]="DurationNanosecond",t[t.IntervalMonthDayNano=-31]="IntervalMonthDayNano"})(S||(S={}));var hr;(function(t){t[t.OFFSET=0]="OFFSET",t[t.DATA=1]="DATA",t[t.VALIDITY=2]="VALIDITY",t[t.TYPE=3]="TYPE"})(hr||(hr={}));var bm={};sr(bm,{clampRange:()=>oc,createElementComparator:()=>Li,wrapIndex:()=>cs});var Qp={};sr(Qp,{valueToString:()=>Xr});function Xr(t){if(t===null)return"null";if(t===void 0)return"undefined";switch(typeof t){case"number":return`${t}`;case"bigint":return`${t}`;case"string":return`"${t}"`}return typeof t[Symbol.toPrimitive]=="function"?t[Symbol.toPrimitive]("string"):ArrayBuffer.isView(t)?t instanceof BigInt64Array||t instanceof BigUint64Array?`[${[...t].map(e=>Xr(e))}]`:`[${t}]`:ArrayBuffer.isView(t)?`[${t}]`:JSON.stringify(t,(e,r)=>typeof r=="bigint"?`${r}`:r)}var nm={};sr(nm,{BN:()=>nc,bigNumToBigInt:()=>iv,bigNumToNumber:()=>rm,bigNumToString:()=>mo,isArrowBigNumSymbol:()=>nv});function ge(t){if(typeof t=="bigint"&&(t<Number.MIN_SAFE_INTEGER||t>Number.MAX_SAFE_INTEGER))throw new TypeError(`${t} is not safe to convert to a number.`);return Number(t)}function em(t,e){return ge(t/e)+ge(t%e)/ge(e)}var nv=Symbol.for("isArrowBigNum");function Yr(t,...e){return e.length===0?Object.setPrototypeOf(me(this.TypedArray,t),this.constructor.prototype):Object.setPrototypeOf(new this.TypedArray(t,...e),this.constructor.prototype)}Yr.prototype[nv]=!0;Yr.prototype.toJSON=function(){return`"${mo(this)}"`};Yr.prototype.valueOf=function(t){return rm(this,t)};Yr.prototype.toString=function(){return mo(this)};Yr.prototype[Symbol.toPrimitive]=function(t="default"){switch(t){case"number":return rm(this);case"string":return mo(this);case"default":return iv(this)}return mo(this)};function ho(...t){return Yr.apply(this,t)}function po(...t){return Yr.apply(this,t)}function rc(...t){return Yr.apply(this,t)}Object.setPrototypeOf(ho.prototype,Object.create(Int32Array.prototype));Object.setPrototypeOf(po.prototype,Object.create(Uint32Array.prototype));Object.setPrototypeOf(rc.prototype,Object.create(Uint32Array.prototype));Object.assign(ho.prototype,Yr.prototype,{constructor:ho,signed:!0,TypedArray:Int32Array,BigIntArray:BigInt64Array});Object.assign(po.prototype,Yr.prototype,{constructor:po,signed:!1,TypedArray:Uint32Array,BigIntArray:BigUint64Array});Object.assign(rc.prototype,Yr.prototype,{constructor:rc,signed:!0,TypedArray:Uint32Array,BigIntArray:BigUint64Array});var I2=BigInt(4294967296)*BigInt(4294967296),A2=I2-BigInt(1);function rm(t,e){let{buffer:r,byteOffset:n,byteLength:i,signed:s}=t,o=new BigUint64Array(r,n,i/8),a=s&&o.at(-1)&BigInt(1)<<BigInt(63),c=BigInt(0),l=0;if(a){for(let u of o)c|=(u^A2)*(BigInt(1)<<BigInt(64*l++));c*=BigInt(-1),c-=BigInt(1)}else for(let u of o)c|=u*(BigInt(1)<<BigInt(64*l++));if(typeof e=="number"&&e>0){let u=BigInt("1".padEnd(e+1,"0")),f=c/u,h=a?-(c%u):c%u,d=ge(f),p=`${h}`.padStart(e,"0");return+`${a&&d===0?"-":""}${d}.${p}`}return ge(c)}function mo(t){if(t.byteLength===8)return`${new t.BigIntArray(t.buffer,t.byteOffset,1)[0]}`;if(!t.signed)return tm(t);let e=new Uint16Array(t.buffer,t.byteOffset,t.byteLength/2);if(new Int16Array([e.at(-1)])[0]>=0)return tm(t);e=e.slice();let n=1;for(let s=0;s<e.length;s++){let o=e[s],a=~o+n;e[s]=a,n&=o===0?1:0}return`-${tm(e)}`}function iv(t){return t.byteLength===8?new t.BigIntArray(t.buffer,t.byteOffset,1)[0]:mo(t)}function tm(t){let e="",r=new Uint32Array(2),n=new Uint16Array(t.buffer,t.byteOffset,t.byteLength/2),i=new Uint32Array((n=new Uint16Array(n).reverse()).buffer),s=-1,o=n.length-1;do{for(r[0]=n[s=0];s<o;)n[s++]=r[1]=r[0]/10,r[0]=(r[0]-r[1]*10<<16)+n[s];n[s]=r[1]=r[0]/10,r[0]=r[0]-r[1]*10,e=`${r[0]}${e}`}while(i[0]||i[1]||i[2]||i[3]);return e??"0"}var nc=class t{static new(e,r){switch(r){case!0:return new ho(e);case!1:return new po(e)}switch(e.constructor){case Int8Array:case Int16Array:case Int32Array:case BigInt64Array:return new ho(e)}return e.byteLength===16?new rc(e):new po(e)}static signed(e){return new ho(e)}static unsigned(e){return new po(e)}static decimal(e){return new rc(e)}constructor(e,r){return t.new(e,r)}};var sv,ov,av,cv,lv,uv,fv,hv,dv,pv,mv,gv,yv,bv,vv,_v,xv,Sv,wv,Mv,Iv,Av,Tv,Ev,Cv,Lv=Symbol.for("apache-arrow/DataType"),G=class t{static isDataType(e){return e?.[Lv]===!0}static isNull(e){return e?.typeId===S.Null}static isInt(e){return e?.typeId===S.Int}static isFloat(e){return e?.typeId===S.Float}static isBinary(e){return e?.typeId===S.Binary}static isBinaryView(e){return e?.typeId===S.BinaryView}static isLargeBinary(e){return e?.typeId===S.LargeBinary}static isUtf8(e){return e?.typeId===S.Utf8}static isUtf8View(e){return e?.typeId===S.Utf8View}static isLargeUtf8(e){return e?.typeId===S.LargeUtf8}static isBool(e){return e?.typeId===S.Bool}static isDecimal(e){return e?.typeId===S.Decimal}static isDate(e){return e?.typeId===S.Date}static isTime(e){return e?.typeId===S.Time}static isTimestamp(e){return e?.typeId===S.Timestamp}static isInterval(e){return e?.typeId===S.Interval}static isDuration(e){return e?.typeId===S.Duration}static isList(e){return e?.typeId===S.List}static isLargeList(e){return e?.typeId===S.LargeList}static isStruct(e){return e?.typeId===S.Struct}static isUnion(e){return e?.typeId===S.Union}static isFixedSizeBinary(e){return e?.typeId===S.FixedSizeBinary}static isFixedSizeList(e){return e?.typeId===S.FixedSizeList}static isMap(e){return e?.typeId===S.Map}static isDictionary(e){return e?.typeId===S.Dictionary}static isDenseUnion(e){return t.isUnion(e)&&e.mode===$e.Dense}static isSparseUnion(e){return t.isUnion(e)&&e.mode===$e.Sparse}constructor(e){this.typeId=e}};sv=Symbol.toStringTag;G[sv]=(t=>(t.children=null,t.ArrayType=Array,t.OffsetArrayType=Int32Array,t[Lv]=!0,t[Symbol.toStringTag]="DataType"))(G.prototype);var It=class extends G{constructor(){super(S.Null)}toString(){return"Null"}};ov=Symbol.toStringTag;It[ov]=(t=>t[Symbol.toStringTag]="Null")(It.prototype);var ht=class extends G{constructor(e,r){super(S.Int),this.isSigned=e,this.bitWidth=r}get ArrayType(){switch(this.bitWidth){case 8:return this.isSigned?Int8Array:Uint8Array;case 16:return this.isSigned?Int16Array:Uint16Array;case 32:return this.isSigned?Int32Array:Uint32Array;case 64:return this.isSigned?BigInt64Array:BigUint64Array}throw new Error(`Unrecognized ${this[Symbol.toStringTag]} type`)}toString(){return`${this.isSigned?"I":"Ui"}nt${this.bitWidth}`}};av=Symbol.toStringTag;ht[av]=(t=>(t.isSigned=null,t.bitWidth=null,t[Symbol.toStringTag]="Int"))(ht.prototype);var ts=class extends ht{constructor(){super(!0,8)}get ArrayType(){return Int8Array}},rs=class extends ht{constructor(){super(!0,16)}get ArrayType(){return Int16Array}},Wt=class extends ht{constructor(){super(!0,32)}get ArrayType(){return Int32Array}},kn=class extends ht{constructor(){super(!0,64)}get ArrayType(){return BigInt64Array}},ns=class extends ht{constructor(){super(!1,8)}get ArrayType(){return Uint8Array}},is=class extends ht{constructor(){super(!1,16)}get ArrayType(){return Uint16Array}},ss=class extends ht{constructor(){super(!1,32)}get ArrayType(){return Uint32Array}},os=class extends ht{constructor(){super(!1,64)}get ArrayType(){return BigUint64Array}};Object.defineProperty(ts.prototype,"ArrayType",{value:Int8Array});Object.defineProperty(rs.prototype,"ArrayType",{value:Int16Array});Object.defineProperty(Wt.prototype,"ArrayType",{value:Int32Array});Object.defineProperty(kn.prototype,"ArrayType",{value:BigInt64Array});Object.defineProperty(ns.prototype,"ArrayType",{value:Uint8Array});Object.defineProperty(is.prototype,"ArrayType",{value:Uint16Array});Object.defineProperty(ss.prototype,"ArrayType",{value:Uint32Array});Object.defineProperty(os.prototype,"ArrayType",{value:BigUint64Array});var dr=class extends G{constructor(e){super(S.Float),this.precision=e}get ArrayType(){switch(this.precision){case ze.HALF:return Uint16Array;case ze.SINGLE:return Float32Array;case ze.DOUBLE:return Float64Array}throw new Error(`Unrecognized ${this[Symbol.toStringTag]} type`)}toString(){return`Float${this.precision<<5||16}`}};cv=Symbol.toStringTag;dr[cv]=(t=>(t.precision=null,t[Symbol.toStringTag]="Float"))(dr.prototype);var ic=class extends dr{constructor(){super(ze.HALF)}},as=class extends dr{constructor(){super(ze.SINGLE)}},Zr=class extends dr{constructor(){super(ze.DOUBLE)}};Object.defineProperty(ic.prototype,"ArrayType",{value:Uint16Array});Object.defineProperty(as.prototype,"ArrayType",{value:Float32Array});Object.defineProperty(Zr.prototype,"ArrayType",{value:Float64Array});var yn=class extends G{constructor(){super(S.Binary)}toString(){return"Binary"}};lv=Symbol.toStringTag;yn[lv]=(t=>(t.ArrayType=Uint8Array,t[Symbol.toStringTag]="Binary"))(yn.prototype);var de=class extends G{constructor(){super(S.BinaryView)}toString(){return"BinaryView"}};uv=Symbol.toStringTag;de.ELEMENT_WIDTH=16;de.INLINE_CAPACITY=12;de.LENGTH_OFFSET=0;de.INLINE_OFFSET=4;de.BUFFER_INDEX_OFFSET=8;de.BUFFER_OFFSET_OFFSET=12;de[uv]=(t=>(t.ArrayType=Uint8Array,t[Symbol.toStringTag]="BinaryView"))(de.prototype);var bn=class extends G{constructor(){super(S.LargeBinary)}toString(){return"LargeBinary"}};fv=Symbol.toStringTag;bn[fv]=(t=>(t.ArrayType=Uint8Array,t.OffsetArrayType=BigInt64Array,t[Symbol.toStringTag]="LargeBinary"))(bn.prototype);var Er=class extends G{constructor(){super(S.Utf8)}toString(){return"Utf8"}};hv=Symbol.toStringTag;Er[hv]=(t=>(t.ArrayType=Uint8Array,t[Symbol.toStringTag]="Utf8"))(Er.prototype);var Zt=class extends G{constructor(){super(S.Utf8View)}toString(){return"Utf8View"}};dv=Symbol.toStringTag;Zt.ELEMENT_WIDTH=de.ELEMENT_WIDTH;Zt.INLINE_CAPACITY=de.INLINE_CAPACITY;Zt[dv]=(t=>(t.ArrayType=Uint8Array,t[Symbol.toStringTag]="Utf8View"))(Zt.prototype);var vn=class extends G{constructor(){super(S.LargeUtf8)}toString(){return"LargeUtf8"}};pv=Symbol.toStringTag;vn[pv]=(t=>(t.ArrayType=Uint8Array,t.OffsetArrayType=BigInt64Array,t[Symbol.toStringTag]="LargeUtf8"))(vn.prototype);var Cr=class extends G{constructor(){super(S.Bool)}toString(){return"Bool"}};mv=Symbol.toStringTag;Cr[mv]=(t=>(t.ArrayType=Uint8Array,t[Symbol.toStringTag]="Bool"))(Cr.prototype);var _n=class extends G{constructor(e,r,n=128){super(S.Decimal),this.scale=e,this.precision=r,this.bitWidth=n}toString(){return`Decimal[${this.precision}e${this.scale>0?"+":""}${this.scale}]`}};gv=Symbol.toStringTag;_n[gv]=(t=>(t.scale=null,t.precision=null,t.ArrayType=Uint32Array,t[Symbol.toStringTag]="Decimal"))(_n.prototype);var xn=class extends G{constructor(e){super(S.Date),this.unit=e}toString(){return`Date${(this.unit+1)*32}<${ct[this.unit]}>`}get ArrayType(){return this.unit===ct.DAY?Int32Array:BigInt64Array}};yv=Symbol.toStringTag;xn[yv]=(t=>(t.unit=null,t[Symbol.toStringTag]="Date"))(xn.prototype);var Sn=class extends G{constructor(e,r){super(S.Time),this.unit=e,this.bitWidth=r}toString(){return`Time${this.bitWidth}<${K[this.unit]}>`}get ArrayType(){switch(this.bitWidth){case 32:return Int32Array;case 64:return BigInt64Array}throw new Error(`Unrecognized ${this[Symbol.toStringTag]} type`)}};bv=Symbol.toStringTag;Sn[bv]=(t=>(t.unit=null,t.bitWidth=null,t[Symbol.toStringTag]="Time"))(Sn.prototype);var Jr=class extends G{constructor(e,r){super(S.Timestamp),this.unit=e,this.timezone=r}toString(){return`Timestamp<${K[this.unit]}${this.timezone?`, ${this.timezone}`:""}>`}};vv=Symbol.toStringTag;Jr[vv]=(t=>(t.unit=null,t.timezone=null,t.ArrayType=BigInt64Array,t[Symbol.toStringTag]="Timestamp"))(Jr.prototype);var go=class extends Jr{constructor(e){super(K.MILLISECOND,e)}};var wn=class extends G{constructor(e){super(S.Interval),this.unit=e}toString(){return`Interval<${Ke[this.unit]}>`}};_v=Symbol.toStringTag;wn[_v]=(t=>(t.unit=null,t.ArrayType=Int32Array,t[Symbol.toStringTag]="Interval"))(wn.prototype);var Mn=class extends G{constructor(e){super(S.Duration),this.unit=e}toString(){return`Duration<${K[this.unit]}>`}};xv=Symbol.toStringTag;Mn[xv]=(t=>(t.unit=null,t.ArrayType=BigInt64Array,t[Symbol.toStringTag]="Duration"))(Mn.prototype);var lt=class extends G{constructor(e){super(S.List),this.children=[e]}toString(){return`List<${this.valueType}>`}get valueType(){return this.children[0].type}get valueField(){return this.children[0]}get ArrayType(){return this.valueType.ArrayType}};Sv=Symbol.toStringTag;lt[Sv]=(t=>(t.children=null,t[Symbol.toStringTag]="List"))(lt.prototype);var Lr=class extends G{constructor(e){super(S.LargeList),this.children=[e]}toString(){return`LargeList<${this.valueType}>`}get valueType(){return this.children[0].type}get valueField(){return this.children[0]}get ArrayType(){return this.valueType.ArrayType}};wv=Symbol.toStringTag;Lr[wv]=(t=>(t.children=null,t.OffsetArrayType=BigInt64Array,t[Symbol.toStringTag]="LargeList"))(Lr.prototype);var Ue=class extends G{constructor(e){super(S.Struct),this.children=e}toString(){return`Struct<{${this.children.map(e=>`${e.name}:${e.type}`).join(", ")}}>`}};Mv=Symbol.toStringTag;Ue[Mv]=(t=>(t.children=null,t[Symbol.toStringTag]="Struct"))(Ue.prototype);var Rr=class extends G{constructor(e,r,n){super(S.Union),this.mode=e,this.children=n,this.typeIds=r=Int32Array.from(r),this.typeIdToChildIndex=r.reduce((i,s,o)=>(i[s]=o)&&i||i,Object.create(null))}toString(){return`${this[Symbol.toStringTag]}<${this.children.map(e=>`${e.type}`).join(" | ")}>`}};Iv=Symbol.toStringTag;Rr[Iv]=(t=>(t.mode=null,t.typeIds=null,t.children=null,t.typeIdToChildIndex=null,t.ArrayType=Int8Array,t[Symbol.toStringTag]="Union"))(Rr.prototype);var In=class extends G{constructor(e){super(S.FixedSizeBinary),this.byteWidth=e}toString(){return`FixedSizeBinary[${this.byteWidth}]`}};Av=Symbol.toStringTag;In[Av]=(t=>(t.byteWidth=null,t.ArrayType=Uint8Array,t[Symbol.toStringTag]="FixedSizeBinary"))(In.prototype);var At=class extends G{constructor(e,r){super(S.FixedSizeList),this.listSize=e,this.children=[r]}get valueType(){return this.children[0].type}get valueField(){return this.children[0]}get ArrayType(){return this.valueType.ArrayType}toString(){return`FixedSizeList[${this.listSize}]<${this.valueType}>`}};Tv=Symbol.toStringTag;At[Tv]=(t=>(t.children=null,t.listSize=null,t[Symbol.toStringTag]="FixedSizeList"))(At.prototype);var Br=class extends G{constructor(e,r=!1){var n,i,s;if(super(S.Map),this.children=[e],this.keysSorted=r,e&&(e.name="entries",!((n=e?.type)===null||n===void 0)&&n.children)){let o=(i=e?.type)===null||i===void 0?void 0:i.children[0];o&&(o.name="key");let a=(s=e?.type)===null||s===void 0?void 0:s.children[1];a&&(a.name="value")}}get keyType(){return this.children[0].type.children[0].type}get valueType(){return this.children[0].type.children[1].type}get childType(){return this.children[0].type}toString(){return`Map<{${this.children[0].type.children.map(e=>`${e.name}:${e.type}`).join(", ")}}>`}};Ev=Symbol.toStringTag;Br[Ev]=(t=>(t.children=null,t.keysSorted=null,t[Symbol.toStringTag]="Map_"))(Br.prototype);var T2=(t=>()=>++t)(-1),Ut=class extends G{constructor(e,r,n,i){super(S.Dictionary),this.indices=r,this.dictionary=e,this.isOrdered=i||!1,this.id=n==null?T2():ge(n)}get children(){return this.dictionary.children}get valueType(){return this.dictionary}get ArrayType(){return this.dictionary.ArrayType}toString(){return`Dictionary<${this.indices}, ${this.dictionary}>`}};Cv=Symbol.toStringTag;Ut[Cv]=(t=>(t.id=null,t.indices=null,t.isOrdered=null,t.dictionary=null,t[Symbol.toStringTag]="Dictionary"))(Ut.prototype);function pr(t){let e=t;switch(t.typeId){case S.Decimal:return t.bitWidth/32;case S.Interval:return e.unit===Ke.MONTH_DAY_NANO?4:1+e.unit;case S.BinaryView:case S.Utf8View:return 16;case S.FixedSizeList:return e.listSize;case S.FixedSizeBinary:return e.byteWidth;default:return 1}}var ie=class{visitMany(e,...r){return e.map((n,i)=>this.visit(n,...r.map(s=>s[i])))}visit(...e){return this.getVisitFn(e[0],!1).apply(this,e)}getVisitFn(e,r=!0){return E2(this,e,r)}getVisitFnByTypeId(e,r=!0){return yo(this,e,r)}visitNull(e,...r){return null}visitBool(e,...r){return null}visitInt(e,...r){return null}visitFloat(e,...r){return null}visitUtf8(e,...r){return null}visitLargeUtf8(e,...r){return null}visitUtf8View(e,...r){return null}visitBinary(e,...r){return null}visitLargeBinary(e,...r){return null}visitBinaryView(e,...r){return null}visitFixedSizeBinary(e,...r){return null}visitDate(e,...r){return null}visitTimestamp(e,...r){return null}visitTime(e,...r){return null}visitDecimal(e,...r){return null}visitList(e,...r){return null}visitLargeList(e,...r){return null}visitStruct(e,...r){return null}visitUnion(e,...r){return null}visitDictionary(e,...r){return null}visitInterval(e,...r){return null}visitDuration(e,...r){return null}visitFixedSizeList(e,...r){return null}visitMap(e,...r){return null}};function E2(t,e,r=!0){return typeof e=="number"?yo(t,e,r):typeof e=="string"&&e in S?yo(t,S[e],r):e&&e instanceof G?yo(t,Bv(e),r):e?.type&&e.type instanceof G?yo(t,Bv(e.type),r):yo(t,S.NONE,r)}function yo(t,e,r=!0){let n=null;switch(e){case S.Null:n=t.visitNull;break;case S.Bool:n=t.visitBool;break;case S.Int:n=t.visitInt;break;case S.Int8:n=t.visitInt8||t.visitInt;break;case S.Int16:n=t.visitInt16||t.visitInt;break;case S.Int32:n=t.visitInt32||t.visitInt;break;case S.Int64:n=t.visitInt64||t.visitInt;break;case S.Uint8:n=t.visitUint8||t.visitInt;break;case S.Uint16:n=t.visitUint16||t.visitInt;break;case S.Uint32:n=t.visitUint32||t.visitInt;break;case S.Uint64:n=t.visitUint64||t.visitInt;break;case S.Float:n=t.visitFloat;break;case S.Float16:n=t.visitFloat16||t.visitFloat;break;case S.Float32:n=t.visitFloat32||t.visitFloat;break;case S.Float64:n=t.visitFloat64||t.visitFloat;break;case S.Utf8:n=t.visitUtf8;break;case S.LargeUtf8:n=t.visitLargeUtf8;break;case S.Utf8View:n=t.visitUtf8View||t.visitUtf8;break;case S.Binary:n=t.visitBinary;break;case S.LargeBinary:n=t.visitLargeBinary;break;case S.BinaryView:n=t.visitBinaryView||t.visitBinary;break;case S.FixedSizeBinary:n=t.visitFixedSizeBinary;break;case S.Date:n=t.visitDate;break;case S.DateDay:n=t.visitDateDay||t.visitDate;break;case S.DateMillisecond:n=t.visitDateMillisecond||t.visitDate;break;case S.Timestamp:n=t.visitTimestamp;break;case S.TimestampSecond:n=t.visitTimestampSecond||t.visitTimestamp;break;case S.TimestampMillisecond:n=t.visitTimestampMillisecond||t.visitTimestamp;break;case S.TimestampMicrosecond:n=t.visitTimestampMicrosecond||t.visitTimestamp;break;case S.TimestampNanosecond:n=t.visitTimestampNanosecond||t.visitTimestamp;break;case S.Time:n=t.visitTime;break;case S.TimeSecond:n=t.visitTimeSecond||t.visitTime;break;case S.TimeMillisecond:n=t.visitTimeMillisecond||t.visitTime;break;case S.TimeMicrosecond:n=t.visitTimeMicrosecond||t.visitTime;break;case S.TimeNanosecond:n=t.visitTimeNanosecond||t.visitTime;break;case S.Decimal:n=t.visitDecimal;break;case S.List:n=t.visitList;break;case S.LargeList:n=t.visitLargeList;break;case S.Struct:n=t.visitStruct;break;case S.Union:n=t.visitUnion;break;case S.DenseUnion:n=t.visitDenseUnion||t.visitUnion;break;case S.SparseUnion:n=t.visitSparseUnion||t.visitUnion;break;case S.Dictionary:n=t.visitDictionary;break;case S.Interval:n=t.visitInterval;break;case S.IntervalDayTime:n=t.visitIntervalDayTime||t.visitInterval;break;case S.IntervalYearMonth:n=t.visitIntervalYearMonth||t.visitInterval;break;case S.IntervalMonthDayNano:n=t.visitIntervalMonthDayNano||t.visitInterval;break;case S.Duration:n=t.visitDuration;break;case S.DurationSecond:n=t.visitDurationSecond||t.visitDuration;break;case S.DurationMillisecond:n=t.visitDurationMillisecond||t.visitDuration;break;case S.DurationMicrosecond:n=t.visitDurationMicrosecond||t.visitDuration;break;case S.DurationNanosecond:n=t.visitDurationNanosecond||t.visitDuration;break;case S.FixedSizeList:n=t.visitFixedSizeList;break;case S.Map:n=t.visitMap;break}if(typeof n=="function")return n;if(!r)return()=>null;throw new Error(`Unrecognized type '${S[e]}'`)}function Bv(t){switch(t.typeId){case S.Null:return S.Null;case S.Int:{let{bitWidth:e,isSigned:r}=t;switch(e){case 8:return r?S.Int8:S.Uint8;case 16:return r?S.Int16:S.Uint16;case 32:return r?S.Int32:S.Uint32;case 64:return r?S.Int64:S.Uint64}return S.Int}case S.Float:switch(t.precision){case ze.HALF:return S.Float16;case ze.SINGLE:return S.Float32;case ze.DOUBLE:return S.Float64}return S.Float;case S.Binary:return S.Binary;case S.LargeBinary:return S.LargeBinary;case S.BinaryView:return S.BinaryView;case S.Utf8:return S.Utf8;case S.LargeUtf8:return S.LargeUtf8;case S.Utf8View:return S.Utf8View;case S.Bool:return S.Bool;case S.Decimal:return S.Decimal;case S.Time:switch(t.unit){case K.SECOND:return S.TimeSecond;case K.MILLISECOND:return S.TimeMillisecond;case K.MICROSECOND:return S.TimeMicrosecond;case K.NANOSECOND:return S.TimeNanosecond}return S.Time;case S.Timestamp:switch(t.unit){case K.SECOND:return S.TimestampSecond;case K.MILLISECOND:return S.TimestampMillisecond;case K.MICROSECOND:return S.TimestampMicrosecond;case K.NANOSECOND:return S.TimestampNanosecond}return S.Timestamp;case S.Date:switch(t.unit){case ct.DAY:return S.DateDay;case ct.MILLISECOND:return S.DateMillisecond}return S.Date;case S.Interval:switch(t.unit){case Ke.DAY_TIME:return S.IntervalDayTime;case Ke.YEAR_MONTH:return S.IntervalYearMonth;case Ke.MONTH_DAY_NANO:return S.IntervalMonthDayNano}return S.Interval;case S.Duration:switch(t.unit){case K.SECOND:return S.DurationSecond;case K.MILLISECOND:return S.DurationMillisecond;case K.MICROSECOND:return S.DurationMicrosecond;case K.NANOSECOND:return S.DurationNanosecond}return S.Duration;case S.Map:return S.Map;case S.List:return S.List;case S.LargeList:return S.LargeList;case S.Struct:return S.Struct;case S.Union:switch(t.mode){case $e.Dense:return S.DenseUnion;case $e.Sparse:return S.SparseUnion}return S.Union;case S.FixedSizeBinary:return S.FixedSizeBinary;case S.FixedSizeList:return S.FixedSizeList;case S.Dictionary:return S.Dictionary}throw new Error(`Unrecognized type '${S[t.typeId]}'`)}ie.prototype.visitInt8=null;ie.prototype.visitInt16=null;ie.prototype.visitInt32=null;ie.prototype.visitInt64=null;ie.prototype.visitUint8=null;ie.prototype.visitUint16=null;ie.prototype.visitUint32=null;ie.prototype.visitUint64=null;ie.prototype.visitFloat16=null;ie.prototype.visitFloat32=null;ie.prototype.visitFloat64=null;ie.prototype.visitDateDay=null;ie.prototype.visitDateMillisecond=null;ie.prototype.visitTimestampSecond=null;ie.prototype.visitTimestampMillisecond=null;ie.prototype.visitTimestampMicrosecond=null;ie.prototype.visitTimestampNanosecond=null;ie.prototype.visitTimeSecond=null;ie.prototype.visitTimeMillisecond=null;ie.prototype.visitTimeMicrosecond=null;ie.prototype.visitTimeNanosecond=null;ie.prototype.visitDenseUnion=null;ie.prototype.visitSparseUnion=null;ie.prototype.visitIntervalDayTime=null;ie.prototype.visitIntervalYearMonth=null;ie.prototype.visitIntervalMonthDayNano=null;ie.prototype.visitDuration=null;ie.prototype.visitDurationSecond=null;ie.prototype.visitDurationMillisecond=null;ie.prototype.visitDurationMicrosecond=null;ie.prototype.visitDurationNanosecond=null;var im={};sr(im,{float64ToUint16:()=>sc,uint16ToFloat64:()=>Uu});var Fv=new Float64Array(1),bo=new Uint32Array(Fv.buffer);function Uu(t){let e=(t&31744)>>10,r=(t&1023)/1024,n=Math.pow(-1,(t&32768)>>15);switch(e){case 31:return n*(r?Number.NaN:1/0);case 0:return n*(r?6103515625e-14*r:0)}return n*Math.pow(2,e-15)*(1+r)}function sc(t){if(t!==t)return 32256;Fv[0]=t;let e=(bo[1]&2147483648)>>16&65535,r=bo[1]&2146435072,n=0;return r>=1089470464?bo[0]>0?r=31744:(r=(r&2080374784)>>16,n=(bo[1]&1048575)>>10):r<=1056964608?(n=1048576+(bo[1]&1048575),n=1048576+(n<<(r>>20)-998)>>21,r=0):(r=r-1056964608>>10,n=(bo[1]&1048575)+512>>10),e|r|n&65535}var ne=class extends ie{};function ae(t){return(e,r,n)=>{if(e.setValid(r,n!=null))return t(e,r,n)}}var C2=(t,e,r)=>{t[e]=Math.floor(r/864e5)},Nv=(t,e,r,n)=>{if(r+1<e.length){let i=ge(e[r]),s=ge(e[r+1]);t.set(n.subarray(0,s-i),i)}},L2=({offset:t,values:e},r,n)=>{let i=t+r;n?e[i>>3]|=1<<i%8:e[i>>3]&=~(1<<i%8)},Gn=({values:t},e,r)=>{t[e]=r},sm=({values:t},e,r)=>{t[e]=r},Dv=({values:t},e,r)=>{t[e]=sc(r)},R2=(t,e,r)=>{switch(t.type.precision){case ze.HALF:return Dv(t,e,r);case ze.SINGLE:case ze.DOUBLE:return sm(t,e,r)}},Vu=({values:t},e,r)=>{C2(t,e,r.valueOf())},ku=({values:t},e,r)=>{t[e]=BigInt(r)},om=({stride:t,values:e},r,n)=>{e.set(n.subarray(0,t),t*r)},Pv=({values:t,valueOffsets:e},r,n)=>Nv(t,e,r,n),B2=t=>{let e=t.variadicBuffers;return(!Array.isArray(e)||Object.isFrozen(e))&&(e=Array.from(e),t.variadicBuffers=e),e},Ov=(t,e,r)=>{var n,i,s,o;let a=t.values;if(!a)throw new Error("BinaryView data is missing view buffer");let c=de.ELEMENT_WIDTH,l=e*c,u=l+c;if(l<0||u>a.length)throw new RangeError(`BinaryView index ${e} out of bounds`);a.fill(0,l,u);let f=new DataView(a.buffer,a.byteOffset+l,c),h=r.length;if(f.setInt32(de.LENGTH_OFFSET,h,!0),h<=de.INLINE_CAPACITY){a.set(r,l+de.INLINE_OFFSET);return}let d=((n=r[0])!==null&&n!==void 0?n:0)|((i=r[1])!==null&&i!==void 0?i:0)<<8|((s=r[2])!==null&&s!==void 0?s:0)<<16|((o=r[3])!==null&&o!==void 0?o:0)<<24;f.setUint32(de.INLINE_OFFSET,d>>>0,!0);let p=B2(t),m=r.slice(),g=p.push(m)-1;f.setInt32(de.BUFFER_INDEX_OFFSET,g,!0),f.setInt32(de.BUFFER_OFFSET_OFFSET,0,!0)},F2=(t,e,r)=>{let n=r instanceof Uint8Array?r:new Uint8Array(r);Ov(t,e,n)},Uv=({values:t,valueOffsets:e},r,n)=>Nv(t,e,r,ur(n)),N2=(t,e,r)=>{let n=ur(r);Ov(t,e,n)},am=(t,e,r)=>{t.type.unit===ct.DAY?Vu(t,e,r):ku(t,e,r)},Gu=({values:t},e,r)=>{t[e]=BigInt(r/1e3)},zu=({values:t},e,r)=>{t[e]=BigInt(r)},ju=({values:t},e,r)=>{t[e]=BigInt(r*1e3)},Hu=({values:t},e,r)=>{t[e]=BigInt(r*1e6)},cm=(t,e,r)=>{switch(t.type.unit){case K.SECOND:return Gu(t,e,r);case K.MILLISECOND:return zu(t,e,r);case K.MICROSECOND:return ju(t,e,r);case K.NANOSECOND:return Hu(t,e,r)}},$u=({values:t},e,r)=>{t[e]=r},Wu=({values:t},e,r)=>{t[e]=r},qu=({values:t},e,r)=>{t[e]=r},Ku=({values:t},e,r)=>{t[e]=r},lm=(t,e,r)=>{switch(t.type.unit){case K.SECOND:return $u(t,e,r);case K.MILLISECOND:return Wu(t,e,r);case K.MICROSECOND:return qu(t,e,r);case K.NANOSECOND:return Ku(t,e,r)}},um=({values:t,stride:e},r,n)=>{t.set(n.subarray(0,e),e*r)},Vv=(t,e,r)=>{let n=t.children[0],i=t.valueOffsets,s=Dt.getVisitFn(n),o=ge(i[e]),a=ge(i[e+1]);if(Array.isArray(r))for(let c=-1,l=o;l<a;)s(n,l++,r[++c]);else for(let c=-1,l=o;l<a;)s(n,l++,r.get(++c))},D2=(t,e,r)=>{let n=t.children[0],{valueOffsets:i}=t,s=Dt.getVisitFn(n),{[e]:o,[e+1]:a}=i,c=r instanceof Map?r.entries():Object.entries(r);for(let l of c)if(s(n,o,l),++o>=a)break},P2=(t,e)=>(r,n,i,s)=>n&&r(n,t,e[s]),O2=(t,e)=>(r,n,i,s)=>n&&r(n,t,e.get(s)),U2=(t,e)=>(r,n,i,s)=>n&&r(n,t,e.get(i.name)),V2=(t,e)=>(r,n,i,s)=>n&&r(n,t,e[i.name]),k2=(t,e,r)=>{let n=t.type.children.map(s=>Dt.getVisitFn(s.type)),i=r instanceof Map?U2(e,r):r instanceof X?O2(e,r):Array.isArray(r)?P2(e,r):V2(e,r);t.type.children.forEach((s,o)=>i(n[o],t.children[o],s,o))},G2=(t,e,r)=>{t.type.mode===$e.Dense?kv(t,e,r):Gv(t,e,r)},kv=(t,e,r)=>{let n=t.type.typeIdToChildIndex[t.typeIds[e]],i=t.children[n];Dt.visit(i,t.valueOffsets[e],r)},Gv=(t,e,r)=>{let n=t.type.typeIdToChildIndex[t.typeIds[e]],i=t.children[n];Dt.visit(i,e,r)},z2=(t,e,r)=>{var n;(n=t.dictionary)===null||n===void 0||n.set(t.values[e],r)},fm=(t,e,r)=>{switch(t.type.unit){case Ke.YEAR_MONTH:return Yu(t,e,r);case Ke.DAY_TIME:return Xu(t,e,r);case Ke.MONTH_DAY_NANO:return Zu(t,e,r)}},Xu=({values:t},e,r)=>{t.set(r.subarray(0,2),2*e)},Yu=({values:t},e,r)=>{t[e]=r[0]*12+r[1]%12},Zu=({values:t,stride:e},r,n)=>{t.set(n.subarray(0,e),e*r)},Ju=({values:t},e,r)=>{t[e]=r},Qu=({values:t},e,r)=>{t[e]=r},ef=({values:t},e,r)=>{t[e]=r},tf=({values:t},e,r)=>{t[e]=r},hm=(t,e,r)=>{switch(t.type.unit){case K.SECOND:return Ju(t,e,r);case K.MILLISECOND:return Qu(t,e,r);case K.MICROSECOND:return ef(t,e,r);case K.NANOSECOND:return tf(t,e,r)}},j2=(t,e,r)=>{let{stride:n}=t,i=t.children[0],s=Dt.getVisitFn(i);if(Array.isArray(r))for(let o=-1,a=e*n;++o<n;)s(i,a+o,r[o]);else for(let o=-1,a=e*n;++o<n;)s(i,a+o,r.get(o))};ne.prototype.visitBool=ae(L2);ne.prototype.visitInt=ae(Gn);ne.prototype.visitInt8=ae(Gn);ne.prototype.visitInt16=ae(Gn);ne.prototype.visitInt32=ae(Gn);ne.prototype.visitInt64=ae(Gn);ne.prototype.visitUint8=ae(Gn);ne.prototype.visitUint16=ae(Gn);ne.prototype.visitUint32=ae(Gn);ne.prototype.visitUint64=ae(Gn);ne.prototype.visitFloat=ae(R2);ne.prototype.visitFloat16=ae(Dv);ne.prototype.visitFloat32=ae(sm);ne.prototype.visitFloat64=ae(sm);ne.prototype.visitUtf8=ae(Uv);ne.prototype.visitLargeUtf8=ae(Uv);ne.prototype.visitUtf8View=ae(N2);ne.prototype.visitBinary=ae(Pv);ne.prototype.visitLargeBinary=ae(Pv);ne.prototype.visitBinaryView=ae(F2);ne.prototype.visitFixedSizeBinary=ae(om);ne.prototype.visitDate=ae(am);ne.prototype.visitDateDay=ae(Vu);ne.prototype.visitDateMillisecond=ae(ku);ne.prototype.visitTimestamp=ae(cm);ne.prototype.visitTimestampSecond=ae(Gu);ne.prototype.visitTimestampMillisecond=ae(zu);ne.prototype.visitTimestampMicrosecond=ae(ju);ne.prototype.visitTimestampNanosecond=ae(Hu);ne.prototype.visitTime=ae(lm);ne.prototype.visitTimeSecond=ae($u);ne.prototype.visitTimeMillisecond=ae(Wu);ne.prototype.visitTimeMicrosecond=ae(qu);ne.prototype.visitTimeNanosecond=ae(Ku);ne.prototype.visitDecimal=ae(um);ne.prototype.visitList=ae(Vv);ne.prototype.visitLargeList=ae(Vv);ne.prototype.visitStruct=ae(k2);ne.prototype.visitUnion=ae(G2);ne.prototype.visitDenseUnion=ae(kv);ne.prototype.visitSparseUnion=ae(Gv);ne.prototype.visitDictionary=ae(z2);ne.prototype.visitInterval=ae(fm);ne.prototype.visitIntervalDayTime=ae(Xu);ne.prototype.visitIntervalYearMonth=ae(Yu);ne.prototype.visitIntervalMonthDayNano=ae(Zu);ne.prototype.visitDuration=ae(hm);ne.prototype.visitDurationSecond=ae(Ju);ne.prototype.visitDurationMillisecond=ae(Qu);ne.prototype.visitDurationMicrosecond=ae(ef);ne.prototype.visitDurationNanosecond=ae(tf);ne.prototype.visitFixedSizeList=ae(j2);ne.prototype.visitMap=ae(D2);var Dt=new ne;var Qr=Symbol.for("parent"),vo=Symbol.for("rowIndex"),Ti=class{constructor(e,r){return this[Qr]=e,this[vo]=r,new Proxy(this,H2)}toArray(){return Object.values(this.toJSON())}toJSON(){let e=this[vo],r=this[Qr],n=r.type.children,i={};for(let s=-1,o=n.length;++s<o;)i[n[s].name]=dt.visit(r.children[s],e);return i}toString(){return`{${[...this].map(([e,r])=>`${Xr(e)}: ${Xr(r)}`).join(", ")}}`}[Symbol.for("nodejs.util.inspect.custom")](){return this.toString()}[Symbol.iterator](){return new dm(this[Qr],this[vo])}},dm=class{constructor(e,r){this.childIndex=0,this.children=e.children,this.rowIndex=r,this.childFields=e.type.children,this.numChildren=this.childFields.length}[Symbol.iterator](){return this}next(){let e=this.childIndex;return e<this.numChildren?(this.childIndex=e+1,{done:!1,value:[this.childFields[e].name,dt.visit(this.children[e],this.rowIndex)]}):{done:!0,value:null}}};Object.defineProperties(Ti.prototype,{[Symbol.toStringTag]:{enumerable:!1,configurable:!1,value:"Row"},[Qr]:{writable:!0,enumerable:!1,configurable:!1,value:null},[vo]:{writable:!0,enumerable:!1,configurable:!1,value:-1}});var pm=class{isExtensible(){return!1}deleteProperty(){return!1}preventExtensions(){return!0}ownKeys(e){return e[Qr].type.children.map(r=>r.name)}has(e,r){return e[Qr].type.children.some(n=>n.name===r)}getOwnPropertyDescriptor(e,r){if(e[Qr].type.children.some(n=>n.name===r))return{writable:!0,enumerable:!0,configurable:!0}}get(e,r){if(Reflect.has(e,r))return e[r];let n=e[Qr].type.children.findIndex(i=>i.name===r);if(n!==-1){let i=dt.visit(e[Qr].children[n],e[vo]);return Reflect.set(e,r,i),i}}set(e,r,n){let i=e[Qr].type.children.findIndex(s=>s.name===r);return i!==-1?(Dt.visit(e[Qr].children[i],e[vo],n),Reflect.set(e,r,n)):Reflect.has(e,r)||typeof r=="symbol"?Reflect.set(e,r,n):!1}},H2=new pm;var J=class extends ie{};function se(t){return(e,r)=>e.getValid(r)?t(e,r):null}var $2=(t,e)=>864e5*t[e],_o=16,W2=12,q2=(t,e)=>null,zv=(t,e,r)=>{if(r+1>=e.length)return null;let n=ge(e[r]),i=ge(e[r+1]);return t.subarray(n,i)},K2=({offset:t,values:e},r)=>{let n=t+r;return(e[n>>3]&1<<n%8)!==0},jv=({values:t},e)=>$2(t,e),Hv=({values:t},e)=>ge(t[e]),Ei=({stride:t,values:e},r)=>e[t*r],X2=({stride:t,values:e},r)=>Uu(e[t*r]),$v=({values:t},e)=>t[e],Y2=({stride:t,values:e},r)=>e.subarray(t*r,t*(r+1)),Wv=({values:t,valueOffsets:e},r)=>zv(t,e,r),qv=(t,e)=>{var r;let n=t.values;if(!n)throw new Error("BinaryView data is missing view buffer");let i=e*_o,s=i+_o;if(i<0||s>n.length)throw new Error(`BinaryView data buffer is too short: expected ${_o} bytes, got ${Math.max(0,n.length-i)}`);let o=n.subarray(i,s);if(o.length<_o)throw new Error(`BinaryView data buffer is too short: expected ${_o} bytes, got ${o.length}`);let a=new DataView(n.buffer,o.byteOffset,_o),c=a.getInt32(0,!0);if(c<=0)return new Uint8Array(0);if(c<=W2)return o.subarray(4,4+c);let l=a.getInt32(8,!0),u=a.getInt32(12,!0),f=(r=t.variadicBuffers)===null||r===void 0?void 0:r[l];if(!f)throw new Error(`BinaryView variadic buffer ${l} is missing`);return f.subarray(u,u+c)},Z2=(t,e)=>qv(t,e),Kv=({values:t,valueOffsets:e},r)=>{let n=zv(t,e,r);return n!==null?co(n):null},J2=(t,e)=>{let r=qv(t,e);return co(r)},Q2=({values:t},e)=>t[e],eE=({type:t,values:e},r)=>t.precision!==ze.HALF?e[r]:Uu(e[r]),tE=(t,e)=>t.type.unit===ct.DAY?jv(t,e):Hv(t,e),Xv=({values:t},e)=>1e3*ge(t[e]),Yv=({values:t},e)=>ge(t[e]),Zv=({values:t},e)=>em(t[e],BigInt(1e3)),Jv=({values:t},e)=>em(t[e],BigInt(1e6)),rE=(t,e)=>{switch(t.type.unit){case K.SECOND:return Xv(t,e);case K.MILLISECOND:return Yv(t,e);case K.MICROSECOND:return Zv(t,e);case K.NANOSECOND:return Jv(t,e)}},Qv=({values:t},e)=>t[e],e_=({values:t},e)=>t[e],t_=({values:t},e)=>t[e],r_=({values:t},e)=>t[e],nE=(t,e)=>{switch(t.type.unit){case K.SECOND:return Qv(t,e);case K.MILLISECOND:return e_(t,e);case K.MICROSECOND:return t_(t,e);case K.NANOSECOND:return r_(t,e)}},iE=({values:t,stride:e},r)=>nc.decimal(t.subarray(e*r,e*(r+1))),n_=(t,e)=>{let{valueOffsets:r,stride:n,children:i}=t,s=ge(r[e*n]),o=ge(r[e*n+1]),c=i[0].slice(s,o-s);return new X([c])},sE=(t,e)=>{let{valueOffsets:r,children:n}=t,{[e]:i,[e+1]:s}=r,o=n[0];return new An(o.slice(i,s-i))},oE=(t,e)=>new Ti(t,e),aE=(t,e)=>t.type.mode===$e.Dense?i_(t,e):s_(t,e),i_=(t,e)=>{let r=t.type.typeIdToChildIndex[t.typeIds[e]],n=t.children[r];return dt.visit(n,t.valueOffsets[e])},s_=(t,e)=>{let r=t.type.typeIdToChildIndex[t.typeIds[e]],n=t.children[r];return dt.visit(n,e)},cE=(t,e)=>{var r;return(r=t.dictionary)===null||r===void 0?void 0:r.get(t.values[e])},lE=(t,e)=>t.type.unit===Ke.MONTH_DAY_NANO?c_(t,e):t.type.unit===Ke.DAY_TIME?o_(t,e):a_(t,e),o_=({values:t},e)=>t.subarray(2*e,2*(e+1)),a_=({values:t},e)=>{let r=t[e],n=new Int32Array(2);return n[0]=Math.trunc(r/12),n[1]=Math.trunc(r%12),n},c_=({values:t},e)=>t.subarray(4*e,4*(e+1)),l_=({values:t},e)=>t[e],u_=({values:t},e)=>t[e],f_=({values:t},e)=>t[e],h_=({values:t},e)=>t[e],uE=(t,e)=>{switch(t.type.unit){case K.SECOND:return l_(t,e);case K.MILLISECOND:return u_(t,e);case K.MICROSECOND:return f_(t,e);case K.NANOSECOND:return h_(t,e)}},fE=(t,e)=>{let{stride:r,children:n}=t,s=n[0].slice(e*r,r);return new X([s])};J.prototype.visitNull=se(q2);J.prototype.visitBool=se(K2);J.prototype.visitInt=se(Q2);J.prototype.visitInt8=se(Ei);J.prototype.visitInt16=se(Ei);J.prototype.visitInt32=se(Ei);J.prototype.visitInt64=se($v);J.prototype.visitUint8=se(Ei);J.prototype.visitUint16=se(Ei);J.prototype.visitUint32=se(Ei);J.prototype.visitUint64=se($v);J.prototype.visitFloat=se(eE);J.prototype.visitFloat16=se(X2);J.prototype.visitFloat32=se(Ei);J.prototype.visitFloat64=se(Ei);J.prototype.visitUtf8=se(Kv);J.prototype.visitLargeUtf8=se(Kv);J.prototype.visitUtf8View=se(J2);J.prototype.visitBinary=se(Wv);J.prototype.visitLargeBinary=se(Wv);J.prototype.visitBinaryView=se(Z2);J.prototype.visitFixedSizeBinary=se(Y2);J.prototype.visitDate=se(tE);J.prototype.visitDateDay=se(jv);J.prototype.visitDateMillisecond=se(Hv);J.prototype.visitTimestamp=se(rE);J.prototype.visitTimestampSecond=se(Xv);J.prototype.visitTimestampMillisecond=se(Yv);J.prototype.visitTimestampMicrosecond=se(Zv);J.prototype.visitTimestampNanosecond=se(Jv);J.prototype.visitTime=se(nE);J.prototype.visitTimeSecond=se(Qv);J.prototype.visitTimeMillisecond=se(e_);J.prototype.visitTimeMicrosecond=se(t_);J.prototype.visitTimeNanosecond=se(r_);J.prototype.visitDecimal=se(iE);J.prototype.visitList=se(n_);J.prototype.visitLargeList=se(n_);J.prototype.visitStruct=se(oE);J.prototype.visitUnion=se(aE);J.prototype.visitDenseUnion=se(i_);J.prototype.visitSparseUnion=se(s_);J.prototype.visitDictionary=se(cE);J.prototype.visitInterval=se(lE);J.prototype.visitIntervalDayTime=se(o_);J.prototype.visitIntervalYearMonth=se(a_);J.prototype.visitIntervalMonthDayNano=se(c_);J.prototype.visitDuration=se(uE);J.prototype.visitDurationSecond=se(l_);J.prototype.visitDurationMillisecond=se(u_);J.prototype.visitDurationMicrosecond=se(f_);J.prototype.visitDurationNanosecond=se(h_);J.prototype.visitFixedSizeList=se(fE);J.prototype.visitMap=se(sE);var dt=new J;var Ci=Symbol.for("keys"),So=Symbol.for("vals"),xo=Symbol.for("kKeysAsStrings"),mm=Symbol.for("_kKeysAsStrings"),An=class{constructor(e){return this[Ci]=new X([e.children[0]]).memoize(),this[So]=e.children[1],new Proxy(this,new ym)}get[xo](){return this[mm]||(this[mm]=Array.from(this[Ci].toArray(),String))}[Symbol.iterator](){return new gm(this[Ci],this[So])}get size(){return this[Ci].length}toArray(){return Object.values(this.toJSON())}toJSON(){let e=this[Ci],r=this[So],n={};for(let i=-1,s=e.length;++i<s;)n[e.get(i)]=dt.visit(r,i);return n}toString(){return`{${[...this].map(([e,r])=>`${Xr(e)}: ${Xr(r)}`).join(", ")}}`}[Symbol.for("nodejs.util.inspect.custom")](){return this.toString()}},gm=class{constructor(e,r){this.keys=e,this.vals=r,this.keyIndex=0,this.numKeys=e.length}[Symbol.iterator](){return this}next(){let e=this.keyIndex;return e===this.numKeys?{done:!0,value:null}:(this.keyIndex++,{done:!1,value:[this.keys.get(e),dt.visit(this.vals,e)]})}},ym=class{isExtensible(){return!1}deleteProperty(){return!1}preventExtensions(){return!0}ownKeys(e){return e[xo]}has(e,r){return e[xo].includes(r)}getOwnPropertyDescriptor(e,r){if(e[xo].indexOf(r)!==-1)return{writable:!0,enumerable:!0,configurable:!0}}get(e,r){if(Reflect.has(e,r))return e[r];let n=e[xo].indexOf(r);if(n!==-1){let i=dt.visit(Reflect.get(e,So),n);return Reflect.set(e,r,i),i}}set(e,r,n){let i=e[xo].indexOf(r);return i!==-1?(Dt.visit(Reflect.get(e,So),i,n),Reflect.set(e,r,n)):Reflect.has(e,r)?Reflect.set(e,r,n):!1}};Object.defineProperties(An.prototype,{[Symbol.toStringTag]:{enumerable:!1,configurable:!1,value:"Row"},[Ci]:{writable:!0,enumerable:!1,configurable:!1,value:null},[So]:{writable:!0,enumerable:!1,configurable:!1,value:null},[mm]:{writable:!0,enumerable:!1,configurable:!1,value:null}});var d_;function oc(t,e,r,n){let{length:i=0}=t,s=typeof e!="number"?0:e,o=typeof r!="number"?i:r;return s<0&&(s=(s%i+i)%i),o<0&&(o=(o%i+i)%i),o<s&&(d_=s,s=o,o=d_),o>i&&(o=i),n?n(t,s,o):[s,o]}var cs=(t,e)=>t<0?e+t:t,p_=t=>t!==t;function Li(t){if(typeof t!=="object"||t===null)return p_(t)?p_:r=>r===t;if(t instanceof Date){let r=t.valueOf();return n=>n instanceof Date?n.valueOf()===r:!1}return ArrayBuffer.isView(t)?r=>r?Xp(t,r):!1:t instanceof Map?dE(t):Array.isArray(t)?hE(t):t instanceof X?pE(t):mE(t,!0)}function hE(t){let e=[];for(let r=-1,n=t.length;++r<n;)e[r]=Li(t[r]);return rf(e)}function dE(t){let e=-1,r=[];for(let n of t.values())r[++e]=Li(n);return rf(r)}function pE(t){let e=[];for(let r=-1,n=t.length;++r<n;)e[r]=Li(t.get(r));return rf(e)}function mE(t,e=!1){let r=Object.keys(t);if(!e&&r.length===0)return()=>!1;let n=[];for(let i=-1,s=r.length;++i<s;)n[i]=Li(t[r[i]]);return rf(n,r)}function rf(t,e){return r=>{if(!r||typeof r!="object")return!1;switch(r.constructor){case Array:return gE(t,r);case Map:return m_(t,r,r.keys());case An:case Ti:case Object:case void 0:return m_(t,r,e||Object.keys(r))}return r instanceof X?yE(t,r):!1}}function gE(t,e){let r=t.length;if(e.length!==r)return!1;for(let n=-1;++n<r;)if(!t[n](e[n]))return!1;return!0}function yE(t,e){let r=t.length;if(e.length!==r)return!1;for(let n=-1;++n<r;)if(!t[n](e.get(n)))return!1;return!0}function m_(t,e,r){let n=r[Symbol.iterator](),i=e instanceof Map?e.keys():Object.keys(e)[Symbol.iterator](),s=e instanceof Map?e.values():Object.values(e)[Symbol.iterator](),o=0,a=t.length,c=s.next(),l=n.next(),u=i.next();for(;o<a&&!l.done&&!u.done&&!c.done&&!(l.value!==u.value||!t[o](c.value));++o,l=n.next(),u=i.next(),c=s.next());return o===a&&l.done&&u.done&&c.done?!0:(n.return&&n.return(),i.return&&i.return(),s.return&&s.return(),!1)}var vm={};sr(vm,{BitIterator:()=>ls,getBit:()=>g_,getBool:()=>sf,packBools:()=>fs,popcnt_array:()=>y_,popcnt_bit_range:()=>ac,popcnt_uint32:()=>nf,setBool:()=>bE,truncateBitmap:()=>us});function sf(t,e,r,n){return(r&1<<n)!==0}function g_(t,e,r,n){return(r&1<<n)>>n}function bE(t,e,r){return r?!!(t[e>>3]|=1<<e%8)||!0:!(t[e>>3]&=~(1<<e%8))&&!1}function us(t,e,r){let n=r.byteLength+7&-8;if(t>0||r.byteLength<n){let i=new Uint8Array(n);return i.set(t%8===0?r.subarray(t>>3):fs(new ls(r,t,e,null,sf)).subarray(0,n)),i}return r}function fs(t){let e=[],r=0,n=0,i=0;for(let o of t)o&&(i|=1<<n),++n===8&&(e[r++]=i,i=n=0);(r===0||n>0)&&(e[r++]=i);let s=new Uint8Array(e.length+7&-8);return s.set(e),s}var ls=class{constructor(e,r,n,i,s){this.bytes=e,this.length=n,this.context=i,this.get=s,this.bit=r%8,this.byteIndex=r>>3,this.byte=e[this.byteIndex++],this.index=0}next(){return this.index<this.length?(this.bit===8&&(this.bit=0,this.byte=this.bytes[this.byteIndex++]),{value:this.get(this.context,this.index++,this.byte,this.bit++)}):{done:!0,value:null}}[Symbol.iterator](){return this}};function ac(t,e,r){if(r-e<=0)return 0;if(r-e<8){let s=0;for(let o of new ls(t,e,r-e,t,g_))s+=o;return s}let n=r>>3<<3,i=e+(e%8===0?0:8-e%8);return ac(t,e,i)+ac(t,n,r)+y_(t,i>>3,n-i>>3)}function y_(t,e,r){let n=0,i=Math.trunc(e),s=new DataView(t.buffer,t.byteOffset,t.byteLength),o=r===void 0?t.byteLength:i+r;for(;o-i>=4;)n+=nf(s.getUint32(i)),i+=4;for(;o-i>=2;)n+=nf(s.getUint16(i)),i+=2;for(;o-i>=1;)n+=nf(s.getUint8(i)),i+=1;return n}function nf(t){let e=Math.trunc(t);return e=e-(e>>>1&1431655765),e=(e&858993459)+(e>>>2&858993459),(e+(e>>>4)&252645135)*16843009>>>24}var vE=-1,b_=Symbol.for("apache-arrow/Data"),pe=class t{static isData(e){return e?.[b_]===!0}get typeId(){return this.type.typeId}get ArrayType(){return this.type.ArrayType}get buffers(){return[this.valueOffsets,this.values,this.nullBitmap,this.typeIds]}get nullable(){if(this._nullCount!==0){let{type:e}=this;return G.isSparseUnion(e)?this.children.some(r=>r.nullable):G.isDenseUnion(e)?this.children.some(r=>r.nullable):this.nullBitmap&&this.nullBitmap.byteLength>0}return!0}get byteLength(){let e=0,{valueOffsets:r,values:n,nullBitmap:i,typeIds:s}=this;return r&&(e+=r.byteLength),n&&(e+=n.byteLength),i&&(e+=i.byteLength),s&&(e+=s.byteLength),e+=this.variadicBuffers.reduce((o,a)=>{var c;return o+((c=a?.byteLength)!==null&&c!==void 0?c:0)},0),this.children.reduce((o,a)=>o+a.byteLength,e)}get nullCount(){if(G.isUnion(this.type))return this.children.reduce((n,i)=>n+i.nullCount,0);let e=this._nullCount,r;return e<=vE&&(r=this.nullBitmap)&&(this._nullCount=e=r.length===0?0:this.length-ac(r,this.offset,this.offset+this.length)),e}constructor(e,r,n,i,s,o=[],a,c=[]){var l;this.type=e,this.children=o,this.dictionary=a,this.offset=Math.floor(Math.max(r||0,0)),this.length=Math.floor(Math.max(n||0,0)),this._nullCount=Math.floor(Math.max(i||0,-1));let u;s instanceof t?(this.stride=s.stride,this.values=s.values,this.typeIds=s.typeIds,this.nullBitmap=s.nullBitmap,this.valueOffsets=s.valueOffsets,this.variadicBuffers=s.variadicBuffers):(this.stride=pr(e),s&&((u=s[0])&&(this.valueOffsets=u),(u=s[1])&&(this.values=u),(u=s[2])&&(this.nullBitmap=u),(u=s[3])&&(this.typeIds=u)),this.variadicBuffers=c),(l=this.variadicBuffers)!==null&&l!==void 0||(this.variadicBuffers=[])}getValid(e){let{type:r}=this;if(G.isUnion(r)){let n=r,i=this.typeIds[e],s=n.typeIdToChildIndex[i],o=this.children[s],a=this.valueOffsets,c=n.mode===$e.Dense&&a?Number(a[e]):e;return o.getValid(c)}if(this.nullable&&this.nullCount>0){let n=this.offset+e;return(this.nullBitmap[n>>3]&1<<n%8)!==0}return!0}setValid(e,r){let n,{type:i}=this;if(G.isUnion(i)){let s=i,o=this.typeIds[e],a=s.typeIdToChildIndex[o],c=this.children[a],l=this.valueOffsets,u=s.mode===$e.Dense&&l?Number(l[e]):e;n=c.getValid(u),c.setValid(u,r)}else{let{nullBitmap:s}=this,{offset:o,length:a}=this,c=o+e,l=1<<c%8,u=c>>3;(!s||s.byteLength<=u)&&(s=new Uint8Array((o+a+63&-64)>>3).fill(255),this.nullCount>0?(s.set(us(o,a,this.nullBitmap),0),Object.assign(this,{nullBitmap:s})):Object.assign(this,{nullBitmap:s,_nullCount:0}));let f=s[u];n=(f&l)!==0,s[u]=r?f|l:f&~l}return n!==!!r&&(this._nullCount=this.nullCount+(r?-1:1)),r}clone(e=this.type,r=this.offset,n=this.length,i=this._nullCount,s=this,o=this.children,a=this.variadicBuffers){return new t(e,r,n,i,s,o,this.dictionary,a)}slice(e,r){let{stride:n,typeId:i,children:s}=this,o=+(this._nullCount===0)-1,a=i===16?n:1,c=this._sliceBuffers(e,r,n,i);return this.clone(this.type,this.offset+e,r,o,c,s.length===0||this.valueOffsets?s:this._sliceChildren(s,a*e,a*r),this.variadicBuffers)}_changeLengthAndBackfillNullBitmap(e){if(this.typeId===S.Null)return this.clone(this.type,0,e,0,this.buffers,this.children,this.variadicBuffers);let{length:r,nullCount:n}=this,i=new Uint8Array((e+63&-64)>>3).fill(255,0,r>>3);i[r>>3]=(1<<r-(r&-8))-1,n>0&&i.set(us(this.offset,r,this.nullBitmap),0);let s=this.buffers;return s[hr.VALIDITY]=i,this.clone(this.type,0,e,n+(e-r),s,this.children,this.variadicBuffers)}_sliceBuffers(e,r,n,i){let s,{buffers:o}=this;if((s=o[hr.TYPE])&&(o[hr.TYPE]=s.subarray(e,e+r)),G.isBinaryView(this.type)||G.isUtf8View(this.type)){let a=de.ELEMENT_WIDTH;(s=o[hr.DATA])&&(o[hr.DATA]=s.subarray(e*a,(e+r)*a))}else(s=o[hr.OFFSET])&&(o[hr.OFFSET]=s.subarray(e,e+r+1))||(s=o[hr.DATA])&&(o[hr.DATA]=i===6?s:s.subarray(n*e,n*(e+r)));return o}_sliceChildren(e,r,n){return e.map(i=>i.slice(r,n))}};pe.prototype.children=Object.freeze([]);pe.prototype[b_]=!0;Object.defineProperty(pe,Symbol.hasInstance,{value:function(e){return Function.prototype[Symbol.hasInstance].call(this,e)||this===pe&&pe.isData(e)}});var _m=class t extends ie{visit(e){return this.getVisitFn(e.type).call(this,e)}visitNull(e){let{["type"]:r,["offset"]:n=0,["length"]:i=0}=e;return new pe(r,n,i,i)}visitBool(e){let{["type"]:r,["offset"]:n=0}=e,i=Z(e.nullBitmap),s=me(r.ArrayType,e.data),{["length"]:o=s.length>>3,["nullCount"]:a=e.nullBitmap?-1:0}=e;return new pe(r,n,o,a,[void 0,s,i])}visitInt(e){let{["type"]:r,["offset"]:n=0}=e,i=Z(e.nullBitmap),s=me(r.ArrayType,e.data),{["length"]:o=s.length,["nullCount"]:a=e.nullBitmap?-1:0}=e;return new pe(r,n,o,a,[void 0,s,i])}visitFloat(e){let{["type"]:r,["offset"]:n=0}=e,i=Z(e.nullBitmap),s=me(r.ArrayType,e.data),{["length"]:o=s.length,["nullCount"]:a=e.nullBitmap?-1:0}=e;return new pe(r,n,o,a,[void 0,s,i])}visitUtf8(e){let{["type"]:r,["offset"]:n=0}=e,i=Z(e.data),s=Z(e.nullBitmap),o=Ji(e.valueOffsets),{["length"]:a=o.length-1,["nullCount"]:c=e.nullBitmap?-1:0}=e;return new pe(r,n,a,c,[o,i,s])}visitUtf8View(e){var r;let{["type"]:n,["offset"]:i=0}=e,s=me(n.ArrayType,e.views),o=Z(e.nullBitmap),a=(e.variadicBuffers||[]).map(u=>Z(u)),c=(r=e.length)!==null&&r!==void 0?r:Math.trunc(s.length/Zt.ELEMENT_WIDTH),l=e.nullBitmap?-1:0;return new pe(n,i,c,l,[void 0,s,o],[],void 0,a)}visitLargeUtf8(e){let{["type"]:r,["offset"]:n=0}=e,i=Z(e.data),s=Z(e.nullBitmap),o=za(e.valueOffsets),{["length"]:a=o.length-1,["nullCount"]:c=e.nullBitmap?-1:0}=e;return new pe(r,n,a,c,[o,i,s])}visitBinary(e){let{["type"]:r,["offset"]:n=0}=e,i=Z(e.data),s=Z(e.nullBitmap),o=Ji(e.valueOffsets),{["length"]:a=o.length-1,["nullCount"]:c=e.nullBitmap?-1:0}=e;return new pe(r,n,a,c,[o,i,s])}visitBinaryView(e){var r;let{["type"]:n,["offset"]:i=0}=e,s=me(n.ArrayType,e.views),o=Z(e.nullBitmap),a=(e.variadicBuffers||[]).map(u=>Z(u)),c=(r=e.length)!==null&&r!==void 0?r:Math.trunc(s.length/de.ELEMENT_WIDTH),l=e.nullBitmap?-1:0;return new pe(n,i,c,l,[void 0,s,o],[],void 0,a)}visitLargeBinary(e){let{["type"]:r,["offset"]:n=0}=e,i=Z(e.data),s=Z(e.nullBitmap),o=za(e.valueOffsets),{["length"]:a=o.length-1,["nullCount"]:c=e.nullBitmap?-1:0}=e;return new pe(r,n,a,c,[o,i,s])}visitFixedSizeBinary(e){let{["type"]:r,["offset"]:n=0}=e,i=Z(e.nullBitmap),s=me(r.ArrayType,e.data),{["length"]:o=s.length/pr(r),["nullCount"]:a=e.nullBitmap?-1:0}=e;return new pe(r,n,o,a,[void 0,s,i])}visitDate(e){let{["type"]:r,["offset"]:n=0}=e,i=Z(e.nullBitmap),s=me(r.ArrayType,e.data),{["length"]:o=s.length/pr(r),["nullCount"]:a=e.nullBitmap?-1:0}=e;return new pe(r,n,o,a,[void 0,s,i])}visitTimestamp(e){let{["type"]:r,["offset"]:n=0}=e,i=Z(e.nullBitmap),s=me(r.ArrayType,e.data),{["length"]:o=s.length/pr(r),["nullCount"]:a=e.nullBitmap?-1:0}=e;return new pe(r,n,o,a,[void 0,s,i])}visitTime(e){let{["type"]:r,["offset"]:n=0}=e,i=Z(e.nullBitmap),s=me(r.ArrayType,e.data),{["length"]:o=s.length/pr(r),["nullCount"]:a=e.nullBitmap?-1:0}=e;return new pe(r,n,o,a,[void 0,s,i])}visitDecimal(e){let{["type"]:r,["offset"]:n=0}=e,i=Z(e.nullBitmap),s=me(r.ArrayType,e.data),{["length"]:o=s.length/pr(r),["nullCount"]:a=e.nullBitmap?-1:0}=e;return new pe(r,n,o,a,[void 0,s,i])}visitList(e){let{["type"]:r,["offset"]:n=0,["child"]:i}=e,s=Z(e.nullBitmap),o=Ji(e.valueOffsets),{["length"]:a=o.length-1,["nullCount"]:c=e.nullBitmap?-1:0}=e;return new pe(r,n,a,c,[o,void 0,s],[i])}visitLargeList(e){let{["type"]:r,["offset"]:n=0,["child"]:i}=e,s=Z(e.nullBitmap),o=za(e.valueOffsets),{["length"]:a=o.length-1,["nullCount"]:c=e.nullBitmap?-1:0}=e;return new pe(r,n,a,c,[o,void 0,s],[i])}visitStruct(e){let{["type"]:r,["offset"]:n=0,["children"]:i=[]}=e,s=Z(e.nullBitmap),{length:o=i.reduce((c,{length:l})=>Math.max(c,l),0),nullCount:a=e.nullBitmap?-1:0}=e;return new pe(r,n,o,a,[void 0,void 0,s],i)}visitUnion(e){let{["type"]:r,["offset"]:n=0,["children"]:i=[]}=e,s=me(r.ArrayType,e.typeIds),{["length"]:o=s.length,["nullCount"]:a=-1}=e;if(G.isSparseUnion(r))return new pe(r,n,o,a,[void 0,void 0,void 0,s],i);let c=Ji(e.valueOffsets);return new pe(r,n,o,a,[c,void 0,void 0,s],i)}visitDictionary(e){let{["type"]:r,["offset"]:n=0}=e,i=Z(e.nullBitmap),s=me(r.indices.ArrayType,e.data),{["dictionary"]:o=new X([new t().visit({type:r.dictionary})])}=e,{["length"]:a=s.length,["nullCount"]:c=e.nullBitmap?-1:0}=e;return new pe(r,n,a,c,[void 0,s,i],[],o)}visitInterval(e){let{["type"]:r,["offset"]:n=0}=e,i=Z(e.nullBitmap),s=me(r.ArrayType,e.data),{["length"]:o=s.length/pr(r),["nullCount"]:a=e.nullBitmap?-1:0}=e;return new pe(r,n,o,a,[void 0,s,i])}visitDuration(e){let{["type"]:r,["offset"]:n=0}=e,i=Z(e.nullBitmap),s=me(r.ArrayType,e.data),{["length"]:o=s.length,["nullCount"]:a=e.nullBitmap?-1:0}=e;return new pe(r,n,o,a,[void 0,s,i])}visitFixedSizeList(e){let{["type"]:r,["offset"]:n=0,["child"]:i=new t().visit({type:r.valueType})}=e,s=Z(e.nullBitmap),{["length"]:o=i.length/pr(r),["nullCount"]:a=e.nullBitmap?-1:0}=e;return new pe(r,n,o,a,[void 0,void 0,s],[i])}visitMap(e){let{["type"]:r,["offset"]:n=0,["child"]:i=new t().visit({type:r.childType})}=e,s=Z(e.nullBitmap),o=Ji(e.valueOffsets),{["length"]:a=o.length-1,["nullCount"]:c=e.nullBitmap?-1:0}=e;return new pe(r,n,a,c,[o,void 0,s],[i])}},_E=new _m;function q(t){return _E.visit(t)}var cc=class{constructor(e=0,r){this.numChunks=e,this.getChunkIterator=r,this.chunkIndex=0,this.chunkIterator=this.getChunkIterator(0)}next(){for(;this.chunkIndex<this.numChunks;){let e=this.chunkIterator.next();if(!e.done)return e;++this.chunkIndex<this.numChunks&&(this.chunkIterator=this.getChunkIterator(this.chunkIndex))}return{done:!0,value:null}}[Symbol.iterator](){return this}};function v_(t){return t.some(e=>e.nullable)}function of(t){return t.reduce((e,r)=>e+r.nullCount,0)}function af(t){return t.reduce((e,r,n)=>(e[n+1]=e[n]+r.length,e),new Uint32Array(t.length+1))}function cf(t,e,r,n){let i=[];for(let s=-1,o=t.length;++s<o;){let a=t[s],c=e[s],{length:l}=a;if(c>=n)break;if(r>=c+l)continue;if(c>=r&&c+l<=n){i.push(a);continue}let u=Math.max(0,r-c),f=Math.min(n-c,l);i.push(a.slice(u,f-u))}return i.length===0&&i.push(t[0].slice(0,0)),i}function xm(t,e,r,n){let i=0,s=0,o=e.length-1;do{if(i>=o-1)return r<e[o]?n(t,i,r-e[i]):null;s=i+Math.trunc((o-i)*.5),r<e[s]?o=s:i=s}while(i<o)}function lc(t,e){return t.getValid(e)}function wo(t){function e(r,n,i){return t(r[n],i)}return function(r){let n=this.data;return xm(n,this._offsets,r,e)}}function lf(t){let e;function r(n,i,s){return t(n[i],s,e)}return function(n,i){let s=this.data;e=i;let o=xm(s,this._offsets,n,r);return e=void 0,o}}function uf(t){let e;function r(n,i,s){let o=s,a=0,c=0;for(let l=i-1,u=n.length;++l<u;){let f=n[l];if(~(a=t(f,e,o)))return c+a;o=0,c+=f.length}return-1}return function(n,i){e=n;let s=this.data,o=typeof i!="number"?r(s,0,0):xm(s,this._offsets,i,r);return e=void 0,o}}var Q=class extends ie{};function xE(t,e){return e===null&&t.length>0?0:-1}function SE(t,e){let{nullBitmap:r}=t;if(!r||t.nullCount<=0)return-1;let n=0;for(let i of new ls(r,t.offset+(e||0),t.length,r,sf)){if(!i)return n;++n}return-1}function fe(t,e,r){if(e===void 0)return-1;if(e===null)switch(t.typeId){case S.Union:break;case S.Dictionary:break;default:return SE(t,r)}let n=dt.getVisitFn(t),i=Li(e);for(let s=(r||0)-1,o=t.length;++s<o;)if(i(n(t,s)))return s;return-1}function __(t,e,r){let n=dt.getVisitFn(t),i=Li(e);for(let s=(r||0)-1,o=t.length;++s<o;)if(i(n(t,s)))return s;return-1}Q.prototype.visitNull=xE;Q.prototype.visitBool=fe;Q.prototype.visitInt=fe;Q.prototype.visitInt8=fe;Q.prototype.visitInt16=fe;Q.prototype.visitInt32=fe;Q.prototype.visitInt64=fe;Q.prototype.visitUint8=fe;Q.prototype.visitUint16=fe;Q.prototype.visitUint32=fe;Q.prototype.visitUint64=fe;Q.prototype.visitFloat=fe;Q.prototype.visitFloat16=fe;Q.prototype.visitFloat32=fe;Q.prototype.visitFloat64=fe;Q.prototype.visitUtf8=fe;Q.prototype.visitLargeUtf8=fe;Q.prototype.visitUtf8View=fe;Q.prototype.visitBinary=fe;Q.prototype.visitLargeBinary=fe;Q.prototype.visitBinaryView=fe;Q.prototype.visitFixedSizeBinary=fe;Q.prototype.visitDate=fe;Q.prototype.visitDateDay=fe;Q.prototype.visitDateMillisecond=fe;Q.prototype.visitTimestamp=fe;Q.prototype.visitTimestampSecond=fe;Q.prototype.visitTimestampMillisecond=fe;Q.prototype.visitTimestampMicrosecond=fe;Q.prototype.visitTimestampNanosecond=fe;Q.prototype.visitTime=fe;Q.prototype.visitTimeSecond=fe;Q.prototype.visitTimeMillisecond=fe;Q.prototype.visitTimeMicrosecond=fe;Q.prototype.visitTimeNanosecond=fe;Q.prototype.visitDecimal=fe;Q.prototype.visitList=fe;Q.prototype.visitLargeList=fe;Q.prototype.visitStruct=fe;Q.prototype.visitUnion=fe;Q.prototype.visitDenseUnion=__;Q.prototype.visitSparseUnion=__;Q.prototype.visitDictionary=fe;Q.prototype.visitInterval=fe;Q.prototype.visitIntervalDayTime=fe;Q.prototype.visitIntervalYearMonth=fe;Q.prototype.visitIntervalMonthDayNano=fe;Q.prototype.visitDuration=fe;Q.prototype.visitDurationSecond=fe;Q.prototype.visitDurationMillisecond=fe;Q.prototype.visitDurationMicrosecond=fe;Q.prototype.visitDurationNanosecond=fe;Q.prototype.visitFixedSizeList=fe;Q.prototype.visitMap=fe;var hs=new Q;var ee=class extends ie{};function oe(t){let{type:e}=t;if(t.nullCount===0&&t.stride===1&&(G.isInt(e)&&e.bitWidth!==64||G.isTime(e)&&e.bitWidth!==64||G.isFloat(e)&&e.precision!==ze.HALF))return new cc(t.data.length,n=>{let i=t.data[n];return i.values.subarray(0,i.length)[Symbol.iterator]()});let r=0;return new cc(t.data.length,n=>{let s=t.data[n].length,o=t.slice(r,r+s);return r+=s,new Sm(o)})}var Sm=class{constructor(e){this.vector=e,this.index=0}next(){return this.index<this.vector.length?{value:this.vector.get(this.index++)}:{done:!0,value:null}}[Symbol.iterator](){return this}};ee.prototype.visitNull=oe;ee.prototype.visitBool=oe;ee.prototype.visitInt=oe;ee.prototype.visitInt8=oe;ee.prototype.visitInt16=oe;ee.prototype.visitInt32=oe;ee.prototype.visitInt64=oe;ee.prototype.visitUint8=oe;ee.prototype.visitUint16=oe;ee.prototype.visitUint32=oe;ee.prototype.visitUint64=oe;ee.prototype.visitFloat=oe;ee.prototype.visitFloat16=oe;ee.prototype.visitFloat32=oe;ee.prototype.visitFloat64=oe;ee.prototype.visitUtf8=oe;ee.prototype.visitLargeUtf8=oe;ee.prototype.visitUtf8View=oe;ee.prototype.visitBinary=oe;ee.prototype.visitLargeBinary=oe;ee.prototype.visitBinaryView=oe;ee.prototype.visitFixedSizeBinary=oe;ee.prototype.visitDate=oe;ee.prototype.visitDateDay=oe;ee.prototype.visitDateMillisecond=oe;ee.prototype.visitTimestamp=oe;ee.prototype.visitTimestampSecond=oe;ee.prototype.visitTimestampMillisecond=oe;ee.prototype.visitTimestampMicrosecond=oe;ee.prototype.visitTimestampNanosecond=oe;ee.prototype.visitTime=oe;ee.prototype.visitTimeSecond=oe;ee.prototype.visitTimeMillisecond=oe;ee.prototype.visitTimeMicrosecond=oe;ee.prototype.visitTimeNanosecond=oe;ee.prototype.visitDecimal=oe;ee.prototype.visitList=oe;ee.prototype.visitLargeList=oe;ee.prototype.visitStruct=oe;ee.prototype.visitUnion=oe;ee.prototype.visitDenseUnion=oe;ee.prototype.visitSparseUnion=oe;ee.prototype.visitDictionary=oe;ee.prototype.visitInterval=oe;ee.prototype.visitIntervalDayTime=oe;ee.prototype.visitIntervalYearMonth=oe;ee.prototype.visitIntervalMonthDayNano=oe;ee.prototype.visitDuration=oe;ee.prototype.visitDurationSecond=oe;ee.prototype.visitDurationMillisecond=oe;ee.prototype.visitDurationMicrosecond=oe;ee.prototype.visitDurationNanosecond=oe;ee.prototype.visitFixedSizeList=oe;ee.prototype.visitMap=oe;var Mo=new ee;var x_,S_=Symbol.for("apache-arrow/Vector"),w_={},M_={},X=class t{static isVector(e){return e?.[S_]===!0}constructor(e){var r,n,i;let s=e[0]instanceof t?e.flatMap(a=>a.data):e;if(s.length===0||s.some(a=>!(a instanceof pe)))throw new TypeError("Vector constructor expects an Array of Data instances.");let o=(r=s[0])===null||r===void 0?void 0:r.type;switch(s.length){case 0:this._offsets=[0];break;case 1:{let{get:a,set:c,indexOf:l}=w_[o.typeId],u=s[0];this.isValid=f=>lc(u,f),this.get=f=>a(u,f),this.set=(f,h)=>c(u,f,h),this.indexOf=f=>l(u,f),this._offsets=[0,u.length];break}default:Object.setPrototypeOf(this,M_[o.typeId]),this._offsets=af(s);break}this.data=s,this.type=o,this.stride=pr(o),this.numChildren=(i=(n=o.children)===null||n===void 0?void 0:n.length)!==null&&i!==void 0?i:0,this.length=this._offsets.at(-1)}get byteLength(){return this.data.reduce((e,r)=>e+r.byteLength,0)}get nullable(){return v_(this.data)}get nullCount(){return of(this.data)}get ArrayType(){return this.type.ArrayType}get[Symbol.toStringTag](){return`${this.VectorName}<${this.type[Symbol.toStringTag]}>`}get VectorName(){return`${S[this.type.typeId]}Vector`}isValid(e){return!1}get(e){return null}at(e){return this.get(cs(e,this.length))}set(e,r){}indexOf(e,r){return-1}includes(e,r){return this.indexOf(e,r)>-1}[Symbol.iterator](){return Mo.visit(this)}concat(...e){return new t(this.data.concat(e.flatMap(r=>r.data).flat(Number.POSITIVE_INFINITY)))}slice(e,r){return new t(oc(this,e,r,({data:n,_offsets:i},s,o)=>cf(n,i,s,o)))}toJSON(){return[...this]}toArray(){let{type:e,data:r,length:n,stride:i,ArrayType:s}=this;switch(e.typeId){case S.Int:case S.Float:case S.Decimal:case S.Time:case S.Timestamp:switch(r.length){case 0:return new s;case 1:return r[0].values.subarray(0,n*i);default:return r.reduce((o,{values:a,length:c})=>(o.array.set(a.subarray(0,c*i),o.offset),o.offset+=c*i,o),{array:new s(n*i),offset:0}).array}}return[...this]}toString(){return`[${[...this].join(",")}]`}getChild(e){var r;return this.getChildAt((r=this.type.children)===null||r===void 0?void 0:r.findIndex(n=>n.name===e))}getChildAt(e){return e>-1&&e<this.numChildren?new t(this.data.map(({children:r})=>r[e])):null}get isMemoized(){return G.isDictionary(this.type)?this.data[0].dictionary.isMemoized:!1}memoize(){if(G.isDictionary(this.type)){let e=new ff(this.data[0].dictionary),r=this.data.map(n=>{let i=n.clone();return i.dictionary=e,i});return new t(r)}return new ff(this)}unmemoize(){if(G.isDictionary(this.type)&&this.isMemoized){let e=this.data[0].dictionary.unmemoize(),r=this.data.map(n=>{let i=n.clone();return i.dictionary=e,i});return new t(r)}return this}};x_=Symbol.toStringTag;X[x_]=(t=>{t.type=G.prototype,t.data=[],t.length=0,t.stride=1,t.numChildren=0,t._offsets=new Uint32Array([0]),t[Symbol.isConcatSpreadable]=!0,t[S_]=!0;let e=Object.keys(S).map(r=>S[r]).filter(r=>typeof r=="number"&&r!==S.NONE);for(let r of e){let n=dt.getVisitFnByTypeId(r),i=Dt.getVisitFnByTypeId(r),s=hs.getVisitFnByTypeId(r);w_[r]={get:n,set:i,indexOf:s},M_[r]=Object.create(t,{isValid:{value:wo(lc)},get:{value:wo(dt.getVisitFnByTypeId(r))},set:{value:lf(Dt.getVisitFnByTypeId(r))},indexOf:{value:uf(hs.getVisitFnByTypeId(r))}})}return"Vector"})(X.prototype);Object.defineProperty(X,Symbol.hasInstance,{value:function(e){return Function.prototype[Symbol.hasInstance].call(this,e)||this===X&&X.isVector(e)}});var ff=class t extends X{constructor(e){super(e.data);let r=this.get,n=this.set,i=this.slice,s=new Array(this.length);Object.defineProperty(this,"get",{value(o){let a=s[o];if(a!==void 0)return a;let c=r.call(this,o);return s[o]=c,c}}),Object.defineProperty(this,"set",{value(o,a){n.call(this,o,a),s[o]=a}}),Object.defineProperty(this,"slice",{value:(o,a)=>new t(i.call(this,o,a))}),Object.defineProperty(this,"isMemoized",{value:!0}),Object.defineProperty(this,"unmemoize",{value:()=>new X(this.data)}),Object.defineProperty(this,"memoize",{value:()=>this})}};function uc(t){if(t){if(t instanceof pe)return new X([t]);if(t instanceof X)return new X(t.data);if(t.type instanceof G)return new X([q(t)]);if(Array.isArray(t))return new X(t.flatMap(e=>wE(e)));if(ArrayBuffer.isView(t)){t instanceof DataView&&(t=new Uint8Array(t.buffer));let e={offset:0,length:t.length,nullCount:-1,data:t};if(t instanceof Int8Array)return new X([q(Object.assign(Object.assign({},e),{type:new ts}))]);if(t instanceof Int16Array)return new X([q(Object.assign(Object.assign({},e),{type:new rs}))]);if(t instanceof Int32Array)return new X([q(Object.assign(Object.assign({},e),{type:new Wt}))]);if(t instanceof BigInt64Array)return new X([q(Object.assign(Object.assign({},e),{type:new kn}))]);if(t instanceof Uint8Array||t instanceof Uint8ClampedArray)return new X([q(Object.assign(Object.assign({},e),{type:new ns}))]);if(t instanceof Uint16Array)return new X([q(Object.assign(Object.assign({},e),{type:new is}))]);if(t instanceof Uint32Array)return new X([q(Object.assign(Object.assign({},e),{type:new ss}))]);if(t instanceof BigUint64Array)return new X([q(Object.assign(Object.assign({},e),{type:new os}))]);if(t instanceof Float32Array)return new X([q(Object.assign(Object.assign({},e),{type:new as}))]);if(t instanceof Float64Array)return new X([q(Object.assign(Object.assign({},e),{type:new Zr}))]);throw new Error("Unrecognized input")}}throw new Error("Unrecognized input")}function wE(t){return t instanceof pe?[t]:t instanceof X?t.data:uc(t).data}function I_(t){if(!t||t.length<=0)return function(i){return!0};let e="",r=t.filter(n=>n===n);return r.length>0&&(e=`
    switch (x) {${r.map(n=>`
        case ${ME(n)}:`).join("")}
            return false;
    }`),t.length!==r.length&&(e=`if (x !== x) return false;
${e}`),new Function("x",`${e}
return true;`)}function ME(t){return typeof t!="bigint"?Xr(t):`${Xr(t)}n`}function wm(t,e){let r=Math.ceil(t)*e-1;return(r-r%64+64||64)/e}function A_(t,e=0){return t.length>=e?t.subarray(0,e):Ga(new t.constructor(e),t,0)}var Jt=class{constructor(e,r=0,n=1){this.length=Math.ceil(r/n),this.buffer=new e(this.length),this.stride=n,this.BYTES_PER_ELEMENT=e.BYTES_PER_ELEMENT,this.ArrayType=e}get byteLength(){return Math.ceil(this.length*this.stride)*this.BYTES_PER_ELEMENT}get reservedLength(){return this.buffer.length/this.stride}get reservedByteLength(){return this.buffer.byteLength}set(e,r){return this}append(e){return this.set(this.length,e)}reserve(e){if(e>0){this.length+=e;let r=this.stride,n=this.length*r,i=this.buffer.length;n>=i&&this._resize(i===0?wm(n*1,this.BYTES_PER_ELEMENT):wm(n*2,this.BYTES_PER_ELEMENT))}return this}flush(e=this.length){e=wm(e*this.stride,this.BYTES_PER_ELEMENT);let r=A_(this.buffer,e);return this.clear(),r}clear(){return this.length=0,this.buffer=new this.ArrayType,this}_resize(e){return this.buffer=A_(this.buffer,e)}},zn=class extends Jt{last(){return this.get(this.length-1)}get(e){return this.buffer[e]}set(e,r){return this.reserve(e-this.length+1),this.buffer[e*this.stride]=r,this}},Io=class extends zn{constructor(){super(Uint8Array,0,1/8),this.numValid=0}get numInvalid(){return this.length-this.numValid}get(e){return this.buffer[e>>3]>>e%8&1}set(e,r){let{buffer:n}=this.reserve(e-this.length+1),i=e>>3,s=e%8,o=n[i]>>s&1;return r?o===0&&(n[i]|=1<<s,++this.numValid):o===1&&(n[i]&=~(1<<s),--this.numValid),this}clear(){return this.numValid=0,super.clear()}},Ri=class extends zn{constructor(e){super(e.OffsetArrayType,1,1)}append(e){return this.set(this.length-1,e)}set(e,r){let n=this.length-1,i=this.reserve(e-n+1).buffer;return n<e++&&n>=0&&i.fill(i[n],n,e),i[e]=i[e-1]+r,this}flush(e=this.length-1){return e>this.length&&this.set(e-1,this.BYTES_PER_ELEMENT>4?BigInt(0):0),super.flush(e+1)}};var We=class{static throughNode(e){throw new Error('"throughNode" not available in this environment')}static throughDOM(e){throw new Error('"throughDOM" not available in this environment')}constructor({type:e,nullValues:r}){this.length=0,this.finished=!1,this.type=e,this.children=[],this.nullValues=r,this.stride=pr(e),this._nulls=new Io,r&&r.length>0&&(this._isValid=I_(r))}toVector(){return new X([this.flush()])}get ArrayType(){return this.type.ArrayType}get nullCount(){return this._nulls.numInvalid}get numChildren(){return this.children.length}get byteLength(){let e=0,{_offsets:r,_values:n,_nulls:i,_typeIds:s,children:o}=this;return r&&(e+=r.byteLength),n&&(e+=n.byteLength),i&&(e+=i.byteLength),s&&(e+=s.byteLength),o.reduce((a,c)=>a+c.byteLength,e)}get reservedLength(){return this._nulls.reservedLength}get reservedByteLength(){let e=0;return this._offsets&&(e+=this._offsets.reservedByteLength),this._values&&(e+=this._values.reservedByteLength),this._nulls&&(e+=this._nulls.reservedByteLength),this._typeIds&&(e+=this._typeIds.reservedByteLength),this.children.reduce((r,n)=>r+n.reservedByteLength,e)}get valueOffsets(){return this._offsets?this._offsets.buffer:null}get values(){return this._values?this._values.buffer:null}get nullBitmap(){return this._nulls?this._nulls.buffer:null}get typeIds(){return this._typeIds?this._typeIds.buffer:null}append(e){return this.set(this.length,e)}isValid(e){return this._isValid(e)}set(e,r){return this.setValid(e,this.isValid(r))&&this.setValue(e,r),this}setValue(e,r){this._setValue(this,e,r)}setValid(e,r){return this.length=this._nulls.set(e,+r).length,r}addChild(e,r=`${this.numChildren}`){throw new Error(`Cannot append children to non-nested type "${this.type}"`)}getChildAt(e){return this.children[e]||null}flush(){let e,r,n,i,{type:s,length:o,nullCount:a,_typeIds:c,_offsets:l,_values:u,_nulls:f}=this;(r=c?.flush(o))?i=l?.flush(o):(i=l?.flush(o))?e=u?.flush(l.last()):e=u?.flush(o),a>0&&(n=f?.flush(o));let h=this.children.map(d=>d.flush());return this.clear(),q({type:s,length:o,nullCount:a,children:h,child:h[0],data:e,typeIds:r,nullBitmap:n,valueOffsets:i})}finish(){this.finished=!0;for(let e of this.children)e.finish();return this}clear(){var e,r,n,i;this.length=0,(e=this._nulls)===null||e===void 0||e.clear(),(r=this._values)===null||r===void 0||r.clear(),(n=this._offsets)===null||n===void 0||n.clear(),(i=this._typeIds)===null||i===void 0||i.clear();for(let s of this.children)s.clear();return this}};We.prototype.length=1;We.prototype.stride=1;We.prototype.children=null;We.prototype.finished=!1;We.prototype.nullValues=null;We.prototype._isValid=()=>!0;var pt=class extends We{constructor(e){super(e),this._values=new zn(this.ArrayType,0,this.stride)}setValue(e,r){let n=this._values;return n.reserve(e-n.length+1),super.setValue(e,r)}},Vt=class extends We{constructor(e){super(e),this._pendingLength=0,this._offsets=new Ri(e.type)}setValue(e,r){let n=this._pending||(this._pending=new Map),i=n.get(e);i&&(this._pendingLength-=i.length),this._pendingLength+=r instanceof An?r[Ci].length:r.length,n.set(e,r)}setValid(e,r){return super.setValid(e,r)?!0:((this._pending||(this._pending=new Map)).set(e,void 0),!1)}clear(){return this._pendingLength=0,this._pending=void 0,super.clear()}flush(){return this._flush(),super.flush()}finish(){return this._flush(),super.finish()}_flush(){let e=this._pending,r=this._pendingLength;return this._pendingLength=0,this._pending=void 0,e&&e.size>0&&this._flushPending(e,r),this}};_r();var ds=class{constructor(){this.bb=null,this.bb_pos=0}__init(e,r){return this.bb_pos=e,this.bb=r,this}offset(){return this.bb.readInt64(this.bb_pos)}metaDataLength(){return this.bb.readInt32(this.bb_pos+8)}bodyLength(){return this.bb.readInt64(this.bb_pos+16)}static sizeOf(){return 24}static createBlock(e,r,n,i){return e.prep(8,24),e.writeInt64(BigInt(i??0)),e.pad(4),e.writeInt32(n),e.writeInt64(BigInt(r??0)),e.offset()}};var mr=class t{constructor(){this.bb=null,this.bb_pos=0}__init(e,r){return this.bb_pos=e,this.bb=r,this}static getRootAsFooter(e,r){return(r||new t).__init(e.readInt32(e.position())+e.position(),e)}static getSizePrefixedRootAsFooter(e,r){return e.setPosition(e.position()+4),(r||new t).__init(e.readInt32(e.position())+e.position(),e)}version(){let e=this.bb.__offset(this.bb_pos,4);return e?this.bb.readInt16(this.bb_pos+e):Ve.V1}schema(e){let r=this.bb.__offset(this.bb_pos,6);return r?(e||new Yt).__init(this.bb.__indirect(this.bb_pos+r),this.bb):null}dictionaries(e,r){let n=this.bb.__offset(this.bb_pos,8);return n?(r||new ds).__init(this.bb.__vector(this.bb_pos+n)+e*24,this.bb):null}dictionariesLength(){let e=this.bb.__offset(this.bb_pos,8);return e?this.bb.__vector_len(this.bb_pos+e):0}recordBatches(e,r){let n=this.bb.__offset(this.bb_pos,10);return n?(r||new ds).__init(this.bb.__vector(this.bb_pos+n)+e*24,this.bb):null}recordBatchesLength(){let e=this.bb.__offset(this.bb_pos,10);return e?this.bb.__vector_len(this.bb_pos+e):0}customMetadata(e,r){let n=this.bb.__offset(this.bb_pos,12);return n?(r||new Je).__init(this.bb.__indirect(this.bb.__vector(this.bb_pos+n)+e*4),this.bb):null}customMetadataLength(){let e=this.bb.__offset(this.bb_pos,12);return e?this.bb.__vector_len(this.bb_pos+e):0}static startFooter(e){e.startObject(5)}static addVersion(e,r){e.addFieldInt16(0,r,Ve.V1)}static addSchema(e,r){e.addFieldOffset(1,r,0)}static addDictionaries(e,r){e.addFieldOffset(2,r,0)}static startDictionariesVector(e,r){e.startVector(24,r,8)}static addRecordBatches(e,r){e.addFieldOffset(3,r,0)}static startRecordBatchesVector(e,r){e.startVector(24,r,8)}static addCustomMetadata(e,r){e.addFieldOffset(4,r,0)}static createCustomMetadataVector(e,r){e.startVector(4,r.length,4);for(let n=r.length-1;n>=0;n--)e.addOffset(r[n]);return e.endVector()}static startCustomMetadataVector(e,r){e.startVector(4,r,4)}static endFooter(e){return e.endObject()}static finishFooterBuffer(e,r){e.finish(r)}static finishSizePrefixedFooterBuffer(e,r){e.finish(r,void 0,!0)}};var T_=Symbol.for("apache-arrow/Schema"),E_=Symbol.for("apache-arrow/Field"),Me=class t{static isSchema(e){return e?.[T_]===!0}constructor(e=[],r,n,i=Ve.V5){this.fields=e||[],this.metadata=r||new Map,n||(n=Mm(this.fields)),this.dictionaries=n,this.metadataVersion=i}get[Symbol.toStringTag](){return"Schema"}get names(){return this.fields.map(e=>e.name)}toString(){return`Schema<{ ${this.fields.map((e,r)=>`${r}: ${e}`).join(", ")} }>`}select(e){let r=new Set(e),n=this.fields.filter(i=>r.has(i.name));return new t(n,this.metadata)}selectAt(e){let r=e.map(n=>this.fields[n]).filter(Boolean);return new t(r,this.metadata)}assign(...e){let r=e[0]instanceof t?e[0]:Array.isArray(e[0])?new t(e[0]):new t(e),n=[...this.fields],i=hf(hf(new Map,this.metadata),r.metadata),s=r.fields.filter(a=>{let c=n.findIndex(l=>l.name===a.name);return~c?(n[c]=a.clone({metadata:hf(hf(new Map,n[c].metadata),a.metadata)}))&&!1:!0}),o=Mm(s,new Map);return new t([...n,...s],i,new Map([...this.dictionaries,...o]))}};Me.prototype.fields=null;Me.prototype.metadata=null;Me.prototype.dictionaries=null;Me.prototype[T_]=!0;Object.defineProperty(Me,Symbol.hasInstance,{value:function(e){return Function.prototype[Symbol.hasInstance].call(this,e)||this===Me&&Me.isSchema(e)}});var te=class t{static isField(e){return e?.[E_]===!0}static new(...e){let[r,n,i,s]=e;return e[0]&&typeof e[0]=="object"&&({name:r}=e[0],n===void 0&&(n=e[0].type),i===void 0&&(i=e[0].nullable),s===void 0&&(s=e[0].metadata)),new t(`${r}`,n,i,s)}constructor(e,r,n=!1,i){this.name=e,this.type=r,this.nullable=n,this.metadata=i||new Map}get typeId(){return this.type.typeId}get[Symbol.toStringTag](){return"Field"}toString(){return`${this.name}: ${this.type}`}clone(...e){let[r,n,i,s]=e;return!e[0]||typeof e[0]!="object"?[r=this.name,n=this.type,i=this.nullable,s=this.metadata]=e:{name:r=this.name,type:n=this.type,nullable:i=this.nullable,metadata:s=this.metadata}=e[0],t.new(r,n,i,s)}};te.prototype.type=null;te.prototype.name=null;te.prototype.nullable=null;te.prototype.metadata=null;te.prototype[E_]=!0;Object.defineProperty(te,Symbol.hasInstance,{value:function(e){return Function.prototype[Symbol.hasInstance].call(this,e)||this===te&&te.isField(e)}});function hf(t,e){return new Map([...t||new Map,...e||new Map])}function Mm(t,e=new Map){for(let r=-1,n=t.length;++r<n;){let s=t[r].type;if(G.isDictionary(s)){if(!e.has(s.id))e.set(s.id,s.dictionary);else if(e.get(s.id)!==s.dictionary)throw new Error("Cannot create Schema containing two different dictionaries with the same Id")}s.children&&s.children.length>0&&Mm(s.children,e)}return e}var IE=Qi,AE=Nt,jn=class{static decode(e){e=new AE(Z(e));let r=mr.getRootAsFooter(e),n=Me.decode(r.schema(),new Map,r.version());return new Im(n,r)}static encode(e){let r=new IE,n=Me.encode(r,e.schema);mr.startRecordBatchesVector(r,e.numRecordBatches);for(let o of[...e.recordBatches()].slice().reverse())Hn.encode(r,o);let i=r.endVector();mr.startDictionariesVector(r,e.numDictionaries);for(let o of[...e.dictionaryBatches()].slice().reverse())Hn.encode(r,o);let s=r.endVector();return mr.startFooter(r),mr.addSchema(r,n),mr.addVersion(r,Ve.V5),mr.addRecordBatches(r,i),mr.addDictionaries(r,s),mr.finishFooterBuffer(r,mr.endFooter(r)),r.asUint8Array()}get numRecordBatches(){return this._recordBatches.length}get numDictionaries(){return this._dictionaryBatches.length}constructor(e,r=Ve.V5,n,i){this.schema=e,this.version=r,n&&(this._recordBatches=n),i&&(this._dictionaryBatches=i)}*recordBatches(){for(let e,r=-1,n=this.numRecordBatches;++r<n;)(e=this.getRecordBatch(r))&&(yield e)}*dictionaryBatches(){for(let e,r=-1,n=this.numDictionaries;++r<n;)(e=this.getDictionaryBatch(r))&&(yield e)}getRecordBatch(e){return e>=0&&e<this.numRecordBatches&&this._recordBatches[e]||null}getDictionaryBatch(e){return e>=0&&e<this.numDictionaries&&this._dictionaryBatches[e]||null}};var Im=class extends jn{get numRecordBatches(){return this._footer.recordBatchesLength()}get numDictionaries(){return this._footer.dictionariesLength()}constructor(e,r){super(e,r.version()),this._footer=r}getRecordBatch(e){if(e>=0&&e<this.numRecordBatches){let r=this._footer.recordBatches(e);if(r)return Hn.decode(r)}return null}getDictionaryBatch(e){if(e>=0&&e<this.numDictionaries){let r=this._footer.dictionaries(e);if(r)return Hn.decode(r)}return null}},Hn=class t{static decode(e){return new t(e.metaDataLength(),e.bodyLength(),e.offset())}static encode(e,r){let{metaDataLength:n}=r,i=BigInt(r.offset),s=BigInt(r.bodyLength);return ds.createBlock(e,i,n,s)}constructor(e,r,n){this.metaDataLength=e,this.offset=ge(n),this.bodyLength=ge(r)}};var gr=class t{constructor(){this.bb=null,this.bb_pos=0}__init(e,r){return this.bb_pos=e,this.bb=r,this}static getRootAsMessage(e,r){return(r||new t).__init(e.readInt32(e.position())+e.position(),e)}static getSizePrefixedRootAsMessage(e,r){return e.setPosition(e.position()+4),(r||new t).__init(e.readInt32(e.position())+e.position(),e)}version(){let e=this.bb.__offset(this.bb_pos,4);return e?this.bb.readInt16(this.bb_pos+e):Ve.V1}headerType(){let e=this.bb.__offset(this.bb_pos,6);return e?this.bb.readUint8(this.bb_pos+e):we.NONE}header(e){let r=this.bb.__offset(this.bb_pos,8);return r?this.bb.__union(e,this.bb_pos+r):null}bodyLength(){let e=this.bb.__offset(this.bb_pos,10);return e?this.bb.readInt64(this.bb_pos+e):BigInt("0")}customMetadata(e,r){let n=this.bb.__offset(this.bb_pos,12);return n?(r||new Je).__init(this.bb.__indirect(this.bb.__vector(this.bb_pos+n)+e*4),this.bb):null}customMetadataLength(){let e=this.bb.__offset(this.bb_pos,12);return e?this.bb.__vector_len(this.bb_pos+e):0}static startMessage(e){e.startObject(5)}static addVersion(e,r){e.addFieldInt16(0,r,Ve.V1)}static addHeaderType(e,r){e.addFieldInt8(1,r,we.NONE)}static addHeader(e,r){e.addFieldOffset(2,r,0)}static addBodyLength(e,r){e.addFieldInt64(3,r,BigInt("0"))}static addCustomMetadata(e,r){e.addFieldOffset(4,r,0)}static createCustomMetadataVector(e,r){e.startVector(4,r.length,4);for(let n=r.length-1;n>=0;n--)e.addOffset(r[n]);return e.endVector()}static startCustomMetadataVector(e,r){e.startVector(4,r,4)}static endMessage(e){return e.endObject()}static finishMessageBuffer(e,r){e.finish(r)}static finishSizePrefixedMessageBuffer(e,r){e.finish(r,void 0,!0)}static createMessage(e,r,n,i,s,o){return t.startMessage(e),t.addVersion(e,r),t.addHeaderType(e,n),t.addHeader(e,i),t.addBodyLength(e,s),t.addCustomMetadata(e,o),t.endMessage(e)}};var Am=class extends ie{visit(e,r){return e==null||r==null?void 0:super.visit(e,r)}visitNull(e,r){return Ja.startNull(r),Ja.endNull(r)}visitInt(e,r){return qr.startInt(r),qr.addBitWidth(r,e.bitWidth),qr.addIsSigned(r,e.isSigned),qr.endInt(r)}visitFloat(e,r){return Mi.startFloatingPoint(r),Mi.addPrecision(r,e.precision),Mi.endFloatingPoint(r)}visitBinary(e,r){return $a.startBinary(r),$a.endBinary(r)}visitBinaryView(e,r){return Wa.startBinaryView(r),Wa.endBinaryView(r)}visitLargeBinary(e,r){return Ka.startLargeBinary(r),Ka.endLargeBinary(r)}visitBool(e,r){return qa.startBool(r),qa.endBool(r)}visitUtf8(e,r){return ec.startUtf8(r),ec.endUtf8(r)}visitUtf8View(e,r){return tc.startUtf8View(r),tc.endUtf8View(r)}visitLargeUtf8(e,r){return Ya.startLargeUtf8(r),Ya.endLargeUtf8(r)}visitDecimal(e,r){return gn.startDecimal(r),gn.addScale(r,e.scale),gn.addPrecision(r,e.precision),gn.addBitWidth(r,e.bitWidth),gn.endDecimal(r)}visitDate(e,r){return _i.startDate(r),_i.addUnit(r,e.unit),_i.endDate(r)}visitTime(e,r){return Un.startTime(r),Un.addUnit(r,e.unit),Un.addBitWidth(r,e.bitWidth),Un.endTime(r)}visitTimestamp(e,r){let n=e.timezone&&r.createString(e.timezone)||void 0;return Vn.startTimestamp(r),Vn.addUnit(r,e.unit),n!==void 0&&Vn.addTimezone(r,n),Vn.endTimestamp(r)}visitInterval(e,r){return Ii.startInterval(r),Ii.addUnit(r,e.unit),Ii.endInterval(r)}visitDuration(e,r){return xi.startDuration(r),xi.addUnit(r,e.unit),xi.endDuration(r)}visitList(e,r){return Za.startList(r),Za.endList(r)}visitLargeList(e,r){return Xa.startLargeList(r),Xa.endLargeList(r)}visitStruct(e,r){return Qa.startStruct_(r),Qa.endStruct_(r)}visitUnion(e,r){Kr.startTypeIdsVector(r,e.typeIds.length);let n=Kr.createTypeIdsVector(r,e.typeIds);return Kr.startUnion(r),Kr.addMode(r,e.mode),Kr.addTypeIds(r,n),Kr.endUnion(r)}visitDictionary(e,r){let n=this.visit(e.indices,r);return mn.startDictionaryEncoding(r),mn.addId(r,BigInt(e.id)),mn.addIsOrdered(r,e.isOrdered),n!==void 0&&mn.addIndexType(r,n),mn.endDictionaryEncoding(r)}visitFixedSizeBinary(e,r){return Si.startFixedSizeBinary(r),Si.addByteWidth(r,e.byteWidth),Si.endFixedSizeBinary(r)}visitFixedSizeList(e,r){return wi.startFixedSizeList(r),wi.addListSize(r,e.listSize),wi.endFixedSizeList(r)}visitMap(e,r){return Ai.startMap(r),Ai.addKeysSorted(r,e.keysSorted),Ai.endMap(r)}},df=new Am;function B_(t,e=new Map){return new Me(TE(t,e),pf(t.metadata),e)}function Tm(t){return new mt(t.count,N_(t.columns),D_(t.columns),null,P_(t.columns))}function F_(t){return new kt(Tm(t.data),t.id,t.isDelta)}function TE(t,e){return(t.fields||[]).filter(Boolean).map(r=>te.fromJSON(r,e))}function C_(t,e){return(t.children||[]).filter(Boolean).map(r=>te.fromJSON(r,e))}function N_(t){return(t||[]).reduce((e,r)=>[...e,new Fr(r.count,EE(r.VALIDITY)),...N_(r.children)],[])}function D_(t,e=[]){for(let r=-1,n=(t||[]).length;++r<n;){let i=t[r];if(i.VALIDITY&&e.push(new tt(e.length,i.VALIDITY.length)),i.TYPE_ID&&e.push(new tt(e.length,i.TYPE_ID.length)),i.OFFSET&&e.push(new tt(e.length,i.OFFSET.length)),i.DATA&&e.push(new tt(e.length,i.DATA.length)),i.VIEWS&&e.push(new tt(e.length,i.VIEWS.length)),i.VARIADIC_DATA_BUFFERS)for(let s of i.VARIADIC_DATA_BUFFERS)e.push(new tt(e.length,s.length));e=D_(i.children,e)}return e}function EE(t){return(t||[]).reduce((e,r)=>e+ +(r===0),0)}function P_(t){return(t||[]).reduce((e,r)=>[...e,...r.VARIADIC_DATA_BUFFERS?[r.VARIADIC_DATA_BUFFERS.length]:[],...P_(r.children)],[])}function O_(t,e){let r,n,i,s,o,a;return!e||!(s=t.dictionary)?(o=R_(t,C_(t,e)),i=new te(t.name,o,t.nullable,pf(t.metadata))):e.has(r=s.id)?(n=(n=s.indexType)?L_(n):new Wt,a=new Ut(e.get(r),n,r,s.isOrdered),i=new te(t.name,a,t.nullable,pf(t.metadata))):(n=(n=s.indexType)?L_(n):new Wt,e.set(r,o=R_(t,C_(t,e))),a=new Ut(o,n,r,s.isOrdered),i=new te(t.name,a,t.nullable,pf(t.metadata))),i||null}function pf(t=[]){return new Map(t.map(({key:e,value:r})=>[e,r]))}function L_(t){return new ht(t.isSigned,t.bitWidth)}function R_(t,e){let r=t.type.name;switch(r){case"NONE":return new It;case"null":return new It;case"binary":return new yn;case"largebinary":return new bn;case"binaryview":return new de;case"utf8":return new Er;case"largeutf8":return new vn;case"utf8view":return new Zt;case"bool":return new Cr;case"list":return new lt((e||[])[0]);case"largelist":return new Lr((e||[])[0]);case"struct":return new Ue(e||[]);case"struct_":return new Ue(e||[])}switch(r){case"int":{let n=t.type;return new ht(n.isSigned,n.bitWidth)}case"floatingpoint":{let n=t.type;return new dr(ze[n.precision])}case"decimal":{let n=t.type;return new _n(n.scale,n.precision,n.bitWidth)}case"date":{let n=t.type;return new xn(ct[n.unit])}case"time":{let n=t.type;return new Sn(K[n.unit],n.bitWidth)}case"timestamp":{let n=t.type;return new Jr(K[n.unit],n.timezone)}case"interval":{let n=t.type;return new wn(Ke[n.unit])}case"duration":{let n=t.type;return new Mn(K[n.unit])}case"union":{let n=t.type,[i,...s]=(n.mode+"").toLowerCase(),o=i.toUpperCase()+s.join("");return new Rr($e[o],n.typeIds||[],e||[])}case"fixedsizebinary":{let n=t.type;return new In(n.byteWidth)}case"fixedsizelist":{let n=t.type;return new At(n.listSize,(e||[])[0])}case"map":{let n=t.type;return new Br((e||[])[0],n.keysSorted)}}throw new Error(`Unrecognized type: "${r}"`)}var CE=Qi,LE=Nt,Qt=class t{static fromJSON(e,r){let n=new t(0,Ve.V5,r);return n._createHeader=RE(e,r),n}static decode(e){e=new LE(Z(e));let r=gr.getRootAsMessage(e),n=r.bodyLength(),i=r.version(),s=r.headerType(),o=jE(r),a=new t(n,i,s,void 0,o);return a._createHeader=BE(r,s),a}static encode(e){let r=new CE,n=-1;e.isSchema()?n=Me.encode(r,e.header()):e.isRecordBatch()?n=mt.encode(r,e.header()):e.isDictionaryBatch()&&(n=kt.encode(r,e.header()));let i=e.metadata&&e.metadata.size>0?gr.createCustomMetadataVector(r,[...e.metadata].map(([s,o])=>{let a=r.createString(`${s}`),c=r.createString(`${o}`);return Je.startKeyValue(r),Je.addKey(r,a),Je.addValue(r,c),Je.endKeyValue(r)})):-1;return gr.startMessage(r),gr.addVersion(r,Ve.V5),gr.addHeader(r,n),gr.addHeaderType(r,e.headerType),gr.addBodyLength(r,BigInt(e.bodyLength)),i!==-1&&gr.addCustomMetadata(r,i),gr.finishMessageBuffer(r,gr.endMessage(r)),r.asUint8Array()}static from(e,r=0){if(e instanceof Me)return new t(0,Ve.V5,we.Schema,e);if(e instanceof mt)return new t(r,Ve.V5,we.RecordBatch,e,e.metadata);if(e instanceof kt)return new t(r,Ve.V5,we.DictionaryBatch,e);throw new Error(`Unrecognized Message header: ${e}`)}get type(){return this.headerType}get version(){return this._version}get headerType(){return this._headerType}get compression(){return this._compression}get bodyLength(){return this._bodyLength}get metadata(){return this._metadata}header(){return this._createHeader()}isSchema(){return this.headerType===we.Schema}isRecordBatch(){return this.headerType===we.RecordBatch}isDictionaryBatch(){return this.headerType===we.DictionaryBatch}constructor(e,r,n,i,s){this._version=r,this._headerType=n,this.body=new Uint8Array(0),this._compression=i?.compression,i&&(this._createHeader=()=>i),this._bodyLength=ge(e),this._metadata=s||new Map}},mt=class{get nodes(){return this._nodes}get length(){return this._length}get buffers(){return this._buffers}get compression(){return this._compression}get variadicBufferCounts(){return this._variadicBufferCounts}get metadata(){return this._metadata}constructor(e,r,n,i,s=[],o){this._nodes=r,this._buffers=n,this._length=ge(e),this._compression=i,this._variadicBufferCounts=s,this._metadata=o||new Map}},kt=class{get id(){return this._id}get data(){return this._data}get isDelta(){return this._isDelta}get length(){return this.data.length}get nodes(){return this.data.nodes}get buffers(){return this.data.buffers}constructor(e,r,n=!1){this._data=e,this._isDelta=n,this._id=ge(r)}},tt=class{constructor(e,r){this.offset=ge(e),this.length=ge(r)}},Fr=class{constructor(e,r){this.length=ge(e),this.nullCount=ge(r)}},ps=class{constructor(e,r=es.BUFFER){this.type=e,this.method=r}};function RE(t,e){return(()=>{switch(e){case we.Schema:return Me.fromJSON(t);case we.RecordBatch:return mt.fromJSON(t);case we.DictionaryBatch:return kt.fromJSON(t)}throw new Error(`Unrecognized Message type: { name: ${we[e]}, type: ${e} }`)})}function BE(t,e){return(()=>{switch(e){case we.Schema:return Me.decode(t.header(new Yt),new Map,t.version());case we.RecordBatch:return mt.decode(t.header(new Pt),t.version());case we.DictionaryBatch:return kt.decode(t.header(new On),t.version())}throw new Error(`Unrecognized Message type: { name: ${we[e]}, type: ${e} }`)})}te.encode=$E;te.decode=zE;te.fromJSON=O_;Me.encode=HE;Me.decode=FE;Me.fromJSON=B_;mt.encode=WE;mt.decode=NE;mt.fromJSON=Tm;kt.encode=qE;kt.decode=DE;kt.fromJSON=F_;Fr.encode=KE;Fr.decode=OE;tt.encode=XE;tt.decode=PE;ps.encode=z_;ps.decode=G_;function FE(t,e=new Map,r=Ve.V5){let n=GE(t,e);return new Me(n,mf(t),e,r)}function NE(t,e=Ve.V5){return new mt(t.length(),UE(t),VE(t,e),G_(t.compression()),kE(t))}function DE(t,e=Ve.V5){return new kt(mt.decode(t.data(),e),t.id(),t.isDelta())}function PE(t){return new tt(t.offset(),t.length())}function OE(t){return new Fr(t.length(),t.nullCount())}function UE(t){let e=[];for(let r,n=-1,i=-1,s=t.nodesLength();++n<s;)(r=t.nodes(n))&&(e[++i]=Fr.decode(r));return e}function VE(t,e){let r=[];for(let n,i=-1,s=-1,o=t.buffersLength();++i<o;)(n=t.buffers(i))&&(e<Ve.V4&&(n.bb_pos+=8*(i+1)),r[++s]=tt.decode(n));return r}function kE(t){let e=[],r=Math.trunc(t.variadicBufferCountsLength());for(let n=0;n<r;++n)e.push(ge(t.variadicBufferCounts(n)));return e}function GE(t,e){let r=[];for(let n,i=-1,s=-1,o=t.fieldsLength();++i<o;)(n=t.fields(i))&&(r[++s]=te.decode(n,e));return r}function U_(t,e){let r=[];for(let n,i=-1,s=-1,o=t.childrenLength();++i<o;)(n=t.children(i))&&(r[++s]=te.decode(n,e));return r}function zE(t,e){let r,n,i,s,o,a;return!e||!(a=t.dictionary())?(i=k_(t,U_(t,e)),n=new te(t.name(),i,t.nullable(),mf(t))):e.has(r=ge(a.id()))?(s=(s=a.indexType())?V_(s):new Wt,o=new Ut(e.get(r),s,r,a.isOrdered()),n=new te(t.name(),o,t.nullable(),mf(t))):(s=(s=a.indexType())?V_(s):new Wt,e.set(r,i=k_(t,U_(t,e))),o=new Ut(i,s,r,a.isOrdered()),n=new te(t.name(),o,t.nullable(),mf(t))),n||null}function mf(t){let e=new Map;if(t)for(let r,n,i=-1,s=Math.trunc(t.customMetadataLength());++i<s;)(r=t.customMetadata(i))&&(n=r.key())!=null&&e.set(n,r.value());return e}function jE(t){let e=new Map;for(let r,n,i=-1,s=Math.trunc(t.customMetadataLength());++i<s;)(r=t.customMetadata(i))&&(n=r.key())!=null&&e.set(n,r.value());return e}function V_(t){return new ht(t.isSigned(),t.bitWidth())}function k_(t,e){let r=t.typeType();switch(r){case Oe.NONE:return new It;case Oe.Null:return new It;case Oe.Binary:return new yn;case Oe.LargeBinary:return new bn;case Oe.BinaryView:return new de;case Oe.Utf8:return new Er;case Oe.LargeUtf8:return new vn;case Oe.Utf8View:return new Zt;case Oe.Bool:return new Cr;case Oe.List:return new lt((e||[])[0]);case Oe.LargeList:return new Lr((e||[])[0]);case Oe.Struct_:return new Ue(e||[])}switch(r){case Oe.Int:{let n=t.type(new qr);return new ht(n.isSigned(),n.bitWidth())}case Oe.FloatingPoint:{let n=t.type(new Mi);return new dr(n.precision())}case Oe.Decimal:{let n=t.type(new gn);return new _n(n.scale(),n.precision(),n.bitWidth())}case Oe.Date:{let n=t.type(new _i);return new xn(n.unit())}case Oe.Time:{let n=t.type(new Un);return new Sn(n.unit(),n.bitWidth())}case Oe.Timestamp:{let n=t.type(new Vn);return new Jr(n.unit(),n.timezone())}case Oe.Interval:{let n=t.type(new Ii);return new wn(n.unit())}case Oe.Duration:{let n=t.type(new xi);return new Mn(n.unit())}case Oe.Union:{let n=t.type(new Kr);return new Rr(n.mode(),n.typeIdsArray()||[],e||[])}case Oe.FixedSizeBinary:{let n=t.type(new Si);return new In(n.byteWidth())}case Oe.FixedSizeList:{let n=t.type(new wi);return new At(n.listSize(),(e||[])[0])}case Oe.Map:{let n=t.type(new Ai);return new Br((e||[])[0],n.keysSorted())}}throw new Error(`Unrecognized type: "${Oe[r]}" (${r})`)}function G_(t){return t?new ps(t.codec(),t.method()):null}function HE(t,e){let r=e.fields.map(s=>te.encode(t,s));Yt.startFieldsVector(t,r.length);let n=Yt.createFieldsVector(t,r),i=e.metadata&&e.metadata.size>0?Yt.createCustomMetadataVector(t,[...e.metadata].map(([s,o])=>{let a=t.createString(`${s}`),c=t.createString(`${o}`);return Je.startKeyValue(t),Je.addKey(t,a),Je.addValue(t,c),Je.endKeyValue(t)})):-1;return Yt.startSchema(t),Yt.addFields(t,n),Yt.addEndianness(t,YE?vi.Little:vi.Big),i!==-1&&Yt.addCustomMetadata(t,i),Yt.endSchema(t)}function $E(t,e){let r=-1,n=-1,i=-1,s=e.type,o=e.typeId;G.isDictionary(s)?(o=s.dictionary.typeId,i=df.visit(s,t),n=df.visit(s.dictionary,t)):n=df.visit(s,t);let a=(s.children||[]).map(u=>te.encode(t,u)),c=Ot.createChildrenVector(t,a),l=e.metadata&&e.metadata.size>0?Ot.createCustomMetadataVector(t,[...e.metadata].map(([u,f])=>{let h=t.createString(`${u}`),d=t.createString(`${f}`);return Je.startKeyValue(t),Je.addKey(t,h),Je.addValue(t,d),Je.endKeyValue(t)})):-1;return e.name&&(r=t.createString(e.name)),Ot.startField(t),Ot.addType(t,n),Ot.addTypeType(t,o),Ot.addChildren(t,c),Ot.addNullable(t,!!e.nullable),r!==-1&&Ot.addName(t,r),i!==-1&&Ot.addDictionary(t,i),l!==-1&&Ot.addCustomMetadata(t,l),Ot.endField(t)}function WE(t,e){let r=e.nodes||[],n=e.buffers||[],i=e.variadicBufferCounts||[];Pt.startNodesVector(t,r.length);for(let l of r.slice().reverse())Fr.encode(t,l);let s=t.endVector();Pt.startBuffersVector(t,n.length);for(let l of n.slice().reverse())tt.encode(t,l);let o=t.endVector(),a=null;e.compression!==null&&(a=z_(t,e.compression));let c=-1;return i.length>0&&(c=Pt.createVariadicBufferCountsVector(t,i.map(BigInt))),Pt.startRecordBatch(t),Pt.addLength(t,BigInt(e.length)),Pt.addNodes(t,s),Pt.addBuffers(t,o),e.compression!==null&&a&&Pt.addCompression(t,a),c!==-1&&Pt.addVariadicBufferCounts(t,c),Pt.endRecordBatch(t)}function z_(t,e){return Pn.startBodyCompression(t),Pn.addCodec(t,e.type),Pn.addMethod(t,e.method),Pn.endBodyCompression(t)}function qE(t,e){let r=mt.encode(t,e.data);return On.startDictionaryBatch(t),On.addId(t,BigInt(e.id)),On.addIsDelta(t,e.isDelta),On.addData(t,r),On.endDictionaryBatch(t)}function KE(t,e){return fo.createFieldNode(t,BigInt(e.length),BigInt(e.nullCount))}function XE(t,e){return uo.createBuffer(t,BigInt(e.offset),BigInt(e.length))}var YE=(()=>{let t=new ArrayBuffer(2);return new DataView(t).setInt16(0,256,!0),new Int16Array(t)[0]===256})();_r();_r();var Xe=Object.freeze({done:!0,value:void 0}),fc=class{constructor(e){this._json=e}get schema(){return this._json.schema}get batches(){return this._json.batches||[]}get dictionaries(){return this._json.dictionaries||[]}},ms=class{tee(){return this._getDOMStream().tee()}pipe(e,r){return this._getNodeStream().pipe(e,r)}pipeTo(e,r){return this._getDOMStream().pipeTo(e,r)}pipeThrough(e,r){return this._getDOMStream().pipeThrough(e,r)}_getDOMStream(){return this._DOMStream||(this._DOMStream=this.toDOMStream())}_getNodeStream(){return this._nodeStream||(this._nodeStream=this.toNodeStream())}},gf=class extends ms{constructor(){super(),this._values=[],this.resolvers=[],this._closedPromise=new Promise(e=>this._closedPromiseResolve=e)}get closed(){return this._closedPromise}cancel(e){return H(this,void 0,void 0,function*(){yield this.return(e)})}write(e){this._ensureOpen()&&(this.resolvers.length<=0?this._values.push(e):this.resolvers.shift().resolve({done:!1,value:e}))}abort(e){this._closedPromiseResolve&&(this.resolvers.length<=0?this._error={error:e}:this.resolvers.shift().reject({done:!0,value:e}))}close(){if(this._closedPromiseResolve){let{resolvers:e}=this;for(;e.length>0;)e.shift().resolve(Xe);this._closedPromiseResolve(),this._closedPromiseResolve=void 0}}[Symbol.asyncIterator](){return this}toDOMStream(e){return Ft.toDOMStream(this._closedPromiseResolve||this._error?this:this._values,e)}toNodeStream(e){return Ft.toNodeStream(this._closedPromiseResolve||this._error?this:this._values,e)}throw(e){return H(this,void 0,void 0,function*(){return yield this.abort(e),Xe})}return(e){return H(this,void 0,void 0,function*(){return yield this.close(),Xe})}read(e){return H(this,void 0,void 0,function*(){return(yield this.next(e,"read")).value})}peek(e){return H(this,void 0,void 0,function*(){return(yield this.next(e,"peek")).value})}next(...e){return this._values.length>0?Promise.resolve({done:!1,value:this._values.shift()}):this._error?Promise.reject({done:!0,value:this._error.error}):this._closedPromiseResolve?new Promise((r,n)=>{this.resolvers.push({resolve:r,reject:n})}):Promise.resolve(Xe)}_ensureOpen(){if(this._closedPromiseResolve)return!0;throw new Error("AsyncQueue is closed")}};var Tn=class extends gf{write(e){if((e=Z(e)).byteLength>0)return super.write(e)}toString(e=!1){return e?co(this.toUint8Array(!0)):this.toUint8Array(!1).then(co)}toUint8Array(e=!1){return e?fr(this._values)[0]:H(this,void 0,void 0,function*(){var r,n,i,s;let o=[],a=0;try{for(var c=!0,l=Ur(this),u;u=yield l.next(),r=u.done,!r;c=!0){s=u.value,c=!1;let f=s;o.push(f),a+=f.byteLength}}catch(f){n={error:f}}finally{try{!c&&!r&&(i=l.return)&&(yield i.call(l))}finally{if(n)throw n.error}}return fr(o,a)[0]})}},En=class{constructor(e){e&&(this.source=new Em(Ft.fromIterable(e)))}[Symbol.iterator](){return this}next(e){return this.source.next(e)}throw(e){return this.source.throw(e)}return(e){return this.source.return(e)}peek(e){return this.source.peek(e)}read(e){return this.source.read(e)}},Nr=class t{constructor(e){e instanceof t?this.source=e.source:e instanceof Tn?this.source=new $n(Ft.fromAsyncIterable(e)):Bu(e)?this.source=new $n(Ft.fromNodeStream(e)):ka(e)?this.source=new $n(Ft.fromDOMStream(e)):Lu(e)?this.source=new $n(Ft.fromDOMStream(e.body)):Hr(e)?this.source=new $n(Ft.fromIterable(e)):jr(e)?this.source=new $n(Ft.fromAsyncIterable(e)):Ar(e)&&(this.source=new $n(Ft.fromAsyncIterable(e)))}[Symbol.asyncIterator](){return this}next(e){return this.source.next(e)}throw(e){return this.source.throw(e)}return(e){return this.source.return(e)}get closed(){return this.source.closed}cancel(e){return this.source.cancel(e)}peek(e){return this.source.peek(e)}read(e){return this.source.read(e)}},Em=class{constructor(e){this.source=e}cancel(e){this.return(e)}peek(e){return this.next(e,"peek").value}read(e){return this.next(e,"read").value}next(e,r="read"){return this.source.next({cmd:r,size:e})}throw(e){return Object.create(this.source.throw&&this.source.throw(e)||Xe)}return(e){return Object.create(this.source.return&&this.source.return(e)||Xe)}},$n=class{constructor(e){this.source=e,this._closedPromise=new Promise(r=>this._closedPromiseResolve=r)}cancel(e){return H(this,void 0,void 0,function*(){yield this.return(e)})}get closed(){return this._closedPromise}read(e){return H(this,void 0,void 0,function*(){return(yield this.next(e,"read")).value})}peek(e){return H(this,void 0,void 0,function*(){return(yield this.next(e,"peek")).value})}next(e){return H(this,arguments,void 0,function*(r,n="read"){return yield this.source.next({cmd:n,size:r})})}throw(e){return H(this,void 0,void 0,function*(){let r=this.source.throw&&(yield this.source.throw(e))||Xe;return this._closedPromiseResolve&&this._closedPromiseResolve(),this._closedPromiseResolve=void 0,Object.create(r)})}return(e){return H(this,void 0,void 0,function*(){let r=this.source.return&&(yield this.source.return(e))||Xe;return this._closedPromiseResolve&&this._closedPromiseResolve(),this._closedPromiseResolve=void 0,Object.create(r)})}};_r();var hc=class extends En{constructor(e,r){super(),this.position=0,this.buffer=Z(e),this.size=r===void 0?this.buffer.byteLength:r}readInt32(e){let{buffer:r,byteOffset:n}=this.readAt(e,4);return new DataView(r,n).getInt32(0,!0)}seek(e){return this.position=Math.min(e,this.size),e<this.size}read(e){let{buffer:r,size:n,position:i}=this;return r&&i<n?(typeof e!="number"&&(e=Number.POSITIVE_INFINITY),this.position=Math.min(n,i+Math.min(n-i,e)),r.subarray(i,this.position)):null}readAt(e,r){let n=this.buffer,i=Math.min(this.size,e+r);return n?n.subarray(e,i):new Uint8Array(r)}close(){this.buffer&&(this.buffer=null)}throw(e){return this.close(),{done:!0,value:e}}return(e){return this.close(),{done:!0,value:e}}},Bi=class extends Nr{constructor(e,r){super(),this.position=0,this._handle=e,typeof r=="number"?this.size=r:this._pending=H(this,void 0,void 0,function*(){this.size=(yield e.stat()).size,delete this._pending})}readInt32(e){return H(this,void 0,void 0,function*(){let{buffer:r,byteOffset:n}=yield this.readAt(e,4);return new DataView(r,n).getInt32(0,!0)})}seek(e){return H(this,void 0,void 0,function*(){return this._pending&&(yield this._pending),this.position=Math.min(e,this.size),e<this.size})}read(e){return H(this,void 0,void 0,function*(){this._pending&&(yield this._pending);let{_handle:r,size:n,position:i}=this;if(r&&i<n){typeof e!="number"&&(e=Number.POSITIVE_INFINITY);let s=i,o=0,a=0,c=Math.min(n,s+Math.min(n-s,e)),l=new Uint8Array(Math.max(0,(this.position=c)-s));for(;(s+=a)<c&&(o+=a)<l.byteLength;)({bytesRead:a}=yield r.read(l,o,l.byteLength-o,s));return l}return null})}readAt(e,r){return H(this,void 0,void 0,function*(){this._pending&&(yield this._pending);let{_handle:n,size:i}=this;if(n&&e+r<i){let s=Math.min(i,e+r),o=new Uint8Array(s-e);return(yield n.read(o,0,r,e)).buffer}return new Uint8Array(r)})}close(){return H(this,void 0,void 0,function*(){let e=this._handle;this._handle=null,e&&(yield e.close())})}throw(e){return H(this,void 0,void 0,function*(){return yield this.close(),{done:!0,value:e}})}return(e){return H(this,void 0,void 0,function*(){return yield this.close(),{done:!0,value:e}})}};var Lm={};sr(Lm,{BaseInt64:()=>dc,Int128:()=>pc,Int64:()=>Wn,Uint64:()=>Qe});function Ao(t){return t<0&&(t=4294967295+t+1),`0x${t.toString(16)}`}var To=8,Cm=[1,10,100,1e3,1e4,1e5,1e6,1e7,1e8],dc=class{constructor(e){this.buffer=e}high(){return this.buffer[1]}low(){return this.buffer[0]}_times(e){let r=new Uint32Array([this.buffer[1]>>>16,this.buffer[1]&65535,this.buffer[0]>>>16,this.buffer[0]&65535]),n=new Uint32Array([e.buffer[1]>>>16,e.buffer[1]&65535,e.buffer[0]>>>16,e.buffer[0]&65535]),i=r[3]*n[3];this.buffer[0]=i&65535;let s=i>>>16;return i=r[2]*n[3],s+=i,i=r[3]*n[2]>>>0,s+=i,this.buffer[0]+=s<<16,this.buffer[1]=s>>>0<i?65536:0,this.buffer[1]+=s>>>16,this.buffer[1]+=r[1]*n[3]+r[2]*n[2]+r[3]*n[1],this.buffer[1]+=r[0]*n[3]+r[1]*n[2]+r[2]*n[1]+r[3]*n[0]<<16,this}_plus(e){let r=this.buffer[0]+e.buffer[0]>>>0;this.buffer[1]+=e.buffer[1],r<this.buffer[0]>>>0&&++this.buffer[1],this.buffer[0]=r}lessThan(e){return this.buffer[1]<e.buffer[1]||this.buffer[1]===e.buffer[1]&&this.buffer[0]<e.buffer[0]}equals(e){return this.buffer[1]===e.buffer[1]&&this.buffer[0]==e.buffer[0]}greaterThan(e){return e.lessThan(this)}hex(){return`${Ao(this.buffer[1])} ${Ao(this.buffer[0])}`}},Qe=class t extends dc{times(e){return this._times(e),this}plus(e){return this._plus(e),this}static from(e,r=new Uint32Array(2)){return t.fromString(typeof e=="string"?e:e.toString(),r)}static fromNumber(e,r=new Uint32Array(2)){return t.fromString(e.toString(),r)}static fromString(e,r=new Uint32Array(2)){let n=e.length,i=new t(r);for(let s=0;s<n;){let o=To<n-s?To:n-s,a=new t(new Uint32Array([Number.parseInt(e.slice(s,s+o),10),0])),c=new t(new Uint32Array([Cm[o],0]));i.times(c),i.plus(a),s+=o}return i}static convertArray(e){let r=new Uint32Array(e.length*2);for(let n=-1,i=e.length;++n<i;)t.from(e[n],new Uint32Array(r.buffer,r.byteOffset+2*n*4,2));return r}static multiply(e,r){return new t(new Uint32Array(e.buffer)).times(r)}static add(e,r){return new t(new Uint32Array(e.buffer)).plus(r)}},Wn=class t extends dc{negate(){return this.buffer[0]=~this.buffer[0]+1,this.buffer[1]=~this.buffer[1],this.buffer[0]==0&&++this.buffer[1],this}times(e){return this._times(e),this}plus(e){return this._plus(e),this}lessThan(e){let r=this.buffer[1]<<0,n=e.buffer[1]<<0;return r<n||r===n&&this.buffer[0]<e.buffer[0]}static from(e,r=new Uint32Array(2)){return t.fromString(typeof e=="string"?e:e.toString(),r)}static fromNumber(e,r=new Uint32Array(2)){return t.fromString(e.toString(),r)}static fromString(e,r=new Uint32Array(2)){let n=e.startsWith("-"),i=e.length,s=new t(r);for(let o=n?1:0;o<i;){let a=To<i-o?To:i-o,c=new t(new Uint32Array([Number.parseInt(e.slice(o,o+a),10),0])),l=new t(new Uint32Array([Cm[a],0]));s.times(l),s.plus(c),o+=a}return n?s.negate():s}static convertArray(e){let r=new Uint32Array(e.length*2);for(let n=-1,i=e.length;++n<i;)t.from(e[n],new Uint32Array(r.buffer,r.byteOffset+2*n*4,2));return r}static multiply(e,r){return new t(new Uint32Array(e.buffer)).times(r)}static add(e,r){return new t(new Uint32Array(e.buffer)).plus(r)}},pc=class t{constructor(e){this.buffer=e}high(){return new Wn(new Uint32Array(this.buffer.buffer,this.buffer.byteOffset+8,2))}low(){return new Wn(new Uint32Array(this.buffer.buffer,this.buffer.byteOffset,2))}negate(){return this.buffer[0]=~this.buffer[0]+1,this.buffer[1]=~this.buffer[1],this.buffer[2]=~this.buffer[2],this.buffer[3]=~this.buffer[3],this.buffer[0]==0&&++this.buffer[1],this.buffer[1]==0&&++this.buffer[2],this.buffer[2]==0&&++this.buffer[3],this}times(e){let r=new Qe(new Uint32Array([this.buffer[3],0])),n=new Qe(new Uint32Array([this.buffer[2],0])),i=new Qe(new Uint32Array([this.buffer[1],0])),s=new Qe(new Uint32Array([this.buffer[0],0])),o=new Qe(new Uint32Array([e.buffer[3],0])),a=new Qe(new Uint32Array([e.buffer[2],0])),c=new Qe(new Uint32Array([e.buffer[1],0])),l=new Qe(new Uint32Array([e.buffer[0],0])),u=Qe.multiply(s,l);this.buffer[0]=u.low();let f=new Qe(new Uint32Array([u.high(),0]));return u=Qe.multiply(i,l),f.plus(u),u=Qe.multiply(s,c),f.plus(u),this.buffer[1]=f.low(),this.buffer[3]=f.lessThan(u)?1:0,this.buffer[2]=f.high(),new Qe(new Uint32Array(this.buffer.buffer,this.buffer.byteOffset+8,2)).plus(Qe.multiply(n,l)).plus(Qe.multiply(i,c)).plus(Qe.multiply(s,a)),this.buffer[3]+=Qe.multiply(r,l).plus(Qe.multiply(n,c)).plus(Qe.multiply(i,a)).plus(Qe.multiply(s,o)).low(),this}plus(e){let r=new Uint32Array(4);return r[3]=this.buffer[3]+e.buffer[3]>>>0,r[2]=this.buffer[2]+e.buffer[2]>>>0,r[1]=this.buffer[1]+e.buffer[1]>>>0,r[0]=this.buffer[0]+e.buffer[0]>>>0,r[0]<this.buffer[0]>>>0&&++r[1],r[1]<this.buffer[1]>>>0&&++r[2],r[2]<this.buffer[2]>>>0&&++r[3],this.buffer[3]=r[3],this.buffer[2]=r[2],this.buffer[1]=r[1],this.buffer[0]=r[0],this}hex(){return`${Ao(this.buffer[3])} ${Ao(this.buffer[2])} ${Ao(this.buffer[1])} ${Ao(this.buffer[0])}`}static multiply(e,r){return new t(new Uint32Array(e.buffer)).times(r)}static add(e,r){return new t(new Uint32Array(e.buffer)).plus(r)}static from(e,r=new Uint32Array(4)){return t.fromString(typeof e=="string"?e:e.toString(),r)}static fromNumber(e,r=new Uint32Array(4)){return t.fromString(e.toString(),r)}static fromString(e,r=new Uint32Array(4)){let n=e.startsWith("-"),i=e.length,s=new t(r);for(let o=n?1:0;o<i;){let a=To<i-o?To:i-o,c=new t(new Uint32Array([Number.parseInt(e.slice(o,o+a),10),0,0,0])),l=new t(new Uint32Array([Cm[a],0,0,0]));s.times(l),s.plus(c),o+=a}return n?s.negate():s}static convertArray(e){let r=new Uint32Array(e.length*4);for(let n=-1,i=e.length;++n<i;)t.from(e[n],new Uint32Array(r.buffer,r.byteOffset+16*n,4));return r}};var Fm={};sr(Fm,{toIntervalDayTimeInt32Array:()=>Rm,toIntervalDayTimeObjects:()=>ZE,toIntervalMonthDayNanoInt32Array:()=>Bm,toIntervalMonthDayNanoObjects:()=>JE});function Rm(t){var e,r;let n=t.length,i=new Int32Array(n*2);for(let s=0,o=0;s<n;s++){let a=t[s];i[o++]=(e=a.days)!==null&&e!==void 0?e:0,i[o++]=(r=a.milliseconds)!==null&&r!==void 0?r:0}return i}function Bm(t){var e,r;let n=t.length,i=new Int32Array(n*4);for(let s=0,o=0;s<n;s++){let a=t[s];i[o++]=(e=a.months)!==null&&e!==void 0?e:0,i[o++]=(r=a.days)!==null&&r!==void 0?r:0;let c=a.nanoseconds;if(c){let l=BigInt(c);i[o++]=Number(l&BigInt(4294967295))>>>0,i[o++]=Number(l>>BigInt(32))>>>0}else o+=2}return i}function ZE(t){let e=t.length,r=new Array(e/2);for(let n=0,i=0;n<e;n+=2)r[i++]={days:t[n],milliseconds:t[n+1]};return r}function JE(t,e){let r=t.length,n=new Array(r/4);for(let i=0,s=0;i<r;i+=4){let o=BigInt(t[i+3])<<BigInt(32)|BigInt(t[i+2]>>>0);n[s++]={months:t[i],days:t[i+1],nanoseconds:e?`${o}`:o}}return n}var Eo=class extends ie{constructor(e,r,n,i,s=Ve.V5,o=[]){super(),this.nodesIndex=-1,this.buffersIndex=-1,this.variadicBufferIndex=-1,this.bytes=e,this.nodes=r,this.buffers=n,this.dictionaries=i,this.metadataVersion=s,this.variadicBufferCounts=o}visit(e){return super.visit(e instanceof te?e.type:e)}visitNull(e,{length:r}=this.nextFieldNode()){return q({type:e,length:r})}visitBool(e,{length:r,nullCount:n}=this.nextFieldNode()){return q({type:e,length:r,nullCount:n,nullBitmap:this.readNullBitmap(e,n),data:this.readData(e)})}visitInt(e,{length:r,nullCount:n}=this.nextFieldNode()){return q({type:e,length:r,nullCount:n,nullBitmap:this.readNullBitmap(e,n),data:this.readData(e)})}visitFloat(e,{length:r,nullCount:n}=this.nextFieldNode()){return q({type:e,length:r,nullCount:n,nullBitmap:this.readNullBitmap(e,n),data:this.readData(e)})}visitUtf8(e,{length:r,nullCount:n}=this.nextFieldNode()){return q({type:e,length:r,nullCount:n,nullBitmap:this.readNullBitmap(e,n),valueOffsets:this.readOffsets(e),data:this.readData(e)})}visitLargeUtf8(e,{length:r,nullCount:n}=this.nextFieldNode()){return q({type:e,length:r,nullCount:n,nullBitmap:this.readNullBitmap(e,n),valueOffsets:this.readOffsets(e),data:this.readData(e)})}visitUtf8View(e,{length:r,nullCount:n}=this.nextFieldNode()){let i=this.readNullBitmap(e,n),s=this.readData(e),o=this.readVariadicBuffers(this.nextVariadicBufferCount());return q({type:e,length:r,nullCount:n,nullBitmap:i,views:s,variadicBuffers:o})}visitBinary(e,{length:r,nullCount:n}=this.nextFieldNode()){return q({type:e,length:r,nullCount:n,nullBitmap:this.readNullBitmap(e,n),valueOffsets:this.readOffsets(e),data:this.readData(e)})}visitLargeBinary(e,{length:r,nullCount:n}=this.nextFieldNode()){return q({type:e,length:r,nullCount:n,nullBitmap:this.readNullBitmap(e,n),valueOffsets:this.readOffsets(e),data:this.readData(e)})}visitBinaryView(e,{length:r,nullCount:n}=this.nextFieldNode()){let i=this.readNullBitmap(e,n),s=this.readData(e),o=this.readVariadicBuffers(this.nextVariadicBufferCount());return q({type:e,length:r,nullCount:n,nullBitmap:i,views:s,variadicBuffers:o})}visitFixedSizeBinary(e,{length:r,nullCount:n}=this.nextFieldNode()){return q({type:e,length:r,nullCount:n,nullBitmap:this.readNullBitmap(e,n),data:this.readData(e)})}visitDate(e,{length:r,nullCount:n}=this.nextFieldNode()){return q({type:e,length:r,nullCount:n,nullBitmap:this.readNullBitmap(e,n),data:this.readData(e)})}visitTimestamp(e,{length:r,nullCount:n}=this.nextFieldNode()){return q({type:e,length:r,nullCount:n,nullBitmap:this.readNullBitmap(e,n),data:this.readData(e)})}visitTime(e,{length:r,nullCount:n}=this.nextFieldNode()){return q({type:e,length:r,nullCount:n,nullBitmap:this.readNullBitmap(e,n),data:this.readData(e)})}visitDecimal(e,{length:r,nullCount:n}=this.nextFieldNode()){return q({type:e,length:r,nullCount:n,nullBitmap:this.readNullBitmap(e,n),data:this.readData(e)})}visitList(e,{length:r,nullCount:n}=this.nextFieldNode()){return q({type:e,length:r,nullCount:n,nullBitmap:this.readNullBitmap(e,n),valueOffsets:this.readOffsets(e),child:this.visit(e.children[0])})}visitLargeList(e,{length:r,nullCount:n}=this.nextFieldNode()){return q({type:e,length:r,nullCount:n,nullBitmap:this.readNullBitmap(e,n),valueOffsets:this.readOffsets(e),child:this.visit(e.children[0])})}visitStruct(e,{length:r,nullCount:n}=this.nextFieldNode()){return q({type:e,length:r,nullCount:n,nullBitmap:this.readNullBitmap(e,n),children:this.visitMany(e.children)})}visitUnion(e,{length:r,nullCount:n}=this.nextFieldNode()){return this.metadataVersion<Ve.V5&&this.readNullBitmap(e,n),e.mode===$e.Sparse?this.visitSparseUnion(e,{length:r,nullCount:n}):this.visitDenseUnion(e,{length:r,nullCount:n})}visitDenseUnion(e,{length:r,nullCount:n}=this.nextFieldNode()){return q({type:e,length:r,nullCount:n,typeIds:this.readTypeIds(e),valueOffsets:this.readOffsets(e),children:this.visitMany(e.children)})}visitSparseUnion(e,{length:r,nullCount:n}=this.nextFieldNode()){return q({type:e,length:r,nullCount:n,typeIds:this.readTypeIds(e),children:this.visitMany(e.children)})}visitDictionary(e,{length:r,nullCount:n}=this.nextFieldNode()){return q({type:e,length:r,nullCount:n,nullBitmap:this.readNullBitmap(e,n),data:this.readData(e.indices),dictionary:this.readDictionary(e)})}visitInterval(e,{length:r,nullCount:n}=this.nextFieldNode()){return q({type:e,length:r,nullCount:n,nullBitmap:this.readNullBitmap(e,n),data:this.readData(e)})}visitDuration(e,{length:r,nullCount:n}=this.nextFieldNode()){return q({type:e,length:r,nullCount:n,nullBitmap:this.readNullBitmap(e,n),data:this.readData(e)})}visitFixedSizeList(e,{length:r,nullCount:n}=this.nextFieldNode()){return q({type:e,length:r,nullCount:n,nullBitmap:this.readNullBitmap(e,n),child:this.visit(e.children[0])})}visitMap(e,{length:r,nullCount:n}=this.nextFieldNode()){return q({type:e,length:r,nullCount:n,nullBitmap:this.readNullBitmap(e,n),valueOffsets:this.readOffsets(e),child:this.visit(e.children[0])})}nextFieldNode(){return this.nodes[++this.nodesIndex]}nextBufferRange(){return this.buffers[++this.buffersIndex]}readNullBitmap(e,r,n=this.nextBufferRange()){return r>0&&this.readData(e,n)||new Uint8Array(0)}readOffsets(e,r){return this.readData(e,r)}readTypeIds(e,r){return this.readData(e,r)}readData(e,{length:r,offset:n}=this.nextBufferRange()){return this.bytes.subarray(n,n+r)}readVariadicBuffers(e){return Array.from({length:e},()=>this.readData(null))}nextVariadicBufferCount(){var e;return(e=this.variadicBufferCounts[++this.variadicBufferIndex])!==null&&e!==void 0?e:0}readDictionary(e){return this.dictionaries.get(e.id)}},yf=class extends Eo{constructor(e,r,n,i,s,o=[]){super(new Uint8Array(0),r,n,i,s,o),this.sources=e}readNullBitmap(e,r,{offset:n}=this.nextBufferRange()){return r<=0?new Uint8Array(0):fs(this.sources[n])}readOffsets(e,{offset:r}=this.nextBufferRange()){return me(Uint8Array,me(e.OffsetArrayType,this.sources[r]))}readTypeIds(e,{offset:r}=this.nextBufferRange()){return me(Uint8Array,me(e.ArrayType,this.sources[r]))}readData(e,{offset:r}=this.nextBufferRange()){let{sources:n}=this;if(G.isTimestamp(e))return me(Uint8Array,Wn.convertArray(n[r]));if((G.isInt(e)||G.isTime(e))&&e.bitWidth===64||G.isDuration(e))return me(Uint8Array,Wn.convertArray(n[r]));if(G.isDate(e)&&e.unit===ct.MILLISECOND)return me(Uint8Array,Wn.convertArray(n[r]));if(G.isDecimal(e))return me(Uint8Array,pc.convertArray(n[r]));if(G.isBinary(e)||G.isLargeBinary(e)||G.isFixedSizeBinary(e))return QE(n[r]);if(G.isBinaryView(e))return eC(n[r]);if(G.isUtf8View(e))return tC(n[r]);if(G.isBool(e))return fs(n[r]);if(G.isUtf8(e)||G.isLargeUtf8(e))return ur(n[r].join(""));if(G.isInterval(e))switch(e.unit){case Ke.DAY_TIME:return Rm(n[r]);case Ke.MONTH_DAY_NANO:return Bm(n[r]);default:break}return me(Uint8Array,me(e.ArrayType,n[r].map(i=>+i)))}readVariadicBuffers(e){let r=[];for(let n=0;n<e;n++){let{offset:i}=this.nextBufferRange(),s=this.sources[i];r.push(H_(s))}return r}};function H_(t){let e=new Uint8Array(t.length/2);for(let r=0;r<t.length;r+=2)e[r>>1]=Number.parseInt(t.slice(r,r+2),16);return e}function QE(t){return H_(t.join(""))}function $_(t,e){let r=new Uint8Array(t.length*16),n=new DataView(r.buffer);for(let[i,s]of t.entries()){let o=i*16,a=s.SIZE;if(n.setInt32(o,a,!0),s.INLINED!==void 0){let c=e(s.INLINED);for(let l=0;l<c.length&&l<12;l++)r[o+4+l]=c[l]}else{let c=s.PREFIX_HEX;for(let l=0;l<8&&l<c.length;l+=2)r[o+4+(l>>1)]=Number.parseInt(c.slice(l,l+2),16);n.setInt32(o+8,s.BUFFER_INDEX,!0),n.setInt32(o+12,s.OFFSET,!0)}}return r}function eC(t){return $_(t,e=>{let r=new Uint8Array(e.length/2);for(let n=0;n<e.length;n+=2)r[n>>1]=Number.parseInt(e.slice(n,n+2),16);return r})}function tC(t){return $_(t,e=>new TextEncoder().encode(e))}var bf=class extends Eo{constructor(e,r,n,i,s,o=[]){super(new Uint8Array(0),r,n,i,s,o),this.bodyChunks=e}readData(e,r=this.nextBufferRange()){return this.bodyChunks[this.buffersIndex]}};var Co=class extends Vt{constructor(e){super(e),this._values=new Jt(Uint8Array)}get byteLength(){let e=this._pendingLength+this.length*4;return this._offsets&&(e+=this._offsets.byteLength),this._values&&(e+=this._values.byteLength),this._nulls&&(e+=this._nulls.byteLength),e}setValue(e,r){return super.setValue(e,Z(r))}_flushPending(e,r){let n=this._offsets,i=this._values.reserve(r).buffer,s=0;for(let[o,a]of e)if(a===void 0)n.set(o,0);else{let c=a.length;i.set(a,s),n.set(o,c),s+=c}}};var Lo=class extends Vt{constructor(e){super(e),this._values=new Jt(Uint8Array)}get byteLength(){let e=this._pendingLength+this.length*4;return this._offsets&&(e+=this._offsets.byteLength),this._values&&(e+=this._values.byteLength),this._nulls&&(e+=this._nulls.byteLength),e}setValue(e,r){return super.setValue(e,Z(r))}_flushPending(e,r){let n=this._offsets,i=this._values.reserve(r).buffer,s=0;for(let[o,a]of e)if(a===void 0)n.set(o,BigInt(0));else{let c=a.length;i.set(a,s),n.set(o,BigInt(c)),s+=c}}};var vf=class extends We{constructor(e){super(e),this._values=new Io}setValue(e,r){this._values.set(e,+r)}};var gs=class extends pt{};gs.prototype._setValue=am;var mc=class extends gs{};mc.prototype._setValue=Vu;var gc=class extends gs{};gc.prototype._setValue=ku;var yc=class extends pt{};yc.prototype._setValue=um;var _f=class extends We{constructor({type:e,nullValues:r,dictionaryHashFunction:n}){super({type:new Ut(e.dictionary,e.indices,e.id,e.isOrdered)}),this._nulls=null,this._dictionaryOffset=0,this._keysToIndices=Object.create(null),this.indices=qn({type:this.type.indices,nullValues:r}),this.dictionary=qn({type:this.type.dictionary,nullValues:null}),typeof n=="function"&&(this.valueToKey=n)}get values(){return this.indices.values}get nullCount(){return this.indices.nullCount}get nullBitmap(){return this.indices.nullBitmap}get byteLength(){return this.indices.byteLength+this.dictionary.byteLength}get reservedLength(){return this.indices.reservedLength+this.dictionary.reservedLength}get reservedByteLength(){return this.indices.reservedByteLength+this.dictionary.reservedByteLength}isValid(e){return this.indices.isValid(e)}setValid(e,r){let n=this.indices;return r=n.setValid(e,r),this.length=n.length,r}setValue(e,r){let n=this._keysToIndices,i=this.valueToKey(r),s=n[i];return s===void 0&&(n[i]=s=this._dictionaryOffset+this.dictionary.append(r).length-1),this.indices.setValue(e,s)}flush(){let e=this.type,r=this._dictionary,n=this.dictionary.toVector(),i=this.indices.flush().clone(e);return i.dictionary=r?r.concat(n):n,this.finished||(this._dictionaryOffset+=n.length),this._dictionary=i.dictionary,this.clear(),i}finish(){return this.indices.finish(),this.dictionary.finish(),this._dictionaryOffset=0,this._keysToIndices=Object.create(null),super.finish()}clear(){return this.indices.clear(),this.dictionary.clear(),super.clear()}valueToKey(e){return typeof e=="string"?e:`${e}`}};var bc=class extends pt{};bc.prototype._setValue=om;var xf=class extends We{setValue(e,r){let[n]=this.children,i=e*this.stride;for(let s=-1,o=this.stride;++s<o;)n.set(i+s,r[s])}setValid(e,r){return super.setValid(e,r)||this.children[0].setValid((e+1)*this.stride-1,!1),r}addChild(e,r="0"){if(this.numChildren>0)throw new Error("FixedSizeListBuilder can only have one child.");let n=this.children.push(e);return this.type=new At(this.type.listSize,new te(r,e.type,!0)),n}};var ys=class extends pt{setValue(e,r){this._values.set(e,r)}},Sf=class extends ys{setValue(e,r){super.setValue(e,sc(r))}},wf=class extends ys{},Mf=class extends ys{};var Fi=class extends pt{};Fi.prototype._setValue=fm;var vc=class extends Fi{};vc.prototype._setValue=Xu;var _c=class extends Fi{};_c.prototype._setValue=Yu;var xc=class extends Fi{};xc.prototype._setValue=Zu;var Kn=class extends pt{};Kn.prototype._setValue=hm;var Sc=class extends Kn{};Sc.prototype._setValue=Ju;var wc=class extends Kn{};wc.prototype._setValue=Qu;var Mc=class extends Kn{};Mc.prototype._setValue=ef;var Ic=class extends Kn{};Ic.prototype._setValue=tf;var Dr=class extends pt{setValue(e,r){this._values.set(e,r)}},If=class extends Dr{},Af=class extends Dr{},Tf=class extends Dr{},Ef=class extends Dr{},Cf=class extends Dr{},Lf=class extends Dr{},Rf=class extends Dr{},Bf=class extends Dr{};var Ff=class extends Vt{constructor(e){super(e),this._offsets=new Ri(e.type)}addChild(e,r="0"){if(this.numChildren>0)throw new Error("ListBuilder can only have one child.");return this.children[this.numChildren]=e,this.type=new lt(new te(r,e.type,!0)),this.numChildren-1}_flushPending(e){let r=this._offsets,[n]=this.children;for(let[i,s]of e)if(typeof s>"u")r.set(i,0);else{let o=s,a=o.length,c=r.set(i,a).buffer[i];for(let l=-1;++l<a;)n.set(c+l,o[l])}}};var Nf=class extends Vt{constructor(e){super(e),this._offsets=new Ri(e.type)}addChild(e,r="0"){if(this.numChildren>0)throw new Error("LargeListBuilder can only have one child.");return this.children[this.numChildren]=e,this.type=new Lr(new te(r,e.type,!0)),this.numChildren-1}_flushPending(e){let r=this._offsets,[n]=this.children;for(let[i,s]of e)if(typeof s>"u")r.set(i,BigInt(0));else{let o=s,a=o.length,c=ge(r.set(i,BigInt(a)).buffer[i]);for(let l=-1;++l<a;)n.set(c+l,o[l])}}};var Df=class extends Vt{set(e,r){return super.set(e,r)}setValue(e,r){let n=r instanceof Map?r:new Map(Object.entries(r)),i=this._pending||(this._pending=new Map),s=i.get(e);s&&(this._pendingLength-=s.size),this._pendingLength+=n.size,i.set(e,n)}addChild(e,r=`${this.numChildren}`){if(this.numChildren>0)throw new Error("ListBuilder can only have one child.");return this.children[this.numChildren]=e,this.type=new Br(new te(r,e.type,!0),this.type.keysSorted),this.numChildren-1}_flushPending(e){let r=this._offsets,[n]=this.children;for(let[i,s]of e)if(s===void 0)r.set(i,0);else{let{[i]:o,[i+1]:a}=r.set(i,s.size).buffer;for(let c of s.entries())if(n.set(o,c),++o>=a)break}}};var Pf=class extends We{setValue(e,r){}setValid(e,r){return this.length=Math.max(e+1,this.length),r}};var Of=class extends We{setValue(e,r){let{children:n,type:i}=this;switch(Array.isArray(r)||r.constructor){case!0:return i.children.forEach((s,o)=>n[o].set(e,r[o]));case Map:return i.children.forEach((s,o)=>n[o].set(e,r.get(s.name)));default:return i.children.forEach((s,o)=>n[o].set(e,r[s.name]))}}setValid(e,r){return super.setValid(e,r)||this.children.forEach(n=>n.setValid(e,r)),r}addChild(e,r=`${this.numChildren}`){let n=this.children.push(e);return this.type=new Ue([...this.type.children,new te(r,e.type,!0)]),n}};var Xn=class extends pt{};Xn.prototype._setValue=cm;var Ac=class extends Xn{};Ac.prototype._setValue=Gu;var Tc=class extends Xn{};Tc.prototype._setValue=zu;var Ec=class extends Xn{};Ec.prototype._setValue=ju;var Cc=class extends Xn{};Cc.prototype._setValue=Hu;var Yn=class extends pt{};Yn.prototype._setValue=lm;var Lc=class extends Yn{};Lc.prototype._setValue=$u;var Rc=class extends Yn{};Rc.prototype._setValue=Wu;var Bc=class extends Yn{};Bc.prototype._setValue=qu;var Fc=class extends Yn{};Fc.prototype._setValue=Ku;var Ro=class extends We{constructor(e){super(e),this._typeIds=new zn(Int8Array,0,1),typeof e.valueToChildTypeId=="function"&&(this._valueToChildTypeId=e.valueToChildTypeId)}get typeIdToChildIndex(){return this.type.typeIdToChildIndex}append(e,r){return this.set(this.length,e,r)}set(e,r,n){return n===void 0&&(n=this._valueToChildTypeId(this,r,e)),this.setValue(e,r,n),this}setValue(e,r,n){this._typeIds.set(e,n);let i=this.type.typeIdToChildIndex[n],s=this.children[i];s?.set(e,r),this.length=Math.max(e+1,this.length)}addChild(e,r=`${this.children.length}`){let n=this.children.push(e),{type:{children:i,mode:s,typeIds:o}}=this,a=[...i,new te(r,e.type)];return this.type=new Rr(s,[...o,n],a),n}_valueToChildTypeId(e,r,n){throw new Error("Cannot map UnionBuilder value to child typeId. Pass the `childTypeId` as the second argument to unionBuilder.append(), or supply a `valueToChildTypeId` function as part of the UnionBuilder constructor options.")}},Uf=class extends Ro{},Vf=class extends Ro{constructor(e){super(e),this._offsets=new zn(Int32Array)}setValue(e,r,n){let i=this._typeIds.set(e,n).buffer[e],s=this.getChildAt(this.type.typeIdToChildIndex[i]),o=this._offsets.set(e,s.length).buffer[e];s?.set(o,r),this.length=Math.max(e+1,this.length)}};var Nc=class extends Vt{constructor(e){super(e),this._values=new Jt(Uint8Array)}get byteLength(){let e=this._pendingLength+this.length*4;return this._offsets&&(e+=this._offsets.byteLength),this._values&&(e+=this._values.byteLength),this._nulls&&(e+=this._nulls.byteLength),e}setValue(e,r){return super.setValue(e,ur(r))}_flushPending(e,r){}};Nc.prototype._flushPending=Co.prototype._flushPending;var Dc=class extends Vt{constructor(e){super(e),this._values=new Jt(Uint8Array)}get byteLength(){let e=this._pendingLength+this.length*4;return this._offsets&&(e+=this._offsets.byteLength),this._values&&(e+=this._values.byteLength),this._nulls&&(e+=this._nulls.byteLength),e}setValue(e,r){return super.setValue(e,ur(r))}_flushPending(e,r){}};Dc.prototype._flushPending=Lo.prototype._flushPending;var Bo=class extends We{constructor(e){super(e),this._variadicBuffers=[],this._currentBuffer=null,this._currentBufferIndex=0,this._currentBufferOffset=0,this._bufferSize=32*1024*1024,this._views=new Jt(Uint8Array)}get byteLength(){let e=0;this._views&&(e+=this._views.byteLength),this._nulls&&(e+=this._nulls.byteLength);for(let r of this._variadicBuffers)e+=r.byteLength;return this._currentBuffer&&(e+=this._currentBuffer.byteLength),e}setValue(e,r){return this.writeBinaryValue(e,this.encodeValue(r))}writeBinaryValue(e,r){let n=r.length,i=(e+1)*de.ELEMENT_WIDTH,s=this._views.length;i>s&&this._views.reserve(i-s);let o=this._views.buffer,a=e*de.ELEMENT_WIDTH,c=new DataView(o.buffer,o.byteOffset+a,de.ELEMENT_WIDTH);if(c.setInt32(de.LENGTH_OFFSET,n,!0),n<=de.INLINE_CAPACITY){o.set(r,a+de.INLINE_OFFSET);for(let l=n;l<de.INLINE_CAPACITY;l++)o[a+de.INLINE_OFFSET+l]=0}else{let l=new DataView(r.buffer,r.byteOffset,Math.min(4,n));c.setUint32(de.INLINE_OFFSET,l.getUint32(0,!0),!0),(!this._currentBuffer||this._currentBufferOffset+n>this._bufferSize)&&(this._currentBuffer&&this._variadicBuffers.push(this._currentBuffer.buffer.slice(0,this._currentBufferOffset)),this._currentBuffer=new Jt(Uint8Array),this._currentBufferIndex=this._variadicBuffers.length,this._currentBufferOffset=0),this._currentBuffer.reserve(n).buffer.set(r,this._currentBufferOffset),c.setInt32(de.BUFFER_INDEX_OFFSET,this._currentBufferIndex,!0),c.setInt32(de.BUFFER_OFFSET_OFFSET,this._currentBufferOffset,!0),this._currentBufferOffset+=n}return this}encodeValue(e){return Z(e)}setValid(e,r){let n=(e+1)*de.ELEMENT_WIDTH,i=this._views.length;n>i&&this._views.reserve(n-i);let s=super.setValid(e,r);if(!s){let o=this._views.buffer,a=e*de.ELEMENT_WIDTH;for(let c=0;c<de.ELEMENT_WIDTH;c++)o[a+c]=0}return s}clear(){return this._variadicBuffers=[],this._currentBuffer=null,this._currentBufferIndex=0,this._currentBufferOffset=0,this._views.clear(),super.clear()}flush(){let{type:e,length:r,nullCount:n,_views:i,_nulls:s}=this;this._currentBuffer&&this._currentBufferOffset>0&&(this._variadicBuffers.push(this._currentBuffer.buffer.slice(0,this._currentBufferOffset)),this._currentBuffer=null,this._currentBufferOffset=0);let o=i.flush(r*de.ELEMENT_WIDTH),a=n>0?s.flush(r):void 0,c=this._variadicBuffers.slice();return this._variadicBuffers=[],this._currentBufferIndex=0,this.clear(),q({type:e,length:r,nullCount:n,nullBitmap:a,views:o,variadicBuffers:c})}finish(){return this.finished=!0,this}};var kf=class extends Bo{constructor(e){super(e)}setValue(e,r){return this.writeBinaryValue(e,ur(r))}};var Nm=class extends ie{visitNull(){return Pf}visitBool(){return vf}visitInt(){return Dr}visitInt8(){return If}visitInt16(){return Af}visitInt32(){return Tf}visitInt64(){return Ef}visitUint8(){return Cf}visitUint16(){return Lf}visitUint32(){return Rf}visitUint64(){return Bf}visitFloat(){return ys}visitFloat16(){return Sf}visitFloat32(){return wf}visitFloat64(){return Mf}visitUtf8(){return Nc}visitLargeUtf8(){return Dc}visitBinary(){return Co}visitLargeBinary(){return Lo}visitFixedSizeBinary(){return bc}visitDate(){return gs}visitDateDay(){return mc}visitDateMillisecond(){return gc}visitTimestamp(){return Xn}visitTimestampSecond(){return Ac}visitTimestampMillisecond(){return Tc}visitTimestampMicrosecond(){return Ec}visitTimestampNanosecond(){return Cc}visitTime(){return Yn}visitTimeSecond(){return Lc}visitTimeMillisecond(){return Rc}visitTimeMicrosecond(){return Bc}visitTimeNanosecond(){return Fc}visitDecimal(){return yc}visitList(){return Ff}visitLargeList(){return Nf}visitStruct(){return Of}visitUnion(){return Ro}visitDenseUnion(){return Vf}visitSparseUnion(){return Uf}visitDictionary(){return _f}visitInterval(){return Fi}visitIntervalDayTime(){return vc}visitIntervalYearMonth(){return _c}visitIntervalMonthDayNano(){return xc}visitDuration(){return Kn}visitDurationSecond(){return Sc}visitDurationMillisecond(){return wc}visitDurationMicrosecond(){return Mc}visitDurationNanosecond(){return Ic}visitFixedSizeList(){return xf}visitMap(){return Df}visitBinaryView(){return Bo}visitUtf8View(){return kf}},W_=new Nm;var re=class extends ie{compareSchemas(e,r){return e===r||r instanceof e.constructor&&this.compareManyFields(e.fields,r.fields)}compareManyFields(e,r){return e===r||Array.isArray(e)&&Array.isArray(r)&&e.length===r.length&&e.every((n,i)=>this.compareFields(n,r[i]))}compareFields(e,r){return e===r||r instanceof e.constructor&&e.name===r.name&&e.nullable===r.nullable&&this.visit(e.type,r.type)}};function qt(t,e){return e instanceof t.constructor}function Zn(t,e){return t===e||qt(t,e)}function Jn(t,e){return t===e||qt(t,e)&&t.bitWidth===e.bitWidth&&t.isSigned===e.isSigned}function Gf(t,e){return t===e||qt(t,e)&&t.precision===e.precision}function rC(t,e){return t===e||qt(t,e)&&t.byteWidth===e.byteWidth}function Dm(t,e){return t===e||qt(t,e)&&t.unit===e.unit}function Pc(t,e){return t===e||qt(t,e)&&t.unit===e.unit&&t.timezone===e.timezone}function Oc(t,e){return t===e||qt(t,e)&&t.unit===e.unit&&t.bitWidth===e.bitWidth}function q_(t,e){return t===e||qt(t,e)&&t.children.length===e.children.length&&Cn.compareManyFields(t.children,e.children)}function nC(t,e){return t===e||qt(t,e)&&t.children.length===e.children.length&&Cn.compareManyFields(t.children,e.children)}function Pm(t,e){return t===e||qt(t,e)&&t.mode===e.mode&&t.typeIds.every((r,n)=>r===e.typeIds[n])&&Cn.compareManyFields(t.children,e.children)}function iC(t,e){return t===e||qt(t,e)&&t.id===e.id&&t.isOrdered===e.isOrdered&&Cn.visit(t.indices,e.indices)&&Cn.visit(t.dictionary,e.dictionary)}function zf(t,e){return t===e||qt(t,e)&&t.unit===e.unit}function Uc(t,e){return t===e||qt(t,e)&&t.unit===e.unit}function sC(t,e){return t===e||qt(t,e)&&t.listSize===e.listSize&&t.children.length===e.children.length&&Cn.compareManyFields(t.children,e.children)}function oC(t,e){return t===e||qt(t,e)&&t.keysSorted===e.keysSorted&&t.children.length===e.children.length&&Cn.compareManyFields(t.children,e.children)}re.prototype.visitNull=Zn;re.prototype.visitBool=Zn;re.prototype.visitInt=Jn;re.prototype.visitInt8=Jn;re.prototype.visitInt16=Jn;re.prototype.visitInt32=Jn;re.prototype.visitInt64=Jn;re.prototype.visitUint8=Jn;re.prototype.visitUint16=Jn;re.prototype.visitUint32=Jn;re.prototype.visitUint64=Jn;re.prototype.visitFloat=Gf;re.prototype.visitFloat16=Gf;re.prototype.visitFloat32=Gf;re.prototype.visitFloat64=Gf;re.prototype.visitUtf8=Zn;re.prototype.visitLargeUtf8=Zn;re.prototype.visitUtf8View=Zn;re.prototype.visitBinary=Zn;re.prototype.visitLargeBinary=Zn;re.prototype.visitBinaryView=Zn;re.prototype.visitFixedSizeBinary=rC;re.prototype.visitDate=Dm;re.prototype.visitDateDay=Dm;re.prototype.visitDateMillisecond=Dm;re.prototype.visitTimestamp=Pc;re.prototype.visitTimestampSecond=Pc;re.prototype.visitTimestampMillisecond=Pc;re.prototype.visitTimestampMicrosecond=Pc;re.prototype.visitTimestampNanosecond=Pc;re.prototype.visitTime=Oc;re.prototype.visitTimeSecond=Oc;re.prototype.visitTimeMillisecond=Oc;re.prototype.visitTimeMicrosecond=Oc;re.prototype.visitTimeNanosecond=Oc;re.prototype.visitDecimal=Zn;re.prototype.visitList=q_;re.prototype.visitLargeList=q_;re.prototype.visitStruct=nC;re.prototype.visitUnion=Pm;re.prototype.visitDenseUnion=Pm;re.prototype.visitSparseUnion=Pm;re.prototype.visitDictionary=iC;re.prototype.visitInterval=zf;re.prototype.visitIntervalDayTime=zf;re.prototype.visitIntervalYearMonth=zf;re.prototype.visitIntervalMonthDayNano=zf;re.prototype.visitDuration=Uc;re.prototype.visitDurationSecond=Uc;re.prototype.visitDurationMillisecond=Uc;re.prototype.visitDurationMicrosecond=Uc;re.prototype.visitDurationNanosecond=Uc;re.prototype.visitFixedSizeList=sC;re.prototype.visitMap=oC;var Cn=new re;function bs(t,e){return Cn.compareSchemas(t,e)}function K_(t,e){return Cn.compareFields(t,e)}function jf(t,e){return Cn.visit(t,e)}function qn(t){let e=t.type,r=new(W_.getVisitFn(e)())(t);if(e.children&&e.children.length>0){let n=t.children||[],i={nullValues:t.nullValues},s=Array.isArray(n)?((o,a)=>n[a]||i):(({name:o})=>n[o]||i);for(let[o,a]of e.children.entries()){let{type:c}=a,l=s(a,o);r.children.push(qn(Object.assign(Object.assign({},l),{type:c})))}}return r}function Fo(t,e){if(t instanceof pe||t instanceof X||t.type instanceof G||ArrayBuffer.isView(t))return uc(t);let r={type:e??Hf(t),nullValues:[null]},n=[...Om(r)(t)],i=n.length===1?n[0]:n.reduce((s,o)=>s.concat(o));return G.isDictionary(i.type)?i.memoize():i}function Hf(t){if(t.length===0)return new It;let e=0,r=0,n=0,i=0,s=0,o=0,a=0,c=0;for(let l of t){if(l==null){++e;continue}switch(typeof l){case"bigint":++o;continue;case"boolean":++a;continue;case"number":++i;continue;case"string":++s;continue;case"object":Array.isArray(l)?++r:Object.prototype.toString.call(l)==="[object Date]"?++c:++n;continue}throw new TypeError("Unable to infer Vector type from input values, explicit type declaration expected.")}if(i+e===t.length)return new Zr;if(s+e===t.length)return new Ut(new Er,new Wt);if(o+e===t.length)return new kn;if(a+e===t.length)return new Cr;if(c+e===t.length)return new go;if(r+e===t.length){let l=t,u=Hf(l[l.findIndex(f=>f!=null)]);if(l.every(f=>f==null||jf(u,Hf(f))))return new lt(new te("",u,!0))}else if(n+e===t.length){let l=new Map;for(let u of t)for(let f of Object.keys(u))!l.has(f)&&u[f]!=null&&l.set(f,new te(f,Hf([u[f]]),!0));return new Ue([...l.values()])}throw new TypeError("Unable to infer Vector type from input values, explicit type declaration expected.")}function Om(t){let{["queueingStrategy"]:e="count"}=t,{["highWaterMark"]:r=e!=="bytes"?Number.POSITIVE_INFINITY:Math.pow(2,14)}=t,n=e!=="bytes"?"length":"byteLength";return function*(i){let s=0,o=qn(t);for(let a of i)o.append(a)[n]>=r&&++s&&(yield o.toVector());(o.finish().length>0||s===0)&&(yield o.toVector())}}function $f(t,e){return aC(t,e.map(r=>r.data.concat()))}function aC(t,e){let r=[...t.fields],n=[],i={numBatches:e.reduce((f,h)=>Math.max(f,h.length),0)},s=0,o=0,a=-1,c=e.length,l,u=[];for(;i.numBatches-- >0;){for(o=Number.POSITIVE_INFINITY,a=-1;++a<c;)u[a]=l=e[a].shift(),o=Math.min(o,l?l.length:o);Number.isFinite(o)&&(u=cC(r,o,u,e,i),o>0&&(n[s++]=q({type:new Ue(r),length:o,nullCount:0,children:u.slice()})))}return[t=t.assign(r),n.map(f=>new qe(t,f))]}function cC(t,e,r,n,i){var s;let o=(e+63&-64)>>3;for(let a=-1,c=n.length;++a<c;){let l=r[a],u=l?.length;if(u>=e)u===e?r[a]=l:(r[a]=l.slice(0,e),i.numBatches=Math.max(i.numBatches,n[a].unshift(l.slice(e,u-e))));else{let f=t[a];t[a]=f.clone({nullable:!0}),r[a]=(s=l?._changeLengthAndBackfillNullBitmap(e))!==null&&s!==void 0?s:q({type:f.type,length:e,nullCount:e,nullBitmap:new Uint8Array(o)})}}return r}var X_,Y_=Symbol.for("apache-arrow/Table"),Tt=class t{static isTable(e){return e?.[Y_]===!0}constructor(...e){var r,n;if(e.length===0)return this.batches=[],this.schema=new Me([]),this._offsets=[0],this;let i,s;e[0]instanceof Me&&(i=e.shift()),e.at(-1)instanceof Uint32Array&&(s=e.pop());let o=c=>{if(c){if(c instanceof qe)return[c];if(c instanceof t)return c.batches;if(c instanceof pe){if(c.type instanceof Ue)return[new qe(new Me(c.type.children),c)]}else{if(Array.isArray(c))return c.flatMap(l=>o(l));if(typeof c[Symbol.iterator]=="function")return[...c].flatMap(l=>o(l));if(typeof c=="object"){let l=Object.keys(c),u=l.map(d=>new X([c[d]])),f=i??new Me(l.map((d,p)=>new te(String(d),u[p].type,u[p].nullable))),[,h]=$f(f,u);return h.length===0?[new qe(c)]:h}}}return[]},a=e.flatMap(c=>o(c));if(i=(n=i??((r=a[0])===null||r===void 0?void 0:r.schema))!==null&&n!==void 0?n:new Me([]),!(i instanceof Me))throw new TypeError("Table constructor expects a [Schema, RecordBatch[]] pair.");for(let c of a){if(!(c instanceof qe))throw new TypeError("Table constructor expects a [Schema, RecordBatch[]] pair.");if(!bs(i,c.schema))throw new TypeError("Table and inner RecordBatch schemas must be equivalent.")}this.schema=i,this.batches=a,this._offsets=s??af(this.data)}get data(){return this.batches.map(({data:e})=>e)}get numCols(){return this.schema.fields.length}get numRows(){return this.data.reduce((e,r)=>e+r.length,0)}get nullCount(){return this._nullCount===-1&&(this._nullCount=of(this.data)),this._nullCount}isValid(e){return!1}get(e){return null}at(e){return this.get(cs(e,this.numRows))}set(e,r){}indexOf(e,r){return-1}[Symbol.iterator](){return this.batches.length>0?Mo.visit(new X(this.data)):new Array(0)[Symbol.iterator]()}toArray(){return[...this]}toString(){return`[
  ${this.toArray().join(`,
  `)}
]`}concat(...e){let r=this.schema,n=this.data.concat(e.flatMap(({data:i})=>i));return new t(r,n.map(i=>new qe(r,i)))}slice(e,r){let n=this.schema;[e,r]=oc({length:this.numRows},e,r);let i=cf(this.data,this._offsets,e,r);return new t(n,i.map(s=>new qe(n,s)))}getChild(e){return this.getChildAt(this.schema.fields.findIndex(r=>r.name===e))}getChildAt(e){if(e>-1&&e<this.schema.fields.length){let r=this.data.map(n=>n.children[e]);if(r.length===0){let{type:n}=this.schema.fields[e],i=q({type:n,length:0,nullCount:0});r.push(i._changeLengthAndBackfillNullBitmap(this.numRows))}return new X(r)}return null}setChild(e,r){var n;return this.setChildAt((n=this.schema.fields)===null||n===void 0?void 0:n.findIndex(i=>i.name===e),r)}setChildAt(e,r){let n=this.schema,i=[...this.batches];if(e>-1&&e<this.numCols){r||(r=new X([q({type:new It,length:this.numRows})]));let s=n.fields.slice(),o=s[e].clone({type:r.type}),a=this.schema.fields.map((c,l)=>this.getChildAt(l));[s[e],a[e]]=[o,r],[n,i]=$f(n,a)}return new t(n,i)}select(e){let r=this.schema.fields.reduce((n,i,s)=>n.set(i.name,s),new Map);return this.selectAt(e.map(n=>r.get(n)).filter(n=>n>-1))}selectAt(e){let r=this.schema.selectAt(e),n=this.batches.map(i=>i.selectAt(e));return new t(r,n)}assign(e){let r=this.schema.fields,[n,i]=e.schema.fields.reduce((a,c,l)=>{let[u,f]=a,h=r.findIndex(d=>d.name===c.name);return~h?f[h]=l:u.push(l),a},[[],[]]),s=this.schema.assign(e.schema),o=[...r.map((a,c)=>[c,i[c]]).map(([a,c])=>c===void 0?this.getChildAt(a):e.getChildAt(c)),...n.map(a=>e.getChildAt(a))].filter(Boolean);return new t(...$f(s,o))}};X_=Symbol.toStringTag;Tt[X_]=(t=>(t.schema=null,t.batches=[],t._offsets=new Uint32Array([0]),t._nullCount=-1,t[Symbol.isConcatSpreadable]=!0,t[Y_]=!0,t.isValid=wo(lc),t.get=wo(dt.getVisitFn(S.Struct)),t.set=lf(Dt.getVisitFn(S.Struct)),t.indexOf=uf(hs.getVisitFn(S.Struct)),"Table"))(Tt.prototype);Object.defineProperty(Tt,Symbol.hasInstance,{value:function(e){return Function.prototype[Symbol.hasInstance].call(this,e)||this===Tt&&Tt.isTable(e)}});function Wf(t){let e={},r=Object.entries(t);for(let[n,i]of r)e[n]=Fo(i);return new Tt(e)}var J_,Q_=Symbol.for("apache-arrow/RecordBatch"),qe=class t{static isRecordBatch(e){return e?.[Q_]===!0}constructor(...e){switch(e.length){case 3:case 2:{if([this.schema]=e,!(this.schema instanceof Me))throw new TypeError("RecordBatch constructor expects a [Schema, Data] pair.");if([,this.data=q({nullCount:0,type:new Ue(this.schema.fields),children:this.schema.fields.map(r=>q({type:r.type,nullCount:0}))}),this._metadata=new Map]=e,!(this.data instanceof pe))throw new TypeError("RecordBatch constructor expects a [Schema, Data] pair.");[this.schema,this.data]=Z_(this.schema,this.data.children,this.data.length);break}case 1:{let[r]=e,{fields:n,children:i,length:s}=Object.keys(r).reduce((c,l,u)=>(c.children[u]=r[l],c.length=Math.max(c.length,r[l].length),c.fields[u]=te.new({name:l,type:r[l].type,nullable:!0}),c),{length:0,fields:new Array,children:new Array}),o=new Me(n),a=q({type:new Ue(n),length:s,children:i,nullCount:0});[this.schema,this.data]=Z_(o,a.children,s),this._metadata=new Map;break}default:throw new TypeError("RecordBatch constructor expects an Object mapping names to child Data, or a [Schema, Data] pair.")}}get metadata(){return this._metadata}get dictionaries(){return this._dictionaries||(this._dictionaries=ex(this.schema.fields,this.data.children))}get numCols(){return this.schema.fields.length}get numRows(){return this.data.length}get nullCount(){return this.data.nullCount}isValid(e){return this.data.getValid(e)}get(e){return dt.visit(this.data,e)}at(e){return this.get(cs(e,this.numRows))}set(e,r){return Dt.visit(this.data,e,r)}indexOf(e,r){return hs.visit(this.data,e,r)}[Symbol.iterator](){return Mo.visit(new X([this.data]))}toArray(){return[...this]}concat(...e){return new Tt(this.schema,[this,...e])}slice(e,r){let[n]=new X([this.data]).slice(e,r).data;return new t(this.schema,n,this._metadata)}getChild(e){var r;return this.getChildAt((r=this.schema.fields)===null||r===void 0?void 0:r.findIndex(n=>n.name===e))}getChildAt(e){return e>-1&&e<this.schema.fields.length?new X([this.data.children[e]]):null}setChild(e,r){var n;return this.setChildAt((n=this.schema.fields)===null||n===void 0?void 0:n.findIndex(i=>i.name===e),r)}setChildAt(e,r){let n=this.schema,i=this.data;if(e>-1&&e<this.numCols){r||(r=new X([q({type:new It,length:this.numRows})]));let s=n.fields.slice(),o=i.children.slice(),a=s[e].clone({type:r.type});[s[e],o[e]]=[a,r.data[0]],n=new Me(s,new Map(this.schema.metadata)),i=q({type:new Ue(s),length:i.length,children:o})}return new t(n,i,this._metadata)}select(e){let r=this.schema.select(e),n=new Ue(r.fields),i=[];for(let s of e){let o=this.schema.fields.findIndex(a=>a.name===s);~o&&(i[o]=this.data.children[o])}return new t(r,q({type:n,length:this.numRows,children:i}),this._metadata)}selectAt(e){let r=this.schema.selectAt(e),n=e.map(s=>this.data.children[s]).filter(Boolean),i=q({type:new Ue(r.fields),length:this.numRows,children:n});return new t(r,i,this._metadata)}};J_=Symbol.toStringTag;qe[J_]=(t=>(t._nullCount=-1,t[Symbol.isConcatSpreadable]=!0,t[Q_]=!0,"RecordBatch"))(qe.prototype);Object.defineProperty(qe,Symbol.hasInstance,{value:function(e){return Function.prototype[Symbol.hasInstance].call(this,e)||this===qe&&qe.isRecordBatch(e)}});function Z_(t,e,r=e.reduce((n,i)=>Math.max(n,i.length),0)){var n;let i=[...t.fields],s=[...e],o=(r+63&-64)>>3;for(let[a,c]of t.fields.entries()){let l=e[a];(!l||l.length!==r)&&(i[a]=c.clone({nullable:!0}),s[a]=(n=l?._changeLengthAndBackfillNullBitmap(r))!==null&&n!==void 0?n:q({type:c.type,length:r,nullCount:r,nullBitmap:new Uint8Array(o)}))}return[t.assign(i),q({type:new Ue(i),length:r,children:s})]}function ex(t,e,r=new Map){var n,i;if(((n=t?.length)!==null&&n!==void 0?n:0)>0&&t?.length===e?.length)for(let s=-1,o=t.length;++s<o;){let{type:a}=t[s],c=e[s];for(let l of[c,...((i=c?.dictionary)===null||i===void 0?void 0:i.data)||[]])ex(a.children,l?.children,r);if(G.isDictionary(a)){let{id:l}=a;if(!r.has(l))c?.dictionary&&r.set(l,c.dictionary);else if(r.get(l)!==c.dictionary)throw new Error("Cannot create Schema containing two different dictionaries with the same Id")}}return r}var vs=class extends qe{constructor(e,r){let n=e.fields.map(s=>q({type:s.type})),i=q({type:new Ue(e.fields),length:0,nullCount:0,children:n});super(e,i,r||new Map)}};_r();var Vm=t=>`Expected ${we[t]} Message in stream, but was null or length 0.`,km=t=>`Header pointer of flatbuffer-encoded ${we[t]} Message is null or length 0.`,tx=(t,e)=>`Expected to read ${t} metadata bytes, but only read ${e}.`,rx=(t,e)=>`Expected to read ${t} bytes for message body, but only read ${e}.`,No=class{constructor(e){this.source=e instanceof En?e:new En(e)}[Symbol.iterator](){return this}next(){let e;return(e=this.readMetadataLength()).done?Xe:e.value===-1&&(e=this.readMetadataLength()).done?Xe:(e=this.readMetadata(e.value)).done?Xe:e}throw(e){return this.source.throw(e)}return(e){return this.source.return(e)}readMessage(e){let r;if((r=this.next()).done)return null;if(e!=null&&r.value.headerType!==e)throw new Error(Vm(e));return r.value}readMessageBody(e){if(e<=0)return new Uint8Array(0);let r=Z(this.source.read(e));if(r.byteLength<e)throw new Error(rx(e,r.byteLength));return r.byteOffset%8===0&&r.byteOffset+r.byteLength<=r.buffer.byteLength?r:r.slice()}readSchema(e=!1){let r=we.Schema,n=this.readMessage(r),i=n?.header();if(e&&!i)throw new Error(km(r));return i}readMetadataLength(){let e=this.source.read(qf),r=e&&new Nt(e),n=r?.readInt32(0)||0;return{done:n===0,value:n}}readMetadata(e){let r=this.source.read(e);if(!r)return Xe;if(r.byteLength<e)throw new Error(tx(e,r.byteLength));return{done:!1,value:Qt.decode(r)}}},Vc=class{constructor(e,r){this.source=e instanceof Nr?e:Cu(e)?new Bi(e,r):new Nr(e)}[Symbol.asyncIterator](){return this}next(){return H(this,void 0,void 0,function*(){let e;return(e=yield this.readMetadataLength()).done?Xe:e.value===-1&&(e=yield this.readMetadataLength()).done?Xe:(e=yield this.readMetadata(e.value)).done?Xe:e})}throw(e){return H(this,void 0,void 0,function*(){return yield this.source.throw(e)})}return(e){return H(this,void 0,void 0,function*(){return yield this.source.return(e)})}readMessage(e){return H(this,void 0,void 0,function*(){let r;if((r=yield this.next()).done)return null;if(e!=null&&r.value.headerType!==e)throw new Error(Vm(e));return r.value})}readMessageBody(e){return H(this,void 0,void 0,function*(){if(e<=0)return new Uint8Array(0);let r=Z(yield this.source.read(e));if(r.byteLength<e)throw new Error(rx(e,r.byteLength));return r.byteOffset%8===0&&r.byteOffset+r.byteLength<=r.buffer.byteLength?r:r.slice()})}readSchema(){return H(this,arguments,void 0,function*(e=!1){let r=we.Schema,n=yield this.readMessage(r),i=n?.header();if(e&&!i)throw new Error(km(r));return i})}readMetadataLength(){return H(this,void 0,void 0,function*(){let e=yield this.source.read(qf),r=e&&new Nt(e),n=r?.readInt32(0)||0;return{done:n===0,value:n}})}readMetadata(e){return H(this,void 0,void 0,function*(){let r=yield this.source.read(e);if(!r)return Xe;if(r.byteLength<e)throw new Error(tx(e,r.byteLength));return{done:!1,value:Qt.decode(r)}})}},kc=class extends No{constructor(e){super(new Uint8Array(0)),this._schema=!1,this._body=[],this._batchIndex=0,this._dictionaryIndex=0,this._json=e instanceof fc?e:new fc(e)}next(){let{_json:e}=this;if(!this._schema)return this._schema=!0,{done:!1,value:Qt.fromJSON(e.schema,we.Schema)};if(this._dictionaryIndex<e.dictionaries.length){let r=e.dictionaries[this._dictionaryIndex++];return this._body=r.data.columns,{done:!1,value:Qt.fromJSON(r,we.DictionaryBatch)}}if(this._batchIndex<e.batches.length){let r=e.batches[this._batchIndex++];return this._body=r.columns,{done:!1,value:Qt.fromJSON(r,we.RecordBatch)}}return this._body=[],Xe}readMessageBody(e){return r(this._body);function r(n){return(n||[]).reduce((i,s)=>[...i,...s.VALIDITY&&[s.VALIDITY]||[],...s.TYPE_ID&&[s.TYPE_ID]||[],...s.OFFSET&&[s.OFFSET]||[],...s.DATA&&[s.DATA]||[],...s.VIEWS&&[s.VIEWS]||[],...s.VARIADIC_DATA_BUFFERS||[],...r(s.children)],[])}}readMessage(e){let r;if((r=this.next()).done)return null;if(e!=null&&r.value.headerType!==e)throw new Error(Vm(e));return r.value}readSchema(){let e=we.Schema,r=this.readMessage(e),n=r?.header();if(!r||!n)throw new Error(km(e));return n}},qf=4,Um="ARROW1",Do=new Uint8Array(Um.length);for(let t=0;t<Um.length;t+=1)Do[t]=Um.codePointAt(t);function Kf(t,e=0){for(let r=-1,n=Do.length;++r<n;)if(Do[r]!==t[e+r])return!1;return!0}var Po=Do.length,Gm=Po+qf,nx=Po*2+qf;var zm=class{constructor(){this.LZ4_FRAME_MAGIC=new Uint8Array([4,34,77,24]),this.MIN_HEADER_LENGTH=7}isValidCodecEncode(e){let r=new Uint8Array([1,2,3,4,5,6,7,8]),n=e.encode(r);return this._isValidCompressed(n)}_isValidCompressed(e){return this._hasMinimumLength(e)&&this._hasValidMagicNumber(e)&&this._hasValidVersion(e)}_hasMinimumLength(e){return e.length>=this.MIN_HEADER_LENGTH}_hasValidMagicNumber(e){return this.LZ4_FRAME_MAGIC.every((r,n)=>e[n]===r)}_hasValidVersion(e){return(e[4]&192)>>6===1}},jm=class{constructor(){this.ZSTD_MAGIC=new Uint8Array([40,181,47,253]),this.MIN_HEADER_LENGTH=6}isValidCodecEncode(e){let r=new Uint8Array([1,2,3,4,5,6,7,8]),n=e.encode(r);return this._isValidCompressed(n)}_isValidCompressed(e){return this._hasMinimumLength(e)&&this._hasValidMagicNumber(e)}_hasMinimumLength(e){return e.length>=this.MIN_HEADER_LENGTH}_hasValidMagicNumber(e){return this.ZSTD_MAGIC.every((r,n)=>e[n]===r)}},ix={[$t.LZ4_FRAME]:new zm,[$t.ZSTD]:new jm};var Hm=class{constructor(){this.registry={}}set(e,r){if(r?.encode&&typeof r.encode=="function"&&!ix[e].isValidCodecEncode(r))throw new Error(`Encoder for ${$t[e]} is not valid.`);this.registry[e]=r}get(e){var r;return((r=this.registry)===null||r===void 0?void 0:r[e])||null}},Oo=new Hm;var en=class t extends ms{constructor(e){super(),this._impl=e}get closed(){return this._impl.closed}get schema(){return this._impl.schema}get autoDestroy(){return this._impl.autoDestroy}get dictionaries(){return this._impl.dictionaries}get numDictionaries(){return this._impl.numDictionaries}get numRecordBatches(){return this._impl.numRecordBatches}get footer(){return this._impl.isFile()?this._impl.footer:null}isSync(){return this._impl.isSync()}isAsync(){return this._impl.isAsync()}isFile(){return this._impl.isFile()}isStream(){return this._impl.isStream()}next(){return this._impl.next()}throw(e){return this._impl.throw(e)}return(e){return this._impl.return(e)}cancel(){return this._impl.cancel()}reset(e){return this._impl.reset(e),this._DOMStream=void 0,this._nodeStream=void 0,this}open(e){let r=this._impl.open(e);return jr(r)?r.then(()=>this):this}readRecordBatch(e){return this._impl.isFile()?this._impl.readRecordBatch(e):null}[Symbol.iterator](){return this._impl[Symbol.iterator]()}[Symbol.asyncIterator](){return this._impl[Symbol.asyncIterator]()}toDOMStream(){return Ft.toDOMStream(this.isSync()?{[Symbol.iterator]:()=>this}:{[Symbol.asyncIterator]:()=>this})}toNodeStream(){return Ft.toNodeStream(this.isSync()?{[Symbol.iterator]:()=>this}:{[Symbol.asyncIterator]:()=>this},{objectMode:!0})}static throughNode(e){throw new Error('"throughNode" not available in this environment')}static throughDOM(e,r){throw new Error('"throughDOM" not available in this environment')}static from(e){return e instanceof t?e:Tu(e)?uC(e):Cu(e)?dC(e):jr(e)?H(this,void 0,void 0,function*(){return yield t.from(yield e)}):Lu(e)||ka(e)||Bu(e)||Ar(e)?hC(new Nr(e)):fC(new En(e))}static readAll(e){return e instanceof t?e.isSync()?sx(e):ox(e):Tu(e)||ArrayBuffer.isView(e)||Hr(e)||Eu(e)?sx(e):ox(e)}},Qn=class extends en{constructor(e){super(e),this._impl=e}readAll(){return[...this]}[Symbol.iterator](){return this._impl[Symbol.iterator]()}[Symbol.asyncIterator](){return or(this,arguments,function*(){yield ve(yield*Bs(Ur(this[Symbol.iterator]())))})}},_s=class extends en{constructor(e){super(e),this._impl=e}readAll(){return H(this,void 0,void 0,function*(){var e,r,n,i;let s=new Array;try{for(var o=!0,a=Ur(this),c;c=yield a.next(),e=c.done,!e;o=!0){i=c.value,o=!1;let l=i;s.push(l)}}catch(l){r={error:l}}finally{try{!o&&!e&&(n=a.return)&&(yield n.call(a))}finally{if(r)throw r.error}}return s})}[Symbol.iterator](){throw new Error("AsyncRecordBatchStreamReader is not Iterable")}[Symbol.asyncIterator](){return this._impl[Symbol.asyncIterator]()}},xs=class extends Qn{constructor(e){super(e),this._impl=e}},Xf=class extends _s{constructor(e){super(e),this._impl=e}},Yf=class{get numDictionaries(){return this._dictionaryIndex}get numRecordBatches(){return this._recordBatchIndex}constructor(e=new Map){this.closed=!1,this.autoDestroy=!0,this._dictionaryIndex=0,this._recordBatchIndex=0,this.dictionaries=e}isSync(){return!1}isAsync(){return!1}isFile(){return!1}isStream(){return!1}reset(e){return this._dictionaryIndex=0,this._recordBatchIndex=0,this.schema=e,this.dictionaries=new Map,this}_loadRecordBatch(e,r,n){let i;if(e.compression!=null){let o=Oo.get(e.compression.type);if(o?.decode&&typeof o.decode=="function"){let{decommpressedBody:a,buffers:c}=this._decompressBuffers(e,r,o);i=this._loadCompressedVectors(e,a,this.schema.fields),e=new mt(e.length,e.nodes,c,null)}else throw new Error("Record batch is compressed but codec not found")}else i=this._loadVectors(e,r,this.schema.fields);let s=q({type:new Ue(this.schema.fields),length:e.length,children:i});return new qe(this.schema,s,n)}_loadDictionaryBatch(e,r){let{id:n,isDelta:i}=e,{dictionaries:s,schema:o}=this,a=s.get(n),c=o.dictionaries.get(n),l;if(e.data.compression!=null){let u=Oo.get(e.data.compression.type);if(u?.decode&&typeof u.decode=="function"){let{decommpressedBody:f,buffers:h}=this._decompressBuffers(e.data,r,u);l=this._loadCompressedVectors(e.data,f,[c]),e=new kt(new mt(e.data.length,e.data.nodes,h,null,e.data.variadicBufferCounts),n,i)}else throw new Error("Dictionary batch is compressed but codec not found")}else l=this._loadVectors(e.data,r,[c]);return(a&&i?a.concat(new X(l)):new X(l)).memoize()}_loadVectors(e,r,n){return new Eo(r,e.nodes,e.buffers,this.dictionaries,this.schema.metadataVersion,e.variadicBufferCounts).visitMany(n)}_loadCompressedVectors(e,r,n){return new bf(r,e.nodes,e.buffers,this.dictionaries,this.schema.metadataVersion,e.variadicBufferCounts).visitMany(n)}_decompressBuffers(e,r,n){let i=[],s=[],o=0;for(let{offset:a,length:c}of e.buffers){if(c===0){i.push(new Uint8Array(0)),s.push(new tt(o,0));continue}let l=new Nt(r.subarray(a,a+c)),u=ge(l.readInt64(0)),f=l.bytes().subarray(8),h=u===-1?f:n.decode(f);i.push(h);let d=(o+7&-8)-o;o+=d,s.push(new tt(o,h.length)),o+=h.length}return{decommpressedBody:i,buffers:s}}},Uo=class extends Yf{constructor(e,r){super(r),this._reader=Tu(e)?new kc(this._handle=e):new No(this._handle=e)}isSync(){return!0}isStream(){return!0}[Symbol.iterator](){return this}cancel(){!this.closed&&(this.closed=!0)&&(this.reset()._reader.return(),this._reader=null,this.dictionaries=null)}open(e){return this.closed||(this.autoDestroy=cx(this,e),this.schema||(this.schema=this._reader.readSchema())||this.cancel()),this}throw(e){return!this.closed&&this.autoDestroy&&(this.closed=!0)?this.reset()._reader.throw(e):Xe}return(e){return!this.closed&&this.autoDestroy&&(this.closed=!0)?this.reset()._reader.return(e):Xe}next(){if(this.closed)return Xe;let e,{_reader:r}=this;for(;e=this._readNextMessageAndValidate();)if(e.isSchema())this.reset(e.header());else if(e.isRecordBatch()){this._recordBatchIndex++;let n=e.header(),i=r.readMessageBody(e.bodyLength);return{done:!1,value:this._loadRecordBatch(n,i,e.metadata)}}else if(e.isDictionaryBatch()){this._dictionaryIndex++;let n=e.header(),i=r.readMessageBody(e.bodyLength),s=this._loadDictionaryBatch(n,i);this.dictionaries.set(n.id,s)}return this.schema&&this._recordBatchIndex===0?(this._recordBatchIndex++,{done:!1,value:new vs(this.schema)}):this.return()}_readNextMessageAndValidate(e){return this._reader.readMessage(e)}},Vo=class extends Yf{constructor(e,r){super(r),this._reader=new Vc(this._handle=e)}isAsync(){return!0}isStream(){return!0}[Symbol.asyncIterator](){return this}cancel(){return H(this,void 0,void 0,function*(){!this.closed&&(this.closed=!0)&&(yield this.reset()._reader.return(),this._reader=null,this.dictionaries=null)})}open(e){return H(this,void 0,void 0,function*(){return this.closed||(this.autoDestroy=cx(this,e),this.schema||(this.schema=yield this._reader.readSchema())||(yield this.cancel())),this})}throw(e){return H(this,void 0,void 0,function*(){return!this.closed&&this.autoDestroy&&(this.closed=!0)?yield this.reset()._reader.throw(e):Xe})}return(e){return H(this,void 0,void 0,function*(){return!this.closed&&this.autoDestroy&&(this.closed=!0)?yield this.reset()._reader.return(e):Xe})}next(){return H(this,void 0,void 0,function*(){if(this.closed)return Xe;let e,{_reader:r}=this;for(;e=yield this._readNextMessageAndValidate();)if(e.isSchema())yield this.reset(e.header());else if(e.isRecordBatch()){this._recordBatchIndex++;let n=e.header(),i=yield r.readMessageBody(e.bodyLength);return{done:!1,value:this._loadRecordBatch(n,i,e.metadata)}}else if(e.isDictionaryBatch()){this._dictionaryIndex++;let n=e.header(),i=yield r.readMessageBody(e.bodyLength),s=this._loadDictionaryBatch(n,i);this.dictionaries.set(n.id,s)}return this.schema&&this._recordBatchIndex===0?(this._recordBatchIndex++,{done:!1,value:new vs(this.schema)}):yield this.return()})}_readNextMessageAndValidate(e){return H(this,void 0,void 0,function*(){return yield this._reader.readMessage(e)})}},Zf=class extends Uo{get footer(){return this._footer}get numDictionaries(){return this._footer?this._footer.numDictionaries:0}get numRecordBatches(){return this._footer?this._footer.numRecordBatches:0}constructor(e,r){super(e instanceof hc?e:new hc(e),r)}isSync(){return!0}isFile(){return!0}open(e){if(!this.closed&&!this._footer){this.schema=(this._footer=this._readFooter()).schema;for(let r of this._footer.dictionaryBatches())r&&this._readDictionaryBatch(this._dictionaryIndex++)}return super.open(e)}readRecordBatch(e){var r;if(this.closed)return null;this._footer||this.open();let n=(r=this._footer)===null||r===void 0?void 0:r.getRecordBatch(e);if(n&&this._handle.seek(n.offset)){let i=this._reader.readMessage(we.RecordBatch);if(i?.isRecordBatch()){let s=i.header(),o=this._reader.readMessageBody(i.bodyLength);return this._loadRecordBatch(s,o,i.metadata)}}return null}_readDictionaryBatch(e){var r;let n=(r=this._footer)===null||r===void 0?void 0:r.getDictionaryBatch(e);if(n&&this._handle.seek(n.offset)){let i=this._reader.readMessage(we.DictionaryBatch);if(i?.isDictionaryBatch()){let s=i.header(),o=this._reader.readMessageBody(i.bodyLength),a=this._loadDictionaryBatch(s,o);this.dictionaries.set(s.id,a)}}}_readFooter(){let{_handle:e}=this,r=e.size-Gm,n=e.readInt32(r),i=e.readAt(r-n,n);return jn.decode(i)}_readNextMessageAndValidate(e){var r;if(this._footer||this.open(),this._footer&&this._recordBatchIndex<this.numRecordBatches){let n=(r=this._footer)===null||r===void 0?void 0:r.getRecordBatch(this._recordBatchIndex);if(n&&this._handle.seek(n.offset))return this._reader.readMessage(e)}return null}},$m=class extends Vo{get footer(){return this._footer}get numDictionaries(){return this._footer?this._footer.numDictionaries:0}get numRecordBatches(){return this._footer?this._footer.numRecordBatches:0}constructor(e,...r){let n=typeof r[0]!="number"?r.shift():void 0,i=r[0]instanceof Map?r.shift():void 0;super(e instanceof Bi?e:new Bi(e,n),i)}isFile(){return!0}isAsync(){return!0}open(e){let r=Object.create(null,{open:{get:()=>super.open}});return H(this,void 0,void 0,function*(){if(!this.closed&&!this._footer){this.schema=(this._footer=yield this._readFooter()).schema;for(let n of this._footer.dictionaryBatches())n&&(yield this._readDictionaryBatch(this._dictionaryIndex++))}return yield r.open.call(this,e)})}readRecordBatch(e){return H(this,void 0,void 0,function*(){var r;if(this.closed)return null;this._footer||(yield this.open());let n=(r=this._footer)===null||r===void 0?void 0:r.getRecordBatch(e);if(n&&(yield this._handle.seek(n.offset))){let i=yield this._reader.readMessage(we.RecordBatch);if(i?.isRecordBatch()){let s=i.header(),o=yield this._reader.readMessageBody(i.bodyLength);return this._loadRecordBatch(s,o,i.metadata)}}return null})}_readDictionaryBatch(e){return H(this,void 0,void 0,function*(){var r;let n=(r=this._footer)===null||r===void 0?void 0:r.getDictionaryBatch(e);if(n&&(yield this._handle.seek(n.offset))){let i=yield this._reader.readMessage(we.DictionaryBatch);if(i?.isDictionaryBatch()){let s=i.header(),o=yield this._reader.readMessageBody(i.bodyLength),a=this._loadDictionaryBatch(s,o);this.dictionaries.set(s.id,a)}}})}_readFooter(){return H(this,void 0,void 0,function*(){let{_handle:e}=this;e._pending&&(yield e._pending);let r=e.size-Gm,n=yield e.readInt32(r),i=yield e.readAt(r-n,n);return jn.decode(i)})}_readNextMessageAndValidate(e){return H(this,void 0,void 0,function*(){if(this._footer||(yield this.open()),this._footer&&this._recordBatchIndex<this.numRecordBatches){let r=this._footer.getRecordBatch(this._recordBatchIndex);if(r&&(yield this._handle.seek(r.offset)))return yield this._reader.readMessage(e)}return null})}},Wm=class extends Uo{constructor(e,r){super(e,r)}_loadVectors(e,r,n){return new yf(r,e.nodes,e.buffers,this.dictionaries,this.schema.metadataVersion,e.variadicBufferCounts).visitMany(n)}};function cx(t,e){return e&&typeof e.autoDestroy=="boolean"?e.autoDestroy:t.autoDestroy}function*sx(t){let e=en.from(t);try{if(!e.open({autoDestroy:!1}).closed)do yield e;while(!e.reset().open().closed)}finally{e.cancel()}}function ox(t){return or(this,arguments,function*(){let r=yield ve(en.from(t));try{if(!(yield ve(r.open({autoDestroy:!1}))).closed)do yield yield ve(r);while(!(yield ve(r.reset().open())).closed)}finally{yield ve(r.cancel())}})}function uC(t){return new Qn(new Wm(t))}function fC(t){let e=t.peek(Po+7&-8);return e&&e.byteLength>=4?Kf(e)?new xs(new Zf(t.read())):new Qn(new Uo(t)):new Qn(new Uo((function*(){})()))}function hC(t){return H(this,void 0,void 0,function*(){let e=yield t.peek(Po+7&-8);return e&&e.byteLength>=4?Kf(e)?new xs(new Zf(yield t.read())):new _s(new Vo(t)):new _s(new Vo((function(){return or(this,arguments,function*(){})})()))})}function dC(t){return H(this,void 0,void 0,function*(){let{size:e}=yield t.stat(),r=new Bi(t,e);return e>=nx&&Kf(yield r.readAt(0,Po+7&-8))?new Xf(new $m(r)):new _s(new Vo(r))})}_r();var Ye=class t extends ie{static assemble(...e){let r=i=>i.flatMap(s=>Array.isArray(s)?r(s):s instanceof qe?s.data.children:s.data),n=new t;return n.visitMany(r(e)),n}constructor(){super(),this._byteLength=0,this._nodes=[],this._buffers=[],this._bufferRegions=[],this._variadicBufferCounts=[]}visit(e){if(e instanceof X)return this.visitMany(e.data),this;let{type:r}=e;if(!G.isDictionary(r)){let{length:n}=e;if(n>2147483647)throw new RangeError("Cannot write arrays larger than 2^31 - 1 in length");if(G.isUnion(r))this.nodes.push(new Fr(n,0));else{let{nullCount:i}=e;G.isNull(r)||yr.call(this,i<=0?new Uint8Array(0):us(e.offset,n,e.nullBitmap)),this.nodes.push(new Fr(n,i))}}return super.visit(e)}visitNull(e){return this}visitDictionary(e){return this.visit(e.clone(e.type.indices))}get nodes(){return this._nodes}get buffers(){return this._buffers}get byteLength(){return this._byteLength}get bufferRegions(){return this._bufferRegions}get variadicBufferCounts(){return this._variadicBufferCounts}};function yr(t){let e=t.byteLength+7&-8;return this.buffers.push(t),this.bufferRegions.push(new tt(this._byteLength,e)),this._byteLength+=e,this}function pC(t){var e;let{type:r,length:n,typeIds:i,valueOffsets:s}=t;if(yr.call(this,i),r.mode===$e.Sparse)return qm.call(this,t);if(r.mode===$e.Dense){if(t.offset<=0)return yr.call(this,s),qm.call(this,t);{let o=new Int32Array(n),a=Object.create(null),c=Object.create(null);for(let l,u,f=-1;++f<n;)(l=i[f])!==void 0&&((u=a[l])===void 0&&(u=a[l]=s[f]),o[f]=s[f]-u,c[l]=((e=c[l])!==null&&e!==void 0?e:0)+1);yr.call(this,o),this.visitMany(t.children.map((l,u)=>{let f=r.typeIds[u],h=a[f],d=c[f];return l.slice(h,Math.min(n,d))}))}}return this}function mC(t){let e;return t.nullCount>=t.length?yr.call(this,new Uint8Array(t.length+7>>3)):(e=t.values)instanceof Uint8Array?yr.call(this,us(t.offset,t.length,e)):yr.call(this,fs(t.values))}function ei(t){return yr.call(this,t.values.subarray(0,t.length*t.stride))}function Jf(t){let{length:e,values:r,valueOffsets:n}=t,i=ge(n[0]),s=ge(n[e]),o=Math.min(s-i,r.byteLength-i);return yr.call(this,Fu(-i,e+1,n)),yr.call(this,r.subarray(i,i+o)),this}function lx(t){let{offset:e,length:r,stride:n,values:i,variadicBuffers:s=[]}=t;if(!i)throw new Error("BinaryView data is missing view buffer");let o=e*n,a=o+r*n;yr.call(this,i.subarray(o,a));for(let c of s)yr.call(this,c);return this._variadicBufferCounts.push(s.length),this}function Qf(t){let{length:e,valueOffsets:r}=t;if(r){let n=ge(r[0]),i=ge(r[e]);return yr.call(this,Fu(-n,e+1,r)),this.visit(t.children[0].slice(n,i-n))}return this.visit(t.children[0])}function qm(t){return this.visitMany(t.type.children.map((e,r)=>t.children[r]).filter(Boolean))[0]}Ye.prototype.visitBool=mC;Ye.prototype.visitInt=ei;Ye.prototype.visitFloat=ei;Ye.prototype.visitUtf8=Jf;Ye.prototype.visitLargeUtf8=Jf;Ye.prototype.visitUtf8View=lx;Ye.prototype.visitBinary=Jf;Ye.prototype.visitLargeBinary=Jf;Ye.prototype.visitBinaryView=lx;Ye.prototype.visitFixedSizeBinary=ei;Ye.prototype.visitDate=ei;Ye.prototype.visitTimestamp=ei;Ye.prototype.visitTime=ei;Ye.prototype.visitDecimal=ei;Ye.prototype.visitList=Qf;Ye.prototype.visitLargeList=Qf;Ye.prototype.visitStruct=qm;Ye.prototype.visitUnion=pC;Ye.prototype.visitInterval=ei;Ye.prototype.visitDuration=ei;Ye.prototype.visitFixedSizeList=Qf;Ye.prototype.visitMap=Qf;var Ss=class extends ms{static throughNode(e){throw new Error('"throughNode" not available in this environment')}static throughDOM(e,r){throw new Error('"throughDOM" not available in this environment')}constructor(e){if(super(),this._position=0,this._started=!1,this._compression=null,this._sink=new Tn,this._schema=null,this._dictionaryBlocks=[],this._recordBatchBlocks=[],this._seenDictionaries=new Map,this._dictionaryDeltaOffsets=new Map,Ht(e)||(e={autoDestroy:!0,writeLegacyIpcFormat:!1,compressionType:null}),this._autoDestroy=typeof e.autoDestroy=="boolean"?e.autoDestroy:!0,this._writeLegacyIpcFormat=typeof e.writeLegacyIpcFormat=="boolean"?e.writeLegacyIpcFormat:!1,e.compressionType!=null){if(this._writeLegacyIpcFormat)throw new Error("Legacy IPC format does not support columnar compression. Use modern IPC format (writeLegacyIpcFormat=false).");if(Object.values($t).includes(e.compressionType))this._compression=new ps(e.compressionType);else{let r=Object.values($t).filter(n=>typeof n=="string");throw new Error(`Unsupported compressionType: ${e.compressionType} Available types: ${r.join(", ")}`)}}else this._compression=null}toString(e=!1){return this._sink.toString(e)}toUint8Array(e=!1){return this._sink.toUint8Array(e)}writeAll(e){return jr(e)?e.then(r=>this.writeAll(r)):Ar(e)?Xm(this,e):Km(this,e)}get closed(){return this._sink.closed}[Symbol.asyncIterator](){return this._sink[Symbol.asyncIterator]()}toDOMStream(e){return this._sink.toDOMStream(e)}toNodeStream(e){return this._sink.toNodeStream(e)}close(){return this.reset()._sink.close()}abort(e){return this.reset()._sink.abort(e)}finish(){return this._autoDestroy?this.close():this.reset(this._sink,this._schema),this}reset(e=this._sink,r=null){return e===this._sink||e instanceof Tn?this._sink=e:(this._sink=new Tn,e&&ev(e)?this.toDOMStream({type:"bytes"}).pipeTo(e):e&&tv(e)&&this.toNodeStream({objectMode:!1}).pipe(e)),this._started&&this._schema&&this._writeFooter(this._schema),this._started=!1,this._dictionaryBlocks=[],this._recordBatchBlocks=[],this._seenDictionaries=new Map,this._dictionaryDeltaOffsets=new Map,(!r||!bs(r,this._schema))&&(r==null?(this._position=0,this._schema=null):(this._started=!0,this._schema=r,this._writeSchema(r))),this}write(e){let r=null;if(this._sink){if(e==null)return this.finish()&&void 0;if(e instanceof Tt&&!(r=e.schema))return this.finish()&&void 0;if(e instanceof qe&&!(r=e.schema))return this.finish()&&void 0}else throw new Error("RecordBatchWriter is closed");if(r&&!bs(r,this._schema)){if(this._started&&this._autoDestroy)return this.close();this.reset(this._sink,r)}e instanceof qe?e instanceof vs||this._writeRecordBatch(e):e instanceof Tt?this.writeAll(e.batches):Hr(e)&&this.writeAll(e)}_writeMessage(e,r=8){let n=r-1,i=Qt.encode(e),s=i.byteLength,o=this._writeLegacyIpcFormat?4:8,a=s+o+n&~n,c=a-s-o;return e.headerType===we.RecordBatch?this._recordBatchBlocks.push(new Hn(a,e.bodyLength,this._position)):e.headerType===we.DictionaryBatch&&this._dictionaryBlocks.push(new Hn(a,e.bodyLength,this._position)),this._writeLegacyIpcFormat||this._write(Int32Array.of(-1)),this._write(Int32Array.of(a-o)),s>0&&this._write(i),this._writePadding(c)}_write(e){if(this._started){let r=Z(e);r&&r.byteLength>0&&(this._sink.write(r),this._position+=r.byteLength)}return this}_writeSchema(e){return this._writeMessage(Qt.from(e))}_writeFooter(e){return this._writeLegacyIpcFormat?this._write(Int32Array.of(0)):this._write(Int32Array.of(-1,0))}_writeMagic(){return this._write(Do)}_writePadding(e){return e>0?this._write(new Uint8Array(e)):this}_writeRecordBatch(e){let{byteLength:r,nodes:n,bufferRegions:i,buffers:s,variadicBufferCounts:o}=this._assembleRecordBatch(e),a=new mt(e.numRows,n,i,this._compression,o,e.metadata),c=Qt.from(a,r);return this._writeDictionaries(e)._writeMessage(c)._writeBodyBuffers(s)}_assembleRecordBatch(e){let{byteLength:r,nodes:n,bufferRegions:i,buffers:s,variadicBufferCounts:o}=Ye.assemble(e);return this._compression!=null&&({byteLength:r,bufferRegions:i,buffers:s}=this._compressBodyBuffers(s)),{byteLength:r,nodes:n,bufferRegions:i,buffers:s,variadicBufferCounts:o}}_compressBodyBuffers(e){let r=Oo.get(this._compression.type);if(!r?.encode||typeof r.encode!="function")throw new Error(`Codec for compression type "${$t[this._compression.type]}" has invalid encode method`);let n=0,i=[],s=[];for(let a of e){let c=Z(a);if(c.length===0){i.push(new Uint8Array(0),new Uint8Array(0)),s.push(new tt(n,0));continue}let l=r.encode(c),u=l.length<c.length,f=u?l:c,h=u?f.length:-1,d=new Nt(new Uint8Array(8));d.writeInt64(0,BigInt(h)),i.push(d.bytes(),new Uint8Array(f));let p=(n+7&-8)-n;n+=p;let m=8+f.length;s.push(new tt(n,m)),n+=m}let o=(n+7&-8)-n;return n+=o,{byteLength:n,bufferRegions:s,buffers:i}}_writeDictionaryBatch(e,r,n=!1){let{byteLength:i,nodes:s,bufferRegions:o,buffers:a,variadicBufferCounts:c}=this._assembleRecordBatch(new X([e])),l=new mt(e.length,s,o,this._compression,c),u=new kt(l,r,n),f=Qt.from(u,i);return this._writeMessage(f)._writeBodyBuffers(a)}_writeBodyBuffers(e){let r=this._compression!=null?2:1,n=new Array(r);for(let i=0;i<e.length;i+=r){let s=0;for(let a=-1;++a<r;)n[a]=e[i+a],s+=n[a].byteLength;if(s===0)continue;for(let a of n)this._write(a);let o=(s+7&-8)-s;o>0&&this._writePadding(o)}return this}_writeDictionaries(e){var r,n;for(let[i,s]of e.dictionaries){let o=(r=s?.data)!==null&&r!==void 0?r:[],a=this._seenDictionaries.get(i),c=(n=this._dictionaryDeltaOffsets.get(i))!==null&&n!==void 0?n:0;if(!a||a.data[0]!==o[0])for(let[l,u]of o.entries())this._writeDictionaryBatch(u,i,l>0);else if(c<o.length)for(let l of o.slice(c))this._writeDictionaryBatch(l,i,!0);this._seenDictionaries.set(i,s),this._dictionaryDeltaOffsets.set(i,o.length)}return this}},Gc=class t extends Ss{static writeAll(e,r){let n=new t(r);return jr(e)?e.then(i=>n.writeAll(i)):Ar(e)?Xm(n,e):Km(n,e)}},zc=class t extends Ss{static writeAll(e,r){let n=new t(r);return jr(e)?e.then(i=>n.writeAll(i)):Ar(e)?Xm(n,e):Km(n,e)}constructor(e){super(e),this._autoDestroy=!0,this._writeLegacyIpcFormat=!1}_writeSchema(e){return this._writeMagic()._writePadding(2)}_writeDictionaryBatch(e,r,n=!1){if(!n&&this._seenDictionaries.has(r))throw new Error("The Arrow File format does not support replacement dictionaries. ");return super._writeDictionaryBatch(e,r,n)}_writeFooter(e){let r=jn.encode(new jn(e,Ve.V5,this._recordBatchBlocks,this._dictionaryBlocks));return super._writeFooter(e)._write(r)._write(Int32Array.of(r.byteLength))._writeMagic()}};function Km(t,e){let r=e;e instanceof Tt&&(r=e.batches,t.reset(void 0,e.schema));for(let n of r)t.write(n);return t.finish()}function Xm(t,e){return H(this,void 0,void 0,function*(){var r,n,i,s,o,a,c;try{for(r=!0,n=Ur(e);i=yield n.next(),s=i.done,!s;r=!0){c=i.value,r=!1;let l=c;t.write(l)}}catch(l){o={error:l}}finally{try{!r&&!s&&(a=n.return)&&(yield a.call(n))}finally{if(o)throw o.error}}return t.finish()})}_r();function ux(t,e){if(Ar(t))return yC(t,e);if(Hr(t))return gC(t,e);throw new Error("toDOMStream() must be called with an Iterable or AsyncIterable")}function gC(t,e){let r=null,n=e?.type==="bytes"||!1,i=e?.highWaterMark||Math.pow(2,24);return new ReadableStream(Object.assign(Object.assign({},e),{start(o){s(o,r||(r=t[Symbol.iterator]()))},pull(o){r?s(o,r):o.close()},cancel(){r?.return&&r.return(),r=null}}),Object.assign({highWaterMark:n?i:void 0},e));function s(o,a){let c,l=null,u=o.desiredSize||null;for(;!(l=a.next(n?u:null)).done;)if(ArrayBuffer.isView(l.value)&&(c=Z(l.value))&&(u!=null&&n&&(u=u-c.byteLength+1),l.value=c),o.enqueue(l.value),u!=null&&--u<=0)return;o.close()}}function yC(t,e){let r=null,n=e?.type==="bytes"||!1,i=e?.highWaterMark||Math.pow(2,24);return new ReadableStream(Object.assign(Object.assign({},e),{start(o){return H(this,void 0,void 0,function*(){yield s(o,r||(r=t[Symbol.asyncIterator]()))})},pull(o){return H(this,void 0,void 0,function*(){r?yield s(o,r):o.close()})},cancel(){return H(this,void 0,void 0,function*(){r?.return&&(yield r.return()),r=null})}}),Object.assign({highWaterMark:n?i:void 0},e));function s(o,a){return H(this,void 0,void 0,function*(){let c,l=null,u=o.desiredSize||null;for(;!(l=yield a.next(n?u:null)).done;)if(ArrayBuffer.isView(l.value)&&(c=Z(l.value))&&(u!=null&&n&&(u=u-c.byteLength+1),l.value=c),o.enqueue(l.value),u!=null&&--u<=0)return;o.close()})}}_r();function dx(t){return new Ym(t)}var Ym=class{constructor(e){this._numChunks=0,this._finished=!1,this._bufferedSize=0;let{["readableStrategy"]:r,["writableStrategy"]:n,["queueingStrategy"]:i="count"}=e,s=s0(e,["readableStrategy","writableStrategy","queueingStrategy"]);this._controller=null,this._builder=qn(s),this._getSize=i!=="bytes"?fx:hx;let{["highWaterMark"]:o=i==="bytes"?Math.pow(2,14):1e3}=Object.assign({},r),{["highWaterMark"]:a=i==="bytes"?Math.pow(2,14):1e3}=Object.assign({},n);this.readable=new ReadableStream({cancel:()=>{this._builder.clear()},pull:c=>{this._maybeFlush(this._builder,this._controller=c)},start:c=>{this._maybeFlush(this._builder,this._controller=c)}},{highWaterMark:o,size:i!=="bytes"?fx:hx}),this.writable=new WritableStream({abort:()=>{this._builder.clear()},write:()=>{this._maybeFlush(this._builder,this._controller)},close:()=>{this._maybeFlush(this._builder.finish(),this._controller)}},{highWaterMark:a,size:c=>this._writeValueAndReturnChunkSize(c)})}_writeValueAndReturnChunkSize(e){let r=this._bufferedSize;return this._bufferedSize=this._getSize(this._builder.append(e)),this._bufferedSize-r}_maybeFlush(e,r){r!=null&&(this._bufferedSize>=r.desiredSize&&++this._numChunks&&this._enqueue(r,e.toVector()),e.finished&&((e.length>0||this._numChunks===0)&&++this._numChunks&&this._enqueue(r,e.toVector()),!this._finished&&(this._finished=!0)&&this._enqueue(r,null)))}_enqueue(e,r){this._bufferedSize=0,this._controller=null,r==null?e.close():e.enqueue(r)}},fx=t=>{var e;return(e=t?.length)!==null&&e!==void 0?e:0},hx=t=>{var e;return(e=t?.byteLength)!==null&&e!==void 0?e:0};_r();function eh(t,e){let r=new Tn,n=null,i=new ReadableStream({cancel(){return H(this,void 0,void 0,function*(){yield r.close()})},start(a){return H(this,void 0,void 0,function*(){yield o(a,n||(n=yield s()))})},pull(a){return H(this,void 0,void 0,function*(){n?yield o(a,n):a.close()})}});return{writable:new WritableStream(r,Object.assign({highWaterMark:Math.pow(2,14)},t)),readable:i};function s(){return H(this,void 0,void 0,function*(){return yield(yield en.from(r)).open(e)})}function o(a,c){return H(this,void 0,void 0,function*(){let l=a.desiredSize,u=null;for(;!(u=yield c.next()).done;)if(a.enqueue(u.value),l!=null&&--l<=0)return;a.close()})}}_r();function th(t,e){let r=new this(t),n=new Nr(r),i=new ReadableStream({cancel(){return H(this,void 0,void 0,function*(){yield n.cancel()})},pull(o){return H(this,void 0,void 0,function*(){yield s(o)})},start(o){return H(this,void 0,void 0,function*(){yield s(o)})}},Object.assign({highWaterMark:Math.pow(2,14)},e));return{writable:new WritableStream(r,t),readable:i};function s(o){return H(this,void 0,void 0,function*(){let a=null,c=o.desiredSize;for(;a=yield n.read(c||null);)if(o.enqueue(a),c!=null&&(c-=a.byteLength)<=0)return;o.close()})}}var Zm={};sr(Zm,{isArrowData:()=>yx,isArrowDataType:()=>gx,isArrowField:()=>mx,isArrowRecordBatch:()=>vx,isArrowSchema:()=>px,isArrowTable:()=>_x,isArrowVector:()=>bx});function px(t){return Me.isSchema(t)}function mx(t){return te.isField(t)}function gx(t){return G.isDataType(t)}function yx(t){return pe.isData(t)}function bx(t){return X.isVector(t)}function vx(t){return qe.isRecordBatch(t)}function _x(t){return Tt.isTable(t)}var VC=Object.assign(Object.assign(Object.assign(Object.assign(Object.assign(Object.assign(Object.assign(Object.assign(Object.assign(Object.assign({},nm),Lm),vm),im),Yp),bm),Qp),Fm),Zm),{compareSchemas:bs,compareFields:K_,compareTypes:jf});Ft.toDOMStream=ux;We.throughDOM=dx;en.throughDOM=eh;xs.throughDOM=eh;Qn.throughDOM=eh;Ss.throughDOM=th;zc.throughDOM=th;Gc.throughDOM=th;var gt={};gt.Constants={};gt.Math={};gt.Accumulator={};(function(t){"use strict";t.WGS84={a:6378137,f:1/298.257223563},t.version={major:2,minor:2,patch:0},t.version_string="2.2.0"})(gt.Constants);(function(t){"use strict";t.digits=53,t.epsilon=Math.pow(.5,t.digits-1),t.degree=Math.PI/180,t.sq=function(e){return e*e},t.hypot=function(e,r){return Math.sqrt(e*e+r*r)},t.cbrt=Math.cbrt||function(e){var r=Math.pow(Math.abs(e),.3333333333333333);return e>0?r:e<0?-r:e},t.log1p=Math.log1p||function(e){var r=1+e,n=r-1;return n===0?e:e*Math.log(r)/n},t.atanh=Math.atanh||function(e){var r=Math.abs(e);return r=t.log1p(2*r/(1-r))/2,e>0?r:e<0?-r:e},t.copysign=function(e,r){return Math.abs(e)*(r<0||r===0&&1/r<0?-1:1)},t.sum=function(e,r){var n=e+r,i=n-r,s=n-i,o;return i-=e,s-=r,o=n&&0-(i+s),{s:n,t:o}},t.polyval=function(e,r,n,i){for(var s=e<0?0:r[n++];--e>=0;)s=s*i+r[n++];return s},t.AngRound=function(e){var r=.0625,n=Math.abs(e);return n=n<r?r-(r-n):n,t.copysign(n,e)},t.remainder=function(e,r){return e%=r,e<-r/2?e+r:e<r/2?e:e-r},t.AngNormalize=function(e){var r=t.remainder(e,360);return Math.abs(r)===180?t.copysign(180,e):r},t.LatFix=function(e){return Math.abs(e)>90?NaN:e},t.AngDiff=function(e,r){var n=t.sum(t.remainder(-e,360),t.remainder(r,360)),i,s;return n=t.sum(t.remainder(n.s,360),n.t),i=n.s,s=n.t,(i===0||Math.abs(i)===180)&&(i=t.copysign(i,s===0?r-e:-s)),{d:i,e:s}},t.sincosd=function(e){var r,n,i,s,o,a,c;switch(r=e%360,i=Math.round(r/90),r-=90*i,n=r*this.degree,s=Math.sin(n),o=Math.cos(n),Math.abs(r)===45?(o=Math.sqrt(.5),s=t.copysign(o,n)):Math.abs(r)===30&&(o=Math.sqrt(.75),s=t.copysign(.5,n)),i&3){case 0:a=s,c=o;break;case 1:a=o,c=-s;break;case 2:a=-s,c=-o;break;default:a=-o,c=s;break}return c+=0,a===0&&(a=t.copysign(a,e)),{s:a,c}},t.sincosde=function(e,r){var n,i,s,o,a,c,l;switch(n=e%360,s=Math.round(n/90),n=t.AngRound(n-90*s+r),i=n*this.degree,o=Math.sin(i),a=Math.cos(i),Math.abs(n)===45?(a=Math.sqrt(.5),o=t.copysign(a,i)):Math.abs(n)===30&&(a=Math.sqrt(.75),o=t.copysign(.5,i)),s&3){case 0:c=o,l=a;break;case 1:c=a,l=-o;break;case 2:c=-o,l=-a;break;default:c=-a,l=o;break}return l+=0,c===0&&(c=t.copysign(c,e+r)),{s:c,c:l}},t.atan2d=function(e,r){var n=0,i;switch(Math.abs(e)>Math.abs(r)&&([e,r]=[r,e],n=2),t.copysign(1,r)<0&&(r=-r,++n),i=Math.atan2(e,r)/this.degree,n){case 1:i=t.copysign(180,e)-i;break;case 2:i=90-i;break;case 3:i=-90+i;break;default:break}return i}})(gt.Math);(function(t,e){"use strict";t.Accumulator=function(r){this.Set(r)},t.Accumulator.prototype.Set=function(r){r||(r=0),r.constructor===t.Accumulator?(this._s=r._s,this._t=r._t):(this._s=r,this._t=0)},t.Accumulator.prototype.Add=function(r){var n=e.sum(r,this._t),i=e.sum(n.s,this._s);n=n.t,this._s=i.s,this._t=i.t,this._s===0?this._s=n:this._t+=n},t.Accumulator.prototype.Sum=function(r){var n;return r?(n=new t.Accumulator(this),n.Add(r),n._s):this._s},t.Accumulator.prototype.Negate=function(){this._s*=-1,this._t*=-1},t.Accumulator.prototype.Remainder=function(r){this._s=e.remainder(this._s,r),this.Add(0)}})(gt.Accumulator,gt.Math);gt.Geodesic={};gt.GeodesicLine={};gt.PolygonArea={};(function(t,e,r,n,i){"use strict";var s=6,o=s,a=s,c=s,l=c,u,f,h=20,d=h+n.digits+10,p=n.epsilon,m=200*p,g=Math.sqrt(p),b=p,v=1e3*g,y=0,x=31,_=32640,w,E,L,R,N,P,F,k,U;t.tiny_=Math.sqrt(Number.MIN_VALUE/Number.EPSILON),t.nC1_=s,t.nC1p_=s,t.nC2_=s,t.nC3_=s,t.nC4_=s,u=t.nC3_*(t.nC3_-1)/2,f=t.nC4_*(t.nC4_+1)/2,t.CAP_C1=1,t.CAP_C1p=2,t.CAP_C2=4,t.CAP_C3=8,t.CAP_C4=16,t.NONE=0,t.ARC=64,t.LATITUDE=128|y,t.LONGITUDE=256|t.CAP_C3,t.AZIMUTH=512|y,t.DISTANCE=1024|t.CAP_C1,t.STANDARD=t.LATITUDE|t.LONGITUDE|t.AZIMUTH|t.DISTANCE,t.DISTANCE_IN=2048|t.CAP_C1|t.CAP_C1p,t.REDUCEDLENGTH=4096|t.CAP_C1|t.CAP_C2,t.GEODESICSCALE=8192|t.CAP_C1|t.CAP_C2,t.AREA=16384|t.CAP_C4,t.ALL=_|x,t.LONG_UNROLL=32768,t.OUT_MASK=_|t.LONG_UNROLL,t.SinCosSeries=function(I,T,C,B,M){if(M!==void 0){var A=M/2,D=Math.sin(A),W=Math.cos(A);return-2*t.SinCosSeries(!1,C*W-T*D,T*W+C*D,B.map(function(he,V){return(V%2?-he:he)*Math.sin((2*V+1)*A)}))}var Fe=B.length,ue=Fe-(I?1:0),ye=2*(C-T)*(C+T),j=ue&1?B[--Fe]:0,ce=0;for(ue=Math.floor(ue/2);ue--;)ce=ye*j-ce+B[--Fe],j=ye*ce-j+B[--Fe];return I?2*T*C*j:C*(j-ce)},w=function(I,T){var C,B=n.sq(I),M=n.sq(T),A=(B+M-1)/6,D,W,Fe,ue,ye,j,ce,he,V,be,Se;return M===0&&A<=0?C=0:(D=B*M/4,W=n.sq(A),Fe=A*W,ue=D*(D+2*Fe),ye=A,ue>=0?(j=D+Fe,j+=j<0?-Math.sqrt(ue):Math.sqrt(ue),ce=n.cbrt(j),ye+=ce+(ce!==0?W/ce:0)):(he=Math.atan2(Math.sqrt(-ue),-(D+Fe)),ye+=2*A*Math.cos(he/3)),V=Math.sqrt(n.sq(ye)+M),be=ye<0?M/(V-ye):ye+V,Se=(be-M)/(2*V),C=be/(Math.sqrt(be+n.sq(Se))+Se)),C},E=[1,4,64,0,256],t.A1m1f=function(I){var T=Math.floor(o/2),C=n.polyval(T,E,0,n.sq(I))/E[T+1];return(C+I)/(1-I)},L=[-1,6,-16,32,-9,64,-128,2048,9,-16,768,3,-5,512,-7,1280,-7,2048],t.C1f=function(I,T){var C=n.sq(I),B=I,M=0,A,D;for(A=1;A<=t.nC1_;++A)D=Math.floor((t.nC1_-A)/2),T[A]=B*n.polyval(D,L,M,C)/L[M+D+1],M+=D+2,B*=I},R=[205,-432,768,1536,4005,-4736,3840,12288,-225,116,384,-7173,2695,7680,3467,7680,38081,61440],t.C1pf=function(I,T){var C=n.sq(I),B=I,M=0,A,D;for(A=1;A<=t.nC1p_;++A)D=Math.floor((t.nC1p_-A)/2),T[A]=B*n.polyval(D,R,M,C)/R[M+D+1],M+=D+2,B*=I},N=[-11,-28,-192,0,256],t.A2m1f=function(I){var T=Math.floor(a/2),C=n.polyval(T,N,0,n.sq(I))/N[T+1];return(C-I)/(1+I)},P=[1,2,16,32,35,64,384,2048,15,80,768,7,35,512,63,1280,77,2048],t.C2f=function(I,T){var C=n.sq(I),B=I,M=0,A,D;for(A=1;A<=t.nC2_;++A)D=Math.floor((t.nC2_-A)/2),T[A]=B*n.polyval(D,P,M,C)/P[M+D+1],M+=D+2,B*=I},t.Geodesic=function(I,T){if(this.a=I,this.f=T,this._f1=1-this.f,this._e2=this.f*(2-this.f),this._ep2=this._e2/n.sq(this._f1),this._n=this.f/(2-this.f),this._b=this.a*this._f1,this._c2=(n.sq(this.a)+n.sq(this._b)*(this._e2===0?1:(this._e2>0?n.atanh(Math.sqrt(this._e2)):Math.atan(Math.sqrt(-this._e2)))/Math.sqrt(Math.abs(this._e2))))/2,this._etol2=.1*g/Math.sqrt(Math.max(.001,Math.abs(this.f))*Math.min(1,1-this.f/2)/2),!(isFinite(this.a)&&this.a>0))throw new Error("Equatorial radius is not positive");if(!(isFinite(this._b)&&this._b>0))throw new Error("Polar semi-axis is not positive");this._A3x=new Array(l),this._C3x=new Array(u),this._C4x=new Array(f),this.A3coeff(),this.C3coeff(),this.C4coeff()},F=[-3,128,-2,-3,64,-1,-3,-1,16,3,-1,-2,8,1,-1,2,1,1],t.Geodesic.prototype.A3coeff=function(){var I=0,T=0,C,B;for(C=c-1;C>=0;--C)B=Math.min(c-C-1,C),this._A3x[T++]=n.polyval(B,F,I,this._n)/F[I+B+1],I+=B+2},k=[3,128,2,5,128,-1,3,3,64,-1,0,1,8,-1,1,4,5,256,1,3,128,-3,-2,3,64,1,-3,2,32,7,512,-10,9,384,5,-9,5,192,7,512,-14,7,512,21,2560],t.Geodesic.prototype.C3coeff=function(){var I=0,T=0,C,B,M;for(C=1;C<t.nC3_;++C)for(B=t.nC3_-1;B>=C;--B)M=Math.min(t.nC3_-B-1,B),this._C3x[T++]=n.polyval(M,k,I,this._n)/k[I+M+1],I+=M+2},U=[97,15015,1088,156,45045,-224,-4784,1573,45045,-10656,14144,-4576,-858,45045,64,624,-4576,6864,-3003,15015,100,208,572,3432,-12012,30030,45045,1,9009,-2944,468,135135,5792,1040,-1287,135135,5952,-11648,9152,-2574,135135,-64,-624,4576,-6864,3003,135135,8,10725,1856,-936,225225,-8448,4992,-1144,225225,-1440,4160,-4576,1716,225225,-136,63063,1024,-208,105105,3584,-3328,1144,315315,-128,135135,-2560,832,405405,128,99099],t.Geodesic.prototype.C4coeff=function(){var I=0,T=0,C,B,M;for(C=0;C<t.nC4_;++C)for(B=t.nC4_-1;B>=C;--B)M=t.nC4_-B-1,this._C4x[T++]=n.polyval(M,U,I,this._n)/U[I+M+1],I+=M+2},t.Geodesic.prototype.A3f=function(I){return n.polyval(l-1,this._A3x,0,I)},t.Geodesic.prototype.C3f=function(I,T){var C=1,B=0,M,A;for(M=1;M<t.nC3_;++M)A=t.nC3_-M-1,C*=I,T[M]=C*n.polyval(A,this._C3x,B,I),B+=A+1},t.Geodesic.prototype.C4f=function(I,T){var C=1,B=0,M,A;for(M=0;M<t.nC4_;++M)A=t.nC4_-M-1,T[M]=C*n.polyval(A,this._C4x,B,I),B+=A+1,C*=I},t.Geodesic.prototype.Lengths=function(I,T,C,B,M,A,D,W,Fe,ue,ye,j,ce){ye&=t.OUT_MASK;var he={},V=0,be=0,Se=0,De=0,ke,Ge,je,ft,xt;if(ye&(t.DISTANCE|t.REDUCEDLENGTH|t.GEODESICSCALE)&&(Se=t.A1m1f(I),t.C1f(I,j),ye&(t.REDUCEDLENGTH|t.GEODESICSCALE)&&(De=t.A2m1f(I),t.C2f(I,ce),V=Se-De,De=1+De),Se=1+Se),ye&t.DISTANCE)ke=t.SinCosSeries(!0,A,D,j)-t.SinCosSeries(!0,C,B,j),he.s12b=Se*(T+ke),ye&(t.REDUCEDLENGTH|t.GEODESICSCALE)&&(Ge=t.SinCosSeries(!0,A,D,ce)-t.SinCosSeries(!0,C,B,ce),be=V*T+(Se*ke-De*Ge));else if(ye&(t.REDUCEDLENGTH|t.GEODESICSCALE)){for(je=1;je<=t.nC2_;++je)ce[je]=Se*j[je]-De*ce[je];be=V*T+(t.SinCosSeries(!0,A,D,ce)-t.SinCosSeries(!0,C,B,ce))}return ye&t.REDUCEDLENGTH?(he.m0=V,he.m12b=W*(B*A)-M*(C*D)-B*D*be):he.m12b=NaN,ye&t.GEODESICSCALE&&(ft=B*D+C*A,xt=this._ep2*(Fe-ue)*(Fe+ue)/(M+W),he.M12=ft+(xt*A-D*be)*C/M,he.M21=ft-(xt*C-B*be)*A/W),he},t.Geodesic.prototype.InverseStart=function(I,T,C,B,M,A,D,W,Fe,ue,ye){var j={},ce=B*T-M*I,he=M*T+B*I,V,be,Se,De,ke,Ge,je,ft,xt,Ce,Ae,Le,et,St,oi,ai,Ho,nn,Pe,zt,Lt,Xt,ir;return j.sig12=-1,V=B*T,V+=M*I,be=he>=0&&ce<.5&&M*D<.5,be?(De=n.sq(I+B),De/=De+n.sq(T+M),j.dnm=Math.sqrt(1+this._ep2*De),Se=D/(this._f1*j.dnm),ke=Math.sin(Se),Ge=Math.cos(Se)):(ke=W,Ge=Fe),j.salp1=M*ke,j.calp1=Ge>=0?ce+M*I*n.sq(ke)/(1+Ge):V-M*I*n.sq(ke)/(1-Ge),ft=n.hypot(j.salp1,j.calp1),xt=I*B+T*M*Ge,be&&ft<this._etol2?(j.salp2=T*ke,j.calp2=ce-T*B*(Ge>=0?n.sq(ke)/(1+Ge):1-Ge),je=n.hypot(j.salp2,j.calp2),j.salp2/=je,j.calp2/=je,j.sig12=Math.atan2(ft,xt)):Math.abs(this._n)>.1||xt>=0||ft>=6*Math.abs(this._n)*Math.PI*n.sq(T)||(ir=Math.atan2(-W,-Fe),this.f>=0?(St=n.sq(I)*this._ep2,oi=St/(2*(1+Math.sqrt(1+St))+St),Le=this.f*T*this.A3f(oi)*Math.PI,et=Le*T,Ce=ir/Le,Ae=V/et):(ai=M*T-B*I,Ho=Math.atan2(V,ai),zt=this.Lengths(this._n,Math.PI+Ho,I,-T,C,B,M,A,T,M,t.REDUCEDLENGTH,ue,ye),nn=zt.m12b,Pe=zt.m0,Ce=-1+nn/(T*M*Pe*Math.PI),et=Ce<-.01?V/Ce:-this.f*n.sq(T)*Math.PI,Le=et/T,Ae=D/Le),Ae>-m&&Ce>-1-v?this.f>=0?(j.salp1=Math.min(1,-Ce),j.calp1=-Math.sqrt(1-n.sq(j.salp1))):(j.calp1=Math.max(Ce>-m?0:-1,Ce),j.salp1=Math.sqrt(1-n.sq(j.calp1))):(Lt=w(Ce,Ae),Xt=Le*(this.f>=0?-Ce*Lt/(1+Lt):-Ae*(1+Lt)/Lt),ke=Math.sin(Xt),Ge=-Math.cos(Xt),j.salp1=M*ke,j.calp1=V-M*I*n.sq(ke)/(1-Ge))),j.salp1<=0?(j.salp1=1,j.calp1=0):(je=n.hypot(j.salp1,j.calp1),j.salp1/=je,j.calp1/=je),j},t.Geodesic.prototype.Lambda12=function(I,T,C,B,M,A,D,W,Fe,ue,ye,j,ce,he){var V={},be,Se,De,ke,Ge,je,ft,xt,Ce,Ae,Le,et,St;return I===0&&W===0&&(W=-t.tiny_),Se=D*T,De=n.hypot(W,D*I),V.ssig1=I,ke=Se*I,V.csig1=Ge=W*T,be=n.hypot(V.ssig1,V.csig1),V.ssig1/=be,V.csig1/=be,V.salp2=M!==T?Se/M:D,V.calp2=M!==T||Math.abs(B)!==-I?Math.sqrt(n.sq(W*T)+(T<-I?(M-T)*(T+M):(I-B)*(I+B)))/M:Math.abs(W),V.ssig2=B,je=Se*B,V.csig2=ft=V.calp2*M,be=n.hypot(V.ssig2,V.csig2),V.ssig2/=be,V.csig2/=be,V.sig12=Math.atan2(Math.max(0,V.csig1*V.ssig2-V.ssig1*V.csig2),V.csig1*V.csig2+V.ssig1*V.ssig2),xt=Math.max(0,Ge*je-ke*ft),Ce=Ge*ft+ke*je,Le=Math.atan2(xt*ue-Ce*Fe,Ce*ue+xt*Fe),et=n.sq(De)*this._ep2,V.eps=et/(2*(1+Math.sqrt(1+et))+et),this.C3f(V.eps,he),Ae=t.SinCosSeries(!0,V.ssig2,V.csig2,he)-t.SinCosSeries(!0,V.ssig1,V.csig1,he),V.domg12=-this.f*this.A3f(V.eps)*Se*(V.sig12+Ae),V.lam12=Le+V.domg12,ye&&(V.calp2===0?V.dlam12=-2*this._f1*C/I:(St=this.Lengths(V.eps,V.sig12,V.ssig1,V.csig1,C,V.ssig2,V.csig2,A,T,M,t.REDUCEDLENGTH,j,ce),V.dlam12=St.m12b,V.dlam12*=this._f1/(V.calp2*M))),V},t.Geodesic.prototype.Inverse=function(I,T,C,B,M){var A,D;return M||(M=t.STANDARD),M===t.LONG_UNROLL&&(M|=t.STANDARD),M&=t.OUT_MASK,A=this.InverseInt(I,T,C,B,M),D=A.vals,M&t.AZIMUTH&&(D.azi1=n.atan2d(A.salp1,A.calp1),D.azi2=n.atan2d(A.salp2,A.calp2)),D},t.Geodesic.prototype.InverseInt=function(I,T,C,B,M){var A={},D,W,Fe,ue,ye,j,ce,he,V,be,Se,De,ke,Ge,je,ft,xt,Ce,Ae,Le,et,St,oi,ai,Ho,nn,Pe,zt,Lt,Xt,ir,fl,hl,Ls,Oi,$o,Wo,qo,Ko,dl,Rh,Rs,Bh,pl,Fh,Nh,Dh,t0,Ph,ml,Oh,gl,r0,Xo,n0,i0,Yo,yl,Zo,Uh,Vh,bl,vl,kh,Gh;if(A.lat1=I=n.LatFix(I),A.lat2=C=n.LatFix(C),I=n.AngRound(I),C=n.AngRound(C),D=n.AngDiff(T,B),W=D.e,D=D.d,M&t.LONG_UNROLL?(A.lon1=T,A.lon2=T+D+W):(A.lon1=n.AngNormalize(T),A.lon2=n.AngNormalize(B)),Fe=n.copysign(1,D),D*=Fe,W*=Fe,je=D*n.degree,ue=n.sincosde(D,W),ft=ue.s,xt=ue.c,W=180-D-W,ye=Math.abs(I)<Math.abs(C)||isNaN(C)?-1:1,ye<0&&(Fe*=-1,[C,I]=[I,C]),j=n.copysign(1,-I),I*=j,C*=j,ue=n.sincosd(I),ce=this._f1*ue.s,he=ue.c,ue=n.hypot(ce,he),ce/=ue,he/=ue,he=Math.max(t.tiny_,he),ue=n.sincosd(C),V=this._f1*ue.s,be=ue.c,ue=n.hypot(V,be),V/=ue,be/=ue,be=Math.max(t.tiny_,be),he<-ce?be===he&&(V=n.copysign(ce,V)):Math.abs(V)===-ce&&(be=he),ke=Math.sqrt(1+this._ep2*n.sq(ce)),Ge=Math.sqrt(1+this._ep2*n.sq(V)),oi=new Array(t.nC1_+1),ai=new Array(t.nC2_+1),Ho=new Array(t.nC3_),nn=I===-90||ft===0,nn&&(Ae=xt,Le=ft,et=1,St=0,zt=ce,Lt=Ae*he,Xt=V,ir=et*be,Ce=Math.atan2(Math.max(0,Lt*Xt-zt*ir),Lt*ir+zt*Xt),Pe=this.Lengths(this._n,Ce,zt,Lt,ke,Xt,ir,Ge,he,be,M|t.DISTANCE|t.REDUCEDLENGTH,oi,ai),Se=Pe.s12b,De=Pe.m12b,M&t.GEODESICSCALE&&(A.M12=Pe.M12,A.M21=Pe.M21),Ce<g||De>=0?((Ce<3*t.tiny_||Ce<p&&(Se<0||De<0))&&(Ce=De=Se=0),De*=this._b,Se*=this._b,A.a12=Ce/n.degree):nn=!1),Yo=2,!nn&&ce===0&&(this.f<=0||W>=this.f*180))Ae=et=0,Le=St=1,Se=this.a*je,Ce=hl=je/this._f1,De=this._b*Math.sin(Ce),M&t.GEODESICSCALE&&(A.M12=A.M21=Math.cos(Ce)),A.a12=D/this._f1;else if(!nn)if(Pe=this.InverseStart(ce,he,ke,V,be,Ge,je,ft,xt,oi,ai),Ce=Pe.sig12,Le=Pe.salp1,Ae=Pe.calp1,Ce>=0)St=Pe.salp2,et=Pe.calp2,Ls=Pe.dnm,Se=Ce*this._b*Ls,De=n.sq(Ls)*this._b*Math.sin(Ce/Ls),M&t.GEODESICSCALE&&(A.M12=A.M21=Math.cos(Ce/Ls)),A.a12=Ce/n.degree,hl=je/(this._f1*Ls);else{for(Oi=0,$o=t.tiny_,Wo=1,qo=t.tiny_,Ko=-1,dl=!1,Rh=!1;Pe=this.Lambda12(ce,he,ke,V,be,Ge,Le,Ae,ft,xt,Oi<h,oi,ai,Ho),Rs=Pe.lam12,St=Pe.salp2,et=Pe.calp2,Ce=Pe.sig12,zt=Pe.ssig1,Lt=Pe.csig1,Xt=Pe.ssig2,ir=Pe.csig2,fl=Pe.eps,Zo=Pe.domg12,Bh=Pe.dlam12,!(Rh||!(Math.abs(Rs)>=(dl?8:1)*p)||Oi==d);++Oi){if(Rs>0&&(Oi<h||Ae/Le>Ko/qo)?(qo=Le,Ko=Ae):Rs<0&&(Oi<h||Ae/Le<Wo/$o)&&($o=Le,Wo=Ae),Oi<h&&Bh>0&&(pl=-Rs/Bh,Math.abs(pl)<Math.PI&&(Fh=Math.sin(pl),Nh=Math.cos(pl),Dh=Le*Nh+Ae*Fh,Dh>0))){Ae=Ae*Nh-Le*Fh,Le=Dh,ue=n.hypot(Le,Ae),Le/=ue,Ae/=ue,dl=Math.abs(Rs)<=16*p;continue}Le=($o+qo)/2,Ae=(Wo+Ko)/2,ue=n.hypot(Le,Ae),Le/=ue,Ae/=ue,dl=!1,Rh=Math.abs($o-Le)+(Wo-Ae)<b||Math.abs(Le-qo)+(Ae-Ko)<b}t0=M|(M&(t.REDUCEDLENGTH|t.GEODESICSCALE)?t.DISTANCE:t.NONE),Pe=this.Lengths(fl,Ce,zt,Lt,ke,Xt,ir,Ge,he,be,t0,oi,ai),Se=Pe.s12b,De=Pe.m12b,M&t.GEODESICSCALE&&(A.M12=Pe.M12,A.M21=Pe.M21),De*=this._b,Se*=this._b,A.a12=Ce/n.degree,M&t.AREA&&(kh=Math.sin(Zo),Gh=Math.cos(Zo),Yo=ft*Gh-xt*kh,yl=xt*Gh+ft*kh)}return M&t.DISTANCE&&(A.s12=0+Se),M&t.REDUCEDLENGTH&&(A.m12=0+De),M&t.AREA&&(Ph=Le*he,ml=n.hypot(Ae,Le*ce),ml!==0&&Ph!==0?(zt=ce,Lt=Ae*he,Xt=V,ir=et*be,gl=n.sq(ml)*this._ep2,fl=gl/(2*(1+Math.sqrt(1+gl))+gl),r0=n.sq(this.a)*ml*Ph*this._e2,ue=n.hypot(zt,Lt),zt/=ue,Lt/=ue,ue=n.hypot(Xt,ir),Xt/=ue,ir/=ue,Xo=new Array(t.nC4_),this.C4f(fl,Xo),n0=t.SinCosSeries(!1,zt,Lt,Xo),i0=t.SinCosSeries(!1,Xt,ir,Xo),A.S12=r0*(Ce<.01?t.SinCosSeries(!1,zt,Lt,Xo,Ce):i0-n0)):A.S12=0,!nn&&Yo==2&&(Yo=Math.sin(hl),yl=Math.cos(hl)),!nn&&yl>-.7071&&V-ce<1.75?(Zo=1+yl,Uh=1+he,Vh=1+be,Oh=2*Math.atan2(Yo*(ce*Vh+V*Uh),Zo*(ce*V+Uh*Vh))):(bl=St*Ae-et*Le,vl=et*Ae+St*Le,bl===0&&vl<0&&(bl=t.tiny_*Ae,vl=-1),Oh=Math.atan2(bl,vl)),A.S12+=this._c2*Oh,A.S12*=ye*Fe*j,A.S12+=0),ye<0&&([St,Le]=[Le,St],[et,Ae]=[Ae,et],M&t.GEODESICSCALE&&([A.M21,A.M12]=[A.M12,A.M21])),Le*=ye*Fe,Ae*=ye*j,St*=ye*Fe,et*=ye*j,{vals:A,salp1:Le,calp1:Ae,salp2:St,calp2:et}},t.Geodesic.prototype.GenDirect=function(I,T,C,B,M,A){var D;return A?A===t.LONG_UNROLL&&(A|=t.STANDARD):A=t.STANDARD,B||(A|=t.DISTANCE_IN),D=new e.GeodesicLine(this,I,T,C,A),D.GenPosition(B,M,A)},t.Geodesic.prototype.Direct=function(I,T,C,B,M){return this.GenDirect(I,T,C,!1,B,M)},t.Geodesic.prototype.ArcDirect=function(I,T,C,B,M){return this.GenDirect(I,T,C,!0,B,M)},t.Geodesic.prototype.Line=function(I,T,C,B){return new e.GeodesicLine(this,I,T,C,B)},t.Geodesic.prototype.DirectLine=function(I,T,C,B,M){return this.GenDirectLine(I,T,C,!1,B,M)},t.Geodesic.prototype.ArcDirectLine=function(I,T,C,B,M){return this.GenDirectLine(I,T,C,!0,B,M)},t.Geodesic.prototype.GenDirectLine=function(I,T,C,B,M,A){var D;return A||(A=t.STANDARD|t.DISTANCE_IN),B||(A|=t.DISTANCE_IN),D=new e.GeodesicLine(this,I,T,C,A),D.GenSetDistance(B,M),D},t.Geodesic.prototype.InverseLine=function(I,T,C,B,M){var A,D,W;return M||(M=t.STANDARD|t.DISTANCE_IN),A=this.InverseInt(I,T,C,B,t.ARC),W=n.atan2d(A.salp1,A.calp1),M&(t.OUT_MASK&t.DISTANCE_IN)&&(M|=t.DISTANCE),D=new e.GeodesicLine(this,I,T,W,M,A.salp1,A.calp1),D.SetArc(A.vals.a12),D},t.Geodesic.prototype.Polygon=function(I){return new r.PolygonArea(this,I)},t.WGS84=new t.Geodesic(i.WGS84.a,i.WGS84.f)})(gt.Geodesic,gt.GeodesicLine,gt.PolygonArea,gt.Math,gt.Constants);(function(t,e,r){"use strict";e.GeodesicLine=function(n,i,s,o,a,c,l){var u,f,h,d,p,m;a||(a=t.STANDARD|t.DISTANCE_IN),this.a=n.a,this.f=n.f,this._b=n._b,this._c2=n._c2,this._f1=n._f1,this.caps=a|t.LATITUDE|t.AZIMUTH|t.LONG_UNROLL,this.lat1=r.LatFix(i),this.lon1=s,typeof c>"u"||typeof l>"u"?(this.azi1=r.AngNormalize(o),u=r.sincosd(r.AngRound(this.azi1)),this.salp1=u.s,this.calp1=u.c):(this.azi1=o,this.salp1=c,this.calp1=l),u=r.sincosd(r.AngRound(this.lat1)),h=this._f1*u.s,f=u.c,u=r.hypot(h,f),h/=u,f/=u,f=Math.max(t.tiny_,f),this._dn1=Math.sqrt(1+n._ep2*r.sq(h)),this._salp0=this.salp1*f,this._calp0=r.hypot(this.calp1,this.salp1*h),this._ssig1=h,this._somg1=this._salp0*h,this._csig1=this._comg1=h!==0||this.calp1!==0?f*this.calp1:1,u=r.hypot(this._ssig1,this._csig1),this._ssig1/=u,this._csig1/=u,this._k2=r.sq(this._calp0)*n._ep2,d=this._k2/(2*(1+Math.sqrt(1+this._k2))+this._k2),this.caps&t.CAP_C1&&(this._A1m1=t.A1m1f(d),this._C1a=new Array(t.nC1_+1),t.C1f(d,this._C1a),this._B11=t.SinCosSeries(!0,this._ssig1,this._csig1,this._C1a),p=Math.sin(this._B11),m=Math.cos(this._B11),this._stau1=this._ssig1*m+this._csig1*p,this._ctau1=this._csig1*m-this._ssig1*p),this.caps&t.CAP_C1p&&(this._C1pa=new Array(t.nC1p_+1),t.C1pf(d,this._C1pa)),this.caps&t.CAP_C2&&(this._A2m1=t.A2m1f(d),this._C2a=new Array(t.nC2_+1),t.C2f(d,this._C2a),this._B21=t.SinCosSeries(!0,this._ssig1,this._csig1,this._C2a)),this.caps&t.CAP_C3&&(this._C3a=new Array(t.nC3_),n.C3f(d,this._C3a),this._A3c=-this.f*this._salp0*n.A3f(d),this._B31=t.SinCosSeries(!0,this._ssig1,this._csig1,this._C3a)),this.caps&t.CAP_C4&&(this._C4a=new Array(t.nC4_),n.C4f(d,this._C4a),this._A4=r.sq(this.a)*this._calp0*this._salp0*n._e2,this._B41=t.SinCosSeries(!1,this._ssig1,this._csig1,this._C4a)),this.a13=this.s13=NaN},e.GeodesicLine.prototype.GenPosition=function(n,i,s,o={}){var a,c,l,u,f,h,d,p,m,g,b,v,y,x,_,w,E,L,R,N,P,F,k,U,I,T,C,B,M;return s?s===t.LONG_UNROLL&&(s|=t.STANDARD):s=t.STANDARD,s&=this.caps&t.OUT_MASK,o.lat1=this.lat1,o.azi1=this.azi1,o.lon1=s&t.LONG_UNROLL?this.lon1:r.AngNormalize(this.lon1),n?o.a12=i:o.s12=i,n||this.caps&t.DISTANCE_IN&t.OUT_MASK?(u=0,f=0,n?(a=i*r.degree,T=r.sincosd(i),c=T.s,l=T.c):(p=i/(this._b*(1+this._A1m1)),m=Math.sin(p),g=Math.cos(p),u=-t.SinCosSeries(!0,this._stau1*g+this._ctau1*m,this._ctau1*g-this._stau1*m,this._C1pa),a=p-(u-this._B11),c=Math.sin(a),l=Math.cos(a),Math.abs(this.f)>.01&&(h=this._ssig1*l+this._csig1*c,d=this._csig1*l-this._ssig1*c,u=t.SinCosSeries(!0,h,d,this._C1a),b=(1+this._A1m1)*(a+(u-this._B11))-i/this._b,a=a-b/Math.sqrt(1+this._k2*r.sq(h)),c=Math.sin(a),l=Math.cos(a))),h=this._ssig1*l+this._csig1*c,d=this._csig1*l-this._ssig1*c,F=Math.sqrt(1+this._k2*r.sq(h)),s&(t.DISTANCE|t.REDUCEDLENGTH|t.GEODESICSCALE)&&((n||Math.abs(this.f)>.01)&&(u=t.SinCosSeries(!0,h,d,this._C1a)),f=(1+this._A1m1)*(u-this._B11)),w=this._calp0*h,E=r.hypot(this._salp0,this._calp0*d),E===0&&(E=d=t.tiny_),N=this._salp0,P=this._calp0*d,n&&s&t.DISTANCE&&(o.s12=this._b*((1+this._A1m1)*a+f)),s&t.LONGITUDE&&(L=this._salp0*h,R=d,_=r.copysign(1,this._salp0),v=s&t.LONG_UNROLL?_*(a-(Math.atan2(h,d)-Math.atan2(this._ssig1,this._csig1))+(Math.atan2(_*L,R)-Math.atan2(_*this._somg1,this._comg1))):Math.atan2(L*this._comg1-R*this._somg1,R*this._comg1+L*this._somg1),y=v+this._A3c*(a+(t.SinCosSeries(!0,h,d,this._C3a)-this._B31)),x=y/r.degree,o.lon2=s&t.LONG_UNROLL?this.lon1+x:r.AngNormalize(r.AngNormalize(this.lon1)+r.AngNormalize(x))),s&t.LATITUDE&&(o.lat2=r.atan2d(w,this._f1*E)),s&t.AZIMUTH&&(o.azi2=r.atan2d(N,P)),s&(t.REDUCEDLENGTH|t.GEODESICSCALE)&&(k=t.SinCosSeries(!0,h,d,this._C2a),U=(1+this._A2m1)*(k-this._B21),I=(this._A1m1-this._A2m1)*a+(f-U),s&t.REDUCEDLENGTH&&(o.m12=this._b*(F*(this._csig1*h)-this._dn1*(this._ssig1*d)-this._csig1*d*I)),s&t.GEODESICSCALE&&(T=this._k2*(h-this._ssig1)*(h+this._ssig1)/(this._dn1+F),o.M12=l+(T*h-d*I)*this._ssig1/this._dn1,o.M21=l-(T*this._ssig1-this._csig1*I)*h/F)),s&t.AREA&&(C=t.SinCosSeries(!1,h,d,this._C4a),this._calp0===0||this._salp0===0?(B=N*this.calp1-P*this.salp1,M=P*this.calp1+N*this.salp1):(B=this._calp0*this._salp0*(l<=0?this._csig1*(1-l)+c*this._ssig1:c*(this._csig1*c/(1+l)+this._ssig1)),M=r.sq(this._salp0)+r.sq(this._calp0)*this._csig1*d),o.S12=this._c2*Math.atan2(B,M)+this._A4*(Math.abs(a)<.01?t.SinCosSeries(!1,this._ssig1,this._csig1,this._C4a,a):C-this._B41)),n||(o.a12=a/r.degree),o):(o.a12=NaN,o)},e.GeodesicLine.prototype.Position=function(n,i){return this.GenPosition(!1,n,i)},e.GeodesicLine.prototype.ArcPosition=function(n,i){return this.GenPosition(!0,n,i)},e.GeodesicLine.prototype.GenSetDistance=function(n,i){n?this.SetArc(i):this.SetDistance(i)},e.GeodesicLine.prototype.SetDistance=function(n){var i;this.s13=n,i=this.GenPosition(!1,this.s13,t.ARC),this.a13=0+i.a12},e.GeodesicLine.prototype.SetArc=function(n){var i;this.a13=n,i=this.GenPosition(!0,this.a13,t.DISTANCE),this.s13=0+i.s12}})(gt.Geodesic,gt.GeodesicLine,gt.Math);var ws=gt.Geodesic,rh=class{constructor({semiMajorAxis:e,semiMinorAxis:r}){this.engine=kC({semiMajorAxis:e,semiMinorAxis:r})}get surfaceArea(){return 4*Math.PI*this.engine._c2}inverse(e,r,n,i,s={}){return Jm(e,r),Jm(n,i),this.engine.Inverse(e,r,n,i,xx(s))}direct(e,r,n,i,s={}){return this.line(e,r,n,s).position(i)}arcDirect(e,r,n,i,s={}){return this.line(e,r,n,s).arcPosition(i)}line(e,r,n,i={}){Jm(e,r),jc(n);let s=xx(i),o=this.engine.Line(e,r,n,s|ws.DISTANCE_IN);return{position(a,c,l,u){return jc(a),o.GenPosition(!1,a,s,u)},arcPosition(a){return jc(a),o.ArcPosition(a,s)}}}};function Jm(t,e){if(!(Number.isFinite(t)&&Math.abs(t)<=90&&Number.isFinite(e)))throw new Error("Invalid geodesic coordinates")}function xx(t){return ws.ALL&~(t.area?0:ws.AREA)|(t.unrollLongitude?ws.LONG_UNROLL:0)}function jc(t){if(!Number.isFinite(t))throw new Error("Nonfinite axis, azimuth, distance or arc")}var eX=ws.ALL&~ws.AREA;function kC({semiMajorAxis:t,semiMinorAxis:e}){return jc(t),jc(e),new ws.Geodesic(t,(t-e)/t)}var ti=6356752314245179e-9,rX={radii:[6378137,6378137,ti],radiiSquared:[6378137*6378137,6378137*6378137,ti*ti],oneOverRadii:[1/6378137,1/6378137,1/ti],oneOverRadiiSquared:[1/(6378137*6378137),1/(6378137*6378137),1/(ti*ti)],maximumRadius:Math.max(6378137,6378137,ti),centerToleranceSquared:.1};var Qm,Hc=class{constructor(e,r,n={}){if(Sx(e),Sx(r),e.length!==r.length)throw new RangeError("Geodesic endpoint dimensions must match");let i=n.geodesic||zC(),s=i.inverse(e[1],e[0],r[1],r[0],{unrollLongitude:!0});if(!Number.isFinite(s.s12)||s.s12<0||!Number.isFinite(s.azi1)||!Number.isFinite(s.lon2))throw new RangeError("Unresolved geodesic path");this.size=e.length,this.length=s.s12,this.first=Object.freeze(Array.from(e));let o=Array.from(r);o[0]=s.lon2,this.length===0&&(o[0]=e[0],o[1]=e[1]),this.last=Object.freeze(o),this.line=i.line(e[1],e[0],s.azi1,{unrollLongitude:!0})}get start(){return this.first.slice()}get end(){return this.last.slice()}sample(e,r=new Array(this.size)){if(!Number.isFinite(e)||e<0||e>1)throw new RangeError("Geodesic fraction must be in [0, 1]");if(r.length!==this.size)throw new RangeError("Invalid geodesic sample output length");let n,i;if(e===0||this.length===0)n=this.first[0],i=this.first[1];else if(e===1)n=this.last[0],i=this.last[1];else{let o=this.line.position(this.length*e);n=o.lon2,i=o.lat2}let s=this.size===3?this.first[2]*(1-e)+this.last[2]*e:0;if(![n,i,s].every(Number.isFinite)||r instanceof Float32Array&&![n,i,s].every(o=>Number.isFinite(Math.fround(o))))throw new RangeError("Unrepresentable geodesic sample");return r[0]=n,r[1]=i,this.size===3&&(r[2]=s),r}sampleByDistance(e,r=new Array(this.size)){if(!Number.isFinite(e)||e<0||e>this.length)throw new RangeError("Distance must be within the geodesic path");return this.sample(this.length===0?0:e/this.length,r)}};function Sx(t){if(t.length!==2&&t.length!==3||!Array.from(t).every(Number.isFinite)||Math.abs(t[1])>90)throw new RangeError("Expected finite longitude/latitude[/height], latitude in [-90, 90]")}function zC(){return Qm||(Qm=new rh({semiMajorAxis:6378137,semiMinorAxis:ti})),Qm}var qc=new Set,eg=!1;function ag(t,e,r=2){let n=e&&e.length,i=n?e[0]*r:t.length;qc.size&&qc.clear();let s=Ax(t,0,i,r,!0),o=[];if(!s||s.next===s.prev)return o;let a=0,c=0,l=0;if(n&&(s=qC(t,e,s,r)),t.length>80*r){a=t[0],c=t[1];let u=a,f=c;for(let h=r;h<i;h+=r){let d=t[h],p=t[h+1];d<a&&(a=d),p<c&&(c=p),d>u&&(u=d),p>f&&(f=p)}l=Math.max(u-a,f-c),l=l!==0?32767/l:0}return tg(s,o,a,c,l),o}function Ax(t,e,r,n,i){let s=null;if(i===o3(t,e,r,n)>0)for(let o=e;o<r;o+=n)s=Ix(o/n|0,t[o],t[o+1],s);else for(let o=r-n;o>=e;o-=n)s=Ix(o/n|0,t[o],t[o+1],s);return s&&Kc(s,s.next)&&(Yc(s),s=s.next),s}function Is(t,e=t){let r=e===t,n=t,i;do i=!1,n!==n.next&&(qc.size===0||!qc.has(n))&&(Kc(n,n.next)||yt(n.prev,n,n.next)===0)?((r||n===e)&&(e=n.prev),eg=!0,Yc(n),n=n.prev,i=!0):(r||n!==e)&&(n=n.next,i=!r);while(i||n!==e);return e}function tg(t,e,r,n,i){i&&e3(t,r,n,i);let s=t,o=!1;for(;t.prev!==t.next;){let a=t.prev,c=t.next;if(yt(a,t,c)<0&&(i?HC(t,r,n,i):jC(t))){e.push(a.i,t.i,c.i),Yc(t),t=c,s=c;continue}if(t=c,t===s){if(eg=!1,t=Is(t),eg){s=t;continue}if(!o){t=$C(t,e),s=t,o=!0;continue}WC(t,e,r,n,i);break}}}function jC(t){let e=t.prev,r=t,n=t.next,i=e.x,s=r.x,o=n.x,a=e.y,c=r.y,l=n.y,u=Math.min(i,s,o),f=Math.min(a,c,l),h=Math.max(i,s,o),d=Math.max(a,c,l),p=n.next;for(;p!==e;){if(p.x>=u&&p.x<=h&&p.y>=f&&p.y<=d&&!(i===p.x&&a===p.y)&&oh(i,a,s,c,o,l,p.x,p.y)&&yt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function HC(t,e,r,n){let i=t.prev,s=t,o=t.next,a=i.x,c=s.x,l=o.x,u=i.y,f=s.y,h=o.y,d=Math.min(a,c,l),p=Math.min(u,f,h),m=Math.max(a,c,l),g=Math.max(u,f,h),b=sg(d,p,e,r,n),v=sg(m,g,e,r,n),y=t.prevZ;for(;y&&y.z>=b;){if(y.x>=d&&y.x<=m&&y.y>=p&&y.y<=g&&y!==o&&!(a===y.x&&u===y.y)&&oh(a,u,c,f,l,h,y.x,y.y)&&yt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}let x=t.nextZ;for(;x&&x.z<=v;){if(x.x>=d&&x.x<=m&&x.y>=p&&x.y<=g&&x!==o&&!(a===x.x&&u===x.y)&&oh(a,u,c,f,l,h,x.x,x.y)&&yt(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function $C(t,e){let r=t,n=!1;do{let i=r.prev,s=r.next.next;Cx(i,r,r.next,s,!1)&&Xc(i,s)&&Xc(s,i)&&(e.push(i.i,r.i,s.i),Yc(r),Yc(r.next),r=t=s,n=!0),r=r.next}while(r!==t);return n?Is(r):r}function WC(t,e,r,n,i){let s=t;do{let o=s.next.next;for(;o!==s.prev;){if(s.i!==o.i&&n3(s,o)){let a=Lx(s,o);s=Is(s,s.next),a=Is(a,a.next),tg(s,e,r,n,i),tg(a,e,r,n,i);return}o=o.next}s=s.next}while(s!==t)}var rg=!1;function qC(t,e,r,n){let i=[];for(let s=0,o=e.length;s<o;s++){let a=e[s]*n,c=s<o-1?e[s+1]*n:t.length,l=Ax(t,a,c,n,!1);l===l.next&&qc.add(l),i.push(r3(l))}i.sort(KC),YC(t.length/n,e.length),Ex(r,r),rg=!0;for(let s=0;s<i.length;s++)r=XC(i[s],r);return rg=!1,Is(r)}function KC(t,e){return t.x-e.x||t.y-e.y||(t.next.y-t.y)/(t.next.x-t.x)-(e.next.y-e.y)/(e.next.x-e.x)}function XC(t,e){let r=JC(t,e);if(!r)return e;let n=Lx(r,t),i=n.next;return Ex(r,i.next),Is(n,n.next),Is(r,r.next)}var Tx=16,rt=new Float64Array(0),sh=0,ng=[],ig=[];function YC(t,e){let r=Math.ceil((t+2*e)/Tx)+e+2;rt.length<r*4&&(rt=new Float64Array(r*4)),sh=0}function Ex(t,e){let r=t;do{let n=sh++;ng[n]=r;let i=r.x,s=r.y,o=r.x,a=r.y,c=0;do{let u=r.next;r.z=n,u.x<i&&(i=u.x),u.x>o&&(o=u.x),u.y<s&&(s=u.y),u.y>a&&(a=u.y),r=u}while(++c<Tx&&r!==e);ig[n]=r;let l=n*4;rt[l]=i,rt[l+1]=s,rt[l+2]=o,rt[l+3]=a}while(r!==e)}function ZC(t,e){let r=t.z*4;e.x<rt[r]&&(rt[r]=e.x),e.y<rt[r+1]&&(rt[r+1]=e.y),e.x>rt[r+2]&&(rt[r+2]=e.x),e.y>rt[r+3]&&(rt[r+3]=e.y)}function wx(t){let e=ig[t];for(;e.prev.next!==e;)e=e.next;return ig[t]=e,e}function Mx(t){let e=ng[t];for(;e.prev.next!==e;)e=e.next;return ng[t]=e,e}function JC(t,e){let r=e,n=t.x,i=t.y,s=-1/0,o;if(Kc(t,r))return r;for(let h=0,d=0;h<sh;h++,d+=4){if(i<rt[d+1]||i>rt[d+3]||rt[d]>n||rt[d+2]<=s)continue;let p=wx(h);r=Mx(h);do{if(r.prev.next===r){if(Kc(t,r.next))return r.next;if(i<=r.y&&i>=r.next.y&&r.next.y!==r.y){let m=r.x+(i-r.y)*(r.next.x-r.x)/(r.next.y-r.y);if(m<=n&&m>s&&(s=m,o=r.x<r.next.x?r:r.next,m===n))return o}}r=r.next}while(r!==p)}if(!o)return null;let a=o.x,c=o.y,l=Math.min(i,c),u=Math.max(i,c),f=1/0;for(let h=0,d=0;h<sh;h++,d+=4){if(rt[d+2]<a||rt[d]>n||rt[d+3]<l||rt[d+1]>u)continue;let p=wx(h);r=Mx(h);do{if(r.prev.next===r&&n>=r.x&&r.x>=a&&n!==r.x&&oh(i<c?n:s,i,a,c,i<c?s:n,i,r.x,r.y)){let m=Math.abs(i-r.y)/(n-r.x);(Xc(r,t)||r.y===i&&r.next.y===i&&r.next.x>n)&&(m<f||m===f&&(r.x>o.x||r.x===o.x&&QC(o,r)))&&(o=r,f=m)}r=r.next}while(r!==p)}return o}function QC(t,e){return yt(t.prev,t,e.prev)<0&&yt(e.next,t,t.next)<0}var br=[],ko=[],Ms=new Uint32Array(0),$c=new Uint32Array(0),Wc=new Uint32Array(256);function e3(t,e,r,n){let i=t,s=0;do i.z=sg(i.x,i.y,e,r,n),br[s++]=i,i=i.next;while(i!==t);t3(s);let o=null;for(let a=0;a<s;a++){let c=br[a];c.prevZ=o,o&&(o.nextZ=c),o=c}o.nextZ=null,br.fill(null,0,s),ko.fill(null,0,s)}function t3(t){if(t<=32){for(let e=1;e<t;e++){let r=br[e],n=r.z,i=e-1;for(;i>=0&&br[i].z>n;)br[i+1]=br[i],i--;br[i+1]=r}return}Ms.length<t&&(Ms=new Uint32Array(t),$c=new Uint32Array(t),ko=new Array(t));for(let e=0;e<t;e++)Ms[e]=br[e].z;nh(t,br,Ms,ko,$c,0),nh(t,ko,$c,br,Ms,8),nh(t,br,Ms,ko,$c,16),nh(t,ko,$c,br,Ms,24)}function nh(t,e,r,n,i,s){Wc.fill(0);for(let a=0;a<t;a++)Wc[r[a]>>>s&255]++;let o=0;for(let a=0;a<256;a++){let c=Wc[a];Wc[a]=o,o+=c}for(let a=0;a<t;a++){let c=r[a],l=Wc[c>>>s&255]++;n[l]=e[a],i[l]=c}}function sg(t,e,r,n,i){return t=(t-r)*i|0,e=(e-n)*i|0,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t|e<<1}function r3(t){let e=t,r=t;do(e.x<r.x||e.x===r.x&&e.y<r.y)&&(r=e),e=e.next;while(e!==t);return r}function oh(t,e,r,n,i,s,o,a){return(i-o)*(e-a)>=(t-o)*(s-a)&&(t-o)*(n-a)>=(r-o)*(e-a)&&(r-o)*(s-a)>=(i-o)*(n-a)}function n3(t,e){let r=Kc(t,e)&&yt(t.prev,t,t.next)>0&&yt(e.prev,e,e.next)>0;return t.next.i!==e.i&&(r||Xc(t,e)&&Xc(e,t)&&(yt(t.prev,t,e.prev)!==0||yt(t,e.prev,e)!==0))&&!i3(t,e)&&(r||s3(t,e))}function yt(t,e,r){return(e.y-t.y)*(r.x-e.x)-(e.x-t.x)*(r.y-e.y)}function Kc(t,e){return t.x===e.x&&t.y===e.y}function Cx(t,e,r,n,i=!0){let s=yt(t,e,r),o=yt(t,e,n),a=yt(r,n,t),c=yt(r,n,e);return(s>0&&o<0||s<0&&o>0)&&(a>0&&c<0||a<0&&c>0)?!0:i?!!(s===0&&ih(t,r,e)||o===0&&ih(t,n,e)||a===0&&ih(r,t,n)||c===0&&ih(r,e,n)):!1}function ih(t,e,r){return e.x<=Math.max(t.x,r.x)&&e.x>=Math.min(t.x,r.x)&&e.y<=Math.max(t.y,r.y)&&e.y>=Math.min(t.y,r.y)}function i3(t,e){let r=Math.min(t.x,e.x),n=Math.max(t.x,e.x),i=Math.min(t.y,e.y),s=Math.max(t.y,e.y),o=t;do{let a=o.next;if(o.x>n&&a.x>n||o.x<r&&a.x<r||o.y>s&&a.y>s||o.y<i&&a.y<i){o=a;continue}if(o.i!==t.i&&a.i!==t.i&&o.i!==e.i&&a.i!==e.i&&Cx(o,a,t,e))return!0;o=a}while(o!==t);return!1}function Xc(t,e){return yt(t.prev,t,t.next)<0?yt(t,e,t.next)>=0&&yt(t,t.prev,e)>=0:yt(t,e,t.prev)<0||yt(t,t.next,e)<0}function s3(t,e){let r=t,n=!1,i=(t.x+e.x)/2,s=(t.y+e.y)/2;do{let o=r.next;r.y>s!=o.y>s&&i<(o.x-r.x)*(s-r.y)/(o.y-r.y)+r.x&&(n=!n),r=o}while(r!==t);return n}function Lx(t,e){let r=og(t.i,t.x,t.y),n=og(e.i,e.x,e.y),i=t.next,s=e.prev;return t.next=e,e.prev=t,r.next=i,i.prev=r,n.next=r,r.prev=n,s.next=n,n.prev=s,n}function Ix(t,e,r,n){let i=og(t,e,r);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Yc(t){t.next.prev=t.prev,t.prev.next=t.next,t.prevZ&&(t.prevZ.nextZ=t.nextZ),t.nextZ&&(t.nextZ.prevZ=t.prevZ),rg&&ZC(t.prev,t.next)}function og(t,e,r){return{i:t,x:e,y:r,prev:null,next:null,z:0,prevZ:null,nextZ:null}}function o3(t,e,r,n){let i=0;for(let s=e,o=r-n;s<r;s+=n)i+=(t[o]-t[s])*(t[s+1]+t[o+1]),o=s;return i}function tn(t,e){this.x=t,this.y=e}tn.prototype={clone(){return new tn(this.x,this.y)},add(t){return this.clone()._add(t)},sub(t){return this.clone()._sub(t)},multByPoint(t){return this.clone()._multByPoint(t)},divByPoint(t){return this.clone()._divByPoint(t)},mult(t){return this.clone()._mult(t)},div(t){return this.clone()._div(t)},rotate(t){return this.clone()._rotate(t)},rotateAround(t,e){return this.clone()._rotateAround(t,e)},matMult(t){return this.clone()._matMult(t)},unit(){return this.clone()._unit()},perp(){return this.clone()._perp()},round(){return this.clone()._round()},mag(){return Math.sqrt(this.x*this.x+this.y*this.y)},equals(t){return this.x===t.x&&this.y===t.y},dist(t){return Math.sqrt(this.distSqr(t))},distSqr(t){let e=t.x-this.x,r=t.y-this.y;return e*e+r*r},angle(){return Math.atan2(this.y,this.x)},angleTo(t){return Math.atan2(this.y-t.y,this.x-t.x)},angleWith(t){return this.angleWithSep(t.x,t.y)},angleWithSep(t,e){return Math.atan2(this.x*e-this.y*t,this.x*t+this.y*e)},_matMult(t){let e=t[0]*this.x+t[1]*this.y,r=t[2]*this.x+t[3]*this.y;return this.x=e,this.y=r,this},_add(t){return this.x+=t.x,this.y+=t.y,this},_sub(t){return this.x-=t.x,this.y-=t.y,this},_mult(t){return this.x*=t,this.y*=t,this},_div(t){return this.x/=t,this.y/=t,this},_multByPoint(t){return this.x*=t.x,this.y*=t.y,this},_divByPoint(t){return this.x/=t.x,this.y/=t.y,this},_unit(){return this._div(this.mag()),this},_perp(){let t=this.y;return this.y=this.x,this.x=-t,this},_rotate(t){let e=Math.cos(t),r=Math.sin(t),n=e*this.x-r*this.y,i=r*this.x+e*this.y;return this.x=n,this.y=i,this},_rotateAround(t,e){let r=Math.cos(t),n=Math.sin(t),i=e.x+r*(this.x-e.x)-n*(this.y-e.y),s=e.y+n*(this.x-e.x)+r*(this.y-e.y);return this.x=i,this.y=s,this},_round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this},constructor:tn};tn.convert=function(t){if(t instanceof tn)return t;if(Array.isArray(t))return new tn(+t[0],+t[1]);if(t.x!==void 0&&t.y!==void 0)return new tn(+t.x,+t.y);throw new Error("Expected [x, y] or {x, y} point format")};var ah=class{constructor(e,r,n,i,s){for(this.properties=Object.create(null),this.extent=n,this.type=0,this.id=void 0,this._pbf=e,this._geometry=-1,this._keys=i,this._values=s;e.pos<r;){let o=e.readVarint();if(o===8)this.id=e.readVarint();else if(o===18){let a=e.readVarint()+e.pos;for(;e.pos<a;){let c=i[e.readVarint()],l=s[e.readVarint()];this.properties[c]=l}}else o===24?this.type=e.readVarint():(o===34&&(this._geometry=e.pos),e.skip(o))}}loadGeometry(){if(this._geometry<0)throw new Error("feature has no geometry");let e=this._pbf;e.pos=this._geometry;let r=e.readVarint()+e.pos,n=[],i,s=1,o=0,a=0,c=0;for(;e.pos<r;){if(o<=0){let l=e.readVarint();if(s=l&7,o=l>>3,o===0)continue}if(o--,s===1)a+=e.readSVarint(),c+=e.readSVarint(),i&&n.push(i),i=[new tn(a,c)];else if(s===2)a+=e.readSVarint(),c+=e.readSVarint(),i&&i.push(new tn(a,c));else if(s===7)i&&i.push(i[0].clone());else throw new Error(`unknown command ${s}`)}return i&&n.push(i),n}bbox(){if(this._geometry<0)throw new Error("feature has no geometry");let e=this._pbf;e.pos=this._geometry;let r=e.readVarint()+e.pos,n=1,i=0,s=0,o=0,a=1/0,c=-1/0,l=1/0,u=-1/0;for(;e.pos<r;){if(i<=0){let f=e.readVarint();if(n=f&7,i=f>>3,i===0)continue}if(i--,n===1||n===2)s+=e.readSVarint(),o+=e.readSVarint(),s<a&&(a=s),s>c&&(c=s),o<l&&(l=o),o>u&&(u=o);else if(n!==7)throw new Error(`unknown command ${n}`)}return[a,l,c,u]}toGeoJSON(e,r,n){let i=this.extent*Math.pow(2,n),s=this.extent*e,o=this.extent*r,a=this.loadGeometry();function c(h){return[(h.x+s)*360/i-180,360/Math.PI*Math.atan(Math.exp((1-(h.y+o)*2/i)*Math.PI))-90]}function l(h){return h.map(c)}let u;if(this.type===1){let h=[];for(let p of a)h.push(p[0]);let d=l(h);u=h.length===1?{type:"Point",coordinates:d[0]}:{type:"MultiPoint",coordinates:d}}else if(this.type===2){let h=a.map(l);u=h.length===1?{type:"LineString",coordinates:h[0]}:{type:"MultiLineString",coordinates:h}}else if(this.type===3){let h=a3(a),d=[];for(let p of h)d.push(p.map(l));u=d.length===1?{type:"Polygon",coordinates:d[0]}:{type:"MultiPolygon",coordinates:d}}else throw new Error("unknown feature type");let f={type:"Feature",geometry:u,properties:this.properties};return this.id!=null&&(f.id=this.id),f}};ah.types=["Unknown","Point","LineString","Polygon"];function a3(t){let e=t.length;if(e<=1)return[t];let r=[],n,i;for(let s=0;s<e;s++){let o=c3(t[s]);o!==0&&(i===void 0&&(i=o<0),i===o<0?(n&&r.push(n),n=[t[s]]):n&&n.push(t[s]))}return n&&r.push(n),r}function c3(t){let e=0;for(let r=0,n=t.length,i=n-1,s,o;r<n;i=r++)s=t[r],o=t[i],e+=(o.x-s.x)*(s.y+o.y);return e}var cg=class{constructor(e,r){for(this.version=1,this.name="",this.extent=4096,this.length=0,this._pbf=e,this._keys=[],this._values=[],this._features=[],r===void 0&&(r=e.length);e.pos<r;){let n=e.readVarint();n===10?this.name=e.readString():n===18?(this._features.push(e.pos),e.skip(n)):n===26?this._keys.push(e.readString()):n===34?this._values.push(l3(e)):n===40?this.extent=e.readVarint():n===120?this.version=e.readVarint():e.skip(n)}this.length=this._features.length}feature(e){if(e<0||e>=this._features.length)throw new Error("feature index out of bounds");this._pbf.pos=this._features[e];let r=this._pbf.readVarint()+this._pbf.pos;return new ah(this._pbf,r,this.extent,this._keys,this._values)}};function l3(t){let e=null,r=t.readVarint()+t.pos;for(;t.pos<r;){let n=t.readVarint();e=n===10?t.readString():n===21?t.readFloat():n===25?t.readDouble():n===32?t.readVarint(!0):n===40?t.readVarint():n===48?t.readSVarint():n===56?t.readBoolean():(t.skip(n),null)}if(e==null)throw new Error("unknown feature value");return e}var ch=class{constructor(e,r=e.length){let n=Object.create(null);for(;e.pos<r;){let i=e.readVarint();if(i===26){let s=new cg(e,e.readVarint()+e.pos);s.length&&(n[s.name]=s)}else e.skip(i)}this.layers=n}};var u3=12,f3=32,Bx=new TextDecoder,h3=0,d3=1,Rx=2,p3=5,lh=class{constructor(e){this.buf=ArrayBuffer.isView(e)?e:new Uint8Array(e),this.dataView=new DataView(this.buf.buffer,this.buf.byteOffset,this.buf.byteLength),this.pos=0,this.type=0,this._valueStart=-1,this.length=this.buf.length}readFields(e,r,n=this.length){let i;for(;i=this.nextField(n);)e(i,r,this);return r}readMessage(e,r){return this.readFields(e,r,this.readVarint()+this.pos)}readFixed32(){let e=this.dataView.getUint32(this.pos,!0);return this.pos+=4,e}readSFixed32(){let e=this.dataView.getInt32(this.pos,!0);return this.pos+=4,e}readFixed64(){let e=this.dataView.getUint32(this.pos,!0)+this.dataView.getUint32(this.pos+4,!0)*4294967296;return this.pos+=8,e}readSFixed64(){let e=this.dataView.getUint32(this.pos,!0)+this.dataView.getInt32(this.pos+4,!0)*4294967296;return this.pos+=8,e}readFloat(){let e=this.dataView.getFloat32(this.pos,!0);return this.pos+=4,e}readDouble(){let e=this.dataView.getFloat64(this.pos,!0);return this.pos+=8,e}readVarint(e){let r=this.buf,n=r[this.pos++];if(n<128)return n;let i=n&127,s;return s=r[this.pos++],i|=(s&127)<<7,s<128||(s=r[this.pos++],i|=(s&127)<<14,s<128)||(s=r[this.pos++],i|=(s&127)<<21,s<128)?i:(s=r[this.pos],i|=(s&15)<<28,m3(i,e,this))}readSVarint(){let e=this.readVarint();return e<4294967296?e>>>1^-(e&1):e%2===1?(e+1)/-2:e/2}readBoolean(){return!!this.readVarint()}readString(){let e=this.readVarint()+this.pos,r=this.pos;return this.pos=e,e-r>=(this.buf[r]<128?u3:f3)?Bx.decode(this.buf.subarray(r,e)):g3(this.buf,r,e)}readBytes(){let e=this.readVarint()+this.pos,r=this.buf.subarray(this.pos,e);return this.pos=e,r}readPackedVarint(e=[],r){let n=this.readPackedEnd(),i=this.buf,s=this.pos;for(;s<n;){let o=i[s];if(o<128){e.push(o),s++;continue}let a=i[s+1];if(a<128){e.push(o&127|a<<7),s+=2;continue}this.pos=s,e.push(this.readVarint(r)),s=this.pos}return this.pos=s,e}readPackedSVarint(e=[]){let r=this.readPackedEnd();for(;this.pos<r;)e.push(this.readSVarint());return e}readPackedBoolean(e=[]){let r=this.readPackedEnd();for(;this.pos<r;)e.push(this.readBoolean());return e}readPackedFloat(e=[]){let r=this.readPackedEnd();for(;this.pos<r;)e.push(this.readFloat());return e}readPackedDouble(e=[]){let r=this.readPackedEnd();for(;this.pos<r;)e.push(this.readDouble());return e}readPackedFixed32(e=[]){let r=this.readPackedEnd();for(;this.pos<r;)e.push(this.readFixed32());return e}readPackedSFixed32(e=[]){let r=this.readPackedEnd();for(;this.pos<r;)e.push(this.readSFixed32());return e}readPackedFixed64(e=[]){let r=this.readPackedEnd();for(;this.pos<r;)e.push(this.readFixed64());return e}readPackedSFixed64(e=[]){let r=this.readPackedEnd();for(;this.pos<r;)e.push(this.readSFixed64());return e}readPackedEnd(){return this.type===Rx?this.readVarint()+this.pos:this.pos+1}nextField(e=this.length){if(this.pos===this._valueStart&&this.skip(this.type),this.pos>=e)return 0;let r=this.readVarint();return this.type=r&7,this._valueStart=this.pos,r>>>3}skip(e){let r=e&7;if(r===h3)for(;this.buf[this.pos++]>127;);else if(r===Rx)this.pos=this.readVarint()+this.pos;else if(r===p3)this.pos+=4;else if(r===d3)this.pos+=8;else throw new Error(`Unimplemented type: ${r}`)}};function m3(t,e,r){let n=r.buf,i,s;if(s=n[r.pos++],i=(s&112)>>4,s<128||(s=n[r.pos++],i|=(s&127)<<3,s<128)||(s=n[r.pos++],i|=(s&127)<<10,s<128)||(s=n[r.pos++],i|=(s&127)<<17,s<128)||(s=n[r.pos++],i|=(s&127)<<24,s<128)||(s=n[r.pos++],i|=(s&1)<<31,s<128))return Go(t,i,e);throw new Error("Expected varint not more than 10 bytes")}function Go(t,e,r){return r?e*4294967296+(t>>>0):(e>>>0)*4294967296+(t>>>0)}function g3(t,e,r){let n="";for(let i=e;i<r;i++){let s=t[i];if(s>127){let o=t[i+1]^128,a=t[i+2]^128;if(s>=194&&s<224&&o<64&&i+1<r)s=(s&31)<<6|o,i++;else if((s&240)===224&&o<64&&a<64&&i+2<r&&(s=(s&15)<<12|o<<6|a)>=2048&&(s<55296||s>57343))i+=2;else return Bx.decode(t.subarray(e,r))}n+=String.fromCharCode(s)}return n}var Fx=[Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array],lg=1,Zc=8,Ze=new Uint32Array(96),Qc=class t{static from(e){if(!e||e.byteLength===void 0||e.buffer)throw new Error("Data must be an instance of ArrayBuffer or SharedArrayBuffer.");let[r,n]=new Uint8Array(e,0,2);if(r!==219)throw new Error("Data does not appear to be in a KDBush format.");let i=n>>4;if(i!==lg)throw new Error(`Got v${i} data when expected v${lg}.`);let s=Fx[n&15];if(!s)throw new Error("Unrecognized array type.");let[o]=new Uint16Array(e,2,1),[a]=new Uint32Array(e,4,1);return new t(a,o,s,void 0,e)}constructor(e,r=64,n=Float64Array,i=ArrayBuffer,s){if(isNaN(e)||e<0)throw new Error(`Unexpected numItems value: ${e}.`);this.numItems=+e,this.nodeSize=Math.min(Math.max(+r,2),65535),this.ArrayType=n,this.IndexArrayType=e<65536?Uint16Array:Uint32Array;let o=Fx.indexOf(this.ArrayType),a=e*2*this.ArrayType.BYTES_PER_ELEMENT,c=e*this.IndexArrayType.BYTES_PER_ELEMENT,l=(8-c%8)%8;if(o<0)throw new Error(`Unexpected typed array class: ${n}.`);if(s)this.data=s,this.ids=new this.IndexArrayType(s,Zc,e),this.coords=new n(s,Zc+c+l,e*2),this._pos=e*2,this._finished=!0;else{let u=this.data=new i(Zc+a+c+l);this.ids=new this.IndexArrayType(u,Zc,e),this.coords=new n(u,Zc+c+l,e*2),this._pos=0,this._finished=!1,new Uint8Array(u,0,2).set([219,(lg<<4)+o]),new Uint16Array(u,2,1)[0]=r,new Uint32Array(u,4,1)[0]=e}}add(e,r){let n=this._pos>>1;return this.ids[n]=n,this.coords[this._pos++]=e,this.coords[this._pos++]=r,n}finish(){let e=this._pos>>1;if(e!==this.numItems)throw new Error(`Added ${e} items when expected ${this.numItems}.`);return fg(this.ids,this.coords,this.nodeSize,0,this.numItems-1,0),this._finished=!0,this}range(e,r,n,i){if(!this._finished)throw new Error("Data not yet indexed - call index.finish().");let{ids:s,coords:o,nodeSize:a}=this;Ze[0]=0,Ze[1]=s.length-1,Ze[2]=0;let c=3,l=[];for(;c>0;){let u=Ze[--c],f=Ze[--c],h=Ze[--c];if(f-h<=a){for(let g=h;g<=f;g++){let b=o[2*g],v=o[2*g+1];b>=e&&b<=n&&v>=r&&v<=i&&l.push(s[g])}continue}let d=h+f>>1,p=o[2*d],m=o[2*d+1];p>=e&&p<=n&&m>=r&&m<=i&&l.push(s[d]),(u===0?e<=p:r<=m)&&(Ze[c++]=h,Ze[c++]=d-1,Ze[c++]=1-u),(u===0?n>=p:i>=m)&&(Ze[c++]=d+1,Ze[c++]=f,Ze[c++]=1-u)}return l}within(e,r,n){let i=[];return this.withinInto(e,r,n,i),i}withinInto(e,r,n,i){if(!this._finished)throw new Error("Data not yet indexed - call index.finish().");let{ids:s,coords:o,nodeSize:a}=this;Ze[0]=0,Ze[1]=s.length-1,Ze[2]=0;let c=3,l=0,u=n*n;for(;c>0;){let f=Ze[--c],h=Ze[--c],d=Ze[--c];if(h-d<=a){for(let b=d;b<=h;b++)Nx(o[2*b],o[2*b+1],e,r)<=u&&(i[l++]=s[b]);continue}let p=d+h>>1,m=o[2*p],g=o[2*p+1];Nx(m,g,e,r)<=u&&(i[l++]=s[p]),(f===0?e-n<=m:r-n<=g)&&(Ze[c++]=d,Ze[c++]=p-1,Ze[c++]=1-f),(f===0?e+n>=m:r+n>=g)&&(Ze[c++]=p+1,Ze[c++]=h,Ze[c++]=1-f)}return l}};function fg(t,e,r,n,i,s){if(i-n<=r)return;let o=n+i>>1;Dx(t,e,o,n,i,s),fg(t,e,r,n,o-1,1-s),fg(t,e,r,o+1,i,1-s)}function Dx(t,e,r,n,i,s){for(;i>n;){if(i-n>600){let l=i-n+1,u=r-n+1,f=Math.log(l),h=.5*Math.exp(2*f/3),d=.5*Math.sqrt(f*h*(l-h)/l)*(u-l/2<0?-1:1),p=Math.max(n,Math.floor(r-u*h/l+d)),m=Math.min(i,Math.floor(r+(l-u)*h/l+d));Dx(t,e,r,p,m,s)}let o=e[2*r+s],a=n,c=i;for(Jc(t,e,n,r),e[2*i+s]>o&&Jc(t,e,n,i);a<c;){for(Jc(t,e,a,c),a++,c--;e[2*a+s]<o;)a++;for(;e[2*c+s]>o;)c--}e[2*n+s]===o?Jc(t,e,n,c):(c++,Jc(t,e,c,i)),c<=r&&(n=c+1),r<=c&&(i=c-1)}}function Jc(t,e,r,n){ug(t,r,n),ug(e,2*r,2*n),ug(e,2*r+1,2*n+1)}function ug(t,e,r){let n=t[e];t[e]=t[r],t[r]=n}function Nx(t,e,r,n){let i=t-r,s=e-n;return i*i+s*s}var y3={minZoom:0,maxZoom:16,minPoints:2,radius:40,extent:512,nodeSize:64,log:!1,generateId:!1,reduce:null,map:t=>t},fh=1073741824,b3=1/fh,er=t=>(t-.5)*fh,uh=t=>t*b3+.5,ri=2,As=3,el=4,ni=5,pg=6,tl=class{constructor(e){let r=this.options=Object.assign(Object.create(y3),e);r.maxZoom=Math.min(r.maxZoom,30),r.minZoom=Math.min(r.minZoom,r.maxZoom),this.trees=new Array(r.maxZoom+1),this.stride=r.reduce?7:6,this.clusterProps=[]}load(e){let{log:r,minZoom:n,maxZoom:i}=this.options;r&&console.time("total time");let s=i+1,o=`z${s}: ${e.length} points`;r&&console.time(o);let a=this.stride,c=e.length;for(let v of e){let y=v.geometry;y&&y.type==="MultiPoint"&&(c+=y.coordinates.length-1)}this.numPoints=c;let l=this.props=new Array(c),u=this.coords=new Float64Array(c*2),f=null,h=new Int32Array(c*a),d=0,p=0;for(let v of e){let y=v.geometry;if(!y){p++;continue}let x=y.coordinates,_=y.type==="MultiPoint";for(let w=0,E=_?x.length:1;w<E;w++,p++){let[L,R]=_?x[w]:x,N=hg(L),P=dg(R);u[2*p]=N,u[2*p+1]=P,h[d]=er(N),h[d+1]=er(P),h[d+ri]=s,h[d+As]=p,h[d+el]=-1,h[d+ni]=1,l[p]=v.properties,v.id!==void 0&&(f||(f=new Array(c)),f[p]=v.id),d+=a}}this.ids=f;let m=d===h.length?h:h.subarray(0,d),g=d/a;this.trees[i+1]=this._createTree(m,g),r&&console.timeEnd(o);let b=null;for(let v=i;v>=n;v--){let y=performance.now(),x=b||new Int32Array(g*a);b=null;let _=this._cluster(m,g,v,x);_===g?(this.trees[v]=this.trees[v+1],b=x):(this.trees[v]=this._createTree(x,_),m=x,g=_),r&&console.log(`z${v}: ${this.trees[v].numItems} clusters in ${(performance.now()-y).toFixed(2)}ms`)}return r&&console.timeEnd("total time"),this}getClusters(e,r){let n=((e[0]+180)%360+360)%360-180,i=Math.max(-90,Math.min(90,e[1])),s=e[2]===180?180:((e[2]+180)%360+360)%360-180,o=Math.max(-90,Math.min(90,e[3]));if(e[2]-e[0]>=360)n=-180,s=180;else if(n>s){let f=this.getClusters([n,i,180,o],r),h=this.getClusters([-180,i,s,o],r);return f.concat(h)}let a=this.trees[this._limitZoom(r)],c=a.range(er(hg(n)),er(dg(o)),er(hg(s)),er(dg(i))),l=a.data,u=[];for(let f of c)u.push(this._featureJSON(l,this.stride*f));return u}getChildren(e){let r=this._getOriginId(e),n=this._getOriginZoom(e),i="No cluster with the specified id.",s=this.trees[n];if(!s)throw new Error(i);let o=s.data;if(r>=s.numItems)throw new Error(i);let a=this.options.radius/(this.options.extent*Math.pow(2,n-1)),c=o[r*this.stride],l=o[r*this.stride+1],u=s.within(c,l,a*fh),f=[];for(let h of u){let d=h*this.stride;o[d+el]===e&&f.push(this._featureJSON(o,d))}if(f.length===0)throw new Error(i);return f}getLeaves(e,r,n){r=r||10,n=n||0;let i=[];return this._appendLeaves(i,e,r,n,0),i}getTile(e,r,n){return this._getTile(e,r,n,!1)}getTileRaw(e,r,n){return this._getTile(e,r,n,!0)}_getTile(e,r,n,i){let s=this.trees[this._limitZoom(e)],o=Math.pow(2,e),{extent:a,radius:c}=this.options,l=c/a,u=er((n-l)/o),f=er((n+1+l)/o),h={features:[]};return this._addTileFeatures(s.range(er((r-l)/o),u,er((r+1+l)/o),f),s.data,r,n,o,h,i),r===0&&this._addTileFeatures(s.range(er(1-l/o),u,er(1),f),s.data,o,n,o,h,i),r===o-1&&this._addTileFeatures(s.range(er(0),u,er(l/o),f),s.data,-1,n,o,h,i),h.features.length?h:null}getClusterExpansionZoom(e){let r=this._getOriginZoom(e)-1;for(;r<=this.options.maxZoom;){let n=this.getChildren(e);if(r++,n.length!==1)break;e=n[0].properties.cluster_id}return r}_appendLeaves(e,r,n,i,s){let o=this.getChildren(r);for(let a of o){let c=a.properties;if(c&&c.cluster?s+c.point_count<=i?s+=c.point_count:s=this._appendLeaves(e,c.cluster_id,n,i,s):s<i?s++:e.push(a),e.length===n)break}return s}_createTree(e,r){let n=new Qc(r,this.options.nodeSize,Int32Array),i=this.stride;for(let s=0;s<r;s++)n.add(e[s*i],e[s*i+1]);return n.finish(),n.data=e,n}_addTileFeatures(e,r,n,i,s,o,a){for(let c of e){let l=c*this.stride,u=r[l+ni]>1,f,h,d;if(u)f=Px(r,l,this.clusterProps),h=uh(r[l]),d=uh(r[l+1]);else{let y=r[l+As];f=this.props[y],h=this.coords[2*y],d=this.coords[2*y+1]}let p=Math.round(this.options.extent*(h*s-n)),m=Math.round(this.options.extent*(d*s-i)),g=a?{type:4,x:p,y:m,tags:f}:{type:1,geometry:[[p,m]],tags:f},b=r[l+As],v=u||this.options.generateId?b:this.ids?this.ids[b]:void 0;v!==void 0&&(g.id=v),o.features.push(g)}}_limitZoom(e){return Math.max(this.options.minZoom,Math.min(Math.floor(+e),this.options.maxZoom+1))}_cluster(e,r,n,i){let{radius:s,extent:o,reduce:a,minPoints:c,maxZoom:l}=this.options,u=s/(o*(1<<n))*fh,f=l+1,h=this.trees[n+1],d=this.stride,p=r*d,m=new Uint32Array(r),g=0;for(let b=0;b<p;b+=d){if(e[b+ri]<=n)continue;e[b+ri]=n;let v=e[b],y=e[b+1],x=h.withinInto(v,y,u,m),_=e[b+ni],w=_;for(let E=0;E<x;E++){let L=m[E]*d;e[L+ri]>n&&(w+=e[L+ni])}if(w>_&&w>=c){let E=v*_,L=y*_,R,N=-1,P=((b/d|0)<<5)+(n+1)+this.numPoints;for(let F=0;F<x;F++){let k=m[F]*d;if(e[k+ri]<=n)continue;e[k+ri]=n;let U=e[k+ni];E+=e[k]*U,L+=e[k+1]*U,e[k+el]=P,a&&(R||(R=this._map(e,b,!0),N=this.clusterProps.length,this.clusterProps.push(R)),a(R,this._map(e,k)))}e[b+el]=P,i[g]=E/w,i[g+1]=L/w,i[g+ri]=f,i[g+As]=P,i[g+el]=-1,i[g+ni]=w,a&&(i[g+pg]=N),g+=d}else{for(let E=0;E<d;E++)i[g+E]=e[b+E];if(g+=d,w>1)for(let E=0;E<x;E++){let L=m[E]*d;if(!(e[L+ri]<=n)){e[L+ri]=n;for(let R=0;R<d;R++)i[g+R]=e[L+R];g+=d}}}}return g/d}_getOriginId(e){return e-this.numPoints>>5}_getOriginZoom(e){return(e-this.numPoints)%32}_featureJSON(e,r){let n=e[r+As],i=e[r+ni]>1,s=i?n:this.ids?this.ids[n]:void 0,o=i?Px(e,r,this.clusterProps):this.props[n],a=i?[Ox(uh(e[r])),Ux(uh(e[r+1]))]:[Ox(this.coords[2*n]),Ux(this.coords[2*n+1])],c={type:"Feature",properties:o,geometry:{type:"Point",coordinates:a}};return s!==void 0&&(c.id=s),c}_map(e,r,n){if(e[r+ni]>1){let o=this.clusterProps[e[r+pg]];return n?Object.assign({},o):o}let i=this.props[e[r+As]],s=this.options.map(i);return n&&s===i?Object.assign({},s):s}};function Px(t,e,r){let n=t[e+ni],i=n>=1e4?`${Math.round(n/1e3)}k`:n>=1e3?`${Math.round(n/100)/10}k`:n,s=t[e+pg],o=s===-1?{}:Object.assign({},r[s]);return Object.assign(o,{cluster:!0,cluster_id:t[e+As],point_count:n,point_count_abbreviated:i})}function hg(t){return t/360+.5}function dg(t){let e=Math.sin(t*Math.PI/180),r=.5-.25*Math.log((1+e)/(1-e))/Math.PI;return r<0?0:r>1?1:r}function Ox(t){return(t-.5)*360}function Ux(t){let e=(180-t*360)*Math.PI/180;return 360*Math.atan(Math.exp(e))/Math.PI-90}var mg=new Float64Array(256);for(let t=0;t<256;t++){let e=.5-Math.pow(t/255,.45454545454545453);mg[t]=e*Math.abs(e)}mg[255]=-1e20;var rl=class{constructor({fontSize:e=24,buffer:r=3,radius:n=8,cutoff:i=.25,fontFamily:s="sans-serif",fontWeight:o="normal",fontStyle:a="normal",lang:c=null}={}){r=this.buffer=Math.round(r),this.radius=n,this.cutoff=i,this.lang=c;let l=this.size=Math.ceil(e)+r*4,u=this._createCanvas(l),f=this.ctx=u.getContext("2d",{willReadFrequently:!0});f.font=`${a} ${o} ${e}px ${s}`,f.textBaseline="alphabetic",f.textAlign="left",f.fillStyle="black",c&&(f.lang=c);let d=(this.maxGlyphDim=l-r)+2*r;this.gridOuter=new Float64Array(d*d),this.gridInner=new Float64Array(d*d),this.f=new Float64Array(d),this.z=new Float64Array(d+1),this.v=new Uint16Array(d)}_createCanvas(e){if(typeof OffscreenCanvas<"u")return new OffscreenCanvas(e,e);let r=document.createElement("canvas");return r.width=r.height=e,r}draw(e){let{width:r,actualBoundingBoxAscent:n,actualBoundingBoxDescent:i,actualBoundingBoxLeft:s,actualBoundingBoxRight:o}=this.ctx.measureText(e),a=Math.ceil(n),c=Math.floor(-s),l=Math.max(0,Math.min(this.maxGlyphDim,Math.ceil(o)-c)),u=Math.max(0,Math.min(this.maxGlyphDim,a+Math.ceil(i))),f=l+2*this.buffer,h=u+2*this.buffer,d=f*h,p=new Uint8ClampedArray(d),m={data:p,width:f,height:h,glyphWidth:l,glyphHeight:u,glyphTop:a,glyphLeft:c,glyphAdvance:r};if(l===0||u===0)return m;let{ctx:g,buffer:b,gridInner:v,gridOuter:y}=this;g.clearRect(b,b,l,u),g.fillText(e,b-c,b+a);let x=g.getImageData(b,b,l,u);y.fill(1e20,0,d),v.fill(0,0,d);let _=3;for(let R=0;R<u;R++){let N=(R+b)*f+b;for(let P=0;P<l;P++,_+=4,N++){let F=x.data[_];if(F===0)continue;let k=mg[F];y[N]=Math.max(0,k),v[N]=Math.max(0,-k)}}Vx(y,0,0,f,h,f,this.f,this.v,this.z,b);let w=Math.min(b,1);Vx(v,b-w,b-w,l+2*w,u+2*w,f,this.f,this.v,this.z);let E=255/this.radius,L=255*(1-this.cutoff);for(let R=0;R<d;R++){let N=Math.sqrt(y[R])-Math.sqrt(v[R]);p[R]=L-E*N}return m}};function Vx(t,e,r,n,i,s,o,a,c,l=0){for(let u=e+l;u<e+n-l;u++)kx(t,r*s+u,s,i,o,a,c);for(let u=r;u<r+i;u++)kx(t,u*s+e,1,n,o,a,c)}function kx(t,e,r,n,i,s,o){s[0]=0,o[0]=-1e20,o[1]=1e20,i[0]=t[e];for(let a=1,c=0;a<n;a++){let l=i[a]=t[e+a*r],u=a*a,f;do{let h=s[c];f=(l-i[h]+u-h*h)/(a-h)/2}while(f<=o[c]&&--c>-1);c++,s[c]=a,o[c]=f,o[c+1]=1e20}for(let a=0,c=0;a<n;a++){for(;o[c+1]<a;)c++;let l=s[c],u=a-l;t[e+a*r]=i[l]+u*u}}var Ts=class extends xe{windingPath;instanceMirrored=!1;sharedWinding=!1;skeletonWinding=!1;windingBatchBounds;mirrored=!1;baseline;reflectedParameters;get usesSkin(){return!!this.props.defines.HAS_SKIN}draw(e,r){return this.updateWinding(),super.draw(e,r)}drawIndirect(e,r,n=0,i){return this.updateWinding(),super.drawIndirect(e,r,n,i)}_getDrawParameters(){return this.mirrored?((this.baseline!==this.parameters||!this.reflectedParameters)&&(this.baseline=this.parameters,this.reflectedParameters={...this.parameters,frontFace:this.parameters.frontFace==="cw"?"ccw":"cw"}),this.reflectedParameters):this.parameters}updateWinding(){if(!this.windingPath)return;let e=this.instanceMirrored,r=this.skeletonWinding||this.userData.gltfAnimatedCrowd?void 0:this.shaderInputs.getUniformValues().pbrProjection?.modelMatrix;if(r&&typeof r=="object"&&"length"in r&&r.length===16){let n=new z(r).determinant()<0;e=e!==n}else if(!this.sharedWinding)for(let n of this.windingPath)n.matrix.determinant()<0&&(e=!e);this.mirrored!==e&&(this.mirrored=e,this.device.type!=="webgl"&&this._setPipelineNeedsUpdate("front face"))}};function Gx(t){let e=new io,n=t.extensions?.KHR_xmp_json_ld?.packets||[],i=[["asset",[t.asset]],["scene",t.scenes||[]],["node",t.nodes||[]],["mesh",t.meshes||[]],["material",t.materials||[]],["image",t.images||[]],["animation",t.animations||[]]];for(let[s,o]of i)o.forEach((a,c)=>{let l=a?.extensions?.KHR_xmp_json_ld;if(!l)return;let u=l.packet;if(!Number.isInteger(u)||u<0||u>=n.length)throw new Error(`glTF: invalid XMP packet index ${u}`);let f=n[u];if(!f||typeof f!="object"||Array.isArray(f))throw new Error(`glTF: invalid XMP packet ${u}`);e.set(s,c,f)});return e}var gg="KHR_physics_rigid_bodies";function zo(t){if(!t||typeof t!="object"||Array.isArray(t))throw new Error("Expected joint object");return t}function hh(t,e){for(let r of Object.keys(t))if(!e.includes(r)&&!["extras","name"].includes(r))throw new Error(`Unsupported joint field: ${r}`)}function Pr(t){if(t!==void 0){if(typeof t!="number"||!Number.isFinite(t))throw new Error("Expected joint number");return t}}function dh(t){if(t===void 0)return[];if(!Array.isArray(t))throw new Error("Expected joint list");return t}function zx(t,e){let r=t.nodes??[],n=zo(t.extensions?.[gg]??{}),i=dh(n.physicsJoints),s=[],o=[];for(let a of e.keys()){let c=r[a].extensions?.[gg],l=c===void 0?void 0:zo(c).joint;if(l!==void 0)try{let u=zo(l);hh(u,["joint","connectedNode","enableCollision"]);let f=Pr(u.joint),h=Pr(u.connectedNode);if(f===void 0||!Number.isInteger(f)||!i[f]||h===void 0)throw new Error("Invalid joint reference");if(u.enableCollision!==void 0&&typeof u.enableCollision!="boolean")throw new Error("Invalid connected collision flag");let d=zo(i[f]);hh(d,["limits","drives"]);let p=e.get(a),m=e.get(h);if(!p||!m)throw new Error("Joint attachment must be in the selected scene");let g=[],b=[];for(let v of dh(d.limits)){let y=zo(v);if(hh(y,["linearAxes","angularAxes","min","max","stiffness","damping"]),y.linearAxes===void 0==(y.angularAxes===void 0))throw new Error("A limit needs exactly one axis kind");let x=dh(y.linearAxes??y.angularAxes).map(_=>{if(typeof _!="number")throw new Error("Invalid limit axis");return _});g.push({axes:x,angular:y.angularAxes!==void 0,minimum:Pr(y.min),maximum:Pr(y.max),stiffness:Pr(y.stiffness),damping:Pr(y.damping)})}for(let v of dh(d.drives)){let y=zo(v);if(hh(y,["type","mode","axis","maxForce","positionTarget","velocityTarget","stiffness","damping"]),!["linear","angular"].includes(String(y.type))||y.mode!=="force"&&y.mode!=="acceleration")throw new Error("Invalid drive type");if(y.positionTarget===void 0!=(y.stiffness===void 0)||y.velocityTarget===void 0!=(y.damping===void 0))throw new Error("Drive targets require matching response coefficients");let x=Pr(y.axis);if(x===void 0)throw new Error("Missing drive axis");b.push({angular:y.type==="angular",axis:x,mode:y.mode==="acceleration"?"acceleration":"force",maximumForce:Pr(y.maxForce),positionTarget:Pr(y.positionTarget),velocityTarget:Pr(y.velocityTarget),stiffness:Pr(y.stiffness),damping:Pr(y.damping)})}s.push({nodeIndex:a,connectedNodeIndex:h,jointIndex:f,joint:{id:r[a].name??`node-${a}`,first:p,second:m,limits:g,drives:b,collideConnected:u.enableCollision===!0}})}catch(u){o.push({code:"unsupported-or-invalid-joint",path:`/nodes/${a}/extensions/${gg}/joint`,message:u instanceof Error?u.message:String(u)})}}return{declarations:s,issues:o}}var jo=3,ii=class{device;modules;_materialBindingNames;_materialModuleNames;constructor(e,r={}){this.device=e,this.modules=r.modules||[];let n=new Dn(Object.fromEntries(this.modules.map(i=>[i.name,i])));this._materialBindingNames=v3(n),this._materialModuleNames=_3(n)}createMaterial(e={}){return new ph(this.device,{...e,factory:this})}getBindingNames(){return Array.from(this._materialBindingNames)}ownsBinding(e){if(this._materialBindingNames.has(e))return!0;let r=yg(e);return r?this._materialModuleNames.has(r):!1}ownsModule(e){return this._materialModuleNames.has(e)}getBindingsByGroup(e){return Object.keys(e).length>0?{[jo]:e}:{}}};function yg(t){return t.endsWith("Uniforms")?t.slice(0,-8):null}function v3(t){let e=new Set;for(let r of Object.values(t.modules))for(let n of r.bindingLayout||[])n.group===jo&&e.add(n.name);return e}function _3(t){let e=new Set;for(let r of Object.values(t.modules))r.name&&r.bindingLayout?.some(n=>n.group===jo&&n.name===r.name)&&e.add(r.name);return e}var ph=class extends He{id;metadata={};device;factory;shaderInputs;bindings={};_uniformStore;_bindGroupCacheToken={};_dynamicResourceGenerations={};constructor(e,r={}){super(),this.id=r.id||hi("material"),this.device=e,this.factory=r.factory||new ii(e,{modules:r.modules||r.shaderInputs?.getModules()||[]});let n=Object.fromEntries((r.shaderInputs?.getModules()||this.factory.modules).map(i=>[i.name,i]));this.shaderInputs=r.shaderInputs||new Dn(n),this._uniformStore=new Fs(this.device,this.shaderInputs.modules,{owner:this});for(let[i,s]of Object.entries(this.shaderInputs.modules))if(this.ownsModule(i)&&Ca(s)){let o=this._uniformStore.getManagedUniformBuffer(i);this.bindings[`${i}Uniforms`]=o}this.updateShaderInputs(),r.bindings&&this._replaceOwnedBindings(r.bindings)}clone(e={}){let r=this.factory.createMaterial({id:e.id,shaderInputs:e.shaderInputs,bindings:{...this.getResourceBindings(),...e.bindings}});return e.shaderInputs||r.setProps(this.shaderInputs.getUniformValues()),e.moduleProps&&r.setProps(e.moduleProps),r.metadata={...this.metadata},r.updateShaderInputs(),r}ownsBinding(e){return this.factory.ownsBinding(e)}ownsModule(e){return this.factory.ownsModule(e)}setProps(e){this.shaderInputs.setProps(e)}updateShaderInputs(e){this._uniformStore.setUniforms(this.shaderInputs.getUniformValues(),e),this._setOwnedBindings(this.shaderInputs.getBindingValues())&&(this._bindGroupCacheToken={})}getResourceBindings(){let e={};for(let[r,n]of Object.entries(this.bindings))yg(r)||(e[r]=n);return e}getBindings(e={bindings:[]}){this._syncDynamicResourceGenerations();let r={},n=r;for(let[i,s]of Object.entries(this.bindings))if(Gr(s)){let o=Fa(e,i,{fallbackGroup:jo}),a=o?s.resolveTextureBinding(o):null;a&&(n[i]=a)}else s instanceof at?n[i]=s.buffer:Nn(s)?n[i]=La(s):n[i]=s;return this._syncDynamicResourceGenerations(),r}getBindingsByGroup(e={bindings:[]}){return this.factory.getBindingsByGroup(this.getBindings(e))}getBindGroupCacheKey(e){return this._syncDynamicResourceGenerations(),e===jo?this._bindGroupCacheToken:null}getBindingsUpdateTimestamp(){let e=0;for(let r of Object.values(this.bindings))r instanceof Ui?e=Math.max(e,r.texture.updateTimestamp):r instanceof le||r instanceof Re||r instanceof Jo||r instanceof at?e=Math.max(e,r.updateTimestamp):Gr(r)?e=r.isReady?Math.max(e,r.updateTimestamp):1/0:Nn(r)&&(e=Math.max(e,(r.buffer instanceof at,r.buffer.updateTimestamp)));return e}_replaceOwnedBindings(e){this._setOwnedBindings(e)&&(this._bindGroupCacheToken={})}_setOwnedBindings(e){let r=!1;for(let[n,i]of Object.entries(e))i!==void 0&&this.ownsBinding(n)&&this.bindings[n]!==i&&(this.bindings[n]=i,r=!0);return r}_syncDynamicResourceGenerations(){let e={},r=!1;for(let[n,i]of Object.entries(this.bindings)){let s=x3(i);s!==null&&(e[n]=s,this._dynamicResourceGenerations[n]!==s&&(r=!0))}Object.keys(e).length!==Object.keys(this._dynamicResourceGenerations).length&&(r=!0),this._dynamicResourceGenerations=e,r&&(this._bindGroupCacheToken={})}};function x3(t){return Gr(t)?t.generation:Cp(t)?.generation??null}function jx(t){return{scenes:t.scenes,bindings:S3(t)}}function S3(t){let{gltf:e,gltfNodeIndexToNodeMap:r}=t,n=[],i=e.skins||[],s=new Set;for(let o of t.scenes)o.preorderTraversal(a=>{a instanceof Ee&&s.add(a)});for(let[o,a]of e.nodes.entries()){let c=a.skin;if(c===void 0||!a.mesh)continue;let l=bg(e,c),u=i[l],f=r.get(o);if(!u||!f||!s.has(f))continue;let h=u.joints.flatMap(_=>{let w=r.get(_);return w?[w]:[]});if(h.length!==u.joints.length)continue;let d=a.mesh,p=f.userData.gltfMesh,m=p instanceof Ee?p:f.children.find(_=>_ instanceof Ee&&_.id===(d.name||d.id));if(!(m instanceof Ee))continue;let g=[];m.preorderTraversal(_=>{_ instanceof ot&&g.push(_)});let b=u.inverseBindMatrices?.value,v=new Float32Array(h.length*16),y=g.some(_=>_.userData.gltfLargeSkinPalette===!0)&&(t.device.type==="webgpu"||h.length>lr),x;y&&(x=wu(t.device,f.id,v)),n.push({node:f,joints:h,...b instanceof Float32Array?{inverseBindMatrices:b}:{},jointMatrices:v,...x?{skinJointMatrices:x}:{},models:g})}return n}function bg(t,e){return typeof e=="number"?e:(t.skins||[]).findIndex(r=>{if(r===e||e.id&&r.id===e.id)return!0;if(r.joints.length!==e.joints?.length||!r.joints.every((n,i)=>n===e.joints?.[i]))return!1;if(typeof e.inverseBindMatrices=="number"){let n=t.accessors[e.inverseBindMatrices];return!r.inverseBindMatrices||r.inverseBindMatrices===n}return!0})}var w3=`
struct VertexInputs {
  @location(0) positions: vec3f,
#ifdef HAS_NORMALS
  @location(1) normals: vec3f,
#endif
#ifdef HAS_TANGENTS
  @location(2) TANGENT: vec4f,
#endif
#ifdef HAS_UV
  @location(3) texCoords: vec2f,
#endif
#ifdef HAS_UV_1
  @location(4) texCoords1: vec2f,
#endif
#ifdef HAS_SKIN
  @location(5) JOINTS_0: vec4u,
  @location(6) WEIGHTS_0: vec4f,
#endif
#ifdef HAS_SKIN_1
  @location(7) JOINTS_1: vec4u,
  @location(8) WEIGHTS_1: vec4f,
#endif
#ifdef HAS_GLTF_INSTANCING
  @location(9) instanceModelMatrixCol0: vec4f,
  @location(10) instanceModelMatrixCol1: vec4f,
  @location(11) instanceModelMatrixCol2: vec4f,
  @location(12) instanceModelMatrixCol3: vec4f,
  @builtin(instance_index) instanceIndex: u32,
#else
#ifdef HAS_INSTANCED_MORPH
  @builtin(instance_index) instanceIndex: u32,
#endif
#endif
#ifdef HAS_GPU_CROWD_ANIMATION
  @location(13) instanceAnimationFrames: vec4f,
  @location(14) instanceAnimationBlend: vec4f,
#endif
#ifdef HAS_INSTANCED_MORPH
  @builtin(vertex_index) vertexIndex: u32,
#endif
};

struct FragmentInputs {
  @builtin(position) position: vec4f,
  @location(0) pbrPosition: vec3f,
  @location(1) pbrUV0: vec2f,
  @location(2) pbrUV1: vec2f,
  @location(3) pbrNormal: vec3f,
#ifdef HAS_TANGENTS
  @location(4) pbrTangent: vec4f,
#endif
};

@vertex
fn vertexMain(inputs: VertexInputs) -> FragmentInputs {
  var outputs: FragmentInputs;
  var position = vec4f(inputs.positions, 1.0);
  var normal = vec3f(0.0, 0.0, 1.0);
  var tangent = vec4f(1.0, 0.0, 0.0, 1.0);
  var uv0 = vec2f(0.0, 0.0);
  var uv1 = vec2f(0.0, 0.0);

#ifdef HAS_NORMALS
  normal = inputs.normals;
#endif
#ifdef HAS_UV
  uv0 = inputs.texCoords;
#endif
#ifdef HAS_UV_1
  uv1 = inputs.texCoords1;
#endif
#ifdef HAS_TANGENTS
  tangent = inputs.TANGENT;
#endif

#ifdef HAS_INSTANCED_MORPH
  var animationFrames = vec4f(0.0);
  var animationBlend = vec4f(0.0);
#ifdef HAS_GPU_CROWD_ANIMATION
  animationFrames = inputs.instanceAnimationFrames;
  animationBlend = inputs.instanceAnimationBlend;
#endif
  position = vec4f(
    position.xyz + getGPUCrowdMorphDelta(
      inputs.instanceIndex,
      inputs.vertexIndex,
      0u,
      u32(CROWD_MORPH_VERTEX_COUNT),
      u32(CROWD_MORPH_TARGET_COUNT),
      u32(CROWD_ANIMATION_JOINT_COUNT),
      animationFrames,
      animationBlend,
      u32(CROWD_ANIMATION_FRAME_STRIDE)
    ),
    1.0
  );
#ifdef HAS_NORMALS
  normal = normalize(normal + getGPUCrowdMorphDelta(
    inputs.instanceIndex,
    inputs.vertexIndex,
    1u,
    u32(CROWD_MORPH_VERTEX_COUNT),
    u32(CROWD_MORPH_TARGET_COUNT),
    u32(CROWD_ANIMATION_JOINT_COUNT),
    animationFrames,
    animationBlend,
    u32(CROWD_ANIMATION_FRAME_STRIDE)
  ));
#endif
#ifdef HAS_TANGENTS
  tangent = vec4f(normalize(tangent.xyz + getGPUCrowdMorphDelta(
    inputs.instanceIndex,
    inputs.vertexIndex,
    2u,
    u32(CROWD_MORPH_VERTEX_COUNT),
    u32(CROWD_MORPH_TARGET_COUNT),
    u32(CROWD_ANIMATION_JOINT_COUNT),
    animationFrames,
    animationBlend,
    u32(CROWD_ANIMATION_FRAME_STRIDE)
  )), tangent.w);
#endif
#endif

#ifdef HAS_SKIN
#ifdef HAS_GPU_CROWD_ANIMATION
  var skinMatrix = getGPUAnimatedSkinMatrix(
    inputs.WEIGHTS_0,
    inputs.JOINTS_0,
    inputs.instanceAnimationFrames,
    inputs.instanceAnimationBlend,
    u32(CROWD_ANIMATION_FRAME_STRIDE)
  );
#else
#ifdef HAS_INSTANCED_SKIN
  var skinMatrix = getInstancedSkinMatrix(
    inputs.WEIGHTS_0,
    inputs.JOINTS_0,
    inputs.instanceIndex,
    u32(CROWD_JOINTS_PER_INSTANCE)
  );
#else
  var skinMatrix = getSkinMatrix(inputs.WEIGHTS_0, inputs.JOINTS_0);
#endif
#endif
#ifdef HAS_SKIN_1
#ifdef HAS_GPU_CROWD_ANIMATION
  skinMatrix += getGPUAnimatedSkinMatrix(
    inputs.WEIGHTS_1,
    inputs.JOINTS_1,
    inputs.instanceAnimationFrames,
    inputs.instanceAnimationBlend,
    u32(CROWD_ANIMATION_FRAME_STRIDE)
  );
#else
#ifdef HAS_INSTANCED_SKIN
  skinMatrix += getInstancedSkinMatrix(
    inputs.WEIGHTS_1,
    inputs.JOINTS_1,
    inputs.instanceIndex,
    u32(CROWD_JOINTS_PER_INSTANCE)
  );
#else
  skinMatrix += getSkinMatrix(inputs.WEIGHTS_1, inputs.JOINTS_1);
#endif
#endif
#endif
  position = skinMatrix * position;
  normal = normalize((skinMatrix * vec4f(normal, 0.0)).xyz);
#ifdef HAS_TANGENTS
  tangent = vec4f(normalize((skinMatrix * vec4f(tangent.xyz, 0.0)).xyz), tangent.w);
#endif
#endif

#ifdef HAS_GLTF_INSTANCING
  var instanceMatrix = mat4x4f(
    inputs.instanceModelMatrixCol0,
    inputs.instanceModelMatrixCol1,
    inputs.instanceModelMatrixCol2,
    inputs.instanceModelMatrixCol3
  );
#ifdef HAS_GPU_CROWD_ANIMATION
  instanceMatrix *= sampleGPUAnimationMatrix(
    inputs.instanceAnimationFrames,
    inputs.instanceAnimationBlend,
    0u,
    u32(CROWD_ANIMATION_FRAME_STRIDE)
  );
#endif
  position = instanceMatrix * position;
  normal = normalize(normalTransform_direction(mat3x3f(
    instanceMatrix[0].xyz,
    instanceMatrix[1].xyz,
    instanceMatrix[2].xyz
  ), normal));
#ifdef HAS_TANGENTS
  tangent = vec4f(normalize((instanceMatrix * vec4f(tangent.xyz, 0.0)).xyz), tangent.w);
#endif
#endif

  var resolvedModelMatrix = pbrProjection.modelMatrix;
  var resolvedNormalMatrix = pbrProjection.normalMatrix;
#ifdef HAS_PUBLISHED_TRANSFORMS
  if(publishedTransforms.bodyIndex>=0){
    let bodyMatrix=publishedBodyMatrices[u32(publishedTransforms.bodyIndex)];
    resolvedModelMatrix=bodyMatrix*resolvedModelMatrix;
    resolvedNormalMatrix=bodyMatrix*resolvedNormalMatrix;
  }
#endif
  let worldPosition = resolvedModelMatrix * position;

#ifdef HAS_NORMALS
  normal = normalize((resolvedNormalMatrix * vec4f(normal, 0.0)).xyz);
#endif
#ifdef HAS_TANGENTS
  let worldTangent = normalize((resolvedModelMatrix * vec4f(tangent.xyz, 0.0)).xyz);
  outputs.pbrTangent = vec4f(worldTangent, tangent.w);
#endif

  outputs.position = pbrProjection.modelViewProjectionMatrix * position;
#ifdef HAS_PUBLISHED_TRANSFORMS
  if(publishedTransforms.bodyIndex>=0){outputs.position=publishedTransforms.viewProjection*worldPosition;}
#endif
  outputs.pbrPosition = worldPosition.xyz / worldPosition.w;
  outputs.pbrUV0 = uv0;
  outputs.pbrUV1 = uv1;
  outputs.pbrNormal = normal;
  return outputs;
}

@fragment
fn fragmentMain(inputs: FragmentInputs, @builtin(front_facing) frontFacing: bool) -> @location(0) vec4f {
  pbr_setFrontFacing(frontFacing);
  var tangentFrame = mat3x3f();
#ifdef HAS_TANGENTS
  let tangent = normalize(inputs.pbrTangent.xyz);
  let bitangent = normalize(cross(inputs.pbrNormal, tangent)) * inputs.pbrTangent.w;
  tangentFrame = mat3x3f(tangent, bitangent, inputs.pbrNormal);
#endif
  pbr_setSurfaceInputs(inputs.pbrPosition, inputs.pbrNormal, tangentFrame, inputs.pbrUV0, inputs.pbrUV1);
  return pbr_filterColorWithCamera(vec4f(1.0), pbrProjection.camera);
}
`,M3=`#version 300 es

  // in vec4 POSITION;
  in vec4 positions;

  #ifdef HAS_NORMALS
    // in vec4 NORMAL;
    in vec4 normals;
  #endif

  #ifdef HAS_TANGENTS
    in vec4 TANGENT;
  #endif

  #ifdef HAS_UV
    // in vec2 TEXCOORD_0;
    in vec2 texCoords;
  #endif

  #ifdef HAS_UV_1
    in vec2 texCoords1;
  #endif

  #ifdef HAS_SKIN
    in uvec4 JOINTS_0;
    in vec4 WEIGHTS_0;
  #endif

  #ifdef HAS_SKIN_1
    in uvec4 JOINTS_1;
    in vec4 WEIGHTS_1;
  #endif

  #ifdef HAS_GLTF_INSTANCING
    in vec4 instanceModelMatrixCol0;
    in vec4 instanceModelMatrixCol1;
    in vec4 instanceModelMatrixCol2;
    in vec4 instanceModelMatrixCol3;
  #endif

  #ifdef HAS_GPU_CROWD_ANIMATION
    in vec4 instanceAnimationFrames;
    in vec4 instanceAnimationBlend;
  #endif

  void main(void) {
    vec4 _NORMAL = vec4(0.);
    vec4 _TANGENT = vec4(0.);
    vec2 _TEXCOORD_0 = vec2(0.);
    vec2 _TEXCOORD_1 = vec2(0.);

    #ifdef HAS_NORMALS
      _NORMAL = normals;
    #endif

    #ifdef HAS_TANGENTS
      _TANGENT = TANGENT;
    #endif

    #ifdef HAS_UV
      _TEXCOORD_0 = texCoords;
    #endif

    #ifdef HAS_UV_1
      _TEXCOORD_1 = texCoords1;
    #endif

    vec4 pos = positions;

    #ifdef HAS_INSTANCED_MORPH
      vec4 animationFrames = vec4(0.0);
      vec4 animationBlend = vec4(0.0);
      #ifdef HAS_GPU_CROWD_ANIMATION
        animationFrames = instanceAnimationFrames;
        animationBlend = instanceAnimationBlend;
      #endif
      pos.xyz += getGPUCrowdMorphDelta(
        uint(gl_InstanceID),
        uint(gl_VertexID),
        0u,
        uint(CROWD_MORPH_TARGET_COUNT),
        uint(CROWD_ANIMATION_JOINT_COUNT),
        animationFrames,
        animationBlend
      );
      #ifdef HAS_NORMALS
        _NORMAL.xyz = normalize(_NORMAL.xyz + getGPUCrowdMorphDelta(
          uint(gl_InstanceID),
          uint(gl_VertexID),
          1u,
          uint(CROWD_MORPH_TARGET_COUNT),
          uint(CROWD_ANIMATION_JOINT_COUNT),
          animationFrames,
          animationBlend
        ));
      #endif
      #ifdef HAS_TANGENTS
        _TANGENT.xyz = normalize(_TANGENT.xyz + getGPUCrowdMorphDelta(
          uint(gl_InstanceID),
          uint(gl_VertexID),
          2u,
          uint(CROWD_MORPH_TARGET_COUNT),
          uint(CROWD_ANIMATION_JOINT_COUNT),
          animationFrames,
          animationBlend
        ));
      #endif
    #endif

    #ifdef HAS_SKIN
      #ifdef HAS_GPU_CROWD_ANIMATION
        mat4 skinMat = getGPUAnimatedSkinMatrix(
          WEIGHTS_0,
          JOINTS_0,
          instanceAnimationFrames,
          instanceAnimationBlend
        );
      #else
      #ifdef HAS_INSTANCED_SKIN
        mat4 skinMat = getInstancedSkinMatrix(
          WEIGHTS_0,
          JOINTS_0,
          uint(gl_InstanceID),
          uint(CROWD_JOINTS_PER_INSTANCE)
        );
      #else
      mat4 skinMat = getSkinMatrix(WEIGHTS_0, JOINTS_0);
      #endif
      #endif
      #ifdef HAS_SKIN_1
        #ifdef HAS_GPU_CROWD_ANIMATION
          skinMat += getGPUAnimatedSkinMatrix(
            WEIGHTS_1,
            JOINTS_1,
            instanceAnimationFrames,
            instanceAnimationBlend
          );
        #else
        #ifdef HAS_INSTANCED_SKIN
          skinMat += getInstancedSkinMatrix(
            WEIGHTS_1,
            JOINTS_1,
            uint(gl_InstanceID),
            uint(CROWD_JOINTS_PER_INSTANCE)
          );
        #else
          skinMat += getSkinMatrix(WEIGHTS_1, JOINTS_1);
        #endif
        #endif
      #endif
      pos = skinMat * pos;
      _NORMAL = skinMat * _NORMAL;
      _TANGENT = vec4((skinMat * vec4(_TANGENT.xyz, 0.)).xyz, _TANGENT.w);
    #endif

    #ifdef HAS_GLTF_INSTANCING
      mat4 instanceMatrix = mat4(
        instanceModelMatrixCol0,
        instanceModelMatrixCol1,
        instanceModelMatrixCol2,
        instanceModelMatrixCol3
      );
      #ifdef HAS_GPU_CROWD_ANIMATION
        instanceMatrix *= sampleGPUAnimationMatrix(
          instanceAnimationFrames,
          instanceAnimationBlend,
          0
        );
      #endif
      pos = instanceMatrix * pos;
      _NORMAL = vec4(normalize(transpose(inverse(mat3(instanceMatrix))) * _NORMAL.xyz), 0.0);
      _TANGENT = vec4(normalize(mat3(instanceMatrix) * _TANGENT.xyz), _TANGENT.w);
    #endif

    pbr_setPositionNormalTangentUV(pos, _NORMAL, _TANGENT, _TEXCOORD_0, _TEXCOORD_1);
    gl_Position = pbrProjection.modelViewProjectionMatrix * pos;
  }
`,I3=`#version 300 es
  out vec4 fragmentColor;

  void main(void) {
    vec3 pos = pbr_vPosition;
    fragmentColor = pbr_filterColor(vec4(1.0));
  }
`;function mh(t,e){let r=e.materialFactory||new ii(t,{modules:[qi]}),n={...e.parsedPPBRMaterial.uniforms};delete n.camera,delete n.environmentIntensity,delete n.environmentRotation,delete n.environmentMipCount;let i=Object.fromEntries(Object.entries({...n,...e.parsedPPBRMaterial.bindings}).filter(([o,a])=>r.ownsBinding(o)&&T3(a))),s=r.createMaterial({id:e.id,bindings:i});return e.resourceOwner&&s.transferOwnershipTo(e.resourceOwner),s.setProps({pbrMaterial:n}),s}var vg=class extends He{};function Hx(t,e){let r=new vg;try{return A3(t,e,r)}catch(n){throw r.destroy(),n}}function A3(t,e,r){let{id:n,geometry:i,parsedPPBRMaterial:s,vertexCount:o,modelOptions:a={},instanceMatrices:c,usesLargeSkinPalette:l=!1,morphTargets:u=[]}=e;if(e.publishedTransforms&&t.type!=="webgpu")throw new Error("Published transforms require WebGPU");let f=a.userData?.gltfAnimatedCrowd;if(f&&c)throw new Error("Nested glTF crowd instancing is unsupported");Y.info(4,"createGLTFModel defines: ",s.defines)();let h={depthWriteEnabled:!0,depthCompare:"less",depthFormat:"depth24plus",cullMode:"back"},d={},p=[],m=[],g=[],b=e.scenegraphGPUAnimation,v=b?.layout||f?.gpuAnimation,y=!!v,x=!!(c||f||b);if(x)for(let j=0;j<4;j++){let ce=new Float32Array((f?.capacity||c?.length||1)*4);c?.forEach((be,Se)=>{for(let De=0;De<4;De++)ce[Se*4+De]=be[j*4+De]}),b&&(ce[j]=1);let he=`instanceModelMatrixCol${j}`,V=t.createBuffer({id:`${n||"gltf"}-${he}`,data:ce,usage:le.VERTEX|le.COPY_DST});d[he]=V,p.push({name:he,format:"float32x4",stepMode:"instance"}),r.adopt(V),m.push(V),g.push(ce)}let _=!!s.defines.HAS_SKIN,w=!!(l&&_&&!f&&!y),E=!!(f&&_&&!y),L,R;f&&E&&(R=new Float32Array(f.capacity*f.jointsPerInstance*16),L=t.type==="webgpu"?t.createBuffer({id:`${n||"gltf"}-crowd-joint-matrices`,byteLength:R.byteLength,usage:le.STORAGE|le.COPY_DST}):t.createTexture({id:`${n||"gltf"}-crowd-joint-matrices`,format:"rgba32float",width:f.jointsPerInstance*4,height:f.capacity,usage:Re.SAMPLE|Re.COPY_DST,sampler:{minFilter:"nearest",magFilter:"nearest",mipmapFilter:"nearest"}}),r.adopt(L));let N=u.length,P=Math.floor((i.attributes.POSITION?.value.length||0)/3),F,k,U;if(N>0&&P>0){let j=new Float32Array(N*3*P*4);for(let[ce,he]of u.entries())for(let[V,be]of["POSITION","NORMAL","TANGENT"].entries()){let Se=he[be];if(!Se)continue;let De=be==="TANGENT"&&Se.length===P*4?4:3;for(let ke=0;ke<P;ke++){let Ge=((ce*3+V)*P+ke)*4,je=ke*De;j[Ge]=Se[je]||0,j[Ge+1]=Se[je+1]||0,j[Ge+2]=Se[je+2]||0}}if(F=zl(t,`${n||"gltf"}-crowd-morph-targets`,j,P,N*3),r.adopt(F),!y){let ce=Math.ceil(N/4),he=f?.capacity||1;k=new Float32Array(he*ce*4),U=zl(t,`${n||"gltf"}-crowd-morph-weights`,k,ce,he),r.adopt(U)}}let I=_&&(b?.jointCount||f?.jointsPerInstance)||0,T=ha(I,N),C=v?new ga(t,v,I,N,f?.capacity||1,n):void 0,B=C?.animationFrames;C&&(Object.assign(d,C.attributes),p.push(...C.bufferLayout),r.adopt(C));let M=w3;for(let[j,ce]of[["CROWD_JOINTS_PER_INSTANCE",f?.jointsPerInstance||0],["CROWD_MORPH_VERTEX_COUNT",P],["CROWD_MORPH_TARGET_COUNT",N],["CROWD_ANIMATION_JOINT_COUNT",I],["CROWD_ANIMATION_FRAME_STRIDE",T]])M=M.replaceAll(`u32(${j})`,`u32(${ce})`);let A={id:n,source:M,vs:M3,fs:I3,geometry:e.gpuGeometry??i,...e.gpuGeometry?{sourceGeometry:i}:{},topology:i.topology,vertexCount:o,modules:[qi,uu,...C||F?[fu]:[],...e.publishedTransforms?[Iu]:[]],...a,...x?{attributes:{...a.attributes,...d},bufferLayout:[...a.bufferLayout||[],...p],instanceCount:b?1:c?.length||0,isInstanced:!0}:{},defines:{...s.defines,...e.publishedTransforms?{HAS_PUBLISHED_TRANSFORMS:!0}:{},...a.defines,...x?{HAS_GLTF_INSTANCING:!0}:{},...E?{HAS_INSTANCED_SKIN:!0,CROWD_JOINTS_PER_INSTANCE:f.jointsPerInstance}:{},...w?{HAS_LARGE_SKIN:!0}:{},...C?.defines,...F?{HAS_INSTANCED_MORPH:!0,CROWD_MORPH_TARGET_COUNT:N}:{},...C||F?{CROWD_ANIMATION_JOINT_COUNT:I}:{}},parameters:{...h,...s.parameters,...a.parameters}};x&&t.type==="webgpu"&&A.source===M&&!A.modules?.some(j=>j.name===Aa.name)&&(A.modules=[...A.modules??[],Aa]);let D=e.material||mh(t,{id:n?`${n}-material`:void 0,parsedPPBRMaterial:s,resourceOwner:e.resourceOwner});A.material=D;let W=r.adopt(new Ts(t,A)),Fe={...s.uniforms,...a.uniforms,...s.bindings,...a.bindings},ue=E3(W.shaderInputs.getModules(),D,Fe);W.shaderInputs.setProps(ue),e.publishedTransforms&&W.shaderInputs.setProps({publishedTransforms:{publishedBodyMatrices:e.publishedTransforms,bodyIndex:-1}}),L&&W.shaderInputs.setProps({skin:{jointMatrices:[],skinJointMatrices:L}}),(B||F||U)&&W.shaderInputs.setProps({gpuAnimation:{...C?.bindings,...F?{gpuMorphTargets:F}:{},...U?{gpuMorphWeights:U}:{}}});let ye=new ot({owner:e.nodeOwner,gpuAnimation:C,model:W,bounds:e.bounds,instanceMatrices:c});return ye.userData.gltfLargeSkinPalette=w,k&&U&&!f&&(ye.userData.morphWeightTransport={values:k,data:U,packedTargetCount:Math.ceil(N/4)}),f&&(ye.userData.gltfAnimatedCrowd={transformBuffers:m,transformColumns:g,skinJointMatrices:L,jointMatrices:R,jointsPerInstance:f.jointsPerInstance,morphTargetCount:N,morphTargetData:F,morphWeights:k,morphWeightData:U,animationFrames:B,animationFrameValues:C?.animationFrameValues,animationFrameStride:T,animationJointCount:I,animationParameters:C?.animationParameters,animationParameterBuffer:C?.animationParameterBuffer,animationBlend:C?.animationBlend,animationBlendBuffer:C?.animationBlendBuffer}),ye.takeOwnershipOf(W),ye.takeOwnershipOf(r),ye}function T3(t){return t instanceof le||t instanceof Xi||t instanceof qh||t instanceof Re||t instanceof Ui}function E3(t,e,r){let n=new Map;for(let s of t){for(let o of Object.keys(s.uniformTypes||{}))n.set(o,s.name);for(let o of s.bindingLayout||[])n.set(o.name,s.name)}let i={};for(let[s,o]of Object.entries(r)){if(o===void 0)continue;let a=n.get(s);!a||e.ownsModule(a)||(i[a]||={},i[a][s]=o)}return i}function $x(t,e){let r=e.extensions?.EXT_mesh_gpu_instancing?.attributes;if(!r||typeof r!="object")return null;let n={},i;for(let[o,a]of Object.entries(r)){let c=typeof a=="number"?t.accessors[a]:a;if(!c||!ArrayBuffer.isView(c.value))throw new Error(`Invalid glTF instance accessor for ${o}`);if(i!==void 0&&c.count!==i)throw new Error("glTF instance attributes must have matching accessor counts");i=c.count,n[o]={value:c.value,size:c.components||C3(c.type),count:c.count,normalized:!!c.normalized}}let s=[];for(let o=0;o<(i||0);o++){let a=_g(n.TRANSLATION,o,[0,0,0]),c=_g(n.ROTATION,o,[0,0,0,1]),l=_g(n.SCALE,o,[1,1,1]),u=Math.hypot(...c);if(u>0)for(let f=0;f<c.length;f++)c[f]/=u;s.push(new z().translate(a).multiplyRight(new z().fromQuaternion(c)).scale(l))}return{matrices:s,attributes:n}}function _g(t,e,r){if(!t)return[...r];let n=t.value;return r.map((i,s)=>{let o=n[e*t.size+s];return o===void 0?i:t.normalized?t.value instanceof Int8Array?Math.max(o/127,-1):t.value instanceof Int16Array?Math.max(o/32767,-1):t.value instanceof Uint8Array?o/255:t.value instanceof Uint16Array?o/65535:o:o})}function C3(t){switch(t){case"VEC2":return 2;case"VEC3":return 3;case"VEC4":return 4;default:return 1}}function xg(t,e){let{matrices:r,attributes:n}=t,i=r.length>0&&r[0].determinant()<0;if(r.every(c=>c.determinant()<0===i))return[t];let s=[],o=[[],[]],a=-1;for(let[c,l]of r.entries()){let u=+(l.determinant()<0);e?(u!==a&&s.push([]),s[s.length-1].push(c)):(o[u].length||s.push(o[u]),o[u].push(c)),a=u}return s.map(c=>({matrices:c.map(l=>r[l]),sourceIndices:c,attributes:Object.fromEntries(Object.entries(n).map(([l,u])=>{let f=u.value,h=f.slice(0,c.length*u.size);for(let[d,p]of c.entries())h.set(f.subarray(p*u.size,(p+1)*u.size),d*u.size);return[l,{...u,count:c.length,value:h}]}))}))}var Sg=[ut("baseColor","pbr_baseColorSampler","baseColorTexture",["pbrMetallicRoughness","baseColorTexture"]),ut("metallicRoughness","pbr_metallicRoughnessSampler","metallicRoughnessTexture",["pbrMetallicRoughness","metallicRoughnessTexture"]),ut("normal","pbr_normalSampler","normalTexture",["normalTexture"]),ut("occlusion","pbr_occlusionSampler","occlusionTexture",["occlusionTexture"]),ut("emissive","pbr_emissiveSampler","emissiveTexture",["emissiveTexture"]),ut("specularColor","pbr_specularColorSampler","KHR_materials_specular.specularColorTexture",["extensions","KHR_materials_specular","specularColorTexture"]),ut("specularIntensity","pbr_specularIntensitySampler","KHR_materials_specular.specularTexture",["extensions","KHR_materials_specular","specularTexture"]),ut("transmission","pbr_transmissionSampler","KHR_materials_transmission.transmissionTexture",["extensions","KHR_materials_transmission","transmissionTexture"]),ut("thickness","pbr_thicknessSampler","KHR_materials_volume.thicknessTexture",["extensions","KHR_materials_volume","thicknessTexture"]),ut("clearcoat","pbr_clearcoatSampler","KHR_materials_clearcoat.clearcoatTexture",["extensions","KHR_materials_clearcoat","clearcoatTexture"]),ut("clearcoatRoughness","pbr_clearcoatRoughnessSampler","KHR_materials_clearcoat.clearcoatRoughnessTexture",["extensions","KHR_materials_clearcoat","clearcoatRoughnessTexture"]),ut("clearcoatNormal","pbr_clearcoatNormalSampler","KHR_materials_clearcoat.clearcoatNormalTexture",["extensions","KHR_materials_clearcoat","clearcoatNormalTexture"]),ut("sheenColor","pbr_sheenColorSampler","KHR_materials_sheen.sheenColorTexture",["extensions","KHR_materials_sheen","sheenColorTexture"]),ut("sheenRoughness","pbr_sheenRoughnessSampler","KHR_materials_sheen.sheenRoughnessTexture",["extensions","KHR_materials_sheen","sheenRoughnessTexture"]),ut("iridescence","pbr_iridescenceSampler","KHR_materials_iridescence.iridescenceTexture",["extensions","KHR_materials_iridescence","iridescenceTexture"]),ut("iridescenceThickness","pbr_iridescenceThicknessSampler","KHR_materials_iridescence.iridescenceThicknessTexture",["extensions","KHR_materials_iridescence","iridescenceThicknessTexture"]),ut("anisotropy","pbr_anisotropySampler","KHR_materials_anisotropy.anisotropyTexture",["extensions","KHR_materials_anisotropy","anisotropyTexture"]),ut("bump","pbr_bumpSampler","EXT_materials_bump.bumpTexture",["extensions","EXT_materials_bump","bumpTexture"]),ut("diffuseTransmission","pbr_diffuseTransmissionSampler","KHR_materials_diffuse_transmission.diffuseTransmissionTexture",["extensions","KHR_materials_diffuse_transmission","diffuseTransmissionTexture"]),ut("diffuseTransmissionColor","pbr_diffuseTransmissionColorSampler","KHR_materials_diffuse_transmission.diffuseTransmissionColorTexture",["extensions","KHR_materials_diffuse_transmission","diffuseTransmissionColorTexture"]),ut("multiscatterColor","pbr_multiscatterColorSampler","KHR_materials_volume_scatter.multiscatterColorTexture",["extensions","KHR_materials_volume_scatter","multiscatterColorTexture"])],L3=new Map(Sg.map(t=>[t.slot,t]));function ut(t,e,r,n){return{slot:t,binding:e,displayName:r,pathSegments:n,colorSpace:t==="baseColor"||t==="emissive"||t==="specularColor"||t==="sheenColor"||t==="diffuseTransmissionColor"||t==="multiscatterColor"?"srgb":"linear",uvSetUniform:`${t}UVSet`,uvTransformUniform:`${t}UVTransform`}}function Wx(){return Sg}function nl(t){let e=L3.get(t);if(!e)throw new Error(`Unknown PBR texture transform slot ${t}`);return e}function Es(t){let e=t?.extensions?.KHR_texture_transform;return{offset:e?.offset?[e.offset[0],e.offset[1]]:[0,0],rotation:e?.rotation??0,scale:e?.scale?[e.scale[0],e.scale[1]]:[1,1]}}function si(t){return t?.extensions?.KHR_texture_transform?.texCoord??t?.texCoord??0}function qx(t){if(t[0]==="extensions"&&t[1]==="KHR_materials_scatter"){let e=t[2]==="scatterStrengthTexture"?"diffuseTransmission":t[2]==="multiscatterColorTexture"?"multiscatterColor":null;if(e&&t.length===3)return{...nl(e),pathSegments:t}}return Sg.find(e=>e.pathSegments.length===t.length&&e.pathSegments.every((r,n)=>t[n]===r))||null}function Kx(t,e){O(t.lightmaps.length>0);let r=new Set;for(let n of t.lightmaps)O(Number.isInteger(n.primitive)&&n.primitive>=0&&n.primitive<e),O(!r.has(n.primitive)),r.add(n.primitive)}function wg(t,e={}){let r=t.intensity??1,n=e.intensity??1;O(Number.isFinite(r)&&r>=0),O(Number.isFinite(n)&&n>=0);let i=new ar(zr({offset:e.offset??[0,0],rotation:e.rotation??0,scale:e.scale??[1,1]})),s=zr(Es(t.lightmapTexture));return{textureIndex:t.lightmapTexture.index,texCoord:si(t.lightmapTexture),transform:i.multiplyRight(s),intensity:r*n}}function Xx(t){let e=["_LIGHTMAP_OFFSET","_LIGHTMAP_SCALE","_LIGHTMAP_ROTATION","_LIGHTMAP_INTENSITY"];if(!e.some(n=>t.attributes[n]))return null;let r=[2,2,1,1];for(let[n,i]of e.entries()){let s=t.attributes[i];s&&(O(s.value instanceof Float32Array&&!s.normalized),O(s.size===r[n]),O(s.count===t.matrices.length),O(s.value.length===s.count*s.size),O(s.value.every(o=>Number.isFinite(o)&&(i!=="_LIGHTMAP_INTENSITY"||o>=0))))}return t.matrices.map((n,i)=>{let s=t.attributes._LIGHTMAP_OFFSET?.value,o=t.attributes._LIGHTMAP_SCALE?.value,a=t.attributes._LIGHTMAP_ROTATION?.value,c=t.attributes._LIGHTMAP_INTENSITY?.value;return{offset:s?[s[i*2],s[i*2+1]]:[0,0],scale:o?[o[i*2],o[i*2+1]]:[1,1],rotation:a?.[i]??0,intensity:c?.[i]??1}})}var Ie;(function(t){t[t.POINTS=0]="POINTS",t[t.LINES=1]="LINES",t[t.LINE_LOOP=2]="LINE_LOOP",t[t.LINE_STRIP=3]="LINE_STRIP",t[t.TRIANGLES=4]="TRIANGLES",t[t.TRIANGLE_STRIP=5]="TRIANGLE_STRIP",t[t.TRIANGLE_FAN=6]="TRIANGLE_FAN",t[t.ONE=1]="ONE",t[t.SRC_ALPHA=770]="SRC_ALPHA",t[t.ONE_MINUS_SRC_ALPHA=771]="ONE_MINUS_SRC_ALPHA",t[t.FUNC_ADD=32774]="FUNC_ADD",t[t.LINEAR=9729]="LINEAR",t[t.NEAREST=9728]="NEAREST",t[t.NEAREST_MIPMAP_NEAREST=9984]="NEAREST_MIPMAP_NEAREST",t[t.LINEAR_MIPMAP_NEAREST=9985]="LINEAR_MIPMAP_NEAREST",t[t.NEAREST_MIPMAP_LINEAR=9986]="NEAREST_MIPMAP_LINEAR",t[t.LINEAR_MIPMAP_LINEAR=9987]="LINEAR_MIPMAP_LINEAR",t[t.TEXTURE_MAG_FILTER=10240]="TEXTURE_MAG_FILTER",t[t.TEXTURE_MIN_FILTER=10241]="TEXTURE_MIN_FILTER",t[t.TEXTURE_WRAP_S=10242]="TEXTURE_WRAP_S",t[t.TEXTURE_WRAP_T=10243]="TEXTURE_WRAP_T",t[t.REPEAT=10497]="REPEAT",t[t.CLAMP_TO_EDGE=33071]="CLAMP_TO_EDGE",t[t.MIRRORED_REPEAT=33648]="MIRRORED_REPEAT",t[t.UNPACK_FLIP_Y_WEBGL=37440]="UNPACK_FLIP_Y_WEBGL"})(Ie||(Ie={}));function R3(t){switch(t){case Ie.POINTS:return"point-list";case Ie.LINES:return"line-list";case Ie.LINE_STRIP:return"line-strip";case Ie.TRIANGLES:return"triangle-list";case Ie.TRIANGLE_STRIP:return"triangle-strip";default:throw new Error(String(t))}}function Yx(t,e,r){if(t!==Ie.LINE_LOOP&&t!==Ie.TRIANGLE_FAN)return{topology:R3(t)};let n=e?.length??r,i=t===Ie.LINE_LOOP?n>=2?n*2:0:n>=3?(n-2)*3:0,s=e instanceof Uint32Array||!e&&r>65536?Uint32Array:Uint16Array,o=new s(i),a=c=>e?.[c]??c;if(t===Ie.LINE_LOOP){for(let c=0;c<n;c++)o[c*2]=a(c),o[c*2+1]=a((c+1)%n);return{topology:"line-list",indices:o}}for(let c=0;c<n-2;c++)o[c*3]=a(0),o[c*3+1]=a(c+1),o[c*3+2]=a(c+2);return{topology:"triangle-list",indices:o}}function Zx(t){let{diffuseTexture:e,specularTexture:r,brdfLUTTexture:n}=t;return O(!e.destroyed&&!r.destroyed&&!n.destroyed&&e.device===r.device&&e.device===n.device&&e.dimension==="cube"&&r.dimension==="cube"&&n.dimension==="2d"),{pbr_diffuseEnvSampler:e,pbr_specularEnvSampler:r,pbr_brdfLUT:n}}function Jx(t){return{environmentIntensity:t.intensity??1,environmentRotation:t.rotation??0,environmentMipCount:t.specularTexture.mipLevels}}function e1(t={}){let e=t.wrapS??t.parameters?.[Ie.TEXTURE_WRAP_S],r=t.wrapT??t.parameters?.[Ie.TEXTURE_WRAP_T],n=t.magFilter??t.parameters?.[Ie.TEXTURE_MAG_FILTER],i=t.minFilter??t.parameters?.[Ie.TEXTURE_MIN_FILTER],s=Qx(e),o=Qx(r),a=B3(n);return{...s?{addressModeU:s}:{},...o?{addressModeV:o}:{},...a?{magFilter:a}:{},...F3(i)}}function Qx(t){switch(t){case Ie.CLAMP_TO_EDGE:return"clamp-to-edge";case Ie.REPEAT:return"repeat";case Ie.MIRRORED_REPEAT:return"mirror-repeat";default:return}}function B3(t){switch(t){case Ie.NEAREST:return"nearest";case Ie.LINEAR:return"linear";default:return}}function F3(t){switch(t){case Ie.NEAREST:return{minFilter:"nearest"};case Ie.LINEAR:return{minFilter:"linear"};case Ie.NEAREST_MIPMAP_NEAREST:return{minFilter:"nearest",mipmapFilter:"nearest"};case Ie.LINEAR_MIPMAP_NEAREST:return{minFilter:"linear",mipmapFilter:"nearest"};case Ie.NEAREST_MIPMAP_LINEAR:return{minFilter:"nearest",mipmapFilter:"linear"};case Ie.LINEAR_MIPMAP_LINEAR:return{minFilter:"linear",mipmapFilter:"linear"};default:return{}}}var N3={NORMAL:["NORMAL","normals"],TANGENT:["TANGENT"],TEXCOORD_0:["TEXCOORD_0","texCoords"],TEXCOORD_1:["TEXCOORD_1","texCoords1"],JOINTS_0:["JOINTS_0"],WEIGHTS_0:["WEIGHTS_0"],JOINTS_1:["JOINTS_1"],WEIGHTS_1:["WEIGHTS_1"],COLOR_0:["COLOR_0","colors"]};function D3(t){return"specularTexture"in t}function s1(t,e,r,n){let i={defines:{MANUAL_SRGB:!0},bindings:{},uniforms:{camera:[0,0,0],metallicRoughnessValues:[1,1]},parameters:{},glParameters:{},textureCache:n.textureCache,textureOwner:n.textureOwner,generatedTextures:[]};i.defines.USE_TEX_LOD=!0;let{imageBasedLightingEnvironment:s}=n;if(s&&(D3(s)?(Object.assign(i.bindings,Zx(s)),Object.assign(i.uniforms,Jx(s)),i.defines.USE_SCENE_ENVIRONMENT=!0):(i.bindings.pbr_diffuseEnvSampler=s.diffuseEnvSampler.texture,i.bindings.pbr_specularEnvSampler=s.specularEnvSampler.texture,i.bindings.pbr_brdfLUT=s.brdfLutTexture.texture),i.uniforms.IBLenabled=!0,i.uniforms.scaleIBLAmbient=[1,1]),n?.pbrDebug&&(i.defines.PBR_DEBUG=!0,i.uniforms.scaleDiffBaseMR=[0,0,0,0],i.uniforms.scaleFGDSpec=[0,0,0,0]),tr(r,"NORMAL")&&(i.defines.HAS_NORMALS=!0),tr(r,"TANGENT")&&n?.useTangents&&(i.defines.HAS_TANGENTS=!0),tr(r,"TEXCOORD_0")&&(i.defines.HAS_UV=!0),tr(r,"TEXCOORD_1")&&(i.defines.HAS_UV_1=!0),tr(r,"JOINTS_0")&&tr(r,"WEIGHTS_0")&&(i.defines.HAS_SKIN=!0),i.defines.HAS_SKIN&&tr(r,"JOINTS_1")&&tr(r,"WEIGHTS_1")&&(i.defines.HAS_SKIN_1=!0),tr(r,"COLOR_0")&&(i.defines.HAS_COLORS=!0),n?.imageBasedLightingEnvironment&&(i.defines.USE_IBL=!0),n?.lights&&(i.defines.USE_LIGHTS=!0),e){if(n.validateAttributes!==!1){P3(e,r);let o=e.extensions?.KHR_lightmap;if(o&&n.validateLightmapAttributes!==!1){let a=si(o.lightmapTexture);O((a===0||a===1)&&tr(r,a===0?"TEXCOORD_0":"TEXCOORD_1"))}}n.transmissionFramebuffer&&e.extensions?.KHR_materials_transmission&&(i.defines.USE_TRANSMISSION_FRAMEBUFFER=!0),U3(t,e,i,r,n.gltf,n.materialResourcesOnly)}return i}function P3(t,e){let r=t1(t,0);r.length>0&&!tr(e,"TEXCOORD_0")&&Y.warn(`glTF material uses ${r.join(", ")} but primitive is missing TEXCOORD_0; textured shading will sample the default UV coordinates`)();let n=t1(t,1);if(n.length>0&&!tr(e,"TEXCOORD_1")&&Y.warn(`glTF material uses ${n.join(", ")} with TEXCOORD_1 but primitive is missing TEXCOORD_1; those textures will be skipped`)(),!!(t.unlit||t.extensions?.KHR_materials_unlit)||tr(e,"NORMAL"))return;let s=t.normalTexture?"lit PBR shading with normalTexture":"lit PBR shading";Y.warn(`glTF primitive is missing NORMAL while using ${s}; shading will fall back to geometric normals`)()}function t1(t,e){let r=[];for(let n of Wx()){let i=O3(t,n.pathSegments);i&&si(i)===e&&r.push(n.displayName)}return r}function tr(t,e){return N3[e].some(r=>!!t[r])}function O3(t,e){let r=t;for(let n of e)if(r=r?.[n],!r)return null;return r}function U3(t,e,r,n,i,s=!1){if(r.parameters.cullMode=e.doubleSided?"none":"back",r.defines.DOUBLE_SIDED=!!e.doubleSided,r.uniforms.unlit=!!(e.unlit||e.extensions?.KHR_materials_unlit),e.pbrMetallicRoughness&&G3(t,e.pbrMetallicRoughness,r,n,i),e.normalTexture){nt(t,e.normalTexture,"pbr_normalSampler",r,{featureOptions:{define:"HAS_NORMALMAP",enabledUniformName:"normalMapEnabled"},gltf:i,attributes:n,textureTransformSlot:"normal"});let{scale:o=1}=e.normalTexture;r.uniforms.normalScale=o}if(e.occlusionTexture){nt(t,e.occlusionTexture,"pbr_occlusionSampler",r,{featureOptions:{define:"HAS_OCCLUSIONMAP",enabledUniformName:"occlusionMapEnabled"},gltf:i,attributes:n,textureTransformSlot:"occlusion"});let{strength:o=1}=e.occlusionTexture;r.uniforms.occlusionStrength=o}switch(r.uniforms.emissiveFactor=e.emissiveFactor||[0,0,0],e.emissiveTexture&&nt(t,e.emissiveTexture,"pbr_emissiveSampler",r,{featureOptions:{define:"HAS_EMISSIVEMAP",enabledUniformName:"emissiveMapEnabled"},gltf:i,attributes:n,textureTransformSlot:"emissive"}),z3(t,e.extensions,r,i,n,s),e.alphaMode||"OPAQUE"){case"OPAQUE":break;case"MASK":{let{alphaCutoff:o=.5}=e;r.defines.ALPHA_CUTOFF=!0,r.uniforms.alphaCutoffEnabled=!0,r.uniforms.alphaCutoff=o;break}case"BLEND":Y.warn("glTF BLEND alphaMode might not work well because it requires mesh sorting")(),V3(r);break}}function V3(t){t.parameters.blend=!0,t.parameters.depthWriteEnabled=!1,t.parameters.blendColorOperation="add",t.parameters.blendColorSrcFactor="src-alpha",t.parameters.blendColorDstFactor="one-minus-src-alpha",t.parameters.blendAlphaOperation="add",t.parameters.blendAlphaSrcFactor="one",t.parameters.blendAlphaDstFactor="one-minus-src-alpha",t.glParameters.blend=!0,t.glParameters.depthMask=!1,t.glParameters.blendEquation=Ie.FUNC_ADD,t.glParameters.blendFunc=[Ie.SRC_ALPHA,Ie.ONE_MINUS_SRC_ALPHA,Ie.ONE,Ie.ONE_MINUS_SRC_ALPHA]}function k3(t){t.parameters.blend=!0,t.parameters.depthWriteEnabled=!1,t.parameters.blendColorOperation="add",t.parameters.blendColorSrcFactor="one",t.parameters.blendColorDstFactor="one-minus-src-alpha",t.parameters.blendAlphaOperation="add",t.parameters.blendAlphaSrcFactor="one",t.parameters.blendAlphaDstFactor="one-minus-src-alpha",t.glParameters.blend=!0,t.glParameters.depthMask=!1,t.glParameters.blendEquation=Ie.FUNC_ADD,t.glParameters.blendFunc=[Ie.ONE,Ie.ONE_MINUS_SRC_ALPHA,Ie.ONE,Ie.ONE_MINUS_SRC_ALPHA]}function G3(t,e,r,n,i){e.baseColorTexture&&nt(t,e.baseColorTexture,"pbr_baseColorSampler",r,{featureOptions:{define:"HAS_BASECOLORMAP",enabledUniformName:"baseColorMapEnabled"},gltf:i,attributes:n,textureTransformSlot:"baseColor"}),r.uniforms.baseColorFactor=e.baseColorFactor||[1,1,1,1],e.metallicRoughnessTexture&&nt(t,e.metallicRoughnessTexture,"pbr_metallicRoughnessSampler",r,{featureOptions:{define:"HAS_METALROUGHNESSMAP",enabledUniformName:"metallicRoughnessMapEnabled"},gltf:i,attributes:n,textureTransformSlot:"metallicRoughness"});let{metallicFactor:s=1,roughnessFactor:o=1}=e;r.uniforms.metallicRoughnessValues=[s,o]}function z3(t,e,r,n,i={},s=!1){if(!e)return;let o=e.KHR_lightmap;if(o){let c=o.intensity??1;O(Number.isFinite(c)&&c>=0),r.uniforms.lightmapIntensity=c,r.uniforms.lightmapUVSet=si(o.lightmapTexture),r.uniforms.lightmapUVTransform=new ar(zr(Es(o.lightmapTexture))),!s&&Object.keys(i).length>0&&nt(t,o.lightmapTexture,"pbr_lightmapSampler",r,{gltf:n,attributes:i,featureOptions:{define:"HAS_LIGHTMAP",enabledUniformName:"lightmapMapEnabled"}})}j3(e)&&(r.defines.USE_MATERIAL_EXTENSIONS=!0),H3(t,e.KHR_materials_specular,r,n,i),$3(e.KHR_materials_ior,r),q3(t,e.EXT_materials_bump,r,n,i),W3(t,e.KHR_materials_transmission,r,n,i),r1(t,e.KHR_materials_diffuse_transmission,r,n,i),K3(t,e.KHR_materials_volume,r,n,i),n1(t,e.KHR_materials_volume_scatter,e.KHR_materials_volume,r,n,i);let a=e.KHR_materials_scatter;if(a&&e.KHR_materials_transmission){a.scatterStrengthTexture&&r1(t,{diffuseTransmissionTexture:a.scatterStrengthTexture},r,n,i),O(!e.KHR_materials_unlit&&!e.KHR_materials_diffuse_transmission&&!e.KHR_materials_pbrSpecularGlossiness);let c=a.scatterStrengthFactor??0,l=a.scatterAnisotropy??0;O(Number.isFinite(c)&&c>=0&&c<=1),O(Number.isFinite(l)&&l>-1&&l<1),r.defines.HAS_MATERIAL_SCATTER=!0,r.uniforms.scatterStrengthFactor=c,n1(t,a,{},r,n,i),r.uniforms.scatterAnisotropy=l,r.uniforms.multiscatterColorFactor=a.multiscatterColorFactor??a.multiscatterColor??[1,1,1]}X3(e.KHR_materials_dispersion,r),Y3(t,e.KHR_materials_clearcoat,r,n,i),Z3(t,e.KHR_materials_sheen,r,n,i),J3(t,e.KHR_materials_iridescence,r,n,i),Q3(t,e.KHR_materials_anisotropy,r,n,i),eL(e.KHR_materials_emissive_strength,r)}function j3(t){return!!(t.KHR_materials_specular||t.KHR_materials_ior||t.EXT_materials_bump||t.KHR_materials_transmission||t.KHR_materials_diffuse_transmission||t.KHR_materials_volume||t.KHR_materials_volume_scatter||t.KHR_materials_dispersion||t.KHR_materials_clearcoat||t.KHR_materials_sheen||t.KHR_materials_iridescence||t.KHR_materials_anisotropy)}function H3(t,e,r,n,i={}){e&&(e.specularColorFactor&&(r.uniforms.specularColorFactor=e.specularColorFactor),e.specularFactor!==void 0&&(r.uniforms.specularIntensityFactor=e.specularFactor),e.specularColorTexture&&nt(t,e.specularColorTexture,"pbr_specularColorSampler",r,{featureOptions:{define:"HAS_SPECULARCOLORMAP",enabledUniformName:"specularColorMapEnabled"},gltf:n,attributes:i,textureTransformSlot:"specularColor"}),e.specularTexture&&nt(t,e.specularTexture,"pbr_specularIntensitySampler",r,{featureOptions:{define:"HAS_SPECULARINTENSITYMAP",enabledUniformName:"specularIntensityMapEnabled"},gltf:n,attributes:i,textureTransformSlot:"specularIntensity"}))}function $3(t,e){t?.ior!==void 0&&(e.uniforms.ior=t.ior)}function W3(t,e,r,n,i={}){e&&(e.transmissionFactor!==void 0&&(r.uniforms.transmissionFactor=e.transmissionFactor),e.transmissionTexture&&nt(t,e.transmissionTexture,"pbr_transmissionSampler",r,{featureOptions:{define:"HAS_TRANSMISSIONMAP",enabledUniformName:"transmissionMapEnabled"},gltf:n,attributes:i,textureTransformSlot:"transmission"}),!r.defines.USE_TRANSMISSION_FRAMEBUFFER&&((e.transmissionFactor??0)>0||e.transmissionTexture)&&(Y.warn("KHR_materials_transmission uses a premultiplied-alpha blending approximation and may require mesh sorting")(),k3(r)))}function q3(t,e,r,n,i={}){e&&(r.uniforms.bumpFactor=Math.max(e.bumpFactor??1,0),e.bumpTexture&&nt(t,e.bumpTexture,"pbr_bumpSampler",r,{featureOptions:{define:"HAS_BUMPMAP",enabledUniformName:"bumpMapEnabled"},gltf:n,attributes:i,textureTransformSlot:"bump"}))}function r1(t,e,r,n,i={}){e&&(r.uniforms.diffuseTransmissionFactor=Math.min(Math.max(e.diffuseTransmissionFactor??0,0),1),r.uniforms.diffuseTransmissionColorFactor=e.diffuseTransmissionColorFactor||[1,1,1],e.diffuseTransmissionTexture&&nt(t,e.diffuseTransmissionTexture,"pbr_diffuseTransmissionSampler",r,{featureOptions:{define:"HAS_DIFFUSETRANSMISSIONMAP",enabledUniformName:"diffuseTransmissionMapEnabled"},gltf:n,attributes:i,textureTransformSlot:"diffuseTransmission"}),e.diffuseTransmissionColorTexture&&nt(t,e.diffuseTransmissionColorTexture,"pbr_diffuseTransmissionColorSampler",r,{featureOptions:{define:"HAS_DIFFUSETRANSMISSIONCOLORMAP",enabledUniformName:"diffuseTransmissionColorMapEnabled"},gltf:n,attributes:i,textureTransformSlot:"diffuseTransmissionColor"}))}function K3(t,e,r,n,i={}){e&&(e.thicknessFactor!==void 0&&(r.uniforms.thicknessFactor=e.thicknessFactor),e.thicknessTexture&&nt(t,e.thicknessTexture,"pbr_thicknessSampler",r,{featureOptions:{define:"HAS_THICKNESSMAP"},gltf:n,attributes:i,textureTransformSlot:"thickness"}),e.attenuationDistance!==void 0&&(r.uniforms.attenuationDistance=e.attenuationDistance),e.attenuationColor&&(r.uniforms.attenuationColor=e.attenuationColor))}function n1(t,e,r,n,i,s={}){!e||!r||(n.uniforms.multiscatterColorFactor=e.multiscatterColorFactor||e.multiscatterColor||[0,0,0],n.uniforms.scatterAnisotropy=Math.min(Math.max(e.scatterAnisotropy??0,-.999),.999),e.multiscatterColorTexture&&nt(t,e.multiscatterColorTexture,"pbr_multiscatterColorSampler",n,{featureOptions:{define:"HAS_MULTISCATTERCOLORMAP",enabledUniformName:"multiscatterColorMapEnabled"},gltf:i,attributes:s,textureTransformSlot:"multiscatterColor"}))}function X3(t,e){t?.dispersion!==void 0&&(e.uniforms.dispersion=Math.max(t.dispersion,0))}function Y3(t,e,r,n,i={}){e&&(e.clearcoatFactor!==void 0&&(r.uniforms.clearcoatFactor=e.clearcoatFactor),e.clearcoatRoughnessFactor!==void 0&&(r.uniforms.clearcoatRoughnessFactor=e.clearcoatRoughnessFactor),e.clearcoatTexture&&nt(t,e.clearcoatTexture,"pbr_clearcoatSampler",r,{featureOptions:{define:"HAS_CLEARCOATMAP",enabledUniformName:"clearcoatMapEnabled"},gltf:n,attributes:i,textureTransformSlot:"clearcoat"}),e.clearcoatRoughnessTexture&&nt(t,e.clearcoatRoughnessTexture,"pbr_clearcoatRoughnessSampler",r,{featureOptions:{define:"HAS_CLEARCOATROUGHNESSMAP",enabledUniformName:"clearcoatRoughnessMapEnabled"},gltf:n,attributes:i,textureTransformSlot:"clearcoatRoughness"}),e.clearcoatNormalTexture&&nt(t,e.clearcoatNormalTexture,"pbr_clearcoatNormalSampler",r,{featureOptions:{define:"HAS_CLEARCOATNORMALMAP"},gltf:n,attributes:i,textureTransformSlot:"clearcoatNormal"}))}function Z3(t,e,r,n,i={}){e&&(e.sheenColorFactor&&(r.uniforms.sheenColorFactor=e.sheenColorFactor),e.sheenRoughnessFactor!==void 0&&(r.uniforms.sheenRoughnessFactor=e.sheenRoughnessFactor),e.sheenColorTexture&&nt(t,e.sheenColorTexture,"pbr_sheenColorSampler",r,{featureOptions:{define:"HAS_SHEENCOLORMAP",enabledUniformName:"sheenColorMapEnabled"},gltf:n,attributes:i,textureTransformSlot:"sheenColor"}),e.sheenRoughnessTexture&&nt(t,e.sheenRoughnessTexture,"pbr_sheenRoughnessSampler",r,{featureOptions:{define:"HAS_SHEENROUGHNESSMAP",enabledUniformName:"sheenRoughnessMapEnabled"},gltf:n,attributes:i,textureTransformSlot:"sheenRoughness"}))}function J3(t,e,r,n,i={}){e&&(e.iridescenceFactor!==void 0&&(r.uniforms.iridescenceFactor=e.iridescenceFactor),e.iridescenceIor!==void 0&&(r.uniforms.iridescenceIor=e.iridescenceIor),(e.iridescenceThicknessMinimum!==void 0||e.iridescenceThicknessMaximum!==void 0)&&(r.uniforms.iridescenceThicknessRange=[e.iridescenceThicknessMinimum??100,e.iridescenceThicknessMaximum??400]),e.iridescenceTexture&&nt(t,e.iridescenceTexture,"pbr_iridescenceSampler",r,{featureOptions:{define:"HAS_IRIDESCENCEMAP",enabledUniformName:"iridescenceMapEnabled"},gltf:n,attributes:i,textureTransformSlot:"iridescence"}),e.iridescenceThicknessTexture&&nt(t,e.iridescenceThicknessTexture,"pbr_iridescenceThicknessSampler",r,{featureOptions:{define:"HAS_IRIDESCENCETHICKNESSMAP"},gltf:n,attributes:i,textureTransformSlot:"iridescenceThickness"}))}function Q3(t,e,r,n,i={}){e&&(e.anisotropyStrength!==void 0&&(r.uniforms.anisotropyStrength=e.anisotropyStrength),e.anisotropyRotation!==void 0&&(r.uniforms.anisotropyRotation=e.anisotropyRotation),e.anisotropyTexture&&nt(t,e.anisotropyTexture,"pbr_anisotropySampler",r,{featureOptions:{define:"HAS_ANISOTROPYMAP",enabledUniformName:"anisotropyMapEnabled"},gltf:n,attributes:i,textureTransformSlot:"anisotropy"}))}function eL(t,e){t?.emissiveStrength!==void 0&&(e.uniforms.emissiveStrength=t.emissiveStrength)}function nt(t,e,r,n,i={}){let{featureOptions:s={},gltf:o,attributes:a={},textureTransformSlot:c}=i,{define:l,enabledUniformName:u}=s,f=si(e);if(f>1){Y.warn(`Skipping ${String(r)} because ${f} is not supported; only TEXCOORD_0 and TEXCOORD_1 are currently available`)();return}if(f===1&&!tr(a,"TEXCOORD_1")){Y.warn(`Skipping ${String(r)} because it requires TEXCOORD_1 but the primitive does not provide TEXCOORD_1`)();return}let h=rL(e,o),d=h.texture?.source?.image;if(!d){Y.warn(`Skipping unresolved glTF texture for ${String(r)}`)();return}let p={id:h.uniformName||h.id,sampler:{addressModeU:"repeat",addressModeV:"repeat",minFilter:"linear",magFilter:"linear",...e1(h.texture.sampler)}},m=h.texture,g=n.textureCache?.get(m);if(g||(g=tL(t,d,p),n.textureOwner&&g.transferOwnershipTo(n.textureOwner),n.textureCache?.set(m,g),n.generatedTextures.push(g)),n.bindings[r]=g,l&&(n.defines[l]=!0),u&&(n.uniforms[u]=!0),c){let b=nl(c);n.uniforms[b.uvSetUniform]=f,n.uniforms[b.uvTransformUniform]=zr(Es(e))}}function tL(t,e,r){if("compressed"in e)return iL(t,e,{id:r.id,sampler:r.sampler});let n=r.width!==void 0&&r.height!==void 0?{width:r.width,height:r.height}:t.getExternalImageSize(e),i=r.sampler.mipmapFilter==="nearest"||r.sampler.mipmapFilter==="linear",s=i?t.getMipLevelCount(n.width,n.height):1,o=t.createTexture({id:r.id,sampler:r.sampler,width:n.width,height:n.height,mipLevels:s,...i?{usage:Re.SAMPLE|Re.RENDER|Re.COPY_DST|Re.COPY_SRC}:{},...r.colorSpace?{format:r.colorSpace==="srgb"?"rgba8unorm-srgb":"rgba8unorm"}:{},data:e});return s>1&&(t.type==="webgl"?o.generateMipmapsWebGL():t.type==="webgpu"&&t.generateMipmapsWebGPU(o)),o}function rL(t,e){if(t.texture||t.index===void 0||!e?.textures)return t;let r=e.textures[t.index];return r?"texture"in r&&r.texture?{...r,...t,texture:r.texture}:"source"in r?{...t,texture:r}:t:t}function gh(t,e){return t.createTexture({...e,format:"rgba8unorm",width:1,height:1,mipLevels:1})}function i1(t){return t.textureFormat}function nL(t,e,r){let{blockWidth:n=1,blockHeight:i=1}=$h.getInfo(r),s=1;for(let o=1;;o++){let a=Math.max(1,t>>o),c=Math.max(1,e>>o);if(a<n||c<i)break;s++}return s}function iL(t,e,r){let n;if(Array.isArray(e.data)&&e.data[0]?.data?n=e.data:"mipmaps"in e&&Array.isArray(e.mipmaps)?n=e.mipmaps:n=[],n.length===0||!n[0]?.data)return Y.warn("createCompressedTexture: compressed image has no valid mip levels, creating fallback")(),gh(t,r);let i=n[0],s=i.width??e.width??0,o=i.height??e.height??0;if(s<=0||o<=0)return Y.warn("createCompressedTexture: base level has invalid dimensions, creating fallback")(),gh(t,r);let a=i1(i);if(!a)return Y.warn("createCompressedTexture: compressed image has no textureFormat, creating fallback")(),gh(t,r);if(!t.isTextureFormatSupported(a))return Y.warn(`createCompressedTexture: ${t.type} device does not support '${a}', creating fallback`)(),gh(t,r);let c=nL(s,o,a),l=Math.min(n.length,c),u=1;for(let h=1;h<l;h++){let d=n[h];if(!d.data||d.width<=0||d.height<=0){Y.warn(`createCompressedTexture: mip level ${h} has invalid data/dimensions, truncating`)();break}let p=i1(d);if(p&&p!==a){Y.warn(`createCompressedTexture: mip level ${h} format '${p}' differs from base '${a}', truncating`)();break}let m=Math.max(1,s>>h),g=Math.max(1,o>>h);if(d.width!==m||d.height!==g){Y.warn(`createCompressedTexture: mip level ${h} dimensions ${d.width}x${d.height} don't match expected ${m}x${g}, truncating`)();break}u++}let f=t.createTexture({...r,format:a,usage:Re.TEXTURE|Re.COPY_DST,width:s,height:o,mipLevels:u,data:i.data});for(let h=1;h<u;h++)f.writeData(n[h].data,{width:n[h].width,height:n[h].height,mipLevel:h});return f}var sL={properties:null,billboards:null,publishedTransforms:null,storageSkinPalettes:!1,modelOptions:{},scenegraphGPUAnimation:null,pbrDebug:!1,transmissionFramebuffer:!1,imageBasedLightingEnvironment:void 0,lights:!0,useTangents:!1,useByteColors:!0,strictExtensions:!1,excludeGaussianSplatPrimitives:!1};function a1(t,e,r={},n,i){let s=new Set,o=new Map,a={...sL,...r,generatedTextures:s,textureCache:new Map,geometryOwner:n,nodeOwner:i,geometryCache:new Map,materialInstances:o},c=!!a.modelOptions?.userData?.gltfAnimatedCrowd,l=new ii(t,{modules:[qi]}),u=(e.materials||[]).map((y,x)=>mh(t,{id:hL(y,x),parsedPPBRMaterial:Ig(t,y,{TEXCOORD_1:!0},{...a,gltf:e,validateAttributes:!1,materialResourcesOnly:!0}),materialFactory:l,resourceOwner:n})),f=new Map;(e.materials||[]).forEach((y,x)=>{f.set(y.id,u[x])});let h=new Map;e.meshes.forEach((y,x)=>{let _=Ag(t,y,e,f,{...a,validateLightmapAttributes:!1});h.set(y.id,_)});let d=new Map,p=new Map,m=new Set,g=new Set,b=new Map;e.nodes.forEach((y,x)=>{let _=oL(t,y,a);d.set(x,_),p.set(y.id,_)}),e.nodes.forEach((y,x)=>{if(d.get(x).add((y.children??[]).map(({id:_})=>{let w=p.get(_);if(!w)throw new Error(`Cannot find child ${_} of node ${x}`);return b.set(w,d.get(x)),w})),y.mesh){let _=y.mesh,w=$x(e,y),E=y.extensions?.KHR_lightmap;E&&Kx(E,_.primitives.length);for(let[U,I]of _.primitives.entries()){let T=E?.lightmaps.find(C=>C.primitive===U)||I.material?.extensions?.KHR_lightmap;if(T){let C=si(T.lightmapTexture);O((C===0||C===1)&&!!I.attributes[`TEXCOORD_${C}`])}}let L=_.primitives.some(U=>!!U.targets?.length),N=m.has(_.id)&&(t.type==="webgpu"||c||L||a.scenegraphGPUAnimation||y.skin!==void 0||g.has(_.id)),P=h.get(_.id),F=E||w||N?Ag(t,_,e,f,a,w||void 0,E):P;if(!F)throw new Error(`Cannot find mesh child ${_.id} of node ${x}`);let k=d.get(x);if(k.add(F),k.userData.gltfMesh=F,F===P&&(m.add(_.id),y.skin!==void 0&&g.add(_.id)),L){let U=_.primitives.find(T=>T.targets?.length)?.targets?.length||0,I=y.weights||_.weights||new Array(U).fill(0);k.userData.morphMeshes=[F],a.scenegraphGPUAnimation||c?k.userData.morphWeights=[...I]:ji(k,I)}}});let v=e.scenes.map(y=>{let x=(y.nodes||[]).map(({id:_})=>{let w=p.get(_);if(!w)throw new Error(`Cannot find child ${_} of scene ${y.name||y.id}`);return w});return new Ee({owner:i,id:y.name||y.id,children:x})});for(let[y,x]of e.nodes.entries()){let _=d.get(y),w=_.userData.gltfMesh;if(!(w instanceof Ee))continue;let E=Mg(_,b),L=x.skin===void 0?void 0:e.skins?.[bg(e,x.skin)],R;if(L?.joints.length)if(L.skeleton!==void 0){let N=d.get(L.skeleton);N&&(R=Mg(N,b))}else for(let N of L.joints){let P=d.get(N);if(!P)continue;let F=Mg(P,b);if(!R)R=F;else{let k=0;for(;k<R.length&&R[k]===F[k];)k++;R.length=k}}c1(w,E,R,E.length)}return{scenes:v,materials:u,gltfMeshIdToNodeMap:h,gltfNodeIdToNodeMap:p,gltfNodeIndexToNodeMap:d,generatedTextures:s,materialInstances:o}}function Mg(t,e){let r=[t],n=e.get(t);for(;n;)r.push(n),n=e.get(n);return r.reverse()}function c1(t,e,r,n){let i=[...e,t];if(t instanceof Ee)for(let s of t.children)c1(s,i,r,n);else t instanceof ot&&t.model instanceof Ts&&t.model.topology.startsWith("triangle")&&(t.model.windingPath?t.model.sharedWinding=!0:(t.model.skeletonWinding=!!(t.model.usesSkin&&r),t.model.windingPath=t.model.usesSkin&&r?[...r,...i.slice(n)]:i),t.model.instanceMirrored=!!(t.instanceMatrices?.length&&new z(t.instanceMatrices[0]).determinant()<0))}function Ig(t,e,r,n){let i=s1(t,e,r,{...n,textureOwner:n.geometryOwner});for(let s of i.generatedTextures)n.generatedTextures.add(s);return i}function oL(t,e,r){return new Ee({owner:r.nodeOwner,id:e.name||e.id,children:[],matrix:e.matrix,display:e.extensions?.KHR_node_visibility?.visible!==!1,selectable:e.extensions?.KHR_node_selectability?.selectable!==!1,hoverable:e.extensions?.KHR_node_hoverability?.hoverable!==!1,position:e.translation,rotation:e.rotation,scale:e.scale})}function Ag(t,e,r,n,i,s,o,a){let c=e.primitives||[],l=s&&Xx(s);if(l)return O(!!o?.lightmaps.length||c.some(m=>m.material?.extensions?.KHR_lightmap)),new Ee({owner:i.nodeOwner,id:e.name||e.id,children:l.map((m,g)=>new Ee({owner:i.nodeOwner,matrix:s.matrices[g],children:[Ag(t,e,r,n,i,void 0,o,m)]}))});let u,f,h=m=>!s||(m.mode??4)<4?[s]:i.modelOptions?.parameters?.blend||m.material?.alphaMode==="BLEND"||m.material?.extensions?.KHR_materials_transmission||m.extensions?.KHR_materials_variants?(f??=xg(s,!0),f):(u??=xg(s,!1),u),d=c.flatMap((m,g)=>{if(i.excludeGaussianSplatPrimitives&&m.extensions?.KHR_gaussian_splatting)return[];let b=h(m).map(v=>aL({device:t,gltfPrimitive:m,primitiveIndex:g,gltfMesh:e,gltf:r,gltfMaterialIdToMaterialMap:n,options:i,instancing:v,nodeLightmap:o,lightmapInstance:a}));if(b.length>1){let v=pi(),y=new z;for(let x of b){let _=x.getBounds();_&&mi(v,_,y)}if(Gs(v))for(let x of b)x.model instanceof Ts&&(x.model.windingBatchBounds=v)}return b});return new Ee({owner:i.nodeOwner,id:e.name||e.id,children:d})}function aL({device:t,gltfPrimitive:e,primitiveIndex:r,gltfMesh:n,gltf:i,gltfMaterialIdToMaterialMap:s,options:o,instancing:a,nodeLightmap:c,lightmapInstance:l}){let u=e.name||`${n.name||n.id}-primitive-${r}`,f=uL(e.attributes),h=Yx(e.mode??4,e.indices?.value,f),d=fL(u,e,h),p=d.vertexCount,m=lL(e,i,d),g=c?.lightmaps.find(E=>E.primitive===r),b=g?{...e.material,extensions:{...e.material?.extensions,KHR_lightmap:g}}:e.material,v=Ig(t,b,d.attributes,{...o,gltf:i});if(l&&b?.extensions?.KHR_lightmap){let E=wg(b.extensions.KHR_lightmap,l);v.uniforms.lightmapUVTransform=E.transform,v.uniforms.lightmapIntensity=E.intensity}let y=e.extensions?.KHR_materials_variants?.mappings||[],x=y.map(E=>typeof E.material=="number"?i.materials[E.material]:E.material);o.transmissionFramebuffer&&x.some(E=>E?.extensions?.KHR_materials_transmission)&&(v.defines.USE_MATERIAL_EXTENSIONS=!0,v.defines.USE_TRANSMISSION_FRAMEBUFFER=!0);let _;o.geometryOwner&&!m&&o.modelOptions?.geometry===void 0&&(_=o.geometryCache.get(e),_||(_=Oa(t,d,{owner:o.geometryOwner}),o.geometryCache.set(e,_)));let w=Hx(t,{id:u,geometry:d,gpuGeometry:_,resourceOwner:o.geometryOwner,nodeOwner:o.nodeOwner,material:!b?.extensions?.KHR_lightmap&&e.material&&s.get(e.material.id)||null,parsedPPBRMaterial:v,modelOptions:o.modelOptions,scenegraphGPUAnimation:o.scenegraphGPUAnimation??void 0,publishedTransforms:o.publishedTransforms??void 0,vertexCount:p,bounds:[e.attributes.POSITION.min,e.attributes.POSITION.max],instanceMatrices:a?.matrices,usesLargeSkinPalette:o.storageSkinPalettes&&t.type==="webgpu"||cL(e.attributes.JOINTS_0,e.attributes.JOINTS_1),morphTargets:m?.targets});if(v.defines.USE_TRANSMISSION_FRAMEBUFFER&&(w.userData.gltfTransmissionFramebuffer=!0),e.material&&w.model.material){let E=i.materials.findIndex(L=>L.id===e.material.id);o1(o.materialInstances,E,w.model.material)}if(a&&(w.userData.gltfInstancing=a),y.length){let E=new Map;for(let[L,R]of y.entries()){let N=x[L],P=g?{...N,extensions:{...N?.extensions,KHR_lightmap:g}}:N,F=P&&s.get(P.id);if(!F)continue;let k=Ig(t,P,d.attributes,{...o,gltf:i});if(P.extensions?.KHR_lightmap){if(l){let U=wg(P.extensions.KHR_lightmap,l);k.uniforms.lightmapUVTransform=U.transform,k.uniforms.lightmapIntensity=U.intensity}F=mh(t,{parsedPPBRMaterial:k,resourceOwner:o.geometryOwner})}o1(o.materialInstances,i.materials.indexOf(N),F);for(let U of R.variants||[])E.set(U,{material:F,parameters:{...w.model.parameters,...k.parameters,depthWriteEnabled:P.alphaMode!=="BLEND",cullMode:P.doubleSided?"none":"back"}})}w.userData.gltfMaterialVariants={defaultMaterial:w.model.material,defaultParameters:{...w.model.parameters},mappings:E}}return m&&(w.userData.morphTargets=m),w}function cL(...t){for(let e of t)if(e){if(e.max?.some(r=>r>=lr))return!0;for(let r=0;r<(e.value?.length||0);r++)if(e.value[r]>=lr)return!0}return!1}function lL(t,e,r){if(!t.targets?.length)return;let n={};for(let s of["POSITION","NORMAL","TANGENT"]){let o=r.attributes[s]?.value;o instanceof Float32Array&&(n[s]=new Float32Array(o))}let i=t.targets.map(s=>{let o={};for(let a of["POSITION","NORMAL","TANGENT"]){let c=s[a],l=typeof c=="number"?e.accessors[c]:c;l?.value&&ArrayBuffer.isView(l.value)&&(o[a]=zs(l))}return o});return{geometry:r,baseAttributes:n,targets:i}}function uL(t){let e=1/0;for(let r of Object.values(t))if(r){let{value:n,size:i,components:s}=r,o=i??s;n?.length!==void 0&&o>=1&&(e=Math.min(e,n.length/o))}if(!Number.isFinite(e))throw new Error("Could not determine vertex count from attributes");return e}function fL(t,e,r){let n={};for(let[i,s]of Object.entries(e.attributes)){let{components:o,size:a,value:c,normalized:l}=s,u=i==="POSITION"||i==="NORMAL"||i==="TANGENT",f=!!(e.targets?.length&&u);n[i]={size:a??o,value:f?zs({value:c,normalized:l}):c,normalized:f?!1:l}}return new fn({id:t,topology:r.topology,indices:r.indices??e.indices?.value,attributes:n})}function hL(t,e){return t.name||t.id||`material-${e}`}function o1(t,e,r){if(e<0)return;let n=t.get(e)||[];n.includes(r)||n.push(r),t.set(e,n)}function l1(t,e,r){if(!r.length)return[];let n=pL(t),i=[];for(let s of t){let o=dL(s),a=o===void 0?void 0:r[o];if(!a)continue;let c=[],l=s;for(;l&&c.length<t.length;){let u=e.get(l.id);if(!u)break;c.push(u),l=n.get(l.id)}l||i.push({path:c.reverse(),definition:a})}return i}function dL(t){return t.light??t.extensions?.KHR_lights_punctual?.light}function pL(t){let e=new Map;for(let r of t)for(let n of r.children||[])e.set(n.id,r);return e}var Tg=class extends no{animation;sourceClip;materials;materialTextureTransformState;constructor(e){let r=new Map,n=e.animation.name||"unnamed",i=new Fn({name:n,tracks:e.animation.channels.map(s=>mL(s,e,r))});super(e.evaluateNodeTransforms===!1?ep(i):i,e.mixer),this.sourceClip=i,this.animation=e.animation,this.materials=e.materials||[],this.materialTextureTransformState=r}};function mL(t,e,r){let n=yL(t.sampler.interpolation);if(t.type==="property"){if(!e.properties)throw new Error(`Missing runtime property adapter for ${t.pointer}`);return new kr({name:t.pointer,times:t.sampler.input,values:t.sampler.output,interpolation:n,valueType:t.pointer.endsWith("/inertiaOrientation")?"quaternion":"vector",binding:Su(e.properties,t.pointer)})}if(t.type==="node")return new kr({name:`${t.targetNodeId}.${t.path}`,times:t.sampler.input,values:t.sampler.output,interpolation:n,valueType:t.path==="rotation"?"quaternion":"vector",binding:js(gL(e.gltfNodeIdToNodeMap,t.targetNodeId),t.path,{id:`node:${t.targetNodeId}:${t.path}`,onVisibilityChange:e.onVisibilityChange})});if(t.type==="camera"||t.type==="light"){let s=t.type==="camera"?(e.cameras||[])[t.targetCameraIndex]?.[t.projection]:(e.lightDefinitions||[])[t.targetLightIndex];if(!s)throw new Error(`Cannot find animation target ${t.pointer}`);let o=s;return t.type==="light"&&(t.property==="innerConeAngle"||t.property==="outerConeAngle")&&(s.spot||={},o=s.spot),new kr({name:t.pointer,times:t.sampler.input,values:t.sampler.output,interpolation:n,binding:xu(o,t.property,{id:t.pointer,component:t.type==="light"?t.component:void 0,onChange:t.type==="light"?e.onLightChange:void 0})})}let i=(e.materials||[])[t.targetMaterialIndex];if(!i)throw new Error(`Cannot find animation target material ${t.targetMaterialIndex} for ${t.pointer}`);return new kr({name:t.pointer,times:t.sampler.input,values:t.sampler.output,interpolation:n,binding:t.type==="material"?vu([...new Set([i,...e.materialInstances?.get(t.targetMaterialIndex)||[]])],t,t.pointer):_u([...new Set([i,...e.materialInstances?.get(t.targetMaterialIndex)||[]])],{...t,uniform:nl(t.textureSlot).uvTransformUniform},r,t.pointer)})}function gL(t,e){let r=t.get(e);if(!r)throw new Error(`Cannot find animation target node ${e}`);return r}var yh=class extends ro{constructor(e){let r=new un;super(e.animations.map((n,i)=>{let s=n.name||`Animation-${i}`;return new Tg({properties:e.properties,gltfNodeIdToNodeMap:e.gltfNodeIdToNodeMap,onVisibilityChange:e.onVisibilityChange,cameras:e.cameras,lightDefinitions:e.lightDefinitions,onLightChange:e.onLightChange,materials:e.materials,materialInstances:e.materialInstances,evaluateNodeTransforms:e.evaluateNodeTransforms,mixer:r,animation:{name:s,channels:n.channels}})}),r,e)}};function yL(t){switch(t){case"STEP":case"LINEAR":case"CUBICSPLINE":return t;default:throw new Error(`Unsupported animation interpolation: ${t}`)}}var Eg=[.5,.2,.01],bL="MSFT_lod";function u1(t,e){let r=typeof e=="number"?e:t.nodes.findIndex(u=>u===e),n=t.nodes[r];if(!n)return null;let i=n.extensions?.[bL];if(!i)return null;O(Array.isArray(i.ids)&&i.ids.length>0);let s=[r,...i.ids],o=new Set;for(let u of s)O(Number.isSafeInteger(u)&&u>=0&&u<t.nodes.length&&!o.has(u)),o.add(u);let c=vL(n.extras)?.MSFT_screencoverage,l=xL(s.length,Array.isArray(c)?c:void 0);return s.map((u,f)=>({level:f,nodeIndex:u,node:t.nodes[u],screenCoverage:l[f]}))}function vL(t){return _L(t)?t:typeof t=="string"?Object.fromEntries(Object.entries(t)):{}}function _L(t){return typeof t=="object"&&t!==null}function xL(t,e){return Array.from({length:t},(r,n)=>{let i=e?.[n]??Eg[n]??Eg[Eg.length-1]/2**(n-2);return O(Number.isFinite(i)&&i>0&&i<=1),i})}function Cg(t){let e=/^(.*)\/(0|[1-9]\d*)$/.exec(t);if(e){let r=/\/(centerOfMass|inertiaDiagonal|linearVelocity|angularVelocity|size)$/.test(e[1])?3:/\/inertiaOrientation$/.test(e[1])?4:0;if(Number(e[2])<r)return Cg(e[1])}return/^(?:\/extensions\/KHR_implicit_shapes)?\/shapes\/\d+\/(sphere\/radius|box\/size|(?:capsule|cylinder)\/(height|radiusBottom|radiusTop)|plane\/(sizeX|sizeZ|doubleSided))$/.test(t)||/^\/nodes\/\d+\/extensions\/KHR_physics_rigid_bodies\/(motion\/(isKinematic|mass|centerOfMass|inertiaDiagonal|inertiaOrientation|linearVelocity|angularVelocity|gravityFactor)|joint\/enableCollision)$/.test(t)||/^\/extensions\/KHR_physics_rigid_bodies\/physicsMaterials\/\d+\/(staticFriction|dynamicFriction|restitution)$/.test(t)||/^\/extensions\/KHR_physics_rigid_bodies\/physicsJoints\/\d+\/(limits\/\d+\/(min|max|stiffness|damping)|drives\/\d+\/(maxForce|positionTarget|velocityTarget|stiffness|damping))$/.test(t)}var SL={supportLevel:"none",standardStatus:"unknown",comment:"Not currently listed in the luma.gl glTF extension support registry."},f1={KHR_physics_rigid_bodies:{supportLevel:"none",standardStatus:"draft",comment:"The optional @luma.gl/engine/gltf/physics adapter validates a pinned subset; ordinary scenegraph loading does not execute physics."},KHR_implicit_shapes:{supportLevel:"none",standardStatus:"draft",comment:"The optional physics adapter supports sphere/box colliders; shapes alone do not define rendering or simulation."},EXT_lights_area:{supportLevel:"loader-only",standardStatus:"draft",comment:"Opt-in AreaLightController feeds the shared Light API. PBR supports four rect/disk lights with LTC diffuse, isotropic GGX and clearcoat; disks use a 32-gon and other lobes retain numerical integration. No shadows or indirect light; strict loading does not claim full draft conformance."},KHR_lightmap:{supportLevel:"loader-only",standardStatus:"draft",comment:"Draft irradiance rendering supports UV0/UV1, node overrides and atlas instances through individual draws. Strict required-extension loading does not claim full draft conformance."},KHR_billboard:{supportLevel:"loader-only",standardStatus:"draft",comment:"Optional BillboardController supports an explicit full-axis profile. Constrained-axis semantics remain ambiguous; strict required-extension loading does not claim full support."},KHR_audio_emitter:{supportLevel:"parsed-and-wired",standardStatus:"draft",comment:"Opt-in AudioController provides Web Audio playback; the application owns context activation and listener updates."},KHR_audio_environment:{supportLevel:"loader-only",standardStatus:"draft",comment:"Opt-in listener selection, environment zones, emitter sends and impulse-response or approximate parametric reverb. Doppler, air absorption and listener graph hooks remain unsupported."},KHR_audio_graph:{supportLevel:"loader-only",standardStatus:"draft",comment:"Opt-in AudioController implements a processing and scheduled-source profile; animation pointers and general pulse-width synthesis remain unsupported."},KHR_draco_mesh_compression:{supportLevel:"built-in",standardStatus:"ratified",comment:"Decoded by loaders.gl before luma.gl builds the scenegraph."},EXT_meshopt_compression:{supportLevel:"built-in",standardStatus:"ratified",comment:"EXT meshopt-compressed buffer views are decoded by loaders.gl before rendering."},KHR_meshopt_compression:{supportLevel:"built-in",standardStatus:"release-candidate",comment:"Decoded by loaders.gl v5 before luma.gl builds the scenegraph."},KHR_mesh_quantization:{supportLevel:"built-in",standardStatus:"ratified",comment:"Loader-materialized quantized accessors retain their typed values and normalization."},EXT_mesh_features:{supportLevel:"loader-only",standardStatus:"unknown",comment:"Feature identifiers are decoded by loaders.gl; automatic rendering and picking are application-owned."},EXT_structural_metadata:{supportLevel:"loader-only",standardStatus:"unknown",comment:"Structural metadata is decoded by loaders.gl; automatic rendering and querying are application-owned."},KHR_gaussian_splatting:{supportLevel:"none",standardStatus:"ratified",comment:"A splat adapter exists, but ordinary glTF scene creation does not integrate it."},KHR_interactivity:{supportLevel:"none",standardStatus:"ratified",comment:"The subset interpreter is not integrated into ordinary glTF scene creation."},KHR_node_selectability:{supportLevel:"none",standardStatus:"ratified",comment:"Authored selection semantics are not wired into scene picking."},KHR_node_hoverability:{supportLevel:"none",standardStatus:"ratified",comment:"Authored hover semantics are not wired into pointer dispatch."},KHR_lights_punctual:{supportLevel:"built-in",standardStatus:"ratified",comment:"Parsed into luma.gl Light objects."},KHR_materials_unlit:{supportLevel:"built-in",standardStatus:"ratified",comment:"Unlit materials bypass the default lighting path."},KHR_materials_emissive_strength:{supportLevel:"built-in",standardStatus:"ratified",comment:"Applied by the stock PBR shader."},KHR_texture_basisu:{supportLevel:"built-in",standardStatus:"ratified",comment:"BasisU / KTX2 textures pass through when the device supports them."},KHR_texture_transform:{supportLevel:"built-in",standardStatus:"ratified",comment:"Per-slot UV transforms and animated pointers are applied at runtime; avoid duplicate legacy loader-side baking."},EXT_texture_webp:{supportLevel:"loader-only",standardStatus:"ratified",comment:"Texture source is resolved during load; final support depends on browser and device decode support."},EXT_texture_avif:{supportLevel:"none",standardStatus:"unknown",comment:"Source selection depends on the loaders.gl version and decoder; luma.gl does not independently resolve AVIF sources."},KHR_materials_specular:{supportLevel:"built-in",standardStatus:"ratified",comment:"The stock shader now applies specular factors and textures to the dielectric F0 term."},KHR_materials_ior:{supportLevel:"built-in",standardStatus:"ratified",comment:"The stock shader now drives dielectric reflectance from the glTF IOR value."},KHR_materials_transmission:{supportLevel:"built-in",standardStatus:"ratified",comment:"The stock shader now applies transmission to the base layer and exposes transparency through alpha, without a scene-color refraction buffer."},KHR_materials_volume:{supportLevel:"built-in",standardStatus:"ratified",comment:"Thickness and attenuation now tint transmitted light in the stock shader."},KHR_materials_clearcoat:{supportLevel:"built-in",standardStatus:"ratified",comment:"The stock shader now adds a secondary clearcoat specular lobe."},KHR_materials_sheen:{supportLevel:"built-in",standardStatus:"ratified",comment:"The stock shader now adds a sheen lobe for cloth-like materials."},KHR_materials_iridescence:{supportLevel:"built-in",standardStatus:"ratified",comment:"The stock shader now tints specular response with a view-dependent thin-film iridescence approximation."},KHR_materials_anisotropy:{supportLevel:"built-in",standardStatus:"ratified",comment:"The stock shader now shapes highlights and IBL response with an anisotropy-direction approximation."},KHR_materials_pbrSpecularGlossiness:{supportLevel:"loader-only",standardStatus:"archived",comment:"Extension data can be loaded, but it is not translated into the default metallic-roughness material path."},KHR_materials_variants:{supportLevel:"parsed-and-wired",standardStatus:"ratified",comment:"Primitive material variants can be selected and restored on the generated scenegraph."},EXT_mesh_gpu_instancing:{supportLevel:"built-in",standardStatus:"ratified",comment:"Accessor-backed instance transforms use one instanced draw per source primitive."},KHR_node_visibility:{supportLevel:"parsed-and-wired",standardStatus:"ratified",comment:"Recursive node visibility controls rendered geometry, punctual lights, and animation."},KHR_animation_pointer:{supportLevel:"parsed-and-wired",standardStatus:"ratified",comment:"Node transforms, morph weights and visibility, material factors, texture transforms, camera projections, and punctual lights are wired to runtime updates."},EXT_materials_bump:{supportLevel:"built-in",standardStatus:"draft",comment:"The experimental bump-map draft perturbs the canonical surface normal from a linear height texture."},KHR_materials_diffuse_transmission:{supportLevel:"built-in",standardStatus:"release-candidate",comment:"The Khronos release candidate adds energy-conserving back-lit diffuse transmission and independent color/factor textures."},KHR_materials_dispersion:{supportLevel:"parsed-and-wired",standardStatus:"ratified",comment:"The canonical PBR shader separates red, green, and blue transmission using wavelength-dependent refraction."},KHR_materials_scatter:{supportLevel:"loader-only",standardStatus:"draft",comment:"Thin-wall rendering supports transmission-gated forward/backward diffuse scattering, alpha strength textures and sRGB scatter color. Volumes use the draft-permitted surface approximation with sampled thickness; strict required-extension loading does not claim full draft conformance."},KHR_materials_volume_scatter:{supportLevel:"parsed-and-wired",standardStatus:"draft",comment:"The unratified volume-scattering draft is approximated per surface; random-walk and screen-space diffusion are not implemented."},KHR_xmp:{supportLevel:"none",standardStatus:"archived",comment:"Metadata payloads remain in the loaded glTF, but luma.gl does not interpret them."},KHR_xmp_json_ld:{supportLevel:"parsed-and-wired",standardStatus:"ratified",comment:"XMP packet references are available through scene metadata."},EXT_lights_image_based:{supportLevel:"none",standardStatus:"multi-vendor",comment:"Use loadPBREnvironment() or custom environment setup instead."},EXT_texture_video:{supportLevel:"none",standardStatus:"multi-vendor",comment:"Video textures are not created automatically by the stock pipeline."},MSFT_lod:{supportLevel:"parsed-and-wired",standardStatus:"vendor",comment:"Node levels are parsed and selected by opt-in animated crowds; material LOD and GPU-driven selection are not implemented."}};function Lg(t,e){let r=Array.from(AL(t)).sort(),n=new Set(t.extensionsRequired||[]),i=r.map(s=>{let o=f1[s]||SL,a=ML(s,o,t,e);return[s,{extensionName:s,required:n.has(s),supported:TL(a.supportLevel),supportLevel:a.supportLevel,standardStatus:o.standardStatus,comment:a.comment}]});return new Map(i)}function wL(t,e){return Array.from(Lg(t,e).values()).filter(r=>r.required&&!r.supported)}function h1(t,e){let r=wL(t,e);if(r.length)throw new Error(`Unsupported required glTF extensions: ${r.map(n=>n.extensionName).join(", ")}. ${r.map(n=>`${n.extensionName}: ${n.comment}`).join(" ")}`)}function ML(t,e,r,n){if(t!=="KHR_texture_basisu"||!n)return e;let s=IL(r).find(o=>o===null||!n.isTextureFormatSupported(o));return s===void 0?e:{supportLevel:"none",comment:s===null?`The ${n.type} device cannot use a BasisU texture whose transcoded GPU format is missing.`:`The ${n.type} device does not support the transcoded BasisU texture format '${s}'.`}}function IL(t){let e=[];for(let r of t.textures||[]){let n=r?.source?.image;if(!n?.compressed)continue;let i=Array.isArray(n.data)?n.data[0]:Array.isArray(n.mipmaps)?n.mipmaps[0]:void 0;e.push(i?.textureFormat??null)}return e}function Rg(t){return f1[t]||null}function AL(t){let e=t,r=new Set;return bh(r,t.extensionsUsed),bh(r,t.extensionsRequired),bh(r,e.extensionsRemoved),bh(r,Object.keys(t.extensions||{})),(e.lights?.length||(t.nodes||[]).some(n=>"light"in n))&&r.add("KHR_lights_punctual"),(t.materials||[]).some(n=>{let i=n;return i.unlit||i.extensions?.KHR_materials_unlit})&&r.add("KHR_materials_unlit"),r}function bh(t,e=[]){for(let r of e)t.add(r)}function TL(t){return t==="built-in"||t==="parsed-and-wired"}function d1(t){let e=t.animations||[],r=new Map,n=new Map;return e.flatMap((i,s)=>{let o=i.name||`Animation-${s}`,a=new Map,c=i.channels.flatMap(({sampler:l,target:u})=>{let f=FL(t,u),h=`${l}:${f??0}`,d=a.get(h);if(!d){let m=i.samplers[l];if(!m)throw new Error(`Cannot find animation sampler ${l}`);let{input:g,interpolation:b="LINEAR",output:v}=m,y=GL(t.accessors[g],r),x=zL(t.accessors[v],n);d={input:y,interpolation:b,output:f!==void 0?NL(x,y.length,b,f):x},a.set(h,d)}let p=EL(t,u,d);return p?[p]:[]});return c.length?[{name:o,channels:c}]:[]})}function EL(t,e,r){if(e.path==="pointer")return CL(t,e,r);let n=p1(e.path);if(!n)return null;let i=t.nodes[e.node??0];if(!i)throw new Error(`Cannot find animation target ${e.node}`);return{type:"node",sampler:r,targetNodeId:i.id,path:n}}function CL(t,e,r){let n=e.extensions?.KHR_animation_pointer?.pointer;if(typeof n!="string"||!n.startsWith("/"))return Y.warn("KHR_animation_pointer channel is missing a valid JSON pointer and will be skipped")(),null;if(Cg(n)){if(/(isKinematic|enableCollision)$/.test(n)&&r.interpolation!=="STEP")throw new Error("Boolean physics channels require STEP interpolation");return{type:"property",pointer:n,sampler:r}}let i=VL(n);switch(i[0]){case"nodes":return BL(t,i,r,n);case"materials":return DL(t,i,r,n);case"cameras":return LL(t,i,r,n);case"extensions":if(i[1]==="KHR_lights_punctual")return RL(t,i,r,n);break;default:break}return Ni(n,`top-level target "${i[0]}" has no runtime animation mapping`),null}function LL(t,e,r,n){let i=Number(e[1]),s=t.cameras?.[i],o=e[2],a=e[3],c=["aspectRatio","yfov","znear","zfar"],l=["xmag","ymag","znear","zfar"];return e.length!==4||!Number.isInteger(i)||!s||o!=="perspective"&&o!=="orthographic"||s.type!==o||!(o==="perspective"?c:l).includes(a)?(Ni(n,"camera pointers must target a supported projection property"),null):{type:"camera",sampler:r,pointer:n,targetCameraIndex:i,projection:o,property:a}}function RL(t,e,r,n){let i=Number(e[3]),s=t.lights||t.extensions?.KHR_lights_punctual?.lights,o=e[4]==="spot",a=o?e[5]:e[4],c=!o&&a==="color"?e[5]:void 0,l=["color","intensity","range","innerConeAngle","outerConeAngle"],u=o||c!==void 0?6:5;return e[2]!=="lights"||e.length!==u||!Number.isInteger(i)||!Array.isArray(s)||!s[i]||!l.includes(a)||o&&a!=="innerConeAngle"&&a!=="outerConeAngle"||c!==void 0&&(!/^[0-2]$/.test(c)||a!=="color")?(Ni(n,"punctual-light pointers must target supported typed light properties"),null):{type:"light",sampler:r,pointer:n,targetLightIndex:i,property:a,...c===void 0?{}:{component:Number(c)}}}function BL(t,e,r,n){let i=e.length===5&&e[2]==="extensions"&&e[3]==="KHR_node_visibility"&&e[4]==="visible",s=e.length===5&&e[2]==="extensions"&&e[3]==="KHR_node_selectability"&&e[4]==="selectable",o=e.length===5&&e[2]==="extensions"&&e[3]==="KHR_node_hoverability"&&e[4]==="hoverable",a=i||s||o;if(e.length!==3&&!a)return Ni(n,"node pointers must target transforms, morph weights, visibility, selectability, or hoverability"),null;let c=Number(e[1]),l=t.nodes[c];if(!Number.isInteger(c)||!l)return Y.warn(`KHR_animation_pointer target ${n} references a missing node and will be skipped`)(),null;if(a&&r.interpolation!=="STEP")return Ni(n,"boolean node animation requires STEP interpolation"),null;let u=i?"visibility":s?"selectable":o?"hoverable":p1(e[2]);return u?{type:"node",sampler:r,targetNodeId:l.id,path:u}:(Ni(n,`node property "${e[2]}" has no runtime animation mapping`),null)}function FL(t,e){let r;if(e.path==="weights")r=e.node;else if(e.path==="pointer"){let s=e.extensions?.KHR_animation_pointer?.pointer,o=typeof s=="string"?/^\/nodes\/(\d+)\/weights$/.exec(s):null;if(!o)return;r=Number(o[1])}else return;let n=t.nodes[r??0],i=typeof n?.mesh=="number"?t.meshes[n.mesh]:n?.mesh;return n?.weights?.length||i?.weights?.length||i?.primitives?.[0]?.targets?.length||1}function NL(t,e,r,n){let i=r==="CUBICSPLINE"?3:1,s=t.length/(Math.max(e,1)*i),o=n>1?n:Number.isInteger(s)&&s>1?s:n;if(o<=1)return t;let a=t.flat(),c=[];for(let l=0;l<a.length;l+=o)c.push(a.slice(l,l+o));return c}function DL(t,e,r,n){if(e.length<3)return Ni(n,"material pointers must include a material index and target property path"),null;let i=Number(e[1]),s=t.materials[i];if(!Number.isInteger(i)||!s)return Y.warn(`KHR_animation_pointer target ${n} references a missing material and will be skipped`)(),null;let o=PL(s,e.slice(2));return"reason"in o?(Ni(n,o.reason),null):{sampler:r,pointer:n,targetMaterialIndex:i,...o}}function p1(t){switch(t){case"translation":case"rotation":case"scale":case"weights":return t;default:return null}}function PL(t,e){let r=OL(t,e);if(!("reason"in r)||r.reason!=="not-a-texture-transform-target")return r;switch(e.join("/")){case"pbrMetallicRoughness/baseColorFactor":return t.pbrMetallicRoughness?{type:"material",property:"baseColorFactor"}:{reason:Ne(e)};case"pbrMetallicRoughness/metallicFactor":return t.pbrMetallicRoughness?{type:"material",property:"metallicRoughnessValues",component:0}:{reason:Ne(e)};case"pbrMetallicRoughness/roughnessFactor":return t.pbrMetallicRoughness?{type:"material",property:"metallicRoughnessValues",component:1}:{reason:Ne(e)};case"normalTexture/scale":return t.normalTexture?{type:"material",property:"normalScale"}:{reason:Ne(e)};case"occlusionTexture/strength":return t.occlusionTexture?{type:"material",property:"occlusionStrength"}:{reason:Ne(e)};case"emissiveFactor":return{type:"material",property:"emissiveFactor"};case"alphaCutoff":return{type:"material",property:"alphaCutoff"};case"extensions/KHR_materials_specular/specularFactor":return t.extensions?.KHR_materials_specular?{type:"material",property:"specularIntensityFactor"}:{reason:Ne(e)};case"extensions/KHR_materials_specular/specularColorFactor":return t.extensions?.KHR_materials_specular?{type:"material",property:"specularColorFactor"}:{reason:Ne(e)};case"extensions/KHR_materials_ior/ior":return t.extensions?.KHR_materials_ior?{type:"material",property:"ior"}:{reason:Ne(e)};case"extensions/EXT_materials_bump/bumpFactor":return t.extensions?.EXT_materials_bump?{type:"material",property:"bumpFactor"}:{reason:Ne(e)};case"extensions/KHR_materials_diffuse_transmission/diffuseTransmissionFactor":return t.extensions?.KHR_materials_diffuse_transmission?{type:"material",property:"diffuseTransmissionFactor"}:{reason:Ne(e)};case"extensions/KHR_materials_diffuse_transmission/diffuseTransmissionColorFactor":return t.extensions?.KHR_materials_diffuse_transmission?{type:"material",property:"diffuseTransmissionColorFactor"}:{reason:Ne(e)};case"extensions/KHR_materials_scatter/scatterStrengthFactor":return t.extensions?.KHR_materials_scatter?{type:"material",property:"scatterStrengthFactor"}:{reason:Ne(e)};case"extensions/KHR_materials_scatter/multiscatterColorFactor":case"extensions/KHR_materials_scatter/multiscatterColor":return t.extensions?.KHR_materials_scatter?{type:"material",property:"multiscatterColorFactor"}:{reason:Ne(e)};case"extensions/KHR_materials_scatter/scatterAnisotropy":return t.extensions?.KHR_materials_scatter?{type:"material",property:"scatterAnisotropy"}:{reason:Ne(e)};case"extensions/KHR_materials_volume_scatter/multiscatterColorFactor":case"extensions/KHR_materials_volume_scatter/multiscatterColor":return t.extensions?.KHR_materials_volume_scatter?{type:"material",property:"multiscatterColorFactor"}:{reason:Ne(e)};case"extensions/KHR_materials_volume_scatter/scatterAnisotropy":return t.extensions?.KHR_materials_volume_scatter?{type:"material",property:"scatterAnisotropy"}:{reason:Ne(e)};case"extensions/KHR_materials_dispersion/dispersion":return t.extensions?.KHR_materials_dispersion?{type:"material",property:"dispersion"}:{reason:Ne(e)};case"extensions/KHR_materials_transmission/transmissionFactor":return t.extensions?.KHR_materials_transmission?{type:"material",property:"transmissionFactor"}:{reason:Ne(e)};case"extensions/KHR_materials_volume/thicknessFactor":return t.extensions?.KHR_materials_volume?{type:"material",property:"thicknessFactor"}:{reason:Ne(e)};case"extensions/KHR_materials_volume/attenuationDistance":return t.extensions?.KHR_materials_volume?{type:"material",property:"attenuationDistance"}:{reason:Ne(e)};case"extensions/KHR_materials_volume/attenuationColor":return t.extensions?.KHR_materials_volume?{type:"material",property:"attenuationColor"}:{reason:Ne(e)};case"extensions/KHR_materials_clearcoat/clearcoatFactor":return t.extensions?.KHR_materials_clearcoat?{type:"material",property:"clearcoatFactor"}:{reason:Ne(e)};case"extensions/KHR_materials_clearcoat/clearcoatRoughnessFactor":return t.extensions?.KHR_materials_clearcoat?{type:"material",property:"clearcoatRoughnessFactor"}:{reason:Ne(e)};case"extensions/KHR_materials_sheen/sheenColorFactor":return t.extensions?.KHR_materials_sheen?{type:"material",property:"sheenColorFactor"}:{reason:Ne(e)};case"extensions/KHR_materials_sheen/sheenRoughnessFactor":return t.extensions?.KHR_materials_sheen?{type:"material",property:"sheenRoughnessFactor"}:{reason:Ne(e)};case"extensions/KHR_materials_iridescence/iridescenceFactor":return t.extensions?.KHR_materials_iridescence?{type:"material",property:"iridescenceFactor"}:{reason:Ne(e)};case"extensions/KHR_materials_iridescence/iridescenceIor":return t.extensions?.KHR_materials_iridescence?{type:"material",property:"iridescenceIor"}:{reason:Ne(e)};case"extensions/KHR_materials_iridescence/iridescenceThicknessMinimum":return t.extensions?.KHR_materials_iridescence?{type:"material",property:"iridescenceThicknessRange",component:0}:{reason:Ne(e)};case"extensions/KHR_materials_iridescence/iridescenceThicknessMaximum":return t.extensions?.KHR_materials_iridescence?{type:"material",property:"iridescenceThicknessRange",component:1}:{reason:Ne(e)};case"extensions/KHR_materials_anisotropy/anisotropyStrength":return t.extensions?.KHR_materials_anisotropy?{type:"material",property:"anisotropyStrength"}:{reason:Ne(e)};case"extensions/KHR_materials_anisotropy/anisotropyRotation":return t.extensions?.KHR_materials_anisotropy?{type:"material",property:"anisotropyRotation"}:{reason:Ne(e)};case"extensions/KHR_materials_emissive_strength/emissiveStrength":return t.extensions?.KHR_materials_emissive_strength?{type:"material",property:"emissiveStrength"}:{reason:Ne(e)};default:return{reason:Ne(e)}}}function OL(t,e){let r=e.lastIndexOf("extensions");if(r<0||e[r+1]!=="KHR_texture_transform"||r<1)return{reason:"not-a-texture-transform-target"};let n=qx(e.slice(0,r));if(!n)return{reason:kL(e.slice(0,r))};let i=UL(t,n.pathSegments);if(!i)return{reason:`texture-transform target "${e.slice(0,r).join("/")}" does not exist on the referenced material`};let s=e[r+2];if(s==="texCoord")return{reason:"animated KHR_texture_transform.texCoord is unsupported because texCoord selection is structural, not a runtime float/vector update"};if(s!=="offset"&&s!=="rotation"&&s!=="scale")return{reason:`KHR_texture_transform property "${s}" is not animatable; supported properties are offset, rotation, and scale`};let o=e[r+3];if(e.length>r+4)return{reason:`KHR_texture_transform.${s} does not support nested property paths`};let a;if(o!==void 0){if(a=Number(o),s==="rotation")return{reason:"KHR_texture_transform.rotation does not support component indices"};if(!Number.isInteger(a)||a<0||a>1)return{reason:`KHR_texture_transform.${s} component index "${o}" is invalid; only 0 and 1 are supported`}}return{type:"textureTransform",textureSlot:n.slot,path:s,component:a,baseTransform:Es(i)}}function UL(t,e){let r=t;for(let n of e)if(r=r?.[n],!r)return null;return r}function VL(t){return t.slice(1).split("/").map(e=>e.replace(/~1/g,"/").replace(/~0/g,"~"))}function Ne(t){let e=m1(t);if(e){let r=Rg(e);if(r?.supportLevel==="none")return`${e} is referenced by this pointer, but ${r.comment.charAt(0).toLowerCase()}${r.comment.slice(1)}`}return`no runtime target exists for material property "${t.join("/")}"`}function kL(t){let e=m1(t);if(e){let r=Rg(e);if(r?.supportLevel==="none")return`${e} is referenced by this pointer, but ${r.comment.charAt(0).toLowerCase()}${r.comment.slice(1)}`}return`texture-transform target "${t.join("/")}" has no runtime texture-slot mapping`}function m1(t){let e=t.indexOf("extensions"),r=t[e+1];return e>=0&&r?r:null}function Ni(t,e){Y.warn(`KHR_animation_pointer target ${t} will be skipped because ${e}`)()}function GL(t,e){if(e.has(t))return e.get(t);let{value:r,components:n}=g1(t);il(n===1,"accessorToJsArray1D must have exactly 1 component");let i=Array.from(r);return e.set(t,i),i}function zL(t,e){if(e.has(t))return e.get(t);let{value:r,components:n}=g1(t);il(n>=1,"accessorToJsArray2D must have at least 1 component");let i=[];for(let s=0;s<r.length;s+=n)i.push(Array.from(r.slice(s,s+n)));return e.set(t,i),i}function g1(t){if(t.value)return il(!(t.value instanceof BigInt64Array)&&!(t.value instanceof BigUint64Array),"glTF animation accessors cannot use BigInt component arrays"),{value:t.value,components:t.components};let e=t.bufferView?.data;il(e!==void 0),il(t.componentType===5126);let r=t.type==="SCALAR"?1:Number(t.type.slice(3));return{value:new Float32Array(e.buffer,e.byteOffset+(t.byteOffset||0),t.count*r),components:r}}function il(t,e){if(!t)throw new Error(e)}function y1(t,e,r){if(e.enabled===!1||!t.animations?.length)return Vl([],[],e,r);let n=t.animations.map((a,c)=>{let l=0;for(let u of a.samplers||[])for(let f of t.accessors[u.input]?.value||[]){let h=Number(f);if(!Number.isFinite(h)||h<0)return{name:a.name||`Animation-${c}`,duration:NaN};l=Math.max(l,h)}return{name:a.name||`Animation-${c}`,duration:l}}),i=Math.max(0,...(t.skins||[]).map(a=>a.joints.length)),s=new Map;for(let a of t.nodes)a.mesh&&s.set(a.mesh.id,(s.get(a.mesh.id)||0)+1);let o=t.meshes.flatMap(a=>a.primitives.map(c=>({jointCount:c.attributes.JOINTS_0&&c.attributes.WEIGHTS_0?i:0,morphTargetCount:c.targets?.length||0,count:Math.max(1,s.get(a.id)||0)})));return Vl(n,o,e,r)}function b1(t,e){let r=new Map,n=new Set;for(let s of t.nodes){if(s.extensions?.EXT_mesh_gpu_instancing||s.scale?.some(o=>o===0)||s.matrix&&new z(s.matrix).determinant()===0)return!1;(s.camera||typeof s.light=="number"||s.extensions?.KHR_lights_punctual)&&n.add(s.id);for(let o of s.children||[]){let a=r.get(o.id)||[];a.push(s.id),r.set(o.id,a)}}for(let s of n)for(let o of r.get(s)||[])n.add(o);let i=new Map(t.nodes.map(s=>[s.id,s]));return!e.some(s=>s.channels.some(o=>o.type==="node"&&o.path!=="weights"&&o.path!=="visibility"&&(n.has(o.targetNodeId)||o.path==="scale"&&(o.sampler.interpolation==="CUBICSPLINE"||o.sampler.output.some(a=>a.some((c,l)=>Math.sign(c)!==Math.sign(i.get(o.targetNodeId)?.scale?.[l]??1)))))))}function v1(t,e){let r=new Set;for(let a of t.scenes)a.preorderTraversal(c=>{c instanceof Ee&&r.add(c)});let n=[...r].flatMap(a=>{let c=a.userData.gltfMesh;return c instanceof Ee?c.children.flatMap(l=>l instanceof ot&&l.gpuAnimation?[{node:a,resources:l.gpuAnimation,relativeToBindPose:!0}]:[]):[]}),{animator:i}=t,s=tp({scenes:t.scenes,clips:i.getAnimations().map(a=>a.sourceClip),skins:t.skins.bindings,layout:e,targets:n}),o=()=>s(i);o(),i.setUpdateHandler(o)}function _1(t,e){let n=(t.extensions?.KHR_materials_variants?.variants||[]).map((o,a)=>({name:o.name||`Variant-${a}`,index:a})),i=new Set,s=[];for(let o of e)o.preorderTraversal(a=>{if(!(a instanceof ot)||i.has(a))return;let c=a.userData.gltfMaterialVariants;c&&(i.add(a),s.push({modelNode:a,...c}))});return{variants:n,bindings:s}}function Bg(t){let e=[];return t.gltf.nodes.forEach((r,n)=>{let i=r.extensions?.KHR_billboard;if(!i)return;let s=t.gltfNodeIndexToNodeMap.get(n);O(s);let o=i.rotationAxis||["X","Y","Z"];O(o==="y"?t.allowLegacyYAxis===!0:o.length===3&&new Set(o).size===3&&o.every(a=>["X","Y","Z"].includes(a))),e.push({node:s,definition:{...i,...i.viewDirection?{viewDirection:[...i.viewDirection]}:{},...i.up?{up:[...i.up]}:{},rotationAxis:i.rotationAxis==="y"?"y":"all"},matrixAuthored:!!r.matrix})}),{scenes:t.scenes,bindings:e}}var vh=class extends Va{nodeOwner=new class extends He{}({owner:this});constructor(e){super();try{e(this,this.nodeOwner)}catch(r){try{this.destroy()}catch(n){throw new AggregateError([r,n],"glTF conversion and cleanup failed")}throw r}}onBeforeDestroy(){try{this.skins?.destroy()}finally{try{this.billboards?.destroy()}finally{this.destroyResourceIfOwned(this.nodeOwner)}}}};function Fg(t,e,r){return new vh((n,i)=>jL(n,i,t,e,r))}function jL(t,e,r,n,i){let s=Gx(n);i?.strictExtensions&&h1(n,r);for(let M of n.nodes)if(M.boundingVolume&&!n.shapes?.[M.boundingVolume.shape])throw new Error("glTF boundingVolume refers to a missing shape");if(i?.billboards){let M=new Map;n.nodes.forEach((D,W)=>{D.extensions?.KHR_billboard&&M.set(W,new Ee)}),new Zi(Bg({gltf:n,scenes:[],gltfNodeIndexToNodeMap:M,allowLegacyYAxis:i.billboards.allowLegacyYAxis})).destroy()}let o=d1(n),a=i?.gpuAnimation?y1(n,i.gpuAnimation,r):null;a?.layout&&(!b1(n,o)||a.layout.clips.length!==o.length||new Set(o.map(M=>M.name)).size!==o.length)&&(a.layout=null,a.fallbackReason="unsupported-scene");let c=a?.layout,l=c?{...i,scenegraphGPUAnimation:{layout:c,jointCount:Math.max(0,...(n.skins||[]).map(M=>M.joints.length))}}:i,{scenes:u,materials:f,gltfMeshIdToNodeMap:h,gltfNodeIdToNodeMap:d,gltfNodeIndexToNodeMap:p,materialInstances:m}=a1(r,n,l,t,e);t.scenes=u,t.defaultSceneIndex=Math.max(0,n.scenes.indexOf(n.scene)),t.nodesByIndex=p,t.nodesById=d;let g=new Map;for(let[M,A]of p){let D=A.userData.gltfMesh;D instanceof Ee&&g.set(A,{group:D,primitiveIndexCounts:n.nodes[M].mesh?.primitives.map(W=>W.indices?.count||W.indices?.value?.length)})}if(t.meshesByNode=g,i?.compileNodeLODs){let M=new Map;for(let A of p.keys()){let D=u1(n,A);D&&M.set(A,D.map(({nodeIndex:W,screenCoverage:Fe})=>({nodeIndex:W,screenCoverage:Fe})))}t.lodLevelsByNodeIndex=M}let b=i?.billboards?new Zi(Bg({gltf:n,scenes:u,gltfNodeIndexToNodeMap:p,allowLegacyYAxis:i.billboards.allowLegacyYAxis})):null;t.billboards=b,u.forEach((M,A)=>{let D=s.get("scene",A);D&&(M.metadata.xmp=D);let W=n.scenes[A]?.extensions?.FB_geometry_metadata;W&&(M.metadata["fb:geometry"]=W)});let v=new Map;n.meshes.forEach((M,A)=>{let D=s.get("mesh",A);if(!D)return;v.set(M.id,D);let W=h.get(M.id);W&&(W.metadata.xmp=D)}),p.forEach((M,A)=>{let D=s.get("node",A);D&&(M.metadata.xmp=D);let W=n.nodes[A]?.boundingVolume;if(W){let j=n.shapes[W.shape];M.metadata.boundingVolume=structuredClone({volume:W,shape:j})}if(!v.size)return;let Fe=n.nodes[A]?.mesh,ue=Fe&&v.get(Fe.id),ye=M.userData.gltfMesh;ue&&ye instanceof Ee&&(ye.metadata.xmp=ue)}),f.forEach((M,A)=>{let D=s.get("material",A);if(D){M.metadata.xmp=D;for(let W of m.get(A)||[])W.metadata.xmp=D}});let y=zx(n,p),x=new ao(y.declarations.map(M=>M.joint)),w=(n.lights||n.extensions?.KHR_lights_punctual?.lights||[]).map(M=>({...M,...Array.isArray(M.color)?{color:[...M.color]}:{},...M.spot?{spot:{...M.spot}}:{}})),E=(n.cameras||[]).map(M=>{let A={...M};return M.perspective&&(A.perspective={...M.perspective}),M.orthographic&&(A.orthographic={...M.orthographic}),A}),L=l1(n.nodes,d,w),R=new Ua(L,i?.useByteColors??!0),N=R.lights,P=()=>R.update(),F=new yh({onVisibilityChange:P,onLightChange:P,properties:i?.properties??void 0,cameras:E,lightDefinitions:w,animations:o,gltfNodeIdToNodeMap:t.nodesById,materials:f,materialInstances:m,...c?{autoplay:"first",evaluateNodeTransforms:!1}:{}}),k=new oo(_1(n,u)),U=Lg(n,r),I=new so(jx({device:r,gltf:n,scenes:u,gltfNodeIndexToNodeMap:p}));t.skins=I;for(let M of I.bindings)for(let A of M.models){if(!A.bounds||!M.joints.length)continue;let D=pi();for(let W=0;W<M.joints.length;W++)mi(D,A.bounds,M.jointMatrices.subarray(W*16,W*16+16));A.bounds=D}let T=u.map(M=>x1(M.getBounds())),C=HL(T);F.setUpdateHandler(()=>{I.update(),L.length&&P()});let B=new Set;for(let M of u)M.preorderTraversal(A=>{A instanceof ot&&A.userData.morphTargets&&B.add(A)});Object.assign(t,{metadata:s,materials:f,billboards:b,variants:k,joints:x,jointIssues:y.issues,cameras:E,animator:F,animations:o,animationStats:{mode:c?"gpu":"cpu",...c?{sampleRate:c.sampleRate}:{},frameCount:c?.frameCount||0,clipCount:c?.clips.length||0,morphGroupCount:B.size,estimatedByteLength:a?.estimatedByteLength||0,...a?.fallbackReason?{fallbackReason:a.fallbackReason}:{}},lights:N,punctualLights:R,extensionSupport:U,sceneBounds:T,modelBounds:C,gltfMeshIdToNodeMap:h,gltfNodeIdToNodeMap:d,gltfNodeIndexToNodeMap:p,skins:I,gltf:n}),c&&v1(t,c)}function x1(t){if(!t)return{bounds:null,center:[0,0,0],size:[0,0,0],radius:.5,recommendedOrbitDistance:1};let e=[[t[0][0],t[0][1],t[0][2]],[t[1][0],t[1][1],t[1][2]]],r=[e[1][0]-e[0][0],e[1][1]-e[0][1],e[1][2]-e[0][2]],n=[e[0][0]+r[0]*.5,e[0][1]+r[1]*.5,e[0][2]+r[2]*.5],i=Math.max(r[0],r[1],r[2])*.5,s=Math.max(.5*Math.hypot(r[0],r[1],r[2]),.001);return{bounds:e,center:n,size:r,radius:s,recommendedOrbitDistance:Math.max(Math.max(i,.001)/Math.tan(Math.PI/6)*1.15,s*1.1)}}function HL(t){let e=null;for(let r of t)if(r.bounds){if(!e){e=[[...r.bounds[0]],[...r.bounds[1]]];continue}for(let n=0;n<3;n++)e[0][n]=Math.min(e[0][n],r.bounds[0][n]),e[1][n]=Math.max(e[1][n],r.bounds[1][n])}return x1(e)}var $L={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5124:Int32Array,5125:Uint32Array,5126:Float32Array,5130:Float64Array,5131:jh(),5134:BigInt64Array,5135:BigUint64Array};function Ng(t,e){let r=$L[t.componentType];O(r);let n=t.count*t.components*r.BYTES_PER_ELEMENT;return O(n>=0&&n<=e.byteLength),{ArrayType:r,byteLength:n}}function S1(t,e,r){return new Uint8Array(t,e,r).slice().buffer}function Dg(t,e,r=t.byteOffset||0,n=t.count){let{ArrayType:i}=Ng(t,e),o={MAT2:2,MAT3:3,MAT4:4}[t.type],a=o||1,c=t.components/a*t.bytesPerComponent,l=o?Math.ceil(c/4)*4:c,u=e.byteStride||a*l,f=n>0?(n-1)*u+(a-1)*l+c:0;O(r>=0&&r+f<=e.byteLength);let h=e.buffer,d=e.byteOffset||0;O(d>=0&&d+e.byteLength<=h.byteLength);let p=new Uint8Array(h.arrayBuffer,h.byteOffset+d+r,f),m=new Uint8Array(n*t.bytesPerElement);for(let g=0;g<n;g++)for(let b=0;b<a;b++){let v=g*u+b*l,y=g*t.bytesPerElement+b*c;m.set(p.subarray(v,v+c),y)}return new i(m.buffer)}var WL={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},qL={5120:1,5121:1,5122:2,5123:2,5124:4,5125:4,5126:4,5130:8,5131:2,5134:8,5135:8},Or={TEXTURE_MAG_FILTER:10240,TEXTURE_MIN_FILTER:10241,TEXTURE_WRAP_S:10242,TEXTURE_WRAP_T:10243,REPEAT:10497,LINEAR:9729,NEAREST_MIPMAP_LINEAR:9986},w1={magFilter:Or.TEXTURE_MAG_FILTER,minFilter:Or.TEXTURE_MIN_FILTER,wrapS:Or.TEXTURE_WRAP_S,wrapT:Or.TEXTURE_WRAP_T},KL={[Or.TEXTURE_MAG_FILTER]:Or.LINEAR,[Or.TEXTURE_MIN_FILTER]:Or.NEAREST_MIPMAP_LINEAR,[Or.TEXTURE_WRAP_S]:Or.REPEAT,[Or.TEXTURE_WRAP_T]:Or.REPEAT};function XL(){return{id:"default-sampler",parameters:KL}}function M1(t){return qL[t]}function I1(t){return WL[t]}var Pg=class{json;buffers=[];images=[];postProcess(e){let{json:r,buffers:n=[],images:i=[]}=e;O(r);let s=Math.max(r.buffers?.length||0,n.length);return this.buffers=Array.from({length:s},(o,a)=>({...r.buffers?.[a]||{},...n[a]||{}})),this.images=i,this.json=this._resolveTree(e.json),this.json.buffers=this.buffers,this.json.gaussianSplatPrimitives=e.gaussianSplatPrimitives,this.json}_resolveTree(e){let r={...e,accessors:e.accessors??[],animations:e.animations??[],buffers:e.buffers??[],bufferViews:e.bufferViews??[],cameras:e.cameras??[],images:e.images??[],materials:e.materials??[],meshes:e.meshes??[],nodes:e.nodes??[],samplers:e.samplers??[],scenes:e.scenes??[],skins:e.skins??[],textures:e.textures??[],extensionsUsed:e.extensionsUsed??[],extensionsRequired:e.extensionsRequired??[]};return this.json=r,e.bufferViews&&(r.bufferViews=e.bufferViews.map((n,i)=>this._resolveBufferView(n,i))),e.cameras&&(r.cameras=e.cameras.map((n,i)=>this._resolveCamera(n,i))),e.images&&(r.images=e.images.map((n,i)=>this._resolveImage(n,i))),r.asset=this._resolveAsset(e.asset),e.samplers&&(r.samplers=e.samplers.map((n,i)=>this._resolveSampler(n,i))),e.textures&&(r.textures=e.textures.map((n,i)=>this._resolveTexture(n,i))),e.accessors&&(r.accessors=e.accessors.map((n,i)=>this._resolveAccessor(n,i))),e.materials&&(r.materials=e.materials.map((n,i)=>this._resolveMaterial(n,i))),e.meshes&&(r.meshes=e.meshes.map((n,i)=>this._resolveMesh(n,i))),e.nodes&&(r.nodes=e.nodes.map((n,i)=>this._resolveNode(n,i)),r.nodes=r.nodes.map(n=>this._resolveNodeChildren(n))),e.skins&&(r.skins=e.skins.map((n,i)=>this._resolveSkin(n,i)),e.nodes?.forEach((n,i)=>{n.skin!==void 0&&(r.nodes[i].skin=this.getSkin(n.skin))})),e.scenes&&(r.scenes=e.scenes.map((n,i)=>this._resolveScene(n,i))),typeof this.json.scene=="number"&&r.scenes&&(r.scene=r.scenes[this.json.scene]),r}getScene(e){return this._get(this.json.scenes,e)}getNode(e){return this._get(this.json.nodes,e)}getSkin(e){return this._get(this.json.skins,e)}getMesh(e){return this._get(this.json.meshes,e)}getMaterial(e){return this._get(this.json.materials,e)}getAccessor(e){let r=this._get(this.json.accessors,e);if(typeof e=="object"){let n=I1(r.type),i=M1(r.componentType);return{...r,components:n,bytesPerComponent:i,bytesPerElement:n*i}}return r}getCamera(e){return this._get(this.json.cameras,e)}getTexture(e){return this._get(this.json.textures,e)}getSampler(e){return this._get(this.json.samplers,e)}getImage(e){return this._get(this.json.images,e)}getBufferView(e){return this._get(this.json.bufferViews,e)}getBuffer(e){return this._get(this.json.buffers,e)}_get(e,r){if(typeof r=="object")return r;let n=e&&e[r];return O(n),n}_resolveAsset(e){return{...e,thumbnail:e.thumbnail!==void 0?this.getImage(e.thumbnail):void 0}}_resolveScene(e,r){return{...e,id:e.id||`scene-${r}`,nodes:(e.nodes||[]).map(n=>this.getNode(n))}}_resolveNode(e,r){let n={...e,id:e?.id||`node-${r}`};return e.mesh!==void 0&&(n.mesh=this.getMesh(e.mesh)),e.camera!==void 0&&(n.camera=this.getCamera(e.camera)),e.skin!==void 0&&(n.skin=this.getSkin(e.skin)),n}_resolveNodeChildren(e){return e.children&&(e.children=e.children.map(r=>this.getNode(r))),e}_resolveSkin(e,r){let n=typeof e.inverseBindMatrices=="number"?this.getAccessor(e.inverseBindMatrices):void 0;return{...e,id:e.id||`skin-${r}`,inverseBindMatrices:n}}_resolveMesh(e,r){let n={...e,id:e.id||`mesh-${r}`,primitives:[]};return e.primitives&&(n.primitives=e.primitives.map((i,s)=>{let o={...i,attributes:{},indices:void 0,material:void 0},a=i.attributes;for(let c in a)o.attributes[c]=this.getAccessor(a[c]);return i.indices!==void 0&&(o.indices=this.getAccessor(i.indices)),i.material!==void 0&&(o.material=this.getMaterial(i.material)),YL(o,n.id,s)})),n}_resolveMaterial(e,r){let n={...e,id:e.id||`material-${r}`};if(n.normalTexture&&(n.normalTexture={...n.normalTexture},n.normalTexture.texture=this.getTexture(n.normalTexture.index)),n.occlusionTexture&&(n.occlusionTexture={...n.occlusionTexture},n.occlusionTexture.texture=this.getTexture(n.occlusionTexture.index)),n.emissiveTexture&&(n.emissiveTexture={...n.emissiveTexture},n.emissiveTexture.texture=this.getTexture(n.emissiveTexture.index)),n.emissiveFactor||(n.emissiveFactor=[0,0,0]),n.pbrMetallicRoughness){n.pbrMetallicRoughness={...n.pbrMetallicRoughness};let i=n.pbrMetallicRoughness;i.baseColorTexture&&(i.baseColorTexture={...i.baseColorTexture},i.baseColorTexture.texture=this.getTexture(i.baseColorTexture.index)),i.metallicRoughnessTexture&&(i.metallicRoughnessTexture={...i.metallicRoughnessTexture},i.metallicRoughnessTexture.texture=this.getTexture(i.metallicRoughnessTexture.index))}return n}_resolveAccessor(e,r){let n=M1(e.componentType),i=I1(e.type),s=n*i,o={...e,id:e.id||`accessor-${r}`,bytesPerComponent:n,components:i,bytesPerElement:s,value:void 0,bufferView:void 0,sparse:void 0};if(e.bufferView!==void 0&&(o.bufferView=this.getBufferView(e.bufferView)),e.value)O(e.value.length===o.count*o.components),o.value=e.sparse?Uint8Array.prototype.slice.call(e.value):e.value;else if(o.bufferView)o.value=Dg(o,o.bufferView);else{let{ArrayType:a}=Ng(o,{byteLength:o.count*o.bytesPerElement});o.value=new a(o.count*o.components)}return e.sparse&&this._applySparseAccessor(o,e.sparse),o}_applySparseAccessor(e,r){let n=ZL(r.indices.componentType),i=this._getTypedArrayFromBufferView(n,this.getBufferView(r.indices.bufferView),r.indices.byteOffset||0,r.count),s=Dg({...e,count:r.count},this.getBufferView(r.values.bufferView),r.values.byteOffset||0,r.count);for(let o=0;o<r.count;o++){let a=Number(i[o]);O(Number.isInteger(a)&&a>=0&&a<e.count);for(let c=0;c<e.components;c++){let l=a*e.components+c,u=o*e.components+c;Reflect.set(e.value,l,s[u])}}}_getTypedArrayFromBufferView(e,r,n,i){let s=i*e.BYTES_PER_ELEMENT;O(n>=0&&s>=0&&n+s<=r.byteLength);let o=r.buffer,a=o.byteOffset+(r.byteOffset||0)+n,c=S1(o.arrayBuffer,a,s);return new e(c)}_resolveTexture(e,r){return{...e,id:e.id||`texture-${r}`,sampler:typeof e.sampler=="number"?this.getSampler(e.sampler):XL(),source:typeof e.source=="number"?this.getImage(e.source):void 0}}_resolveSampler(e,r){let n={id:e.id||`sampler-${r}`,...e,parameters:{}};for(let i of Object.keys(w1)){let s=e[i];s!==void 0&&(n.parameters[w1[i]]=s)}return n}_resolveImage(e,r){return{...e,id:e.id||`image-${r}`,image:this.images[r]??null,bufferView:e.bufferView!==void 0?this.getBufferView(e.bufferView):void 0}}_resolveBufferView(e,r){let n=e.buffer,i=this.buffers[n];O(i),O(i.byteOffset>=0&&i.byteLength>=0&&i.byteOffset+i.byteLength<=i.arrayBuffer.byteLength);let s=e.byteOffset||0;O(s>=0&&e.byteLength>=0&&s+e.byteLength<=i.byteLength);let o=i.byteOffset+s;return{id:`bufferView-${r}`,...e,buffer:this.buffers[n],data:new Uint8Array(i.arrayBuffer,o,e.byteLength)}}_resolveCamera(e,r){return{...e,id:e.id||`camera-${r}`}}};function YL(t,e,r){if(t.mode!==2&&t.mode!==6)return t;let n=t.indices?.value,i=t.indices?.count??JL(t),s=QL(n,i),o=s<=65535?Uint16Array:Uint32Array,a=t.mode===2?tR(n,i,o):rR(n,i,o);return t.mode=t.mode===2?1:4,t.indices={id:`${e}-primitive-${r}-portable-indices`,components:1,bytesPerComponent:o.BYTES_PER_ELEMENT,bytesPerElement:o.BYTES_PER_ELEMENT,componentType:o===Uint16Array?5123:5125,normalized:!1,count:a.length,type:"SCALAR",min:a.length?[eR(a)]:void 0,max:a.length?[s]:void 0,value:a},t}function ZL(t){switch(t){case 5121:return Uint8Array;case 5123:return Uint16Array;case 5125:return Uint32Array;default:throw new Error(`Invalid glTF sparse index component type ${t}`)}}function JL(t){let e=Object.values(t.attributes)[0];return O(e),e.count}function QL(t,e){if(!t)return Math.max(0,e-1);let r=0;for(let n=0;n<e;n++)r=Math.max(r,Number(t[n]));return r}function eR(t){let e=1/0;for(let r of t)e=Math.min(e,r);return e}function sl(t,e){return t?Number(t[e]):e}function tR(t,e,r){if(e<2)return new r(0);let n=new r(e*2);for(let i=0;i<e;i++)n[i*2]=sl(t,i),n[i*2+1]=sl(t,(i+1)%e);return n}function rR(t,e,r){let n=Math.max(0,e-2),i=new r(n*3);for(let s=0;s<n;s++)i[s*3]=sl(t,0),i[s*3+1]=sl(t,s+1),i[s*3+2]=sl(t,s+2);return i}function Og(t){return new Pg().postProcess(t)}var nR=["getCenter","getZoom","getBearing","getPitch","getContainer","on","off"],iR=["getCenter","getZoom","getRotation","getPitch","getContainer","on","off"];function ll(t,e){if(typeof t!="object"||t===null)return!1;let r=t;return e.every(n=>typeof r[n]=="function")}function W1(t){return ll(t,nR)}function q1(t){return ll(t,iR)}function K1(t){return ll(t,["getContainer","getCenter","getZoom","getHeading","getTilt","setCenter","setZoom","setHeading","setTilt","addEventListener","removeEventListener"])}function sR(t){return q1(t)&&ll(t,["projectToContainer","setCenter","setZoom","setRotation","setPitch"])}function Hg(t){return ll(t,["getDiv","getCenter","getZoom","getHeading","getTilt","moveCamera","addListener"])}function kg(t){return W1(t)||q1(t)||K1(t)||Hg(t)}function oR(t){return Hg(t)?t.getDiv():t.getContainer()}var A1=512,_h=85.05112878,Cs=class{constructor(t,e,r,n=1,i=!0,s){this.wrapLongitude=i,this.camera=t,this.width=e,this.height=r,this.dpr=n,this.viewport=new Gi({width:e,height:r,longitude:t.longitude,latitude:Math.max(-_h,Math.min(_h,t.latitude)),zoom:t.zoom+Math.log2(n),bearing:t.bearing,pitch:t.pitch,fovy:s})}get worldSize(){return A1*2**this.camera.zoom*this.dpr}get centerPixels(){let[t,e]=this.viewport.center;return[t*2**this.camera.zoom*this.dpr,(A1-e)*2**this.camera.zoom*this.dpr]}get bearing(){return this.camera.bearing}get zoom(){return this.camera.zoom}get pitch(){return this.camera.pitch}get viewProjectionMatrix(){return this.viewport.viewProjectionMatrix}get centerWorld(){return this.viewport.center}get unitsPerMeter(){return this.viewport.distanceScales.unitsPerMeter[2]}project(t){let e=this.wrapLongitude?t[0]-Math.round((t[0]-this.camera.longitude)/360)*360:t[0],[r,n]=this.viewport.project([e,Math.max(-_h,Math.min(_h,t[1]))]);return[r,n]}unproject(t){let[e,r]=this.viewport.unproject(t,{targetZ:0});return[e,r]}};function Ih([t,e]){let r=t*Math.PI/180,n=e*Math.PI/180;return[Math.cos(n)*Math.cos(r),Math.cos(n)*Math.sin(r),Math.sin(n)]}function Gg(t,e,r,n){let[i,s]=t.transformAsPoint(e);return[(i+1)*r/2,(1-s)*n/2]}function zg(t,[e,r],n,i,s){return Array.from(t.transformAsPoint([2*e/i-1,1-2*r/s,n]))}var aR=class{constructor(t,e,r,n){this.width=e,this.height=r,this.dpr=n,this.projection="simple",this.unitsPerMeter=1,this.zoom=t.zoom,this.centerWorld=[t.longitude,t.latitude,0];let i=2**t.zoom*n;this.viewProjectionMatrix=new z().scale([2*i/e,2*i/r,-1/1e7]).rotateX(-t.pitch*Math.PI/180).rotateZ(t.bearing*Math.PI/180).translate([-t.longitude,-t.latitude,0]),this.inverse=this.viewProjectionMatrix.clone().invert()}project(t){return Gg(this.viewProjectionMatrix,[...t,0],this.width,this.height)}unproject(t){let e=zg(this.inverse,t,0,this.width,this.height),r=zg(this.inverse,t,1,this.width,this.height),n=-e[2]/(r[2]-e[2]);return[e[0]+(r[0]-e[0])*n,e[1]+(r[1]-e[1])*n]}},$g=class{constructor(t,e,r,n){this.width=e,this.height=r,this.dpr=n,this.projection="globe",this.unitsPerMeter=1/63710088e-1,this.zoom=t.zoom,this.radius=Math.min(e,r)*.45*2**t.zoom;let i=t.longitude*Math.PI/180,s=t.latitude*Math.PI/180,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),u=new z().rotateX(-t.pitch*Math.PI/180).rotateZ(t.bearing*Math.PI/180).multiplyRight([-a,-o*l,o*c,0,o,-a*l,a*c,0,0,c,l,0,0,0,-1,1]);this.normal=[u[2],u[6],u[10]],u[14]=0,this.viewProjectionMatrix=new z().translate([0,0,1]).scale([2*this.radius/e,2*this.radius/r,-1]).multiplyRight(u),this.inverse=this.viewProjectionMatrix.clone().invert(),this.centerWorld=Ih([t.longitude,t.latitude])}get centerPixel(){return Gg(this.viewProjectionMatrix,[0,0,0],this.width,this.height)}project(t){return Gg(this.viewProjectionMatrix,Ih(t),this.width,this.height)}projectDepth(t){let[e,r,n]=Ih(t);return 1-(e*this.normal[0]+r*this.normal[1]+n*this.normal[2])}unproject(t){let[e,r,n]=zg(this.inverse,t,1,this.width,this.height),i=1-(e*e+r*r+n*n);if(i<-1e-12)return[NaN,NaN];let s=Math.sqrt(Math.max(0,i)),o=Math.atan2(r+s*this.normal[1],e+s*this.normal[0]),a=Math.asin(Math.max(-1,Math.min(1,n+s*this.normal[2])));return[o*180/Math.PI,a*180/Math.PI]}},cR=`#version 300 es
void main() {
  vec2 position = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
  gl_Position = vec4(position * 2.0 - 1.0, 0.0, 1.0);
}`,lR=`#version 300 es
precision highp float;
uniform vec2 u_center;
uniform float u_radius;
out vec4 fragColor;
void main() {
  vec2 pos = (gl_FragCoord.xy - u_center) / u_radius;
  float r = length(pos);
  float edge = 1.0 - smoothstep(1.0 - 1.0 / u_radius, 1.0, r);
  float light = sqrt(max(0.0, 1.0 - r * r));
  fragColor = vec4(vec3(0.075, 0.16, 0.24) + light * vec3(0.08, 0.14, 0.20), edge);
}`,uR=class{constructor(t){this.model=new xe(t,{id:"l7-globe-surface",vs:cR,fs:lR,topology:"triangle-list",vertexCount:3,parameters:{depthWriteEnabled:!1}})}draw(t,e){let[r,n]=e.centerPixel;this.model.props.uniforms={u_center:[r,e.height-n],u_radius:e.radius},this.model.draw(t)}destroy(){this.model.destroy()}},fR=class X1{constructor(e){this.device=e}static async create(e){let r=await zh.createDevice({type:"webgl",adapters:[o0],webgl:{stencil:!0},createCanvasContext:{canvas:e,useDevicePixels:!1,autoResize:!1}});return new X1(r)}render(e){let r=this.device.beginRenderPass({clearColor:[0,0,0,0],clearStencil:0});e(r),r.end()}},hR=class{constructor(t){this.map=t,this.listeners=new Set,this.onMove=()=>{let e=this.getCameraState();for(let r of this.listeners)r(e)},this.map.on("move",this.onMove)}getCameraState(){let t=this.map.getCenter();return{longitude:t.lng,latitude:t.lat,zoom:this.map.getZoom(),bearing:this.map.getBearing(),pitch:this.map.getPitch()}}getCanvas(){return this.map.redraw?.(),this.map.getCanvas?.()}createViewport(t,e,r){return new Cs(this.getCameraState(),t,e,r,this.map.getRenderWorldCopies?.()??!0)}setCameraState(t){if(!this.map.jumpTo)throw new Error("[l7] \u5F53\u524D\u5E95\u56FE\u4E0D\u652F\u6301\u8BBE\u7F6E\u76F8\u673A");let{longitude:e,latitude:r,zoom:n,bearing:i,pitch:s}={...this.getCameraState(),...t};this.map.jumpTo({center:[e,r],zoom:n,bearing:i,pitch:s})}onCameraChange(t){this.listeners.add(t)}offCameraChange(t){this.listeners.delete(t)}destroy(){this.map.off("move",this.onMove),this.listeners.clear()}},T1=512,dR=Math.PI*2,pR=class extends Cs{constructor(t,e,r,n,i){super(e,r,n,i),this.map=t,this.customViewProjection=e.pitch>0?this.buildViewProjection(e):null}get viewProjectionMatrix(){return this.customViewProjection??super.viewProjectionMatrix}project(t){let e=this.map.lngLatToContainer?.(t);if(!e)return super.project(t);let r=e.getX?.()??e.x,n=e.getY?.()??e.y;return typeof r=="number"&&typeof n=="number"?[r*this.dpr,n*this.dpr]:super.project(t)}unproject(t){let e=super.unproject(t),r=this.map.containerToLngLat?.([t[0]/this.dpr,t[1]/this.dpr]);if(!r)return e;let n=r.getLng?.()??r.lng,i=r.getLat?.()??r.lat;if(typeof n!="number"||typeof i!="number")return e;let s=Math.round((e[0]-n)/360);return[n+s*360,i]}buildViewProjection(t){let e=this.map.customCoords;if(!e)return null;try{let n=[t.longitude,t.latitude,0],i=[t.longitude+.01,t.latitude,0],s=[t.longitude,t.latitude+.01,0],[o,a,c]=e.lngLatsToCoords([n,i,s]),[l,u]=this.mercatorWorld(t.longitude,t.latitude),[f]=this.mercatorWorld(t.longitude+.01,t.latitude),[,h]=this.mercatorWorld(t.longitude,t.latitude+.01),d=[(a[0]-o[0])/(f-l),(a[1]-o[1])/(f-l),0],p=[(c[0]-o[0])/(h-u),(c[1]-o[1])/(h-u),0],m=[0,0,1/this.unitsPerMeter],g=[o[0]-d[0]*l-p[0]*u,o[1]-d[1]*l-p[1]*u,0],b=new z([d[0],d[1],d[2],0,p[0],p[1],p[2],0,m[0],m[1],m[2],0,g[0],g[1],g[2],1]),v=e.getCameraParams();return Array.from(new z().perspective({fovy:v.fov*Math.PI/180,aspect:this.width/this.height,near:v.near,far:v.far}).multiplyRight(new z().lookAt({eye:v.position,center:v.lookAt,up:v.up})).multiplyRight(b).toArray())}catch{return null}}mercatorWorld(t,e){let r=Math.max(-85.05112878,Math.min(85.05112878,e));return[(t/360+.5)*T1,(.5+Math.asinh(Math.tan(r*Math.PI/180))/dR)*T1]}},E1=1,mR=class{constructor(t){this.map=t,this.listeners=new Set,this.events=["mapmove","dragging","zoomchange","rotatechange","pitchchange"],this.onChange=()=>{let r=this.getCameraState();for(let n of this.listeners)n(r)};let e=this.map.customCoords;if(e){let r=this.map.getCenter();e.setCenter(e.lngLatsToCoords([[r.lng,r.lat]])[0])}for(let r of this.events)this.map.on(r,this.onChange)}createViewport(t,e,r){return new pR(this.map,this.getCameraState(),t,e,r)}getCameraState(){let t=this.map.getCenter();return{longitude:t.lng,latitude:t.lat,zoom:this.map.getZoom()-E1,bearing:this.map.getRotation(),pitch:this.map.getPitch()}}getCanvas(){return this.map.getContainer().querySelector("canvas.amap-layer")??void 0}setCameraState(t){let{longitude:e,latitude:r,zoom:n}={...this.getCameraState(),...t},i=t.longitude!==void 0||t.latitude!==void 0||t.zoom!==void 0;if(i&&!this.map.setZoomAndCenter||t.bearing!==void 0&&!this.map.setRotation||t.pitch!==void 0&&!this.map.setPitch)throw new Error("[l7] \u5F53\u524D\u5E95\u56FE\u4E0D\u652F\u6301\u8BBE\u7F6E\u76F8\u673A");i&&this.map.setZoomAndCenter?.(n+E1,[e,r],!0),t.bearing!==void 0&&this.map.setRotation?.(t.bearing,!0),t.pitch!==void 0&&this.map.setPitch?.(t.pitch,!0)}onCameraChange(t){this.listeners.add(t)}offCameraChange(t){this.listeners.delete(t)}destroy(){for(let t of this.events)this.map.off(t,this.onChange);this.listeners.clear()}},C1=1.75,gR=class{constructor(t){this.map=t,this.listeners=new Set,this.events=["update","moveend","zoomend"],this.onChange=()=>{let e=this.getCameraState();for(let r of this.listeners)r(e)};for(let e of this.events)t.addEventListener(e,this.onChange)}getCameraState(){let{lng:t,lat:e}=this.map.getCenter();return{longitude:t,latitude:e,zoom:this.map.getZoom()-C1,bearing:(360-this.map.getHeading())%360,pitch:this.map.getTilt()}}createViewport(t,e,r){return new Cs(this.getCameraState(),t,e,r,!0,35)}setCameraState(t){let e={noAnimation:!0};if(t.longitude!==void 0||t.latitude!==void 0){let{lng:r,lat:n}=this.map.getCenter(),i=this.map.getContainer().ownerDocument.defaultView;this.map.setCenter(new i.BMapGL.Point(t.longitude??r,t.latitude??n),e)}t.zoom!==void 0&&this.map.setZoom(t.zoom+C1,e),t.bearing!==void 0&&this.map.setHeading((360-t.bearing)%360,e),t.pitch!==void 0&&this.map.setTilt(t.pitch,e)}onCameraChange(t){this.listeners.add(t)}offCameraChange(t){this.listeners.delete(t)}destroy(){for(let t of this.events)this.map.removeEventListener(t,this.onChange);this.listeners.clear()}},L1=1,yR=class{constructor(t){this.map=t,this.listeners=new Set,this.events=["drag","pan","rotate","pitch","zoom"],this.onChange=()=>{let e=this.getCameraState();for(let r of this.listeners)r(e)};for(let e of this.events)t.on(e,this.onChange)}getCameraState(){let{lng:t,lat:e}=this.map.getCenter();return{longitude:t,latitude:e,zoom:this.map.getZoom()-L1,bearing:(360-this.map.getRotation())%360,pitch:this.map.getPitch()}}createViewport(t,e,r){return new Cs(this.getCameraState(),t,e,r,!0,30)}setCameraState(t){if(t.longitude!==void 0||t.latitude!==void 0){let{lng:e,lat:r}=this.map.getCenter(),n=this.map.getContainer().ownerDocument.defaultView;this.map.setCenter(new n.TMap.LatLng(t.latitude??r,t.longitude??e))}t.zoom!==void 0&&this.map.setZoom(t.zoom+L1),t.bearing!==void 0&&this.map.setRotation((360-t.bearing)%360),t.pitch!==void 0&&this.map.setPitch(t.pitch)}onCameraChange(t){this.listeners.add(t)}offCameraChange(t){this.listeners.delete(t)}destroy(){for(let t of this.events)this.map.off(t,this.onChange);this.listeners.clear()}},R1=1,bR=class{constructor(t){this.map=t,this.listeners=new Set,this.onChange=()=>{let i=this.getCameraState();for(let s of this.listeners)s(i)},this.getCameraState();let e=t.getDiv().ownerDocument.defaultView,{OverlayView:r,Point:n}=e.google.maps;this.Point=n,this.overlay=new r,this.overlay.onAdd=()=>{},this.overlay.onRemove=()=>{},this.overlay.draw=this.onChange,this.overlay.setMap(t),this.subscriptions=["idle","heading_changed","tilt_changed"].map(i=>t.addListener(i,this.onChange))}getCameraState(){let t=this.map.getCenter(),e=this.map.getZoom();if(!t||e===void 0)throw new Error("[l7] Google Maps \u5B9E\u4F8B\u9700\u5148\u8BBE\u7F6E center \u548C zoom");return{longitude:t.lng(),latitude:t.lat(),zoom:e-R1,bearing:this.map.getHeading()??0,pitch:this.map.getTilt()??0}}createViewport(t,e,r){let n=this.getCameraState(),i=this.overlay.getProjection();if(i&&n.bearing===0&&n.pitch===0){let s=t/r/2,o=e/r/2,a=64,c=i.fromContainerPixelToLatLng(new this.Point(s,o),!0),l=i.fromContainerPixelToLatLng(new this.Point(s+a,o),!0);if(c&&l){let u=l.lng()-c.lng();u>0&&(n.longitude=c.lng(),n.latitude=c.lat(),n.zoom=Math.log2(a*360/(512*u)))}}return new Cs(n,t,e,r)}setCameraState(t){let{longitude:e,latitude:r,zoom:n,bearing:i,pitch:s}=t,o={};if(e!==void 0||r!==void 0){let a=this.getCameraState();o.center={lng:e??a.longitude,lat:r??a.latitude}}n!==void 0&&(o.zoom=n+R1),i!==void 0&&(o.heading=i),s!==void 0&&(o.tilt=s),this.map.moveCamera(o)}onCameraChange(t){this.listeners.add(t)}offCameraChange(t){this.listeners.delete(t)}destroy(){this.overlay.setMap(null);for(let t of this.subscriptions)t.remove();this.listeners.clear()}},B1=class{constructor(t,e,r=!0){this.state=t,this.mode=e,this.wrapLongitude=r,this.listeners=new Set,this.setCameraState(t)}getCameraState(){return{...this.state}}setCameraState(t){let e={...this.state,...t};if(this.mode!=="simple"){let r=this.mode==="globe"?90:85.05112878;e.latitude=Math.max(-r,Math.min(r,e.latitude))}this.mode==="none"&&!this.wrapLongitude&&(e.longitude=Math.max(-180,Math.min(180,e.longitude))),e.pitch=Math.max(0,Math.min(85,e.pitch)),this.state=e;for(let r of this.listeners)r(this.getCameraState())}createViewport(t,e,r){switch(this.mode){case"simple":return new aR(this.state,t,e,r);case"globe":return new $g(this.state,t,e,r);case"none":return new Cs(this.state,t,e,r,this.wrapLongitude)}}onCameraChange(t){this.listeners.add(t)}offCameraChange(t){this.listeners.delete(t)}},xh={longitude:0,latitude:0,zoom:3,bearing:0,pitch:0};function vR(t){let e=t;return typeof e?.getCameraState=="function"&&typeof e?.onCameraChange=="function"}function F1(t){let e;return Hg(t)?e=new bR(t):K1(t)?e=new gR(t):sR(t)?e=new yR(t):W1(t)?e=new hR(t):e=new mR(t),{provider:e,instance:t,ownsProvider:!0}}async function _R(t,e){if(!e)return{provider:new B1(xh,"none"),instance:null,ownsProvider:!0};if(vR(e))return{provider:e,instance:null,ownsProvider:!1};if(kg(e))return F1(e);if(typeof e=="function"){let r=await e(t);if(!kg(r))throw new Error("[l7] \u5E95\u56FE\u5DE5\u5382\u8FD4\u56DE\u503C\u4E0D\u662F\u53D7\u652F\u6301\u7684\u5E95\u56FE\u5B9E\u4F8B");return F1(r)}if(e.type==="none"||e.type==="simple"||e.type==="globe")return{provider:new B1({longitude:e.center?.[0]??xh.longitude,latitude:e.center?.[1]??xh.latitude,zoom:e.zoom??(e.type==="none"?xh.zoom:0),bearing:e.bearing??0,pitch:e.pitch??0},e.type,e.type==="none"?e.wrapLongitude:void 0),instance:null,ownsProvider:!0};throw new Error("[l7] \u4E0D\u652F\u6301\u7684 map \u8F93\u5165\uFF1A\u9700\u4E3A\u5E95\u56FE\u5DE5\u5382\u3001\u5E95\u56FE\u5B9E\u4F8B\u3001CameraProvider \u6216 none / simple / globe \u914D\u7F6E")}var xR=["t0","t1","t2","t3","t4","t5","t6","t7"],SR={vector:["vec_w","cva_w"],image:["img_w","cia_w"],terrain:["ter_w","cta_w"]};function N1(t,e){return xR.map(r=>`https://${r}.tianditu.gov.cn/DataServer?T=${t}&x={x}&y={y}&l={z}&tk=${e}`)}function qZ(t,e="vector"){let[r,n]=SR[e],i=`tdt-${r.replace("_w","")}`,s=`tdt-${n.replace("_w","")}`;return{version:8,sources:{[i]:{type:"raster",tiles:N1(r,t),tileSize:256},[s]:{type:"raster",tiles:N1(n,t),tileSize:256}},layers:[{id:i,type:"raster",source:i},{id:s,type:"raster",source:s}]}}var Wg=class{constructor(t){this.host=document.createElement("div"),this.id=t.id,this.type=t.type,this.config={...t}}get options(){return this.config}update(t){let e=this.config;this.config={...e,...t,id:this.id,type:this.type},this.onUpdate(e)}destroy(){this.host.remove()}},wR=`
.l7-ui { position: absolute; inset: 0; z-index: 1001; overflow: hidden; pointer-events: none; }
.l7-control-host { position: absolute; width: max-content; pointer-events: auto; }
.l7-control-toolbar { display: flex; gap: 6px; }
.l7-control-group, .l7-popup { border: 1px solid #d5dce4; border-radius: 5px; background: #fff; }
.l7-control-group { display: flex; width: max-content; overflow: hidden; }
.l7-control-host[data-direction='vertical'] :is(.l7-control-toolbar, .l7-control-group) { flex-direction: column; }
.l7-control-button { display: grid; place-items: center; box-sizing: border-box; min-width: 30px; height: 30px;
  padding: 0 6px; border: 0; color: #344252; background: #fff; font: 13px/1 system-ui, sans-serif;
  white-space: nowrap; cursor: pointer; }
.l7-control-button + .l7-control-button { border-left: 1px solid #e7ebf0; }
.l7-control-host[data-direction='vertical'] .l7-control-button + .l7-control-button {
  border-left: 0; border-top: 1px solid #e7ebf0; }
.l7-control-button:hover { background: #f1f5f9; }
.l7-control-button:active { background: #e2e8f0; }
.l7-control-button:focus-visible { outline: 2px solid #1764d5; outline-offset: -2px; }
.l7-control-button:disabled { opacity: 0.5; cursor: default; }
.l7-control-reset-icon { box-sizing: border-box; width: 13px; height: 13px; border: 1px solid currentColor;
  border-radius: 50%; background: radial-gradient(circle, currentColor 1.5px, transparent 1.5px); }
.l7-scale { position: absolute; box-sizing: border-box; width: var(--l7-scale-length); border: 1px solid currentColor;
  --l7-scale-background: rgba(255, 255, 255, 0.88);
  background: var(--l7-scale-background); color: #344252; text-align: center;
  font: 11px/14px system-ui, sans-serif; white-space: nowrap; }
.l7-scale[data-side='top'] { border-bottom: 0; }
.l7-scale[data-side='bottom'] { border-top: 0; }
.l7-scale:is([data-side='left'], [data-side='right']):not([hidden]) { display: grid; align-items: center;
  width: max-content; height: var(--l7-scale-length); border: 0; background: transparent; }
.l7-scale:is([data-side='left'], [data-side='right'])::before { content: ''; position: absolute;
  inset-block: 0; box-sizing: border-box; width: 6px; border: 1px solid currentColor; }
.l7-scale[data-side='left'] { padding-left: 8px; }
.l7-scale[data-side='left']::before { left: 0; border-right: 0; }
.l7-scale[data-side='right'] { padding-right: 8px; }
.l7-scale[data-side='right']::before { right: 0; border-left: 0; }
.l7-scale:is([data-side='left'], [data-side='right']) .l7-scale-label {
  writing-mode: vertical-rl; text-orientation: sideways;
  padding: 3px 0; border-radius: 2px; background: var(--l7-scale-background); }
.l7-scale[data-side='left'] .l7-scale-label { transform: rotate(180deg); }
.l7-popup { position: absolute; transform: translate(-50%, calc(-100% - 5px)); pointer-events: auto;
  align-items: flex-start; gap: 6px; padding: 5px 7px; color: #344252;
  font: 13px/24px system-ui, sans-serif; }
.l7-popup:not([hidden]) { display: flex; }
.l7-popup::after { content: ''; position: absolute; bottom: -4px; left: 50%; box-sizing: border-box;
  width: 8px; height: 8px; transform: translateX(-50%) rotate(45deg); pointer-events: none;
  border: solid #d5dce4; border-width: 0 1px 1px 0; background: #fff; }
.l7-popup-close { flex: none; width: 24px; height: 24px; padding: 0; border: 0; border-radius: 3px;
  background: transparent; color: #6b7280; font: 14px/1 system-ui, sans-serif; cursor: pointer; }
.l7-popup-close:hover { background: #f1f5f9; }
.l7-popup-close:focus-visible { outline: 2px solid #1764d5; }
`;function MR(t){let e=document.createElement("div");e.className="l7-ui";let r=document.createElement("style");r.textContent=wR,e.append(r);for(let n of["pointerdown","mousedown","click","dblclick","contextmenu","touchstart","wheel"])e.addEventListener(n,i=>i.stopPropagation());return t.append(e),e}var Y1={"top-left":[0,0],top:[50,0],"top-right":[100,0],"left-top":[0,0],left:[0,50],"left-bottom":[0,100],"right-top":[100,0],right:[100,50],"right-bottom":[100,100],"bottom-left":[0,100],bottom:[50,100],"bottom-right":[100,100]};function IR(t,e,r,n=!1){let{width:i,height:s,dpr:o,projection:a}=t,c=Math.min(e/10,(n?s:i)/o/4);if(!(c>0)||!Number.isFinite(c))return null;let l=[i/2,s/2],u=[...l];u[n?1:0]+=c*o;let f=t.unproject(l),h=t.unproject(u);if(![...f,...h].every(Number.isFinite))return null;let d;if(a==="simple")d=Math.hypot(h[0]-f[0],h[1]-f[1]);else{let _=Math.PI/180,w=f[1]*_,E=h[1]*_,L=Math.sin((E-w)/2),R=Math.sin((h[0]-f[0])*_/2),N=L**2+Math.cos(w)*Math.cos(E)*R**2;d=2*63710088e-1*Math.asin(Math.sqrt(Math.min(1,Math.max(0,N))))}let p=d*e/c;if(!(p>0)||!Number.isFinite(p))return null;let m=r==="imperial"?p>=1609.344?1609.344:.3048:p>=1e3?1e3:1,g=r==="imperial"?m===1609.344?"mi":"ft":m===1e3?"km":"m",b=p/m,v=10**Math.floor(Math.log10(b)),y=b/v,x=(y>=5?5:y>=2?2:1)*v;return{length:e*x/b,label:`${Number(x.toPrecision(10))} ${g}`}}var AR=["zoom-in","zoom-out"],TR=class extends Wg{constructor(t,e,r,n){super(r),this.map=t,this.toolbar=document.createElement("div"),this.builtInButtons={"zoom-in":{id:"zoom-in",label:"\u653E\u5927\u5730\u56FE",icon:"+",onClick:({map:i})=>i.setZoom(i.getZoom()+1)},"zoom-out":{id:"zoom-out",label:"\u7F29\u5C0F\u5730\u56FE",icon:"\u2212",onClick:({map:i})=>i.setZoom(i.getZoom()-1)},"reset-view":{id:"reset-view",label:"\u91CD\u7F6E\u89C6\u89D2",icon:"",iconClass:"l7-control-reset-icon",onClick:({map:i})=>i.setCamera(n)}},this.host.className="l7-control-host",this.toolbar.className="l7-control-toolbar",this.toolbar.setAttribute("role","group"),this.toolbar.setAttribute("aria-label","\u5730\u56FE\u63A7\u4EF6"),this.setButtons(r.buttons),this.place(),this.host.append(this.toolbar),e.append(this.host)}refresh(){}destroy(){this.buttonEvents?.abort(),super.destroy()}onUpdate(t){this.config.buttons!==t.buttons&&this.setButtons(this.config.buttons),this.place()}place(){let{position:t="top-right",offsetX:e=0,offsetY:r=0,visible:n=!0}=this.config,[i,s]=Y1[t];this.host.dataset.direction=t.startsWith("left")||t.startsWith("right")?"vertical":"horizontal",this.host.style.left=`${i}%`,this.host.style.top=`${s}%`,this.host.style.transform=`translate(${-i}%, ${-s}%) translate(${e}px, ${r}px)`,this.host.hidden=!n||!this.toolbar.childElementCount}setButtons(t=AR){let e=t.every(i=>Array.isArray(i))?t:[t],r=new AbortController,n=e.filter(i=>i.length).map(i=>{let s=document.createElement("div");return s.className="l7-control-group",s.append(...i.map(o=>this.createButton(o,r.signal))),s});this.buttonEvents?.abort(),this.buttonEvents=r,this.toolbar.replaceChildren(...n)}createButton(t,e){let r=typeof t=="string"?this.builtInButtons[t]:void 0,n=r??t,{icon:i,label:s}=n,o=document.createElement("button");o.className="l7-control-button",o.type="button",o.title=s,o.setAttribute("aria-label",s),o.dataset.action=n.id;let a=document.createElement("span");return a.setAttribute("aria-hidden","true"),r?.iconClass&&(a.className=r.iconClass),a.append(i),o.append(a),r&&(o.disabled=!this.map.canSetCamera()),o.addEventListener("click",c=>{n.onClick({map:this.map,event:c})},{signal:e}),o}},ER=class extends Wg{constructor(t,e,r){super(r),this.map=t,this.content=document.createElement("div"),this.close=document.createElement("button"),this.events=new AbortController,this.host.className="l7-popup",this.content.className="l7-popup-content",this.close.className="l7-popup-close",this.close.type="button",this.close.setAttribute("aria-label","\u5173\u95ED\u5F39\u7A97"),this.close.textContent="\xD7",this.close.addEventListener("click",()=>this.update({visible:!1}),{signal:this.events.signal}),this.host.append(this.content,this.close),e.append(this.host),this.setContent(),this.place()}onUpdate(t){this.config.content!==t.content&&this.setContent(),this.place()}refresh(){this.place()}place(){let{coordinates:t,visible:e=!0,closeButton:r=!0,offsetX:n=0,offsetY:i=0}=this.config,s=this.map.project(t);this.host.hidden=!e||!s,this.close.hidden=!r,s&&(this.host.style.left=`${s[0]+n}px`,this.host.style.top=`${s[1]+i}px`)}destroy(){this.events.abort(),super.destroy()}setContent(){this.content.replaceChildren(this.config.content)}},CR=class extends Wg{constructor(t,e,r){super(e),this.viewport=r,this.label=document.createElement("span"),this.host.className="l7-scale",this.label.className="l7-scale-label",this.host.append(this.label),t.append(this.host),this.refresh(r)}onUpdate(){this.refresh(this.viewport)}refresh(t){this.viewport=t;let{visible:e=!0,position:r="bottom-left",offsetX:n=0,offsetY:i=0,maxWidth:s=100,unit:o="metric"}=this.config,[a]=r.split("-"),c=a==="left"||a==="right",[l,u]=Y1[r];this.host.dataset.side=a,this.host.style.left=`${l}%`,this.host.style.top=`${u}%`,this.host.style.transform=`translate(${-l}%, ${-u}%) translate(${n}px, ${i}px)`;let f=IR(t,s,o,c);this.host.hidden=!e||!f,f&&(this.host.style.setProperty("--l7-scale-length",`${f.length}px`),this.label.textContent=f.label)}},LR=class{constructor(t){this.render=t,this.frameId=0,this.destroyed=!1,this.invalidate=()=>{this.destroyed||this.frameId||(this.frameId=requestAnimationFrame(this.flush))},this.flush=()=>{this.frameId=0,this.destroyed||this.render()}}renderNow(){this.destroyed||(this.frameId&&cancelAnimationFrame(this.frameId),this.frameId=0,this.render())}destroy(){this.destroyed||(this.destroyed=!0,this.frameId&&cancelAnimationFrame(this.frameId),this.frameId=0)}};function Ln(t){if(Array.isArray(t)){if(t.length!==4||t.some(r=>!Number.isFinite(r)||r<0||r>1))throw new Error(`Unsupported color: ${JSON.stringify(t)}`);return[...t]}if(!t.startsWith("#"))throw new Error(`Unsupported color: ${t}`);let e=t.slice(1);if(e.length===3&&(e=e.split("").map(r=>r+r).join("")),e.length!==6&&e.length!==8||!/^[0-9a-f]+$/i.test(e))throw new Error(`Unsupported color: ${t}`);return[parseInt(e.slice(0,2),16)/255,parseInt(e.slice(2,4),16)/255,parseInt(e.slice(4,6),16)/255,e.length===8?parseInt(e.slice(6,8),16)/255:1]}function RR(t){let e=typeof t=="string"?document.getElementById(t)??document.querySelector(t):t;if(!(e instanceof HTMLElement))throw new Error("[l7] container \u5FC5\u586B\uFF1A\u9664\u5B9E\u4F8B\u76F4\u4F20\u5916\uFF0C\u5DE5\u5382/\u88F8\u8DD1/Provider \u5F62\u6001\u90FD\u9700\u63D0\u4F9B\u5BB9\u5668");return e}function Sh(t,e,r){let n=e.getBoundingClientRect();return[(t.clientX-n.left)*(r.width/n.width),(t.clientY-n.top)*(r.height/n.height)]}var D1=new WeakMap;function ul(t,e){let r=D1.get(t);if(r||(r=new Array(t.length),D1.set(t,r)),e in r)return r[e];let n=t.geometryColumn??"geometry",i={};for(let o of t.arrow.schema.fields){if(o.name===n)continue;let a=t.arrow.getChild(o.name)?.get(e);if(a!=null)if(o.type instanceof Ue&&o.name==="properties")for(let[c,l]of Object.entries(a))l!==null&&l!==""&&(i[c]=l);else i[o.name]=a}let s=Object.keys(i).length>0?i:null;return r[e]=s,s}function BR(t){return typeof t.build=="function"&&typeof t.draw=="function"&&typeof t.pick=="function"&&typeof t.destroy=="function"}function FR([[t,e],[r,n]],i,s){let o=i.width/i.dpr,a=i.height/i.dpr;if(i.projection!=="simple"&&r<t&&(r+=360),!i.projection){let f=new Gi({width:o,height:a}).fitBounds([[t,e],[r,n]],{padding:s});return{longitude:f.longitude,latitude:f.latitude,zoom:f.zoom,bearing:0,pitch:0}}let c={longitude:(t+r)/2,latitude:(e+n)/2,zoom:0,bearing:0,pitch:0},l=r-t,u=n-e;if(i.projection==="globe"){let f=new $g(c,o,a,1);if(r-t>180||n-e>=180)l=u=2*f.radius;else{l=u=0;for(let h of[t,c.longitude,r])for(let d of[e,c.latitude,n]){let[p,m]=f.project([h,d]);l=Math.max(l,2*Math.abs(p-o/2)),u=Math.max(u,2*Math.abs(m-a/2))}}}return c.zoom=Math.min(24,Math.log2(Math.min(Math.max(1,o-s*2)/l,Math.max(1,a-s*2)/u))),c}function NR(t){return typeof t=="object"&&t!==null&&!Array.isArray(t)&&"value"in t}function DR(t){return typeof t=="object"&&t!==null&&!Array.isArray(t)&&"field"in t}function PR(t){let e=t.startsWith("properties.")?t.slice(11):t,r=e.split(".");if(e.length===0||r.some(n=>n.length===0))throw new Error("[l7] channel.field \u5FC5\u987B\u662F\u975E\u7A7A\u70B9\u8DEF\u5F84");return r}function OR(t,e){let r=t;for(let n of e){if(typeof r!="object"||r===null)return;r=r[n]}return r}function ol(t){if("fallback"in t)return t.fallback;if(t.scale&&"unknown"in t.scale)return t.scale.unknown;throw new Error(`[l7] \u5B57\u6BB5 ${t.field} \u7684\u503C\u65E0\u6CD5\u6620\u5C04\uFF0C\u4E14\u672A\u914D\u7F6E fallback \u6216 scale.unknown`)}function UR(t,e){if(e){if(e.length!==2||e.some(i=>typeof i!="number"||!Number.isFinite(i)))throw new Error("[l7] \u8FDE\u7EED\u6BD4\u4F8B\u5C3A domain \u5FC5\u987B\u662F\u4E24\u4E2A\u6709\u9650\u6570\u5B57");return[e[0],e[1]]}let r=1/0,n=-1/0;for(let i of t)typeof i!="number"||!Number.isFinite(i)||(i<r&&(r=i),i>n&&(n=i));if(!Number.isFinite(r))throw new Error("[l7] \u6570\u503C\u6BD4\u4F8B\u5C3A\u6CA1\u6709\u53EF\u7528\u6570\u503C");return[r,n]}function VR(t,e){let r=0,n=t.length;for(;r<n;){let i=r+n>>>1;e>=t[i]?r=i+1:n=i}return r}function Ug(t,e){return e==="log"?Math.log(t):e==="sqrt"?Math.sign(t)*Math.sqrt(Math.abs(t)):t}function kR(t,e,r){if(typeof t=="number"&&typeof e=="number")return t+(e-t)*r;if((typeof t=="string"&&t.startsWith("#")||Array.isArray(t))&&(typeof e=="string"&&e.startsWith("#")||Array.isArray(e))){let i=Ln(t),s=Ln(e);return i.map((o,a)=>Math.max(0,Math.min(1,o+(s[a]-o)*r)))}return r<.5?t:e}function GR(t,e){if(t.length===0)throw new Error("[l7] scale.range \u4E0D\u80FD\u4E3A\u7A7A");if(t.length===1)return t[0];let r=e*(t.length-1),n=Math.max(0,Math.min(t.length-2,Math.floor(r)));return kR(t[n],t[n+1],r-n)}function zR(t,e){let r=e.scale;if(!r||(r.type??"identity")==="identity"){if(r?.domain||r?.range)throw new Error("[l7] identity \u6BD4\u4F8B\u5C3A\u4E0D\u63A5\u53D7 domain/range\uFF1B\u8BF7\u663E\u5F0F\u8BBE\u7F6E scale.type");return t.map(l=>l??ol(e))}let n=r.type??"identity",i=r.range;if(!i||i.length===0)throw new Error(`[l7] ${n} \u6BD4\u4F8B\u5C3A\u9700\u8981\u975E\u7A7A range`);if(n==="ordinal"){let l=r.domain??[...new Set(t.filter(f=>f!=null))];if(l.some(f=>typeof f!="string"&&typeof f!="number"||typeof f=="number"&&!Number.isFinite(f)))throw new Error("[l7] ordinal \u6BD4\u4F8B\u5C3A domain \u53EA\u80FD\u5305\u542B\u5B57\u7B26\u4E32\u6216\u6709\u9650\u6570\u5B57");if(new Set(l).size!==l.length)throw new Error("[l7] ordinal \u6BD4\u4F8B\u5C3A domain \u4E0D\u80FD\u5305\u542B\u91CD\u590D\u503C");let u=new Map(l.map((f,h)=>[f,h]));return t.map(f=>{let h=u.get(f);return h===void 0?ol(e):i[h%i.length]})}if(n==="threshold"){let l=r.domain;if(!l||l.some(u=>typeof u!="number"||!Number.isFinite(u)))throw new Error("[l7] threshold \u6BD4\u4F8B\u5C3A\u9700\u8981\u6570\u5B57 domain");for(let u=1;u<l.length;u++)if(l[u]<=l[u-1])throw new Error("[l7] threshold \u6BD4\u4F8B\u5C3A domain \u5FC5\u987B\u4E25\u683C\u9012\u589E");if(i.length!==l.length+1)throw new Error("[l7] threshold \u6BD4\u4F8B\u5C3A range \u957F\u5EA6\u5FC5\u987B\u7B49\u4E8E domain \u957F\u5EA6 + 1");return t.map(u=>typeof u!="number"||!Number.isFinite(u)?ol(e):i[VR(l,u)])}let[s,o]=UR(t,r.domain);if(n==="log"&&(s<=0||o<=0))throw new Error("[l7] log \u6BD4\u4F8B\u5C3A domain \u5FC5\u987B\u5927\u4E8E 0");let a=Ug(s,n),c=Ug(o,n);return t.map(l=>{if(typeof l!="number"||!Number.isFinite(l)||n==="log"&&l<=0)return ol(e);let u=c===a?.5:(Ug(l,n)-a)/(c-a);if(r.clamp&&(u=Math.max(0,Math.min(1,u))),n==="quantize"){let f=Math.max(0,Math.min(i.length-1,Math.floor(u*i.length)));return i[f]}return GR(i,u)})}function qg(t,e,r){if(typeof r=="function")return Array.from({length:e},(s,o)=>{let a=t(o)??{};return r({properties:a,index:o},o)});let n=NR(r),i=DR(r);if(n&&i)throw new Error("[l7] ChannelSpec \u4E0D\u80FD\u540C\u65F6\u914D\u7F6E value \u548C field");if(n)return new Array(e).fill(r.value);if(i){let s=PR(r.field),o=Array.from({length:e},(a,c)=>OR(t(c)??{},s));return zR(o,r)}return new Array(e).fill(r)}function Eh(t,e){return qg(r=>ul(t,r),t.length,e)}function Di(t,e,r=1){return Kg(n=>ul(t,n),t.length,e,r)}function Kg(t,e,r,n=1){let i=qg(t,e,r),s=new Float32Array(e*4);for(let o=0;o<e;o++){let[a,c,l,u]=Ln(i[o]);s[o*4]=a,s[o*4+1]=c,s[o*4+2]=l,s[o*4+3]=u*n}return s}function vr(t,e){return Z1(Eh(t,e))}function jR(t,e,r){return Z1(qg(t,e,r))}function Z1(t){if(t.some(e=>typeof e!="number"||!Number.isFinite(e)))throw new Error("[l7] \u6570\u503C\u901A\u9053\u53EA\u80FD\u4EA7\u751F\u6709\u9650\u6570\u5B57");return Float32Array.from(t)}var nr=`
uniform mat4 u_view_projection;
uniform float u_center_world_x;
uniform bool u_wrap_longitude;
uniform float u_units_per_meter;
uniform vec2 u_viewport;
uniform float u_dpr;
uniform float u_projection;

vec3 globeNormal(vec2 pos) {
  vec2 angle = radians(pos);
  return vec3(cos(angle.y) * cos(angle.x), cos(angle.y) * sin(angle.x), sin(angle.y));
}

vec3 worldPosition(vec2 pos, float elevation) {
  if (u_projection == 1.0) return vec3(pos, elevation);
  if (u_projection == 2.0) return globeNormal(pos) * (1.0 + elevation * u_units_per_meter);
  float latitude = clamp(pos.y, -85.05112878, 85.05112878);
  float x = (pos.x / 360.0 + 0.5) * 512.0;
  float y = (0.5 + asinh(tan(radians(latitude))) / 6.283185307179586) * 512.0;
#ifndef PROJECT_UNWRAPPED
  if (u_wrap_longitude) x -= floor((x - u_center_world_x) / 512.0 + 0.5) * 512.0;
#endif
  return vec3(x, y, elevation * u_units_per_meter);
}

vec4 projectPosition(vec2 pos, float elevation) {
  return u_view_projection * vec4(worldPosition(pos, elevation), 1.0);
}

vec4 projectOffset(vec2 pos, vec3 offset) {
  vec3 world = worldPosition(pos, offset.z);
  vec2 xy = offset.xy * u_units_per_meter;
  if (u_projection == 2.0) {
    float lon = radians(pos.x);
    vec3 east = vec3(-sin(lon), cos(lon), 0.0);
    vec3 north = cross(globeNormal(pos), east);
    world += east * xy.x + north * xy.y;
  } else {
    world.xy += xy;
  }
  return u_view_projection * vec4(world, 1.0);
}

vec3 projectToScreen(vec2 pos) {
  vec4 clip = projectPosition(pos, 0.0);
  vec2 ndc = clip.xy / clip.w;
  return vec3(
    (ndc.x + 1.0) * 0.5 * u_viewport.x,
    (1.0 - ndc.y) * 0.5 * u_viewport.y,
    u_projection == 2.0 ? clip.z : 0.0
  );
}

// screen.xy \u662F y \u5411\u4E0B\u7684\u753B\u5E03\u50CF\u7D20\uFF0Cscreen.z \u4FDD\u7559\u5730\u7403\u80CC\u9762\u88C1\u526A\u6DF1\u5EA6\u3002
vec4 screenToNdc(vec3 screen) {
  return vec4(
    screen.x / u_viewport.x * 2.0 - 1.0,
    1.0 - screen.y / u_viewport.y * 2.0,
    screen.z, 1.0
  );
}
`;function Kt(t){let e=t;return{u_view_projection:e.viewProjectionMatrix,u_center_world_x:e.centerWorld[0],u_wrap_longitude:e.wrapLongitude!==!1,u_units_per_meter:e.unitsPerMeter,u_viewport:[e.width,e.height],u_dpr:e.dpr,u_projection:e.projection==="globe"?2:e.projection==="simple"?1:0}}var Gt={blend:!0,blendColorOperation:"add",blendColorSrcFactor:"src-alpha",blendColorDstFactor:"one-minus-src-alpha",blendAlphaOperation:"add",blendAlphaSrcFactor:"one",blendAlphaDstFactor:"one-minus-src-alpha",stencilReadMask:255,stencilWriteMask:0,stencilCompare:"equal"};function HR(t){let e=t;return e?[e.get(0),e.get(1)]:null}function J1(t){let e=[];for(let r=0;r<t.length;r++){let n=HR(t.get(r));n&&e.push(n)}return e}function Xg(t){let e=[];for(let r=0;r<t.length;r++){let n=t.get(r);n&&e.push(J1(n))}return e}function Q1(t){let e=t.arrow.getChild(t.geometryColumn??"geometry");if(!e)throw new Error("[l7] \u56FE\u5C42\u9700\u8981\u542B\u51E0\u4F55\u5217\u7684\u6570\u636E");let r=e.type.children[0].type;if(!(r instanceof At)&&!(r instanceof lt))throw new Error("[l7] line \u56FE\u5C42\u9700\u8981 LineString / MultiLineString \u51E0\u4F55");let n=[];for(let i=0;i<t.length;i++){let s=e.get(i);s&&n.push(r instanceof At?[J1(s)]:Xg(s))}return n}function $R(t){let e=[];for(let r=0;r<t.length;r++){let n=t.get(r);n&&e.push(Xg(n))}return e}function eS(t){let e=t.arrow.getChild(t.geometryColumn??"geometry");if(!e)throw new Error("[l7] \u56FE\u5C42\u9700\u8981\u542B\u51E0\u4F55\u5217\u7684\u6570\u636E");let r=e.type.children[0].type;if(!(r instanceof lt))throw new Error("[l7] fill \u56FE\u5C42\u9700\u8981 Polygon / MultiPolygon \u51E0\u4F55");let n=r.children[0].type instanceof At,i=[];for(let s=0;s<t.length;s++){let o=e.get(s);o&&i.push(n?[Xg(o)]:$R(o))}return i}function Pi(t){let e=t.arrow.getChild(t.geometryColumn??"geometry"),r=new Float32Array(t.length*2);if(!e)return r;let n=e.getChildAt(0);for(let i=0;i<t.length*2;i++)r[i]=n.get(i);return r}var WR=222e3;function qR(t,e){let r=new Hc(t,e);if(r.length<7)return[t,e];let n=Math.min(64,Math.max(4,Math.round(r.length/WR)));return Array.from({length:n+1},(i,s)=>{let o=r.sample(s/n);return[o[0],o[1]]})}function KR(t){if(t.length<2)return t;let e=[];for(let r=0;r<t.length-1;r++){let n=qR(t[r],t[r+1]);e.push(...n.slice(0,-1))}return e.push(t[t.length-1]),e}function XR(t){let e=[],r=[];for(let s of t)if(!(s.length<3)){e.length>0&&r.push(e.length/2);for(let o of s)e.push(o[0],o[1])}if(e.length===0)return[];let n=ag(e,r),i=[];for(let s=0;s<n.length;s+=3)i.push([[e[n[s]*2],e[n[s]*2+1]],[e[n[s+1]*2],e[n[s+1]*2+1]],[e[n[s+2]*2],e[n[s+2]*2+1]]]);return i}function YR(t,e){return t[0]===e[0]&&t[1]===e[1]}function al(t,e,r,n){let i=Math.hypot(e[0]-t[0],e[1]-t[1]),s=Math.hypot(r[0]-e[0],r[1]-e[1]),o=Math.hypot(t[0]-r[0],t[1]-r[1]);if(Math.max(i,s,o)<=8){n(t),n(e),n(r);return}if(s>i&&s>=o)return al(e,r,t,n);if(o>i)return al(r,t,e,n);let a=[(t[0]+e[0])/2,(t[1]+e[1])/2];al(t,a,r,n),al(a,e,r,n)}function tS(t,e,r,n=!1){let i=[],s=[],o=[],a=(c,l,u,f)=>{i.push(c[0],c[1],l),s.push(u),o.push(f)};for(let c=0;c<t.length;c++){let l=r?Math.max(0,e[c]??0):0;for(let u of t[c]){for(let f of XR(u))if(n)al(f[0],f[1],f[2],h=>a(h,l,c,1));else for(let h of f)a(h,l,c,1);if(!(!r||l===0))for(let f of u){if(f.length<2)continue;let h=YR(f[0],f[f.length-1])?f.length-1:f.length;for(let d=0;d<h;d++){let p=f[d],m=f[(d+1)%h],g=m[0]-p[0],b=m[1]-p[1],v=Math.hypot(g,b)||1,y=Math.max(.48,Math.min(.86,.66+(b*-.4-g*.6)/v*.18));a(p,0,c,y),a(m,0,c,y),a(m,l,c,y),a(p,0,c,y),a(m,l,c,y),a(p,l,c,y)}}}}return{positions:Float32Array.from(i),featureIndexes:Uint32Array.from(s),shades:Float32Array.from(o)}}function rS(t,e,r){return r.projection==="globe"?P1(t,r.unproject(e)):P1(t,e,n=>r.project(n))}function P1(t,e,r){if(t.length<3)return!1;let n=!1,i=t[t.length-1],[s,o]=r?r(i):i;for(let a of t){let[c,l]=r?r(a):a;o>e[1]!=l>e[1]&&e[0]<s+(c-s)*(e[1]-o)/(l-o)&&(n=!n),s=c,o=l}return n}function nS(t,e,r){let n=!1;for(let i of t)rS(i,e,r)&&(n=!n);return n}var Ah=40075016686e-3,O1=85.05112878;function ZR(t,e){let r=Math.max(-O1,Math.min(O1,e)),n=(t+180)/360*Ah,i=Ah/(2*Math.PI)*(Math.PI-Math.asinh(Math.tan(r*Math.PI/180)));return[n,i]}function JR(t,e){let r=t/Ah*360-180,n=Math.atan(Math.sinh(Math.PI-2*Math.PI*e/Ah))*180/Math.PI;return[r,n]}function QR(t,e,r,n){let i=new Map;for(let o=0;o<t.length;o+=2){let[a,c]=ZR(t[o],t[o+1]),l=r(a,c),u=i.get(l);u||i.set(l,u={count:0,weightSum:0}),u.count++,u.weightSum+=e[o/2]}let s=[];for(let[o,a]of i){let c=n(o).map(([l,u])=>JR(l,u));s.push({ring:c,stats:a})}return s}function eB(t,e){let r=[],n=[];for(let i=0;i<t.length;i++){let s=t[i].ring,o=[e[i*4],e[i*4+1],e[i*4+2],e[i*4+3]];for(let a=1;a<s.length-1;a++)for(let c of[s[0],s[a],s[a+1]])r.push(c[0],c[1]),n.push(o[0],o[1],o[2],o[3])}return{positions:Float32Array.from(r),vertColors:Float32Array.from(n)}}function tB(t,e,r){for(let n=0;n<t.length;n++)if(rS(t[n].ring,e,r))return n;return null}var iS=`#version 300 es
in vec2 a_pos;
in float a_size;
in vec4 a_color;
out vec4 v_color;
${nr}
void main(void) {
  gl_Position = screenToNdc(projectToScreen(a_pos));
  gl_PointSize = a_size * u_dpr;
  v_color = a_color;
}
`,sS=`#version 300 es
precision highp float;
in vec4 v_color;
out vec4 fragColor;
void main(void) {
  if (length(gl_PointCoord - 0.5) > 0.5) discard;
  fragColor = v_color;
}
`;function rB(t,e,r,n){let i=new Float32Array(t.length*4),s=new Float32Array(t.length*3);return t.forEach((o,a)=>{let c=e[o];if(!c)throw new Error(`[l7] iconMapping \u4E0D\u5305\u542B\u56FE\u6807\uFF1A${o}`);if(c.width<=0||c.height<=0)throw new Error(`[l7] iconMapping.${o} \u7684 width/height \u5FC5\u987B\u5927\u4E8E 0`);i.set([c.x/r,c.y/n,(c.x+c.width)/r,(c.y+c.height)/n],a*4),s.set([c.width/c.height,(c.anchorX??c.width/2)/c.width,(c.anchorY??c.height/2)/c.height],a*3)}),{uvRects:i,layouts:s}}function Ch(t,e){return new Promise((r,n)=>{let i=new Image,s=()=>{i.onload=null,i.onerror=null,e?.removeEventListener("abort",o)},o=()=>{s(),i.src="",n(new DOMException("\u56FE\u7247\u52A0\u8F7D\u5DF2\u53D6\u6D88","AbortError"))};if(e?.aborted){o();return}i.crossOrigin="anonymous",i.onload=()=>{s(),r(i)},i.onerror=()=>{s(),n(new Error(`\u56FE\u7247\u52A0\u8F7D\u5931\u8D25: ${t}`))},e?.addEventListener("abort",o,{once:!0}),i.src=t})}function nB(t,e,r){let n=Math.min(1,r/Math.max(t,e));return[Math.max(1,Math.round(t*n)),Math.max(1,Math.round(e*n))]}async function iB(t,e){let r=await t.getImageCount(),n=await t.getImage();for(let i=1;i<r;i++){let s=await t.getImage(i);Math.abs(s.getWidth()-e)<Math.abs(n.getWidth()-e)&&(n=s)}return n}function sB(t){return[t[0],t[1],t[2],t[3]]}async function Yg(t,e,r){let n=Sl().cog;if(!n)throw new Error('[l7] \u4F7F\u7528 COG URL \u524D\u8BF7\u5148 import "@antv/l7/loaders/cog"');let i=n.fromUrl,s=await i(t,{},r),o=await s.getImage(),[a,c]=nB(o.getWidth(),o.getHeight(),e),l=await iB(s,a);return{base:o,image:l,width:a,height:c,bounds:sB(o.getBoundingBox())}}async function oB(t,e,r){let{image:n,width:i,height:s,bounds:o}=await Yg(t,e,r),a=await n.readRGB({width:i,height:s,interleave:!0,resampleMethod:"bilinear",signal:r}),c=Math.max(3,Math.floor(a.length/(i*s))),l=new Uint8Array(i*s*4);for(let u=0;u<i*s;u++)l[u*4]=a[u*c],l[u*4+1]=a[u*c+1],l[u*4+2]=a[u*c+2],l[u*4+3]=c>3?a[u*c+3]:255;return{bounds:o,width:i,height:s,pixels:l}}async function aB(t,e,r,n){let{base:i,image:s,width:o,height:a,bounds:c}=await Yg(t,e,n),l=await s.readRasters({samples:r,width:o,height:a,resampleMethod:"nearest",signal:n});return{bounds:c,width:o,height:a,bands:l,noData:s.getGDALNoData()??i.getGDALNoData()}}async function cB(t,e,r){let{image:n,width:i,height:s,bounds:o}=await Yg(t,e,r),a=await n.readRasters({samples:[0],width:i,height:s,interleave:!0,resampleMethod:"bilinear",signal:r}),c=n.getGDALNoData(),l=Float32Array.from(a,u=>Number.isFinite(u)&&u!==c?u:0);return{bounds:o,width:i,height:s,elevations:l}}function oS(t,e,r,n){if(!Number.isFinite(e)||e===n)return null;if(t==="band")return e;if(!Number.isFinite(r)||r===n)return null;let i;switch(t){case"add":i=e+r;break;case"subtract":i=e-r;break;case"multiply":i=e*r;break;case"divide":i=e/r;break;case"normalizedDifference":i=(e-r)/(e+r);break}return Number.isFinite(i)?i:null}function lB(t,e){let{bounds:r,width:n,height:i,bands:[s,o],noData:a}=t,[c,l]=e.domain??(e.operation==="normalizedDifference"?[-1,1]:[0,255]);if(!(c<l))throw new Error("[l7] \u6805\u683C\u5206\u6790 domain \u5FC5\u987B\u6309\u5347\u5E8F\u6392\u5217");let u=new Uint8Array(n*i*4);for(let f=0;f<n*i;f++){let h=oS(e.operation,s[f],o?.[f],a);if(h===null)continue;let d=Math.round(255*Math.max(0,Math.min(1,(h-c)/(l-c)))),p=f*4;u[p]=d,u[p+1]=d,u[p+2]=d,u[p+3]=255}return{bounds:r,width:n,height:i,pixels:u}}function uB(){let t=[{shade:1,vertices:[[-1,-1,1],[1,-1,1],[1,1,1],[-1,-1,1],[1,1,1],[-1,1,1]]},{shade:.82,vertices:[[-1,-1,0],[1,-1,0],[1,-1,1],[-1,-1,0],[1,-1,1],[-1,-1,1]]},{shade:.7,vertices:[[1,-1,0],[1,1,0],[1,1,1],[1,-1,0],[1,1,1],[1,-1,1]]},{shade:.62,vertices:[[1,1,0],[-1,1,0],[-1,1,1],[1,1,0],[-1,1,1],[1,1,1]]},{shade:.74,vertices:[[-1,1,0],[-1,-1,0],[-1,-1,1],[-1,1,0],[-1,-1,1],[-1,1,1]]}],e=[],r=[];for(let n of t)for(let i of n.vertices)e.push(...i),r.push(n.shade);return{corners:Float32Array.from(e),shades:Float32Array.from(r)}}function fB(t){let[e,r,n,i]=t.bounds,s=new Float32Array((t.width-1)*(t.height-1)*6*3),o=new Float32Array((t.width-1)*(t.height-1)*6*2),a=0,c=0,l=(u,f)=>{let h=u/(t.width-1),d=f/(t.height-1);s[a++]=e+h*(n-e),s[a++]=i-d*(i-r),s[a++]=t.elevations[f*t.width+u],o[c++]=h,o[c++]=d};for(let u=0;u<t.height-1;u++)for(let f=0;f<t.width-1;f++)l(f,u),l(f+1,u),l(f+1,u+1),l(f,u),l(f+1,u+1),l(f,u+1);return{positions:s,uvs:o}}function hB(t){let e=Array.isArray(t)?t:t&&typeof t=="object"&&"length"in t&&"get"in t?Array.from({length:t.length},(r,n)=>t.get(n)):[];if(e.some(r=>typeof r!="number"||!Number.isFinite(r)))throw new Error("[l7] trips \u65F6\u95F4\u6570\u7EC4\u53EA\u80FD\u5305\u542B\u6709\u9650\u6570\u5B57");return e}function dB(t,e,r){let n=new ch(new lh(t)),i={points:[],lines:[],polygons:[]},s=r??Object.keys(n.layers);for(let o of s){let a=n.layers[o];if(a)for(let c=0;c<a.length;c++){let l=a.feature(c).toGeoJSON(e.x,e.y,e.z),u={...l.properties??{},sourceLayer:o,...l.id===void 0?{}:{id:l.id}},f=l.geometry;if(f.type==="Point")i.points.push({geometry:f,properties:u});else if(f.type==="MultiPoint")for(let h of f.coordinates)i.points.push({geometry:{type:"Point",coordinates:h},properties:u});else f.type==="LineString"?i.lines.push({geometry:{type:"MultiLineString",coordinates:[f.coordinates]},properties:u}):f.type==="MultiLineString"?i.lines.push({geometry:f,properties:u}):f.type==="Polygon"?i.polygons.push({geometry:{type:"MultiPolygon",coordinates:[f.coordinates]},properties:u}):f.type==="MultiPolygon"&&i.polygons.push({geometry:f,properties:u})}}return i}var U1=200;function pB(t,e){let r=[...e.filter((o,a)=>a%16===0),...e.filter((o,a)=>a%4===0&&a%16!==0),...e.filter((o,a)=>a%4!==0)],n=new Float32Array(r.length*3),i=new Float32Array(r.length*4),s=[0,0,0];for(let o=0;o<r.length;o++){let a=r[o];n.set(t.positions.subarray(a*3,a*3+3),o*3),i.set(t.colors.subarray(a*4,a*4+4),o*4),s[0]+=t.positions[a*3],s[1]+=t.positions[a*3+1],s[2]+=t.positions[a*3+2]}return r.length&&(s[0]/=r.length,s[1]/=r.length,s[2]/=r.length),{positions:n,colors:i,center:s,counts:[Math.ceil(r.length/16),Math.ceil(r.length/4),r.length]}}function mB(t,e){if(!e||t.pointCount===0)return[{positions:t.positions,colors:t.colors,center:[0,0,0],counts:[t.pointCount,t.pointCount,t.pointCount]}];let r=new Map;for(let n=0;n<t.pointCount;n++){let i=t.positions[n*3],s=t.positions[n*3+1],o=`${Math.floor(i/U1)},${Math.floor(s/U1)}`,a=r.get(o);a?a.push(n):r.set(o,[n])}return[...r.values()].map(n=>pB(t,n))}function gB(t,e,r){return e<.03||r>.45?t[0]:e<.1||r>.22?t[1]:t[2]}function yB(t,e){let r=t[1]+e[1]/111320;return[t[0]+e[0]/(111320*Math.cos(t[1]*Math.PI/180)),r]}async function bB(t,e){let r=Sl().pointCloud;if(!r)throw new Error('[l7] \u4F7F\u7528\u70B9\u4E91 URL \u524D\u8BF7\u5148 import "@antv/l7/loaders/point-cloud"');let n=r.load,i=await n(t,[r.PLYLoader,r.LASLoader],{core:{worker:!0,fetch:{signal:e}}}),s=i.attributes.POSITION?.value;if(!s)throw new Error("[l7] \u70B9\u4E91\u6587\u4EF6\u7F3A\u5C11 POSITION \u5C5E\u6027");let o=[1/0,1/0,1/0,-1/0,-1/0,-1/0];for(let l=0;l<s.length;l+=3)o[0]=Math.min(o[0],s[l]),o[1]=Math.min(o[1],s[l+1]),o[2]=Math.min(o[2],s[l+2]),o[3]=Math.max(o[3],s[l]),o[4]=Math.max(o[4],s[l+1]),o[5]=Math.max(o[5],s[l+2]);let a=[(o[0]+o[3])/2,(o[1]+o[4])/2,o[2]],c=new Float32Array(s.length);for(let l=0;l<s.length;l+=3)c[l]=s[l]-a[0],c[l+1]=s[l+1]-a[1],c[l+2]=s[l+2]-a[2];return{positions:c,colors:i.attributes.COLOR_0?.value}}function vB(t,e,r){if(t.positions.length%3!==0)throw new Error("[l7] point-cloud.positions \u957F\u5EA6\u5FC5\u987B\u662F 3 \u7684\u500D\u6570");let n=t.positions.length/3,i=t.positions instanceof Float32Array?t.positions:Float32Array.from(t.positions),s=new Float32Array(n*4),o=Ln(e);if(!t.colors){for(let c=0;c<n;c++)s.set([o[0],o[1],o[2],o[3]*r],c*4);return{positions:i,colors:s,pointCount:n}}let a=t.colors.length/n;if(a!==3&&a!==4)throw new Error("[l7] point-cloud.colors \u5FC5\u987B\u4E3A\u9010\u70B9 RGB \u6216 RGBA");for(let c=0;c<n;c++){let l=c*a,u=c*4;s[u]=t.colors[l]/255,s[u+1]=t.colors[l+1]/255,s[u+2]=t.colors[l+2]/255,s[u+3]=(a===4?t.colors[l+3]/255:1)*r}return{positions:i,colors:s,pointCount:n}}function wh(t){return Array.isArray(t)&&t.length===2&&t.every(e=>typeof e=="number"&&Number.isFinite(e))}function aS(t){if(Array.isArray(t)){if(t.length!==4||t.some(s=>typeof s!="number"||!Number.isFinite(s)))throw new Error("[l7] bitmap.bounds \u5FC5\u987B\u662F\u56DB\u4E2A\u6709\u9650\u6570\u5B57");let[e,r,n,i]=t;return[[e,i],[n,i],[n,r],[e,r]]}if(!t||!wh(t.topLeft)||!wh(t.topRight)||!wh(t.bottomRight)||!wh(t.bottomLeft))throw new Error("[l7] bitmap.bounds \u5177\u540D\u56DB\u89D2\u5FC5\u987B\u90FD\u662F\u6709\u9650\u7ECF\u7EAC\u5EA6\u5750\u6807");return[t.topLeft,t.topRight,t.bottomRight,t.bottomLeft]}function Zg(t,e=1){let[r,n,i,s]=t,o=new Float32Array(e*e*12),a=new Float32Array(o.length),c=[[0,0],[1,0],[1,1],[0,0],[1,1],[0,1]],l=0;for(let u=0;u<e;u++)for(let f=0;f<e;f++)for(let[h,d]of c){let p=(f+h)/e,m=(u+d)/e,g=(1-m)*(1-p),b=(1-m)*p;o[l]=g*r[0]+b*n[0]+m*(p*i[0]+(1-p)*s[0]),o[l+1]=g*r[1]+b*n[1]+m*(p*i[1]+(1-p)*s[1]),a[l]=p,a[l+1]=m,l+=2}return{positions:o,uvs:a}}var cS=`
in vec2 a_pos;
in vec2 a_uv;
out vec2 v_uv;
${nr}
void main(void) {
  gl_Position = screenToNdc(projectToScreen(a_pos));
  v_uv = a_uv;
}
`,_B=`#version 300 es${cS}`,xB=`#version 300 es
#define PROJECT_UNWRAPPED${cS}`,SB=`#version 300 es
precision highp float;
in vec2 v_uv;
uniform sampler2D u_texture;
uniform float u_opacity;
out vec4 fragColor;
void main(void) {
  vec4 c = texture(u_texture, v_uv);
  fragColor = vec4(c.rgb, c.a * u_opacity);
}
`;function Jg(t,e,r,n,i,s=_B){let o=e.add(t.createTexture({id:`${r}-texture`,data:"pixels"in i?i.pixels:i,width:i.width,height:i.height,format:"rgba8unorm",sampler:{magFilter:"linear",minFilter:"linear"}}));return e.add(new xe(t,{id:r,vs:s,fs:SB,topology:"triangle-list",bufferLayout:[{name:"a_pos",stepMode:"vertex",format:"float32x2"},{name:"a_uv",stepMode:"vertex",format:"float32x2"}],vertexCount:n.positions.length/2,attributes:{a_pos:e.add(t.createBuffer({data:n.positions})),a_uv:e.add(t.createBuffer({data:n.uvs}))},bindings:{u_texture:o},parameters:Gt}))}function Qg(t,e,r,n){t.props.uniforms={...Kt(r),u_opacity:n},t.draw(e)}function vt(t,e){return t.id??e}function _t(t){return t.visible??!0}function Ct(t){return t.opacity??1}function Rn(t){return t.pickable??!!(t.onHover||t.onClick)}function Lh(t,e,r,n){let i=-1,s=1/0;for(let o=0;o<t.length;o+=2){let a=(typeof n=="number"?n:n[o/2]/2+2)*r.dpr,c=[t[o],t[o+1]];if((r.projectDepth?.(c)??0)>1)continue;let[l,u]=r.project(c),f=l-e[0],h=u-e[1],d=f*f+h*h;d<=a*a&&d<s&&(i=o/2,s=d)}return i>=0?i:null}var Et=class{constructor(){this.resources=[]}add(t){return this.resources.push(t),t}destroy(){for(let t=this.resources.length-1;t>=0;t--)this.resources[t].destroy();this.resources.length=0}},lS=class{constructor(t,e={}){this.resources=new Et,this.model=null,this.id=vt(e,"point-layer"),this.data=t,this.positions=Pi(t);let r=vr(t,e.getRadius??5);for(let n=0;n<r.length;n++)r[n]=r[n]*2;this.sizes=r,this.colors=Di(t,e.getFillColor??"#3873d9",Ct(e)),this.visible=_t(e),this.pickable=Rn(e),this.onHover=e.onHover,this.onClick=e.onClick}build({device:t}){this.resources.destroy(),this.model=this.resources.add(new xe(t,{id:this.id,vs:iS,fs:sS,topology:"point-list",bufferLayout:[{name:"a_pos",stepMode:"vertex",format:"float32x2"},{name:"a_size",stepMode:"vertex",format:"float32"},{name:"a_color",stepMode:"vertex",format:"float32x4"}],vertexCount:this.positions.length/2,attributes:{a_pos:this.resources.add(t.createBuffer({data:this.positions})),a_size:this.resources.add(t.createBuffer({data:this.sizes})),a_color:this.resources.add(t.createBuffer({data:this.colors}))},parameters:Gt}))}draw(t,e){let r=this.model;r.props.uniforms=Kt(e),r.draw(t)}pick(t,e){return Lh(this.positions,t,e,this.sizes)}destroy(){this.resources.destroy(),this.model=null}};function V1(t,e,r){let n=r[0]-e[0],i=r[1]-e[1],s=t[0]-e[0],o=t[1]-e[1],a=n*n+i*i,c=a===0?0:Math.max(0,Math.min(1,(s*n+o*i)/a)),l=s-c*n,u=o-c*i;return l*l+u*u}function uS(t,e,r,n){if(t.length<2)return!1;let i=n.project(t[0]),s=n.projectDepth?.(t[0])??0;for(let o=1;o<t.length;o++){let a=n.project(t[o]),c=n.projectDepth?.(t[o])??0;if(s<=1||c<=1){if(s>1||c>1){let l=(1-s)/(c-s),u=[i[0]+(a[0]-i[0])*l,i[1]+(a[1]-i[1])*l];if(V1(e,s>1?u:i,c>1?u:a)<=r)return!0}else if(V1(e,i,a)<=r)return!0}i=a,s=c}return!1}var wB=new Float32Array([0,-1,1,-1,0,1,1,-1,1,1,0,1]),MB=`#version 300 es
in vec2 a_start;
in vec2 a_end;
in vec2 a_corner;
in vec4 a_color;
in float a_width;
out vec4 v_color;
${nr}
void main(void) {
  vec3 start = projectToScreen(a_start);
  vec3 end = projectToScreen(a_end);
  vec2 s = start.xy;
  vec2 e = end.xy;
  vec2 dir = e - s;
  vec2 normal = vec2(dir.y, -dir.x) / max(length(dir), 1e-6);
  // \u7EBF\u5BBD\u4E3A\u5C4F\u5E55\u50CF\u7D20\uFF08deck.gl PathLayer \u53E3\u5F84\uFF09\uFF0C\u7F29\u653E\u65F6\u7EBF\u5BBD\u6052\u5B9A
  vec2 pos = s + a_corner.x * dir + normal * (a_corner.y * a_width * 0.5 * u_dpr);
  gl_Position = screenToNdc(vec3(pos, mix(start.z, end.z, a_corner.x)));
  v_color = a_color;
}
`,IB=`#version 300 es
precision highp float;
in vec4 v_color;
out vec4 fragColor;
void main(void) {
  fragColor = v_color;
}
`,e0=class{constructor(t,e={}){this.resources=new Et,this.model=null,this.id=vt(e,"line-layer"),this.data=t,this.visible=_t(e),this.pickable=Rn(e),this.onHover=e.onHover,this.onClick=e.onClick;let r=Q1(t);this.paths=e.curve==="great-circle"?r.map(s=>s.map(KR)):r,this.widths=vr(t,e.getWidth??1),this.colors=Di(t,e.getColor??"#1890ff",Ct(e));let n=0;for(let s of this.paths)for(let o of s)n+=Math.max(o.length-1,0);this.starts=new Float32Array(n*2),this.ends=new Float32Array(n*2),this.segmentColors=new Float32Array(n*4),this.segmentWidths=new Float32Array(n);let i=0;for(let s=0;s<this.paths.length;s++){let o=this.colors[s*4],a=this.colors[s*4+1],c=this.colors[s*4+2],l=this.colors[s*4+3],u=this.widths[s];for(let f of this.paths[s])for(let h=0;h<f.length-1;h++){let d=i*2;this.starts[d]=f[h][0],this.starts[d+1]=f[h][1],this.ends[d]=f[h+1][0],this.ends[d+1]=f[h+1][1];let p=i*4;this.segmentColors[p]=o,this.segmentColors[p+1]=a,this.segmentColors[p+2]=c,this.segmentColors[p+3]=l,this.segmentWidths[i]=u,i++}}}build({device:t}){this.starts.length!==0&&(this.resources.destroy(),this.model=this.resources.add(new xe(t,{id:this.id,vs:MB,fs:IB,topology:"triangle-list",isInstanced:!0,bufferLayout:[{name:"a_start",stepMode:"instance",format:"float32x2"},{name:"a_end",stepMode:"instance",format:"float32x2"},{name:"a_corner",stepMode:"vertex",format:"float32x2"},{name:"a_color",stepMode:"instance",format:"float32x4"},{name:"a_width",stepMode:"instance",format:"float32"}],vertexCount:6,instanceCount:this.starts.length/2,attributes:{a_start:this.resources.add(t.createBuffer({data:this.starts})),a_end:this.resources.add(t.createBuffer({data:this.ends})),a_corner:this.resources.add(t.createBuffer({data:wB})),a_color:this.resources.add(t.createBuffer({data:this.segmentColors})),a_width:this.resources.add(t.createBuffer({data:this.segmentWidths}))},parameters:Gt})))}draw(t,e){let r=this.model;r&&(r.props.uniforms=Kt(e),r.draw(t))}pick(t,e){for(let r=0;r<this.paths.length;r++){let n=((this.widths[r]/2+2)*e.dpr)**2;for(let i of this.paths[r])if(uS(i,t,n,e))return r}return null}destroy(){this.resources.destroy(),this.model=null}},AB=class extends e0{constructor(t,e={}){super(t,{...e,id:e.id??"arc-layer",curve:"great-circle"})}},TB=`#version 300 es
in vec3 a_pos;
in vec4 a_color;
in float a_shade;
out vec4 v_color;
${nr}
void main(void) {
  gl_Position = projectPosition(a_pos.xy, a_pos.z);
  v_color = vec4(a_color.rgb * a_shade, a_color.a);
}
`,EB=`#version 300 es
precision highp float;
in vec4 v_color;
out vec4 fragColor;
void main(void) {
  fragColor = v_color;
}
`,fS=class{constructor(t,e={}){this.resources=new Et,this.model=null,this.id=vt(e,"polygon-layer"),this.data=t,this.visible=_t(e),this.pickable=Rn(e),this.onHover=e.onHover,this.onClick=e.onClick,this.polygons=eS(t),this.extruded=e.extruded??e.getElevation!==void 0,this.colors=Di(t,e.getFillColor??"#1890ff",Ct(e)),this.elevations=vr(t,e.getElevation??0)}build({device:t,viewport:e}){let r=tS(this.polygons,this.elevations,this.extruded,e.projection==="globe");if(r.positions.length===0)return;let n=new Float32Array(r.featureIndexes.length*4);for(let i=0;i<r.featureIndexes.length;i++){let s=r.featureIndexes[i];n.set(this.colors.subarray(s*4,s*4+4),i*4)}this.resources.destroy(),this.model=this.resources.add(new xe(t,{id:this.id,vs:TB,fs:EB,topology:"triangle-list",bufferLayout:[{name:"a_pos",stepMode:"vertex",format:"float32x3"},{name:"a_color",stepMode:"vertex",format:"float32x4"},{name:"a_shade",stepMode:"vertex",format:"float32"}],vertexCount:r.positions.length/3,attributes:{a_pos:this.resources.add(t.createBuffer({data:r.positions})),a_color:this.resources.add(t.createBuffer({data:n})),a_shade:this.resources.add(t.createBuffer({data:r.shades}))},parameters:{...Gt,depthWriteEnabled:this.extruded,depthCompare:"less-equal"}}))}draw(t,e){let r=this.model;r&&(r.props.uniforms=Kt(e),r.draw(t))}pick(t,e){for(let r=0;r<this.polygons.length;r++){let n=!1;for(let i of this.polygons[r])nS(i,t,e)&&(n=!n);if(n)return r}return null}destroy(){this.resources.destroy(),this.model=null}},CB=["#0000ff00","#0000ff","#00ffff","#00ff00","#ffff00","#ff0000"];function LB(t){if(t.length<2)throw new Error("[l7] heatmap.colorRange \u81F3\u5C11\u9700\u8981\u4E24\u4E2A\u989C\u8272");let e=t.map(i=>Ln(i)),r=e.map((i,s)=>`const vec4 RAMP_${s} = vec4(${i.map(o=>o.toFixed(4)).join(", ")});`).join(`
`),n=e.slice(1).map((i,s)=>`c = mix(c, RAMP_${s+1}, clamp(s - ${s}.0, 0.0, 1.0));`).join(`
  `);return`#version 300 es
precision highp float;
in vec2 v_uv;
uniform sampler2D u_density;
uniform float u_opacity;
out vec4 fragColor;
${r}
void main(void) {
  float density = texture(u_density, v_uv).r;
  if (density <= 0.0) discard;
  float s = clamp(density, 0.0, 1.0) * ${e.length-1}.0;
  vec4 c = RAMP_0;
  ${n}
  fragColor = vec4(c.rgb, c.a * u_opacity);
}
`}var RB=`#version 300 es
in vec2 a_pos;
in float a_weight;
uniform float u_radius;
out float v_weight;
${nr}
void main(void) {
  gl_Position = screenToNdc(projectToScreen(a_pos));
  gl_PointSize = u_radius * u_dpr * 2.0;
  v_weight = a_weight;
}
`,BB=`#version 300 es
precision highp float;
uniform float u_intensity;
in float v_weight;
out vec4 fragColor;
void main(void) {
  float d = length(gl_PointCoord - 0.5) * 2.0;
  if (d > 1.0) discard;
  float f = 1.0 - d;
  fragColor = vec4(f * f * u_intensity * v_weight, 0.0, 0.0, 1.0);
}
`,FB=`#version 300 es
out vec2 v_uv;
void main(void) {
  vec2 pos = vec2(gl_VertexID == 1 ? 3.0 : -1.0, gl_VertexID == 2 ? 3.0 : -1.0);
  v_uv = (pos + 1.0) * 0.5;
  gl_Position = vec4(pos, 0.0, 1.0);
}
`,NB=class{constructor(t,e={}){this.pickable=!1,this.splatResources=new Et,this.targetResources=new Et,this.device=null,this.fbo=null,this.splatModel=null,this.colorizeModel=null,this.id=vt(e,"heatmap-layer"),this.data=t,this.positions=Pi(t),this.weights=vr(t,e.getWeight??1),this.radius=e.radiusPixels??30,this.intensity=e.intensity??.05,this.opacity=Ct(e),this.visible=_t(e),this.colorizeFragment=LB(e.colorRange??CB)}build({device:t}){this.splatResources.destroy(),this.targetResources.destroy(),this.fbo=null,this.colorizeModel=null,this.device=t,this.positions.length!==0&&(this.splatModel=this.splatResources.add(new xe(t,{id:`${this.id}-splat`,vs:RB,fs:BB,topology:"point-list",bufferLayout:[{name:"a_pos",stepMode:"vertex",format:"float32x2"},{name:"a_weight",stepMode:"vertex",format:"float32"}],vertexCount:this.positions.length/2,attributes:{a_pos:this.splatResources.add(t.createBuffer({data:this.positions})),a_weight:this.splatResources.add(t.createBuffer({data:this.weights}))},parameters:{blend:!0,blendColorOperation:"add",blendColorSrcFactor:"one",blendColorDstFactor:"one",blendAlphaOperation:"add",blendAlphaSrcFactor:"one",blendAlphaDstFactor:"one"}})))}draw(t,e){let r=this.device,n=this.splatModel;if(!r||!n)return;let i=e;(!this.fbo||this.fbo.width!==i.width||this.fbo.height!==i.height)&&this.rebuildTargets(r,i.width,i.height);let s=r.beginRenderPass({framebuffer:this.fbo,clearColor:[0,0,0,0]});n.props.uniforms={...Kt(i),u_radius:this.radius,u_intensity:this.intensity},n.draw(s),s.end();let o=this.colorizeModel;o.props.uniforms={u_opacity:this.opacity},o.draw(t)}pick(){return null}rebuildTargets(t,e,r){this.targetResources.destroy(),this.fbo=this.targetResources.add(t.createFramebuffer({width:e,height:r,colorAttachments:["rgba8unorm"]})),this.colorizeModel=this.targetResources.add(new xe(t,{id:`${this.id}-colorize`,vs:FB,fs:this.colorizeFragment,topology:"triangle-list",vertexCount:3,bindings:{u_density:this.fbo.colorAttachments[0]},parameters:Gt}))}destroy(){this.targetResources.destroy(),this.colorizeModel=null,this.splatResources.destroy(),this.splatModel=null,this.fbo=null,this.device=null}};function DB(t,e,r){let n=[...new Set(Array.from({length:e.length},(u,f)=>t[f*2]))].sort((u,f)=>u-f),i=[...new Set(Array.from({length:r.length},(u,f)=>t[f*2+1]))].sort((u,f)=>u-f),s=new Map(n.map((u,f)=>[u,f])),o=new Map(i.map((u,f)=>[u,f])),a=new Float32Array(n.length*i.length).fill(Number.NaN),c=new Float32Array(a.length).fill(Number.NaN);for(let u=0;u<e.length;u++){let f=s.get(t[u*2]),h=o.get(t[u*2+1]);a[h*n.length+f]=e[u],c[h*n.length+f]=r[u]}let l=!1;for(let u=0;u<i.length-1&&!l;u++)for(let f=0;f<n.length-1;f++)if([u*n.length+f,u*n.length+f+1,(u+1)*n.length+f,(u+1)*n.length+f+1].every(d=>Number.isFinite(a[d])&&Number.isFinite(c[d]))){l=!0;break}if(!l)throw new Error("[l7] wind \u56FE\u5C42\u81F3\u5C11\u9700\u8981\u4E00\u4E2A\u5B8C\u6574\u7684 2\xD72 \u7ECF\u7EAC\u7F51\u683C");return{units:"m/s",west:n[0],south:i[0],east:n[n.length-1],north:i[i.length-1],columns:n.length,rows:i.length,longitudes:n,latitudes:i,u:a,v:c}}function Th(t,e,r){if(e<t.west||e>t.east||r<t.south||r>t.north)return null;let n=k1(t.longitudes,e),i=k1(t.latitudes,r);if(!n||!i)return null;let[s,o]=n,[a,c]=i,l=[a*t.columns+s,a*t.columns+s+1,(a+1)*t.columns+s,(a+1)*t.columns+s+1];if(l.some(f=>!Number.isFinite(t.u[f])||!Number.isFinite(t.v[f])))return null;let u=f=>{let h=f[l[0]]*(1-o)+f[l[1]]*o,d=f[l[2]]*(1-o)+f[l[3]]*o;return h*(1-c)+d*c};return[u(t.u),u(t.v)]}function jg(t,e,r,n){let i=jd([t,e],[r,n]);return[i[0],i[1]]}function PB(t,e,r,n,i){let s=Th(t,e,r);if(!s)return null;let o=jg(e,r,s[0]*n*i*.5,s[1]*n*i*.5),a=Th(t,o[0],o[1]);return a?jg(e,r,a[0]*n*i,a[1]*n*i):null}function k1(t,e){if(t.length<2||e<t[0]||e>t[t.length-1])return null;let r=0,n=t.length-1;for(;r+1<n;){let s=r+n>>1;t[s]<=e?r=s:n=s}let i=t[r+1]-t[r];return[r,i===0?0:(e-t[r])/i]}function Vg(t,e){let r=Math.sin((t+1)*(12.9898+e*17.23))*43758.5453;return r-Math.floor(r)}var OB=`#version 300 es
in vec2 a_pos;
in vec2 a_velocity;
in float a_size;
in vec4 a_color;
in float a_opacity;
uniform float u_trail_length;
out vec4 v_color;
out vec2 v_direction;
out float v_sprite_size;
out float v_width;
out float v_trail_length;
${nr}
void main(void) {
  float speed = length(a_velocity);
  vec3 screen = projectToScreen(a_pos);
  vec2 direction = vec2(0.0);
  if (speed > 0.0) {
    vec2 next = projectToScreen(a_pos + a_velocity / speed * 0.01).xy;
    vec2 delta = next - screen.xy;
    direction = delta / max(length(delta), 1e-6);
  }
  float trailLength = u_trail_length * u_dpr;
  float width = a_size * u_dpr;
  float spriteSize = max(trailLength, width);
  screen.xy -= direction * trailLength * 0.5;
  gl_Position = screenToNdc(screen);
  gl_PointSize = speed > 0.0 ? spriteSize : 0.0;
  v_color = vec4(a_color.rgb, a_color.a * a_opacity);
  v_direction = direction;
  v_sprite_size = spriteSize;
  v_width = width;
  v_trail_length = trailLength;
}
`,UB=`#version 300 es
precision highp float;
in vec4 v_color;
in vec2 v_direction;
in float v_sprite_size;
in float v_width;
in float v_trail_length;
out vec4 fragColor;
void main(void) {
  // WebGL gl_PointCoord \u4E0E\u5C4F\u5E55\u5750\u6807\u540C\u4E3A y \u5411\u4E0B\uFF0C\u4E0D\u518D\u989D\u5916\u7FFB\u8F6C\u3002
  vec2 p = (gl_PointCoord - 0.5) * v_sprite_size;
  float along = dot(p, v_direction);
  float across = abs(dot(p, vec2(-v_direction.y, v_direction.x)));
  float halfLength = v_trail_length * 0.5;
  float halfWidth = v_width * 0.5;
  if (abs(along) > halfLength || across > halfWidth) discard;
  float tail = smoothstep(-halfLength, halfLength, along);
  float edge = 1.0 - smoothstep(halfWidth * 0.35, halfWidth, across);
  fragColor = vec4(v_color.rgb, v_color.a * tail * edge);
}
`,VB=class{constructor(t,e={}){this.pickable=!1,this.seedIndex=0,this.lastFrame=0,this.resources=new Et,this.positionBuffer=null,this.velocityBuffer=null,this.opacityBuffer=null,this.model=null,this.invalidate=()=>{},this.id=vt(e,"wind-layer"),this.data=t,this.visible=_t(e);let r=Pi(t),n=vr(t,e.getU??{field:"u",fallback:0}),i=vr(t,e.getV??{field:"v",fallback:0}),s=vr(t,e.getSize??2),o=Di(t,e.getColor??"#47a3ff",Ct(e));this.field=DB(r,n,i);let a=e.particleCount??1200;this.positions=new Float32Array(a*2),this.velocities=new Float32Array(a*2),this.sizes=new Float32Array(a),this.colors=new Float32Array(a*4),this.opacities=new Float32Array(a),this.ages=new Float32Array(a),this.maxAges=new Float32Array(a);for(let c=0;c<a;c++){let l=c%t.length;this.sizes[c]=s[l],this.colors.set(o.subarray(l*4,l*4+4),c*4),this.maxAges[c]=4+Vg(c,3)*8,this.seedParticle(c)}this.speedFactor=e.speedFactor??1e4,this.trailLength=e.trailLengthPixels??12}build({device:t,invalidate:e}){this.invalidate=e,this.resources.destroy(),this.positionBuffer=this.resources.add(t.createBuffer({data:this.positions,usage:le.VERTEX|le.COPY_DST})),this.velocityBuffer=this.resources.add(t.createBuffer({data:this.velocities,usage:le.VERTEX|le.COPY_DST})),this.opacityBuffer=this.resources.add(t.createBuffer({data:this.opacities,usage:le.VERTEX|le.COPY_DST})),this.model=this.resources.add(new xe(t,{id:this.id,vs:OB,fs:UB,topology:"point-list",bufferLayout:[{name:"a_pos",stepMode:"vertex",format:"float32x2"},{name:"a_velocity",stepMode:"vertex",format:"float32x2"},{name:"a_size",stepMode:"vertex",format:"float32"},{name:"a_color",stepMode:"vertex",format:"float32x4"},{name:"a_opacity",stepMode:"vertex",format:"float32"}],vertexCount:this.positions.length/2,attributes:{a_pos:this.positionBuffer,a_velocity:this.velocityBuffer,a_size:this.resources.add(t.createBuffer({data:this.sizes})),a_color:this.resources.add(t.createBuffer({data:this.colors})),a_opacity:this.opacityBuffer},parameters:Gt}))}draw(t,e){let r=this.model;r&&(this.advance(performance.now()),r.props.uniforms={...Kt(e),u_trail_length:this.trailLength},r.draw(t),this.invalidate())}pick(){return null}destroy(){this.resources.destroy(),this.model=null,this.positionBuffer=null,this.velocityBuffer=null,this.opacityBuffer=null,this.invalidate=()=>{}}advance(t){if(this.lastFrame===0){this.lastFrame=t;return}let e=Math.min((t-this.lastFrame)/1e3,.05);this.lastFrame=t;for(let r=0;r<this.positions.length/2;r++){if(this.ages[r]<0){this.ages[r]-=e,this.opacities[r]=Math.max(0,1+this.ages[r]/.8),this.ages[r]<=-.8&&this.seedParticle(r);continue}let n=r*2,i=Th(this.field,this.positions[n],this.positions[n+1]);if(!i||Math.hypot(i[0],i[1])<.01){this.startFadeOut(r);continue}let s=PB(this.field,this.positions[n],this.positions[n+1],e,this.speedFactor);if(!s){this.startFadeOut(r);continue}this.velocities[n]=s[0]-this.positions[n],this.velocities[n+1]=s[1]-this.positions[n+1],this.positions[n]=s[0],this.positions[n+1]=s[1],this.ages[r]+=e,this.opacities[r]=Math.max(0,Math.min(this.ages[r]/.3,(this.maxAges[r]-this.ages[r])/.8)),this.ages[r]>=this.maxAges[r]&&this.seedParticle(r)}this.positionBuffer?.write(this.positions),this.velocityBuffer?.write(this.velocities),this.opacityBuffer?.write(this.opacities)}seedParticle(t){let e=t*2,r=this.seedIndex++;this.positions[e]=this.field.west+(this.field.east-this.field.west)*Vg(r,1),this.positions[e+1]=this.field.south+(this.field.north-this.field.south)*Vg(r,2);let n=Th(this.field,this.positions[e],this.positions[e+1]),i=n?jg(this.positions[e],this.positions[e+1],n[0],n[1]):null;this.velocities[e]=i?i[0]-this.positions[e]:0,this.velocities[e+1]=i?i[1]-this.positions[e+1]:0,this.ages[t]=0,this.opacities[t]=0}startFadeOut(t){this.ages[t]=Math.min(-1e-6,(this.opacities[t]-1)*.8)}},kB=`#version 300 es
in vec2 a_pos;
in vec4 a_color;
out vec4 v_color;
${nr}
void main(void) {
  gl_Position = screenToNdc(projectToScreen(a_pos));
  v_color = a_color;
}
`,GB=`#version 300 es
precision highp float;
in vec4 v_color;
out vec4 fragColor;
void main(void) {
  fragColor = v_color;
}
`,hS=class{constructor(t,e,r,n){this.resources=new Et,this.model=null,this.id=vt(e,r),this.data=t,this.visible=_t(e),this.pickable=Rn(e),this.onHover=e.onHover,this.onClick=e.onClick,this.cells=QR(Pi(t),vr(t,e.getWeight??1),n.key,n.ring);let i=Kg(o=>this.cells[o].stats,this.cells.length,e.getFillColor??"#1890ff",Ct(e)),s=eB(this.cells,i);this.positions=s.positions,this.vertColors=s.vertColors}build({device:t}){this.positions.length!==0&&(this.resources.destroy(),this.model=this.resources.add(new xe(t,{id:this.id,vs:kB,fs:GB,topology:"triangle-list",bufferLayout:[{name:"a_pos",stepMode:"vertex",format:"float32x2"},{name:"a_color",stepMode:"vertex",format:"float32x4"}],vertexCount:this.positions.length/2,attributes:{a_pos:this.resources.add(t.createBuffer({data:this.positions})),a_color:this.resources.add(t.createBuffer({data:this.vertColors}))},parameters:Gt})))}draw(t,e){let r=this.model;r&&(r.props.uniforms=Kt(e),r.draw(t))}pick(t,e){return tB(this.cells,t,e)}getFeatureProperties(t){return this.cells[t].stats}destroy(){this.resources.destroy(),this.model=null}},zB=class extends hS{constructor(t,e={}){let r=e.cellSizeMeters??5e4;super(t,e,"grid-layer",{key:(n,i)=>`${Math.floor(n/r)}:${Math.floor(i/r)}`,ring:n=>{let[i,s]=n.split(":").map(Number),o=i*r,a=s*r,c=(i+1)*r,l=(s+1)*r;return[[o,a],[c,a],[c,l],[o,l]]}})}};function jB(t,e,r){let n=(Math.sqrt(3)/3*t-e/3)/r,i=2/3*e/r,s=n,o=i,a=-s-o,c=Math.round(s),l=Math.round(a),u=Math.round(o),f=Math.abs(c-s),h=Math.abs(l-a),d=Math.abs(u-o);return f>h&&f>d?c=-l-u:d>=h&&(u=-c-l),`${c}:${u}`}function HB(t,e){let[r,n]=t.split(":").map(Number);return[e*Math.sqrt(3)*(r+n/2),e*1.5*n]}function $B(t,e,r){let n=[];for(let i=0;i<6;i++){let s=Math.PI/6+Math.PI/3*i;n.push([t+r*Math.cos(s),e+r*Math.sin(s)])}return n}var WB=class extends hS{constructor(t,e={}){let r=e.radiusMeters??5e4;super(t,e,"hexagon-layer",{key:(n,i)=>jB(n,i,r),ring:n=>{let[i,s]=HB(n,r);return $B(i,s,r)}})}},qB=[-180,-85,180,85],KB=class{constructor(t,e={}){this.features=[],this.positions=new Float32Array(0),this.sizes=new Float32Array(0),this.colors=new Float32Array(0),this.clusteredZoom=-1,this.modelResources=new Et,this.device=null,this.model=null,this.id=vt(e,"cluster-layer"),this.data=t,this.visible=_t(e),this.pickable=Rn(e),this.onHover=e.onHover,this.onClick=e.onClick,this.maxZoom=e.maxZoom??16,this.radiusOption=e.getRadius??5,this.colorOption=e.getFillColor??"#3873d9",this.opacity=Ct(e);let r=Pi(t),n=[];for(let i=0;i<t.length;i++)n.push({type:"Feature",geometry:{type:"Point",coordinates:[r[i*2],r[i*2+1]]},properties:ul(t,i)??{}});this.index=new tl({radius:e.clusterRadiusPixels??40,maxZoom:this.maxZoom,minPoints:e.minPoints??2}),this.index.load(n),this.applyClusters(0)}build({device:t}){this.modelResources.destroy(),this.device=t,this.model=this.createModel(t)}draw(t,e){let r=e,n=Math.max(0,Math.min(this.maxZoom,Math.floor(r.zoom)));n!==this.clusteredZoom&&this.applyClusters(n);let i=this.model;i&&(i.props.uniforms=Kt(r),i.draw(t))}pick(t,e){return Lh(this.positions,t,e,this.sizes)}getFeatureProperties(t){return this.features[t].properties}destroy(){this.modelResources.destroy(),this.model=null,this.device=null}applyClusters(t){this.clusteredZoom=t,this.features=this.index.getClusters(qB,t).map(n=>{let s={...n.properties??{}},o=s.cluster,a=s.cluster_id,c=s.point_count;return delete s.cluster,delete s.cluster_id,delete s.point_count,delete s.point_count_abbreviated,{...n,properties:o?{...s,isCluster:!0,clusterId:a,pointCount:c}:{...s,isCluster:!1}}});let e=this.features.length;this.positions=new Float32Array(e*2);for(let n=0;n<e;n++){let[i,s]=this.features[n].geometry.coordinates;this.positions[n*2]=i,this.positions[n*2+1]=s}let r=jR(n=>this.features[n].properties,e,this.radiusOption);for(let n=0;n<r.length;n++)r[n]=r[n]*2;this.sizes=r,this.colors=Kg(n=>this.features[n].properties,e,this.colorOption,this.opacity),this.modelResources.destroy(),this.model=null,this.device&&(this.model=this.createModel(this.device))}createModel(t){return this.positions.length===0?null:this.modelResources.add(new xe(t,{id:this.id,vs:iS,fs:sS,topology:"point-list",bufferLayout:[{name:"a_pos",stepMode:"vertex",format:"float32x2"},{name:"a_size",stepMode:"vertex",format:"float32"},{name:"a_color",stepMode:"vertex",format:"float32x4"}],vertexCount:this.positions.length/2,attributes:{a_pos:this.modelResources.add(t.createBuffer({data:this.positions})),a_size:this.modelResources.add(t.createBuffer({data:this.sizes})),a_color:this.modelResources.add(t.createBuffer({data:this.colors}))},parameters:Gt}))}},XB=class{constructor(t){this.pickable=!1,this.resources=new Et,this.model=null,this.id=vt(t,"bitmap-layer"),this.visible=_t(t),this.url=t.image,this.opacity=Ct(t),this.coordinates=aS(t.bounds)}async build({device:t,viewport:e},r){this.resources.destroy();let n=Zg(this.coordinates,e.projection==="globe"?64:1),i=await Ch(this.url,r);this.model=Jg(t,this.resources,this.id,n,i)}draw(t,e){this.model&&Qg(this.model,t,e,this.opacity)}pick(){return null}destroy(){this.resources.destroy(),this.model=null}},YB=new Float32Array([0,0,1,0,1,1,0,0,1,1,0,1]),ZB=`#version 300 es
in vec2 a_pos;
in vec2 a_uv;
in vec4 a_uv_rect;
in vec3 a_layout;
in float a_size;
in vec4 a_color;
out vec2 v_uv;
out vec4 v_color;
${nr}
void main(void) {
  vec3 screen = projectToScreen(a_pos);
  vec2 size = vec2(a_layout.x, 1.0) * a_size * u_dpr;
  screen.xy += (a_uv - a_layout.yz) * size;
  gl_Position = screenToNdc(screen);
  v_uv = mix(a_uv_rect.xy, a_uv_rect.zw, a_uv);
  v_color = a_color;
}
`,JB=`#version 300 es
precision highp float;
in vec2 v_uv;
in vec4 v_color;
uniform sampler2D u_icon;
out vec4 fragColor;
void main(void) {
  vec4 c = texture(u_icon, v_uv);
  fragColor = vec4(c.rgb * v_color.rgb, c.a * v_color.a);
}
`,QB=class{constructor(t,e){this.resources=new Et,this.model=null,this.id=vt(e,"icon-layer"),this.data=t;let r=e.iconAtlas??e.iconUrl;if(!r)throw new Error("[l7] icon \u56FE\u5C42\u9700\u8981 iconUrl \u6216 iconAtlas");if(e.iconAtlas&&(!e.iconMapping||Object.keys(e.iconMapping).length===0))throw new Error("[l7] iconAtlas \u9700\u8981\u975E\u7A7A iconMapping");this.atlas=r,this.iconMapping=e.iconMapping;let n=e.iconMapping?Object.keys(e.iconMapping)[0]:"__single__";if(this.iconNames=Eh(t,e.getIcon??n),this.iconNames.some(i=>typeof i!="string"||i.length===0))throw new Error("[l7] icon.getIcon \u53EA\u80FD\u4EA7\u751F\u975E\u7A7A\u5B57\u7B26\u4E32");this.visible=_t(e),this.pickable=Rn(e),this.onHover=e.onHover,this.onClick=e.onClick,this.positions=Pi(t),this.sizes=vr(t,e.getSize??16),this.colors=Di(t,e.getColor??"#ffffff",Ct(e))}async build({device:t},e){if(this.positions.length===0)return;this.resources.destroy();let r=await Ch(this.atlas,e),n=this.iconMapping??{__single__:{x:0,y:0,width:r.width,height:r.height}},i=rB(this.iconNames,n,r.width,r.height),s=this.resources.add(t.createTexture({id:`${this.id}-texture`,data:r,width:r.width,height:r.height,sampler:{magFilter:"linear",minFilter:"linear"}}));this.model=this.resources.add(new xe(t,{id:this.id,vs:ZB,fs:JB,topology:"triangle-list",isInstanced:!0,bufferLayout:[{name:"a_pos",stepMode:"instance",format:"float32x2"},{name:"a_uv",stepMode:"vertex",format:"float32x2"},{name:"a_uv_rect",stepMode:"instance",format:"float32x4"},{name:"a_layout",stepMode:"instance",format:"float32x3"},{name:"a_size",stepMode:"instance",format:"float32"},{name:"a_color",stepMode:"instance",format:"float32x4"}],vertexCount:6,instanceCount:this.data.length,attributes:{a_pos:this.resources.add(t.createBuffer({data:this.positions})),a_uv:this.resources.add(t.createBuffer({data:YB})),a_uv_rect:this.resources.add(t.createBuffer({data:i.uvRects})),a_layout:this.resources.add(t.createBuffer({data:i.layouts})),a_size:this.resources.add(t.createBuffer({data:this.sizes})),a_color:this.resources.add(t.createBuffer({data:this.colors}))},bindings:{u_icon:s},parameters:Gt}))}draw(t,e){let r=this.model;r&&(r.props.uniforms=Kt(e),r.draw(t))}pick(t,e){return Lh(this.positions,t,e,this.sizes)}destroy(){this.resources.destroy(),this.model=null}};function eF(t,e){let r=[],n=0,i=0,s=0;for(let o of t)n+o.width>e&&n>0&&(n=0,i+=s,s=0),r.push([n,i]),n+=o.width,s=Math.max(s,o.height);return{positions:r,atlasHeight:i+s}}function tF(t,e,r=512){let n=Math.ceil(e.fontSize/8),i=new rl({fontSize:e.fontSize,buffer:n,radius:8,cutoff:.25,fontFamily:e.fontFamily,fontWeight:e.fontWeight}),s=[...new Set(t)],o=s.map(h=>i.draw(h)),{positions:a,atlasHeight:c}=eF(o.map(h=>({width:h.width,height:h.height})),r),l=document.createElement("canvas");l.width=r,l.height=Math.max(1,c);let u=l.getContext("2d"),f=new Map;return s.forEach((h,d)=>{let p=o[d],[m,g]=a[d],b=u.createImageData(p.width,p.height);for(let v=0;v<p.data.length;v++){let y=p.data[v];b.data[v*4]=y,b.data[v*4+1]=y,b.data[v*4+2]=y,b.data[v*4+3]=255}u.putImageData(b,m,g),f.set(h,{x:m,y:g,width:p.width,height:p.height,glyphLeft:p.glyphLeft,glyphTop:p.glyphTop,glyphHeight:p.glyphHeight,advance:p.glyphAdvance})}),{cells:f,width:l.width,height:l.height,buffer:n,texture:l}}function rF(t,e){let r=0;for(let n of t)r+=e.get(n)?.advance??0;return r}function nF(t,e){let r=0,n=0;for(let i of t){let s=e.get(i);s&&(r=Math.max(r,s.glyphTop),n=Math.max(n,s.glyphHeight-s.glyphTop))}return(r-n)/2}var iF=new Float32Array([0,0,1,0,1,1,0,0,1,1,0,1]),G1=24,sF=`#version 300 es
in vec2 a_pos;
in vec4 a_rect;   // \u76F8\u5BF9\u951A\u70B9 [x, y, w, h]\uFF08atlas \u5B57\u53F7\u7CFB\uFF09
in vec2 a_uv;     // \u89D2\u70B9 0/1
in vec4 a_tlbr;   // \u56FE\u96C6 UV
in float a_scale;
in vec4 a_color;
out vec2 v_uv;
out vec4 v_color;
${nr}
void main(void) {
  vec2 px = a_rect.xy + a_uv * a_rect.zw;
  vec3 screen = projectToScreen(a_pos);
  screen.xy += px * a_scale * u_dpr;
  gl_Position = screenToNdc(screen);
  v_uv = mix(a_tlbr.xy, a_tlbr.zw, a_uv);
  v_color = a_color;
}
`,oF=`#version 300 es
precision highp float;
in vec2 v_uv;
in vec4 v_color;
uniform sampler2D u_atlas;
uniform vec4 u_outline;
out vec4 fragColor;
void main(void) {
  float d = texture(u_atlas, v_uv).r;
  // tiny-sdf \u7F16\u7801\u4E2D\u5B57\u5F62\u5185\u503C\u9AD8\uFF0C\u5F53\u524D cutoff \u4F7F\u8FB9\u7F18\u4F4D\u4E8E 0.75
  float fill = smoothstep(0.65, 0.85, d);
  // \u63CF\u8FB9\u73AF\uFF1A\u8FB9\u7F18\u5916\u4E00\u5708\uFF08\u22482px @atlas \u5B57\u53F7\uFF09\uFF0Cu_outline.a = 0 \u65F6\u9000\u5316\u4E3A\u7EAF\u5B57\u9762
  float ring = smoothstep(0.45, 0.75, d);
  float hasOutline = step(0.001, u_outline.a);
  float alpha = mix(fill, max(fill, ring), hasOutline);
  vec4 col = mix(u_outline, v_color, fill);
  fragColor = vec4(col.rgb, col.a * alpha);
}
`,aF=class{constructor(t,e){if(this.resources=new Et,this.model=null,this.id=vt(e,"text-layer"),this.data=t,this.visible=_t(e),this.pickable=Rn(e),this.onHover=e.onHover,this.onClick=e.onClick,this.fontFamily=e.fontFamily??"sans-serif",this.fontWeight=e.fontWeight??"normal",this.texts=Eh(t,e.getText),this.texts.some(r=>typeof r!="string"))throw new Error("[l7] text.getText \u53EA\u80FD\u4EA7\u751F\u5B57\u7B26\u4E32");this.positions=Pi(t),this.sizes=vr(t,e.getSize??14),this.colors=Di(t,e.getColor??"#333333",Ct(e)),this.outline=Ln(e.outlineColor??"#00000000"),this.charSet=[...new Set(this.texts.join(""))]}async build({device:t}){if(this.positions.length===0)return;this.resources.destroy();let e=tF(this.charSet,{fontSize:G1,fontFamily:this.fontFamily,fontWeight:this.fontWeight}),r=this.resources.add(t.createTexture({id:`${this.id}-atlas`,data:e.texture,width:e.width,height:e.height,sampler:{magFilter:"linear",minFilter:"linear"}})),n=[],i=[],s=[],o=[],a=[];for(let c=0;c<this.texts.length;c++){let l=this.texts[c];if(!l)continue;let u=this.sizes[c],[f,h,d,p]=[this.colors[c*4],this.colors[c*4+1],this.colors[c*4+2],this.colors[c*4+3]],m=rF(l,e.cells),g=nF(l,e.cells),b=-m/2;for(let v of l){let y=e.cells.get(v),x=b+y.glyphLeft-e.buffer,_=g-y.glyphTop-e.buffer,w=y.x/e.width,E=y.y/e.height,L=(y.x+y.width)/e.width,R=(y.y+y.height)/e.height;n.push(this.positions[c*2],this.positions[c*2+1]),i.push(x,_,y.width,y.height),s.push(w,E,L,R),o.push(u/G1),a.push(f,h,d,p),b+=y.advance}}this.model=this.resources.add(new xe(t,{id:this.id,vs:sF,fs:oF,topology:"triangle-list",isInstanced:!0,bufferLayout:[{name:"a_pos",stepMode:"instance",format:"float32x2"},{name:"a_rect",stepMode:"instance",format:"float32x4"},{name:"a_uv",stepMode:"vertex",format:"float32x2"},{name:"a_tlbr",stepMode:"instance",format:"float32x4"},{name:"a_scale",stepMode:"instance",format:"float32"},{name:"a_color",stepMode:"instance",format:"float32x4"}],vertexCount:6,instanceCount:o.length,attributes:{a_pos:this.resources.add(t.createBuffer({data:Float32Array.from(n)})),a_rect:this.resources.add(t.createBuffer({data:Float32Array.from(i)})),a_uv:this.resources.add(t.createBuffer({data:iF})),a_tlbr:this.resources.add(t.createBuffer({data:Float32Array.from(s)})),a_scale:this.resources.add(t.createBuffer({data:Float32Array.from(o)})),a_color:this.resources.add(t.createBuffer({data:Float32Array.from(a)}))},bindings:{u_atlas:r},parameters:Gt}))}draw(t,e){let r=this.model;r&&(r.props.uniforms={...Kt(e),u_outline:this.outline},r.draw(t))}pick(t,e){return Lh(this.positions,t,e,this.sizes)}destroy(){this.resources.destroy(),this.model=null}},cF=`#version 300 es
void main(void) {
  vec2 pos = vec2(gl_VertexID == 1 ? 3.0 : -1.0, gl_VertexID == 2 ? 3.0 : -1.0);
  gl_Position = vec4(pos, 0.0, 1.0);
}
`,lF=`#version 300 es
precision highp float;
uniform vec4 u_color;
out vec4 fragColor;
void main(void) {
  fragColor = u_color;
}
`,uF=`#version 300 es
in vec3 a_pos;
${nr}
void main(void) {
  gl_Position = projectPosition(a_pos.xy, 0.0);
}
`,fF=`#version 300 es
precision highp float;
out vec4 fragColor;
void main(void) {
  fragColor = vec4(0.0);
}
`,hF=class{constructor(t,e={}){this.pickable=!1,this.resources=new Et,this.veilModel=null,this.maskModel=null,this.id=vt(e,"mask-layer"),this.data=t,this.visible=_t(e);let r=eS(t);if(r.length===0||r[0].length===0)throw new Error("[l7] mask \u56FE\u5C42\u9700\u8981\u81F3\u5C11\u4E00\u4E2A Polygon \u8981\u7D20");this.polygons=r[0],this.veil=Ln(e.color??"#00000080");let n=Ct(e);if(this.veil[3]*=n,e.targetIds){if(e.targetIds.length===0||e.targetIds.some(i=>i.trim().length===0))throw new Error("[l7] mask.targetIds \u9700\u8981\u81F3\u5C11\u4E00\u4E2A\u975E\u7A7A\u56FE\u5C42 id");this.maskTargets=[...new Set(e.targetIds)],this.maskMode=e.clipMode??"inside"}}build({device:t,viewport:e}){this.resources.destroy();let r=this.maskTargets?this.polygons:[[this.polygons[0][0]]],{positions:n}=tS([r],[0],!1,e.projection==="globe");this.maskModel=this.resources.add(new xe(t,{id:`${this.id}-stencil`,vs:uF,fs:fF,topology:"triangle-list",bufferLayout:[{name:"a_pos",stepMode:"vertex",format:"float32x3"}],vertexCount:n.length/3,attributes:{a_pos:this.resources.add(t.createBuffer({data:n}))},parameters:{colorMask:0,depthWriteEnabled:!1,depthCompare:"always",stencilReadMask:255,stencilWriteMask:this.maskTargets?1:2,stencilCompare:"always",stencilPassOperation:this.maskTargets?"replace":"invert"}})),!this.maskTargets&&(this.veilModel=this.resources.add(new xe(t,{id:this.id,vs:cF,fs:lF,topology:"triangle-list",vertexCount:3,parameters:Gt,uniforms:{u_color:this.veil}})))}draw(t,e){this.veilModel&&(this.drawMask(t,e),this.veilModel.draw(t),this.drawMask(t,e))}drawMask(t,e){this.maskModel&&(this.maskModel.props.uniforms=Kt(e),this.maskModel.draw(t))}containsMaskPoint(t,e){return this.polygons.some(r=>nS(r,t,e))}pick(){return null}destroy(){this.resources.destroy(),this.veilModel=null,this.maskModel=null}},dS=class{constructor(t){this.options=t,this.cache=new Map,this.inflight=new Map,this.visible=new Set}setVisible(t){if(this.visible=new Set(t),this.options.cancelInvisibleRequests)for(let[e,r]of this.inflight)this.visible.has(e)||(r.abort(),this.inflight.delete(e));this.evict()}has(t){return this.cache.has(t)}get(t){let e=this.cache.get(t);if(e!==void 0)return this.cache.delete(t),this.cache.set(t,e),e}ensure(t){if(this.cache.has(t)||this.inflight.has(t))return;let e=new AbortController;this.inflight.set(t,e),this.options.load(t,e.signal).then(r=>{e.signal.aborted||(this.cache.delete(t),this.cache.set(t,r),this.evict(),this.options.invalidate())}).catch(r=>{e.signal.aborted||r instanceof DOMException&&r.name==="AbortError"||this.options.onError?.(t,r)}).finally(()=>{this.inflight.get(t)===e&&this.inflight.delete(t)})}clear(){for(let t of this.inflight.values())t.abort();this.inflight.clear(),this.cache.clear(),this.visible.clear()}evict(){for(;this.cache.size>this.options.maxCacheSize;){let t=[...this.cache.keys()].find(e=>!this.visible.has(e));if(!t)return;this.cache.delete(t)}}},pS=new At(2,new te("xy",new Zr)),mS=new lt(new te("coords",pS)),gS=new lt(new te("paths",mS)),dF=new lt(new te("rings",gS));function pF(t){switch(t){case"Point":return pS;case"LineString":return mS;case"MultiLineString":case"Polygon":return gS;case"MultiPolygon":return dF}}function cl(t){let e=t.features;if(e.length===0)throw new Error("[l7] FeatureCollection \u4E0D\u80FD\u4E3A\u7A7A");let r=e[0].geometry.type;for(let s of e)if(s.geometry.type!==r)throw new Error(`[l7] \u4E00\u4E2A\u96C6\u5408\u4E00\u79CD\u51E0\u4F55\u7C7B\u578B\uFF1A${r} \u4E0E ${s.geometry.type} \u6DF7\u7528`);let n=Fo(e.map(s=>s.geometry.coordinates),pF(r)),i=Wf({geometry:n,properties:e.map(s=>s.properties??{})});return{arrow:i,geometryColumn:"geometry",length:i.numRows}}var mF=async t=>{let e=typeof t=="string"?await(await fetch(t)).text():new TextDecoder().decode(t);return cl(JSON.parse(e))};function gF(t){return typeof t=="object"&&t!==null&&"arrow"in t&&"length"in t}async function rr(t){return gF(t)?t:typeof t=="string"||t instanceof Uint8Array?mF(t):cl(t)}var Mh=85.05112878;function yF(t,e,r){let n=2**t,i=e/n*360-180,s=(e+1)/n*360-180,o=z1(r,t),a=z1(r+1,t);return[[i,o],[s,o],[s,a],[i,a]]}function yS(t,e=22,r=!1){if(t.projection)return[];let n=Math.max(0,Math.min(e,Math.floor(t.zoom))),i=2**n,s=1/0,o=-1/0,a=1/0,c=-1/0;for(let[m,g]of[[0,0],[t.width,0],[0,t.height],[t.width,t.height]]){let[b,v]=t.unproject([m,g]);s=Math.min(s,b),o=Math.max(o,b),a=Math.min(a,Math.max(-Mh,Math.min(Mh,v))),c=Math.max(c,Math.max(-Mh,Math.min(Mh,v)))}let l=Math.max(0,Math.floor(j1(c,i))-1),u=Math.min(i-1,Math.floor(j1(a,i))+1),f=Math.floor((s+180)/360*i)-1,h=Math.floor((o+180)/360*i)+1,d=new Set;if(r)for(let m=f;m<=h;m++)d.add(m);else if(o-s>=360)for(let m=0;m<i;m++)d.add(m);else for(let m=f;m<=h;m++)d.add(vS(m,i));let p=[];for(let m of d)for(let g=l;g<=u;g++)p.push({z:n,x:m,y:g});return p}function z1(t,e){return Math.atan(Math.sinh(Math.PI*(1-2*t/2**e)))*180/Math.PI}function j1(t,e){let r=t*Math.PI/180;return(1-Math.asinh(Math.tan(r))/Math.PI)/2*e}function rn(t){return`${t.z}/${t.x}/${t.y}`}function bS(t){let[e,r,n]=t.split("/").map(Number);return{z:e,x:r,y:n}}function H1(t){return{...t,x:vS(t.x,2**t.z)}}function vS(t,e){return(t%e+e)%e}var bF=class{constructor(t){if(this.pickable=!1,this.retryAt=new Map,this.retryTimers=new Map,this.models=new Map,this.device=null,this.lastKey="",this.invalidate=()=>{},this.id=vt(t,"raster-tile-layer"),this.visible=_t(t),this.templates=Array.isArray(t.data)?t.data:[t.data],this.templates.length===0||this.templates.some(e=>typeof e!="string"||e.trim().length===0||!["{z}","{x}","{y}"].every(r=>e.includes(r))))throw new Error("[l7] raster-tile.data \u9700\u8981\u975E\u7A7A XYZ URL \u6A21\u677F");if(this.minZoom=t.minZoom??0,this.maxZoom=t.maxZoom??20,this.maxZoom<this.minZoom)throw new Error("[l7] maxZoom \u4E0D\u80FD\u5C0F\u4E8E minZoom");this.opacity=Ct(t),this.source=new dS({maxCacheSize:t.maxCacheSize??128,load:(e,r)=>this.loadTile(e,r),invalidate:()=>this.invalidate(),onError:(e,r)=>this.onTileError(e,r)})}build({device:t,invalidate:e}){this.device=t,this.invalidate=e}draw(t,e){let r=this.device;if(!r)return;let n=e,i=n.zoom<this.minZoom?[]:yS(n,this.maxZoom,!0),s=i.map(H1);this.source.setVisible(s.map(rn));for(let a of s){let c=rn(a);Date.now()>=(this.retryAt.get(c)??0)&&this.source.ensure(c)}let o=i.map((a,c)=>`${rn(a)}:${this.source.has(rn(s[c]))?1:0}`).join("|");o!==this.lastKey&&(this.lastKey=o,this.syncModels(r,i));for(let{model:a}of this.models.values())Qg(a,t,e,this.opacity)}pick(){return null}destroy(){this.source.clear();for(let t of this.retryTimers.values())clearTimeout(t);this.retryTimers.clear();for(let{resources:t}of this.models.values())t.destroy();this.models.clear(),this.retryAt.clear(),this.lastKey="",this.device=null,this.invalidate=()=>{}}async loadTile(t,e){let r=bS(t),n=this.templates[(r.x+r.y)%this.templates.length].replace("{z}",String(r.z)).replace("{x}",String(r.x)).replace("{y}",String(r.y)),i=await Ch(n,e);return this.retryAt.delete(t),i}onTileError(t,e){this.retryAt.set(t,Date.now()+5e3);let r=setTimeout(()=>{this.retryTimers.delete(t),this.invalidate()},5e3);this.retryTimers.set(t,r),console.warn("[l7] \u74E6\u7247\u52A0\u8F7D\u5931\u8D25:",t,e)}syncModels(t,e){let r=new Set;for(let n of e){let i=rn(n),s=this.source.get(rn(H1(n)));s&&(r.add(i),this.models.has(i)||this.models.set(i,this.createModel(t,n,s,i)))}for(let[n,i]of this.models)r.has(n)||(i.resources.destroy(),this.models.delete(n))}createModel(t,e,r,n){let i=new Et;try{let s=Zg(yF(e.z,e.x,e.y));return{model:Jg(t,i,`${this.id}-${n}`,s,r,xB),resources:i}}catch(s){throw i.destroy(),s}}},vF=class{constructor(t){this.children=[],this.context=null,this.lastKey="",this.id=vt(t,"mvt-layer"),this.visible=_t(t),this.pickable=Rn(t),this.onHover=t.onHover,this.onClick=t.onClick,this.template=t.data,this.sourceLayers=t.sourceLayer?Array.isArray(t.sourceLayer)?t.sourceLayer:[t.sourceLayer]:void 0,this.minZoom=t.minZoom??0,this.maxZoom=t.maxZoom??20,this.options=t,this.source=new dS({maxCacheSize:t.maxCacheSize??64,cancelInvisibleRequests:!0,load:(e,r)=>this.loadTile(e,r),invalidate:()=>this.context?.invalidate(),onError:(e,r)=>console.warn("[l7] MVT \u74E6\u7247\u52A0\u8F7D\u5931\u8D25:",e,r)})}build(t){this.context=t}draw(t,e){let r=this.context;if(!r)return;let n=e,i=n.zoom<this.minZoom?[]:yS(n,this.maxZoom);this.source.setVisible(i.map(rn));for(let o of i)this.source.ensure(rn(o));let s=i.map(o=>`${rn(o)}:${this.source.has(rn(o))?1:0}`).join("|");s!==this.lastKey&&(this.lastKey=s,this.syncChildren({...r,viewport:e},i));for(let o of this.children)o.layer.draw(t,e)}pick(t,e){for(let r=this.children.length-1;r>=0;r--){let n=this.children[r],i=n.layer.pick(t,e);if(i!==null)return n.offset+i}return null}getFeatureProperties(t){for(let e of this.children)if(t>=e.offset&&t<e.offset+e.data.length)return ul(e.data,t-e.offset);return null}destroy(){this.source.clear(),this.destroyChildren(),this.context=null}async loadTile(t,e){let r=bS(t),n=this.template.replace("{z}",String(r.z)).replace("{x}",String(r.x)).replace("{y}",String(r.y)),i=await fetch(n,{signal:e});if(!i.ok)throw new Error(`${i.status} ${i.statusText}`);let s=await i.arrayBuffer();return dB(new Uint8Array(s),r,this.sourceLayers)}syncChildren(t,e){let r={points:[],lines:[],polygons:[]};for(let i of e){let s=this.source.get(rn(i));s&&(r.points.push(...s.points),r.lines.push(...s.lines),r.polygons.push(...s.polygons))}this.destroyChildren();let n=0;n=this.addPolygonChild(t,r.polygons,n),n=this.addLineChild(t,r.lines,n),this.addPointChild(t,r.points,n)}addPolygonChild(t,e,r){if(e.length===0)return r;let n=cl({type:"FeatureCollection",features:e}),i=new fS(n,{id:`${this.id}-polygons`,pickable:this.pickable,getFillColor:this.options.getFillColor??"#6f8faf"});return i.build(t),this.children.push({layer:i,data:n,offset:r}),r+n.length}addLineChild(t,e,r){if(e.length===0)return r;let n=cl({type:"FeatureCollection",features:e}),i=new e0(n,{id:`${this.id}-lines`,pickable:this.pickable,getWidth:this.options.getLineWidth??1,getColor:this.options.getLineColor??"#667788"});return i.build(t),this.children.push({layer:i,data:n,offset:r}),r+n.length}addPointChild(t,e,r){if(e.length===0)return;let n=cl({type:"FeatureCollection",features:e}),i=new lS(n,{id:`${this.id}-points`,pickable:this.pickable,getRadius:this.options.getPointRadius??3,getFillColor:this.options.getPointColor??"#3873d9"});i.build(t),this.children.push({layer:i,data:n,offset:r})}destroyChildren(){for(let t of this.children)t.layer.destroy();this.children.length=0}},_F=class{constructor(t){this.pickable=!1,this.resources=new Et,this.model=null,this.image=null,this.raster=null,this.id=vt(t,"cog-layer"),this.visible=_t(t),this.input=t.data,this.maxSize=t.maxSize??2048,this.bounds=t.bounds,this.opacity=Ct(t),this.analysis=t.analysis??(typeof this.input!="string"&&"bands"in this.input?{operation:"band",bands:[0]}:void 0)}async build({device:t,viewport:e},r){this.destroy();let{analysis:n,input:i}=this,s=null,o;if(n){if(typeof i=="string")s=await aB(i,this.maxSize,n.bands,r);else if("bands"in i){let c=n.bands.map(l=>i.bands[l]);if(c.some(l=>!l))throw new Error("[l7] \u6805\u683C\u5206\u6790\u6CE2\u6BB5\u7D22\u5F15\u8D85\u51FA\u8303\u56F4");s={...i,bands:c}}else throw new Error("[l7] \u6805\u683C\u5206\u6790\u9700\u8981 COG URL \u6216\u539F\u59CB\u6CE2\u6BB5\u6570\u636E");o=lB(s,n)}else o=typeof i=="string"?await oB(i,this.maxSize,r):i;r?.throwIfAborted(),this.bounds&&(o={...o,bounds:this.bounds});let a=Zg(aS(o.bounds),e.projection==="globe"?64:1);this.model=Jg(t,this.resources,this.id,a,o),this.image=o,this.raster=s}draw(t,e){this.model&&Qg(this.model,t,e,this.opacity)}pick(){return null}queryPixel([t,e]){if(!this.image)return null;let{bounds:[r,n,i,s],width:o,height:a,pixels:c}=this.image,l=t>=r&&t<=i?t:t-360*Math.round((t-(r+i)/2)/360);if(!(l>=r&&l<=i&&e>=n&&e<=s))return null;let u=Math.min(o-1,Math.floor(o*(l-r)/(i-r))),f=Math.min(a-1,Math.floor(a*(s-e)/(s-n))),h=f*o+u,d=h*4,p=[c[d],c[d+1],c[d+2],c[d+3]];if(!this.raster||!this.analysis)return{column:u,row:f,rgba:p};let m=this.raster.bands.map(b=>b[h]),g=oS(this.analysis.operation,m[0],m[1],this.raster.noData);return{column:u,row:f,rgba:p,bands:m,value:g}}destroy(){this.resources.destroy(),this.model=null,this.image=null,this.raster=null}},xF=new Float32Array([0,-1,1,-1,0,1,1,-1,1,1,0,1]),SF=`#version 300 es
in vec2 a_previous;
in vec2 a_start;
in vec2 a_end;
in vec2 a_next;
in vec2 a_corner;
in vec4 a_color;
in float a_width;
in float a_start_time;
in float a_end_time;
in float a_start_cap;
in float a_end_cap;
out vec4 v_color;
out vec2 v_screen_position;
flat out vec2 v_segment_start;
flat out vec2 v_segment_direction;
flat out float v_segment_length;
flat out float v_segment_radius;
flat out float v_segment_start_time;
flat out float v_segment_end_time;
flat out float v_start_cap;
flat out float v_end_cap;
${nr}

vec2 joinOffset(vec2 incoming, vec2 outgoing, float side, float radius) {
  vec2 incomingNormal = vec2(incoming.y, -incoming.x);
  vec2 outgoingNormal = vec2(outgoing.y, -outgoing.x);
  vec2 sum = incomingNormal + outgoingNormal;
  vec2 miter = length(sum) > 1e-6 ? normalize(sum) : outgoingNormal;
  float scale = radius / max(abs(dot(miter, outgoingNormal)), 0.25);
  return miter * side * scale;
}

void main(void) {
  vec3 startScreen = projectToScreen(a_start);
  vec3 endScreen = projectToScreen(a_end);
  vec2 s = startScreen.xy;
  vec2 e = endScreen.xy;
  vec2 previous = projectToScreen(a_previous).xy;
  vec2 next = projectToScreen(a_next).xy;
  vec2 dir = e - s;
  float lengthPx = length(dir);
  vec2 unitDir = dir / max(lengthPx, 1e-6);
  vec2 incomingVector = s - previous;
  vec2 outgoingVector = next - e;
  vec2 incoming = a_start_cap > 0.5
    ? unitDir
    : normalize(incomingVector);
  vec2 outgoing = a_end_cap > 0.5
    ? unitDir
    : normalize(outgoingVector);
  float radius = a_width * 0.5 * u_dpr;
  float startCap = a_start_cap;
  float endCap = a_end_cap;
  float start = -radius * startCap;
  float end = lengthPx + radius * endCap;
  float along = mix(start, end, a_corner.x);
  vec2 startOffset = joinOffset(incoming, unitDir, a_corner.y, radius);
  vec2 endOffset = joinOffset(unitDir, outgoing, a_corner.y, radius);
  vec2 pos = s + unitDir * along + mix(startOffset, endOffset, a_corner.x);
  gl_Position = screenToNdc(vec3(pos, mix(startScreen.z, endScreen.z, a_corner.x)));
  v_color = a_color;
  v_screen_position = pos;
  v_segment_start = s;
  v_segment_direction = unitDir;
  v_segment_length = lengthPx;
  v_segment_radius = radius;
  v_segment_start_time = a_start_time;
  v_segment_end_time = a_end_time;
  v_start_cap = startCap;
  v_end_cap = endCap;
}
`,wF=`#version 300 es
precision highp float;
in vec4 v_color;
in vec2 v_screen_position;
flat in vec2 v_segment_start;
flat in vec2 v_segment_direction;
flat in float v_segment_length;
flat in float v_segment_radius;
flat in float v_segment_start_time;
flat in float v_segment_end_time;
flat in float v_start_cap;
flat in float v_end_cap;
uniform float u_current_time;
uniform float u_loop_length;
uniform float u_trail_length;
out vec4 fragColor;
const float MIN_TRAIL_ALPHA = 0.15;
void main(void) {
  vec2 relative = v_screen_position - v_segment_start;
  float along = dot(relative, v_segment_direction);
  float across = dot(relative, vec2(v_segment_direction.y, -v_segment_direction.x));
  if (v_start_cap > 0.5 && along < 0.0 &&
      along * along + across * across > v_segment_radius * v_segment_radius) discard;
  float endDistance = along - v_segment_length;
  if (v_end_cap > 0.5 && endDistance > 0.0 &&
      endDistance * endDistance + across * across > v_segment_radius * v_segment_radius) discard;
  float progress = clamp(along / max(v_segment_length, 1e-6), 0.0, 1.0);
  float time = mix(v_segment_start_time, v_segment_end_time, progress);
  float segmentDuration = max(v_segment_end_time - v_segment_start_time, 1e-6);
  float headProgress = (u_current_time - v_segment_start_time) / segmentDuration;
  if (headProgress >= 0.0 && headProgress <= 1.0) {
    float headDistance = along - headProgress * v_segment_length;
    if (headDistance > 0.0) {
      if (headDistance * headDistance + across * across >
          v_segment_radius * v_segment_radius) discard;
      fragColor = v_color;
      return;
    }
  }
  float startAge = mod(
    u_current_time - v_segment_start_time + u_loop_length,
    u_loop_length
  );
  float tailProgress = (startAge - u_trail_length) / segmentDuration;
  if (tailProgress >= 0.0 && tailProgress < 1.0) {
    float capAlong = along - tailProgress * v_segment_length;
    if (capAlong < v_segment_radius) {
      if (capAlong < 0.0 && capAlong * capAlong + across * across >
          v_segment_radius * v_segment_radius) discard;
      fragColor = vec4(v_color.rgb, v_color.a * MIN_TRAIL_ALPHA);
      return;
    }
  }
  float age = mod(u_current_time - time + u_loop_length, u_loop_length);
  if (age > u_trail_length) discard;
  float fade = mix(MIN_TRAIL_ALPHA, 1.0, 1.0 - age / u_trail_length);
  fragColor = vec4(v_color.rgb, v_color.a * fade);
}
`,MF=class{constructor(t,e={}){this.startedAt=performance.now(),this.resources=new Et,this.model=null,this.invalidate=()=>{},this.id=vt(e,"trips-layer"),this.data=t,this.visible=_t(e),this.pickable=Rn(e),this.onHover=e.onHover,this.onClick=e.onClick,this.paths=Q1(t),this.widths=vr(t,e.getWidth??2);let r=Di(t,e.getColor??"#47a3ff",Ct(e)),n=Eh(t,e.getTimestamps??{field:"timestamps",fallback:[]}).map(hB),i=0,s=1/0,o=-1/0;for(let c=0;c<this.paths.length;c++){if(this.paths[c].length!==1)throw new Error("[l7] TripsLayer v1 \u4EC5\u652F\u6301 LineString");let l=this.paths[c][0],u=n[c];if(u.length!==l.length)throw new Error("[l7] trips \u65F6\u95F4\u6570\u7EC4\u957F\u5EA6\u5FC5\u987B\u4E0E\u8DEF\u5F84\u70B9\u6570\u4E00\u81F4");i+=Math.max(0,l.length-1);for(let f of u)s=Math.min(s,f),o=Math.max(o,f)}this.minTime=s,this.loopLength=Math.max(o-s,1e-6),this.trailLength=e.trailLength??this.loopLength*.2,this.speed=e.speed??1,this.manualTime=e.currentTime,this.previous=new Float32Array(i*2),this.starts=new Float32Array(i*2),this.ends=new Float32Array(i*2),this.next=new Float32Array(i*2),this.colors=new Float32Array(i*4),this.segmentWidths=new Float32Array(i),this.startTimes=new Float32Array(i),this.endTimes=new Float32Array(i),this.startCaps=new Float32Array(i),this.endCaps=new Float32Array(i);let a=0;for(let c=0;c<this.paths.length;c++){let l=this.paths[c][0],u=n[c];for(let f=0;f<l.length-1;f++)this.previous.set(l[Math.max(0,f-1)],a*2),this.starts.set(l[f],a*2),this.ends.set(l[f+1],a*2),this.next.set(l[Math.min(l.length-1,f+2)],a*2),this.colors.set(r.subarray(c*4,c*4+4),a*4),this.segmentWidths[a]=this.widths[c],this.startTimes[a]=u[f],this.endTimes[a]=u[f+1],this.startCaps[a]=f===0?1:0,this.endCaps[a]=f===l.length-2?1:0,a++}}setTime(t){this.manualTime=t,this.invalidate()}build({device:t,invalidate:e}){this.invalidate=e,this.resources.destroy(),this.model=null,this.starts.length!==0&&(this.model=this.resources.add(new xe(t,{id:this.id,vs:SF,fs:wF,topology:"triangle-list",isInstanced:!0,bufferLayout:[{name:"a_previous",stepMode:"instance",format:"float32x2"},{name:"a_start",stepMode:"instance",format:"float32x2"},{name:"a_end",stepMode:"instance",format:"float32x2"},{name:"a_next",stepMode:"instance",format:"float32x2"},{name:"a_corner",stepMode:"vertex",format:"float32x2"},{name:"a_color",stepMode:"instance",format:"float32x4"},{name:"a_width",stepMode:"instance",format:"float32"},{name:"a_start_time",stepMode:"instance",format:"float32"},{name:"a_end_time",stepMode:"instance",format:"float32"},{name:"a_start_cap",stepMode:"instance",format:"float32"},{name:"a_end_cap",stepMode:"instance",format:"float32"}],vertexCount:6,instanceCount:this.starts.length/2,attributes:{a_previous:this.resources.add(t.createBuffer({data:this.previous})),a_start:this.resources.add(t.createBuffer({data:this.starts})),a_end:this.resources.add(t.createBuffer({data:this.ends})),a_next:this.resources.add(t.createBuffer({data:this.next})),a_corner:this.resources.add(t.createBuffer({data:xF})),a_color:this.resources.add(t.createBuffer({data:this.colors})),a_width:this.resources.add(t.createBuffer({data:this.segmentWidths})),a_start_time:this.resources.add(t.createBuffer({data:this.startTimes})),a_end_time:this.resources.add(t.createBuffer({data:this.endTimes})),a_start_cap:this.resources.add(t.createBuffer({data:this.startCaps})),a_end_cap:this.resources.add(t.createBuffer({data:this.endCaps}))},parameters:Gt})))}draw(t,e){if(!this.model)return;let r=(performance.now()-this.startedAt)/1e3*this.speed,n=this.manualTime??this.minTime+r%this.loopLength,i={...Kt(e),u_current_time:n,u_loop_length:this.loopLength,u_trail_length:Math.max(this.trailLength,1e-6)};this.model.props.uniforms=i,this.model.draw(t),this.manualTime===void 0&&this.invalidate()}pick(t,e){for(let r=0;r<this.paths.length;r++){let n=((this.widths[r]/2+2)*e.dpr)**2,i=this.paths[r][0];if(uS(i,t,n,e))return r}return null}destroy(){this.resources.destroy(),this.model=null,this.invalidate=()=>{}}},IF=`#version 300 es
in vec2 a_pos;
in float a_elevation;
in float a_radius;
in vec4 a_color;
in vec3 a_corner;
in float a_shade;
out vec4 v_color;
${nr}
void main(void) {
  gl_Position = projectOffset(a_pos, vec3(a_corner.xy * a_radius, a_corner.z * a_elevation));
  v_color = vec4(a_color.rgb * a_shade, a_color.a);
}
`,AF=`#version 300 es
precision highp float;
in vec4 v_color;
out vec4 fragColor;
void main(void) {
  fragColor = v_color;
}
`,TF=class{constructor(t,e={}){this.resources=new Et,this.model=null,this.id=vt(e,"column-layer"),this.data=t,this.visible=_t(e),this.pickable=Rn(e),this.onHover=e.onHover,this.onClick=e.onClick,this.positions=Pi(t),this.elevations=vr(t,e.getElevation??100),this.radii=vr(t,e.getRadius??50),this.colors=Di(t,e.getFillColor??"#1890ff",Ct(e))}build({device:t}){this.resources.destroy();let e=uB();this.model=this.resources.add(new xe(t,{id:this.id,vs:IF,fs:AF,topology:"triangle-list",isInstanced:!0,bufferLayout:[{name:"a_pos",stepMode:"instance",format:"float32x2"},{name:"a_elevation",stepMode:"instance",format:"float32"},{name:"a_radius",stepMode:"instance",format:"float32"},{name:"a_color",stepMode:"instance",format:"float32x4"},{name:"a_corner",stepMode:"vertex",format:"float32x3"},{name:"a_shade",stepMode:"vertex",format:"float32"}],vertexCount:e.shades.length,instanceCount:this.data.length,attributes:{a_pos:this.resources.add(t.createBuffer({data:this.positions})),a_elevation:this.resources.add(t.createBuffer({data:this.elevations})),a_radius:this.resources.add(t.createBuffer({data:this.radii})),a_color:this.resources.add(t.createBuffer({data:this.colors})),a_corner:this.resources.add(t.createBuffer({data:e.corners})),a_shade:this.resources.add(t.createBuffer({data:e.shades}))},parameters:{...Gt,depthWriteEnabled:!0,depthCompare:"less-equal"}}))}draw(t,e){this.model&&(this.model.props.uniforms=Kt(e),this.model.draw(t))}pick(t,e){for(let r=this.data.length-1;r>=0;r--){let n=this.positions[r*2],i=this.positions[r*2+1];if((e.projectDepth?.([n,i])??0)>1)continue;let s=e.project([n,i]),o=e.projection==="simple"?this.radii[r]:this.radii[r]/(111320*Math.max(Math.cos(i*Math.PI/180),.01)),a=e.project([n+o,i]),c=Math.max(3,Math.hypot(a[0]-s[0],a[1]-s[1]));if(Math.hypot(t[0]-s[0],t[1]-s[1])<=c)return r}return null}destroy(){this.resources.destroy(),this.model=null}},EF=`#version 300 es
in vec3 a_pos;
in vec2 a_uv;
uniform float u_elevation_scale;
out vec3 v_world;
out vec2 v_uv;
${nr}
void main(void) {
  v_world = worldPosition(a_pos.xy, a_pos.z * u_elevation_scale);
  gl_Position = u_view_projection * vec4(v_world, 1.0);
  v_uv = a_uv;
}
`,CF=`#version 300 es
precision highp float;
in vec3 v_world;
in vec2 v_uv;
uniform vec4 u_color;
uniform sampler2D u_image;
uniform float u_has_image;
out vec4 fragColor;
void main(void) {
  vec3 normal = normalize(cross(dFdx(v_world), dFdy(v_world)));
  float light = 0.55 + 0.45 * abs(dot(normal, normalize(vec3(-0.4, 0.6, 1.0))));
  vec4 imageColor = texture(u_image, v_uv);
  vec4 base = mix(u_color, vec4(imageColor.rgb, imageColor.a * u_color.a), u_has_image);
  fragColor = vec4(base.rgb * light, base.a);
}
`,LF=class{constructor(t){this.pickable=!1,this.resources=new Et,this.model=null,this.id=vt(t,"terrain-layer"),this.visible=_t(t),this.input=t.data,this.elevationScale=t.elevationScale??1,this.maxSize=t.maxSize??128,this.image=t.image;let e=Ln(t.color??"#6c9f5d");this.color=[e[0],e[1],e[2],e[3]*Ct(t)]}async build({device:t},e){this.resources.destroy();let r=typeof this.input=="string"?await cB(this.input,this.maxSize,e):this.input,n=fB(r),i=typeof this.image=="string"?await Ch(this.image,e):this.image,s=i&&"pixels"in i,o=this.resources.add(t.createTexture({id:`${this.id}-image`,data:s?Uint8Array.from(i.pixels):i??new Uint8Array([255,255,255,255]),width:i?.width??1,height:i?.height??1,sampler:{magFilter:"linear",minFilter:"linear"}}));this.model=this.resources.add(new xe(t,{id:this.id,vs:EF,fs:CF,topology:"triangle-list",bufferLayout:[{name:"a_pos",stepMode:"vertex",format:"float32x3"},{name:"a_uv",stepMode:"vertex",format:"float32x2"}],vertexCount:n.positions.length/3,attributes:{a_pos:this.resources.add(t.createBuffer({data:n.positions})),a_uv:this.resources.add(t.createBuffer({data:n.uvs}))},bindings:{u_image:o},parameters:{...Gt,depthWriteEnabled:!0,depthCompare:"less-equal"}}))}draw(t,e){this.model&&(this.model.props.uniforms={...Kt(e),u_elevation_scale:this.elevationScale,u_color:this.color,u_has_image:this.image?1:0},this.model.draw(t))}pick(){return null}destroy(){this.resources.destroy(),this.model=null}};function RF(t){let e=[],r=[],n=[];for(let{positions:i,indices:s,color:o}of t.primitives){let a=Math.floor(i.length/3),c=s?.length??a;if(!c)continue;if(c%3!==0)throw new Error("[l7] model \u4E09\u89D2\u5F62\u7D22\u5F15\u6570\u91CF\u5FC5\u987B\u662F 3 \u7684\u500D\u6570");let l=Float32Array.from(i).subarray(0,a*3),u=[1/0,1/0,1/0],f=[-1/0,-1/0,-1/0];for(let m=0;m<l.length;m++){let g=m%3;u[g]=Math.min(u[g],l[m]),f[g]=Math.max(f[g],l[m])}let h=e.push({type:"VEC3",componentType:5126,count:a,value:l,min:u,max:f})-1,d=r.push({doubleSided:!0,pbrMetallicRoughness:{baseColorFactor:Ln(o??"#b8c2d1"),metallicFactor:0}})-1,p={attributes:{POSITION:h},material:d};s&&(p.indices=e.push({type:"SCALAR",componentType:5125,count:c,value:Uint32Array.from(s)})-1),n.push(p)}return{buffers:[],json:{asset:{version:"2.0"},accessors:e,materials:r,meshes:[{primitives:n}],nodes:[{mesh:0}],scenes:[{nodes:[0]}],scene:0}}}async function BF(t,e,r,n){let i;if(typeof e=="string"){let w=Sl().model;if(!w)throw new Error('[l7] \u4F7F\u7528\u6A21\u578B URL \u524D\u8BF7\u5148 import "@antv/l7/loaders/model"');let E=w.load;i=await E(e,w.GLTFLoader,{core:{fetch:{signal:n}}})}else i=RF(e);n?.throwIfAborted();let s=Og(i),{animation:o}=r;if(o&&!s.animations.some(({name:w})=>w===o))throw new Error(`[l7] glTF \u52A8\u753B\u4E0D\u5B58\u5728\uFF1A${o}`);let{scenes:a,animator:c,destroy:l}=Fg(t,s,{modelOptions:{parameters:{...Gt,depthFormat:"depth24plus-stencil8"}}}),u=a[i.json.scene??0];o&&c.selectClip(o);let f=performance.now(),[h,d,p]=r.coordinates,[m,g]=wr([h,Math.max(-Bn,Math.min(Bn,d))]),[b,v,y]=r.rotation,x=new z().rotateX(Math.PI/2).rotateZ(y).rotateY(v).rotateX(b).scale(r.scale),_=new Set;u.traverse(w=>{w instanceof ot&&(w.model.material&&_.add(w.model.material),w.model.shaderInputs.setProps({lighting:{useByteColors:!1,lights:[{type:"ambient",color:[1,1,1],intensity:.55},{type:"directional",color:[1,1,1],direction:[.45,-.65,-1],intensity:1}]}}))});for(let w of _){let E=w.shaderInputs.getUniformValues().pbrMaterial?.baseColorFactor??[1,1,1,1];w.setProps({pbrMaterial:{baseColorFactor:E.map((L,R)=>L*r.color[R])}})}return{draw(w,E){o&&c.setTime(performance.now()-f);let L=E.unitsPerMeter,R=m-Math.round((m-E.centerWorld[0])/512)*512,N=new z(E.viewProjectionMatrix);if(E.projection==="globe"){let[U,I,T]=Ih([h,d]),C=h*Math.PI/180,B=-Math.sin(C),M=Math.cos(C),A=1+p*L;N.translate([U*A,I*A,T*A]).multiplyRight([B,M,0,0,-T*M,T*B,U*M-I*B,0,U,I,T,0,0,0,0,1])}else{let U=E.projection==="simple"?[h,d,p]:[R,g,p*L];N.translate(U)}N.scale(L);let P=N.clone().invert(),F=E.projection?P.transform([0,0,-1,1]):P.transform([0,0,1,0]),k=[F[0]/F[3],F[1]/F[3],F[2]/F[3]];u.traverse((U,{worldMatrix:I})=>{if(!(U instanceof ot))return;let T=I.clone().multiplyRight(U.matrix);U.model.shaderInputs.setProps({pbrProjection:{modelMatrix:T,modelViewProjectionMatrix:N.clone().multiplyRight(T),normalMatrix:T.clone().invert().transpose(),camera:k}}),U.draw(w)},{worldMatrix:x})},destroy:l}}var FF=class{constructor(t){this.pickable=!1,this.scene=null,this.invalidate=()=>{},this.id=vt(t,"model-layer"),this.visible=_t(t),this.input=t.data;let[e,r,n=0]=t.coordinates;if(![e,r,n].every(Number.isFinite))throw new Error("[l7] model.coordinates \u5FC5\u987B\u662F\u6709\u9650\u7ECF\u7EAC\u5EA6\u4E0E\u9AD8\u7A0B");let i=t.scale??1,s=typeof i=="number"?[i,i,i]:[...i];if(!s.every(Number.isFinite))throw new Error("[l7] model.scale \u53EA\u80FD\u5305\u542B\u6709\u9650\u6570\u5B57");let[o,a,c,l]=Ln(t.color??"#ffffff");this.placement={coordinates:[e,r,n],scale:s,rotation:(t.rotation??[0,0,0]).map(u=>u*Math.PI/180),color:[o,a,c,l*Ct(t)],animation:typeof t.data=="string"?t.animation:void 0}}async build({device:t,invalidate:e},r){this.destroy(),this.invalidate=e,this.scene=await BF(t,this.input,this.placement,r)}draw(t,e){this.scene&&(this.scene.draw(t,e),this.placement.animation&&this.invalidate())}pick(){return null}destroy(){this.scene?.destroy(),this.scene=null,this.invalidate=()=>{}}},NF=`#version 300 es
in vec3 a_position;
in vec4 a_color;
uniform vec3 u_anchor;
uniform float u_point_size;
out vec4 v_color;
${nr}
void main(void) {
  gl_Position = projectOffset(u_anchor.xy, a_position + vec3(0.0, 0.0, u_anchor.z));
  gl_PointSize = u_point_size * u_dpr;
  v_color = a_color;
}
`,DF=`#version 300 es
precision highp float;
in vec4 v_color;
out vec4 fragColor;
void main(void) {
  float distanceToCenter = length(gl_PointCoord - 0.5);
  if (distanceToCenter > 0.5) discard;
  float edge = 1.0 - smoothstep(0.38, 0.5, distanceToCenter);
  fragColor = vec4(v_color.rgb, v_color.a * edge);
}
`,PF=class{constructor(t){this.pickable=!1,this.resources=new Et,this.chunks=[],this.id=vt(t,"point-cloud-layer"),this.visible=_t(t);let[e,r,n=0]=t.coordinates;if(![e,r,n].every(Number.isFinite))throw new Error("[l7] point-cloud.coordinates \u5FC5\u987B\u662F\u6709\u9650\u7ECF\u7EAC\u5EA6\u4E0E\u9AD8\u7A0B");this.anchor=[e,r,n],this.pointSize=t.pointSize??2,this.input=t.data,this.color=t.color??"#61dafb",this.opacity=Ct(t),this.lod=t.lod??!1}async build({device:t},e){this.resources.destroy();let r=typeof this.input=="string"?await bB(this.input,e):this.input;e?.throwIfAborted();let n=vB(r,this.color,this.opacity);this.chunks.length=0;for(let[i,s]of mB(n,this.lod).entries()){if(s.counts[2]===0)continue;let o=this.resources.add(new xe(t,{id:`${this.id}-${i}`,vs:NF,fs:DF,topology:"point-list",bufferLayout:[{name:"a_position",stepMode:"vertex",format:"float32x3"},{name:"a_color",stepMode:"vertex",format:"float32x4"}],vertexCount:s.counts[2],attributes:{a_position:this.resources.add(t.createBuffer({data:s.positions})),a_color:this.resources.add(t.createBuffer({data:s.colors}))},parameters:{...Gt,depthWriteEnabled:!0,depthCompare:"less-equal"}}));this.chunks.push({model:o,center:s.center,counts:s.counts})}}draw(t,e){let r={...Kt(e),u_anchor:this.anchor,u_point_size:this.pointSize},n=c=>e.project(e.projection==="simple"?[this.anchor[0]+c[0],this.anchor[1]+c[1]]:yB(this.anchor,c)),i=n([0,0,0]),s=n([100,0,0]),o=Math.hypot(s[0]-i[0],s[1]-i[1])/100,a=Math.hypot(e.width,e.height);for(let c of this.chunks){let l=n(c.center);if(l[0]<-64||l[0]>e.width+64||l[1]<-64||l[1]>e.height+64)continue;let u=Math.hypot(l[0]-e.width/2,l[1]-e.height/2)/a,f=c.model;f.props.uniforms=r,f.setVertexCount(this.lod?gB(c.counts,o,u):c.counts[2]),f.draw(t)}}pick(){return null}destroy(){this.resources.destroy(),this.chunks.length=0}},IJ=Object.freeze(["point","line","arc","polygon","heatmap","wind","grid","hexagon","cluster","bitmap","icon","text","mask","raster-tile","mvt","cog","trips","column","terrain","model","point-cloud"]);async function $1(t){if(typeof t.id!="string"||t.id.trim().length===0)throw new Error("[l7] \u914D\u7F6E\u5F0F\u56FE\u5C42\u5FC5\u987B\u63D0\u4F9B\u975E\u7A7A id");switch(t.type){case"point":return new lS(await rr(t.data),t);case"line":return new e0(await rr(t.data),t);case"arc":return new AB(await rr(t.data),t);case"polygon":return new fS(await rr(t.data),t);case"heatmap":return new NB(await rr(t.data),t);case"wind":return new VB(await rr(t.data),t);case"grid":return new zB(await rr(t.data),t);case"hexagon":return new WB(await rr(t.data),t);case"cluster":return new KB(await rr(t.data),t);case"bitmap":return new XB(t);case"icon":return new QB(await rr(t.data),t);case"text":return new aF(await rr(t.data),t);case"mask":return new hF(await rr(t.data),t);case"raster-tile":return new bF(t);case"mvt":return new vF(t);case"cog":return new _F(t);case"trips":return new MF(await rr(t.data),t);case"column":return new TF(await rr(t.data),t);case"terrain":return new LF(t);case"model":return new FF(t);case"point-cloud":return new PF(t)}throw new Error(`[l7] \u4E0D\u652F\u6301\u7684 layer.type\uFF1A${String(t.type)}`)}var OF=class{constructor(t){this.options=t,this.entries=[],this.buildController=null,this.queue=Promise.resolve(),this.destroyed=!1}waitForIdle(){return this.queue}add(t,e={}){return this.enqueue(async()=>{if(await this.options.ready(),this.destroyed)throw new Error("[l7] Map \u5DF2\u9500\u6BC1\uFF0C\u4E0D\u80FD\u6DFB\u52A0\u56FE\u5C42");if(this.get(t.id))throw new Error(`[l7] layer.id \u91CD\u590D\uFF1A${t.id}`);let r=BR(t),n=r?t:await $1(t);if(this.destroyed)throw n.destroy(),new Error("[l7] Map \u5DF2\u9500\u6BC1\uFF0C\u4E0D\u80FD\u6DFB\u52A0\u56FE\u5C42");if(await this.build(n),this.destroyed)throw n.destroy(),new Error("[l7] Map \u5DF2\u9500\u6BC1\uFF0C\u4E0D\u80FD\u6DFB\u52A0\u56FE\u5C42");let i=r?void 0:{...t},{zIndex:s,minVisibleZoom:o,maxVisibleZoom:a}={...i,...e};return this.entries.push({layer:n,config:i,display:{zIndex:s,minVisibleZoom:o,maxVisibleZoom:a}}),this.options.invalidate(),n})}get(t){return this.entries.find(({layer:e})=>e.id===t)?.layer}update(t,e){return this.enqueue(async()=>{if(await this.options.ready(),this.destroyed)throw new Error("[l7] Map \u5DF2\u9500\u6BC1\uFF0C\u4E0D\u80FD\u66F4\u65B0\u56FE\u5C42");let r=this.entries.find(({layer:h})=>h.id===t);if(!r)throw new Error(`[l7] \u56FE\u5C42\u4E0D\u5B58\u5728\uFF1A${t}`);let{layer:n,config:i,display:s}=r,o=Object.keys(e);if(o.length&&o.every(h=>h==="zIndex"||h==="minVisibleZoom"||h==="maxVisibleZoom"))return r.display={...s,...e},this.options.invalidate(),n;if(!i)throw new Error("[l7] \u7C7B\u5F0F\u56FE\u5C42\u4E0D\u652F\u6301 updateLayer\uFF0C\u8BF7\u79FB\u9664\u540E\u91CD\u65B0\u6DFB\u52A0");let a={...i,...s,...e,id:i.id,type:i.type},c=await $1(a);if(this.destroyed)throw c.destroy(),new Error("[l7] Map \u5DF2\u9500\u6BC1\uFF0C\u4E0D\u80FD\u66F4\u65B0\u56FE\u5C42");await this.build(c);try{if(!this.destroyed&&this.entries.includes(r)&&this.options.beforeDestroy?.(n),this.destroyed||!this.entries.includes(r))throw new Error("[l7] \u56FE\u5C42\u66F4\u65B0\u5B8C\u6210\u524D\u5DF2\u88AB\u79FB\u9664")}catch(h){throw c.destroy(),h}let{zIndex:l,minVisibleZoom:u,maxVisibleZoom:f}=a;return r.layer=c,r.config=a,r.display={zIndex:l,minVisibleZoom:u,maxVisibleZoom:f},n.destroy(),this.options.invalidate(),c})}remove(t){let e=this.entries.findIndex(({layer:n})=>n.id===t);if(e<0)return!1;let[{layer:r}]=this.entries.splice(e,1);return this.options.beforeDestroy?.(r),r.destroy(),this.options.invalidate(),!0}visible(t){return this.entries.filter(({layer:e,display:r})=>e.visible&&t>=(r.minVisibleZoom??-1/0)&&t<=(r.maxVisibleZoom??1/0)).sort((e,r)=>(e.display.zIndex??0)-(r.display.zIndex??0)).map(({layer:e})=>e)}destroy(){if(!this.destroyed){this.destroyed=!0,this.buildController?.abort(),this.buildController=null;for(let{layer:t}of this.entries)t.destroy();this.entries.length=0}}enqueue(t){let e=this.queue.then(t);return this.queue=e.then(()=>{},()=>{}),e}async build(t){let e=new AbortController;this.buildController=e;try{await t.build(this.options.context(),e.signal)}catch(r){throw t.destroy(),r}finally{this.buildController=null}}},AJ=class{constructor(t){this.detach=[],this.components=new globalThis.Map,this.provider=null,this.ownsProvider=!0,this.basemapInstance=null,this.renderer=null,this.viewport=null,this.globeSurface=null,this.resizeObserver=null,this.hovered=null,this.destroyed=!1,this.dpr=1,this.onCameraChange=()=>{!this.renderer||!this.provider||this.scheduler.renderNow()},this.render=()=>{let s=this.renderer,o=this.provider;if(!s||!o)return;let[a,c]=this.canvasSize();s.device.getCanvasContext().setDrawingBufferSize(a,c);let l=o.createViewport?o.createViewport(a,c,this.dpr):new Cs(o.getCameraState(),a,c,this.dpr);this.viewport=l;let u=this.layerManager.visible(l.zoom);for(let f of this.components.values())f.refresh(l);if(s.render(f=>{l instanceof $g&&(this.globeSurface??(this.globeSurface=new uR(s.device)),this.globeSurface.draw(f,l));let h=u.filter(d=>d.maskTargets&&d.drawMask);for(let d of u){if(d.maskTargets&&d.drawMask){d.draw(f,l);continue}let p=h.find(m=>m.maskTargets?.includes(d.id));if(!p){d.draw(f,l);continue}f.setParameters({stencilReference:1}),p.drawMask(f,l),f.setParameters({stencilReference:p.maskMode==="outside"?0:1}),d.draw(f,l),f.setParameters({stencilReference:0}),p.drawMask(f,l)}}),this.hovered&&!u.includes(this.hovered.layer)){let{layer:f}=this.hovered;this.hovered=null,f.onHover?.(null)}},this.beforeLayerDestroy=s=>{this.hovered?.layer===s&&(this.hovered=null,s.onHover?.(null))},this.mapInput=t.map;let e=t.map,r;if(kg(e)){if(r=oR(e),!(r instanceof HTMLElement))throw new Error("[l7] \u5E95\u56FE\u5B9E\u4F8B\u7684\u5BB9\u5668\u4E0D\u53EF\u7528")}else r=RR(t.container);this.container=r,getComputedStyle(r).position==="static"&&(r.style.position="relative");let n=document.createElement("canvas");n.style.cssText="position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:2;",this.canvas=n,this.scheduler=new LR(this.render),this.layerManager=new OF({ready:()=>this.readyPromise,context:()=>this.layerContext(),invalidate:this.scheduler.invalidate,beforeDestroy:this.beforeLayerDestroy}),this.attachEvents(),window.addEventListener("resize",this.scheduler.invalidate),this.detach.push(()=>window.removeEventListener("resize",this.scheduler.invalidate));let i=this.init();i.catch(s=>console.error("[l7] Map init failed:",s)),this.readyPromise=i}get ready(){return this.readyPromise}get instance(){return this.basemapInstance}getContainer(){return this.container}async exportImage(){if(await this.layerManager.waitForIdle(),await this.readyPromise,!this.provider)throw new Error("[l7] Map \u5DF2\u9500\u6BC1\uFF0C\u4E0D\u80FD\u5BFC\u51FA\u56FE\u7247");let t=this.provider.getCanvas?.();if(this.basemapInstance&&(!t?.width||!t.height))throw new Error("[l7] \u5E95\u56FE\u753B\u5E03\u4E0D\u53EF\u7528\uFF0C\u4E0D\u80FD\u5BFC\u51FA\u56FE\u7247");this.scheduler.renderNow();let e=document.createElement("canvas");e.width=this.canvas.width,e.height=this.canvas.height;let r=e.getContext("2d");if(!r)throw new Error("[l7] \u65E0\u6CD5\u521B\u5EFA\u56FE\u7247\u5BFC\u51FA\u753B\u5E03");return t&&r.drawImage(t,0,0,e.width,e.height),r.drawImage(this.canvas,0,0),new Promise((n,i)=>{e.toBlob(s=>{s?n(s):i(new Error("[l7] \u65E0\u6CD5\u7F16\u7801 PNG \u56FE\u7247"))},"image/png")})}canSetCamera(){return!!this.provider?.setCameraState}async addComponent(t){if(await this.readyPromise,this.destroyed)throw new Error("[l7] Map \u5DF2\u9500\u6BC1\uFF0C\u4E0D\u80FD\u6DFB\u52A0\u7EC4\u4EF6");if(t.type!=="control"&&t.type!=="popup"&&t.type!=="scale")throw new Error(`[l7] \u4E0D\u652F\u6301\u7684\u7EC4\u4EF6\u7C7B\u578B\uFF1A${t.type}`);if(this.components.has(t.id))throw new Error(`[l7] component.id \u91CD\u590D\uFF1A${t.id}`);this.controlOverlay??(this.controlOverlay=MR(this.container));let e=t.type==="control"?new TR(this,this.controlOverlay,t,this.initialCamera):t.type==="popup"?new ER(this,this.controlOverlay,t):new CR(this.controlOverlay,t,this.viewport);return this.components.set(e.id,e),e}getComponent(t){return this.components.get(t)}async updateComponent(t,e){await this.readyPromise;let r=this.components.get(t);if(!r)throw new Error(`[l7] \u7EC4\u4EF6\u4E0D\u5B58\u5728\uFF1A${t}`);return r.update(e),r}removeComponent(t){let e=this.components.get(t);return e?(this.components.delete(t),e.destroy(),!0):!1}getCamera(){if(!this.provider)throw new Error("[l7] \u76F8\u673A\u5C1A\u4E0D\u53EF\u7528\uFF0C\u8BF7\u7B49\u5F85 map.ready");return this.provider.getCameraState()}setCamera(t){let e=this.provider;if(!e)throw new Error("[l7] \u76F8\u673A\u5C1A\u4E0D\u53EF\u7528\uFF0C\u8BF7\u7B49\u5F85 map.ready");if(!e.setCameraState)throw new Error("[l7] \u5F53\u524D\u76F8\u673A\u63D0\u4F9B\u8005\u4E0D\u652F\u6301\u8BBE\u7F6E\u76F8\u673A");let r=this.viewport;e.setCameraState(t),r===this.viewport&&this.onCameraChange()}getCenter(){let{longitude:t,latitude:e}=this.getCamera();return[t,e]}setCenter([t,e]){this.setCamera({longitude:t,latitude:e})}getZoom(){return this.getCamera().zoom}setZoom(t){this.setCamera({zoom:t})}getBearing(){return this.getCamera().bearing}setBearing(t){this.setCamera({bearing:t})}getPitch(){return this.getCamera().pitch}setPitch(t){this.setCamera({pitch:t})}fitBounds(t,{padding:e=0}={}){if(!this.viewport)throw new Error("[l7] \u89C6\u53E3\u5C1A\u4E0D\u53EF\u7528\uFF0C\u8BF7\u7B49\u5F85 map.ready");this.setCamera(FR(t,this.viewport,e))}project(t){let e=this.viewport;if(!e||(e.projectDepth?.(t)??0)>1)return null;let[r,n]=e.project(t);return[r/e.dpr,n/e.dpr]}unproject([t,e]){let r=this.viewport;if(!r)return null;let n=r.unproject([t*r.dpr,e*r.dpr]);return Number.isFinite(n[0])&&Number.isFinite(n[1])?n:null}canvasSize(){return this.dpr=window.devicePixelRatio||1,[Math.max(1,Math.round(this.canvas.clientWidth*this.dpr)),Math.max(1,Math.round(this.canvas.clientHeight*this.dpr))]}async init(){let t=await _R(this.container,this.mapInput);if(this.destroyed){t.ownsProvider&&t.provider.destroy?.();return}this.container.appendChild(this.canvas),[this.canvas.width,this.canvas.height]=this.canvasSize();let e=await fR.create(this.canvas);if(this.destroyed){e.device.destroy(),t.ownsProvider&&t.provider.destroy?.();return}this.provider=t.provider,this.initialCamera={...t.provider.getCameraState()},this.ownsProvider=t.ownsProvider,this.basemapInstance=t.instance,this.renderer=e,this.provider.onCameraChange(this.onCameraChange),this.scheduler.renderNow(),t.ownsProvider&&t.instance===null&&this.attachNavigation(),this.resizeObserver=new ResizeObserver(()=>this.scheduler.renderNow()),this.resizeObserver.observe(this.canvas);let r=window.matchMedia(`(resolution: ${this.dpr}dppx)`),n=()=>{r=window.matchMedia(`(resolution: ${window.devicePixelRatio}dppx)`),r.addEventListener("change",n,{once:!0}),this.scheduler.invalidate()};r.addEventListener("change",n,{once:!0}),this.detach.push(()=>r.removeEventListener("change",n))}addLayer(t,e={}){return this.layerManager.add(t,e)}getLayer(t){return this.layerManager.get(t)}updateLayer(t,e){return this.layerManager.update(t,e)}setData(t,e){return this.updateLayer(t,{data:e})}removeLayer(t){return this.layerManager.remove(t)}pick(t){if(!this.viewport)return null;let e=this.layerManager.visible(this.viewport.zoom),r=e.filter(n=>n.maskTargets&&n.containsMaskPoint);for(let n=e.length-1;n>=0;n--){let i=e[n];if(!i.pickable)continue;let s=r.find(a=>a.maskTargets?.includes(i.id));if(s){let a=s.containsMaskPoint(t,this.viewport);if(s.maskMode==="outside"&&a||s.maskMode!=="outside"&&!a)continue}let o=i.pick(t,this.viewport);if(o!==null)return{layer:i,featureIndex:o,x:t[0],y:t[1],properties:i.getFeatureProperties?i.getFeatureProperties(o):i.data?ul(i.data,o):null}}return null}destroy(){if(!this.destroyed){this.destroyed=!0;for(let t of this.components.values())t.destroy();this.components.clear(),this.controlOverlay?.remove(),this.controlOverlay=void 0,this.scheduler.destroy(),this.resizeObserver?.disconnect();for(let t of this.detach)t();this.detach.length=0,this.provider?.offCameraChange(this.onCameraChange),this.ownsProvider&&this.provider?.destroy?.(),this.provider=null,this.viewport=null,this.hovered=null,this.layerManager.destroy(),this.globeSurface?.destroy(),this.renderer?.device.destroy(),this.canvas.remove()}}layerContext(){if(!this.renderer||!this.viewport)throw new Error("[l7] \u56FE\u5C42\u8FD0\u884C\u65F6\u5C1A\u672A\u5C31\u7EEA");return{device:this.renderer.device,viewport:this.viewport,invalidate:this.scheduler.invalidate}}attachNavigation(){let t=this.container,e=t.style.touchAction;t.style.touchAction="none";let r=null,n=a=>{a.button!==0||r||(r={id:a.pointerId,pixel:Sh(a,t,this.canvas)},t.setPointerCapture(a.pointerId))},i=a=>{let c=this.viewport;if(!c||r?.id!==a.pointerId)return;let l=Sh(a,t,this.canvas),[u,f]=c.unproject(r.pixel),[h,d]=c.unproject(l);if(r.pixel=l,!Number.isFinite(u)||!Number.isFinite(h))return;let[p,m]=this.getCenter(),g=u-h;c.projection==="globe"&&(g-=360*Math.round(g/360)),this.setCenter([p+g,m+f-d])},s=a=>{r?.id===a.pointerId&&(r=null)},o=a=>{a.preventDefault();let c=a.deltaMode===1?16:a.deltaMode===2?t.clientHeight:1,l=a.deltaY*c;this.setZoom(Math.max(-10,Math.min(24,this.getZoom()-l*.002)))};t.addEventListener("pointerdown",n),t.addEventListener("pointermove",i),t.addEventListener("lostpointercapture",s),t.addEventListener("wheel",o,{passive:!1}),this.detach.push(()=>{r&&t.releasePointerCapture(r.id),t.removeEventListener("pointerdown",n),t.removeEventListener("pointermove",i),t.removeEventListener("lostpointercapture",s),t.removeEventListener("wheel",o),t.style.touchAction=e})}attachEvents(){let t=n=>{if(n.target instanceof Node&&this.controlOverlay?.contains(n.target)){r();return}let i=this.pick(Sh(n,this.container,this.canvas));if(!(i?.layer!==this.hovered?.layer||i?.featureIndex!==this.hovered?.featureIndex))return;let o=this.hovered;this.hovered=i,o?.layer.onHover?.(null),i?.layer.onHover?.(i)},e=n=>{let i=this.pick(Sh(n,this.container,this.canvas));i&&i.layer.onClick?.(i)},r=()=>{let n=this.hovered;this.hovered=null,n?.layer.onHover?.(null)};this.container.addEventListener("mousemove",t),this.container.addEventListener("click",e),this.container.addEventListener("mouseleave",r),this.detach.push(()=>this.container.removeEventListener("mousemove",t)),this.detach.push(()=>this.container.removeEventListener("click",e)),this.detach.push(()=>this.container.removeEventListener("mouseleave",r))}},TJ="3.0.0-alpha.1";export{AJ as Map,cl as tableFromGeoJSON,qZ as tdtStyle,TJ as version};
