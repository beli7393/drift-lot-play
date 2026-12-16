var fd=0,Wl=1,dd=2;var Mu=1,Kc=2,qn=3,gi=0,en=1,kt=2;var di=0,ws=1,Ut=2,Xl=3,Yl=4,pd=5,Di=100,md=101,gd=102,ql=103,Zl=104,xd=200,yd=201,_d=202,bd=203,nc=204,ic=205,vd=206,Md=207,Sd=208,wd=209,Ad=210,Ed=211,Td=212,Cd=213,Rd=214,Pd=0,Id=1,Ld=2,_o=3,Dd=4,Nd=5,kd=6,Ud=7,Su=0,Fd=1,Od=2,pi=0,zd=1,Bd=2,Gd=3,Cr=4,Hd=5,Vd=6;var wu=300,Ts=301,Cs=302,sc=303,rc=304,$o=306,xi=1e3,on=1001,oc=1002,rn=1003,Kl=1004;var ba=1005;var _n=1006,Wd=1007;var gr=1008;var mi=1009,Xd=1010,Yd=1011,Jc=1012,Au=1013,ui=1014,fi=1015,xr=1016,Eu=1017,Tu=1018,ki=1020,qd=1021,Tn=1023,Zd=1024,Kd=1025,Ui=1026,Rs=1027,Jd=1028,Cu=1029,$d=1030,Ru=1031,Pu=1033,va=33776,Ma=33777,Sa=33778,wa=33779,Jl=35840,$l=35841,jl=35842,Ql=35843,Iu=36196,eh=37492,th=37496,nh=37808,ih=37809,sh=37810,rh=37811,oh=37812,ah=37813,ch=37814,lh=37815,hh=37816,uh=37817,fh=37818,dh=37819,ph=37820,mh=37821,Aa=36492,gh=36494,xh=36495,jd=36283,yh=36284,_h=36285,bh=36286;var bo=2300,vo=2301,Ea=2302,vh=2400,Mh=2401,Sh=2402;var Lu=3e3,Fi=3001,Qd=3200,ep=3201,Du=0,tp=1,bn="",ht="srgb",jn="srgb-linear",$c="display-p3",jo="display-p3-linear",Mo="linear",wt="srgb",So="rec709",wo="p3";var Qi=7680;var wh=519,np=512,ip=513,sp=514,Nu=515,rp=516,op=517,ap=518,cp=519,ac=35044;var Ah="300 es",cc=1035,Jn=2e3,Ao=2001,yi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},jt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ta=Math.PI/180,lc=180/Math.PI;function $n(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(jt[i&255]+jt[i>>8&255]+jt[i>>16&255]+jt[i>>24&255]+"-"+jt[e&255]+jt[e>>8&255]+"-"+jt[e>>16&15|64]+jt[e>>24&255]+"-"+jt[t&63|128]+jt[t>>8&255]+"-"+jt[t>>16&255]+jt[t>>24&255]+jt[n&255]+jt[n>>8&255]+jt[n>>16&255]+jt[n>>24&255]).toLowerCase()}function Kt(i,e,t){return Math.max(e,Math.min(t,i))}function lp(i,e){return(i%e+e)%e}function Ca(i,e,t){return(1-t)*i+t*e}function Eh(i){return(i&i-1)===0&&i!==0}function hc(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Kn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Mt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Ae=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Kt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},at=class i{constructor(e,t,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],p=n[5],g=n[8],x=s[0],m=s[3],d=s[6],_=s[1],y=s[4],b=s[7],A=s[2],E=s[5],T=s[8];return r[0]=o*x+a*_+c*A,r[3]=o*m+a*y+c*E,r[6]=o*d+a*b+c*T,r[1]=l*x+h*_+u*A,r[4]=l*m+h*y+u*E,r[7]=l*d+h*b+u*T,r[2]=f*x+p*_+g*A,r[5]=f*m+p*y+g*E,r[8]=f*d+p*b+g*T,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,f=a*c-h*r,p=l*r-o*c,g=t*u+n*f+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=u*x,e[1]=(s*l-h*n)*x,e[2]=(a*n-s*o)*x,e[3]=f*x,e[4]=(h*t-s*c)*x,e[5]=(s*r-a*t)*x,e[6]=p*x,e[7]=(n*c-l*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Ra.makeScale(e,t)),this}rotate(e){return this.premultiply(Ra.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ra.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ra=new at;function ku(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Eo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function hp(){let i=Eo("canvas");return i.style.display="block",i}var Th={};function ur(i){i in Th||(Th[i]=!0)}var Ch=new at().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Rh=new at().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Br={[jn]:{transfer:Mo,primaries:So,toReference:i=>i,fromReference:i=>i},[ht]:{transfer:wt,primaries:So,toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[jo]:{transfer:Mo,primaries:wo,toReference:i=>i.applyMatrix3(Rh),fromReference:i=>i.applyMatrix3(Ch)},[$c]:{transfer:wt,primaries:wo,toReference:i=>i.convertSRGBToLinear().applyMatrix3(Rh),fromReference:i=>i.applyMatrix3(Ch).convertLinearToSRGB()}},up=new Set([jn,jo]),_t={enabled:!0,_workingColorSpace:jn,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!up.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,e,t){if(this.enabled===!1||e===t||!e||!t)return i;let n=Br[e].toReference,s=Br[t].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,e){return this.convert(i,this._workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this._workingColorSpace)},getPrimaries:function(i){return Br[i].primaries},getTransfer:function(i){return i===bn?Mo:Br[i].transfer}};function As(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Pa(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var es,To=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{es===void 0&&(es=Eo("canvas")),es.width=e.width,es.height=e.height;let n=es.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=es}return t.width>2048||t.height>2048?t.toDataURL("image/jpeg",.6):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Eo("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=As(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(As(t[n]/255)*255):t[n]=As(t[n]);return{data:t,width:e.width,height:e.height}}else return e}},fp=0,Co=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:fp++}),this.uuid=$n(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ia(s[o].image)):r.push(Ia(s[o]))}else r=Ia(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Ia(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?To.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:{}}var dp=0,vn=class i extends yi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=on,s=on,r=_n,o=gr,a=Tn,c=mi,l=i.DEFAULT_ANISOTROPY,h=bn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:dp++}),this.uuid=$n(),this.name="",this.source=new Co(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Ae(0,0),this.repeat=new Ae(1,1),this.center=new Ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new at,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(ur("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===Fi?ht:bn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==wu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case xi:e.x=e.x-Math.floor(e.x);break;case on:e.x=e.x<0?0:1;break;case oc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case xi:e.y=e.y-Math.floor(e.y);break;case on:e.y=e.y<0?0:1;break;case oc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return ur("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===ht?Fi:Lu}set encoding(e){ur("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===Fi?ht:bn}};vn.DEFAULT_IMAGE=null;vn.DEFAULT_MAPPING=wu;vn.DEFAULT_ANISOTROPY=1;var Yt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],f=c[1],p=c[5],g=c[9],x=c[2],m=c[6],d=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+p+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(l+1)/2,b=(p+1)/2,A=(d+1)/2,E=(h+f)/4,T=(u+x)/4,P=(g+m)/4;return y>b&&y>A?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=E/n,r=T/n):b>A?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=E/s,r=P/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=T/r,s=P/r),this.set(n,s,r,t),this}let _=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(u-x)/_,this.z=(f-h)/_,this.w=Math.acos((l+p+d-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},uc=class extends yi{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Yt(0,0,e,t),this.scissorTest=!1,this.viewport=new Yt(0,0,e,t);let s={width:e,height:t,depth:1};n.encoding!==void 0&&(ur("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===Fi?ht:bn),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:_n,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new vn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(e,t,n=1){(this.width!==e||this.height!==t||this.depth!==n)&&(this.width=e,this.height=t,this.depth=n,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Co(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Qn=class extends uc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ro=class extends vn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=rn,this.minFilter=rn,this.wrapR=on,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var fc=class extends vn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=rn,this.minFilter=rn,this.wrapR=on,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Nn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],p=r[o+1],g=r[o+2],x=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=p,e[t+2]=g,e[t+3]=x;return}if(u!==x||c!==f||l!==p||h!==g){let m=1-a,d=c*f+l*p+h*g+u*x,_=d>=0?1:-1,y=1-d*d;if(y>Number.EPSILON){let A=Math.sqrt(y),E=Math.atan2(A,d*_);m=Math.sin(m*E)/A,a=Math.sin(a*E)/A}let b=a*_;if(c=c*m+f*b,l=l*m+p*b,h=h*m+g*b,u=u*m+x*b,m===1-a){let A=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=A,l*=A,h*=A,u*=A}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],f=r[o+1],p=r[o+2],g=r[o+3];return e[t]=a*g+h*u+c*p-l*f,e[t+1]=c*g+h*f+l*u-a*p,e[t+2]=l*g+h*p+a*f-c*u,e[t+3]=h*g-a*u-c*f-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),f=c(n/2),p=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*p*g,this._y=l*p*u-f*h*g,this._z=l*h*g+f*p*u,this._w=l*h*u-f*p*g;break;case"YXZ":this._x=f*h*u+l*p*g,this._y=l*p*u-f*h*g,this._z=l*h*g-f*p*u,this._w=l*h*u+f*p*g;break;case"ZXY":this._x=f*h*u-l*p*g,this._y=l*p*u+f*h*g,this._z=l*h*g+f*p*u,this._w=l*h*u-f*p*g;break;case"ZYX":this._x=f*h*u-l*p*g,this._y=l*p*u+f*h*g,this._z=l*h*g-f*p*u,this._w=l*h*u+f*p*g;break;case"YZX":this._x=f*h*u+l*p*g,this._y=l*p*u+f*h*g,this._z=l*h*g-f*p*u,this._w=l*h*u-f*p*g;break;case"XZY":this._x=f*h*u-l*p*g,this._y=l*p*u-f*h*g,this._z=l*h*g+f*p*u,this._w=l*h*u+f*p*g;break;default:}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-l)*p,this._z=(o-s)*p}else if(n>a&&n>u){let p=2*Math.sqrt(1+n-a-u);this._w=(h-c)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+l)/p}else if(a>u){let p=2*Math.sqrt(1+a-n-u);this._w=(r-l)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+u-n-a);this._w=(o-s)/p,this._x=(r+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Kt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let p=1-t;return this._w=p*o+t*this._w,this._x=p*n+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-t)*h)/l,f=Math.sin(t*h)/l;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=Math.random(),t=Math.sqrt(1-e),n=Math.sqrt(e),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(t*Math.cos(s),n*Math.sin(r),n*Math.cos(r),t*Math.sin(s))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ph.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ph.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return La.copy(this).projectOnVector(e),this.sub(La)}reflect(e){return this.sub(La.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Kt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,n=Math.sqrt(1-e**2);return this.x=n*Math.cos(t),this.y=n*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},La=new H,Ph=new Nn,ei=class{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(wn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(wn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=wn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,wn):wn.fromBufferAttribute(r,o),wn.applyMatrix4(e.matrixWorld),this.expandByPoint(wn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Gr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Gr.copy(n.boundingBox)),Gr.applyMatrix4(e.matrixWorld),this.union(Gr)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,wn),wn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(nr),Hr.subVectors(this.max,nr),ts.subVectors(e.a,nr),ns.subVectors(e.b,nr),is.subVectors(e.c,nr),oi.subVectors(ns,ts),ai.subVectors(is,ns),Ci.subVectors(ts,is);let t=[0,-oi.z,oi.y,0,-ai.z,ai.y,0,-Ci.z,Ci.y,oi.z,0,-oi.x,ai.z,0,-ai.x,Ci.z,0,-Ci.x,-oi.y,oi.x,0,-ai.y,ai.x,0,-Ci.y,Ci.x,0];return!Da(t,ts,ns,is,Hr)||(t=[1,0,0,0,1,0,0,0,1],!Da(t,ts,ns,is,Hr))?!1:(Vr.crossVectors(oi,ai),t=[Vr.x,Vr.y,Vr.z],Da(t,ts,ns,is,Hr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,wn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(wn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Hn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Hn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Hn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Hn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Hn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Hn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Hn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Hn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Hn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Hn=[new H,new H,new H,new H,new H,new H,new H,new H],wn=new H,Gr=new ei,ts=new H,ns=new H,is=new H,oi=new H,ai=new H,Ci=new H,nr=new H,Hr=new H,Vr=new H,Ri=new H;function Da(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ri.fromArray(i,r);let a=s.x*Math.abs(Ri.x)+s.y*Math.abs(Ri.y)+s.z*Math.abs(Ri.z),c=e.dot(Ri),l=t.dot(Ri),h=n.dot(Ri);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var pp=new ei,ir=new H,Na=new H,_i=class{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):pp.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ir.subVectors(e,this.center);let t=ir.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(ir,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Na.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ir.copy(e.center).add(Na)),this.expandByPoint(ir.copy(e.center).sub(Na))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Vn=new H,ka=new H,Wr=new H,ci=new H,Ua=new H,Xr=new H,Fa=new H,Po=class{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Vn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Vn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Vn.copy(this.origin).addScaledVector(this.direction,t),Vn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){ka.copy(e).add(t).multiplyScalar(.5),Wr.copy(t).sub(e).normalize(),ci.copy(this.origin).sub(ka);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Wr),a=ci.dot(this.direction),c=-ci.dot(Wr),l=ci.lengthSq(),h=Math.abs(1-o*o),u,f,p,g;if(h>0)if(u=o*c-a,f=o*a-c,g=r*h,u>=0)if(f>=-g)if(f<=g){let x=1/h;u*=x,f*=x,p=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*c)+l;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),p=-u*u+f*(f+2*c)+l):f<=g?(u=0,f=Math.min(Math.max(-r,-c),r),p=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),p=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(ka).addScaledVector(Wr,f),p}intersectSphere(e,t){Vn.subVectors(e.center,this.origin);let n=Vn.dot(this.direction),s=Vn.dot(Vn)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-f.z)*u,c=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,c=(e.min.z-f.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Vn)!==null}intersectTriangle(e,t,n,s,r){Ua.subVectors(t,e),Xr.subVectors(n,e),Fa.crossVectors(Ua,Xr);let o=this.direction.dot(Fa),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ci.subVectors(this.origin,e);let c=a*this.direction.dot(Xr.crossVectors(ci,Xr));if(c<0)return null;let l=a*this.direction.dot(Ua.cross(ci));if(l<0||c+l>o)return null;let h=-a*ci.dot(Fa);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},dt=class i{constructor(e,t,n,s,r,o,a,c,l,h,u,f,p,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,h,u,f,p,g,x,m)}set(e,t,n,s,r,o,a,c,l,h,u,f,p,g,x,m){let d=this.elements;return d[0]=e,d[4]=t,d[8]=n,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=c,d[2]=l,d[6]=h,d[10]=u,d[14]=f,d[3]=p,d[7]=g,d[11]=x,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/ss.setFromMatrixColumn(e,0).length(),r=1/ss.setFromMatrixColumn(e,1).length(),o=1/ss.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,p=o*u,g=a*h,x=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=p+g*l,t[5]=f-x*l,t[9]=-a*c,t[2]=x-f*l,t[6]=g+p*l,t[10]=o*c}else if(e.order==="YXZ"){let f=c*h,p=c*u,g=l*h,x=l*u;t[0]=f+x*a,t[4]=g*a-p,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=p*a-g,t[6]=x+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*h,p=c*u,g=l*h,x=l*u;t[0]=f-x*a,t[4]=-o*u,t[8]=g+p*a,t[1]=p+g*a,t[5]=o*h,t[9]=x-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*h,p=o*u,g=a*h,x=a*u;t[0]=c*h,t[4]=g*l-p,t[8]=f*l+x,t[1]=c*u,t[5]=x*l+f,t[9]=p*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,p=o*l,g=a*c,x=a*l;t[0]=c*h,t[4]=x-f*u,t[8]=g*u+p,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=p*u+g,t[10]=f-x*u}else if(e.order==="XZY"){let f=o*c,p=o*l,g=a*c,x=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=f*u+x,t[5]=o*h,t[9]=p*u-g,t[2]=g*u-p,t[6]=a*h,t[10]=x*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(mp,e,gp)}lookAt(e,t,n){let s=this.elements;return un.subVectors(e,t),un.lengthSq()===0&&(un.z=1),un.normalize(),li.crossVectors(n,un),li.lengthSq()===0&&(Math.abs(n.z)===1?un.x+=1e-4:un.z+=1e-4,un.normalize(),li.crossVectors(n,un)),li.normalize(),Yr.crossVectors(un,li),s[0]=li.x,s[4]=Yr.x,s[8]=un.x,s[1]=li.y,s[5]=Yr.y,s[9]=un.y,s[2]=li.z,s[6]=Yr.z,s[10]=un.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],p=n[13],g=n[2],x=n[6],m=n[10],d=n[14],_=n[3],y=n[7],b=n[11],A=n[15],E=s[0],T=s[4],P=s[8],v=s[12],M=s[1],L=s[5],k=s[9],ee=s[13],I=s[2],z=s[6],B=s[10],Z=s[14],q=s[3],F=s[7],J=s[11],W=s[15];return r[0]=o*E+a*M+c*I+l*q,r[4]=o*T+a*L+c*z+l*F,r[8]=o*P+a*k+c*B+l*J,r[12]=o*v+a*ee+c*Z+l*W,r[1]=h*E+u*M+f*I+p*q,r[5]=h*T+u*L+f*z+p*F,r[9]=h*P+u*k+f*B+p*J,r[13]=h*v+u*ee+f*Z+p*W,r[2]=g*E+x*M+m*I+d*q,r[6]=g*T+x*L+m*z+d*F,r[10]=g*P+x*k+m*B+d*J,r[14]=g*v+x*ee+m*Z+d*W,r[3]=_*E+y*M+b*I+A*q,r[7]=_*T+y*L+b*z+A*F,r[11]=_*P+y*k+b*B+A*J,r[15]=_*v+y*ee+b*Z+A*W,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],f=e[10],p=e[14],g=e[3],x=e[7],m=e[11],d=e[15];return g*(+r*c*u-s*l*u-r*a*f+n*l*f+s*a*p-n*c*p)+x*(+t*c*p-t*l*f+r*o*f-s*o*p+s*l*h-r*c*h)+m*(+t*l*u-t*a*p-r*o*u+n*o*p+r*a*h-n*l*h)+d*(-s*a*h-t*c*u+t*a*f+s*o*u-n*o*f+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],f=e[10],p=e[11],g=e[12],x=e[13],m=e[14],d=e[15],_=u*m*l-x*f*l+x*c*p-a*m*p-u*c*d+a*f*d,y=g*f*l-h*m*l-g*c*p+o*m*p+h*c*d-o*f*d,b=h*x*l-g*u*l+g*a*p-o*x*p-h*a*d+o*u*d,A=g*u*c-h*x*c-g*a*f+o*x*f+h*a*m-o*u*m,E=t*_+n*y+s*b+r*A;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/E;return e[0]=_*T,e[1]=(x*f*r-u*m*r-x*s*p+n*m*p+u*s*d-n*f*d)*T,e[2]=(a*m*r-x*c*r+x*s*l-n*m*l-a*s*d+n*c*d)*T,e[3]=(u*c*r-a*f*r-u*s*l+n*f*l+a*s*p-n*c*p)*T,e[4]=y*T,e[5]=(h*m*r-g*f*r+g*s*p-t*m*p-h*s*d+t*f*d)*T,e[6]=(g*c*r-o*m*r-g*s*l+t*m*l+o*s*d-t*c*d)*T,e[7]=(o*f*r-h*c*r+h*s*l-t*f*l-o*s*p+t*c*p)*T,e[8]=b*T,e[9]=(g*u*r-h*x*r-g*n*p+t*x*p+h*n*d-t*u*d)*T,e[10]=(o*x*r-g*a*r+g*n*l-t*x*l-o*n*d+t*a*d)*T,e[11]=(h*a*r-o*u*r-h*n*l+t*u*l+o*n*p-t*a*p)*T,e[12]=A*T,e[13]=(h*x*s-g*u*s+g*n*f-t*x*f-h*n*m+t*u*m)*T,e[14]=(g*a*s-o*x*s-g*n*c+t*x*c+o*n*m-t*a*m)*T,e[15]=(o*u*s-h*a*s+h*n*c-t*u*c-o*n*f+t*a*f)*T,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,u=a+a,f=r*l,p=r*h,g=r*u,x=o*h,m=o*u,d=a*u,_=c*l,y=c*h,b=c*u,A=n.x,E=n.y,T=n.z;return s[0]=(1-(x+d))*A,s[1]=(p+b)*A,s[2]=(g-y)*A,s[3]=0,s[4]=(p-b)*E,s[5]=(1-(f+d))*E,s[6]=(m+_)*E,s[7]=0,s[8]=(g+y)*T,s[9]=(m-_)*T,s[10]=(1-(f+x))*T,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=ss.set(s[0],s[1],s[2]).length(),o=ss.set(s[4],s[5],s[6]).length(),a=ss.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],An.copy(this);let l=1/r,h=1/o,u=1/a;return An.elements[0]*=l,An.elements[1]*=l,An.elements[2]*=l,An.elements[4]*=h,An.elements[5]*=h,An.elements[6]*=h,An.elements[8]*=u,An.elements[9]*=u,An.elements[10]*=u,t.setFromRotationMatrix(An),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=Jn){let c=this.elements,l=2*r/(t-e),h=2*r/(n-s),u=(t+e)/(t-e),f=(n+s)/(n-s),p,g;if(a===Jn)p=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Ao)p=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Jn){let c=this.elements,l=1/(t-e),h=1/(n-s),u=1/(o-r),f=(t+e)*l,p=(n+s)*h,g,x;if(a===Jn)g=(o+r)*u,x=-2*u;else if(a===Ao)g=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=x,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ss=new H,An=new dt,mp=new H(0,0,0),gp=new H(1,1,1),li=new H,Yr=new H,un=new H,Ih=new dt,Lh=new Nn,Ps=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(Kt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Kt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Kt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Kt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Kt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Kt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ih.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ih,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Lh.setFromEuler(this),this.setFromQuaternion(Lh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ps.DEFAULT_ORDER="XYZ";var Io=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},xp=0,Dh=new H,rs=new Nn,Wn=new dt,qr=new H,sr=new H,yp=new H,_p=new Nn,Nh=new H(1,0,0),kh=new H(0,1,0),Uh=new H(0,0,1),bp={type:"added"},vp={type:"removed"},Pt=class i extends yi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:xp++}),this.uuid=$n(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new H,t=new Ps,n=new Nn,s=new H(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new dt},normalMatrix:{value:new at}}),this.matrix=new dt,this.matrixWorld=new dt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Io,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return rs.setFromAxisAngle(e,t),this.quaternion.multiply(rs),this}rotateOnWorldAxis(e,t){return rs.setFromAxisAngle(e,t),this.quaternion.premultiply(rs),this}rotateX(e){return this.rotateOnAxis(Nh,e)}rotateY(e){return this.rotateOnAxis(kh,e)}rotateZ(e){return this.rotateOnAxis(Uh,e)}translateOnAxis(e,t){return Dh.copy(e).applyQuaternion(this.quaternion),this.position.add(Dh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Nh,e)}translateY(e){return this.translateOnAxis(kh,e)}translateZ(e){return this.translateOnAxis(Uh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Wn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?qr.copy(e):qr.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),sr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Wn.lookAt(sr,qr,this.up):Wn.lookAt(qr,sr,this.up),this.quaternion.setFromRotationMatrix(Wn),s&&(Wn.extractRotation(s.matrixWorld),rs.setFromRotationMatrix(Wn),this.quaternion.premultiply(rs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?this:(e&&e.isObject3D&&(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(bp)),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(vp)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Wn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Wn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Wn),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sr,e,yp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sr,_p,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++){let r=t[n];(r.matrixWorldAutoUpdate===!0||e===!0)&&r.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++){let a=s[r];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),p=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Pt.DEFAULT_UP=new H(0,1,0);Pt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Pt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var En=new H,Xn=new H,Oa=new H,Yn=new H,os=new H,as=new H,Fh=new H,za=new H,Ba=new H,Ga=new H,Zr=!1,Ni=class i{constructor(e=new H,t=new H,n=new H){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),En.subVectors(e,t),s.cross(En);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){En.subVectors(s,t),Xn.subVectors(n,t),Oa.subVectors(e,t);let o=En.dot(En),a=En.dot(Xn),c=En.dot(Oa),l=Xn.dot(Xn),h=Xn.dot(Oa),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,p=(l*c-a*h)*f,g=(o*h-a*c)*f;return r.set(1-p-g,g,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Yn)===null?!1:Yn.x>=0&&Yn.y>=0&&Yn.x+Yn.y<=1}static getUV(e,t,n,s,r,o,a,c){return Zr===!1&&(Zr=!0),this.getInterpolation(e,t,n,s,r,o,a,c)}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,Yn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Yn.x),c.addScaledVector(o,Yn.y),c.addScaledVector(a,Yn.z),c)}static isFrontFacing(e,t,n,s){return En.subVectors(n,t),Xn.subVectors(e,t),En.cross(Xn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return En.subVectors(this.c,this.b),Xn.subVectors(this.a,this.b),En.cross(Xn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,n,s,r){return Zr===!1&&(Zr=!0),i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;os.subVectors(s,n),as.subVectors(r,n),za.subVectors(e,n);let c=os.dot(za),l=as.dot(za);if(c<=0&&l<=0)return t.copy(n);Ba.subVectors(e,s);let h=os.dot(Ba),u=as.dot(Ba);if(h>=0&&u<=h)return t.copy(s);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector(os,o);Ga.subVectors(e,r);let p=os.dot(Ga),g=as.dot(Ga);if(g>=0&&p<=g)return t.copy(r);let x=p*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(as,a);let m=h*g-p*u;if(m<=0&&u-h>=0&&p-g>=0)return Fh.subVectors(r,s),a=(u-h)/(u-h+(p-g)),t.copy(s).addScaledVector(Fh,a);let d=1/(m+x+f);return o=x*d,a=f*d,t.copy(n).addScaledVector(os,o).addScaledVector(as,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Uu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},hi={h:0,s:0,l:0},Kr={h:0,s:0,l:0};function Ha(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Be=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ht){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,_t.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=_t.workingColorSpace){return this.r=e,this.g=t,this.b=n,_t.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=_t.workingColorSpace){if(e=lp(e,1),t=Kt(t,0,1),n=Kt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Ha(o,r,e+1/3),this.g=Ha(o,r,e),this.b=Ha(o,r,e-1/3)}return _t.toWorkingColorSpace(this,s),this}setStyle(e,t=ht){function n(r){r!==void 0&&parseFloat(r)<1}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ht){let n=Uu[e.toLowerCase()];return n!==void 0&&this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=As(e.r),this.g=As(e.g),this.b=As(e.b),this}copyLinearToSRGB(e){return this.r=Pa(e.r),this.g=Pa(e.g),this.b=Pa(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ht){return _t.fromWorkingColorSpace(Qt.copy(this),e),Math.round(Kt(Qt.r*255,0,255))*65536+Math.round(Kt(Qt.g*255,0,255))*256+Math.round(Kt(Qt.b*255,0,255))}getHexString(e=ht){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=_t.workingColorSpace){_t.fromWorkingColorSpace(Qt.copy(this),t);let n=Qt.r,s=Qt.g,r=Qt.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=_t.workingColorSpace){return _t.fromWorkingColorSpace(Qt.copy(this),t),e.r=Qt.r,e.g=Qt.g,e.b=Qt.b,e}getStyle(e=ht){_t.fromWorkingColorSpace(Qt.copy(this),e);let t=Qt.r,n=Qt.g,s=Qt.b;return e!==ht?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(hi),this.setHSL(hi.h+e,hi.s+t,hi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(hi),e.getHSL(Kr);let n=Ca(hi.h,Kr.h,t),s=Ca(hi.s,Kr.s,t),r=Ca(hi.l,Kr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Qt=new Be;Be.NAMES=Uu;var Mp=0,ti=class extends yi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Mp++}),this.uuid=$n(),this.name="",this.type="Material",this.blending=ws,this.side=gi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=nc,this.blendDst=ic,this.blendEquation=Di,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Be(0,0,0),this.blendAlpha=0,this.depthFunc=_o,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=wh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Qi,this.stencilZFail=Qi,this.stencilZPass=Qi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0)continue;let s=this[t];s!==void 0&&(s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ws&&(n.blending=this.blending),this.side!==gi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==nc&&(n.blendSrc=this.blendSrc),this.blendDst!==ic&&(n.blendDst=this.blendDst),this.blendEquation!==Di&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==_o&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==wh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Qi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Qi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Qi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ut=class extends ti{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Su,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Ot=new H,Jr=new Ae,it=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ac,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=fi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Jr.fromBufferAttribute(this,t),Jr.applyMatrix3(e),this.setXY(t,Jr.x,Jr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyMatrix3(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyMatrix4(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyNormalMatrix(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.transformDirection(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Kn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Mt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Kn(t,this.array)),t}setX(e,t){return this.normalized&&(t=Mt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Kn(t,this.array)),t}setY(e,t){return this.normalized&&(t=Mt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Kn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Mt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Kn(t,this.array)),t}setW(e,t){return this.normalized&&(t=Mt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array),s=Mt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array),s=Mt(s,this.array),r=Mt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ac&&(e.usage=this.usage),e}};var Lo=class extends it{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Do=class extends it{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var gt=class extends it{constructor(e,t,n){super(new Float32Array(e),t,n)}};var Sp=0,yn=new dt,Va=new Pt,cs=new H,fn=new ei,rr=new ei,Xt=new H,pt=class i extends yi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Sp++}),this.uuid=$n(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ku(e)?Do:Lo)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new at().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return yn.makeRotationFromQuaternion(e),this.applyMatrix4(yn),this}rotateX(e){return yn.makeRotationX(e),this.applyMatrix4(yn),this}rotateY(e){return yn.makeRotationY(e),this.applyMatrix4(yn),this}rotateZ(e){return yn.makeRotationZ(e),this.applyMatrix4(yn),this}translate(e,t,n){return yn.makeTranslation(e,t,n),this.applyMatrix4(yn),this}scale(e,t,n){return yn.makeScale(e,t,n),this.applyMatrix4(yn),this}lookAt(e){return Va.lookAt(e),Va.updateMatrix(),this.applyMatrix4(Va.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(cs).negate(),this.translate(cs.x,cs.y,cs.z),this}setFromPoints(e){let t=[];for(let n=0,s=e.length;n<s;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new gt(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ei);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];fn.setFromBufferAttribute(r),this.morphTargetsRelative?(Xt.addVectors(this.boundingBox.min,fn.min),this.boundingBox.expandByPoint(Xt),Xt.addVectors(this.boundingBox.max,fn.max),this.boundingBox.expandByPoint(Xt)):(this.boundingBox.expandByPoint(fn.min),this.boundingBox.expandByPoint(fn.max))}}else this.boundingBox.makeEmpty();isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _i);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){this.boundingSphere.set(new H,1/0);return}if(e){let n=this.boundingSphere.center;if(fn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];rr.setFromBufferAttribute(a),this.morphTargetsRelative?(Xt.addVectors(fn.min,rr.min),fn.expandByPoint(Xt),Xt.addVectors(fn.max,rr.max),fn.expandByPoint(Xt)):(fn.expandByPoint(rr.min),fn.expandByPoint(rr.max))}fn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Xt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Xt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Xt.fromBufferAttribute(a,l),c&&(cs.fromBufferAttribute(e,l),Xt.add(cs)),s=Math.max(s,n.distanceToSquared(Xt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return;let n=e.array,s=t.position.array,r=t.normal.array,o=t.uv.array,a=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new it(new Float32Array(4*a),4));let c=this.getAttribute("tangent").array,l=[],h=[];for(let M=0;M<a;M++)l[M]=new H,h[M]=new H;let u=new H,f=new H,p=new H,g=new Ae,x=new Ae,m=new Ae,d=new H,_=new H;function y(M,L,k){u.fromArray(s,M*3),f.fromArray(s,L*3),p.fromArray(s,k*3),g.fromArray(o,M*2),x.fromArray(o,L*2),m.fromArray(o,k*2),f.sub(u),p.sub(u),x.sub(g),m.sub(g);let ee=1/(x.x*m.y-m.x*x.y);isFinite(ee)&&(d.copy(f).multiplyScalar(m.y).addScaledVector(p,-x.y).multiplyScalar(ee),_.copy(p).multiplyScalar(x.x).addScaledVector(f,-m.x).multiplyScalar(ee),l[M].add(d),l[L].add(d),l[k].add(d),h[M].add(_),h[L].add(_),h[k].add(_))}let b=this.groups;b.length===0&&(b=[{start:0,count:n.length}]);for(let M=0,L=b.length;M<L;++M){let k=b[M],ee=k.start,I=k.count;for(let z=ee,B=ee+I;z<B;z+=3)y(n[z+0],n[z+1],n[z+2])}let A=new H,E=new H,T=new H,P=new H;function v(M){T.fromArray(r,M*3),P.copy(T);let L=l[M];A.copy(L),A.sub(T.multiplyScalar(T.dot(L))).normalize(),E.crossVectors(P,L);let ee=E.dot(h[M])<0?-1:1;c[M*4]=A.x,c[M*4+1]=A.y,c[M*4+2]=A.z,c[M*4+3]=ee}for(let M=0,L=b.length;M<L;++M){let k=b[M],ee=k.start,I=k.count;for(let z=ee,B=ee+I;z<B;z+=3)v(n[z+0]),v(n[z+1]),v(n[z+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new it(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let s=new H,r=new H,o=new H,a=new H,c=new H,l=new H,h=new H,u=new H;if(e)for(let f=0,p=e.count;f<p;f+=3){let g=e.getX(f+0),x=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,p=t.count;f<p;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Xt.fromBufferAttribute(e,t),Xt.normalize(),e.setXYZ(t,Xt.x,Xt.y,Xt.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h),p=0,g=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?p=c[x]*a.data.stride+a.offset:p=c[x]*h;for(let d=0;d<h;d++)f[g++]=l[p++]}return new it(f,h,u)}if(this.index===null)return this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let f=l[h],p=e(f,n);c.push(p)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let p=l[u];h.push(p.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,p=u.length;f<p;f++)h.push(u[f].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Oh=new dt,Pi=new Po,$r=new _i,zh=new H,ls=new H,hs=new H,us=new H,Wa=new H,jr=new H,Qr=new Ae,eo=new Ae,to=new Ae,Bh=new H,Gh=new H,Hh=new H,no=new H,io=new H,Xe=class extends Pt{constructor(e=new pt,t=new ut){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){jr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(Wa.fromBufferAttribute(u,e),o?jr.addScaledVector(Wa,h):jr.addScaledVector(Wa.sub(t),h))}t.add(jr)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),$r.copy(n.boundingSphere),$r.applyMatrix4(r),Pi.copy(e.ray).recast(e.near),!($r.containsPoint(Pi.origin)===!1&&(Pi.intersectSphere($r,zh)===null||Pi.origin.distanceToSquared(zh)>(e.far-e.near)**2))&&(Oh.copy(r).invert(),Pi.copy(e.ray).applyMatrix4(Oh),!(n.boundingBox!==null&&Pi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Pi)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],d=o[m.materialIndex],_=Math.max(m.start,p.start),y=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let b=_,A=y;b<A;b+=3){let E=a.getX(b),T=a.getX(b+1),P=a.getX(b+2);s=so(this,d,e,n,l,h,u,E,T,P),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),x=Math.min(a.count,p.start+p.count);for(let m=g,d=x;m<d;m+=3){let _=a.getX(m),y=a.getX(m+1),b=a.getX(m+2);s=so(this,o,e,n,l,h,u,_,y,b),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],d=o[m.materialIndex],_=Math.max(m.start,p.start),y=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let b=_,A=y;b<A;b+=3){let E=b,T=b+1,P=b+2;s=so(this,d,e,n,l,h,u,E,T,P),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),x=Math.min(c.count,p.start+p.count);for(let m=g,d=x;m<d;m+=3){let _=m,y=m+1,b=m+2;s=so(this,o,e,n,l,h,u,_,y,b),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function wp(i,e,t,n,s,r,o,a){let c;if(e.side===en?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===gi,a),c===null)return null;io.copy(a),io.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(io);return l<t.near||l>t.far?null:{distance:l,point:io.clone(),object:i}}function so(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,ls),i.getVertexPosition(c,hs),i.getVertexPosition(l,us);let h=wp(i,e,t,n,ls,hs,us,no);if(h){s&&(Qr.fromBufferAttribute(s,a),eo.fromBufferAttribute(s,c),to.fromBufferAttribute(s,l),h.uv=Ni.getInterpolation(no,ls,hs,us,Qr,eo,to,new Ae)),r&&(Qr.fromBufferAttribute(r,a),eo.fromBufferAttribute(r,c),to.fromBufferAttribute(r,l),h.uv1=Ni.getInterpolation(no,ls,hs,us,Qr,eo,to,new Ae),h.uv2=h.uv1),o&&(Bh.fromBufferAttribute(o,a),Gh.fromBufferAttribute(o,c),Hh.fromBufferAttribute(o,l),h.normal=Ni.getInterpolation(no,ls,hs,us,Bh,Gh,Hh,new H),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:c,c:l,normal:new H,materialIndex:0};Ni.getNormal(ls,hs,us,u.normal),h.face=u}return h}var We=class i extends pt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],f=0,p=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new gt(l,3)),this.setAttribute("normal",new gt(h,3)),this.setAttribute("uv",new gt(u,2));function g(x,m,d,_,y,b,A,E,T,P,v){let M=b/T,L=A/P,k=b/2,ee=A/2,I=E/2,z=T+1,B=P+1,Z=0,q=0,F=new H;for(let J=0;J<B;J++){let W=J*L-ee;for(let j=0;j<z;j++){let K=j*M-k;F[x]=K*_,F[m]=W*y,F[d]=I,l.push(F.x,F.y,F.z),F[x]=0,F[m]=0,F[d]=E>0?1:-1,h.push(F.x,F.y,F.z),u.push(j/T),u.push(1-J/P),Z+=1}}for(let J=0;J<P;J++)for(let W=0;W<T;W++){let j=f+W+z*J,K=f+W+z*(J+1),X=f+(W+1)+z*(J+1),de=f+(W+1)+z*J;c.push(j,K,de),c.push(K,X,de),q+=6}a.addGroup(p,q,v),p+=q,f+=Z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Is(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?e[t][n]=null:e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function sn(i){let e={};for(let t=0;t<i.length;t++){let n=Is(i[t]);for(let s in n)e[s]=n[s]}return e}function Ap(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Fu(i){return i.getRenderTarget()===null?i.outputColorSpace:_t.workingColorSpace}var Ep={clone:Is,merge:sn},Tp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Cp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ni=class extends ti{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Tp,this.fragmentShader=Cp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Is(e.uniforms),this.uniformsGroups=Ap(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},No=class extends Pt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new dt,this.projectionMatrix=new dt,this.projectionMatrixInverse=new dt,this.coordinateSystem=Jn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Jt=class extends No{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=lc*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ta*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return lc*2*Math.atan(Math.tan(Ta*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ta*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},fs=-90,ds=1,dc=class extends Pt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Jt(fs,ds,e,t);s.layers=this.layers,this.add(s);let r=new Jt(fs,ds,e,t);r.layers=this.layers,this.add(r);let o=new Jt(fs,ds,e,t);o.layers=this.layers,this.add(o);let a=new Jt(fs,ds,e,t);a.layers=this.layers,this.add(a);let c=new Jt(fs,ds,e,t);c.layers=this.layers,this.add(c);let l=new Jt(fs,ds,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===Jn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Ao)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,f,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},ko=class extends vn{constructor(e,t,n,s,r,o,a,c,l,h){e=e!==void 0?e:[],t=t!==void 0?t:Ts,super(e,t,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},pc=class extends Qn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];t.encoding!==void 0&&(ur("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===Fi?ht:bn),this.texture=new ko(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:_n}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new We(5,5,5),r=new ni({name:"CubemapFromEquirect",uniforms:Is(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:en,blending:di});r.uniforms.tEquirect.value=t;let o=new Xe(s,r),a=t.minFilter;return t.minFilter===gr&&(t.minFilter=_n),new dc(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Xa=new H,Rp=new H,Pp=new at,Zn=class{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Xa.subVectors(n,t).cross(Rp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Xa),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Pp.getNormalMatrix(e),s=this.coplanarPoint(Xa).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ii=new _i,ro=new H,yr=class{constructor(e=new Zn,t=new Zn,n=new Zn,s=new Zn,r=new Zn,o=new Zn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Jn){let n=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],u=s[6],f=s[7],p=s[8],g=s[9],x=s[10],m=s[11],d=s[12],_=s[13],y=s[14],b=s[15];if(n[0].setComponents(c-r,f-l,m-p,b-d).normalize(),n[1].setComponents(c+r,f+l,m+p,b+d).normalize(),n[2].setComponents(c+o,f+h,m+g,b+_).normalize(),n[3].setComponents(c-o,f-h,m-g,b-_).normalize(),n[4].setComponents(c-a,f-u,m-x,b-y).normalize(),t===Jn)n[5].setComponents(c+a,f+u,m+x,b+y).normalize();else if(t===Ao)n[5].setComponents(a,u,x,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ii.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ii.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ii)}intersectsSprite(e){return Ii.center.set(0,0,0),Ii.radius=.7071067811865476,Ii.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ii)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(ro.x=s.normal.x>0?e.max.x:e.min.x,ro.y=s.normal.y>0?e.max.y:e.min.y,ro.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ro)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Ou(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Ip(i,e){let t=e.isWebGL2,n=new WeakMap;function s(l,h){let u=l.array,f=l.usage,p=u.byteLength,g=i.createBuffer();i.bindBuffer(h,g),i.bufferData(h,u,f),l.onUploadCallback();let x;if(u instanceof Float32Array)x=i.FLOAT;else if(u instanceof Uint16Array)if(l.isFloat16BufferAttribute)if(t)x=i.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else x=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)x=i.SHORT;else if(u instanceof Uint32Array)x=i.UNSIGNED_INT;else if(u instanceof Int32Array)x=i.INT;else if(u instanceof Int8Array)x=i.BYTE;else if(u instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:g,type:x,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:p}}function r(l,h,u){let f=h.array,p=h._updateRange,g=h.updateRanges;if(i.bindBuffer(u,l),p.count===-1&&g.length===0&&i.bufferSubData(u,0,f),g.length!==0){for(let x=0,m=g.length;x<m;x++){let d=g[x];t?i.bufferSubData(u,d.start*f.BYTES_PER_ELEMENT,f,d.start,d.count):i.bufferSubData(u,d.start*f.BYTES_PER_ELEMENT,f.subarray(d.start,d.start+d.count))}h.clearUpdateRanges()}p.count!==-1&&(t?i.bufferSubData(u,p.offset*f.BYTES_PER_ELEMENT,f,p.offset,p.count):i.bufferSubData(u,p.offset*f.BYTES_PER_ELEMENT,f.subarray(p.offset,p.offset+p.count)),p.count=-1),h.onUploadCallback()}function o(l){return l.isInterleavedBufferAttribute&&(l=l.data),n.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=n.get(l);h&&(i.deleteBuffer(h.buffer),n.delete(l))}function c(l,h){if(l.isGLBufferAttribute){let f=n.get(l);(!f||f.version<l.version)&&n.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}l.isInterleavedBufferAttribute&&(l=l.data);let u=n.get(l);if(u===void 0)n.set(l,s(l,h));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(u.buffer,l,h),u.version=l.version}}return{get:o,remove:a,update:c}}var Ft=class i extends pt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=e/a,f=t/c,p=[],g=[],x=[],m=[];for(let d=0;d<h;d++){let _=d*f-o;for(let y=0;y<l;y++){let b=y*u-r;g.push(b,-_,0),x.push(0,0,1),m.push(y/a),m.push(1-d/c)}}for(let d=0;d<c;d++)for(let _=0;_<a;_++){let y=_+l*d,b=_+l*(d+1),A=_+1+l*(d+1),E=_+1+l*d;p.push(y,b,E),p.push(b,A,E)}this.setIndex(p),this.setAttribute("position",new gt(g,3)),this.setAttribute("normal",new gt(x,3)),this.setAttribute("uv",new gt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Lp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Dp=`#ifdef USE_ALPHAHASH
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
#endif`,Np=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,kp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Up=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,Fp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Op=`#ifdef USE_AOMAP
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
#endif`,zp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Bp=`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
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
#endif`,Gp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,Hp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Vp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Wp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Xp=`#ifdef USE_IRIDESCENCE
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
#endif`,Yp=`#ifdef USE_BUMPMAP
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
#endif`,qp=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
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
#endif`,Zp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Kp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Jp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,$p=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,jp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Qp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,e0=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,t0=`#define PI 3.141592653589793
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
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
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
} // validated`,n0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,i0=`vec3 transformedNormal = objectNormal;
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
#endif`,s0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,r0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,o0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,a0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,c0="gl_FragColor = linearToOutputTexel( gl_FragColor );",l0=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,h0=`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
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
#endif`,u0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,f0=`#ifdef USE_ENVMAP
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
#endif`,d0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,p0=`#ifdef USE_ENVMAP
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
#endif`,m0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,g0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,x0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,y0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,_0=`#ifdef USE_GRADIENTMAP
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
}`,b0=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,v0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,M0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,S0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,w0=`uniform bool receiveShadow;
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
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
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
#endif`,A0=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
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
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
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
#endif`,E0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,T0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,C0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,R0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,P0=`PhysicalMaterial material;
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
#endif`,I0=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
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
}`,L0=`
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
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
#endif`,D0=`#if defined( RE_IndirectDiffuse )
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
#endif`,N0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,k0=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,U0=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,F0=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,O0=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,z0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,B0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,G0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,H0=`#if defined( USE_POINTS_UV )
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
#endif`,V0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,W0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,X0=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Y0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,q0=`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,Z0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,K0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,J0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,$0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,j0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Q0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,em=`#ifdef USE_NORMALMAP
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
#endif`,tm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,nm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,im=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,sm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,rm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,om=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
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
}`,am=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,cm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,lm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,hm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,um=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,fm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,dm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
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
		return shadow;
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
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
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
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,pm=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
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
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,mm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,gm=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,xm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ym=`#ifdef USE_SKINNING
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
#endif`,_m=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,bm=`#ifdef USE_SKINNING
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
#endif`,vm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Mm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Sm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,wm=`#ifndef saturate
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
vec3 OptimizedCineonToneMapping( vec3 color ) {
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
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color *= toneMappingExposure;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	return color;
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Am=`#ifdef USE_TRANSMISSION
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
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Em=`#ifdef USE_TRANSMISSION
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
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Tm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Im=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Lm=`uniform sampler2D t2D;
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
}`,Dm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Nm=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,km=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Um=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fm=`#include <common>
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
}`,Om=`#if DEPTH_PACKING == 3200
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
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
	#endif
}`,zm=`#define DISTANCE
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
}`,Bm=`#define DISTANCE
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Gm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Hm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vm=`uniform float scale;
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
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Wm=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Xm=`#include <common>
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
}`,Ym=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,qm=`#define LAMBERT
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
}`,Zm=`#define LAMBERT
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Km=`#define MATCAP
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
}`,Jm=`#define MATCAP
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,$m=`#define NORMAL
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
}`,jm=`#define NORMAL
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
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Qm=`#define PHONG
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
}`,eg=`#define PHONG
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,tg=`#define STANDARD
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
}`,ng=`#define STANDARD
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,ig=`#define TOON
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
}`,sg=`#define TOON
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,rg=`uniform float size;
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
}`,og=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,ag=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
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
}`,cg=`uniform vec3 color;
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
}`,lg=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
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
}`,hg=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,ot={alphahash_fragment:Lp,alphahash_pars_fragment:Dp,alphamap_fragment:Np,alphamap_pars_fragment:kp,alphatest_fragment:Up,alphatest_pars_fragment:Fp,aomap_fragment:Op,aomap_pars_fragment:zp,batching_pars_vertex:Bp,batching_vertex:Gp,begin_vertex:Hp,beginnormal_vertex:Vp,bsdfs:Wp,iridescence_fragment:Xp,bumpmap_pars_fragment:Yp,clipping_planes_fragment:qp,clipping_planes_pars_fragment:Zp,clipping_planes_pars_vertex:Kp,clipping_planes_vertex:Jp,color_fragment:$p,color_pars_fragment:jp,color_pars_vertex:Qp,color_vertex:e0,common:t0,cube_uv_reflection_fragment:n0,defaultnormal_vertex:i0,displacementmap_pars_vertex:s0,displacementmap_vertex:r0,emissivemap_fragment:o0,emissivemap_pars_fragment:a0,colorspace_fragment:c0,colorspace_pars_fragment:l0,envmap_fragment:h0,envmap_common_pars_fragment:u0,envmap_pars_fragment:f0,envmap_pars_vertex:d0,envmap_physical_pars_fragment:A0,envmap_vertex:p0,fog_vertex:m0,fog_pars_vertex:g0,fog_fragment:x0,fog_pars_fragment:y0,gradientmap_pars_fragment:_0,lightmap_fragment:b0,lightmap_pars_fragment:v0,lights_lambert_fragment:M0,lights_lambert_pars_fragment:S0,lights_pars_begin:w0,lights_toon_fragment:E0,lights_toon_pars_fragment:T0,lights_phong_fragment:C0,lights_phong_pars_fragment:R0,lights_physical_fragment:P0,lights_physical_pars_fragment:I0,lights_fragment_begin:L0,lights_fragment_maps:D0,lights_fragment_end:N0,logdepthbuf_fragment:k0,logdepthbuf_pars_fragment:U0,logdepthbuf_pars_vertex:F0,logdepthbuf_vertex:O0,map_fragment:z0,map_pars_fragment:B0,map_particle_fragment:G0,map_particle_pars_fragment:H0,metalnessmap_fragment:V0,metalnessmap_pars_fragment:W0,morphcolor_vertex:X0,morphnormal_vertex:Y0,morphtarget_pars_vertex:q0,morphtarget_vertex:Z0,normal_fragment_begin:K0,normal_fragment_maps:J0,normal_pars_fragment:$0,normal_pars_vertex:j0,normal_vertex:Q0,normalmap_pars_fragment:em,clearcoat_normal_fragment_begin:tm,clearcoat_normal_fragment_maps:nm,clearcoat_pars_fragment:im,iridescence_pars_fragment:sm,opaque_fragment:rm,packing:om,premultiplied_alpha_fragment:am,project_vertex:cm,dithering_fragment:lm,dithering_pars_fragment:hm,roughnessmap_fragment:um,roughnessmap_pars_fragment:fm,shadowmap_pars_fragment:dm,shadowmap_pars_vertex:pm,shadowmap_vertex:mm,shadowmask_pars_fragment:gm,skinbase_vertex:xm,skinning_pars_vertex:ym,skinning_vertex:_m,skinnormal_vertex:bm,specularmap_fragment:vm,specularmap_pars_fragment:Mm,tonemapping_fragment:Sm,tonemapping_pars_fragment:wm,transmission_fragment:Am,transmission_pars_fragment:Em,uv_pars_fragment:Tm,uv_pars_vertex:Cm,uv_vertex:Rm,worldpos_vertex:Pm,background_vert:Im,background_frag:Lm,backgroundCube_vert:Dm,backgroundCube_frag:Nm,cube_vert:km,cube_frag:Um,depth_vert:Fm,depth_frag:Om,distanceRGBA_vert:zm,distanceRGBA_frag:Bm,equirect_vert:Gm,equirect_frag:Hm,linedashed_vert:Vm,linedashed_frag:Wm,meshbasic_vert:Xm,meshbasic_frag:Ym,meshlambert_vert:qm,meshlambert_frag:Zm,meshmatcap_vert:Km,meshmatcap_frag:Jm,meshnormal_vert:$m,meshnormal_frag:jm,meshphong_vert:Qm,meshphong_frag:eg,meshphysical_vert:tg,meshphysical_frag:ng,meshtoon_vert:ig,meshtoon_frag:sg,points_vert:rg,points_frag:og,shadow_vert:ag,shadow_frag:cg,sprite_vert:lg,sprite_frag:hg},Pe={common:{diffuse:{value:new Be(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new at}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new at}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new at}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new at},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new at},normalScale:{value:new Ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new at},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new at}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new at}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new at}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Be(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Be(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0},uvTransform:{value:new at}},sprite:{diffuse:{value:new Be(16777215)},opacity:{value:1},center:{value:new Ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}}},Dn={basic:{uniforms:sn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.fog]),vertexShader:ot.meshbasic_vert,fragmentShader:ot.meshbasic_frag},lambert:{uniforms:sn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new Be(0)}}]),vertexShader:ot.meshlambert_vert,fragmentShader:ot.meshlambert_frag},phong:{uniforms:sn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new Be(0)},specular:{value:new Be(1118481)},shininess:{value:30}}]),vertexShader:ot.meshphong_vert,fragmentShader:ot.meshphong_frag},standard:{uniforms:sn([Pe.common,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.roughnessmap,Pe.metalnessmap,Pe.fog,Pe.lights,{emissive:{value:new Be(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag},toon:{uniforms:sn([Pe.common,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.gradientmap,Pe.fog,Pe.lights,{emissive:{value:new Be(0)}}]),vertexShader:ot.meshtoon_vert,fragmentShader:ot.meshtoon_frag},matcap:{uniforms:sn([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,{matcap:{value:null}}]),vertexShader:ot.meshmatcap_vert,fragmentShader:ot.meshmatcap_frag},points:{uniforms:sn([Pe.points,Pe.fog]),vertexShader:ot.points_vert,fragmentShader:ot.points_frag},dashed:{uniforms:sn([Pe.common,Pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ot.linedashed_vert,fragmentShader:ot.linedashed_frag},depth:{uniforms:sn([Pe.common,Pe.displacementmap]),vertexShader:ot.depth_vert,fragmentShader:ot.depth_frag},normal:{uniforms:sn([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,{opacity:{value:1}}]),vertexShader:ot.meshnormal_vert,fragmentShader:ot.meshnormal_frag},sprite:{uniforms:sn([Pe.sprite,Pe.fog]),vertexShader:ot.sprite_vert,fragmentShader:ot.sprite_frag},background:{uniforms:{uvTransform:{value:new at},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ot.background_vert,fragmentShader:ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:ot.backgroundCube_vert,fragmentShader:ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ot.cube_vert,fragmentShader:ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ot.equirect_vert,fragmentShader:ot.equirect_frag},distanceRGBA:{uniforms:sn([Pe.common,Pe.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ot.distanceRGBA_vert,fragmentShader:ot.distanceRGBA_frag},shadow:{uniforms:sn([Pe.lights,Pe.fog,{color:{value:new Be(0)},opacity:{value:1}}]),vertexShader:ot.shadow_vert,fragmentShader:ot.shadow_frag}};Dn.physical={uniforms:sn([Dn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new at},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new at},clearcoatNormalScale:{value:new Ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new at},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new at},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new at},sheen:{value:0},sheenColor:{value:new Be(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new at},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new at},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new at},transmissionSamplerSize:{value:new Ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new at},attenuationDistance:{value:0},attenuationColor:{value:new Be(0)},specularColor:{value:new Be(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new at},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new at},anisotropyVector:{value:new Ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new at}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag};var oo={r:0,b:0,g:0};function ug(i,e,t,n,s,r,o){let a=new Be(0),c=r===!0?0:1,l,h,u=null,f=0,p=null;function g(m,d){let _=!1,y=d.isScene===!0?d.background:null;y&&y.isTexture&&(y=(d.backgroundBlurriness>0?t:e).get(y)),y===null?x(a,c):y&&y.isColor&&(x(y,1),_=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,o):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil),y&&(y.isCubeTexture||y.mapping===$o)?(h===void 0&&(h=new Xe(new We(1,1,1),new ni({name:"BackgroundCubeMaterial",uniforms:Is(Dn.backgroundCube.uniforms),vertexShader:Dn.backgroundCube.vertexShader,fragmentShader:Dn.backgroundCube.fragmentShader,side:en,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,E,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=d.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=d.backgroundIntensity,h.material.toneMapped=_t.getTransfer(y.colorSpace)!==wt,(u!==y||f!==y.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,u=y,f=y.version,p=i.toneMapping),h.layers.enableAll(),m.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new Xe(new Ft(2,2),new ni({name:"BackgroundMaterial",uniforms:Is(Dn.background.uniforms),vertexShader:Dn.background.vertexShader,fragmentShader:Dn.background.fragmentShader,side:gi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=d.backgroundIntensity,l.material.toneMapped=_t.getTransfer(y.colorSpace)!==wt,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||f!==y.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,u=y,f=y.version,p=i.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null))}function x(m,d){m.getRGB(oo,Fu(i)),n.buffers.color.setClear(oo.r,oo.g,oo.b,d,o)}return{getClearColor:function(){return a},setClearColor:function(m,d=1){a.set(m),c=d,x(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(m){c=m,x(a,c)},render:g}}function fg(i,e,t,n){let s=i.getParameter(i.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:e.get("OES_vertex_array_object"),o=n.isWebGL2||r!==null,a={},c=m(null),l=c,h=!1;function u(I,z,B,Z,q){let F=!1;if(o){let J=x(Z,B,z);l!==J&&(l=J,p(l.object)),F=d(I,Z,B,q),F&&_(I,Z,B,q)}else{let J=z.wireframe===!0;(l.geometry!==Z.id||l.program!==B.id||l.wireframe!==J)&&(l.geometry=Z.id,l.program=B.id,l.wireframe=J,F=!0)}q!==null&&t.update(q,i.ELEMENT_ARRAY_BUFFER),(F||h)&&(h=!1,P(I,z,B,Z),q!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(q).buffer))}function f(){return n.isWebGL2?i.createVertexArray():r.createVertexArrayOES()}function p(I){return n.isWebGL2?i.bindVertexArray(I):r.bindVertexArrayOES(I)}function g(I){return n.isWebGL2?i.deleteVertexArray(I):r.deleteVertexArrayOES(I)}function x(I,z,B){let Z=B.wireframe===!0,q=a[I.id];q===void 0&&(q={},a[I.id]=q);let F=q[z.id];F===void 0&&(F={},q[z.id]=F);let J=F[Z];return J===void 0&&(J=m(f()),F[Z]=J),J}function m(I){let z=[],B=[],Z=[];for(let q=0;q<s;q++)z[q]=0,B[q]=0,Z[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:B,attributeDivisors:Z,object:I,attributes:{},index:null}}function d(I,z,B,Z){let q=l.attributes,F=z.attributes,J=0,W=B.getAttributes();for(let j in W)if(W[j].location>=0){let X=q[j],de=F[j];if(de===void 0&&(j==="instanceMatrix"&&I.instanceMatrix&&(de=I.instanceMatrix),j==="instanceColor"&&I.instanceColor&&(de=I.instanceColor)),X===void 0||X.attribute!==de||de&&X.data!==de.data)return!0;J++}return l.attributesNum!==J||l.index!==Z}function _(I,z,B,Z){let q={},F=z.attributes,J=0,W=B.getAttributes();for(let j in W)if(W[j].location>=0){let X=F[j];X===void 0&&(j==="instanceMatrix"&&I.instanceMatrix&&(X=I.instanceMatrix),j==="instanceColor"&&I.instanceColor&&(X=I.instanceColor));let de={};de.attribute=X,X&&X.data&&(de.data=X.data),q[j]=de,J++}l.attributes=q,l.attributesNum=J,l.index=Z}function y(){let I=l.newAttributes;for(let z=0,B=I.length;z<B;z++)I[z]=0}function b(I){A(I,0)}function A(I,z){let B=l.newAttributes,Z=l.enabledAttributes,q=l.attributeDivisors;B[I]=1,Z[I]===0&&(i.enableVertexAttribArray(I),Z[I]=1),q[I]!==z&&((n.isWebGL2?i:e.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](I,z),q[I]=z)}function E(){let I=l.newAttributes,z=l.enabledAttributes;for(let B=0,Z=z.length;B<Z;B++)z[B]!==I[B]&&(i.disableVertexAttribArray(B),z[B]=0)}function T(I,z,B,Z,q,F,J){J===!0?i.vertexAttribIPointer(I,z,B,q,F):i.vertexAttribPointer(I,z,B,Z,q,F)}function P(I,z,B,Z){if(n.isWebGL2===!1&&(I.isInstancedMesh||Z.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;y();let q=Z.attributes,F=B.getAttributes(),J=z.defaultAttributeValues;for(let W in F){let j=F[W];if(j.location>=0){let K=q[W];if(K===void 0&&(W==="instanceMatrix"&&I.instanceMatrix&&(K=I.instanceMatrix),W==="instanceColor"&&I.instanceColor&&(K=I.instanceColor)),K!==void 0){let X=K.normalized,de=K.itemSize,ye=t.get(K);if(ye===void 0)continue;let oe=ye.buffer,be=ye.type,Ce=ye.bytesPerElement,ke=n.isWebGL2===!0&&(be===i.INT||be===i.UNSIGNED_INT||K.gpuType===Au);if(K.isInterleavedBufferAttribute){let Ge=K.data,D=Ge.stride,fe=K.offset;if(Ge.isInstancedInterleavedBuffer){for(let se=0;se<j.locationSize;se++)A(j.location+se,Ge.meshPerAttribute);I.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=Ge.meshPerAttribute*Ge.count)}else for(let se=0;se<j.locationSize;se++)b(j.location+se);i.bindBuffer(i.ARRAY_BUFFER,oe);for(let se=0;se<j.locationSize;se++)T(j.location+se,de/j.locationSize,be,X,D*Ce,(fe+de/j.locationSize*se)*Ce,ke)}else{if(K.isInstancedBufferAttribute){for(let Ge=0;Ge<j.locationSize;Ge++)A(j.location+Ge,K.meshPerAttribute);I.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let Ge=0;Ge<j.locationSize;Ge++)b(j.location+Ge);i.bindBuffer(i.ARRAY_BUFFER,oe);for(let Ge=0;Ge<j.locationSize;Ge++)T(j.location+Ge,de/j.locationSize,be,X,de*Ce,de/j.locationSize*Ge*Ce,ke)}}else if(J!==void 0){let X=J[W];if(X!==void 0)switch(X.length){case 2:i.vertexAttrib2fv(j.location,X);break;case 3:i.vertexAttrib3fv(j.location,X);break;case 4:i.vertexAttrib4fv(j.location,X);break;default:i.vertexAttrib1fv(j.location,X)}}}}E()}function v(){k();for(let I in a){let z=a[I];for(let B in z){let Z=z[B];for(let q in Z)g(Z[q].object),delete Z[q];delete z[B]}delete a[I]}}function M(I){if(a[I.id]===void 0)return;let z=a[I.id];for(let B in z){let Z=z[B];for(let q in Z)g(Z[q].object),delete Z[q];delete z[B]}delete a[I.id]}function L(I){for(let z in a){let B=a[z];if(B[I.id]===void 0)continue;let Z=B[I.id];for(let q in Z)g(Z[q].object),delete Z[q];delete B[I.id]}}function k(){ee(),h=!0,l!==c&&(l=c,p(l.object))}function ee(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:u,reset:k,resetDefaultState:ee,dispose:v,releaseStatesOfGeometry:M,releaseStatesOfProgram:L,initAttributes:y,enableAttribute:b,disableUnusedAttributes:E}}function dg(i,e,t,n){let s=n.isWebGL2,r;function o(h){r=h}function a(h,u){i.drawArrays(r,h,u),t.update(u,r,1)}function c(h,u,f){if(f===0)return;let p,g;if(s)p=i,g="drawArraysInstanced";else if(p=e.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",p===null)return;p[g](r,h,u,f),t.update(u,r,f)}function l(h,u,f){if(f===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<f;g++)this.render(h[g],u[g]);else{p.multiDrawArraysWEBGL(r,h,0,u,0,f);let g=0;for(let x=0;x<f;x++)g+=u[x];t.update(g,r,1)}}this.setMode=o,this.render=a,this.renderInstances=c,this.renderMultiDraw=l}function pg(i,e,t){let n;function s(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let T=e.get("EXT_texture_filter_anisotropic");n=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=typeof WebGL2RenderingContext<"u"&&i.constructor.name==="WebGL2RenderingContext",a=t.precision!==void 0?t.precision:"highp",c=r(a);c!==a&&(a=c);let l=o||e.has("WEBGL_draw_buffers"),h=t.logarithmicDepthBuffer===!0,u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),f=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),m=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),d=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),y=f>0,b=o||e.has("OES_texture_float"),A=y&&b,E=o?i.getParameter(i.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:l,getMaxAnisotropy:s,getMaxPrecision:r,precision:a,logarithmicDepthBuffer:h,maxTextures:u,maxVertexTextures:f,maxTextureSize:p,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:m,maxVaryings:d,maxFragmentUniforms:_,vertexTextures:y,floatFragmentTextures:b,floatVertexTextures:A,maxSamples:E}}function mg(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Zn,a=new at,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let p=u.length!==0||f||n!==0||s;return s=f,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,p){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,d=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let _=r?0:n,y=_*4,b=d.clippingState||null;c.value=b,b=h(g,f,y,p);for(let A=0;A!==y;++A)b[A]=t[A];d.clippingState=b,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,p,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=c.value,g!==!0||m===null){let d=p+x*4,_=f.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<d)&&(m=new Float32Array(d));for(let y=0,b=p;y!==x;++y,b+=4)o.copy(u[y]).applyMatrix4(_,a),o.normal.toArray(m,b),m[b+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function gg(i){let e=new WeakMap;function t(o,a){return a===sc?o.mapping=Ts:a===rc&&(o.mapping=Cs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===sc||a===rc)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new pc(c.height/2);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Uo=class extends No{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},bs=4,Vh=[.125,.215,.35,.446,.526,.582],vs=20,Ya=new Uo,Wh=new Be,qa=null,Za=0,Ka=0,Li=(1+Math.sqrt(5))/2,ps=1/Li,Xh=[new H(1,1,1),new H(-1,1,1),new H(1,1,-1),new H(-1,1,-1),new H(0,Li,ps),new H(0,Li,-ps),new H(ps,0,Li),new H(-ps,0,Li),new H(Li,ps,0),new H(-Li,ps,0)],Fo=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){qa=this._renderer.getRenderTarget(),Za=this._renderer.getActiveCubeFace(),Ka=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Zh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=qh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(qa,Za,Ka),e.scissorTest=!1,ao(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ts||e.mapping===Cs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),qa=this._renderer.getRenderTarget(),Za=this._renderer.getActiveCubeFace(),Ka=this._renderer.getActiveMipmapLevel();let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:_n,minFilter:_n,generateMipmaps:!1,type:xr,format:Tn,colorSpace:jn,depthBuffer:!1},s=Yh(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Yh(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=xg(r)),this._blurMaterial=yg(r,e,t)}return s}_compileMaterial(e){let t=new Xe(this._lodPlanes[0],e);this._renderer.compile(t,Ya)}_sceneToCubeUV(e,t,n,s){let a=new Jt(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(Wh),h.toneMapping=pi,h.autoClear=!1;let p=new ut({name:"PMREM.Background",side:en,depthWrite:!1,depthTest:!1}),g=new Xe(new We,p),x=!1,m=e.background;m?m.isColor&&(p.color.copy(m),e.background=null,x=!0):(p.color.copy(Wh),x=!0);for(let d=0;d<6;d++){let _=d%3;_===0?(a.up.set(0,c[d],0),a.lookAt(l[d],0,0)):_===1?(a.up.set(0,0,c[d]),a.lookAt(0,l[d],0)):(a.up.set(0,c[d],0),a.lookAt(0,0,l[d]));let y=this._cubeSize;ao(s,_*y,d>2?y:0,y,y),h.setRenderTarget(s),x&&h.render(g,a),h.render(e,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=u,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Ts||e.mapping===Cs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Zh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=qh());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Xe(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;ao(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,Ya)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Xh[(s-1)%Xh.length];this._blur(e,s-1,s,r,o)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial,h=3,u=new Xe(this._lodPlanes[s],l),f=l.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*vs-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):vs;m>vs;let d=[],_=0;for(let T=0;T<vs;++T){let P=T/x,v=Math.exp(-P*P/2);d.push(v),T===0?_+=v:T<m&&(_+=2*v)}for(let T=0;T<d.length;T++)d[T]=d[T]/_;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=d,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:y}=this;f.dTheta.value=g,f.mipInt.value=y-n;let b=this._sizeLods[s],A=3*b*(s>y-bs?s-y+bs:0),E=4*(this._cubeSize-b);ao(t,A,E,3*b,2*b),c.setRenderTarget(t),c.render(u,Ya)}};function xg(i){let e=[],t=[],n=[],s=i,r=i-bs+1+Vh.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>i-bs?c=Vh[o-i+bs-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,x=3,m=2,d=1,_=new Float32Array(x*g*p),y=new Float32Array(m*g*p),b=new Float32Array(d*g*p);for(let E=0;E<p;E++){let T=E%3*2/3-1,P=E>2?0:-1,v=[T,P,0,T+2/3,P,0,T+2/3,P+1,0,T,P,0,T+2/3,P+1,0,T,P+1,0];_.set(v,x*g*E),y.set(f,m*g*E);let M=[E,E,E,E,E,E];b.set(M,d*g*E)}let A=new pt;A.setAttribute("position",new it(_,x)),A.setAttribute("uv",new it(y,m)),A.setAttribute("faceIndex",new it(b,d)),e.push(A),s>bs&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Yh(i,e,t){let n=new Qn(i,e,t);return n.texture.mapping=$o,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ao(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function yg(i,e,t){let n=new Float32Array(vs),s=new H(0,1,0);return new ni({name:"SphericalGaussianBlur",defines:{n:vs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:jc(),fragmentShader:`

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
		`,blending:di,depthTest:!1,depthWrite:!1})}function qh(){return new ni({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:jc(),fragmentShader:`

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
		`,blending:di,depthTest:!1,depthWrite:!1})}function Zh(){return new ni({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:jc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:di,depthTest:!1,depthWrite:!1})}function jc(){return`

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
	`}function _g(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===sc||c===rc,h=c===Ts||c===Cs;if(l||h)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let u=e.get(a);return t===null&&(t=new Fo(i)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),e.set(a,u),u.texture}else{if(e.has(a))return e.get(a).texture;{let u=a.image;if(l&&u&&u.height>0||h&&u&&s(u)){t===null&&(t=new Fo(i));let f=l?t.fromEquirectangular(a):t.fromCubemap(a);return e.set(a,f),a.addEventListener("dispose",r),f.texture}else return null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function bg(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(n){n.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(n){let s=t(n);return s}}}function vg(i,e,t,n){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);for(let g in f.morphAttributes){let x=f.morphAttributes[g];for(let m=0,d=x.length;m<d;m++)e.remove(x[m])}f.removeEventListener("dispose",o),delete s[f.id];let p=r.get(f);p&&(e.remove(p),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function c(u){let f=u.attributes;for(let g in f)e.update(f[g],i.ARRAY_BUFFER);let p=u.morphAttributes;for(let g in p){let x=p[g];for(let m=0,d=x.length;m<d;m++)e.update(x[m],i.ARRAY_BUFFER)}}function l(u){let f=[],p=u.index,g=u.attributes.position,x=0;if(p!==null){let _=p.array;x=p.version;for(let y=0,b=_.length;y<b;y+=3){let A=_[y+0],E=_[y+1],T=_[y+2];f.push(A,E,E,T,T,A)}}else if(g!==void 0){let _=g.array;x=g.version;for(let y=0,b=_.length/3-1;y<b;y+=3){let A=y+0,E=y+1,T=y+2;f.push(A,E,E,T,T,A)}}else return;let m=new(ku(f)?Do:Lo)(f,1);m.version=x;let d=r.get(u);d&&e.remove(d),r.set(u,m)}function h(u){let f=r.get(u);if(f){let p=u.index;p!==null&&f.version<p.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function Mg(i,e,t,n){let s=n.isWebGL2,r;function o(p){r=p}let a,c;function l(p){a=p.type,c=p.bytesPerElement}function h(p,g){i.drawElements(r,g,a,p*c),t.update(g,r,1)}function u(p,g,x){if(x===0)return;let m,d;if(s)m=i,d="drawElementsInstanced";else if(m=e.get("ANGLE_instanced_arrays"),d="drawElementsInstancedANGLE",m===null)return;m[d](r,g,a,p*c,x),t.update(g,r,x)}function f(p,g,x){if(x===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<x;d++)this.render(p[d]/c,g[d]);else{m.multiDrawElementsWEBGL(r,g,0,a,p,0,x);let d=0;for(let _=0;_<x;_++)d+=g[_];t.update(d,r,1)}}this.setMode=o,this.setIndex=l,this.render=h,this.renderInstances=u,this.renderMultiDraw=f}function Sg(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function wg(i,e){return i[0]-e[0]}function Ag(i,e){return Math.abs(e[1])-Math.abs(i[1])}function Eg(i,e,t){let n={},s=new Float32Array(8),r=new WeakMap,o=new Yt,a=[];for(let l=0;l<8;l++)a[l]=[l,0];function c(l,h,u){let f=l.morphTargetInfluences;if(e.isWebGL2===!0){let p=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,g=p!==void 0?p.length:0,x=r.get(h);if(x===void 0||x.count!==g){let I=function(){k.dispose(),r.delete(h),h.removeEventListener("dispose",I)};x!==void 0&&x.texture.dispose();let _=h.morphAttributes.position!==void 0,y=h.morphAttributes.normal!==void 0,b=h.morphAttributes.color!==void 0,A=h.morphAttributes.position||[],E=h.morphAttributes.normal||[],T=h.morphAttributes.color||[],P=0;_===!0&&(P=1),y===!0&&(P=2),b===!0&&(P=3);let v=h.attributes.position.count*P,M=1;v>e.maxTextureSize&&(M=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let L=new Float32Array(v*M*4*g),k=new Ro(L,v,M,g);k.type=fi,k.needsUpdate=!0;let ee=P*4;for(let z=0;z<g;z++){let B=A[z],Z=E[z],q=T[z],F=v*M*4*z;for(let J=0;J<B.count;J++){let W=J*ee;_===!0&&(o.fromBufferAttribute(B,J),L[F+W+0]=o.x,L[F+W+1]=o.y,L[F+W+2]=o.z,L[F+W+3]=0),y===!0&&(o.fromBufferAttribute(Z,J),L[F+W+4]=o.x,L[F+W+5]=o.y,L[F+W+6]=o.z,L[F+W+7]=0),b===!0&&(o.fromBufferAttribute(q,J),L[F+W+8]=o.x,L[F+W+9]=o.y,L[F+W+10]=o.z,L[F+W+11]=q.itemSize===4?o.w:1)}}x={count:g,texture:k,size:new Ae(v,M)},r.set(h,x),h.addEventListener("dispose",I)}let m=0;for(let _=0;_<f.length;_++)m+=f[_];let d=h.morphTargetsRelative?1:1-m;u.getUniforms().setValue(i,"morphTargetBaseInfluence",d),u.getUniforms().setValue(i,"morphTargetInfluences",f),u.getUniforms().setValue(i,"morphTargetsTexture",x.texture,t),u.getUniforms().setValue(i,"morphTargetsTextureSize",x.size)}else{let p=f===void 0?0:f.length,g=n[h.id];if(g===void 0||g.length!==p){g=[];for(let y=0;y<p;y++)g[y]=[y,0];n[h.id]=g}for(let y=0;y<p;y++){let b=g[y];b[0]=y,b[1]=f[y]}g.sort(Ag);for(let y=0;y<8;y++)y<p&&g[y][1]?(a[y][0]=g[y][0],a[y][1]=g[y][1]):(a[y][0]=Number.MAX_SAFE_INTEGER,a[y][1]=0);a.sort(wg);let x=h.morphAttributes.position,m=h.morphAttributes.normal,d=0;for(let y=0;y<8;y++){let b=a[y],A=b[0],E=b[1];A!==Number.MAX_SAFE_INTEGER&&E?(x&&h.getAttribute("morphTarget"+y)!==x[A]&&h.setAttribute("morphTarget"+y,x[A]),m&&h.getAttribute("morphNormal"+y)!==m[A]&&h.setAttribute("morphNormal"+y,m[A]),s[y]=E,d+=E):(x&&h.hasAttribute("morphTarget"+y)===!0&&h.deleteAttribute("morphTarget"+y),m&&h.hasAttribute("morphNormal"+y)===!0&&h.deleteAttribute("morphNormal"+y),s[y]=0)}let _=h.morphTargetsRelative?1:1-d;u.getUniforms().setValue(i,"morphTargetBaseInfluence",_),u.getUniforms().setValue(i,"morphTargetInfluences",s)}}return{update:c}}function Tg(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=e.get(c,h);if(s.get(u)!==l&&(e.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var Oo=class extends vn{constructor(e,t,n,s,r,o,a,c,l,h){if(h=h!==void 0?h:Ui,h!==Ui&&h!==Rs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Ui&&(n=ui),n===void 0&&h===Rs&&(n=ki),super(null,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:rn,this.minFilter=c!==void 0?c:rn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},zu=new vn,Bu=new Oo(1,1);Bu.compareFunction=Nu;var Gu=new Ro,Hu=new fc,Vu=new ko,Kh=[],Jh=[],$h=new Float32Array(16),jh=new Float32Array(9),Qh=new Float32Array(4);function Os(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Kh[s];if(r===void 0&&(r=new Float32Array(s),Kh[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Ht(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Vt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Qo(i,e){let t=Jh[e];t===void 0&&(t=new Int32Array(e),Jh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Cg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Rg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;i.uniform2fv(this.addr,e),Vt(t,e)}}function Pg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ht(t,e))return;i.uniform3fv(this.addr,e),Vt(t,e)}}function Ig(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;i.uniform4fv(this.addr,e),Vt(t,e)}}function Lg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ht(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Vt(t,e)}else{if(Ht(t,n))return;Qh.set(n),i.uniformMatrix2fv(this.addr,!1,Qh),Vt(t,n)}}function Dg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ht(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Vt(t,e)}else{if(Ht(t,n))return;jh.set(n),i.uniformMatrix3fv(this.addr,!1,jh),Vt(t,n)}}function Ng(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ht(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Vt(t,e)}else{if(Ht(t,n))return;$h.set(n),i.uniformMatrix4fv(this.addr,!1,$h),Vt(t,n)}}function kg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Ug(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;i.uniform2iv(this.addr,e),Vt(t,e)}}function Fg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ht(t,e))return;i.uniform3iv(this.addr,e),Vt(t,e)}}function Og(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;i.uniform4iv(this.addr,e),Vt(t,e)}}function zg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Bg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;i.uniform2uiv(this.addr,e),Vt(t,e)}}function Gg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ht(t,e))return;i.uniform3uiv(this.addr,e),Vt(t,e)}}function Hg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;i.uniform4uiv(this.addr,e),Vt(t,e)}}function Vg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r=this.type===i.SAMPLER_2D_SHADOW?Bu:zu;t.setTexture2D(e||r,s)}function Wg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Hu,s)}function Xg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Vu,s)}function Yg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Gu,s)}function qg(i){switch(i){case 5126:return Cg;case 35664:return Rg;case 35665:return Pg;case 35666:return Ig;case 35674:return Lg;case 35675:return Dg;case 35676:return Ng;case 5124:case 35670:return kg;case 35667:case 35671:return Ug;case 35668:case 35672:return Fg;case 35669:case 35673:return Og;case 5125:return zg;case 36294:return Bg;case 36295:return Gg;case 36296:return Hg;case 35678:case 36198:case 36298:case 36306:case 35682:return Vg;case 35679:case 36299:case 36307:return Wg;case 35680:case 36300:case 36308:case 36293:return Xg;case 36289:case 36303:case 36311:case 36292:return Yg}}function Zg(i,e){i.uniform1fv(this.addr,e)}function Kg(i,e){let t=Os(e,this.size,2);i.uniform2fv(this.addr,t)}function Jg(i,e){let t=Os(e,this.size,3);i.uniform3fv(this.addr,t)}function $g(i,e){let t=Os(e,this.size,4);i.uniform4fv(this.addr,t)}function jg(i,e){let t=Os(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Qg(i,e){let t=Os(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function e1(i,e){let t=Os(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function t1(i,e){i.uniform1iv(this.addr,e)}function n1(i,e){i.uniform2iv(this.addr,e)}function i1(i,e){i.uniform3iv(this.addr,e)}function s1(i,e){i.uniform4iv(this.addr,e)}function r1(i,e){i.uniform1uiv(this.addr,e)}function o1(i,e){i.uniform2uiv(this.addr,e)}function a1(i,e){i.uniform3uiv(this.addr,e)}function c1(i,e){i.uniform4uiv(this.addr,e)}function l1(i,e,t){let n=this.cache,s=e.length,r=Qo(t,s);Ht(n,r)||(i.uniform1iv(this.addr,r),Vt(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||zu,r[o])}function h1(i,e,t){let n=this.cache,s=e.length,r=Qo(t,s);Ht(n,r)||(i.uniform1iv(this.addr,r),Vt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Hu,r[o])}function u1(i,e,t){let n=this.cache,s=e.length,r=Qo(t,s);Ht(n,r)||(i.uniform1iv(this.addr,r),Vt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Vu,r[o])}function f1(i,e,t){let n=this.cache,s=e.length,r=Qo(t,s);Ht(n,r)||(i.uniform1iv(this.addr,r),Vt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Gu,r[o])}function d1(i){switch(i){case 5126:return Zg;case 35664:return Kg;case 35665:return Jg;case 35666:return $g;case 35674:return jg;case 35675:return Qg;case 35676:return e1;case 5124:case 35670:return t1;case 35667:case 35671:return n1;case 35668:case 35672:return i1;case 35669:case 35673:return s1;case 5125:return r1;case 36294:return o1;case 36295:return a1;case 36296:return c1;case 35678:case 36198:case 36298:case 36306:case 35682:return l1;case 35679:case 36299:case 36307:return h1;case 35680:case 36300:case 36308:case 36293:return u1;case 36289:case 36303:case 36311:case 36292:return f1}}var mc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=qg(t.type)}},gc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=d1(t.type)}},xc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Ja=/(\w+)(\])?(\[|\.)?/g;function eu(i,e){i.seq.push(e),i.map[e.id]=e}function p1(i,e,t){let n=i.name,s=n.length;for(Ja.lastIndex=0;;){let r=Ja.exec(n),o=Ja.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){eu(t,l===void 0?new mc(a,i,e):new gc(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new xc(a),eu(t,u)),t=u}}}var Es=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);p1(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function tu(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var m1=37297,g1=0;function x1(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}function y1(i){let e=_t.getPrimaries(_t.workingColorSpace),t=_t.getPrimaries(i),n;switch(e===t?n="":e===wo&&t===So?n="LinearDisplayP3ToLinearSRGB":e===So&&t===wo&&(n="LinearSRGBToLinearDisplayP3"),i){case jn:case jo:return[n,"LinearTransferOETF"];case ht:case $c:return[n,"sRGBTransferOETF"];default:return[n,"LinearTransferOETF"]}}function nu(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+x1(i.getShaderSource(e),o)}else return s}function _1(i,e){let t=y1(e);return`vec4 ${i}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function b1(i,e){let t;switch(e){case zd:t="Linear";break;case Bd:t="Reinhard";break;case Gd:t="OptimizedCineon";break;case Cr:t="ACESFilmic";break;case Vd:t="AgX";break;case Hd:t="Custom";break;default:t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function v1(i){return[i.extensionDerivatives||i.envMapCubeUVHeight||i.bumpMap||i.normalMapTangentSpace||i.clearcoatNormalMap||i.flatShading||i.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(i.extensionFragDepth||i.logarithmicDepthBuffer)&&i.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",i.extensionDrawBuffers&&i.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(i.extensionShaderTextureLOD||i.envMap||i.transmission)&&i.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Ms).join(`
`)}function M1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Ms).join(`
`)}function S1(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function w1(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Ms(i){return i!==""}function iu(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function su(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var A1=/^[ \t]*#include +<([\w\d./]+)>/gm;function yc(i){return i.replace(A1,T1)}var E1=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function T1(i,e){let t=ot[e];if(t===void 0){let n=E1.get(e);if(n!==void 0)t=ot[n];else throw new Error("Can not resolve #include <"+e+">")}return yc(t)}var C1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ru(i){return i.replace(C1,R1)}function R1(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ou(i){let e="precision "+i.precision+` float;
precision `+i.precision+" int;";return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function P1(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Mu?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Kc?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===qn&&(e="SHADOWMAP_TYPE_VSM"),e}function I1(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ts:case Cs:e="ENVMAP_TYPE_CUBE";break;case $o:e="ENVMAP_TYPE_CUBE_UV";break}return e}function L1(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Cs&&(e="ENVMAP_MODE_REFRACTION"),e}function D1(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Su:e="ENVMAP_BLENDING_MULTIPLY";break;case Fd:e="ENVMAP_BLENDING_MIX";break;case Od:e="ENVMAP_BLENDING_ADD";break}return e}function N1(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function k1(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=P1(t),l=I1(t),h=L1(t),u=D1(t),f=N1(t),p=t.isWebGL2?"":v1(t),g=M1(t),x=S1(r),m=s.createProgram(),d,_,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Ms).join(`
`),d.length>0&&(d+=`
`),_=[p,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Ms).join(`
`),_.length>0&&(_+=`
`)):(d=[ou(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ms).join(`
`),_=[p,ou(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==pi?"#define TONE_MAPPING":"",t.toneMapping!==pi?ot.tonemapping_pars_fragment:"",t.toneMapping!==pi?b1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ot.colorspace_pars_fragment,_1("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ms).join(`
`)),o=yc(o),o=iu(o,t),o=su(o,t),a=yc(a),a=iu(a,t),a=su(a,t),o=ru(o),a=ru(a),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,d=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+d,_=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===Ah?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ah?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);let b=y+d+o,A=y+_+a,E=tu(s,s.VERTEX_SHADER,b),T=tu(s,s.FRAGMENT_SHADER,A);s.attachShader(m,E),s.attachShader(m,T),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function P(k){if(i.debug.checkShaderErrors){let ee=s.getProgramInfoLog(m).trim(),I=s.getShaderInfoLog(E).trim(),z=s.getShaderInfoLog(T).trim(),B=!0,Z=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,E,T);else{let q=nu(s,E,"vertex"),F=nu(s,T,"fragment")}else ee!==""||(I===""||z==="")&&(Z=!1);Z&&(k.diagnostics={runnable:B,programLog:ee,vertexShader:{log:I,prefix:d},fragmentShader:{log:z,prefix:_}})}s.deleteShader(E),s.deleteShader(T),v=new Es(s,m),M=w1(s,m)}let v;this.getUniforms=function(){return v===void 0&&P(this),v};let M;this.getAttributes=function(){return M===void 0&&P(this),M};let L=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(m,m1)),L},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=g1++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=E,this.fragmentShader=T,this}var U1=0,_c=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new bc(e),t.set(e,n)),n}},bc=class{constructor(e){this.id=U1++,this.code=e,this.usedTimes=0}};function F1(i,e,t,n,s,r,o){let a=new Io,c=new _c,l=[],h=s.isWebGL2,u=s.logarithmicDepthBuffer,f=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(v){return v===0?"uv":`uv${v}`}function m(v,M,L,k,ee){let I=k.fog,z=ee.geometry,B=v.isMeshStandardMaterial?k.environment:null,Z=(v.isMeshStandardMaterial?t:e).get(v.envMap||B),q=Z&&Z.mapping===$o?Z.image.height:null,F=g[v.type];v.precision!==null&&(p=s.getMaxPrecision(v.precision),v.precision);let J=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,W=J!==void 0?J.length:0,j=0;z.morphAttributes.position!==void 0&&(j=1),z.morphAttributes.normal!==void 0&&(j=2),z.morphAttributes.color!==void 0&&(j=3);let K,X,de,ye;if(F){let Tt=Dn[F];K=Tt.vertexShader,X=Tt.fragmentShader}else K=v.vertexShader,X=v.fragmentShader,c.update(v),de=c.getVertexShaderID(v),ye=c.getFragmentShaderID(v);let oe=i.getRenderTarget(),be=ee.isInstancedMesh===!0,Ce=ee.isBatchedMesh===!0,ke=!!v.map,Ge=!!v.matcap,D=!!Z,fe=!!v.aoMap,se=!!v.lightMap,ve=!!v.bumpMap,he=!!v.normalMap,Ue=!!v.displacementMap,Le=!!v.emissiveMap,C=!!v.metalnessMap,w=!!v.roughnessMap,S=v.anisotropy>0,U=v.clearcoat>0,O=v.iridescence>0,V=v.sheen>0,ae=v.transmission>0,ge=S&&!!v.anisotropyMap,xe=U&&!!v.clearcoatMap,De=U&&!!v.clearcoatNormalMap,Ye=U&&!!v.clearcoatRoughnessMap,ce=O&&!!v.iridescenceMap,Ie=O&&!!v.iridescenceThicknessMap,Q=V&&!!v.sheenColorMap,He=V&&!!v.sheenRoughnessMap,ue=!!v.specularMap,Te=!!v.specularColorMap,ze=!!v.specularIntensityMap,Ze=ae&&!!v.transmissionMap,Ke=ae&&!!v.thicknessMap,Ne=!!v.gradientMap,_e=!!v.alphaMap,G=v.alphaTest>0,we=!!v.alphaHash,Se=!!v.extensions,Ve=!!z.attributes.uv1,Oe=!!z.attributes.uv2,st=!!z.attributes.uv3,ct=pi;return v.toneMapped&&(oe===null||oe.isXRRenderTarget===!0)&&(ct=i.toneMapping),{isWebGL2:h,shaderID:F,shaderType:v.type,shaderName:v.name,vertexShader:K,fragmentShader:X,defines:v.defines,customVertexShaderID:de,customFragmentShaderID:ye,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:p,batching:Ce,instancing:be,instancingColor:be&&ee.instanceColor!==null,supportsVertexTextures:f,outputColorSpace:oe===null?i.outputColorSpace:oe.isXRRenderTarget===!0?oe.texture.colorSpace:jn,map:ke,matcap:Ge,envMap:D,envMapMode:D&&Z.mapping,envMapCubeUVHeight:q,aoMap:fe,lightMap:se,bumpMap:ve,normalMap:he,displacementMap:f&&Ue,emissiveMap:Le,normalMapObjectSpace:he&&v.normalMapType===tp,normalMapTangentSpace:he&&v.normalMapType===Du,metalnessMap:C,roughnessMap:w,anisotropy:S,anisotropyMap:ge,clearcoat:U,clearcoatMap:xe,clearcoatNormalMap:De,clearcoatRoughnessMap:Ye,iridescence:O,iridescenceMap:ce,iridescenceThicknessMap:Ie,sheen:V,sheenColorMap:Q,sheenRoughnessMap:He,specularMap:ue,specularColorMap:Te,specularIntensityMap:ze,transmission:ae,transmissionMap:Ze,thicknessMap:Ke,gradientMap:Ne,opaque:v.transparent===!1&&v.blending===ws,alphaMap:_e,alphaTest:G,alphaHash:we,combine:v.combine,mapUv:ke&&x(v.map.channel),aoMapUv:fe&&x(v.aoMap.channel),lightMapUv:se&&x(v.lightMap.channel),bumpMapUv:ve&&x(v.bumpMap.channel),normalMapUv:he&&x(v.normalMap.channel),displacementMapUv:Ue&&x(v.displacementMap.channel),emissiveMapUv:Le&&x(v.emissiveMap.channel),metalnessMapUv:C&&x(v.metalnessMap.channel),roughnessMapUv:w&&x(v.roughnessMap.channel),anisotropyMapUv:ge&&x(v.anisotropyMap.channel),clearcoatMapUv:xe&&x(v.clearcoatMap.channel),clearcoatNormalMapUv:De&&x(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ye&&x(v.clearcoatRoughnessMap.channel),iridescenceMapUv:ce&&x(v.iridescenceMap.channel),iridescenceThicknessMapUv:Ie&&x(v.iridescenceThicknessMap.channel),sheenColorMapUv:Q&&x(v.sheenColorMap.channel),sheenRoughnessMapUv:He&&x(v.sheenRoughnessMap.channel),specularMapUv:ue&&x(v.specularMap.channel),specularColorMapUv:Te&&x(v.specularColorMap.channel),specularIntensityMapUv:ze&&x(v.specularIntensityMap.channel),transmissionMapUv:Ze&&x(v.transmissionMap.channel),thicknessMapUv:Ke&&x(v.thicknessMap.channel),alphaMapUv:_e&&x(v.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(he||S),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,vertexUv1s:Ve,vertexUv2s:Oe,vertexUv3s:st,pointsUvs:ee.isPoints===!0&&!!z.attributes.uv&&(ke||_e),fog:!!I,useFog:v.fog===!0,fogExp2:I&&I.isFogExp2,flatShading:v.flatShading===!0,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:ee.isSkinnedMesh===!0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:W,morphTextureStride:j,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:ct,useLegacyLights:i._useLegacyLights,decodeVideoTexture:ke&&v.map.isVideoTexture===!0&&_t.getTransfer(v.map.colorSpace)===wt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===kt,flipSided:v.side===en,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionDerivatives:Se&&v.extensions.derivatives===!0,extensionFragDepth:Se&&v.extensions.fragDepth===!0,extensionDrawBuffers:Se&&v.extensions.drawBuffers===!0,extensionShaderTextureLOD:Se&&v.extensions.shaderTextureLOD===!0,extensionClipCullDistance:Se&&v.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()}}function d(v){let M=[];if(v.shaderID?M.push(v.shaderID):(M.push(v.customVertexShaderID),M.push(v.customFragmentShaderID)),v.defines!==void 0)for(let L in v.defines)M.push(L),M.push(v.defines[L]);return v.isRawShaderMaterial===!1&&(_(M,v),y(M,v),M.push(i.outputColorSpace)),M.push(v.customProgramCacheKey),M.join()}function _(v,M){v.push(M.precision),v.push(M.outputColorSpace),v.push(M.envMapMode),v.push(M.envMapCubeUVHeight),v.push(M.mapUv),v.push(M.alphaMapUv),v.push(M.lightMapUv),v.push(M.aoMapUv),v.push(M.bumpMapUv),v.push(M.normalMapUv),v.push(M.displacementMapUv),v.push(M.emissiveMapUv),v.push(M.metalnessMapUv),v.push(M.roughnessMapUv),v.push(M.anisotropyMapUv),v.push(M.clearcoatMapUv),v.push(M.clearcoatNormalMapUv),v.push(M.clearcoatRoughnessMapUv),v.push(M.iridescenceMapUv),v.push(M.iridescenceThicknessMapUv),v.push(M.sheenColorMapUv),v.push(M.sheenRoughnessMapUv),v.push(M.specularMapUv),v.push(M.specularColorMapUv),v.push(M.specularIntensityMapUv),v.push(M.transmissionMapUv),v.push(M.thicknessMapUv),v.push(M.combine),v.push(M.fogExp2),v.push(M.sizeAttenuation),v.push(M.morphTargetsCount),v.push(M.morphAttributeCount),v.push(M.numDirLights),v.push(M.numPointLights),v.push(M.numSpotLights),v.push(M.numSpotLightMaps),v.push(M.numHemiLights),v.push(M.numRectAreaLights),v.push(M.numDirLightShadows),v.push(M.numPointLightShadows),v.push(M.numSpotLightShadows),v.push(M.numSpotLightShadowsWithMaps),v.push(M.numLightProbes),v.push(M.shadowMapType),v.push(M.toneMapping),v.push(M.numClippingPlanes),v.push(M.numClipIntersection),v.push(M.depthPacking)}function y(v,M){a.disableAll(),M.isWebGL2&&a.enable(0),M.supportsVertexTextures&&a.enable(1),M.instancing&&a.enable(2),M.instancingColor&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),v.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.skinning&&a.enable(4),M.morphTargets&&a.enable(5),M.morphNormals&&a.enable(6),M.morphColors&&a.enable(7),M.premultipliedAlpha&&a.enable(8),M.shadowMapEnabled&&a.enable(9),M.useLegacyLights&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),v.push(a.mask)}function b(v){let M=g[v.type],L;if(M){let k=Dn[M];L=Ep.clone(k.uniforms)}else L=v.uniforms;return L}function A(v,M){let L;for(let k=0,ee=l.length;k<ee;k++){let I=l[k];if(I.cacheKey===M){L=I,++L.usedTimes;break}}return L===void 0&&(L=new k1(i,M,v,r),l.push(L)),L}function E(v){if(--v.usedTimes===0){let M=l.indexOf(v);l[M]=l[l.length-1],l.pop(),v.destroy()}}function T(v){c.remove(v)}function P(){c.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:b,acquireProgram:A,releaseProgram:E,releaseShaderCache:T,programs:l,dispose:P}}function O1(){let i=new WeakMap;function e(r){let o=i.get(r);return o===void 0&&(o={},i.set(r,o)),o}function t(r){i.delete(r)}function n(r,o,a){i.get(r)[o]=a}function s(){i=new WeakMap}return{get:e,remove:t,update:n,dispose:s}}function z1(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function au(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function cu(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u,f,p,g,x,m){let d=i[e];return d===void 0?(d={id:u.id,object:u,geometry:f,material:p,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},i[e]=d):(d.id=u.id,d.object=u,d.geometry=f,d.material=p,d.groupOrder=g,d.renderOrder=u.renderOrder,d.z=x,d.group=m),e++,d}function a(u,f,p,g,x,m){let d=o(u,f,p,g,x,m);p.transmission>0?n.push(d):p.transparent===!0?s.push(d):t.push(d)}function c(u,f,p,g,x,m){let d=o(u,f,p,g,x,m);p.transmission>0?n.unshift(d):p.transparent===!0?s.unshift(d):t.unshift(d)}function l(u,f){t.length>1&&t.sort(u||z1),n.length>1&&n.sort(f||au),s.length>1&&s.sort(f||au)}function h(){for(let u=e,f=i.length;u<f;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function B1(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new cu,i.set(n,[o])):s>=r.length?(o=new cu,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function G1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new H,color:new Be};break;case"SpotLight":t={position:new H,direction:new H,color:new Be,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new H,color:new Be,distance:0,decay:0};break;case"HemisphereLight":t={direction:new H,skyColor:new Be,groundColor:new Be};break;case"RectAreaLight":t={color:new Be,position:new H,halfWidth:new H,halfHeight:new H};break}return i[e.id]=t,t}}}function H1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var V1=0;function W1(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function X1(i,e){let t=new G1,n=H1(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new H);let r=new H,o=new dt,a=new dt;function c(h,u){let f=0,p=0,g=0;for(let k=0;k<9;k++)s.probe[k].set(0,0,0);let x=0,m=0,d=0,_=0,y=0,b=0,A=0,E=0,T=0,P=0,v=0;h.sort(W1);let M=u===!0?Math.PI:1;for(let k=0,ee=h.length;k<ee;k++){let I=h[k],z=I.color,B=I.intensity,Z=I.distance,q=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)f+=z.r*B*M,p+=z.g*B*M,g+=z.b*B*M;else if(I.isLightProbe){for(let F=0;F<9;F++)s.probe[F].addScaledVector(I.sh.coefficients[F],B);v++}else if(I.isDirectionalLight){let F=t.get(I);if(F.color.copy(I.color).multiplyScalar(I.intensity*M),I.castShadow){let J=I.shadow,W=n.get(I);W.shadowBias=J.bias,W.shadowNormalBias=J.normalBias,W.shadowRadius=J.radius,W.shadowMapSize=J.mapSize,s.directionalShadow[x]=W,s.directionalShadowMap[x]=q,s.directionalShadowMatrix[x]=I.shadow.matrix,b++}s.directional[x]=F,x++}else if(I.isSpotLight){let F=t.get(I);F.position.setFromMatrixPosition(I.matrixWorld),F.color.copy(z).multiplyScalar(B*M),F.distance=Z,F.coneCos=Math.cos(I.angle),F.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),F.decay=I.decay,s.spot[d]=F;let J=I.shadow;if(I.map&&(s.spotLightMap[T]=I.map,T++,J.updateMatrices(I),I.castShadow&&P++),s.spotLightMatrix[d]=J.matrix,I.castShadow){let W=n.get(I);W.shadowBias=J.bias,W.shadowNormalBias=J.normalBias,W.shadowRadius=J.radius,W.shadowMapSize=J.mapSize,s.spotShadow[d]=W,s.spotShadowMap[d]=q,E++}d++}else if(I.isRectAreaLight){let F=t.get(I);F.color.copy(z).multiplyScalar(B),F.halfWidth.set(I.width*.5,0,0),F.halfHeight.set(0,I.height*.5,0),s.rectArea[_]=F,_++}else if(I.isPointLight){let F=t.get(I);if(F.color.copy(I.color).multiplyScalar(I.intensity*M),F.distance=I.distance,F.decay=I.decay,I.castShadow){let J=I.shadow,W=n.get(I);W.shadowBias=J.bias,W.shadowNormalBias=J.normalBias,W.shadowRadius=J.radius,W.shadowMapSize=J.mapSize,W.shadowCameraNear=J.camera.near,W.shadowCameraFar=J.camera.far,s.pointShadow[m]=W,s.pointShadowMap[m]=q,s.pointShadowMatrix[m]=I.shadow.matrix,A++}s.point[m]=F,m++}else if(I.isHemisphereLight){let F=t.get(I);F.skyColor.copy(I.color).multiplyScalar(B*M),F.groundColor.copy(I.groundColor).multiplyScalar(B*M),s.hemi[y]=F,y++}}_>0&&(e.isWebGL2?i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Pe.LTC_FLOAT_1,s.rectAreaLTC2=Pe.LTC_FLOAT_2):(s.rectAreaLTC1=Pe.LTC_HALF_1,s.rectAreaLTC2=Pe.LTC_HALF_2):i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Pe.LTC_FLOAT_1,s.rectAreaLTC2=Pe.LTC_FLOAT_2):i.has("OES_texture_half_float_linear")===!0&&(s.rectAreaLTC1=Pe.LTC_HALF_1,s.rectAreaLTC2=Pe.LTC_HALF_2)),s.ambient[0]=f,s.ambient[1]=p,s.ambient[2]=g;let L=s.hash;(L.directionalLength!==x||L.pointLength!==m||L.spotLength!==d||L.rectAreaLength!==_||L.hemiLength!==y||L.numDirectionalShadows!==b||L.numPointShadows!==A||L.numSpotShadows!==E||L.numSpotMaps!==T||L.numLightProbes!==v)&&(s.directional.length=x,s.spot.length=d,s.rectArea.length=_,s.point.length=m,s.hemi.length=y,s.directionalShadow.length=b,s.directionalShadowMap.length=b,s.pointShadow.length=A,s.pointShadowMap.length=A,s.spotShadow.length=E,s.spotShadowMap.length=E,s.directionalShadowMatrix.length=b,s.pointShadowMatrix.length=A,s.spotLightMatrix.length=E+T-P,s.spotLightMap.length=T,s.numSpotLightShadowsWithMaps=P,s.numLightProbes=v,L.directionalLength=x,L.pointLength=m,L.spotLength=d,L.rectAreaLength=_,L.hemiLength=y,L.numDirectionalShadows=b,L.numPointShadows=A,L.numSpotShadows=E,L.numSpotMaps=T,L.numLightProbes=v,s.version=V1++)}function l(h,u){let f=0,p=0,g=0,x=0,m=0,d=u.matrixWorldInverse;for(let _=0,y=h.length;_<y;_++){let b=h[_];if(b.isDirectionalLight){let A=s.directional[f];A.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),A.direction.sub(r),A.direction.transformDirection(d),f++}else if(b.isSpotLight){let A=s.spot[g];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(d),A.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),A.direction.sub(r),A.direction.transformDirection(d),g++}else if(b.isRectAreaLight){let A=s.rectArea[x];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(d),a.identity(),o.copy(b.matrixWorld),o.premultiply(d),a.extractRotation(o),A.halfWidth.set(b.width*.5,0,0),A.halfHeight.set(0,b.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),x++}else if(b.isPointLight){let A=s.point[p];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(d),p++}else if(b.isHemisphereLight){let A=s.hemi[m];A.direction.setFromMatrixPosition(b.matrixWorld),A.direction.transformDirection(d),m++}}}return{setup:c,setupView:l,state:s}}function lu(i,e){let t=new X1(i,e),n=[],s=[];function r(){n.length=0,s.length=0}function o(u){n.push(u)}function a(u){s.push(u)}function c(u){t.setup(n,u)}function l(u){t.setupView(n,u)}return{init:r,state:{lightsArray:n,shadowsArray:s,lights:t},setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function Y1(i,e){let t=new WeakMap;function n(r,o=0){let a=t.get(r),c;return a===void 0?(c=new lu(i,e),t.set(r,[c])):o>=a.length?(c=new lu(i,e),a.push(c)):c=a[o],c}function s(){t=new WeakMap}return{get:n,dispose:s}}var vc=class extends ti{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Qd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Mc=class extends ti{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},q1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Z1=`uniform sampler2D shadow_pass;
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
}`;function K1(i,e,t){let n=new yr,s=new Ae,r=new Ae,o=new Yt,a=new vc({depthPacking:ep}),c=new Mc,l={},h=t.maxTextureSize,u={[gi]:en,[en]:gi,[kt]:kt},f=new ni({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ae},radius:{value:4}},vertexShader:q1,fragmentShader:Z1}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let g=new pt;g.setAttribute("position",new it(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Xe(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Mu;let d=this.type;this.render=function(E,T,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;let v=i.getRenderTarget(),M=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),k=i.state;k.setBlending(di),k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let ee=d!==qn&&this.type===qn,I=d===qn&&this.type!==qn;for(let z=0,B=E.length;z<B;z++){let Z=E[z],q=Z.shadow;if(q===void 0||q.autoUpdate===!1&&q.needsUpdate===!1)continue;s.copy(q.mapSize);let F=q.getFrameExtents();if(s.multiply(F),r.copy(q.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/F.x),s.x=r.x*F.x,q.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/F.y),s.y=r.y*F.y,q.mapSize.y=r.y)),q.map===null||ee===!0||I===!0){let W=this.type!==qn?{minFilter:rn,magFilter:rn}:{};q.map!==null&&q.map.dispose(),q.map=new Qn(s.x,s.y,W),q.map.texture.name=Z.name+".shadowMap",q.camera.updateProjectionMatrix()}i.setRenderTarget(q.map),i.clear();let J=q.getViewportCount();for(let W=0;W<J;W++){let j=q.getViewport(W);o.set(r.x*j.x,r.y*j.y,r.x*j.z,r.y*j.w),k.viewport(o),q.updateMatrices(Z,W),n=q.getFrustum(),b(T,P,q.camera,Z,this.type)}q.isPointLightShadow!==!0&&this.type===qn&&_(q,P),q.needsUpdate=!1}d=this.type,m.needsUpdate=!1,i.setRenderTarget(v,M,L)};function _(E,T){let P=e.update(x);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Qn(s.x,s.y)),f.uniforms.shadow_pass.value=E.map.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(T,null,P,f,x,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value=E.mapSize,p.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(T,null,P,p,x,null)}function y(E,T,P,v){let M=null,L=P.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(L!==void 0)M=L;else if(M=P.isPointLight===!0?c:a,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){let k=M.uuid,ee=T.uuid,I=l[k];I===void 0&&(I={},l[k]=I);let z=I[ee];z===void 0&&(z=M.clone(),I[ee]=z,T.addEventListener("dispose",A)),M=z}if(M.visible=T.visible,M.wireframe=T.wireframe,v===qn?M.side=T.shadowSide!==null?T.shadowSide:T.side:M.side=T.shadowSide!==null?T.shadowSide:u[T.side],M.alphaMap=T.alphaMap,M.alphaTest=T.alphaTest,M.map=T.map,M.clipShadows=T.clipShadows,M.clippingPlanes=T.clippingPlanes,M.clipIntersection=T.clipIntersection,M.displacementMap=T.displacementMap,M.displacementScale=T.displacementScale,M.displacementBias=T.displacementBias,M.wireframeLinewidth=T.wireframeLinewidth,M.linewidth=T.linewidth,P.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let k=i.properties.get(M);k.light=P}return M}function b(E,T,P,v,M){if(E.visible===!1)return;if(E.layers.test(T.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&M===qn)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,E.matrixWorld);let ee=e.update(E),I=E.material;if(Array.isArray(I)){let z=ee.groups;for(let B=0,Z=z.length;B<Z;B++){let q=z[B],F=I[q.materialIndex];if(F&&F.visible){let J=y(E,F,v,M);E.onBeforeShadow(i,E,T,P,ee,J,q),i.renderBufferDirect(P,null,ee,J,E,q),E.onAfterShadow(i,E,T,P,ee,J,q)}}}else if(I.visible){let z=y(E,I,v,M);E.onBeforeShadow(i,E,T,P,ee,z,null),i.renderBufferDirect(P,null,ee,z,E,null),E.onAfterShadow(i,E,T,P,ee,z,null)}}let k=E.children;for(let ee=0,I=k.length;ee<I;ee++)b(k[ee],T,P,v,M)}function A(E){E.target.removeEventListener("dispose",A);for(let P in l){let v=l[P],M=E.target.uuid;M in v&&(v[M].dispose(),delete v[M])}}}function J1(i,e,t){let n=t.isWebGL2;function s(){let G=!1,we=new Yt,Se=null,Ve=new Yt(0,0,0,0);return{setMask:function(Oe){Se!==Oe&&!G&&(i.colorMask(Oe,Oe,Oe,Oe),Se=Oe)},setLocked:function(Oe){G=Oe},setClear:function(Oe,st,ct,vt,Tt){Tt===!0&&(Oe*=vt,st*=vt,ct*=vt),we.set(Oe,st,ct,vt),Ve.equals(we)===!1&&(i.clearColor(Oe,st,ct,vt),Ve.copy(we))},reset:function(){G=!1,Se=null,Ve.set(-1,0,0,0)}}}function r(){let G=!1,we=null,Se=null,Ve=null;return{setTest:function(Oe){Oe?Ce(i.DEPTH_TEST):ke(i.DEPTH_TEST)},setMask:function(Oe){we!==Oe&&!G&&(i.depthMask(Oe),we=Oe)},setFunc:function(Oe){if(Se!==Oe){switch(Oe){case Pd:i.depthFunc(i.NEVER);break;case Id:i.depthFunc(i.ALWAYS);break;case Ld:i.depthFunc(i.LESS);break;case _o:i.depthFunc(i.LEQUAL);break;case Dd:i.depthFunc(i.EQUAL);break;case Nd:i.depthFunc(i.GEQUAL);break;case kd:i.depthFunc(i.GREATER);break;case Ud:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Se=Oe}},setLocked:function(Oe){G=Oe},setClear:function(Oe){Ve!==Oe&&(i.clearDepth(Oe),Ve=Oe)},reset:function(){G=!1,we=null,Se=null,Ve=null}}}function o(){let G=!1,we=null,Se=null,Ve=null,Oe=null,st=null,ct=null,vt=null,Tt=null;return{setTest:function($e){G||($e?Ce(i.STENCIL_TEST):ke(i.STENCIL_TEST))},setMask:function($e){we!==$e&&!G&&(i.stencilMask($e),we=$e)},setFunc:function($e,Nt,$t){(Se!==$e||Ve!==Nt||Oe!==$t)&&(i.stencilFunc($e,Nt,$t),Se=$e,Ve=Nt,Oe=$t)},setOp:function($e,Nt,$t){(st!==$e||ct!==Nt||vt!==$t)&&(i.stencilOp($e,Nt,$t),st=$e,ct=Nt,vt=$t)},setLocked:function($e){G=$e},setClear:function($e){Tt!==$e&&(i.clearStencil($e),Tt=$e)},reset:function(){G=!1,we=null,Se=null,Ve=null,Oe=null,st=null,ct=null,vt=null,Tt=null}}}let a=new s,c=new r,l=new o,h=new WeakMap,u=new WeakMap,f={},p={},g=new WeakMap,x=[],m=null,d=!1,_=null,y=null,b=null,A=null,E=null,T=null,P=null,v=new Be(0,0,0),M=0,L=!1,k=null,ee=null,I=null,z=null,B=null,Z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,F=0,J=i.getParameter(i.VERSION);J.indexOf("WebGL")!==-1?(F=parseFloat(/^WebGL (\d)/.exec(J)[1]),q=F>=1):J.indexOf("OpenGL ES")!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),q=F>=2);let W=null,j={},K=i.getParameter(i.SCISSOR_BOX),X=i.getParameter(i.VIEWPORT),de=new Yt().fromArray(K),ye=new Yt().fromArray(X);function oe(G,we,Se,Ve){let Oe=new Uint8Array(4),st=i.createTexture();i.bindTexture(G,st),i.texParameteri(G,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(G,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ct=0;ct<Se;ct++)n&&(G===i.TEXTURE_3D||G===i.TEXTURE_2D_ARRAY)?i.texImage3D(we,0,i.RGBA,1,1,Ve,0,i.RGBA,i.UNSIGNED_BYTE,Oe):i.texImage2D(we+ct,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Oe);return st}let be={};be[i.TEXTURE_2D]=oe(i.TEXTURE_2D,i.TEXTURE_2D,1),be[i.TEXTURE_CUBE_MAP]=oe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(be[i.TEXTURE_2D_ARRAY]=oe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),be[i.TEXTURE_3D]=oe(i.TEXTURE_3D,i.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),c.setClear(1),l.setClear(0),Ce(i.DEPTH_TEST),c.setFunc(_o),Le(!1),C(Wl),Ce(i.CULL_FACE),he(di);function Ce(G){f[G]!==!0&&(i.enable(G),f[G]=!0)}function ke(G){f[G]!==!1&&(i.disable(G),f[G]=!1)}function Ge(G,we){return p[G]!==we?(i.bindFramebuffer(G,we),p[G]=we,n&&(G===i.DRAW_FRAMEBUFFER&&(p[i.FRAMEBUFFER]=we),G===i.FRAMEBUFFER&&(p[i.DRAW_FRAMEBUFFER]=we)),!0):!1}function D(G,we){let Se=x,Ve=!1;if(G)if(Se=g.get(we),Se===void 0&&(Se=[],g.set(we,Se)),G.isWebGLMultipleRenderTargets){let Oe=G.texture;if(Se.length!==Oe.length||Se[0]!==i.COLOR_ATTACHMENT0){for(let st=0,ct=Oe.length;st<ct;st++)Se[st]=i.COLOR_ATTACHMENT0+st;Se.length=Oe.length,Ve=!0}}else Se[0]!==i.COLOR_ATTACHMENT0&&(Se[0]=i.COLOR_ATTACHMENT0,Ve=!0);else Se[0]!==i.BACK&&(Se[0]=i.BACK,Ve=!0);Ve&&(t.isWebGL2?i.drawBuffers(Se):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(Se))}function fe(G){return m!==G?(i.useProgram(G),m=G,!0):!1}let se={[Di]:i.FUNC_ADD,[md]:i.FUNC_SUBTRACT,[gd]:i.FUNC_REVERSE_SUBTRACT};if(n)se[ql]=i.MIN,se[Zl]=i.MAX;else{let G=e.get("EXT_blend_minmax");G!==null&&(se[ql]=G.MIN_EXT,se[Zl]=G.MAX_EXT)}let ve={[xd]:i.ZERO,[yd]:i.ONE,[_d]:i.SRC_COLOR,[nc]:i.SRC_ALPHA,[Ad]:i.SRC_ALPHA_SATURATE,[Sd]:i.DST_COLOR,[vd]:i.DST_ALPHA,[bd]:i.ONE_MINUS_SRC_COLOR,[ic]:i.ONE_MINUS_SRC_ALPHA,[wd]:i.ONE_MINUS_DST_COLOR,[Md]:i.ONE_MINUS_DST_ALPHA,[Ed]:i.CONSTANT_COLOR,[Td]:i.ONE_MINUS_CONSTANT_COLOR,[Cd]:i.CONSTANT_ALPHA,[Rd]:i.ONE_MINUS_CONSTANT_ALPHA};function he(G,we,Se,Ve,Oe,st,ct,vt,Tt,$e){if(G===di){d===!0&&(ke(i.BLEND),d=!1);return}if(d===!1&&(Ce(i.BLEND),d=!0),G!==pd){if(G!==_||$e!==L){if((y!==Di||E!==Di)&&(i.blendEquation(i.FUNC_ADD),y=Di,E=Di),$e)switch(G){case ws:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ut:i.blendFunc(i.ONE,i.ONE);break;case Xl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Yl:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:break}else switch(G){case ws:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ut:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Xl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Yl:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:break}b=null,A=null,T=null,P=null,v.set(0,0,0),M=0,_=G,L=$e}return}Oe=Oe||we,st=st||Se,ct=ct||Ve,(we!==y||Oe!==E)&&(i.blendEquationSeparate(se[we],se[Oe]),y=we,E=Oe),(Se!==b||Ve!==A||st!==T||ct!==P)&&(i.blendFuncSeparate(ve[Se],ve[Ve],ve[st],ve[ct]),b=Se,A=Ve,T=st,P=ct),(vt.equals(v)===!1||Tt!==M)&&(i.blendColor(vt.r,vt.g,vt.b,Tt),v.copy(vt),M=Tt),_=G,L=!1}function Ue(G,we){G.side===kt?ke(i.CULL_FACE):Ce(i.CULL_FACE);let Se=G.side===en;we&&(Se=!Se),Le(Se),G.blending===ws&&G.transparent===!1?he(di):he(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),c.setFunc(G.depthFunc),c.setTest(G.depthTest),c.setMask(G.depthWrite),a.setMask(G.colorWrite);let Ve=G.stencilWrite;l.setTest(Ve),Ve&&(l.setMask(G.stencilWriteMask),l.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),l.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),S(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?Ce(i.SAMPLE_ALPHA_TO_COVERAGE):ke(i.SAMPLE_ALPHA_TO_COVERAGE)}function Le(G){k!==G&&(G?i.frontFace(i.CW):i.frontFace(i.CCW),k=G)}function C(G){G!==fd?(Ce(i.CULL_FACE),G!==ee&&(G===Wl?i.cullFace(i.BACK):G===dd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ke(i.CULL_FACE),ee=G}function w(G){G!==I&&(q&&i.lineWidth(G),I=G)}function S(G,we,Se){G?(Ce(i.POLYGON_OFFSET_FILL),(z!==we||B!==Se)&&(i.polygonOffset(we,Se),z=we,B=Se)):ke(i.POLYGON_OFFSET_FILL)}function U(G){G?Ce(i.SCISSOR_TEST):ke(i.SCISSOR_TEST)}function O(G){G===void 0&&(G=i.TEXTURE0+Z-1),W!==G&&(i.activeTexture(G),W=G)}function V(G,we,Se){Se===void 0&&(W===null?Se=i.TEXTURE0+Z-1:Se=W);let Ve=j[Se];Ve===void 0&&(Ve={type:void 0,texture:void 0},j[Se]=Ve),(Ve.type!==G||Ve.texture!==we)&&(W!==Se&&(i.activeTexture(Se),W=Se),i.bindTexture(G,we||be[G]),Ve.type=G,Ve.texture=we)}function ae(){let G=j[W];G!==void 0&&G.type!==void 0&&(i.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function ge(){try{i.compressedTexImage2D.apply(i,arguments)}catch{}}function xe(){try{i.compressedTexImage3D.apply(i,arguments)}catch{}}function De(){try{i.texSubImage2D.apply(i,arguments)}catch{}}function Ye(){try{i.texSubImage3D.apply(i,arguments)}catch{}}function ce(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch{}}function Ie(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch{}}function Q(){try{i.texStorage2D.apply(i,arguments)}catch{}}function He(){try{i.texStorage3D.apply(i,arguments)}catch{}}function ue(){try{i.texImage2D.apply(i,arguments)}catch{}}function Te(){try{i.texImage3D.apply(i,arguments)}catch{}}function ze(G){de.equals(G)===!1&&(i.scissor(G.x,G.y,G.z,G.w),de.copy(G))}function Ze(G){ye.equals(G)===!1&&(i.viewport(G.x,G.y,G.z,G.w),ye.copy(G))}function Ke(G,we){let Se=u.get(we);Se===void 0&&(Se=new WeakMap,u.set(we,Se));let Ve=Se.get(G);Ve===void 0&&(Ve=i.getUniformBlockIndex(we,G.name),Se.set(G,Ve))}function Ne(G,we){let Ve=u.get(we).get(G);h.get(we)!==Ve&&(i.uniformBlockBinding(we,Ve,G.__bindingPointIndex),h.set(we,Ve))}function _e(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),n===!0&&(i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null)),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),f={},W=null,j={},p={},g=new WeakMap,x=[],m=null,d=!1,_=null,y=null,b=null,A=null,E=null,T=null,P=null,v=new Be(0,0,0),M=0,L=!1,k=null,ee=null,I=null,z=null,B=null,de.set(0,0,i.canvas.width,i.canvas.height),ye.set(0,0,i.canvas.width,i.canvas.height),a.reset(),c.reset(),l.reset()}return{buffers:{color:a,depth:c,stencil:l},enable:Ce,disable:ke,bindFramebuffer:Ge,drawBuffers:D,useProgram:fe,setBlending:he,setMaterial:Ue,setFlipSided:Le,setCullFace:C,setLineWidth:w,setPolygonOffset:S,setScissorTest:U,activeTexture:O,bindTexture:V,unbindTexture:ae,compressedTexImage2D:ge,compressedTexImage3D:xe,texImage2D:ue,texImage3D:Te,updateUBOMapping:Ke,uniformBlockBinding:Ne,texStorage2D:Q,texStorage3D:He,texSubImage2D:De,texSubImage3D:Ye,compressedTexSubImage2D:ce,compressedTexSubImage3D:Ie,scissor:ze,viewport:Ze,reset:_e}}function $1(i,e,t,n,s,r,o){let a=s.isWebGL2,c=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,u,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,w){return p?new OffscreenCanvas(C,w):Eo("canvas")}function x(C,w,S,U){let O=1;if((C.width>U||C.height>U)&&(O=U/Math.max(C.width,C.height)),O<1||w===!0)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap){let V=w?hc:Math.floor,ae=V(O*C.width),ge=V(O*C.height);u===void 0&&(u=g(ae,ge));let xe=S?g(ae,ge):u;return xe.width=ae,xe.height=ge,xe.getContext("2d").drawImage(C,0,0,ae,ge),xe}else return"data"in C,C;return C}function m(C){return Eh(C.width)&&Eh(C.height)}function d(C){return a?!1:C.wrapS!==on||C.wrapT!==on||C.minFilter!==rn&&C.minFilter!==_n}function _(C,w){return C.generateMipmaps&&w&&C.minFilter!==rn&&C.minFilter!==_n}function y(C){i.generateMipmap(C)}function b(C,w,S,U,O=!1){if(a===!1)return w;if(C!==null&&i[C]!==void 0)return i[C];let V=w;if(w===i.RED&&(S===i.FLOAT&&(V=i.R32F),S===i.HALF_FLOAT&&(V=i.R16F),S===i.UNSIGNED_BYTE&&(V=i.R8)),w===i.RED_INTEGER&&(S===i.UNSIGNED_BYTE&&(V=i.R8UI),S===i.UNSIGNED_SHORT&&(V=i.R16UI),S===i.UNSIGNED_INT&&(V=i.R32UI),S===i.BYTE&&(V=i.R8I),S===i.SHORT&&(V=i.R16I),S===i.INT&&(V=i.R32I)),w===i.RG&&(S===i.FLOAT&&(V=i.RG32F),S===i.HALF_FLOAT&&(V=i.RG16F),S===i.UNSIGNED_BYTE&&(V=i.RG8)),w===i.RGBA){let ae=O?Mo:_t.getTransfer(U);S===i.FLOAT&&(V=i.RGBA32F),S===i.HALF_FLOAT&&(V=i.RGBA16F),S===i.UNSIGNED_BYTE&&(V=ae===wt?i.SRGB8_ALPHA8:i.RGBA8),S===i.UNSIGNED_SHORT_4_4_4_4&&(V=i.RGBA4),S===i.UNSIGNED_SHORT_5_5_5_1&&(V=i.RGB5_A1)}return(V===i.R16F||V===i.R32F||V===i.RG16F||V===i.RG32F||V===i.RGBA16F||V===i.RGBA32F)&&e.get("EXT_color_buffer_float"),V}function A(C,w,S){return _(C,S)===!0||C.isFramebufferTexture&&C.minFilter!==rn&&C.minFilter!==_n?Math.log2(Math.max(w.width,w.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?w.mipmaps.length:1}function E(C){return C===rn||C===Kl||C===ba?i.NEAREST:i.LINEAR}function T(C){let w=C.target;w.removeEventListener("dispose",T),v(w),w.isVideoTexture&&h.delete(w)}function P(C){let w=C.target;w.removeEventListener("dispose",P),L(w)}function v(C){let w=n.get(C);if(w.__webglInit===void 0)return;let S=C.source,U=f.get(S);if(U){let O=U[w.__cacheKey];O.usedTimes--,O.usedTimes===0&&M(C),Object.keys(U).length===0&&f.delete(S)}n.remove(C)}function M(C){let w=n.get(C);i.deleteTexture(w.__webglTexture);let S=C.source,U=f.get(S);delete U[w.__cacheKey],o.memory.textures--}function L(C){let w=C.texture,S=n.get(C),U=n.get(w);if(U.__webglTexture!==void 0&&(i.deleteTexture(U.__webglTexture),o.memory.textures--),C.depthTexture&&C.depthTexture.dispose(),C.isWebGLCubeRenderTarget)for(let O=0;O<6;O++){if(Array.isArray(S.__webglFramebuffer[O]))for(let V=0;V<S.__webglFramebuffer[O].length;V++)i.deleteFramebuffer(S.__webglFramebuffer[O][V]);else i.deleteFramebuffer(S.__webglFramebuffer[O]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[O])}else{if(Array.isArray(S.__webglFramebuffer))for(let O=0;O<S.__webglFramebuffer.length;O++)i.deleteFramebuffer(S.__webglFramebuffer[O]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let O=0;O<S.__webglColorRenderbuffer.length;O++)S.__webglColorRenderbuffer[O]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[O]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}if(C.isWebGLMultipleRenderTargets)for(let O=0,V=w.length;O<V;O++){let ae=n.get(w[O]);ae.__webglTexture&&(i.deleteTexture(ae.__webglTexture),o.memory.textures--),n.remove(w[O])}n.remove(w),n.remove(C)}let k=0;function ee(){k=0}function I(){let C=k;return C>=s.maxTextures,k+=1,C}function z(C){let w=[];return w.push(C.wrapS),w.push(C.wrapT),w.push(C.wrapR||0),w.push(C.magFilter),w.push(C.minFilter),w.push(C.anisotropy),w.push(C.internalFormat),w.push(C.format),w.push(C.type),w.push(C.generateMipmaps),w.push(C.premultiplyAlpha),w.push(C.flipY),w.push(C.unpackAlignment),w.push(C.colorSpace),w.join()}function B(C,w){let S=n.get(C);if(C.isVideoTexture&&Ue(C),C.isRenderTargetTexture===!1&&C.version>0&&S.__version!==C.version){let U=C.image;if(U!==null){if(U.complete!==!1){de(S,C,w);return}}}t.bindTexture(i.TEXTURE_2D,S.__webglTexture,i.TEXTURE0+w)}function Z(C,w){let S=n.get(C);if(C.version>0&&S.__version!==C.version){de(S,C,w);return}t.bindTexture(i.TEXTURE_2D_ARRAY,S.__webglTexture,i.TEXTURE0+w)}function q(C,w){let S=n.get(C);if(C.version>0&&S.__version!==C.version){de(S,C,w);return}t.bindTexture(i.TEXTURE_3D,S.__webglTexture,i.TEXTURE0+w)}function F(C,w){let S=n.get(C);if(C.version>0&&S.__version!==C.version){ye(S,C,w);return}t.bindTexture(i.TEXTURE_CUBE_MAP,S.__webglTexture,i.TEXTURE0+w)}let J={[xi]:i.REPEAT,[on]:i.CLAMP_TO_EDGE,[oc]:i.MIRRORED_REPEAT},W={[rn]:i.NEAREST,[Kl]:i.NEAREST_MIPMAP_NEAREST,[ba]:i.NEAREST_MIPMAP_LINEAR,[_n]:i.LINEAR,[Wd]:i.LINEAR_MIPMAP_NEAREST,[gr]:i.LINEAR_MIPMAP_LINEAR},j={[np]:i.NEVER,[cp]:i.ALWAYS,[ip]:i.LESS,[Nu]:i.LEQUAL,[sp]:i.EQUAL,[ap]:i.GEQUAL,[rp]:i.GREATER,[op]:i.NOTEQUAL};function K(C,w,S){if(S?(i.texParameteri(C,i.TEXTURE_WRAP_S,J[w.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,J[w.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,J[w.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,W[w.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,W[w.minFilter])):(i.texParameteri(C,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(C,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,i.CLAMP_TO_EDGE),w.wrapS!==on||w.wrapT,i.texParameteri(C,i.TEXTURE_MAG_FILTER,E(w.magFilter)),i.texParameteri(C,i.TEXTURE_MIN_FILTER,E(w.minFilter)),w.minFilter!==rn&&w.minFilter),w.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,j[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let U=e.get("EXT_texture_filter_anisotropic");if(w.magFilter===rn||w.minFilter!==ba&&w.minFilter!==gr||w.type===fi&&e.has("OES_texture_float_linear")===!1||a===!1&&w.type===xr&&e.has("OES_texture_half_float_linear")===!1)return;(w.anisotropy>1||n.get(w).__currentAnisotropy)&&(i.texParameterf(C,U.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy)}}function X(C,w){let S=!1;C.__webglInit===void 0&&(C.__webglInit=!0,w.addEventListener("dispose",T));let U=w.source,O=f.get(U);O===void 0&&(O={},f.set(U,O));let V=z(w);if(V!==C.__cacheKey){O[V]===void 0&&(O[V]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,S=!0),O[V].usedTimes++;let ae=O[C.__cacheKey];ae!==void 0&&(O[C.__cacheKey].usedTimes--,ae.usedTimes===0&&M(w)),C.__cacheKey=V,C.__webglTexture=O[V].texture}return S}function de(C,w,S){let U=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(U=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(U=i.TEXTURE_3D);let O=X(C,w),V=w.source;t.bindTexture(U,C.__webglTexture,i.TEXTURE0+S);let ae=n.get(V);if(V.version!==ae.__version||O===!0){t.activeTexture(i.TEXTURE0+S);let ge=_t.getPrimaries(_t.workingColorSpace),xe=w.colorSpace===bn?null:_t.getPrimaries(w.colorSpace),De=w.colorSpace===bn||ge===xe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,De);let Ye=d(w)&&m(w.image)===!1,ce=x(w.image,Ye,!1,s.maxTextureSize);ce=Le(w,ce);let Ie=m(ce)||a,Q=r.convert(w.format,w.colorSpace),He=r.convert(w.type),ue=b(w.internalFormat,Q,He,w.colorSpace,w.isVideoTexture);K(U,w,Ie);let Te,ze=w.mipmaps,Ze=a&&w.isVideoTexture!==!0&&ue!==Iu,Ke=ae.__version===void 0||O===!0,Ne=A(w,ce,Ie);if(w.isDepthTexture)ue=i.DEPTH_COMPONENT,a?w.type===fi?ue=i.DEPTH_COMPONENT32F:w.type===ui?ue=i.DEPTH_COMPONENT24:w.type===ki?ue=i.DEPTH24_STENCIL8:ue=i.DEPTH_COMPONENT16:w.type,w.format===Ui&&ue===i.DEPTH_COMPONENT&&w.type!==Jc&&w.type!==ui&&(w.type=ui,He=r.convert(w.type)),w.format===Rs&&ue===i.DEPTH_COMPONENT&&(ue=i.DEPTH_STENCIL,w.type!==ki&&(w.type=ki,He=r.convert(w.type))),Ke&&(Ze?t.texStorage2D(i.TEXTURE_2D,1,ue,ce.width,ce.height):t.texImage2D(i.TEXTURE_2D,0,ue,ce.width,ce.height,0,Q,He,null));else if(w.isDataTexture)if(ze.length>0&&Ie){Ze&&Ke&&t.texStorage2D(i.TEXTURE_2D,Ne,ue,ze[0].width,ze[0].height);for(let _e=0,G=ze.length;_e<G;_e++)Te=ze[_e],Ze?t.texSubImage2D(i.TEXTURE_2D,_e,0,0,Te.width,Te.height,Q,He,Te.data):t.texImage2D(i.TEXTURE_2D,_e,ue,Te.width,Te.height,0,Q,He,Te.data);w.generateMipmaps=!1}else Ze?(Ke&&t.texStorage2D(i.TEXTURE_2D,Ne,ue,ce.width,ce.height),t.texSubImage2D(i.TEXTURE_2D,0,0,0,ce.width,ce.height,Q,He,ce.data)):t.texImage2D(i.TEXTURE_2D,0,ue,ce.width,ce.height,0,Q,He,ce.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Ze&&Ke&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ne,ue,ze[0].width,ze[0].height,ce.depth);for(let _e=0,G=ze.length;_e<G;_e++)Te=ze[_e],w.format!==Tn?Q!==null&&(Ze?t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,_e,0,0,0,Te.width,Te.height,ce.depth,Q,Te.data,0,0):t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,_e,ue,Te.width,Te.height,ce.depth,0,Te.data,0,0)):Ze?t.texSubImage3D(i.TEXTURE_2D_ARRAY,_e,0,0,0,Te.width,Te.height,ce.depth,Q,He,Te.data):t.texImage3D(i.TEXTURE_2D_ARRAY,_e,ue,Te.width,Te.height,ce.depth,0,Q,He,Te.data)}else{Ze&&Ke&&t.texStorage2D(i.TEXTURE_2D,Ne,ue,ze[0].width,ze[0].height);for(let _e=0,G=ze.length;_e<G;_e++)Te=ze[_e],w.format!==Tn?Q!==null&&(Ze?t.compressedTexSubImage2D(i.TEXTURE_2D,_e,0,0,Te.width,Te.height,Q,Te.data):t.compressedTexImage2D(i.TEXTURE_2D,_e,ue,Te.width,Te.height,0,Te.data)):Ze?t.texSubImage2D(i.TEXTURE_2D,_e,0,0,Te.width,Te.height,Q,He,Te.data):t.texImage2D(i.TEXTURE_2D,_e,ue,Te.width,Te.height,0,Q,He,Te.data)}else if(w.isDataArrayTexture)Ze?(Ke&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ne,ue,ce.width,ce.height,ce.depth),t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ce.width,ce.height,ce.depth,Q,He,ce.data)):t.texImage3D(i.TEXTURE_2D_ARRAY,0,ue,ce.width,ce.height,ce.depth,0,Q,He,ce.data);else if(w.isData3DTexture)Ze?(Ke&&t.texStorage3D(i.TEXTURE_3D,Ne,ue,ce.width,ce.height,ce.depth),t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ce.width,ce.height,ce.depth,Q,He,ce.data)):t.texImage3D(i.TEXTURE_3D,0,ue,ce.width,ce.height,ce.depth,0,Q,He,ce.data);else if(w.isFramebufferTexture){if(Ke)if(Ze)t.texStorage2D(i.TEXTURE_2D,Ne,ue,ce.width,ce.height);else{let _e=ce.width,G=ce.height;for(let we=0;we<Ne;we++)t.texImage2D(i.TEXTURE_2D,we,ue,_e,G,0,Q,He,null),_e>>=1,G>>=1}}else if(ze.length>0&&Ie){Ze&&Ke&&t.texStorage2D(i.TEXTURE_2D,Ne,ue,ze[0].width,ze[0].height);for(let _e=0,G=ze.length;_e<G;_e++)Te=ze[_e],Ze?t.texSubImage2D(i.TEXTURE_2D,_e,0,0,Q,He,Te):t.texImage2D(i.TEXTURE_2D,_e,ue,Q,He,Te);w.generateMipmaps=!1}else Ze?(Ke&&t.texStorage2D(i.TEXTURE_2D,Ne,ue,ce.width,ce.height),t.texSubImage2D(i.TEXTURE_2D,0,0,0,Q,He,ce)):t.texImage2D(i.TEXTURE_2D,0,ue,Q,He,ce);_(w,Ie)&&y(U),ae.__version=V.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function ye(C,w,S){if(w.image.length!==6)return;let U=X(C,w),O=w.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+S);let V=n.get(O);if(O.version!==V.__version||U===!0){t.activeTexture(i.TEXTURE0+S);let ae=_t.getPrimaries(_t.workingColorSpace),ge=w.colorSpace===bn?null:_t.getPrimaries(w.colorSpace),xe=w.colorSpace===bn||ae===ge?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,xe);let De=w.isCompressedTexture||w.image[0].isCompressedTexture,Ye=w.image[0]&&w.image[0].isDataTexture,ce=[];for(let _e=0;_e<6;_e++)!De&&!Ye?ce[_e]=x(w.image[_e],!1,!0,s.maxCubemapSize):ce[_e]=Ye?w.image[_e].image:w.image[_e],ce[_e]=Le(w,ce[_e]);let Ie=ce[0],Q=m(Ie)||a,He=r.convert(w.format,w.colorSpace),ue=r.convert(w.type),Te=b(w.internalFormat,He,ue,w.colorSpace),ze=a&&w.isVideoTexture!==!0,Ze=V.__version===void 0||U===!0,Ke=A(w,Ie,Q);K(i.TEXTURE_CUBE_MAP,w,Q);let Ne;if(De){ze&&Ze&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ke,Te,Ie.width,Ie.height);for(let _e=0;_e<6;_e++){Ne=ce[_e].mipmaps;for(let G=0;G<Ne.length;G++){let we=Ne[G];w.format!==Tn?He!==null&&(ze?t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,G,0,0,we.width,we.height,He,we.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,G,Te,we.width,we.height,0,we.data)):ze?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,G,0,0,we.width,we.height,He,ue,we.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,G,Te,we.width,we.height,0,He,ue,we.data)}}}else{Ne=w.mipmaps,ze&&Ze&&(Ne.length>0&&Ke++,t.texStorage2D(i.TEXTURE_CUBE_MAP,Ke,Te,ce[0].width,ce[0].height));for(let _e=0;_e<6;_e++)if(Ye){ze?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,ce[_e].width,ce[_e].height,He,ue,ce[_e].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,Te,ce[_e].width,ce[_e].height,0,He,ue,ce[_e].data);for(let G=0;G<Ne.length;G++){let Se=Ne[G].image[_e].image;ze?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,G+1,0,0,Se.width,Se.height,He,ue,Se.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,G+1,Te,Se.width,Se.height,0,He,ue,Se.data)}}else{ze?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,He,ue,ce[_e]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,Te,He,ue,ce[_e]);for(let G=0;G<Ne.length;G++){let we=Ne[G];ze?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,G+1,0,0,He,ue,we.image[_e]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,G+1,Te,He,ue,we.image[_e])}}}_(w,Q)&&y(i.TEXTURE_CUBE_MAP),V.__version=O.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function oe(C,w,S,U,O,V){let ae=r.convert(S.format,S.colorSpace),ge=r.convert(S.type),xe=b(S.internalFormat,ae,ge,S.colorSpace);if(!n.get(w).__hasExternalTextures){let Ye=Math.max(1,w.width>>V),ce=Math.max(1,w.height>>V);O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?t.texImage3D(O,V,xe,Ye,ce,w.depth,0,ae,ge,null):t.texImage2D(O,V,xe,Ye,ce,0,ae,ge,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),he(w)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,U,O,n.get(S).__webglTexture,0,ve(w)):(O===i.TEXTURE_2D||O>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&O<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,U,O,n.get(S).__webglTexture,V),t.bindFramebuffer(i.FRAMEBUFFER,null)}function be(C,w,S){if(i.bindRenderbuffer(i.RENDERBUFFER,C),w.depthBuffer&&!w.stencilBuffer){let U=a===!0?i.DEPTH_COMPONENT24:i.DEPTH_COMPONENT16;if(S||he(w)){let O=w.depthTexture;O&&O.isDepthTexture&&(O.type===fi?U=i.DEPTH_COMPONENT32F:O.type===ui&&(U=i.DEPTH_COMPONENT24));let V=ve(w);he(w)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,V,U,w.width,w.height):i.renderbufferStorageMultisample(i.RENDERBUFFER,V,U,w.width,w.height)}else i.renderbufferStorage(i.RENDERBUFFER,U,w.width,w.height);i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.RENDERBUFFER,C)}else if(w.depthBuffer&&w.stencilBuffer){let U=ve(w);S&&he(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,U,i.DEPTH24_STENCIL8,w.width,w.height):he(w)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,U,i.DEPTH24_STENCIL8,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,i.DEPTH_STENCIL,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.RENDERBUFFER,C)}else{let U=w.isWebGLMultipleRenderTargets===!0?w.texture:[w.texture];for(let O=0;O<U.length;O++){let V=U[O],ae=r.convert(V.format,V.colorSpace),ge=r.convert(V.type),xe=b(V.internalFormat,ae,ge,V.colorSpace),De=ve(w);S&&he(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,De,xe,w.width,w.height):he(w)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,De,xe,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,xe,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ce(C,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(w.depthTexture).__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),B(w.depthTexture,0);let U=n.get(w.depthTexture).__webglTexture,O=ve(w);if(w.depthTexture.format===Ui)he(w)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,U,0,O):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,U,0);else if(w.depthTexture.format===Rs)he(w)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,U,0,O):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,U,0);else throw new Error("Unknown depthTexture format")}function ke(C){let w=n.get(C),S=C.isWebGLCubeRenderTarget===!0;if(C.depthTexture&&!w.__autoAllocateDepthBuffer){if(S)throw new Error("target.depthTexture not supported in Cube render targets");Ce(w.__webglFramebuffer,C)}else if(S){w.__webglDepthbuffer=[];for(let U=0;U<6;U++)t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[U]),w.__webglDepthbuffer[U]=i.createRenderbuffer(),be(w.__webglDepthbuffer[U],C,!1)}else t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer=i.createRenderbuffer(),be(w.__webglDepthbuffer,C,!1);t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ge(C,w,S){let U=n.get(C);w!==void 0&&oe(U.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),S!==void 0&&ke(C)}function D(C){let w=C.texture,S=n.get(C),U=n.get(w);C.addEventListener("dispose",P),C.isWebGLMultipleRenderTargets!==!0&&(U.__webglTexture===void 0&&(U.__webglTexture=i.createTexture()),U.__version=w.version,o.memory.textures++);let O=C.isWebGLCubeRenderTarget===!0,V=C.isWebGLMultipleRenderTargets===!0,ae=m(C)||a;if(O){S.__webglFramebuffer=[];for(let ge=0;ge<6;ge++)if(a&&w.mipmaps&&w.mipmaps.length>0){S.__webglFramebuffer[ge]=[];for(let xe=0;xe<w.mipmaps.length;xe++)S.__webglFramebuffer[ge][xe]=i.createFramebuffer()}else S.__webglFramebuffer[ge]=i.createFramebuffer()}else{if(a&&w.mipmaps&&w.mipmaps.length>0){S.__webglFramebuffer=[];for(let ge=0;ge<w.mipmaps.length;ge++)S.__webglFramebuffer[ge]=i.createFramebuffer()}else S.__webglFramebuffer=i.createFramebuffer();if(V&&s.drawBuffers){let ge=C.texture;for(let xe=0,De=ge.length;xe<De;xe++){let Ye=n.get(ge[xe]);Ye.__webglTexture===void 0&&(Ye.__webglTexture=i.createTexture(),o.memory.textures++)}}if(a&&C.samples>0&&he(C)===!1){let ge=V?w:[w];S.__webglMultisampledFramebuffer=i.createFramebuffer(),S.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,S.__webglMultisampledFramebuffer);for(let xe=0;xe<ge.length;xe++){let De=ge[xe];S.__webglColorRenderbuffer[xe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,S.__webglColorRenderbuffer[xe]);let Ye=r.convert(De.format,De.colorSpace),ce=r.convert(De.type),Ie=b(De.internalFormat,Ye,ce,De.colorSpace,C.isXRRenderTarget===!0),Q=ve(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,Q,Ie,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.RENDERBUFFER,S.__webglColorRenderbuffer[xe])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(S.__webglDepthRenderbuffer=i.createRenderbuffer(),be(S.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(O){t.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture),K(i.TEXTURE_CUBE_MAP,w,ae);for(let ge=0;ge<6;ge++)if(a&&w.mipmaps&&w.mipmaps.length>0)for(let xe=0;xe<w.mipmaps.length;xe++)oe(S.__webglFramebuffer[ge][xe],C,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,xe);else oe(S.__webglFramebuffer[ge],C,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0);_(w,ae)&&y(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(V){let ge=C.texture;for(let xe=0,De=ge.length;xe<De;xe++){let Ye=ge[xe],ce=n.get(Ye);t.bindTexture(i.TEXTURE_2D,ce.__webglTexture),K(i.TEXTURE_2D,Ye,ae),oe(S.__webglFramebuffer,C,Ye,i.COLOR_ATTACHMENT0+xe,i.TEXTURE_2D,0),_(Ye,ae)&&y(i.TEXTURE_2D)}t.unbindTexture()}else{let ge=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&a&&(ge=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ge,U.__webglTexture),K(ge,w,ae),a&&w.mipmaps&&w.mipmaps.length>0)for(let xe=0;xe<w.mipmaps.length;xe++)oe(S.__webglFramebuffer[xe],C,w,i.COLOR_ATTACHMENT0,ge,xe);else oe(S.__webglFramebuffer,C,w,i.COLOR_ATTACHMENT0,ge,0);_(w,ae)&&y(ge),t.unbindTexture()}C.depthBuffer&&ke(C)}function fe(C){let w=m(C)||a,S=C.isWebGLMultipleRenderTargets===!0?C.texture:[C.texture];for(let U=0,O=S.length;U<O;U++){let V=S[U];if(_(V,w)){let ae=C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,ge=n.get(V).__webglTexture;t.bindTexture(ae,ge),y(ae),t.unbindTexture()}}}function se(C){if(a&&C.samples>0&&he(C)===!1){let w=C.isWebGLMultipleRenderTargets?C.texture:[C.texture],S=C.width,U=C.height,O=i.COLOR_BUFFER_BIT,V=[],ae=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ge=n.get(C),xe=C.isWebGLMultipleRenderTargets===!0;if(xe)for(let De=0;De<w.length;De++)t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ge.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ge.__webglFramebuffer);for(let De=0;De<w.length;De++){V.push(i.COLOR_ATTACHMENT0+De),C.depthBuffer&&V.push(ae);let Ye=ge.__ignoreDepthValues!==void 0?ge.__ignoreDepthValues:!1;if(Ye===!1&&(C.depthBuffer&&(O|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&(O|=i.STENCIL_BUFFER_BIT)),xe&&i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ge.__webglColorRenderbuffer[De]),Ye===!0&&(i.invalidateFramebuffer(i.READ_FRAMEBUFFER,[ae]),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[ae])),xe){let ce=n.get(w[De]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ce,0)}i.blitFramebuffer(0,0,S,U,0,0,S,U,O,i.NEAREST),l&&i.invalidateFramebuffer(i.READ_FRAMEBUFFER,V)}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),xe)for(let De=0;De<w.length;De++){t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.RENDERBUFFER,ge.__webglColorRenderbuffer[De]);let Ye=n.get(w[De]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.TEXTURE_2D,Ye,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ge.__webglMultisampledFramebuffer)}}function ve(C){return Math.min(s.maxSamples,C.samples)}function he(C){let w=n.get(C);return a&&C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Ue(C){let w=o.render.frame;h.get(C)!==w&&(h.set(C,w),C.update())}function Le(C,w){let S=C.colorSpace,U=C.format,O=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||C.format===cc||S!==jn&&S!==bn&&_t.getTransfer(S)===wt&&a===!1&&(e.has("EXT_sRGB")===!0&&U===Tn?(C.format=cc,C.minFilter=_n,C.generateMipmaps=!1):w=To.sRGBToLinear(w)),w}this.allocateTextureUnit=I,this.resetTextureUnits=ee,this.setTexture2D=B,this.setTexture2DArray=Z,this.setTexture3D=q,this.setTextureCube=F,this.rebindTextures=Ge,this.setupRenderTarget=D,this.updateRenderTargetMipmap=fe,this.updateMultisampleRenderTarget=se,this.setupDepthRenderbuffer=ke,this.setupFrameBufferTexture=oe,this.useMultisampledRTT=he}function j1(i,e,t){let n=t.isWebGL2;function s(r,o=bn){let a,c=_t.getTransfer(o);if(r===mi)return i.UNSIGNED_BYTE;if(r===Eu)return i.UNSIGNED_SHORT_4_4_4_4;if(r===Tu)return i.UNSIGNED_SHORT_5_5_5_1;if(r===Xd)return i.BYTE;if(r===Yd)return i.SHORT;if(r===Jc)return i.UNSIGNED_SHORT;if(r===Au)return i.INT;if(r===ui)return i.UNSIGNED_INT;if(r===fi)return i.FLOAT;if(r===xr)return n?i.HALF_FLOAT:(a=e.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===qd)return i.ALPHA;if(r===Tn)return i.RGBA;if(r===Zd)return i.LUMINANCE;if(r===Kd)return i.LUMINANCE_ALPHA;if(r===Ui)return i.DEPTH_COMPONENT;if(r===Rs)return i.DEPTH_STENCIL;if(r===cc)return a=e.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===Jd)return i.RED;if(r===Cu)return i.RED_INTEGER;if(r===$d)return i.RG;if(r===Ru)return i.RG_INTEGER;if(r===Pu)return i.RGBA_INTEGER;if(r===va||r===Ma||r===Sa||r===wa)if(c===wt)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===va)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Ma)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Sa)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===wa)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===va)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Ma)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Sa)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===wa)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Jl||r===$l||r===jl||r===Ql)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===Jl)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===$l)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===jl)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Ql)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Iu)return a=e.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===eh||r===th)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(r===eh)return c===wt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===th)return c===wt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===nh||r===ih||r===sh||r===rh||r===oh||r===ah||r===ch||r===lh||r===hh||r===uh||r===fh||r===dh||r===ph||r===mh)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(r===nh)return c===wt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===ih)return c===wt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===sh)return c===wt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===rh)return c===wt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===oh)return c===wt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===ah)return c===wt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===ch)return c===wt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===lh)return c===wt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===hh)return c===wt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===uh)return c===wt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===fh)return c===wt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===dh)return c===wt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===ph)return c===wt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===mh)return c===wt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Aa||r===gh||r===xh)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(r===Aa)return c===wt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===gh)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===xh)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===jd||r===yh||r===_h||r===bh)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(r===Aa)return a.COMPRESSED_RED_RGTC1_EXT;if(r===yh)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===_h)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===bh)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===ki?n?i.UNSIGNED_INT_24_8:(a=e.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):i[r]!==void 0?i[r]:null}return{convert:s}}var Sc=class extends Jt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},At=class extends Pt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Q1={type:"move"},fr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new At,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new At,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new At,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),d=this._getHandJoint(l,x);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),p=.02,g=.005;l.inputState.pinching&&f>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Q1)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new At;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},wc=class extends yi{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,p=null,g=null,x=t.getContextAttributes(),m=null,d=null,_=[],y=[],b=new Ae,A=null,E=new Jt;E.layers.enable(1),E.viewport=new Yt;let T=new Jt;T.layers.enable(2),T.viewport=new Yt;let P=[E,T],v=new Sc;v.layers.enable(1),v.layers.enable(2);let M=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let X=_[K];return X===void 0&&(X=new fr,_[K]=X),X.getTargetRaySpace()},this.getControllerGrip=function(K){let X=_[K];return X===void 0&&(X=new fr,_[K]=X),X.getGripSpace()},this.getHand=function(K){let X=_[K];return X===void 0&&(X=new fr,_[K]=X),X.getHandSpace()};function k(K){let X=y.indexOf(K.inputSource);if(X===-1)return;let de=_[X];de!==void 0&&(de.update(K.inputSource,K.frame,l||o),de.dispatchEvent({type:K.type,data:K.inputSource}))}function ee(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",ee),s.removeEventListener("inputsourceschange",I);for(let K=0;K<_.length;K++){let X=y[K];X!==null&&(y[K]=null,_[K].disconnect(X))}M=null,L=null,e.setRenderTarget(m),p=null,f=null,u=null,s=null,d=null,j.stop(),n.isPresenting=!1,e.setPixelRatio(A),e.setSize(b.width,b.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting},this.setReferenceSpaceType=function(K){a=K,n.isPresenting},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(K){l=K},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(m=e.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",ee),s.addEventListener("inputsourceschange",I),x.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(b),s.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let X={antialias:s.renderState.layers===void 0?x.antialias:!0,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,X),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),d=new Qn(p.framebufferWidth,p.framebufferHeight,{format:Tn,type:mi,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil})}else{let X=null,de=null,ye=null;x.depth&&(ye=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,X=x.stencil?Rs:Ui,de=x.stencil?ki:ui);let oe={colorFormat:t.RGBA8,depthFormat:ye,scaleFactor:r};u=new XRWebGLBinding(s,t),f=u.createProjectionLayer(oe),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),d=new Qn(f.textureWidth,f.textureHeight,{format:Tn,type:mi,depthTexture:new Oo(f.textureWidth,f.textureHeight,de,void 0,void 0,void 0,void 0,void 0,void 0,X),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0});let be=e.properties.get(d);be.__ignoreDepthValues=f.ignoreDepthValues}d.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),j.setContext(s),j.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function I(K){for(let X=0;X<K.removed.length;X++){let de=K.removed[X],ye=y.indexOf(de);ye>=0&&(y[ye]=null,_[ye].disconnect(de))}for(let X=0;X<K.added.length;X++){let de=K.added[X],ye=y.indexOf(de);if(ye===-1){for(let be=0;be<_.length;be++)if(be>=y.length){y.push(de),ye=be;break}else if(y[be]===null){y[be]=de,ye=be;break}if(ye===-1)break}let oe=_[ye];oe&&oe.connect(de)}}let z=new H,B=new H;function Z(K,X,de){z.setFromMatrixPosition(X.matrixWorld),B.setFromMatrixPosition(de.matrixWorld);let ye=z.distanceTo(B),oe=X.projectionMatrix.elements,be=de.projectionMatrix.elements,Ce=oe[14]/(oe[10]-1),ke=oe[14]/(oe[10]+1),Ge=(oe[9]+1)/oe[5],D=(oe[9]-1)/oe[5],fe=(oe[8]-1)/oe[0],se=(be[8]+1)/be[0],ve=Ce*fe,he=Ce*se,Ue=ye/(-fe+se),Le=Ue*-fe;X.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(Le),K.translateZ(Ue),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert();let C=Ce+Ue,w=ke+Ue,S=ve-Le,U=he+(ye-Le),O=Ge*ke/w*C,V=D*ke/w*C;K.projectionMatrix.makePerspective(S,U,O,V,C,w),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}function q(K,X){X===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(X.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;v.near=T.near=E.near=K.near,v.far=T.far=E.far=K.far,(M!==v.near||L!==v.far)&&(s.updateRenderState({depthNear:v.near,depthFar:v.far}),M=v.near,L=v.far);let X=K.parent,de=v.cameras;q(v,X);for(let ye=0;ye<de.length;ye++)q(de[ye],X);de.length===2?Z(v,E,T):v.projectionMatrix.copy(E.projectionMatrix),F(K,v,X)};function F(K,X,de){de===null?K.matrix.copy(X.matrixWorld):(K.matrix.copy(de.matrixWorld),K.matrix.invert(),K.matrix.multiply(X.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(X.projectionMatrix),K.projectionMatrixInverse.copy(X.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=lc*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(f===null&&p===null))return c},this.setFoveation=function(K){c=K,f!==null&&(f.fixedFoveation=K),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=K)};let J=null;function W(K,X){if(h=X.getViewerPose(l||o),g=X,h!==null){let de=h.views;p!==null&&(e.setRenderTargetFramebuffer(d,p.framebuffer),e.setRenderTarget(d));let ye=!1;de.length!==v.cameras.length&&(v.cameras.length=0,ye=!0);for(let oe=0;oe<de.length;oe++){let be=de[oe],Ce=null;if(p!==null)Ce=p.getViewport(be);else{let Ge=u.getViewSubImage(f,be);Ce=Ge.viewport,oe===0&&(e.setRenderTargetTextures(d,Ge.colorTexture,f.ignoreDepthValues?void 0:Ge.depthStencilTexture),e.setRenderTarget(d))}let ke=P[oe];ke===void 0&&(ke=new Jt,ke.layers.enable(oe),ke.viewport=new Yt,P[oe]=ke),ke.matrix.fromArray(be.transform.matrix),ke.matrix.decompose(ke.position,ke.quaternion,ke.scale),ke.projectionMatrix.fromArray(be.projectionMatrix),ke.projectionMatrixInverse.copy(ke.projectionMatrix).invert(),ke.viewport.set(Ce.x,Ce.y,Ce.width,Ce.height),oe===0&&(v.matrix.copy(ke.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),ye===!0&&v.cameras.push(ke)}}for(let de=0;de<_.length;de++){let ye=y[de],oe=_[de];ye!==null&&oe!==void 0&&oe.update(ye,X,l||o)}J&&J(K,X),X.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:X}),g=null}let j=new Ou;j.setAnimationLoop(W),this.setAnimationLoop=function(K){J=K},this.dispose=function(){}}};function ex(i,e){function t(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,Fu(i)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,_,y,b){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),u(m,d)):d.isMeshPhongMaterial?(r(m,d),h(m,d)):d.isMeshStandardMaterial?(r(m,d),f(m,d),d.isMeshPhysicalMaterial&&p(m,d,b)):d.isMeshMatcapMaterial?(r(m,d),g(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),x(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(o(m,d),d.isLineDashedMaterial&&a(m,d)):d.isPointsMaterial?c(m,d,_,y):d.isSpriteMaterial?l(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,t(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===en&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,t(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===en&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,t(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,t(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let _=e.get(d).envMap;if(_&&(m.envMap.value=_,m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap){m.lightMap.value=d.lightMap;let y=i._useLegacyLights===!0?Math.PI:1;m.lightMapIntensity.value=d.lightMapIntensity*y,t(d.lightMap,m.lightMapTransform)}d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,m.aoMapTransform))}function o(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform))}function a(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function c(m,d,_,y){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*_,m.scale.value=y*.5,d.map&&(m.map.value=d.map,t(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function l(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function u(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function f(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,m.roughnessMapTransform)),e.get(d).envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,_){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===en&&m.clearcoatNormalScale.value.negate())),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function x(m,d){let _=e.get(d).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function tx(i,e,t,n){let s={},r={},o=[],a=t.isWebGL2?i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS):0;function c(_,y){let b=y.program;n.uniformBlockBinding(_,b)}function l(_,y){let b=s[_.id];b===void 0&&(g(_),b=h(_),s[_.id]=b,_.addEventListener("dispose",m));let A=y.program;n.updateUBOMapping(_,A);let E=e.render.frame;r[_.id]!==E&&(f(_),r[_.id]=E)}function h(_){let y=u();_.__bindingPointIndex=y;let b=i.createBuffer(),A=_.__size,E=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,A,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,b),b}function u(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return 0}function f(_){let y=s[_.id],b=_.uniforms,A=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let E=0,T=b.length;E<T;E++){let P=Array.isArray(b[E])?b[E]:[b[E]];for(let v=0,M=P.length;v<M;v++){let L=P[v];if(p(L,E,v,A)===!0){let k=L.__offset,ee=Array.isArray(L.value)?L.value:[L.value],I=0;for(let z=0;z<ee.length;z++){let B=ee[z],Z=x(B);typeof B=="number"||typeof B=="boolean"?(L.__data[0]=B,i.bufferSubData(i.UNIFORM_BUFFER,k+I,L.__data)):B.isMatrix3?(L.__data[0]=B.elements[0],L.__data[1]=B.elements[1],L.__data[2]=B.elements[2],L.__data[3]=0,L.__data[4]=B.elements[3],L.__data[5]=B.elements[4],L.__data[6]=B.elements[5],L.__data[7]=0,L.__data[8]=B.elements[6],L.__data[9]=B.elements[7],L.__data[10]=B.elements[8],L.__data[11]=0):(B.toArray(L.__data,I),I+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,k,L.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(_,y,b,A){let E=_.value,T=y+"_"+b;if(A[T]===void 0)return typeof E=="number"||typeof E=="boolean"?A[T]=E:A[T]=E.clone(),!0;{let P=A[T];if(typeof E=="number"||typeof E=="boolean"){if(P!==E)return A[T]=E,!0}else if(P.equals(E)===!1)return P.copy(E),!0}return!1}function g(_){let y=_.uniforms,b=0,A=16;for(let T=0,P=y.length;T<P;T++){let v=Array.isArray(y[T])?y[T]:[y[T]];for(let M=0,L=v.length;M<L;M++){let k=v[M],ee=Array.isArray(k.value)?k.value:[k.value];for(let I=0,z=ee.length;I<z;I++){let B=ee[I],Z=x(B),q=b%A;q!==0&&A-q<Z.boundary&&(b+=A-q),k.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=b,b+=Z.storage}}}let E=b%A;return E>0&&(b+=A-E),_.__size=b,_.__cache={},this}function x(_){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=48,y.storage=48):_.isMatrix4?(y.boundary=64,y.storage=64):_.isTexture,y}function m(_){let y=_.target;y.removeEventListener("dispose",m);let b=o.indexOf(y.__bindingPointIndex);o.splice(b,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function d(){for(let _ in s)i.deleteBuffer(s[_]);o=[],s={},r={}}return{bind:c,update:l,dispose:d}}var Oi=class{constructor(e={}){let{canvas:t=hp(),context:n=null,depth:s=!0,stencil:r=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=e;this.isWebGLRenderer=!0;let f;n!==null?f=n.getContextAttributes().alpha:f=o;let p=new Uint32Array(4),g=new Int32Array(4),x=null,m=null,d=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ht,this._useLegacyLights=!1,this.toneMapping=pi,this.toneMappingExposure=1;let y=this,b=!1,A=0,E=0,T=null,P=-1,v=null,M=new Yt,L=new Yt,k=null,ee=new Be(0),I=0,z=t.width,B=t.height,Z=1,q=null,F=null,J=new Yt(0,0,z,B),W=new Yt(0,0,z,B),j=!1,K=new yr,X=!1,de=!1,ye=null,oe=new dt,be=new Ae,Ce=new H,ke={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Ge(){return T===null?Z:1}let D=n;function fe(R,$){for(let te=0;te<R.length;te++){let re=R[te],ne=t.getContext(re,$);if(ne!==null)return ne}return null}try{let R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r160"),t.addEventListener("webglcontextlost",_e,!1),t.addEventListener("webglcontextrestored",G,!1),t.addEventListener("webglcontextcreationerror",we,!1),D===null){let $=["webgl2","webgl","experimental-webgl"];if(y.isWebGL1Renderer===!0&&$.shift(),D=fe($,R),D===null)throw fe($)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&D instanceof WebGLRenderingContext,D.getShaderPrecisionFormat===void 0&&(D.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(R){throw R}let se,ve,he,Ue,Le,C,w,S,U,O,V,ae,ge,xe,De,Ye,ce,Ie,Q,He,ue,Te,ze,Ze;function Ke(){se=new bg(D),ve=new pg(D,se,e),se.init(ve),Te=new j1(D,se,ve),he=new J1(D,se,ve),Ue=new Sg(D),Le=new O1,C=new $1(D,se,he,Le,ve,Te,Ue),w=new gg(y),S=new _g(y),U=new Ip(D,ve),ze=new fg(D,se,U,ve),O=new vg(D,U,Ue,ze),V=new Tg(D,O,U,Ue),Q=new Eg(D,ve,C),Ye=new mg(Le),ae=new F1(y,w,S,se,ve,ze,Ye),ge=new ex(y,Le),xe=new B1,De=new Y1(se,ve),Ie=new ug(y,w,S,he,V,f,c),ce=new K1(y,V,ve),Ze=new tx(D,Ue,ve,he),He=new dg(D,se,Ue,ve),ue=new Mg(D,se,Ue,ve),Ue.programs=ae.programs,y.capabilities=ve,y.extensions=se,y.properties=Le,y.renderLists=xe,y.shadowMap=ce,y.state=he,y.info=Ue}Ke();let Ne=new wc(y,D);this.xr=Ne,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let R=se.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=se.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return Z},this.setPixelRatio=function(R){R!==void 0&&(Z=R,this.setSize(z,B,!1))},this.getSize=function(R){return R.set(z,B)},this.setSize=function(R,$,te=!0){Ne.isPresenting||(z=R,B=$,t.width=Math.floor(R*Z),t.height=Math.floor($*Z),te===!0&&(t.style.width=R+"px",t.style.height=$+"px"),this.setViewport(0,0,R,$))},this.getDrawingBufferSize=function(R){return R.set(z*Z,B*Z).floor()},this.setDrawingBufferSize=function(R,$,te){z=R,B=$,Z=te,t.width=Math.floor(R*te),t.height=Math.floor($*te),this.setViewport(0,0,R,$)},this.getCurrentViewport=function(R){return R.copy(M)},this.getViewport=function(R){return R.copy(J)},this.setViewport=function(R,$,te,re){R.isVector4?J.set(R.x,R.y,R.z,R.w):J.set(R,$,te,re),he.viewport(M.copy(J).multiplyScalar(Z).floor())},this.getScissor=function(R){return R.copy(W)},this.setScissor=function(R,$,te,re){R.isVector4?W.set(R.x,R.y,R.z,R.w):W.set(R,$,te,re),he.scissor(L.copy(W).multiplyScalar(Z).floor())},this.getScissorTest=function(){return j},this.setScissorTest=function(R){he.setScissorTest(j=R)},this.setOpaqueSort=function(R){q=R},this.setTransparentSort=function(R){F=R},this.getClearColor=function(R){return R.copy(Ie.getClearColor())},this.setClearColor=function(){Ie.setClearColor.apply(Ie,arguments)},this.getClearAlpha=function(){return Ie.getClearAlpha()},this.setClearAlpha=function(){Ie.setClearAlpha.apply(Ie,arguments)},this.clear=function(R=!0,$=!0,te=!0){let re=0;if(R){let ne=!1;if(T!==null){let Re=T.texture.format;ne=Re===Pu||Re===Ru||Re===Cu}if(ne){let Re=T.texture.type,qe=Re===mi||Re===ui||Re===Jc||Re===ki||Re===Eu||Re===Tu,Je=Ie.getClearColor(),et=Ie.getClearAlpha(),tt=Je.r,je=Je.g,Qe=Je.b;qe?(p[0]=tt,p[1]=je,p[2]=Qe,p[3]=et,D.clearBufferuiv(D.COLOR,0,p)):(g[0]=tt,g[1]=je,g[2]=Qe,g[3]=et,D.clearBufferiv(D.COLOR,0,g))}else re|=D.COLOR_BUFFER_BIT}$&&(re|=D.DEPTH_BUFFER_BIT),te&&(re|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(re)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",_e,!1),t.removeEventListener("webglcontextrestored",G,!1),t.removeEventListener("webglcontextcreationerror",we,!1),xe.dispose(),De.dispose(),Le.dispose(),w.dispose(),S.dispose(),V.dispose(),ze.dispose(),Ze.dispose(),ae.dispose(),Ne.dispose(),Ne.removeEventListener("sessionstart",Tt),Ne.removeEventListener("sessionend",$e),ye&&(ye.dispose(),ye=null),Nt.stop()};function _e(R){R.preventDefault(),b=!0}function G(){b=!1;let R=Ue.autoReset,$=ce.enabled,te=ce.autoUpdate,re=ce.needsUpdate,ne=ce.type;Ke(),Ue.autoReset=R,ce.enabled=$,ce.autoUpdate=te,ce.needsUpdate=re,ce.type=ne}function we(R){}function Se(R){let $=R.target;$.removeEventListener("dispose",Se),Ve($)}function Ve(R){Oe(R),Le.remove(R)}function Oe(R){let $=Le.get(R).programs;$!==void 0&&($.forEach(function(te){ae.releaseProgram(te)}),R.isShaderMaterial&&ae.releaseShaderCache(R))}this.renderBufferDirect=function(R,$,te,re,ne,Re){$===null&&($=ke);let qe=ne.isMesh&&ne.matrixWorld.determinant()<0,Je=Ai(R,$,te,re,ne);he.setMaterial(re,qe);let et=te.index,tt=1;if(re.wireframe===!0){if(et=O.getWireframeAttribute(te),et===void 0)return;tt=2}let je=te.drawRange,Qe=te.attributes.position,It=je.start*tt,Zt=(je.start+je.count)*tt;Re!==null&&(It=Math.max(It,Re.start*tt),Zt=Math.min(Zt,(Re.start+Re.count)*tt)),et!==null?(It=Math.max(It,0),Zt=Math.min(Zt,et.count)):Qe!=null&&(It=Math.max(It,0),Zt=Math.min(Zt,Qe.count));let Lt=Zt-It;if(Lt<0||Lt===1/0)return;ze.setup(ne,re,Je,te,et);let Sn,xt=He;if(et!==null&&(Sn=U.get(et),xt=ue,xt.setIndex(Sn)),ne.isMesh)re.wireframe===!0?(he.setLineWidth(re.wireframeLinewidth*Ge()),xt.setMode(D.LINES)):xt.setMode(D.TRIANGLES);else if(ne.isLine){let rt=re.linewidth;rt===void 0&&(rt=1),he.setLineWidth(rt*Ge()),ne.isLineSegments?xt.setMode(D.LINES):ne.isLineLoop?xt.setMode(D.LINE_LOOP):xt.setMode(D.LINE_STRIP)}else ne.isPoints?xt.setMode(D.POINTS):ne.isSprite&&xt.setMode(D.TRIANGLES);if(ne.isBatchedMesh)xt.renderMultiDraw(ne._multiDrawStarts,ne._multiDrawCounts,ne._multiDrawCount);else if(ne.isInstancedMesh)xt.renderInstances(It,Lt,ne.count);else if(te.isInstancedBufferGeometry){let rt=te._maxInstanceCount!==void 0?te._maxInstanceCount:1/0,Zi=Math.min(te.instanceCount,rt);xt.renderInstances(It,Lt,Zi)}else xt.render(It,Lt)};function st(R,$,te){R.transparent===!0&&R.side===kt&&R.forceSinglePass===!1?(R.side=en,R.needsUpdate=!0,wi(R,$,te),R.side=gi,R.needsUpdate=!0,wi(R,$,te),R.side=kt):wi(R,$,te)}this.compile=function(R,$,te=null){te===null&&(te=R),m=De.get(te),m.init(),_.push(m),te.traverseVisible(function(ne){ne.isLight&&ne.layers.test($.layers)&&(m.pushLight(ne),ne.castShadow&&m.pushShadow(ne))}),R!==te&&R.traverseVisible(function(ne){ne.isLight&&ne.layers.test($.layers)&&(m.pushLight(ne),ne.castShadow&&m.pushShadow(ne))}),m.setupLights(y._useLegacyLights);let re=new Set;return R.traverse(function(ne){let Re=ne.material;if(Re)if(Array.isArray(Re))for(let qe=0;qe<Re.length;qe++){let Je=Re[qe];st(Je,te,ne),re.add(Je)}else st(Re,te,ne),re.add(Re)}),_.pop(),m=null,re},this.compileAsync=function(R,$,te=null){let re=this.compile(R,$,te);return new Promise(ne=>{function Re(){if(re.forEach(function(qe){Le.get(qe).currentProgram.isReady()&&re.delete(qe)}),re.size===0){ne(R);return}setTimeout(Re,10)}se.get("KHR_parallel_shader_compile")!==null?Re():setTimeout(Re,10)})};let ct=null;function vt(R){ct&&ct(R)}function Tt(){Nt.stop()}function $e(){Nt.start()}let Nt=new Ou;Nt.setAnimationLoop(vt),typeof self<"u"&&Nt.setContext(self),this.setAnimationLoop=function(R){ct=R,Ne.setAnimationLoop(R),R===null?Nt.stop():Nt.start()},Ne.addEventListener("sessionstart",Tt),Ne.addEventListener("sessionend",$e),this.render=function(R,$){if($!==void 0&&$.isCamera!==!0||b===!0)return;R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),Ne.enabled===!0&&Ne.isPresenting===!0&&(Ne.cameraAutoUpdate===!0&&Ne.updateCamera($),$=Ne.getCamera()),R.isScene===!0&&R.onBeforeRender(y,R,$,T),m=De.get(R,_.length),m.init(),_.push(m),oe.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),K.setFromProjectionMatrix(oe),de=this.localClippingEnabled,X=Ye.init(this.clippingPlanes,de),x=xe.get(R,d.length),x.init(),d.push(x),$t(R,$,0,y.sortObjects),x.finish(),y.sortObjects===!0&&x.sort(q,F),this.info.render.frame++,X===!0&&Ye.beginShadows();let te=m.state.shadowsArray;if(ce.render(te,R,$),X===!0&&Ye.endShadows(),this.info.autoReset===!0&&this.info.reset(),Ie.render(x,R),m.setupLights(y._useLegacyLights),$.isArrayCamera){let re=$.cameras;for(let ne=0,Re=re.length;ne<Re;ne++){let qe=re[ne];ii(x,R,qe,qe.viewport)}}else ii(x,R,$);T!==null&&(C.updateMultisampleRenderTarget(T),C.updateRenderTargetMipmap(T)),R.isScene===!0&&R.onAfterRender(y,R,$),ze.resetDefaultState(),P=-1,v=null,_.pop(),_.length>0?m=_[_.length-1]:m=null,d.pop(),d.length>0?x=d[d.length-1]:x=null};function $t(R,$,te,re){if(R.visible===!1)return;if(R.layers.test($.layers)){if(R.isGroup)te=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update($);else if(R.isLight)m.pushLight(R),R.castShadow&&m.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||K.intersectsSprite(R)){re&&Ce.setFromMatrixPosition(R.matrixWorld).applyMatrix4(oe);let qe=V.update(R),Je=R.material;Je.visible&&x.push(R,qe,Je,te,Ce.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||K.intersectsObject(R))){let qe=V.update(R),Je=R.material;if(re&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Ce.copy(R.boundingSphere.center)):(qe.boundingSphere===null&&qe.computeBoundingSphere(),Ce.copy(qe.boundingSphere.center)),Ce.applyMatrix4(R.matrixWorld).applyMatrix4(oe)),Array.isArray(Je)){let et=qe.groups;for(let tt=0,je=et.length;tt<je;tt++){let Qe=et[tt],It=Je[Qe.materialIndex];It&&It.visible&&x.push(R,qe,It,te,Ce.z,Qe)}}else Je.visible&&x.push(R,qe,Je,te,Ce.z,null)}}let Re=R.children;for(let qe=0,Je=Re.length;qe<Je;qe++)$t(Re[qe],$,te,re)}function ii(R,$,te,re){let ne=R.opaque,Re=R.transmissive,qe=R.transparent;m.setupLightsView(te),X===!0&&Ye.setGlobalState(y.clippingPlanes,te),Re.length>0&&pn(ne,Re,$,te),re&&he.viewport(M.copy(re)),ne.length>0&&Si(ne,$,te),Re.length>0&&Si(Re,$,te),qe.length>0&&Si(qe,$,te),he.buffers.depth.setTest(!0),he.buffers.depth.setMask(!0),he.buffers.color.setMask(!0),he.setPolygonOffset(!1)}function pn(R,$,te,re){if((te.isScene===!0?te.overrideMaterial:null)!==null)return;let Re=ve.isWebGL2;ye===null&&(ye=new Qn(1,1,{generateMipmaps:!0,type:se.has("EXT_color_buffer_half_float")?xr:mi,minFilter:gr,samples:Re?4:0})),y.getDrawingBufferSize(be),Re?ye.setSize(be.x,be.y):ye.setSize(hc(be.x),hc(be.y));let qe=y.getRenderTarget();y.setRenderTarget(ye),y.getClearColor(ee),I=y.getClearAlpha(),I<1&&y.setClearColor(16777215,.5),y.clear();let Je=y.toneMapping;y.toneMapping=pi,Si(R,te,re),C.updateMultisampleRenderTarget(ye),C.updateRenderTargetMipmap(ye);let et=!1;for(let tt=0,je=$.length;tt<je;tt++){let Qe=$[tt],It=Qe.object,Zt=Qe.geometry,Lt=Qe.material,Sn=Qe.group;if(Lt.side===kt&&It.layers.test(re.layers)){let xt=Lt.side;Lt.side=en,Lt.needsUpdate=!0,Zs(It,te,re,Zt,Lt,Sn),Lt.side=xt,Lt.needsUpdate=!0,et=!0}}et===!0&&(C.updateMultisampleRenderTarget(ye),C.updateRenderTargetMipmap(ye)),y.setRenderTarget(qe),y.setClearColor(ee,I),y.toneMapping=Je}function Si(R,$,te){let re=$.isScene===!0?$.overrideMaterial:null;for(let ne=0,Re=R.length;ne<Re;ne++){let qe=R[ne],Je=qe.object,et=qe.geometry,tt=re===null?qe.material:re,je=qe.group;Je.layers.test(te.layers)&&Zs(Je,$,te,et,tt,je)}}function Zs(R,$,te,re,ne,Re){R.onBeforeRender(y,$,te,re,ne,Re),R.modelViewMatrix.multiplyMatrices(te.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),ne.onBeforeRender(y,$,te,re,R,Re),ne.transparent===!0&&ne.side===kt&&ne.forceSinglePass===!1?(ne.side=en,ne.needsUpdate=!0,y.renderBufferDirect(te,$,re,ne,R,Re),ne.side=gi,ne.needsUpdate=!0,y.renderBufferDirect(te,$,re,ne,R,Re),ne.side=kt):y.renderBufferDirect(te,$,re,ne,R,Re),R.onAfterRender(y,$,te,re,ne,Re)}function wi(R,$,te){$.isScene!==!0&&($=ke);let re=Le.get(R),ne=m.state.lights,Re=m.state.shadowsArray,qe=ne.state.version,Je=ae.getParameters(R,ne.state,Re,$,te),et=ae.getProgramCacheKey(Je),tt=re.programs;re.environment=R.isMeshStandardMaterial?$.environment:null,re.fog=$.fog,re.envMap=(R.isMeshStandardMaterial?S:w).get(R.envMap||re.environment),tt===void 0&&(R.addEventListener("dispose",Se),tt=new Map,re.programs=tt);let je=tt.get(et);if(je!==void 0){if(re.currentProgram===je&&re.lightsStateVersion===qe)return mn(R,Je),je}else Je.uniforms=ae.getUniforms(R),R.onBuild(te,Je,y),R.onBeforeCompile(Je,y),je=ae.acquireProgram(Je,et),tt.set(et,je),re.uniforms=Je.uniforms;let Qe=re.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Qe.clippingPlanes=Ye.uniform),mn(R,Je),re.needsLights=kr(R),re.lightsStateVersion=qe,re.needsLights&&(Qe.ambientLightColor.value=ne.state.ambient,Qe.lightProbe.value=ne.state.probe,Qe.directionalLights.value=ne.state.directional,Qe.directionalLightShadows.value=ne.state.directionalShadow,Qe.spotLights.value=ne.state.spot,Qe.spotLightShadows.value=ne.state.spotShadow,Qe.rectAreaLights.value=ne.state.rectArea,Qe.ltc_1.value=ne.state.rectAreaLTC1,Qe.ltc_2.value=ne.state.rectAreaLTC2,Qe.pointLights.value=ne.state.point,Qe.pointLightShadows.value=ne.state.pointShadow,Qe.hemisphereLights.value=ne.state.hemi,Qe.directionalShadowMap.value=ne.state.directionalShadowMap,Qe.directionalShadowMatrix.value=ne.state.directionalShadowMatrix,Qe.spotShadowMap.value=ne.state.spotShadowMap,Qe.spotLightMatrix.value=ne.state.spotLightMatrix,Qe.spotLightMap.value=ne.state.spotLightMap,Qe.pointShadowMap.value=ne.state.pointShadowMap,Qe.pointShadowMatrix.value=ne.state.pointShadowMatrix),re.currentProgram=je,re.uniformsList=null,je}function Ks(R){if(R.uniformsList===null){let $=R.currentProgram.getUniforms();R.uniformsList=Es.seqWithValue($.seq,R.uniforms)}return R.uniformsList}function mn(R,$){let te=Le.get(R);te.outputColorSpace=$.outputColorSpace,te.batching=$.batching,te.instancing=$.instancing,te.instancingColor=$.instancingColor,te.skinning=$.skinning,te.morphTargets=$.morphTargets,te.morphNormals=$.morphNormals,te.morphColors=$.morphColors,te.morphTargetsCount=$.morphTargetsCount,te.numClippingPlanes=$.numClippingPlanes,te.numIntersection=$.numClipIntersection,te.vertexAlphas=$.vertexAlphas,te.vertexTangents=$.vertexTangents,te.toneMapping=$.toneMapping}function Ai(R,$,te,re,ne){$.isScene!==!0&&($=ke),C.resetTextureUnits();let Re=$.fog,qe=re.isMeshStandardMaterial?$.environment:null,Je=T===null?y.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:jn,et=(re.isMeshStandardMaterial?S:w).get(re.envMap||qe),tt=re.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,je=!!te.attributes.tangent&&(!!re.normalMap||re.anisotropy>0),Qe=!!te.morphAttributes.position,It=!!te.morphAttributes.normal,Zt=!!te.morphAttributes.color,Lt=pi;re.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(Lt=y.toneMapping);let Sn=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,xt=Sn!==void 0?Sn.length:0,rt=Le.get(re),Zi=m.state.lights;if(X===!0&&(de===!0||R!==v)){let tn=R===v&&re.id===P;Ye.setState(re,R,tn)}let Ct=!1;re.version===rt.__version?(rt.needsLights&&rt.lightsStateVersion!==Zi.state.version||rt.outputColorSpace!==Je||ne.isBatchedMesh&&rt.batching===!1||!ne.isBatchedMesh&&rt.batching===!0||ne.isInstancedMesh&&rt.instancing===!1||!ne.isInstancedMesh&&rt.instancing===!0||ne.isSkinnedMesh&&rt.skinning===!1||!ne.isSkinnedMesh&&rt.skinning===!0||ne.isInstancedMesh&&rt.instancingColor===!0&&ne.instanceColor===null||ne.isInstancedMesh&&rt.instancingColor===!1&&ne.instanceColor!==null||rt.envMap!==et||re.fog===!0&&rt.fog!==Re||rt.numClippingPlanes!==void 0&&(rt.numClippingPlanes!==Ye.numPlanes||rt.numIntersection!==Ye.numIntersection)||rt.vertexAlphas!==tt||rt.vertexTangents!==je||rt.morphTargets!==Qe||rt.morphNormals!==It||rt.morphColors!==Zt||rt.toneMapping!==Lt||ve.isWebGL2===!0&&rt.morphTargetsCount!==xt)&&(Ct=!0):(Ct=!0,rt.__version=re.version);let On=rt.currentProgram;Ct===!0&&(On=wi(re,$,ne));let Ur=!1,Ei=!1,Js=!1,Wt=On.getUniforms(),zn=rt.uniforms;if(he.useProgram(On.program)&&(Ur=!0,Ei=!0,Js=!0),re.id!==P&&(P=re.id,Ei=!0),Ur||v!==R){Wt.setValue(D,"projectionMatrix",R.projectionMatrix),Wt.setValue(D,"viewMatrix",R.matrixWorldInverse);let tn=Wt.map.cameraPosition;tn!==void 0&&tn.setValue(D,Ce.setFromMatrixPosition(R.matrixWorld)),ve.logarithmicDepthBuffer&&Wt.setValue(D,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(re.isMeshPhongMaterial||re.isMeshToonMaterial||re.isMeshLambertMaterial||re.isMeshBasicMaterial||re.isMeshStandardMaterial||re.isShaderMaterial)&&Wt.setValue(D,"isOrthographic",R.isOrthographicCamera===!0),v!==R&&(v=R,Ei=!0,Js=!0)}if(ne.isSkinnedMesh){Wt.setOptional(D,ne,"bindMatrix"),Wt.setOptional(D,ne,"bindMatrixInverse");let tn=ne.skeleton;tn&&ve.floatVertexTextures&&(tn.boneTexture===null&&tn.computeBoneTexture(),Wt.setValue(D,"boneTexture",tn.boneTexture,C))}ne.isBatchedMesh&&(Wt.setOptional(D,ne,"batchingTexture"),Wt.setValue(D,"batchingTexture",ne._matricesTexture,C));let si=te.morphAttributes;if((si.position!==void 0||si.normal!==void 0||si.color!==void 0&&ve.isWebGL2===!0)&&Q.update(ne,te,On),(Ei||rt.receiveShadow!==ne.receiveShadow)&&(rt.receiveShadow=ne.receiveShadow,Wt.setValue(D,"receiveShadow",ne.receiveShadow)),re.isMeshGouraudMaterial&&re.envMap!==null&&(zn.envMap.value=et,zn.flipEnvMap.value=et.isCubeTexture&&et.isRenderTargetTexture===!1?-1:1),Ei&&(Wt.setValue(D,"toneMappingExposure",y.toneMappingExposure),rt.needsLights&&gn(zn,Js),Re&&re.fog===!0&&ge.refreshFogUniforms(zn,Re),ge.refreshMaterialUniforms(zn,re,Z,B,ye),Es.upload(D,Ks(rt),zn,C)),re.isShaderMaterial&&re.uniformsNeedUpdate===!0&&(Es.upload(D,Ks(rt),zn,C),re.uniformsNeedUpdate=!1),re.isSpriteMaterial&&Wt.setValue(D,"center",ne.center),Wt.setValue(D,"modelViewMatrix",ne.modelViewMatrix),Wt.setValue(D,"normalMatrix",ne.normalMatrix),Wt.setValue(D,"modelMatrix",ne.matrixWorld),re.isShaderMaterial||re.isRawShaderMaterial){let tn=re.uniformsGroups;for(let Ti=0,Ki=tn.length;Ti<Ki;Ti++)if(ve.isWebGL2){let ln=tn[Ti];Ze.update(ln,On),Ze.bind(ln,On)}}return On}function gn(R,$){R.ambientLightColor.needsUpdate=$,R.lightProbe.needsUpdate=$,R.directionalLights.needsUpdate=$,R.directionalLightShadows.needsUpdate=$,R.pointLights.needsUpdate=$,R.pointLightShadows.needsUpdate=$,R.spotLights.needsUpdate=$,R.spotLightShadows.needsUpdate=$,R.rectAreaLights.needsUpdate=$,R.hemisphereLights.needsUpdate=$}function kr(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(R,$,te){Le.get(R.texture).__webglTexture=$,Le.get(R.depthTexture).__webglTexture=te;let re=Le.get(R);re.__hasExternalTextures=!0,re.__hasExternalTextures&&(re.__autoAllocateDepthBuffer=te===void 0,re.__autoAllocateDepthBuffer||se.has("WEBGL_multisampled_render_to_texture")===!0&&(re.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(R,$){let te=Le.get(R);te.__webglFramebuffer=$,te.__useDefaultFramebuffer=$===void 0},this.setRenderTarget=function(R,$=0,te=0){T=R,A=$,E=te;let re=!0,ne=null,Re=!1,qe=!1;if(R){let et=Le.get(R);et.__useDefaultFramebuffer!==void 0?(he.bindFramebuffer(D.FRAMEBUFFER,null),re=!1):et.__webglFramebuffer===void 0?C.setupRenderTarget(R):et.__hasExternalTextures&&C.rebindTextures(R,Le.get(R.texture).__webglTexture,Le.get(R.depthTexture).__webglTexture);let tt=R.texture;(tt.isData3DTexture||tt.isDataArrayTexture||tt.isCompressedArrayTexture)&&(qe=!0);let je=Le.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(je[$])?ne=je[$][te]:ne=je[$],Re=!0):ve.isWebGL2&&R.samples>0&&C.useMultisampledRTT(R)===!1?ne=Le.get(R).__webglMultisampledFramebuffer:Array.isArray(je)?ne=je[te]:ne=je,M.copy(R.viewport),L.copy(R.scissor),k=R.scissorTest}else M.copy(J).multiplyScalar(Z).floor(),L.copy(W).multiplyScalar(Z).floor(),k=j;if(he.bindFramebuffer(D.FRAMEBUFFER,ne)&&ve.drawBuffers&&re&&he.drawBuffers(R,ne),he.viewport(M),he.scissor(L),he.setScissorTest(k),Re){let et=Le.get(R.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+$,et.__webglTexture,te)}else if(qe){let et=Le.get(R.texture),tt=$||0;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,et.__webglTexture,te||0,tt)}P=-1},this.readRenderTargetPixels=function(R,$,te,re,ne,Re,qe){if(!(R&&R.isWebGLRenderTarget))return;let Je=Le.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&qe!==void 0&&(Je=Je[qe]),Je){he.bindFramebuffer(D.FRAMEBUFFER,Je);try{let et=R.texture,tt=et.format,je=et.type;if(tt!==Tn&&Te.convert(tt)!==D.getParameter(D.IMPLEMENTATION_COLOR_READ_FORMAT))return;let Qe=je===xr&&(se.has("EXT_color_buffer_half_float")||ve.isWebGL2&&se.has("EXT_color_buffer_float"));if(je!==mi&&Te.convert(je)!==D.getParameter(D.IMPLEMENTATION_COLOR_READ_TYPE)&&!(je===fi&&(ve.isWebGL2||se.has("OES_texture_float")||se.has("WEBGL_color_buffer_float")))&&!Qe)return;$>=0&&$<=R.width-re&&te>=0&&te<=R.height-ne&&D.readPixels($,te,re,ne,Te.convert(tt),Te.convert(je),Re)}finally{let et=T!==null?Le.get(T).__webglFramebuffer:null;he.bindFramebuffer(D.FRAMEBUFFER,et)}}},this.copyFramebufferToTexture=function(R,$,te=0){let re=Math.pow(2,-te),ne=Math.floor($.image.width*re),Re=Math.floor($.image.height*re);C.setTexture2D($,0),D.copyTexSubImage2D(D.TEXTURE_2D,te,0,0,R.x,R.y,ne,Re),he.unbindTexture()},this.copyTextureToTexture=function(R,$,te,re=0){let ne=$.image.width,Re=$.image.height,qe=Te.convert(te.format),Je=Te.convert(te.type);C.setTexture2D(te,0),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,te.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,te.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,te.unpackAlignment),$.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,re,R.x,R.y,ne,Re,qe,Je,$.image.data):$.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,re,R.x,R.y,$.mipmaps[0].width,$.mipmaps[0].height,qe,$.mipmaps[0].data):D.texSubImage2D(D.TEXTURE_2D,re,R.x,R.y,qe,Je,$.image),re===0&&te.generateMipmaps&&D.generateMipmap(D.TEXTURE_2D),he.unbindTexture()},this.copyTextureToTexture3D=function(R,$,te,re,ne=0){if(y.isWebGL1Renderer)return;let Re=R.max.x-R.min.x+1,qe=R.max.y-R.min.y+1,Je=R.max.z-R.min.z+1,et=Te.convert(re.format),tt=Te.convert(re.type),je;if(re.isData3DTexture)C.setTexture3D(re,0),je=D.TEXTURE_3D;else if(re.isDataArrayTexture||re.isCompressedArrayTexture)C.setTexture2DArray(re,0),je=D.TEXTURE_2D_ARRAY;else return;D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,re.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,re.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,re.unpackAlignment);let Qe=D.getParameter(D.UNPACK_ROW_LENGTH),It=D.getParameter(D.UNPACK_IMAGE_HEIGHT),Zt=D.getParameter(D.UNPACK_SKIP_PIXELS),Lt=D.getParameter(D.UNPACK_SKIP_ROWS),Sn=D.getParameter(D.UNPACK_SKIP_IMAGES),xt=te.isCompressedTexture?te.mipmaps[ne]:te.image;D.pixelStorei(D.UNPACK_ROW_LENGTH,xt.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,xt.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,R.min.x),D.pixelStorei(D.UNPACK_SKIP_ROWS,R.min.y),D.pixelStorei(D.UNPACK_SKIP_IMAGES,R.min.z),te.isDataTexture||te.isData3DTexture?D.texSubImage3D(je,ne,$.x,$.y,$.z,Re,qe,Je,et,tt,xt.data):te.isCompressedArrayTexture?D.compressedTexSubImage3D(je,ne,$.x,$.y,$.z,Re,qe,Je,et,xt.data):D.texSubImage3D(je,ne,$.x,$.y,$.z,Re,qe,Je,et,tt,xt),D.pixelStorei(D.UNPACK_ROW_LENGTH,Qe),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,It),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Zt),D.pixelStorei(D.UNPACK_SKIP_ROWS,Lt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Sn),ne===0&&re.generateMipmaps&&D.generateMipmap(je),he.unbindTexture()},this.initTexture=function(R){R.isCubeTexture?C.setTextureCube(R,0):R.isData3DTexture?C.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?C.setTexture2DArray(R,0):C.setTexture2D(R,0),he.unbindTexture()},this.resetState=function(){A=0,E=0,T=null,he.reset(),ze.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===$c?"display-p3":"srgb",t.unpackColorSpace=_t.workingColorSpace===jo?"display-p3":"srgb"}get outputEncoding(){return this.outputColorSpace===ht?Fi:Lu}set outputEncoding(e){this.outputColorSpace=e===Fi?ht:jn}get useLegacyLights(){return this._useLegacyLights}set useLegacyLights(e){this._useLegacyLights=e}},Ac=class extends Oi{};Ac.prototype.isWebGL1Renderer=!0;var _r=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Be(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ls=class extends Pt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}},Ec=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ac,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=$n()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=$n()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=$n()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},nn=new H,zo=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.applyMatrix4(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.applyNormalMatrix(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.transformDirection(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}setX(e,t){return this.normalized&&(t=Mt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Kn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Kn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Kn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Kn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array),s=Mt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array),s=Mt(s,this.array),r=Mt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new it(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},zi=class extends ti{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Be(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ms,or=new H,gs=new H,xs=new H,ys=new Ae,ar=new Ae,Wu=new dt,co=new H,cr=new H,lo=new H,hu=new Ae,$a=new Ae,uu=new Ae,Ds=class extends Pt{constructor(e=new zi){if(super(),this.isSprite=!0,this.type="Sprite",ms===void 0){ms=new pt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ec(t,5);ms.setIndex([0,1,2,0,2,3]),ms.setAttribute("position",new zo(n,3,0,!1)),ms.setAttribute("uv",new zo(n,2,3,!1))}this.geometry=ms,this.material=e,this.center=new Ae(.5,.5)}raycast(e,t){e.camera,gs.setFromMatrixScale(this.matrixWorld),Wu.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),xs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&gs.multiplyScalar(-xs.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;ho(co.set(-.5,-.5,0),xs,o,gs,s,r),ho(cr.set(.5,-.5,0),xs,o,gs,s,r),ho(lo.set(.5,.5,0),xs,o,gs,s,r),hu.set(0,0),$a.set(1,0),uu.set(1,1);let a=e.ray.intersectTriangle(co,cr,lo,!1,or);if(a===null&&(ho(cr.set(-.5,.5,0),xs,o,gs,s,r),$a.set(0,1),a=e.ray.intersectTriangle(co,lo,cr,!1,or),a===null))return;let c=e.ray.origin.distanceTo(or);c<e.near||c>e.far||t.push({distance:c,point:or.clone(),uv:Ni.getInterpolation(or,co,cr,lo,hu,$a,uu,new Ae),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function ho(i,e,t,n,s,r){ys.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(ar.x=r*ys.x-s*ys.y,ar.y=s*ys.x+r*ys.y):ar.copy(ys),i.copy(e),i.x+=ar.x,i.y+=ar.y,i.applyMatrix4(Wu)}var Bo=class extends it{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},_s=new dt,fu=new dt,uo=[],du=new ei,nx=new dt,lr=new Xe,hr=new _i,Cn=class extends Xe{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Bo(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,nx)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ei),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,_s),du.copy(e.boundingBox).applyMatrix4(_s),this.boundingBox.union(du)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new _i),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,_s),hr.copy(e.boundingSphere).applyMatrix4(_s),this.boundingSphere.union(hr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}raycast(e,t){let n=this.matrixWorld,s=this.count;if(lr.geometry=this.geometry,lr.material=this.material,lr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),hr.copy(this.boundingSphere),hr.applyMatrix4(n),e.ray.intersectsSphere(hr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,_s),fu.multiplyMatrices(n,_s),lr.matrixWorld=fu,lr.raycast(e,uo);for(let o=0,a=uo.length;o<a;o++){let c=uo[o];c.instanceId=r,c.object=this,t.push(c)}uo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Bo(new Float32Array(this.instanceMatrix.count*3),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var Ns=class extends ti{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Be(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},pu=new dt,Tc=new Po,fo=new _i,po=new H,br=class extends Pt{constructor(e=new pt,t=new Ns){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),fo.copy(n.boundingSphere),fo.applyMatrix4(s),fo.radius+=r,e.ray.intersectsSphere(fo)===!1)return;pu.copy(s).invert(),Tc.copy(e.ray).applyMatrix4(pu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let f=Math.max(0,o.start),p=Math.min(l.count,o.start+o.count);for(let g=f,x=p;g<x;g++){let m=l.getX(g);po.fromBufferAttribute(u,m),mu(po,m,c,s,e,t,this)}}else{let f=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let g=f,x=p;g<x;g++)po.fromBufferAttribute(u,g),mu(po,g,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function mu(i,e,t,n,s,r,o){let a=Tc.distanceSqToPoint(i);if(a<t){let c=new H;Tc.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,object:o})}}var qt=class extends vn{constructor(e,t,n,s,r,o,a,c,l){super(e,t,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Mn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,p=(o-h)/f;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new Ae:new H);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new H,s=[],r=[],o=[],a=new H,c=new dt;for(let p=0;p<=e;p++){let g=p/e;s[p]=this.getTangentAt(g,new H)}r[0]=new H,o[0]=new H;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Kt(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(a,g))}o[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(Kt(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(p=-p);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],p*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},vr=class extends Mn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t){let n=t||new Ae,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,p=l-this.aY;c=f*h-p*u+this.aX,l=f*u+p*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Cc=class extends vr{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Qc(){let i=0,e=0,t=0,n=0;function s(r,o,a,c){i=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let f=(o-r)/l-(a-r)/(l+h)+(a-o)/h,p=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,p*=h,s(o,a,f,p)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var mo=new H,ja=new Qc,Qa=new Qc,ec=new Qc,Rc=class extends Mn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new H){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(mo.subVectors(s[0],s[1]).add(s[0]),l=mo);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(mo.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=mo),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),p),x=Math.pow(u.distanceToSquared(f),p),m=Math.pow(f.distanceToSquared(h),p);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),ja.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,g,x,m),Qa.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,g,x,m),ec.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(ja.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),Qa.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),ec.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(ja.calc(c),Qa.calc(c),ec.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new H().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function gu(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,c=i*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*i+t}function ix(i,e){let t=1-i;return t*t*e}function sx(i,e){return 2*(1-i)*i*e}function rx(i,e){return i*i*e}function dr(i,e,t,n){return ix(i,e)+sx(i,t)+rx(i,n)}function ox(i,e){let t=1-i;return t*t*t*e}function ax(i,e){let t=1-i;return 3*t*t*i*e}function cx(i,e){return 3*(1-i)*i*i*e}function lx(i,e){return i*i*i*e}function pr(i,e,t,n,s){return ox(i,e)+ax(i,t)+cx(i,n)+lx(i,s)}var Go=class extends Mn{constructor(e=new Ae,t=new Ae,n=new Ae,s=new Ae){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Ae){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(pr(e,s.x,r.x,o.x,a.x),pr(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Pc=class extends Mn{constructor(e=new H,t=new H,n=new H,s=new H){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new H){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(pr(e,s.x,r.x,o.x,a.x),pr(e,s.y,r.y,o.y,a.y),pr(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ho=class extends Mn{constructor(e=new Ae,t=new Ae){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ae){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ae){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ic=class extends Mn{constructor(e=new H,t=new H){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new H){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new H){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Vo=class extends Mn{constructor(e=new Ae,t=new Ae,n=new Ae){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ae){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(dr(e,s.x,r.x,o.x),dr(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Lc=class extends Mn{constructor(e=new H,t=new H,n=new H){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new H){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(dr(e,s.x,r.x,o.x),dr(e,s.y,r.y,o.y),dr(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Wo=class extends Mn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ae){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(gu(a,c.x,l.x,h.x,u.x),gu(a,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Ae().fromArray(s))}return this}},Dc=Object.freeze({__proto__:null,ArcCurve:Cc,CatmullRomCurve3:Rc,CubicBezierCurve:Go,CubicBezierCurve3:Pc,EllipseCurve:vr,LineCurve:Ho,LineCurve3:Ic,QuadraticBezierCurve:Vo,QuadraticBezierCurve3:Lc,SplineCurve:Wo}),Nc=class extends Mn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Dc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Dc[s.type]().fromJSON(s))}return this}},Xo=class extends Nc{constructor(e){super(),this.type="Path",this.currentPoint=new Ae,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Ho(this.currentPoint.clone(),new Ae(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Vo(this.currentPoint.clone(),new Ae(e,t),new Ae(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new Go(this.currentPoint.clone(),new Ae(e,t),new Ae(n,s),new Ae(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Wo(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,s,r,o,a,c),this}absellipse(e,t,n,s,r,o,a,c){let l=new vr(e,t,n,s,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}};var ks=class i extends pt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],c=[],l=new H,h=new Ae;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let p=n+u/t*s;l.x=e*Math.cos(p),l.y=e*Math.sin(p),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new gt(o,3)),this.setAttribute("normal",new gt(a,3)),this.setAttribute("uv",new gt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},bt=class i extends pt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],p=[],g=0,x=[],m=n/2,d=0;_(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new gt(u,3)),this.setAttribute("normal",new gt(f,3)),this.setAttribute("uv",new gt(p,2));function _(){let b=new H,A=new H,E=0,T=(t-e)/n;for(let P=0;P<=r;P++){let v=[],M=P/r,L=M*(t-e)+e;for(let k=0;k<=s;k++){let ee=k/s,I=ee*c+a,z=Math.sin(I),B=Math.cos(I);A.x=L*z,A.y=-M*n+m,A.z=L*B,u.push(A.x,A.y,A.z),b.set(z,T,B).normalize(),f.push(b.x,b.y,b.z),p.push(ee,1-M),v.push(g++)}x.push(v)}for(let P=0;P<s;P++)for(let v=0;v<r;v++){let M=x[v][P],L=x[v+1][P],k=x[v+1][P+1],ee=x[v][P+1];h.push(M,L,ee),h.push(L,k,ee),E+=6}l.addGroup(d,E,0),d+=E}function y(b){let A=g,E=new Ae,T=new H,P=0,v=b===!0?e:t,M=b===!0?1:-1;for(let k=1;k<=s;k++)u.push(0,m*M,0),f.push(0,M,0),p.push(.5,.5),g++;let L=g;for(let k=0;k<=s;k++){let I=k/s*c+a,z=Math.cos(I),B=Math.sin(I);T.x=v*B,T.y=m*M,T.z=v*z,u.push(T.x,T.y,T.z),f.push(0,M,0),E.x=z*.5+.5,E.y=B*.5*M+.5,p.push(E.x,E.y),g++}for(let k=0;k<s;k++){let ee=A+k,I=L+k;b===!0?h.push(I,I+1,ee):h.push(I+1,I,ee),P+=3}l.addGroup(d,P,b===!0?1:2),d+=P}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},zt=class i extends bt{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Yo=class i extends pt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new gt(r,3)),this.setAttribute("normal",new gt(r.slice(),3)),this.setAttribute("uv",new gt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let y=new H,b=new H,A=new H;for(let E=0;E<t.length;E+=3)p(t[E+0],y),p(t[E+1],b),p(t[E+2],A),c(y,b,A,_)}function c(_,y,b,A){let E=A+1,T=[];for(let P=0;P<=E;P++){T[P]=[];let v=_.clone().lerp(b,P/E),M=y.clone().lerp(b,P/E),L=E-P;for(let k=0;k<=L;k++)k===0&&P===E?T[P][k]=v:T[P][k]=v.clone().lerp(M,k/L)}for(let P=0;P<E;P++)for(let v=0;v<2*(E-P)-1;v++){let M=Math.floor(v/2);v%2===0?(f(T[P][M+1]),f(T[P+1][M]),f(T[P][M])):(f(T[P][M+1]),f(T[P+1][M+1]),f(T[P+1][M]))}}function l(_){let y=new H;for(let b=0;b<r.length;b+=3)y.x=r[b+0],y.y=r[b+1],y.z=r[b+2],y.normalize().multiplyScalar(_),r[b+0]=y.x,r[b+1]=y.y,r[b+2]=y.z}function h(){let _=new H;for(let y=0;y<r.length;y+=3){_.x=r[y+0],_.y=r[y+1],_.z=r[y+2];let b=m(_)/2/Math.PI+.5,A=d(_)/Math.PI+.5;o.push(b,1-A)}g(),u()}function u(){for(let _=0;_<o.length;_+=6){let y=o[_+0],b=o[_+2],A=o[_+4],E=Math.max(y,b,A),T=Math.min(y,b,A);E>.9&&T<.1&&(y<.2&&(o[_+0]+=1),b<.2&&(o[_+2]+=1),A<.2&&(o[_+4]+=1))}}function f(_){r.push(_.x,_.y,_.z)}function p(_,y){let b=_*3;y.x=e[b+0],y.y=e[b+1],y.z=e[b+2]}function g(){let _=new H,y=new H,b=new H,A=new H,E=new Ae,T=new Ae,P=new Ae;for(let v=0,M=0;v<r.length;v+=9,M+=6){_.set(r[v+0],r[v+1],r[v+2]),y.set(r[v+3],r[v+4],r[v+5]),b.set(r[v+6],r[v+7],r[v+8]),E.set(o[M+0],o[M+1]),T.set(o[M+2],o[M+3]),P.set(o[M+4],o[M+5]),A.copy(_).add(y).add(b).divideScalar(3);let L=m(A);x(E,M+0,_,L),x(T,M+2,y,L),x(P,M+4,b,L)}}function x(_,y,b,A){A<0&&_.x===1&&(o[y]=_.x-1),b.x===0&&b.z===0&&(o[y]=A/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function d(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}},kn=class i extends Yo{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Mr=class extends Xo{constructor(e){super(e),this.uuid=$n(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Xo().fromJSON(s))}return this}},hx={triangulate:function(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Xu(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l,h,u,f,p;if(n&&(r=mx(i,e,r,t)),i.length>80*t){a=l=i[0],c=h=i[1];for(let g=t;g<s;g+=t)u=i[g],f=i[g+1],u<a&&(a=u),f<c&&(c=f),u>l&&(l=u),f>h&&(h=f);p=Math.max(l-a,h-c),p=p!==0?32767/p:0}return Sr(r,o,t,a,c,p,0),o}};function Xu(i,e,t,n,s){let r,o;if(s===Ex(i,e,t,n)>0)for(r=e;r<t;r+=n)o=xu(r,i[r],i[r+1],o);else for(r=t-n;r>=e;r-=n)o=xu(r,i[r],i[r+1],o);return o&&ea(o,o.next)&&(Ar(o),o=o.next),o}function Bi(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(ea(t,t.next)||Dt(t.prev,t,t.next)===0)){if(Ar(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Sr(i,e,t,n,s,r,o){if(!i)return;!o&&r&&bx(i,n,s,r);let a=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,r?fx(i,n,s,r):ux(i)){e.push(c.i/t|0),e.push(i.i/t|0),e.push(l.i/t|0),Ar(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=dx(Bi(i),e,t),Sr(i,e,t,n,s,r,2)):o===2&&px(i,e,t,n,s,r):Sr(Bi(i),e,t,n,s,r,1);break}}}function ux(i){let e=i.prev,t=i,n=i.next;if(Dt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,h=s<r?s<o?s:o:r<o?r:o,u=a<c?a<l?a:l:c<l?c:l,f=s>r?s>o?s:o:r>o?r:o,p=a>c?a>l?a:l:c>l?c:l,g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=p&&Ss(s,a,r,c,o,l,g.x,g.y)&&Dt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function fx(i,e,t,n){let s=i.prev,r=i,o=i.next;if(Dt(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,f=o.y,p=a<c?a<l?a:l:c<l?c:l,g=h<u?h<f?h:f:u<f?u:f,x=a>c?a>l?a:l:c>l?c:l,m=h>u?h>f?h:f:u>f?u:f,d=kc(p,g,e,t,n),_=kc(x,m,e,t,n),y=i.prevZ,b=i.nextZ;for(;y&&y.z>=d&&b&&b.z<=_;){if(y.x>=p&&y.x<=x&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&Ss(a,h,c,u,l,f,y.x,y.y)&&Dt(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=x&&b.y>=g&&b.y<=m&&b!==s&&b!==o&&Ss(a,h,c,u,l,f,b.x,b.y)&&Dt(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=d;){if(y.x>=p&&y.x<=x&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&Ss(a,h,c,u,l,f,y.x,y.y)&&Dt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=_;){if(b.x>=p&&b.x<=x&&b.y>=g&&b.y<=m&&b!==s&&b!==o&&Ss(a,h,c,u,l,f,b.x,b.y)&&Dt(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function dx(i,e,t){let n=i;do{let s=n.prev,r=n.next.next;!ea(s,r)&&Yu(s,n,n.next,r)&&wr(s,r)&&wr(r,s)&&(e.push(s.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),Ar(n),Ar(n.next),n=i=r),n=n.next}while(n!==i);return Bi(n)}function px(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Sx(o,a)){let c=qu(o,a);o=Bi(o,o.next),c=Bi(c,c.next),Sr(o,e,t,n,s,r,0),Sr(c,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function mx(i,e,t,n){let s=[],r,o,a,c,l;for(r=0,o=e.length;r<o;r++)a=e[r]*n,c=r<o-1?e[r+1]*n:i.length,l=Xu(i,a,c,n,!1),l===l.next&&(l.steiner=!0),s.push(Mx(l));for(s.sort(gx),r=0;r<s.length;r++)t=xx(s[r],t);return t}function gx(i,e){return i.x-e.x}function xx(i,e){let t=yx(i,e);if(!t)return e;let n=qu(t,i);return Bi(n,n.next),Bi(t,t.next)}function yx(i,e){let t=e,n=-1/0,s,r=i.x,o=i.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){let f=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=r&&f>n&&(n=f,s=t.x<t.next.x?t:t.next,f===r))return s}t=t.next}while(t!==e);if(!s)return null;let a=s,c=s.x,l=s.y,h=1/0,u;t=s;do r>=t.x&&t.x>=c&&r!==t.x&&Ss(o<l?r:n,o,c,l,o<l?n:r,o,t.x,t.y)&&(u=Math.abs(o-t.y)/(r-t.x),wr(t,i)&&(u<h||u===h&&(t.x>s.x||t.x===s.x&&_x(s,t)))&&(s=t,h=u)),t=t.next;while(t!==a);return s}function _x(i,e){return Dt(i.prev,i,e.prev)<0&&Dt(e.next,i,i.next)<0}function bx(i,e,t,n){let s=i;do s.z===0&&(s.z=kc(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,vx(s)}function vx(i){let e,t,n,s,r,o,a,c,l=1;do{for(t=i,i=null,r=null,o=0;t;){for(o++,n=t,a=0,e=0;e<l&&(a++,n=n.nextZ,!!n);e++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||t.z<=n.z)?(s=t,t=t.nextZ,a--):(s=n,n=n.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;t=n}r.nextZ=null,l*=2}while(o>1);return i}function kc(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Mx(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Ss(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function Sx(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!wx(i,e)&&(wr(i,e)&&wr(e,i)&&Ax(i,e)&&(Dt(i.prev,i,e.prev)||Dt(i,e.prev,e))||ea(i,e)&&Dt(i.prev,i,i.next)>0&&Dt(e.prev,e,e.next)>0)}function Dt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function ea(i,e){return i.x===e.x&&i.y===e.y}function Yu(i,e,t,n){let s=xo(Dt(i,e,t)),r=xo(Dt(i,e,n)),o=xo(Dt(t,n,i)),a=xo(Dt(t,n,e));return!!(s!==r&&o!==a||s===0&&go(i,t,e)||r===0&&go(i,n,e)||o===0&&go(t,i,n)||a===0&&go(t,e,n))}function go(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function xo(i){return i>0?1:i<0?-1:0}function wx(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Yu(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function wr(i,e){return Dt(i.prev,i,i.next)<0?Dt(i,e,i.next)>=0&&Dt(i,i.prev,e)>=0:Dt(i,e,i.prev)<0||Dt(i,i.next,e)<0}function Ax(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function qu(i,e){let t=new Uc(i.i,i.x,i.y),n=new Uc(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function xu(i,e,t,n){let s=new Uc(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ar(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Uc(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Ex(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var mr=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];yu(e),_u(n,e);let o=e.length;t.forEach(yu);for(let c=0;c<t.length;c++)s.push(o),o+=t[c].length,_u(n,t[c]);let a=hx.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function yu(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function _u(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var qo=class i extends pt{constructor(e=new Mr([new Ae(.5,.5),new Ae(-.5,.5),new Ae(-.5,-.5),new Ae(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new gt(s,3)),this.setAttribute("uv",new gt(r,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:p-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,d=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:Tx,y,b=!1,A,E,T,P;d&&(y=d.getSpacedPoints(h),b=!0,f=!1,A=d.computeFrenetFrames(h,!1),E=new H,T=new H,P=new H),f||(m=0,p=0,g=0,x=0);let v=a.extractPoints(l),M=v.shape,L=v.holes;if(!mr.isClockWise(M)){M=M.reverse();for(let D=0,fe=L.length;D<fe;D++){let se=L[D];mr.isClockWise(se)&&(L[D]=se.reverse())}}let ee=mr.triangulateShape(M,L),I=M;for(let D=0,fe=L.length;D<fe;D++){let se=L[D];M=M.concat(se)}function z(D,fe,se){return D.clone().addScaledVector(fe,se)}let B=M.length,Z=ee.length;function q(D,fe,se){let ve,he,Ue,Le=D.x-fe.x,C=D.y-fe.y,w=se.x-D.x,S=se.y-D.y,U=Le*Le+C*C,O=Le*S-C*w;if(Math.abs(O)>Number.EPSILON){let V=Math.sqrt(U),ae=Math.sqrt(w*w+S*S),ge=fe.x-C/V,xe=fe.y+Le/V,De=se.x-S/ae,Ye=se.y+w/ae,ce=((De-ge)*S-(Ye-xe)*w)/(Le*S-C*w);ve=ge+Le*ce-D.x,he=xe+C*ce-D.y;let Ie=ve*ve+he*he;if(Ie<=2)return new Ae(ve,he);Ue=Math.sqrt(Ie/2)}else{let V=!1;Le>Number.EPSILON?w>Number.EPSILON&&(V=!0):Le<-Number.EPSILON?w<-Number.EPSILON&&(V=!0):Math.sign(C)===Math.sign(S)&&(V=!0),V?(ve=-C,he=Le,Ue=Math.sqrt(U)):(ve=Le,he=C,Ue=Math.sqrt(U/2))}return new Ae(ve/Ue,he/Ue)}let F=[];for(let D=0,fe=I.length,se=fe-1,ve=D+1;D<fe;D++,se++,ve++)se===fe&&(se=0),ve===fe&&(ve=0),F[D]=q(I[D],I[se],I[ve]);let J=[],W,j=F.concat();for(let D=0,fe=L.length;D<fe;D++){let se=L[D];W=[];for(let ve=0,he=se.length,Ue=he-1,Le=ve+1;ve<he;ve++,Ue++,Le++)Ue===he&&(Ue=0),Le===he&&(Le=0),W[ve]=q(se[ve],se[Ue],se[Le]);J.push(W),j=j.concat(W)}for(let D=0;D<m;D++){let fe=D/m,se=p*Math.cos(fe*Math.PI/2),ve=g*Math.sin(fe*Math.PI/2)+x;for(let he=0,Ue=I.length;he<Ue;he++){let Le=z(I[he],F[he],ve);oe(Le.x,Le.y,-se)}for(let he=0,Ue=L.length;he<Ue;he++){let Le=L[he];W=J[he];for(let C=0,w=Le.length;C<w;C++){let S=z(Le[C],W[C],ve);oe(S.x,S.y,-se)}}}let K=g+x;for(let D=0;D<B;D++){let fe=f?z(M[D],j[D],K):M[D];b?(T.copy(A.normals[0]).multiplyScalar(fe.x),E.copy(A.binormals[0]).multiplyScalar(fe.y),P.copy(y[0]).add(T).add(E),oe(P.x,P.y,P.z)):oe(fe.x,fe.y,0)}for(let D=1;D<=h;D++)for(let fe=0;fe<B;fe++){let se=f?z(M[fe],j[fe],K):M[fe];b?(T.copy(A.normals[D]).multiplyScalar(se.x),E.copy(A.binormals[D]).multiplyScalar(se.y),P.copy(y[D]).add(T).add(E),oe(P.x,P.y,P.z)):oe(se.x,se.y,u/h*D)}for(let D=m-1;D>=0;D--){let fe=D/m,se=p*Math.cos(fe*Math.PI/2),ve=g*Math.sin(fe*Math.PI/2)+x;for(let he=0,Ue=I.length;he<Ue;he++){let Le=z(I[he],F[he],ve);oe(Le.x,Le.y,u+se)}for(let he=0,Ue=L.length;he<Ue;he++){let Le=L[he];W=J[he];for(let C=0,w=Le.length;C<w;C++){let S=z(Le[C],W[C],ve);b?oe(S.x,S.y+y[h-1].y,y[h-1].x+se):oe(S.x,S.y,u+se)}}}X(),de();function X(){let D=s.length/3;if(f){let fe=0,se=B*fe;for(let ve=0;ve<Z;ve++){let he=ee[ve];be(he[2]+se,he[1]+se,he[0]+se)}fe=h+m*2,se=B*fe;for(let ve=0;ve<Z;ve++){let he=ee[ve];be(he[0]+se,he[1]+se,he[2]+se)}}else{for(let fe=0;fe<Z;fe++){let se=ee[fe];be(se[2],se[1],se[0])}for(let fe=0;fe<Z;fe++){let se=ee[fe];be(se[0]+B*h,se[1]+B*h,se[2]+B*h)}}n.addGroup(D,s.length/3-D,0)}function de(){let D=s.length/3,fe=0;ye(I,fe),fe+=I.length;for(let se=0,ve=L.length;se<ve;se++){let he=L[se];ye(he,fe),fe+=he.length}n.addGroup(D,s.length/3-D,1)}function ye(D,fe){let se=D.length;for(;--se>=0;){let ve=se,he=se-1;he<0&&(he=D.length-1);for(let Ue=0,Le=h+m*2;Ue<Le;Ue++){let C=B*Ue,w=B*(Ue+1),S=fe+ve+C,U=fe+he+C,O=fe+he+w,V=fe+ve+w;Ce(S,U,O,V)}}}function oe(D,fe,se){c.push(D),c.push(fe),c.push(se)}function be(D,fe,se){ke(D),ke(fe),ke(se);let ve=s.length/3,he=_.generateTopUV(n,s,ve-3,ve-2,ve-1);Ge(he[0]),Ge(he[1]),Ge(he[2])}function Ce(D,fe,se,ve){ke(D),ke(fe),ke(ve),ke(fe),ke(se),ke(ve);let he=s.length/3,Ue=_.generateSideWallUV(n,s,he-6,he-3,he-2,he-1);Ge(Ue[0]),Ge(Ue[1]),Ge(Ue[3]),Ge(Ue[1]),Ge(Ue[2]),Ge(Ue[3])}function ke(D){s.push(c[D*3+0]),s.push(c[D*3+1]),s.push(c[D*3+2])}function Ge(D){r.push(D.x),r.push(D.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Cx(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Dc[s.type]().fromJSON(s)),new i(n,e.options)}},Tx={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[s*3],h=e[s*3+1];return[new Ae(r,o),new Ae(a,c),new Ae(l,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],u=e[n*3+2],f=e[s*3],p=e[s*3+1],g=e[s*3+2],x=e[r*3],m=e[r*3+1],d=e[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new Ae(o,1-c),new Ae(l,1-u),new Ae(f,1-g),new Ae(x,1-d)]:[new Ae(a,1-c),new Ae(h,1-u),new Ae(p,1-g),new Ae(m,1-d)]}};function Cx(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Zo=class i extends Yo{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Ko=class i extends pt{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],c=[],l=[],h=[],u=e,f=(t-e)/s,p=new H,g=new Ae;for(let x=0;x<=s;x++){for(let m=0;m<=n;m++){let d=r+m/n*o;p.x=u*Math.cos(d),p.y=u*Math.sin(d),c.push(p.x,p.y,p.z),l.push(0,0,1),g.x=(p.x/t+1)/2,g.y=(p.y/t+1)/2,h.push(g.x,g.y)}u+=f}for(let x=0;x<s;x++){let m=x*(n+1);for(let d=0;d<n;d++){let _=d+m,y=_,b=_+n+1,A=_+n+2,E=_+1;a.push(y,b,E),a.push(b,A,E)}}this.setIndex(a),this.setAttribute("position",new gt(c,3)),this.setAttribute("normal",new gt(l,3)),this.setAttribute("uv",new gt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Gi=class i extends pt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new H,f=new H,p=[],g=[],x=[],m=[];for(let d=0;d<=n;d++){let _=[],y=d/n,b=0;d===0&&o===0?b=.5/t:d===n&&c===Math.PI&&(b=-.5/t);for(let A=0;A<=t;A++){let E=A/t;u.x=-e*Math.cos(s+E*r)*Math.sin(o+y*a),u.y=e*Math.cos(o+y*a),u.z=e*Math.sin(s+E*r)*Math.sin(o+y*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),m.push(E+b,1-y),_.push(l++)}h.push(_)}for(let d=0;d<n;d++)for(let _=0;_<t;_++){let y=h[d][_+1],b=h[d][_],A=h[d+1][_],E=h[d+1][_+1];(d!==0||o>0)&&p.push(y,b,E),(d!==n-1||c<Math.PI)&&p.push(b,A,E)}this.setIndex(p),this.setAttribute("position",new gt(g,3)),this.setAttribute("normal",new gt(x,3)),this.setAttribute("uv",new gt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var bi=class i extends pt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],h=new H,u=new H,f=new H;for(let p=0;p<=n;p++)for(let g=0;g<=s;g++){let x=g/s*r,m=p/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(x),u.y=(e+t*Math.cos(m))*Math.sin(x),u.z=t*Math.sin(m),a.push(u.x,u.y,u.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(g/s),l.push(p/n)}for(let p=1;p<=n;p++)for(let g=1;g<=s;g++){let x=(s+1)*p+g-1,m=(s+1)*(p-1)+g-1,d=(s+1)*(p-1)+g,_=(s+1)*p+g;o.push(x,m,_),o.push(m,d,_)}this.setIndex(o),this.setAttribute("position",new gt(a,3)),this.setAttribute("normal",new gt(c,3)),this.setAttribute("uv",new gt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var me=class extends ti{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Be(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Du,this.normalScale=new Ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Er=class extends me{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ae(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Kt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Be(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Be(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Be(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function yo(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Rx(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Us=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Fc=class extends Us{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:vh,endingEnd:vh}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Mh:r=e,a=2*t-n;break;case Sh:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Mh:o=e,c=2*n-t;break;case Sh:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,p=this._weightNext,g=(n-t)/(s-t),x=g*g,m=x*g,d=-f*m+2*f*x-f*g,_=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*g+1,y=(-1-p)*m+(1.5+p)*x+.5*g,b=p*m-p*x;for(let A=0;A!==a;++A)r[A]=d*o[h+A]+_*o[l+A]+y*o[c+A]+b*o[u+A];return r}},Oc=class extends Us{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*u+o[c+f]*h;return r}},zc=class extends Us{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Rn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=yo(t,this.TimeBufferType),this.values=yo(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:yo(e.times,Array),values:yo(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new zc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Oc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Fc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case bo:t=this.InterpolantFactoryMethodDiscrete;break;case vo:t=this.InterpolantFactoryMethodLinear;break;case Ea:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return bo;case this.InterpolantFactoryMethodLinear:return vo;case this.InterpolantFactoryMethodSmooth:return Ea}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){e=!1;break}if(o!==null&&o>c){e=!1;break}o=c}if(s!==void 0&&Rx(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ea,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(s)c=!0;else{let u=a*n,f=u-n,p=u+n;for(let g=0;g!==n;++g){let x=t[u+g];if(x!==t[f+g]||x!==t[p+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*n,f=o*n;for(let p=0;p!==n;++p)t[f+p]=t[u+p]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Rn.prototype.TimeBufferType=Float32Array;Rn.prototype.ValueBufferType=Float32Array;Rn.prototype.DefaultInterpolation=vo;var Hi=class extends Rn{};Hi.prototype.ValueTypeName="bool";Hi.prototype.ValueBufferType=Array;Hi.prototype.DefaultInterpolation=bo;Hi.prototype.InterpolantFactoryMethodLinear=void 0;Hi.prototype.InterpolantFactoryMethodSmooth=void 0;var Bc=class extends Rn{};Bc.prototype.ValueTypeName="color";var Gc=class extends Rn{};Gc.prototype.ValueTypeName="number";var Hc=class extends Us{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let h=l+a;l!==h;l+=4)Nn.slerpFlat(r,0,o,l-a,o,l,c);return r}},Tr=class extends Rn{InterpolantFactoryMethodLinear(e){return new Hc(this.times,this.values,this.getValueSize(),e)}};Tr.prototype.ValueTypeName="quaternion";Tr.prototype.DefaultInterpolation=vo;Tr.prototype.InterpolantFactoryMethodSmooth=void 0;var Vi=class extends Rn{};Vi.prototype.ValueTypeName="string";Vi.prototype.ValueBufferType=Array;Vi.prototype.DefaultInterpolation=bo;Vi.prototype.InterpolantFactoryMethodLinear=void 0;Vi.prototype.InterpolantFactoryMethodSmooth=void 0;var Vc=class extends Rn{};Vc.prototype.ValueTypeName="vector";var Wc=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let p=l[u],g=l[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null}}},Px=new Wc,Xc=class{constructor(e){this.manager=e!==void 0?e:Px,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Xc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Jo=class extends Pt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Be(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}},Fs=class extends Jo{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Pt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Be(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},tc=new dt,bu=new H,vu=new H,Yc=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ae(512,512),this.map=null,this.mapPass=null,this.matrix=new dt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new yr,this._frameExtents=new Ae(1,1),this._viewportCount=1,this._viewports=[new Yt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;bu.setFromMatrixPosition(e.matrixWorld),t.position.copy(bu),vu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(vu),t.updateMatrixWorld(),tc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(tc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(tc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var qc=class extends Yc{constructor(){super(new Uo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},vi=class extends Jo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Pt.DEFAULT_UP),this.updateMatrix(),this.target=new Pt,this.shadow=new qc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var el="\\[\\]\\.:\\/",Ix=new RegExp("["+el+"]","g"),tl="[^"+el+"]",Lx="[^"+el.replace("\\.","")+"]",Dx=/((?:WC+[\/:])*)/.source.replace("WC",tl),Nx=/(WCOD+)?/.source.replace("WCOD",Lx),kx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",tl),Ux=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",tl),Fx=new RegExp("^"+Dx+Nx+kx+Ux+"$"),Ox=["material","materials","bones","map"],Zc=class{constructor(e,t,n){let s=n||Rt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Rt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Ix,"")}static parseTrackName(e){let t=Fx.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Ox.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return;if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material||!e.material.materials)return;e=e.material.materials;break;case"bones":if(!e.skeleton)return;e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material||!e.material.map)return;e=e.material.map;break;default:if(e[n]===void 0)return;e=e[n]}if(l!==void 0){if(e[l]===void 0)return;e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry||!e.geometry.morphAttributes)return;e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Rt.Composite=Zc;Rt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Rt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Rt.prototype.GetterByBindingType=[Rt.prototype._getValue_direct,Rt.prototype._getValue_array,Rt.prototype._getValue_arrayElement,Rt.prototype._getValue_toArray];Rt.prototype.SetterByBindingTypeAndVersioning=[[Rt.prototype._setValue_direct,Rt.prototype._setValue_direct_setNeedsUpdate,Rt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_array,Rt.prototype._setValue_array_setNeedsUpdate,Rt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_arrayElement,Rt.prototype._setValue_arrayElement_setNeedsUpdate,Rt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_fromArray,Rt.prototype._setValue_fromArray_setNeedsUpdate,Rt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var r_=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}}));typeof window<"u"&&(window.__THREE__||(window.__THREE__="160"));function nl(i,e,t){let n=Number.isFinite(i)&&i>0?i:1;return t==="low"?Math.min(n,1):Math.min(n,e?1.25:2)}var Zu=Object.freeze([Object.freeze({level:0,skyDetail:1,particles:1,speedLines:1,edgeBlur:1,carDetail:1,shadows:!0,pixelRatio:2}),Object.freeze({level:1,skyDetail:1,particles:1,speedLines:.7,edgeBlur:0,carDetail:.75,shadows:!0,pixelRatio:2}),Object.freeze({level:2,skyDetail:.5,particles:.5,speedLines:.45,edgeBlur:0,carDetail:.5,shadows:!0,pixelRatio:1}),Object.freeze({level:3,skyDetail:.5,particles:.25,speedLines:.2,edgeBlur:0,carDetail:.35,shadows:!1,pixelRatio:1})]);function il(i){let e=Math.max(0,Math.min(Zu.length-1,Math.round(Number.isFinite(i)?i:0)));return Zu[e]}function Ku(i){return il(i).carDetail}function zx(i){return i==="low"?{quality:"low",shadows:!1,smoke:!1,shake:!1,pixelRatioCap:1}:{quality:i==="auto"?"auto":"high",shadows:!0,smoke:!0,shake:!0,pixelRatioCap:2}}function Ju(i,e,t,n,s){let r=zx(t);return i&&(i.shadowMap&&(i.shadowMap.enabled=r.shadows,i.shadowMap.needsUpdate=!0),typeof i.setPixelRatio=="function"&&i.setPixelRatio(nl(n,s,r.quality))),e&&(e.castShadow=r.shadows),r}var zs={ink:"#060911",ink2:"#0c1322",surface:"#111a2e",paper:"#f4f7fb",dim:"#9aa7bd",accent:"#ffb703",accentHot:"#ffd166",accentDeep:"#8a4f00",secondary:"#38d6ff",secondaryDeep:"#0a3f52",danger:"#ff3b30",night:"#070b16",fog:"#0a1020",road:"#1b212c",roadLight:"#222a38",kerb:"#eef2f7",lamp:"#fff4d6",lampGlow:"#ffe6a8",tail:"#ff2a1a",tailDim:"#5a0c08",glass:"#0a1220"},Bx=1.35,Gx=4.6;function Un(i){return i<0?0:i>1?1:i}function $u(i){let e=String(i).replace("#","").trim(),t=e.length===3?e.split("").map(s=>s+s).join(""):e,n=parseInt(t,16);return!Number.isFinite(n)||t.length!==6?{r:0,g:0,b:0}:{r:n>>16&255,g:n>>8&255,b:n&255}}function Hx(i){let e=function(t){return Math.max(0,Math.min(255,Math.round(t))).toString(16).padStart(2,"0")};return"#"+e(i.r)+e(i.g)+e(i.b)}function St(i,e,t){let n=$u(i),s=$u(e),r=Un(Number.isFinite(t)?t:0);return Hx({r:n.r+(s.r-n.r)*r,g:n.g+(s.g-n.g)*r,b:n.b+(s.b-n.b)*r})}function sl(i){return i?Gx:Bx}function ju(i){return i?1.45:1}function Qu(i){return St(zs.tailDim,zs.tail,i?1:.5)}var Vx=62;var Wx=14;function Rr(i){let e=Number.isFinite(i)?i:0;return Un((e-8)/22)}function tf(i,e,t){let n=Number.isFinite(i)?i:0,s=Un((n-Wx)/14),r=e?1:0,o=t?1:0;return Vx+s*14+r*(2+s*5)+o*(1.2+s*4.2)}function nf(i,e,t){let n=Rr(i),s=e?1:0,r=Un(Number.isFinite(t)?t:0);return n*2.6+s*1.3+r*1.9}function sf(i,e){let t=Number.isFinite(i)?i:0,n=Number.isFinite(e)?e:0;return n<=.4||t>7?0:Un(1-t/7)*Un(n)}function rf(i,e){let t=Rr(i),n=e?1:0;return 6.75-t*2.1-n*.6}function of(i,e){return 7.5+Rr(i)*2.4+(e?.9:0)}function af(i,e,t){let n=Un(Number.isFinite(i)?i:0),s=Un(Number.isFinite(e)?e:0),r=Number.isFinite(t)?t:0,o=Un(r/10);return s*.055-n*.036*(.25+o*.75)}function cf(i,e){let t=Number.isFinite(i)?i:0,n=Number.isFinite(e)?e:0;return Math.max(-.17,Math.min(.17,t*.22+n*.05))}var ef={city:{secondary:"#38d6ff",skyGlow:"#ff8a2c",sunGlow:"",stars:42,exposure:1.38,fill:.55,neon:!0,drySheen:.16},coast:{secondary:"#ff5a7a",skyGlow:"#ffd08a",sunGlow:"#ffe2a6",stars:0,exposure:1.16,fill:.4,neon:!1,drySheen:.12},mountain:{secondary:"#3fd0c9",skyGlow:"#dff2ff",sunGlow:"#fff6dc",stars:0,exposure:1.2,fill:.5,neon:!1,drySheen:.14},dock:{secondary:"#38d6ff",skyGlow:"#ff9b4a",sunGlow:"#ffc27a",stars:6,exposure:1.3,fill:.5,neon:!0,drySheen:.15},desert:{secondary:"#ff4f9a",skyGlow:"#ffb46a",sunGlow:"#ffd08a",stars:0,exposure:1.16,fill:.4,neon:!1,drySheen:.1},harbor:{secondary:"#38d6ff",skyGlow:"#4ad7ff",sunGlow:"",stars:18,exposure:1.34,fill:.6,neon:!0,drySheen:.22},snow:{secondary:"#7fe3ff",skyGlow:"#f4fbff",sunGlow:"#ffffff",stars:0,exposure:1.12,fill:.5,neon:!1,drySheen:.14},motorway:{secondary:"#38d6ff",skyGlow:"#ff3d9a",sunGlow:"",stars:36,exposure:1.42,fill:.65,neon:!0,drySheen:.2},oldtown:{secondary:"#f6d37a",skyGlow:"#ffc27a",sunGlow:"#ffe2b0",stars:0,exposure:1.18,fill:.45,neon:!1,drySheen:.14},valley:{secondary:"#ffd2e0",skyGlow:"#ffb48a",sunGlow:"#ffe6c2",stars:0,exposure:1.15,fill:.45,neon:!1,drySheen:.12},canyon:{secondary:"#ffd08a",skyGlow:"#ffb46a",sunGlow:"#ffe2a6",stars:0,exposure:1.18,fill:.42,neon:!1,drySheen:.1},quarry:{secondary:"#d7d2c0",skyGlow:"#d9d6c8",sunGlow:"#f4f0e2",stars:0,exposure:1.1,fill:.5,neon:!1,drySheen:.16}};function ta(i){let e=i&&i.props?i.props:"city",t=ef[e]||ef.city;return{accent:i&&i.accent?i.accent:"#ffb703",secondary:t.secondary,skyGlow:t.skyGlow,sunGlow:t.sunGlow,stars:t.stars,exposure:t.exposure,fill:t.fill,neon:t.neon,drySheen:t.drySheen}}var rl={engineForce:15,engineForceMul:1,brakeForce:26,reverseForce:8,drag:.011,rolling:.35,grip:7.5,gripMul:1,gripHandbrake:1.15,gripHandbrakeMul:1,steerRate:1.75,steerRateMul:1,steerSpeedRef:6,steerHighSpeedCut:.35,steerCutMul:1,handbrakeTurn:1.66,assistAngle:.54,assistGain:3.2,assistMax:1.2,assistGripHandbrakeMul:.84,assistDriftMinAngleMul:.72,assistDriftMinSpeedMul:.9,assistEngineForceMul:1.08,assistBrakeForceMul:1.1,assistSteerRateMul:1.08,assistSteerCutMul:.84,driftMinSpeed:5,driftMinAngle:.22,driftMaxAngle:.9,driftMaxSpeed:26,scorePerSecond:138,multiplierEvery:1.4,multiplierMax:8,chainGrace:.32,cleanExitBonus:1.18,cleanExitMinTime:.6,cleanExitPulse:2.4,runSeconds:90,crashSpeed:4,crashLock:.32,slowMoDuration:.32,slowMoScale:.35,nitroForce:18,nitroBurst:1.8,nitroCooldown:1.6,nitroStartCharge:.6,nitroFillDrift:.34,nitroFillNearMiss:.22,nearMissDistance:3.4,nearMissWall:.95,nearMissMinSpeed:8,nearMissCooldown:.9,nearMissHold:.06,countdownSeconds:3,countdownGoHold:.5,starThresholds:[5e3,3e4,7e4],arenaRadius:55,carRadius:1.4,carLength:4,carWidth:2,colors:{car:"#e23b2e",carDark:"#8e1f15",ground:"#1b212c",lines:"#222a38",accent:"#ffb703",sky:"#070b16",fog:"#0a1020"}};var lf={bodyW:2,bodyH:.55,bodyL:4,bodyY:.62,noseW:1.9,noseH:.28,noseD:.7,noseY:.48,cabinW:1.62,cabinH:.52,cabinL:1.75,cabinZ:-.15,cabinY:1.12,roofW:1.66,roofH:.12,roofL:1.55,roofY:1.42,spoilerOn:!0,spoilerW:1.85,spoilerH:.1,spoilerD:.42,spoilerY:1.12,spoilerZ:-1.9,spoilerStandX:.6,lightX:.62,lightY:.66,lightW:.42,lightH:.16,lightD:.08,wheelX:.96,wheelZ:1.34,wheelY:.38,wheelScale:1};var Xx={city:[9500,12500,15e3],coast:[6500,9e3,11500],mountain:[1800,2600,3300],dock:[6500,8e3,9700],desert:[5200,6e3,7e3],harbor:[7500,9e3,10800],snow:[1800,2300,3200],motorway:[3e3,3600,4500],oldtown:[2400,3e3,3600],valley:[1900,2200,2700],canyon:[800,900,1050],quarry:[2600,3200,3800]};function Yx(i,e,t,n,s){let r=s*s,o=r*s,a=.5*(2*e[0]+(-i[0]+t[0])*s+(2*i[0]-5*e[0]+4*t[0]-n[0])*r+(-i[0]+3*e[0]-3*t[0]+n[0])*o),c=.5*(2*e[1]+(-i[1]+t[1])*s+(2*i[1]-5*e[1]+4*t[1]-n[1])*r+(-i[1]+3*e[1]-3*t[1]+n[1])*o);return[a,c]}function qx(i,e=16){let t=i.length,n=[];for(let c=0;c<t;c+=1){let l=i[(c-1+t)%t],h=i[c],u=i[(c+1)%t],f=i[(c+2)%t];for(let p=0;p<e;p+=1)n.push(Yx(l,h,u,f,p/e))}let s=n.length,r=[],o=0;for(let c=0;c<s;c+=1){let l=n[(c-1+s)%s],h=n[(c+1)%s],u=h[0]-l[0],f=h[1]-l[1],p=Math.hypot(u,f)||1;c>0&&(o+=Math.hypot(n[c][0]-n[c-1][0],n[c][1]-n[c-1][1]));let g=u/p,x=f/p;r.push({x:n[c][0],z:n[c][1],tx:g,tz:x,heading:Math.atan2(g,x),s:o})}let a=o+Math.hypot(n[0][0]-n[s-1][0],n[0][1]-n[s-1][1]);return{samples:r,length:a}}function Zx(i){let{samples:e,length:t}=qx(i.layout,i.segments||16),n=e.length,s=1/0,r=-1/0,o=1/0,a=-1/0;for(let m=0;m<n;m+=1)s=Math.min(s,e[m].x),r=Math.max(r,e[m].x),o=Math.min(o,e[m].z),a=Math.max(a,e[m].z);let c=i.width/2,l={minX:s-c,maxX:r+c,minZ:o-c,maxZ:a+c,cx:(s+r)/2,cz:(o+a)/2},h=n-4;for(let m=0;m<n;m+=1)if(e[m].s>=t-6){h=m;break}let u=e[h],f=e[0],p={x:u.x,z:u.z,heading:u.heading},g={x:f.x,z:f.z,heading:f.heading,index:0},x=[.25,.5,.75].map(m=>Math.floor(n*m));return{...i,starThresholds:Xx[i.id]||rl.starThresholds,samples:e,length:t,bounds:l,start:p,finish:g,checkpoints:x,startIndex:h}}var Kx=[{id:"city",name:"NEON DISTRICT",subtitle:"Night streets",difficulty:{level:1,label:"Easy"},unlockScore:0,width:15,layout:[[-56,-34],[-18,-40],[22,-34],[52,-36],[64,-12],[54,16],[26,22],[6,14],[-10,26],[-38,36],[-64,22],[-72,-8]],tuning:{engineForce:15,grip:7.5,gripHandbrake:1.2,steerRate:1.78,steerHighSpeedCut:.35,gripLossSpeed:26},theme:{sky:"#060a12",skyTop:"#02040a",fog:"#0a0f1a",fogNear:90,fogFar:230,ground:"#12161d",shoulder:"#1b2028",road:"#24272e",roadLine:"#e8e2c8",centerLine:"#f2b705",hemiSky:"#8fa6d6",hemiGround:"#12141a",hemiInt:.8,sunColor:"#bcd2ff",sunInt:1.2,sunPos:[40,72,24],accent:"#f2b705",props:"city",surface:"asphalt",mood:"night",night:!0,buildingColors:["#131a2a","#1a1f2e","#0f1622"],windowColor:"#ffd27a"}},{id:"coast",name:"SUNSET COAST",subtitle:"Coastal road at sunset",difficulty:{level:2,label:"Medium"},unlockScore:4e3,width:13,layout:[[-84,-22],[-58,-40],[-22,-44],[16,-40],[50,-30],[74,-10],[76,14],[52,30],[22,30],[2,20],[-22,22],[-46,36],[-72,30],[-88,6]],tuning:{engineForce:15.5,grip:7,gripHandbrake:1.15,steerRate:1.89,steerHighSpeedCut:.36,gripLossSpeed:20},theme:{sky:"#e9a36c",skyTop:"#2c4f7c",fog:"#e9a36c",fogNear:120,fogFar:290,ground:"#12505e",shoulder:"#d8c08f",road:"#3a3b3d",roadLine:"#f5efe0",centerLine:"#f2b705",hemiSky:"#ffe0b8",hemiGround:"#1a3f4a",hemiInt:.95,sunColor:"#ffb060",sunInt:2.6,sunPos:[-90,34,-30],accent:"#ff8a3c",props:"coast",surface:"asphalt",mood:"sunset"}},{id:"mountain",name:"RIDGE PASS",subtitle:"Mountain pass",difficulty:{level:3,label:"Hard"},unlockScore:9e3,width:10,layout:[[-64,-24],[-38,-40],[-8,-32],[16,-42],[42,-32],[66,-14],[62,14],[36,18],[14,8],[-6,20],[-26,34],[-54,30],[-74,6]],tuning:{engineForce:14.8,grip:6.4,gripHandbrake:1.05,steerRate:2,steerHighSpeedCut:.38,gripLossSpeed:15},theme:{sky:"#9bbbd6",skyTop:"#3d6a96",fog:"#b9cfe0",fogNear:110,fogFar:270,ground:"#d7e2e8",shoulder:"#aab8c0",road:"#33383d",roadLine:"#f4f7f8",centerLine:"#f2b705",hemiSky:"#e8f2ff",hemiGround:"#586470",hemiInt:1,sunColor:"#fff4e0",sunInt:2.5,sunPos:[50,82,-30],accent:"#5cc8ff",props:"mountain",surface:"asphalt",mood:"alpine"}},{id:"dock",name:"DOCKYARD RUN",subtitle:"Industrial dock",difficulty:{level:4,label:"Expert"},unlockScore:16e3,width:12,layout:[[-78,-26],[-42,-38],[-4,-34],[34,-38],[70,-28],[84,0],[66,24],[38,18],[16,34],[-14,40],[-42,28],[-64,34],[-84,6]],tuning:{engineForce:16,grip:6,gripHandbrake:1,steerRate:2.05,steerHighSpeedCut:.4,gripLossSpeed:12},theme:{sky:"#4b3540",skyTop:"#1c1a2e",fog:"#4b3540",fogNear:100,fogFar:250,ground:"#3b3d3f",shoulder:"#4a4b4d",road:"#2e3033",roadLine:"#e6d9b8",centerLine:"#ffb000",hemiSky:"#ffc590",hemiGround:"#231f24",hemiInt:.85,sunColor:"#ff9c5a",sunInt:1.9,sunPos:[-60,42,30],accent:"#ff9f1c",props:"dock",surface:"concrete",mood:"dusk",containerColors:["#b83b2f","#1f6f8b","#d98c1f","#2d6a4f","#6b7280"]}},{id:"desert",name:"DUST HIGHWAY",subtitle:"Desert highway",difficulty:{level:5,label:"Pro"},unlockScore:24e3,width:16,layout:[[-118,-34],[-76,-50],[-26,-48],[24,-50],[74,-46],[112,-30],[128,-4],[116,26],[84,38],[44,40],[0,36],[-46,40],[-94,36],[-124,14]],tuning:{engineForce:16.2,grip:6.8,gripHandbrake:1.1,steerRate:1.73,steerHighSpeedCut:.3,gripLossSpeed:22},theme:{sky:"#e07a4a",skyTop:"#2a1d4a",fog:"#d98a5a",fogNear:130,fogFar:320,ground:"#b8703e",shoulder:"#d9a05f",road:"#3a3438",roadLine:"#f7e7c4",centerLine:"#f2b705",hemiSky:"#ffd0a0",hemiGround:"#6b3b2a",hemiInt:.9,sunColor:"#ff9a4a",sunInt:2.2,sunPos:[-120,26,-40],accent:"#ff7a3c",props:"desert",surface:"sand",mood:"sunset"}},{id:"harbor",name:"RAIN HARBOR",subtitle:"Rain-soaked harbor",difficulty:{level:6,label:"Elite"},unlockScore:34e3,width:14,layout:[[-84,-30],[-52,-44],[-18,-36],[12,-44],[46,-40],[78,-24],[90,-2],[74,20],[46,16],[18,28],[-12,38],[-44,30],[-66,36],[-88,12]],tuning:{engineForce:15.3,grip:5.6,gripHandbrake:.95,steerRate:2.11,steerHighSpeedCut:.41,gripLossSpeed:10},theme:{sky:"#16232e",skyTop:"#070d16",fog:"#1a2a36",fogNear:70,fogFar:200,ground:"#182229",shoulder:"#243039",road:"#1b2228",roadLine:"#dfe9ef",centerLine:"#f2c94c",hemiSky:"#9fc4dd",hemiGround:"#121a20",hemiInt:.78,sunColor:"#9fc6ff",sunInt:1,sunPos:[30,70,-20],accent:"#4ad7ff",props:"harbor",surface:"wet",mood:"rain",night:!0,wet:!0,roadRoughness:.16,roadMetalness:.62,lightColor:"#bfe8ff",windowColor:"#b9e6ff",containerColors:["#25455a","#1b5f73","#8a3a2f","#3a4a56","#b9862f"],buildingColors:["#182732","#1d303c","#12202b"]}},{id:"snow",name:"FROST PASS",subtitle:"Snow pass",difficulty:{level:7,label:"Master"},unlockScore:46e3,width:9,layout:[[-72,-32],[-44,-46],[-14,-38],[14,-46],[44,-40],[68,-24],[66,-2],[42,10],[18,4],[0,18],[-18,34],[-44,30],[-58,14],[-76,22],[-88,4],[-84,-16]],tuning:{engineForce:14.5,grip:4.4,gripHandbrake:.85,steerRate:1.92,steerHighSpeedCut:.37,gripLossSpeed:6},theme:{sky:"#c9d9e8",skyTop:"#6f8fb0",fog:"#d7e3ee",fogNear:80,fogFar:230,ground:"#e8eff4",shoulder:"#cfdbe3",road:"#3b4249",roadLine:"#f4f8fb",centerLine:"#f2b705",hemiSky:"#f2f8ff",hemiGround:"#6c7c8a",hemiInt:1,sunColor:"#eaf4ff",sunInt:1.7,sunPos:[40,60,-50],accent:"#3fa9f5",props:"snow",surface:"snow",mood:"snow",snow:!0}},{id:"motorway",name:"NIGHT RING",subtitle:"Motorway ring at night",difficulty:{level:8,label:"Legend"},unlockScore:6e4,width:18,layout:[[-128,-30],[-86,-50],[-32,-58],[26,-58],[78,-50],[116,-32],[136,-2],[130,28],[102,46],[58,54],[6,52],[-46,54],[-94,44],[-128,22],[-138,-6]],tuning:{engineForce:17,grip:8.2,gripHandbrake:1.25,steerRate:1.62,steerHighSpeedCut:.28,gripLossSpeed:18},theme:{sky:"#05070f",skyTop:"#02030a",fog:"#070b18",fogNear:100,fogFar:280,ground:"#0e1218",shoulder:"#181e28",road:"#1a1e26",roadLine:"#e8edf2",centerLine:"#ffcc33",hemiSky:"#7f9cd6",hemiGround:"#0b0e14",hemiInt:.72,sunColor:"#a8c0ff",sunInt:1,sunPos:[60,90,30],accent:"#ff2e88",props:"motorway",surface:"concrete",mood:"night",night:!0,windowColor:"#bfe0ff",buildingColors:["#101626","#151b2a","#0b101d"]}}],hf=[{id:"oldtown",name:"OLD TOWN",subtitle:"Tight market streets",difficulty:{level:9,label:"Ace"},unlockScore:76e3,width:11,tuning:{engineForce:15.2,grip:8.4,gripHandbrake:1.28,steerRate:2.22,steerHighSpeedCut:.44,gripLossSpeed:14},theme:{sky:"#d9a05f",skyTop:"#2d5781",fog:"#d8b389",fogNear:55,fogFar:190,ground:"#7c6a52",shoulder:"#b49c7a",road:"#3b3a3d",roadLine:"#f4ead4",centerLine:"#f2b705",hemiSky:"#ffe4c2",hemiGround:"#40352b",hemiInt:.95,sunColor:"#ffd2a0",sunInt:2.3,sunPos:[-70,45,40],accent:"#d9532f",props:"oldtown",surface:"asphalt",mood:"morning",buildingColors:["#8c6f5a","#735747","#a3876f"],windowColor:"#ffe0a6"}},{id:"valley",name:"SUNRISE VALLEY",subtitle:"Fast sweepers at dawn",difficulty:{level:10,label:"Mythic"},unlockScore:92e3,width:17,tuning:{engineForce:17.6,grip:8,gripHandbrake:1.2,steerRate:1.5,steerHighSpeedCut:.24,gripLossSpeed:30},theme:{sky:"#f0a58a",skyTop:"#3a4f86",fog:"#e8c4b2",fogNear:110,fogFar:330,ground:"#5d8a4a",shoulder:"#95a36c",road:"#3c3d40",roadLine:"#f5f1e6",centerLine:"#f2c14e",hemiSky:"#ffe6d0",hemiGround:"#33482c",hemiInt:1,sunColor:"#ffd7b0",sunInt:2.2,sunPos:[100,50,30],accent:"#2f9e8f",props:"valley",surface:"asphalt",mood:"dawn",buildingColors:["#8c5a45","#6e4936","#a36e52"],windowColor:"#ffe0a6"}},{id:"canyon",name:"RED CANYON",subtitle:"Tight rock switchbacks",difficulty:{level:11,label:"Apex"},unlockScore:108e3,width:10.4,tuning:{engineForce:15.2,grip:8.4,gripHandbrake:1.28,steerRate:2.22,steerHighSpeedCut:.44,gripLossSpeed:21},theme:{sky:"#e8a15c",skyTop:"#3f5f9e",fog:"#e2b07e",fogNear:90,fogFar:260,ground:"#a65932",shoulder:"#c98a55",road:"#45403c",roadLine:"#f7ead2",centerLine:"#ffd166",hemiSky:"#ffe2c2",hemiGround:"#5a2d1c",hemiInt:.98,sunColor:"#ffd09a",sunInt:2.35,sunPos:[-80,52,34],accent:"#d9822b",props:"canyon",surface:"sand",mood:"canyon",buildingColors:["#9c5530","#b76a3e","#7f4328"],windowColor:"#ffe0a6"}},{id:"quarry",name:"STONE QUARRY",subtitle:"Wide pit with a blind hairpin",difficulty:{level:12,label:"Icon"},unlockScore:116e3,width:12.5,tuning:{engineForce:16.4,grip:8.3,gripHandbrake:1.22,steerRate:1.98,steerHighSpeedCut:.36,gripLossSpeed:16},theme:{sky:"#9c9a8a",skyTop:"#4a5866",fog:"#a9a89c",fogNear:95,fogFar:260,ground:"#7d7a70",shoulder:"#a19d8f",road:"#4a4a4a",roadLine:"#f1efe6",centerLine:"#e8c547",hemiSky:"#e6e4d8",hemiGround:"#3a3833",hemiInt:.94,sunColor:"#f2ead8",sunInt:2,sunPos:[70,62,-20],accent:"#e0a83c",props:"quarry",surface:"asphalt",mood:"quarry",buildingColors:["#77746a","#8c887b","#615f58"],windowColor:"#ffe6b0"}}];function Jx(i){return{...i,extra:!0,pending:!0}}var p_=hf.map(function(i){return i.id}),ol=Kx.map(Zx).concat(hf.map(Jx));var x_=Object.freeze({left:"a",right:"d",accelerate:"w",brake:"s",drift:"space",nitro:"shift"});var __=Object.freeze({A:0,B:1,X:2,Y:3,LB:4,RB:5,LT:6,RT:7,BACK:8,START:9});var $x=2;var w_=Object.freeze({version:$x,credits:"mirror of save.credits",done:"map of event id to { score, credits, stars, bestTime }",daily:"today's daily result or null",weekly:"this week's weekly event result or null"});var jx=10,C_=1/jx;var Qx=[{id:"stock",name:"Factory",price:0,color:null,dark:null},{id:"rally-red",name:"Rally red",price:350,color:"#c1121f",dark:"#75020c"},{id:"sunburst",name:"Sunburst",price:450,color:"#f2c21a",dark:"#8c6a04"},{id:"electric",name:"Electric",price:550,color:"#2f7fd8",dark:"#16467e"},{id:"midnight",name:"Midnight",price:700,color:"#1b2026",dark:"#080a0c"},{id:"pearl",name:"Pearl",price:800,color:"#e8edf1",dark:"#8f9aa2"},{id:"lime",name:"Lime",price:900,color:"#8fd14f",dark:"#426b1c"},{id:"hot-pink",name:"Hot pink",price:1050,color:"#f0549e",dark:"#8d1f57"},{id:"burnt",name:"Burnt orange",price:1200,color:"#ff7a1a",dark:"#9e3c06"},{id:"ice",name:"Ice cyan",price:1400,color:"#26c6da",dark:"#0d6570"},{id:"royal",name:"Royal purple",price:1650,color:"#8b5cf6",dark:"#41228c"},{id:"gunmetal",name:"Gunmetal",price:2e3,color:"#5b6570",dark:"#2b3238"}],uf={"sprint-lite":[{id:"candy-teal",name:"Candy teal",price:1500,color:"#14cfae",dark:"#076b59"},{id:"lemon",name:"Lemon",price:1500,color:"#f6e05e",dark:"#8a7d12"}],"iron-bull":[{id:"crimson-chrome",name:"Crimson chrome",price:1500,color:"#b3122a",dark:"#5c0714"},{id:"brass",name:"Brass",price:1500,color:"#c9a227",dark:"#6f5710"}]},ey=[{id:"stock",name:"Factory",color:"#b9c3ca",metalness:.8,roughness:.35,radius:1},{id:"sport",name:"Sport",color:"#e9eff3",metalness:.92,roughness:.2,radius:1.15},{id:"dark",name:"Shadow",color:"#252b30",metalness:.65,roughness:.5,radius:1.05},{id:"gold",name:"Gold",color:"#f2b705",metalness:.9,roughness:.25,radius:.95}];function al(i,e){for(let t=0;t<i.length;t+=1)if(i[t].id===e)return i[t];return null}function ff(i){let e=al(Qx,i);if(e)return e;let t=Object.keys(uf);for(let n=0;n<t.length;n+=1){let s=al(uf[t[n]],i);if(s)return s}return null}function df(i){return al(ey,i)}var pf=6,N_={free:{label:"Free run",blurb:"90 seconds. Drift to build the chain.",intro:"90 seconds on the lot. Slide, build the chain, bank it.",overTitle:"Run complete",scoreLabel:"Run score",resultLabel:"Best score"},timeAttack:{label:"Time attack",blurb:"One lap. Beat the target time.",intro:"One lap against the clock. Beat the target time.",overTitle:"Lap over",scoreLabel:"Lap score",resultLabel:"Best lap"},checkpointRush:{label:"Checkpoint rush",blurb:"Reach gates to add seconds before time runs out. Reach "+pf+" gates to win.",intro:"Start with 15 seconds. Each gate adds 5 more. Reach "+pf+" gates to win.",overTitle:"Rush over",scoreLabel:"Rush score",resultLabel:"Best run"},elimination:{label:"Elimination",blurb:"Keep the rival behind you for 90 seconds.",intro:"Keep the rival behind you for 90 seconds. If it passes, you lose.",overTitle:"Duel over",scoreLabel:"Duel score",resultLabel:"Best duel"},knockout:{label:"Knockout",blurb:"Eight cars. Last car each lap is out.",intro:"Eight cars on the grid. Last car each lap is out. Be the last one left.",overTitle:"Knockout done",scoreLabel:"Race score",resultLabel:"Best place"},rush:{label:"Rush",blurb:"Heavy traffic. Score with speed and close passes.",intro:"60 seconds in heavy traffic. Speed and close passes score. A crash costs your chain.",overTitle:"Rush run over",scoreLabel:"Rush points",resultLabel:"Best Rush run"}};var ty=["asphalt","concrete","wet","sand","snow"];function sa(i){let e=i&&i.theme?i.theme:{};return e.surface&&ty.indexOf(e.surface)!==-1?e.surface:e.props==="dock"||e.props==="motorway"?"concrete":e.props==="harbor"?"wet":e.props==="desert"?"sand":e.props==="snow"?"snow":"asphalt"}var mf={city:[{kind:"neonArch",s:.06,side:1,offset:0,span:!0,scale:1},{kind:"radioTower",s:.3,side:1,offset:12,scale:1},{kind:"hotelSign",s:.55,side:1,offset:8,scale:1},{kind:"billboard",s:.8,side:1,offset:9,scale:1}],coast:[{kind:"lighthouse",s:.06,side:1,offset:12,scale:1},{kind:"pier",s:.3,side:1,offset:8,scale:1},{kind:"beachHuts",s:.55,side:1,offset:7,scale:1},{kind:"rockArch",s:.8,side:1,offset:10,scale:1}],mountain:[{kind:"tunnelPortal",s:.06,side:1,offset:6,scale:1},{kind:"lookoutTower",s:.3,side:1,offset:10,scale:1},{kind:"alpineCabin",s:.55,side:1,offset:8,scale:1},{kind:"summitCross",s:.8,side:1,offset:12,scale:1}],dock:[{kind:"gantryCrane",s:.06,side:1,offset:7,scale:1},{kind:"containerTower",s:.3,side:1,offset:8,scale:1},{kind:"waterTower",s:.55,side:1,offset:9,scale:1},{kind:"dockSign",s:.8,side:1,offset:0,span:!0,scale:1}],desert:[{kind:"rockArch",s:.06,side:1,offset:7,scale:1},{kind:"windpump",s:.3,side:1,offset:8,scale:1},{kind:"diner",s:.55,side:1,offset:9,scale:1},{kind:"highwayShield",s:.8,side:1,offset:7,scale:1}],harbor:[{kind:"ferry",s:.06,side:1,offset:14,scale:1},{kind:"harborCrane",s:.3,side:1,offset:9,scale:1},{kind:"beacon",s:.55,side:1,offset:8,scale:1},{kind:"harborSign",s:.8,side:1,offset:0,span:!0,scale:1}],snow:[{kind:"chalet",s:.06,side:1,offset:10,scale:1},{kind:"skiLift",s:.3,side:1,offset:9,scale:1},{kind:"iceArch",s:.55,side:1,offset:0,span:!0,scale:1},{kind:"summitMast",s:.8,side:1,offset:11,scale:1}],motorway:[{kind:"gantry",s:.06,side:1,offset:0,span:!0,scale:1},{kind:"controlTower",s:.3,side:1,offset:11,scale:1},{kind:"signTower",s:.55,side:1,offset:8,scale:1},{kind:"ringArch",s:.8,side:1,offset:0,span:!0,scale:1}],oldtown:[{kind:"marketArch",s:.06,side:1,offset:0,span:!0,scale:1},{kind:"bellTower",s:.3,side:1,offset:9,scale:1},{kind:"fountain",s:.55,side:-1,offset:8,scale:1},{kind:"townHall",s:.8,side:1,offset:10,scale:1}],valley:[{kind:"valleyArch",s:.06,side:1,offset:0,span:!0,scale:1},{kind:"grainSilo",s:.3,side:1,offset:10,scale:1},{kind:"windTurbine",s:.55,side:1,offset:12,scale:1},{kind:"driveInScreen",s:.8,side:1,offset:10,scale:1}],canyon:[{kind:"canyonArch",s:.06,side:1,offset:0,span:!0,scale:1},{kind:"rockSpire",s:.3,side:1,offset:9,scale:1},{kind:"balancedRock",s:.55,side:1,offset:9,scale:1},{kind:"canyonLodge",s:.8,side:1,offset:8,scale:1}],quarry:[{kind:"quarryGate",s:.06,side:1,offset:0,span:!0,scale:1},{kind:"stoneCrusher",s:.3,side:1,offset:10,scale:1},{kind:"excavator",s:.55,side:1,offset:9,scale:1},{kind:"mineHeadframe",s:.8,side:1,offset:9,scale:1}]};function gf(i,e){let t=i.samples,n=t.length,s=(e%1+1)%1,r=Math.min(n-1,Math.floor(s*n));return{sample:t[r],index:r}}function xf(i,e){let t=e.tz,n=-e.tx,s=e.x-i.bounds.cx,r=e.z-i.bounds.cz;return t*s+n*r<0&&(t=-t,n=-n),{x:t,z:n}}function ny(i,e){let{sample:t}=gf(i,e.s),n=i.width/2;if(e.span)return{kind:e.kind,x:t.x,z:t.z,ry:t.heading,heading:t.heading,span:!0,scale:e.scale||1};let s=xf(i,t),r=e.side<0?-1:1,o=n+(e.offset||8);return{kind:e.kind,x:t.x+s.x*o*r,z:t.z+s.z*o*r,ry:t.heading,heading:t.heading,span:!1,scale:e.scale||1}}function iy(i){let e=i&&i.id;return(mf[e]||mf.city).map(n=>Object.assign({},n))}function yf(i){return iy(i).map(e=>ny(i,e))}function _f(i,e=4.5,t=.22){let n=i.samples,s=n.length,r=i.width/2,o=Math.max(8,Math.round(i.length/e)),a=[];for(let c=0;c<o;c+=1){let l=n[Math.floor(c/o*s)],h=l.tz,u=-l.tx;for(let f=-1;f<=1;f+=2)a.push({x:l.x+h*f*(r+t),z:l.z+u*f*(r+t),ry:l.heading,color:c%2===0?0:1,side:f,k:c})}return a}function bf(i){let e=i&&i.props;return{city:["#f2b705","#20242c"],coast:["#efe7d8","#c94a34"],mountain:["#e8edf2","#3a4a52"],dock:["#d9a514","#2a2e33"],desert:["#f0d9b5","#a8553a"],harbor:["#9fd8ea","#1f3340"],snow:["#f4fbff","#7fa7c9"],motorway:["#ff2e88","#20242c"],oldtown:["#f0d8b0","#8a3b2a"],valley:["#f4f0e0","#2f8f6a"],canyon:["#f2d3a0","#8a3d22"],quarry:["#e8e2d0","#55534c"]}[e]||["#eef2f7","#3a3f47"]}function Bs(i){let e=Math.max(0,i|0),t=[];for(let n=0;n<4;n+=1)for(let s=0;s<e;s+=1)s%4===n&&t.push(s);return t}function cl(i,e){let t=Math.max(0,i|0),n=Number.isFinite(e)?e:1,s=n<0?0:n>1?1:n;return Math.min(t,Math.ceil(t*s))}var sy=[{level:0,landmarkCount:4,keep:1,kerbKeep:1,lampKeep:1,signCount:2,standCount:2,weatherKeep:1},{level:1,landmarkCount:3,keep:.75,kerbKeep:.75,lampKeep:.75,signCount:1,standCount:1,weatherKeep:.75},{level:2,landmarkCount:2,keep:.5,kerbKeep:.5,lampKeep:.5,signCount:1,standCount:1,weatherKeep:.5},{level:3,landmarkCount:1,keep:.25,kerbKeep:.25,lampKeep:.5,signCount:0,standCount:0,weatherKeep:.25}];function ll(i){let e=Math.max(0,Math.min(3,Math.round(Number.isFinite(i)?i:0)));return sy[e]}function ry(i,e,t){let n=1/0;for(let s=0;s<i.samples.length;s+=1){let r=i.samples[s],o=Math.hypot(r.x-e,r.z-t);o<n&&(n=o)}return n}function vf(i,e,t,n){let s=i.width/2+2.5,r=[t||1,t===-1?1:-1],o=[n,n+2,n+4,n+7,n+10,n+14];for(let a=0;a<r.length;a+=1)for(let c=0;c<o.length;c+=1){let l=ia(i,e,r[a],o[c]);if(ry(i,l.x,l.z)>=s)return l}return ia(i,e,t,n)}function Mf(i){return[{s:.2,side:1,offset:6.5},{s:.7,side:1,offset:6.5}].map(e=>vf(i,e.s,e.side,e.offset))}function hl(i){return[{s:.12,side:1,offset:7.5},{s:.62,side:1,offset:7.5}].map(e=>vf(i,e.s,e.side,e.offset))}function ia(i,e,t,n){let{sample:s}=gf(i,e),r=xf(i,s),o=t<0?-1:1,a=i.width/2+n;return{x:s.x+r.x*a*o,z:s.z+r.z*a*o,ry:s.heading,heading:s.heading}}var oy=Object.freeze(["base","dusk","night","rain"]),ay=Object.freeze({base:{label:"Base",blurb:"The track's own light."},dusk:{label:"Dusk",blurb:"Low sun, warm haze and the first lamps."},night:{label:"Night",blurb:"Dark sky, bright lamps and headlights."},rain:{label:"Rain",blurb:"Wet road, spray and a grey sky."}});function Wi(i){return oy.indexOf(i)>=0?i:"base"}function wf(i){return ay[Wi(i)].label}function ra(i){return!!(i&&i.theme&&(i.theme.snow||i.theme.props==="snow"))}function Af(i){return!!(i&&i.theme&&i.theme.props==="desert")}function Sf(i){return!!(i&&i.theme&&i.theme.props==="harbor")}function cy(i,e){let t=Wi(e);return t==="base"||t==="dusk"||t==="night"?ra(i)?"snow":Sf(i)?"rain":null:ra(i)?"snow":Af(i)?"dust":"rain"}function Ef(i,e){let t=cy(i,e);return t==="rain"?{color:"#b9dcff",size:.32,speed:38,driftX:5,opacity:.5,count:420,height:28}:t==="snow"?{color:"#ffffff",size:.42,speed:4.6,driftX:1.4,opacity:.85,count:380,height:24}:t==="dust"?{color:"#e0b07a",size:.5,speed:1.2,driftX:9,opacity:.32,count:260,height:18}:null}function Tf(i,e){let t=Wi(e),n=i&&i.theme||{};if(t==="base")return n;let s=!!n.wet;if(t==="dusk")return{...n,sky:St(n.sky||"#9bbbd6","#e07a4a",.55),skyTop:St(n.skyTop||"#3d6a96","#2a1d4a",.6),fog:St(n.fog||"#b9cfe0","#d98a5a",.5),ground:St(n.ground||"#d7e2e8","#6b4a3a",.35),shoulder:St(n.shoulder||"#aab8c0","#8a6a52",.35),hemiSky:St(n.hemiSky||"#e8f2ff","#ffd0a0",.55),hemiGround:St(n.hemiGround||"#586470","#3a2a2a",.5),hemiInt:Math.min(n.hemiInt||1,.9),sunColor:St(n.sunColor||"#fff4e0","#ff9a4a",.78),sunInt:Math.max(.85,(n.sunInt||2.2)*.78),sunPos:[n.sunPos?n.sunPos[0]:40,26,n.sunPos?n.sunPos[2]:20],mood:"dusk",night:!1,wet:s,stars:8};if(t==="night")return{...n,sky:St(n.sky||"#9bbbd6","#05070f",.78),skyTop:St(n.skyTop||"#3d6a96","#02030a",.82),fog:St(n.fog||"#b9cfe0","#070b18",.72),ground:St(n.ground||"#d7e2e8","#0e1218",.65),shoulder:St(n.shoulder||"#aab8c0","#181e28",.6),hemiSky:St(n.hemiSky||"#e8f2ff","#c08a7c",.5),hemiGround:St(n.hemiGround||"#586470","#2a1916",.65),hemiInt:Math.max(.6,(n.hemiInt||1)*.76),sunColor:St(n.sunColor||"#fff4e0","#ff9c5c",.78),sunInt:Math.max(.8,(n.sunInt||2.2)*.54),sunPos:[n.sunPos?n.sunPos[0]:40,28,n.sunPos?n.sunPos[2]:20],mood:"night",night:!0,wet:s,stars:36};let r=ra(i),o=Af(i),a=!r&&!o;return{...n,sky:St(n.sky||"#9bbbd6","#16232e",.72),skyTop:St(n.skyTop||"#3d6a96","#070d16",.78),fog:St(n.fog||"#b9cfe0","#1a2a36",.68),ground:St(n.ground||"#d7e2e8",o?"#6b4a3a":"#182229",.6),shoulder:St(n.shoulder||"#aab8c0",o?"#8a6a52":"#243039",.55),hemiSky:St(n.hemiSky||"#e8f2ff","#9fc4dd",.55),hemiGround:St(n.hemiGround||"#586470","#121a20",.65),hemiInt:Math.max(.6,(n.hemiInt||1)*.78),sunColor:St(n.sunColor||"#fff4e0","#9fc6ff",.7),sunInt:Math.max(.7,(n.sunInt||2.2)*.5),sunPos:[n.sunPos?n.sunPos[0]:40,70,n.sunPos?n.sunPos[2]:20],mood:r?"snow":o?"dusk":"rain",night:!r&&!o,wet:a,roadRoughness:a?.16:n.roadRoughness,roadMetalness:a?.62:n.roadMetalness,lightColor:n.lightColor||"#bfe8ff",stars:r?0:18}}var ly=Object.freeze([Object.freeze({id:"easy",name:"Easy",rivalScoreScale:.84,rivalSkillShift:-.08,rivalPaceShift:-.35,blurb:"Rivals score 16% less and drive with less skill."}),Object.freeze({id:"normal",name:"Normal",rivalScoreScale:1,rivalSkillShift:0,rivalPaceShift:0,blurb:"Standard rivals. Your scoring and cash stay the same at every level."}),Object.freeze({id:"hard",name:"Hard",rivalScoreScale:1.2,rivalSkillShift:.08,rivalPaceShift:.4,blurb:"Rivals score 20% more and drive sharper. You need more points to win; cash stays the same."})]),G_=Object.freeze(ly.map(i=>i.id));var Nb=Object.freeze(["version","tutorialDone","credits","owned","selected","upgrades","selectedTrackId","unlocked","tracks","carBests","career","ghostOn","ghosts","looks","selectedMode","atmosphere","modeBests","modeWins","leaderboards","guideDone","difficulty","difficultyPicked","assistSteer","assistBrake","soundOn","masterVolume","engineVolume","musicVolume","sfxVolume","controls","quality","gamepad","vibration","keyMap","stats","achievements"]);var oa=[{id:"vortex",name:"VORTEX",paint:"#e23b2e",paintDark:"#8e1f15",stripe:"#ffb703",glass:"#0a1220",rim:"#e8edf3",rimDark:"#232a33",headlight:"#fff4d6",taillight:"#ff2a1a",underglow:"#ffb703",shape:{kind:"hatch",length:4.1,width:1.92,noseHeight:.58,beltHeight:.84,roofHeight:1.32,cabinFront:.72,cabinRear:-1.42,roofFront:.22,roofRear:-1.18,cabinWidth:1.62,roofWidth:1.34,spoiler:"wing",wheelRadius:.36,wheelWidth:.3,wheelFront:1.28,wheelRear:-1.32}},{id:"kaze",name:"KAZE",paint:"#1fb6c9",paintDark:"#0d5f6b",stripe:"#f4f7fb",glass:"#07161c",rim:"#202a33",rimDark:"#0f1418",headlight:"#e9fbff",taillight:"#ff3b6b",underglow:null,shape:{kind:"coupe",length:3.85,width:1.8,noseHeight:.6,beltHeight:.8,roofHeight:1.34,cabinFront:.62,cabinRear:-1.52,roofFront:.18,roofRear:-1.32,cabinWidth:1.5,roofWidth:1.18,spoiler:"lip",wheelRadius:.34,wheelWidth:.28,wheelFront:1.2,wheelRear:-1.22}},{id:"sable",name:"SABLE",paint:"#7b3fe4",paintDark:"#3a1a78",stripe:"#ffd166",glass:"#0d0a1c",rim:"#f2c14e",rimDark:"#2a2130",headlight:"#fff0c2",taillight:"#ff2a1a",underglow:null,shape:{kind:"muscle",length:4.55,width:1.98,noseHeight:.66,beltHeight:.88,roofHeight:1.24,cabinFront:.4,cabinRear:-1.2,roofFront:.04,roofRear:-.8,cabinWidth:1.58,roofWidth:1.26,spoiler:"wing",wheelRadius:.38,wheelWidth:.34,wheelFront:1.42,wheelRear:-1.44}},{id:"comet",name:"COMET",paint:"#eef1f6",paintDark:"#8f98a8",stripe:"#ffb703",glass:"#101826",rim:"#39424f",rimDark:"#1b2129",headlight:"#fff8e6",taillight:"#ff3b30",underglow:null,shape:{kind:"van",length:4.6,width:2,noseHeight:.8,beltHeight:.98,roofHeight:1.78,cabinFront:1.05,cabinRear:-2.02,roofFront:.82,roofRear:-1.94,cabinWidth:1.84,roofWidth:1.64,spoiler:"none",wheelRadius:.38,wheelWidth:.32,wheelFront:1.42,wheelRear:-1.5}},{id:"dune",name:"DUNE",paint:"#ff8a1f",paintDark:"#9c4a00",stripe:"#111a2e",glass:"#121212",rim:"#15181c",rimDark:"#0a0c0f",headlight:"#fff1cf",taillight:"#ff2a1a",underglow:null,shape:{kind:"pickup",length:4.75,width:2.02,noseHeight:.82,beltHeight:.96,roofHeight:1.66,cabinFront:.78,cabinRear:-.6,roofFront:.56,roofRear:-.52,cabinWidth:1.68,roofWidth:1.44,spoiler:"none",wheelRadius:.43,wheelWidth:.36,wheelFront:1.46,wheelRear:-1.48}}];function uy(){return oa[0]}function cn(i,e,t){return Math.max(e,Math.min(t,i))}function Gs(i){let e=uy(),t={...lf,...i&&i.design||{}},n=i&&i.design&&i.design.kind||e.shape&&e.shape.kind||"hatch",s=Math.max(2.9,Number(t.bodyL)||e.shape.length),r=Math.max(1.55,Number(t.bodyW)||e.shape.width),o=s/2,a=Math.max(.38,t.noseY+t.noseH*.5),c=Math.max(a+.16,t.bodyY+t.bodyH*.5),l=Math.max(c+.24,t.roofY),h=t.wheelScale||1,u=cn(.32*h,.23,.42),f={hatch:1.18,coupe:1.18,sprint:1.18,rally:1.12,sedan:1.14,classic:1.13,muscle:1.15,bull:1.1,van:1.1,pickup:1.1,roadster:1.14,hyper:1.16,super:1.16,hypercar:1.19},p=cn((Number(t.wheelY)||.38)*h*(f[n]||1.15),.3,.49),g=2*p+.085,x=a,m=c,d=l,_=n==="muscle"||n==="classic"||n==="bull",y=n==="roadster"||n==="super"||n==="hyper"||n==="hypercar";n==="van"?(m=Math.max(g,c-.14),d=Math.max(1.9,m+.72),x=Math.max(a,m-.12)):n==="pickup"?(m=Math.max(g,c),d=Math.max(l,m+.58),x=Math.max(a,m-.22)):_?(m=Math.max(g,c),d=m+(n==="muscle"?.31:n==="classic"?.33:.36),x=Math.max(a,m-(n==="bull"?.19:.17))):y?(m=Math.max(g,c),d=m+(n==="roadster"?.32:n==="hyper"?.3:n==="hypercar"?.28:.31),x=Math.max(a,m-.22)):(m=Math.max(g,c),d=Math.max(l,m+({hatch:.46,rally:.5,sprint:.43,coupe:.43,sedan:.46}[n]||.44)),x=Math.max(a,m-(n==="coupe"||n==="hatch"||n==="sprint"?.3:.27))),x=Math.min(x,m-.12),d=Math.max(d,m+.28);let b=Math.max(.04,p*.13),A=o-p-b-.085,E=o-p-(n==="pickup"?.24:n==="van"?.2:_?.18:y?.16:.22),T=cn(Math.max(cn(t.wheelZ,.6,o-.35),E),.6,Math.max(.6,A)),P=-T,v=cn(t.wheelX,r*.35,r*.58),M=cn(t.cabinZ+t.cabinL*.5,-o+.35,o-.35),L=cn(t.cabinZ-t.cabinL*.5,-o+.35,M-.35);n==="van"?(M=o-.34,L=-o+.03):n==="pickup"?(M=Math.min(M,o-.7),L=cn(L,-o+.3,M-1.05)):n==="hatch"||n==="rally"||n==="sprint"?(M=Math.max(M,o-s*(n==="sprint"?.28:n==="rally"?.26:.275)),L=-o+(n==="sprint"?.22:.29)):n==="coupe"?(M=Math.max(M,o-s*.29),L=Math.min(L,-o+.68)):n==="sedan"?L=Math.min(L,-o+.92):n==="muscle"?(M=Math.min(M,o-s*.44),L=Math.max(L,-o+.86)):(n==="classic"||n==="bull")&&(M=Math.min(M,o-s*.43),L=Math.max(L,-o+.9)),M=cn(M,-o+.5,o-Math.max(.38,p*.7)),L=cn(L,-o+.05,M-.85);let k=Math.max(.24,d-m),ee={hatch:[1,.4],rally:[.95,.4],sprint:[1,.42],coupe:[1.1,1.05],sedan:[1.05,.95],muscle:[1.2,.78],classic:[1.12,.82],bull:[1.18,.8],pickup:[.72,.22],van:[.45,.1],roadster:[1.3,1.2],hyper:[1.38,1.3],super:[1.4,1.3],hypercar:[1.45,1.35]},I={hatch:[.86,.74],rally:[.86,.74],sprint:[.86,.74],coupe:[.84,.68],sedan:[.86,.72],classic:[.84,.66],muscle:[.88,.76],bull:[.88,.76],pickup:[.86,.78],van:[.94,.9],roadster:[.84,.66],hyper:[.84,.66],super:[.86,.68],hypercar:[.86,.66]},z=ee[n]||[1,.8],B=Math.max(.2,(M-L)*.48),Z=M-cn(k*z[0],.12,B),q=L+cn(k*z[1],.06,B);if(Z-q<.3){let X=(Z+q)/2;Z=X+.15,q=X-.15}Z=cn(Z,L+.26,M-.06),q=cn(q,L+.02,Z-.26);let F=I[n]||I.hatch,J=r*F[0],W=Math.min(J*.94,r*F[1]),j=n==="roadster"||n==="super"||n==="hyper"||n==="hypercar",K=t.spoilerOn===!1?"none":j||i&&i.carClass==="DRIFT"?"wing":i&&i.carClass==="MUSCLE"?"ducktail":"lip";return{...e,id:i&&i.id||e.id,name:i&&i.name||e.name,paint:i&&i.color||e.paint,paintDark:i&&i.dark||e.paintDark,shape:{kind:n,length:s,width:r,noseHeight:x,beltHeight:m,roofHeight:d,cabinFront:M,cabinRear:L,roofFront:Z,roofRear:q,cabinWidth:J,roofWidth:W,spoiler:K,wheelRadius:p,wheelWidth:u,wheelFront:T,wheelRear:P,wheelX:v}}}function Hs(i){let e=Gs(i).shape;return[e.kind,e.length,e.width,e.noseHeight,e.beltHeight,e.roofHeight,e.cabinFront,e.cabinRear,e.roofFront,e.roofRear,e.cabinWidth,e.roofWidth,e.wheelRadius,e.wheelWidth,e.wheelFront,e.wheelRear,e.wheelX].map(function(t){return typeof t=="string"?t:Number(t).toFixed(4)}).join("|")}function Rf(i){let e=Number.isFinite(i.wheelX)?i.wheelX:i.width/2-i.wheelWidth/2+.08,t=i.width/2-i.wheelWidth/2-.015;return Math.max(.4,Math.min(e,t))}function Pf(i=oa.length-1){let e=[],t=Math.max(1,i);for(let n=0;n<t;n+=1)e.push({styleIndex:n+1,radius:61.8,angle:-.85+n/t*Math.PI*2});return e}var Pn=Object.freeze({skidMarks:180,smokePuffs:36,trailGhosts:8,speedLines:44,sparks:36,skids:180,smoke:36});function aa(i){return i?{lamp:4.6,halo:.95,haloScale:1.5,beam:.4}:{lamp:2.5,halo:.6,haloScale:1.15,beam:.22}}function If(i,e,t){return!(t>0)||!(e>0)||!Number.isFinite(i)?0:i*e/t}var Lf=.45;function ul(i){return i==="low"?{pixelRatioCap:1,fpsCap:20,lights:2}:{pixelRatioCap:1.5,fpsCap:30,lights:3}}var fy=14,fl=1.1,Df=.3,ca=null;function dl(i,e){let t=document.createElement("canvas");t.width=t.height=i;let n=t.getContext("2d"),s=i/2,r=n.createRadialGradient(s,s,1,s,s,s-1);for(let[a,c]of e)r.addColorStop(a,c);n.fillStyle=r,n.fillRect(0,0,i,i);let o=new qt(t);return o.colorSpace=ht,o}function dy(){let i=document.createElement("canvas");i.width=64,i.height=128;let e=i.getContext("2d"),t=e.createLinearGradient(0,0,0,128);t.addColorStop(0,"rgba(255,255,255,0.85)"),t.addColorStop(.35,"rgba(255,255,255,0.4)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,64,128);let n=new qt(i);return n.colorSpace=ht,n}function py(){return dl(128,[[0,"rgba(255,255,255,0.85)"],[.55,"rgba(255,255,255,0.28)"],[1,"rgba(255,255,255,0)"]])}function pl(){return ca||(ca={glow:dl(128,[[0,"rgba(255,255,255,0.95)"],[.35,"rgba(255,255,255,0.42)"],[1,"rgba(255,255,255,0)"]]),shadow:dl(128,[[0,"rgba(0,0,0,0.9)"],[.6,"rgba(0,0,0,0.55)"],[1,"rgba(0,0,0,0)"]]),beam:dy(),smoke:py()},ca)}var la=null;function my(){if(la)return la;let i=pl();return la={rubber:new me({color:724241,roughness:.95}),trim:new me({color:1119515,roughness:.62,metalness:.18}),chrome:new me({color:13095128,roughness:.22,metalness:.92}),plate:new me({color:15265265,roughness:.6}),blob:new ut({map:i.shadow,color:0,transparent:!0,opacity:.62,depthWrite:!1})},la}function gy(i,e,t,n){let s=e.index?e.toNonIndexed():e.clone();s.applyMatrix4(t);let r=s.attributes.position.array,o=s.attributes.normal?s.attributes.normal.array:null,a=s.attributes.uv?s.attributes.uv.array:null,c=r.length/3;if(i.pos.push(r),i.nor.push(o||new Float32Array(r.length)),i.uv.push(a||new Float32Array(c*2)),n)if(s.attributes.color)i.col.push(s.attributes.color.array);else{let l=new Float32Array(c*3);l.fill(1),i.col.push(l)}i.vertices+=c,s.dispose()}function Vs(i,e,t){let n=new Map;i.updateMatrixWorld(!0);let s=new dt().copy(i.matrixWorld).invert();for(let o=0;o<e.length;o+=1){let a=e[o];if(!a||!a.isMesh||Array.isArray(a.material))continue;let c=t?t(a):0,l=a.material.uuid+"|"+c,h=n.get(l);h||(h={material:a.material,min:c,pos:[],nor:[],uv:[],col:[],wantColor:!!a.material.vertexColors,vertices:0,castShadow:!1,receiveShadow:!1,renderOrder:0},n.set(l,h));let u=new dt().multiplyMatrices(s,a.matrixWorld);gy(h,a.geometry,u,h.wantColor),a.castShadow&&(h.castShadow=!0),a.receiveShadow&&(h.receiveShadow=!0),a.renderOrder>h.renderOrder&&(h.renderOrder=a.renderOrder)}let r=[];n.forEach(function(o){let a=new Float32Array(o.vertices*3),c=new Float32Array(o.vertices*3),l=new Float32Array(o.vertices*2),h=0;for(let p=0;p<o.pos.length;p+=1)a.set(o.pos[p],h*3),c.set(o.nor[p],h*3),l.set(o.uv[p],h*2),h+=o.pos[p].length/3;let u=new pt;if(u.setAttribute("position",new it(a,3)),u.setAttribute("normal",new it(c,3)),u.setAttribute("uv",new it(l,2)),o.wantColor){let p=new Float32Array(o.vertices*3),g=0;for(let x=0;x<o.col.length;x+=1)p.set(o.col[x],g*3),g+=o.col[x].length/3;u.setAttribute("color",new it(p,3))}u.computeBoundingSphere();let f=new Xe(u,o.material);f.castShadow=o.castShadow,f.receiveShadow=o.receiveShadow,f.renderOrder=o.renderOrder,i.add(f),r.push({mesh:f,min:o.min})});for(let o=0;o<e.length;o+=1){let a=e[o];!a||!a.isMesh||(a.parent&&a.parent.remove(a),a.geometry&&typeof a.geometry.dispose=="function"&&a.geometry.dispose())}return r}function mt(i,e,t,n,s,r,o,a,c){let l=new Xe(new We(e,t,n),s);return l.position.set(r,o,a),c&&(l.castShadow=!0),i.add(l),l}function In(i){let e=Math.max(0,Math.min(1,i));return e*e*(3-2*e)}function Bt(i,e,t){return i+(e-i)*t}function Ws(i,e,t,n){let s=Math.max(.002,i/2),r=Math.max(.002,e/2),o=Math.max(.003,Math.min(n||.02,s-.002,r-.002)),a=new Mr;a.moveTo(-s+o,-r),a.lineTo(s-o,-r),a.quadraticCurveTo(s,-r,s,-r+o),a.lineTo(s,r-o),a.quadraticCurveTo(s,r,s-o,r),a.lineTo(-s+o,r),a.quadraticCurveTo(-s,r,-s,r-o),a.lineTo(-s,-r+o),a.quadraticCurveTo(-s,-r,-s+o,-r);let c=new qo(a,{depth:t,bevelEnabled:!0,bevelThickness:Math.min(t*.14,.022),bevelSize:Math.min(o*.35,Math.min(i,e)*.1,.018),bevelSegments:1,steps:1,curveSegments:2});return c.translate(0,0,-t/2),c.computeVertexNormals(),c}function Nf(i,e,t){let n=i.map(function(h){return e(h)}),s=n[0].length,r=[],o=t?[]:null;for(let h=0;h<i.length;h+=1){let u=i[h],f=n[h];for(let p=0;p<s;p+=1){let g=f[p][0],x=f[p][1];if(r.push(g,x,u.z),o){let m=t(g,x,u.z,u);o.push(m[0],m[1],m[2])}}}let a=[];for(let h=0;h<i.length-1;h+=1)for(let u=0;u<s;u+=1){let f=(u+1)%s,p=h*s+u,g=h*s+f,x=(h+1)*s+u,m=(h+1)*s+f;a.push(p,g,x,g,m,x)}function c(h,u,f){let p=r.length/3,g=0,x=0;for(let d=0;d<s;d+=1)g+=u[d][0],x+=u[d][1];g/=s,x/=s;let m=h.z;if(r.push(g,x,m),o){let d=t(g,x,m,h);o.push(d[0],d[1],d[2])}for(let d=0;d<s;d+=1){let _=u[d],y=u[(d+1)%s],b=r.length/3;if(r.push(_[0],_[1],m),o){let A=t(_[0],_[1],m,h);o.push(A[0],A[1],A[2])}if(r.push(y[0],y[1],m),o){let A=t(y[0],y[1],m,h);o.push(A[0],A[1],A[2])}f?a.push(p,b,b+1):a.push(p,b+1,b)}}c(i[0],n[0],!1),c(i[i.length-1],n[n.length-1],!0);let l=new pt;return l.setAttribute("position",new it(new Float32Array(r),3)),o&&l.setAttribute("color",new it(new Float32Array(o),3)),l.setIndex(a),l.computeVertexNormals(),l}function xy(i){let e=i.length,t=i[0].length,n=[];for(let o=0;o<e;o+=1)for(let a=0;a<t;a+=1){let c=i[o][a];n.push(c[0],c[1],c[2])}let s=[];for(let o=0;o<e-1;o+=1)for(let a=0;a<t-1;a+=1){let c=o*t+a,l=c+1,h=c+t,u=h+1;s.push(c,h,l,l,h,u)}let r=new pt;return r.setAttribute("position",new it(new Float32Array(n),3)),r.setIndex(s),r.computeVertexNormals(),r}function kf(i,e,t,n){let s=[],r=[];for(let a=0;a<i.length;a+=1){let c=i[a],l=c.y+n;s.push(e-t,l,c.z,e+t,l,c.z)}for(let a=0;a<i.length-1;a+=1){let c=a*2,l=c+1,h=c+2,u=c+3;r.push(c,h,l,l,h,u)}let o=new pt;return o.setAttribute("position",new it(new Float32Array(s),3)),o.setIndex(r),o.computeVertexNormals(),o}function Pr(i,e){let t=e||{},n=i.shape,s=n.kind||"hatch",r=n.length/2,o=pl(),a=my(),c=new At,l=[],h=new Set,u=t.simple?new me({color:i.paint,roughness:.3,metalness:.58,vertexColors:!0}):new Er({color:i.paint,roughness:.25,metalness:.52,clearcoat:1,clearcoatRoughness:.07,vertexColors:!0}),f=new me({color:i.paintDark,roughness:.5,metalness:.35}),p=new me({color:i.stripe,roughness:.38,metalness:.28,emissive:i.stripe,emissiveIntensity:.2,side:kt}),g=new Be(i.glass).lerp(new Be(5996452),.24),x=t.simple?new me({color:g,roughness:.09,metalness:.35,side:kt}):new Er({color:g,roughness:.04,metalness:.3,clearcoat:1,clearcoatRoughness:.02,emissive:924977,emissiveIntensity:.18,side:kt}),m=a.rubber,d=a.trim,_=a.chrome,y=a.plate,b=new me({color:i.rim,roughness:.32,metalness:.45}),A=new me({color:i.headlight,emissive:i.headlight,emissiveIntensity:aa(!1).lamp,roughness:.26,metalness:.1}),E=new me({color:zs.tailDim,emissive:i.taillight,emissiveIntensity:sl(!1),roughness:.32}),T=!!t.shadows,P=n.wheelRadius,v=n.wheelWidth,M=Rf(n),L=Math.max(.2,Math.min(.27,P*.55)),k=Math.max(.035,Math.min(P*.13,Math.max(.03,n.beltHeight-.035-2*P))),ee=P+k,I=n.beltHeight,z=n.noseHeight,B=n.roofHeight,Z=Math.min(n.cabinFront,r-.15),q=Math.max(n.cabinRear,-r+.03),F=n.roofFront,J=n.roofRear,W=(n.cabinWidth||n.width*.42)/2,j=Math.min(W*.95,(n.roofWidth||W*1.64)/2),K=n.wheelFront,X=n.wheelRear,de=s==="super"||s==="hyper"||s==="hypercar"||s==="roadster",ye=de||s==="sprint"||s==="coupe",oe=s==="muscle"||s==="classic"||s==="bull",be=s==="van",Ce=s==="pickup",ke=s==="rally",Ge=Math.max(L+.28,I-.3),D=I-.055;function fe(N,Y){return Y!=null&&l.push({mesh:N,min:Y}),N}function se(N,Y,ie,le,Me,pe,Fe,nt,ft,lt){let yt=new Xe(Ws(N,Y,ie,le),Me);return yt.position.set(pe,Fe,nt),ft&&(yt.castShadow=!0),lt!=null&&l.push({mesh:yt,min:lt}),c.add(yt),yt}function ve(N){if(N>=Z){let Y=Math.max(0,Math.min(1,(N-Z)/Math.max(.05,r-Z))),ie=Bt(I-.025,z-.025,In(Y)),le=oe?.034:ye?.016:0;return ie+=Math.sin(Math.PI*Y)*le,ie}if(N<=q){if(Ce){if(N<=q-.18)return Ge;let ie=Math.max(0,Math.min(1,(q-N)/.18));return Bt(I-.025,Ge,In(ie))}let Y=Math.max(0,Math.min(1,(q-N)/Math.max(.05,q+r)));return Bt(I-.025,I-.035,In(Y))}return I-.025}function he(N){let Y=L,ie=[K,X];for(let le=0;le<ie.length;le+=1){let Me=Math.abs(N-ie[le]);if(Me<ee){let pe=P+Math.sqrt(Math.max(0,ee*ee-Me*Me));pe>Y&&(Y=pe)}}return Y}function Ue(N){let Y=n.width/2,ie=Y,le=In((N-(r-.42))/.42),Me=In((-r+.34-N)/.34);ie*=1-.11*le-.08*Me;let pe=(N-K)/(P*1.06),Fe=(N-X)/(P*1.06),nt=Math.exp(-pe*pe),ft=Math.exp(-Fe*Fe),lt=de?.036:ye?.032:oe?.019:ke||Ce?.025:.022,yt=oe?.075:de?.054:ye?.038:ke||Ce?.032:.028,Gt=Math.min(1,Y*.6);return ie+=nt*lt*Gt+ft*yt*Gt,(oe||de||s==="coupe"||s==="classic"||s==="bull")&&(ie+=.018*In((K-N)/Math.max(.5,K-X))),ie}function Le(N){let Y=he(N),ie=Math.max(ve(N),Y+.055);return{z:N,yb:Y,yt:ie,w:Ue(N)}}let C=[K,X],w=[];function S(N){N>=-r&&N<=r&&w.push(N)}S(-r),S(r);for(let N=0;N<=12;N+=1)S(-r+N/12*2*r);for(let N=0;N<C.length;N+=1){let Y=C[N],ie=[-1,-.82,-.55,-.25,0,.25,.55,.82,1];for(let le=0;le<ie.length;le+=1)S(Y+ie[le]*ee);S(Y-ee-.035),S(Y+ee+.035)}S(Z),S(q),S(F),S(J),w.sort(function(N,Y){return N-Y});let U=[];for(let N=0;N<w.length;N+=1){let Y=w[N];U.length&&Y-U[U.length-1].z<.022||U.push(Le(Y))}U[U.length-1].z<r-.001&&U.push(Le(r)),U[0].z>-r+.001&&U.unshift(Le(-r));function O(N,Y,ie,le){let Me=Math.max(.12,I-L),Fe=.48+.52*Math.pow(Math.max(0,Math.min(1,(Y-L)/Me)),.6);return[Fe*.955,Fe*.98,Fe]}function V(N){let Y=N.w,ie=N.yb,le=N.yt,Me=Math.max(.05,le-ie),pe=Y*.8,Fe=Y*.84,nt=Me*.032,ft=ie+Me*.56,lt=[[pe*.52,ie],[pe*.96,ie+Me*.03],[pe,ie+Me*.12],[Y*.92,ie+Me*.32],[Y*.925,ft-.03],[Y*.995,ft-.026],[Y,ft+.022],[Y*.975,ie+Me*.76],[Y*.94,ie+Me*.9],[Fe,le-Math.min(.05,Me*.1)],[Fe*.62,le]],yt=lt.slice().reverse().map(function(Gt){return[-Gt[0],Gt[1]]});return[[0,ie]].concat(lt,[[0,le+nt]],yt)}let ae=Nf(U,V,O),ge=new Xe(ae,u);T&&(ge.castShadow=!0),c.add(ge);function xe(N){let Y=he(N),ie=Math.max(ve(N),Y+.045);return ie+(ie-Y)*.04}function De(N){if(N>=F){let Y=Math.max(0,Math.min(1,(N-F)/Math.max(.001,Z-F)));return Bt(B,I+.022,In(Y))}if(N<=J){let Y=Math.max(0,Math.min(1,(J-N)/Math.max(.001,J-q)));return Bt(B,I+.022,In(Y))}return B}function Ye(N){if(N>=F){let Y=Math.max(0,Math.min(1,(N-F)/Math.max(.001,Z-F)));return Bt(j,W*.95,Y)}if(N<=J){let Y=Math.max(0,Math.min(1,(J-N)/Math.max(.001,J-q)));return Bt(j,W*.96,Y)}return j}let ce=Z-.012,Ie=q+.016,Q=[],He=10;for(let N=0;N<=He;N+=1)Q.push(Bt(Ie,ce,N/He));Q.push(F-.06,F,F+.06,J-.06,J,J+.06),Q.sort(function(N,Y){return N-Y});let ue=[];for(let N=0;N<Q.length;N+=1){let Y=Math.max(Ie,Math.min(ce,Q[N]));ue.length&&Y-ue[ue.length-1].z<.02||ue.push({z:Y})}let Te=I-.028;function ze(N,Y,ie){let le=Math.max(0,Math.min(1,(Y-Te)/Math.max(.12,B-Te))),Me=.78+.22*In(le);return[Me,Me*.995,Me]}function Ze(N){let Y=Te,ie=Math.max(Y+.04,De(N.z)),le=ie-Y,Me=Ye(N.z),pe=Math.max(Me*.74,j*.97),Fe=le*.045,nt=[[Me*.74,Y],[Me*.94,Y+le*.08],[Me,Y+le*.24],[Me*.955,Y+le*.48],[Me*.86,Y+le*.72],[pe,Y+le*.9],[pe*.58,ie]],ft=nt.slice().reverse().map(function(lt){return[-lt[0],lt[1]]});return[[0,Y]].concat(nt,[[0,ie+Fe]],ft)}let Ke=Nf(ue,Ze,ze),Ne=new Xe(Ke,u);T&&(Ne.castShadow=!0),c.add(Ne);function _e(N){let Y=new Xe(xy(N),x);return c.add(Y),Y}let G=Math.max(.1,Z-F),we=Math.max(.08,J-q),Se=Math.max(.2,B-I),Ve=be?.055:Ce?.08:.085,Oe=be?.045:Ce?.06:.065;(function(){let Y=Z-(be?.055:.075),ie=Math.min(Y-.18,F+(be?.05:.085)),le=be?.88:Ce?.72:ye?.78:.76,Me=W*le,pe=j*Math.min(.94,le+.02),Fe=4,nt=be?.03:.026,ft=be?.024:.02,lt=be?.026:.016,yt=[];for(let Gt=0;Gt<=Fe;Gt+=1){let hn=Gt/Fe,xn=Bt(Y,ie,hn),ji=De(xn)+ft,ri=Bt(Me,pe,In(hn)),Bn=[];for(let Ln=0;Ln<=4;Ln+=1){let Gn=-1+Ln*.5,zr=lt*(1-Gn*Gn)*(1-.35*hn);Bn.push([Gn*ri,ji,xn+nt+zr])}yt.push(Bn)}_e(yt)})(),(function(){let Y=q+(be?.06:.08),ie=Math.max(Y+.16,J-(be?.06:.08)),le=Ce?.7:be?.86:ye?.78:.76,Me=W*le,pe=j*Math.min(.94,le+.02),Fe=4,nt=-.026,ft=.02,lt=[];for(let yt=0;yt<=Fe;yt+=1){let Gt=yt/Fe,hn=Bt(Y,ie,Gt),xn=De(hn)+ft,ji=Bt(Me,pe,In(Gt)),ri=[];for(let Bn=0;Bn<=4;Bn+=1){let Ln=-1+Bn*.5,Gn=.014*(1-Ln*Ln)*(1-.35*Gt);ri.push([Ln*ji,xn,hn+nt-Gn])}lt.push(ri)}_e(lt)})();function st(N,Y){let ie=Ye(N),le=Te,Me=Math.max(le+.04,De(N)),pe=Math.max(.04,Me-le),Fe=Math.max(ie*.74,j*.97),nt=[[0,ie*.74],[.08,ie*.94],[.24,ie],[.48,ie*.955],[.72,ie*.86],[.9,Fe],[1,Fe*.58]],ft=Math.max(0,Math.min(1,(Y-le)/pe));for(let lt=1;lt<nt.length;lt+=1)if(ft<=nt[lt][0]){let yt=(ft-nt[lt-1][0])/(nt[lt][0]-nt[lt-1][0]);return Bt(nt[lt-1][1],nt[lt][1],yt)}return nt[nt.length-1][1]}function ct(N){let Y=I+Math.max(.034,Se*.09),ie=B-Math.max(.036,Se*.09);if(ie<=Y+.05)return;let le=(Y-I)/Se,Me=Math.max(0,Math.min(1,(ie-I)/Se)),pe=Z-G*le-.07,Fe=Z-G*Me-.075,nt=q+we*le+.07,ft=q+we*Me+.085;if(pe-nt<.22)return;function lt(yt,Gt){if(Gt-yt<.04)return;let hn=4,xn=3,ji=[];for(let ri=0;ri<=xn;ri+=1){let Bn=ri/xn,Ln=[];for(let Gn=0;Gn<=hn;Gn+=1){let zr=Bt(yt,Gt,Gn/hn),hd=Bt(nt,pe,zr),Gl=Bt(ft,Fe,zr),Hl=Bt(hd,Gl,Bn),ud=Math.max(Y+.055,Math.min(ie,De(Gl)-.04)),Vl=Bt(Y,ud,Bn);Ln.push([N*(st(Hl,Vl)+.026),Vl,Hl])}ji.push(Ln)}_e(ji)}be?lt(.24,1):s==="hatch"||s==="rally"||s==="sedan"?(lt(0,.45),lt(.55,1)):lt(0,1)}ct(-1),ct(1);function vt(N,Y,ie,le,Me,pe){if(Y-N<.12)return;let Fe=7,nt=[];for(let lt=0;lt<=Fe;lt+=1){let yt=Bt(N,Y,lt/Fe);nt.push({z:yt,y:Me(yt)})}let ft=new Xe(kf(nt,ie,le,.018),p);pe!=null&&l.push({mesh:ft,min:pe}),c.add(ft)}let Tt=oe?.075:.055,$e=n.width*.105,Nt=Math.min(Z+.05,r-.16),$t=r-.11;$t-Nt>.2&&(vt(Nt,$t,$e,Tt,xe,.5),vt(Nt,$t,-$e,Tt,xe,.5));let ii=F-.07,pn=J+.07,Si=function(){return B+(B-I)*.045};if(ii-pn>.2&&(vt(pn,ii,$e*.85,Tt,Si,.5),vt(pn,ii,-$e*.85,Tt,Si,.5)),!Ce&&!be){let N=-r+.13,Y=q-.18;Y-N>.2&&(vt(N,Y,$e,Tt,xe,.5),vt(N,Y,-$e,Tt,xe,.5))}function Zs(N,Y,ie){let le=Math.min(Z+.1,r-.22),Me=r-.17;if(Me-le<.2)return;let pe=[];for(let nt=0;nt<=6;nt+=1){let ft=Bt(le,Me,nt/6);pe.push({z:ft,y:xe(ft)})}let Fe=new Xe(kf(pe,N,Y,.011),u);ie!=null&&l.push({mesh:Fe,min:ie}),c.add(Fe)}let wi=n.width*.215,Ks=oe?.038:.026;Zs(wi,Ks,.5),Zs(-wi,Ks,.5);let mn=null,Ai=null,gn=null,kr=function(){return!1};if(!t.simple){Ai=document.createElement("canvas"),Ai.width=Ai.height=256,gn=new qt(Ai),gn.colorSpace=ht;let N=new Ft(1,1);N.rotateX(-Math.PI/2);let Y=new me({map:gn,transparent:!0,roughness:.45,metalness:.1,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});mn=new Xe(N,Y),mn.visible=!1,mn.renderOrder=3,c.add(mn),kr=function(ie){let le=Ai.getContext("2d");if(!le||typeof le.clearRect!="function"||(le.clearRect(0,0,256,256),!ie||ie==="none"))return gn.needsUpdate=!0,!1;let Me="#f4f7f9";if(le.fillStyle=Me,le.strokeStyle=Me,ie==="stripe")le.fillRect(22,0,24,256),le.fillRect(210,0,24,256);else if(ie==="twin")le.fillRect(86,0,28,256),le.fillRect(142,0,28,256);else if(ie==="racer"){le.font="bold 42px sans-serif",le.textAlign="center",le.textBaseline="middle";let pe=[46,128,210];for(let Fe=0;Fe<pe.length;Fe+=1){let nt=pe[Fe];le.fillStyle=Me,le.beginPath(),le.arc(128,nt,42,0,Math.PI*2),le.fill(),le.fillStyle="#101418",le.fillText("07",128,nt+4)}}else if(ie==="chevron"){le.lineWidth=18,le.lineJoin="miter";for(let pe=0;pe<4;pe+=1){let Fe=42+pe*48;le.beginPath(),le.moveTo(Fe,32),le.lineTo(Fe+28,128),le.lineTo(Fe,224),le.stroke()}}else if(ie==="checker")for(let pe=0;pe<8;pe+=1)for(let Fe=0;Fe<8;Fe+=1)(Fe+pe)%2===0&&le.fillRect(48+Fe*20,48+pe*20,20,20);else return gn.needsUpdate=!0,!1;return gn.needsUpdate=!0,!0}}let R=L,$=Math.max(z,L+.3),te=Math.max(.28,$-R),re=Math.max(.2,te-.035),ne=($+R)*.5-.005;se(n.width*.9,re,.2,oe||be?.045:.06,u,0,ne,r-.045,T);let Re=r+.072,qe=Math.max(.12,L*.8),Je=n.width*(de?.98:oe?.96:.93);if(se(Je,.06,de?.38:oe?.34:.3,.025,f,0,qe,r+(de||oe?.015:-.01),T,.75),!t.simple&&(de||oe||ke))for(let N=-1;N<=1;N+=2)fe(mt(c,.055,de?.13:.09,.18,f,N*n.width*.435,qe+(de?.08:.06),r+.09,!1),.75);let tt=n.width*(be?.46:oe?.4:de?.5:ye?.44:.36),je=Math.min(be?.24:oe?.2:.16,Math.max(.1,te*(oe||be?.34:.26))),Qe=R+te*(oe||be?.48:.5);se(tt,je,.045,.025,d,0,Qe,Re+.006,!1);let It=oe||be||s==="classic"||s==="bull";if(!t.simple)if(It){for(let N=-1;N<=1;N+=1)fe(mt(c,tt*.86,.02,.02,_,0,Qe+N*je*.27,Re+.036,!1),.75);se(tt+.035,.022,.045,.009,_,0,Qe+je*.5+.014,Re+.028,!1,.75),se(tt+.035,.022,.045,.009,_,0,Qe-je*.5-.014,Re+.028,!1,.75);for(let N=-1;N<=1;N+=2)se(.022,je+.03,.045,.009,_,N*(tt*.5+.016),Qe,Re+.028,!1,.75)}else se(tt*.48,.018,.035,.008,_,0,Qe,Re+.032,!1,.75);if(se(n.width*(be?.54:oe?.5:.46),Math.max(.06,re*.18),.04,.025,d,0,R+re*.17,Re+.008,!1),oe&&(se(n.width*.96,.085,.14,.025,_,0,R+re*.2,r+.022,!1),!t.simple))for(let N=-1;N<=1;N+=2)fe(mt(c,.09,.11,.1,_,N*n.width*.29,R+re*.2,r+.085,!1),.75);let Zt=s==="classic"||s==="muscle"||s==="hatch"||s==="rally"||s==="sprint",Lt=$-Math.min(oe?.13:be?.15:.12,te*(be?.22:.24)),Sn=n.width*(be?.335:oe?.325:.31),xt=oe?.115:.1,rt=new bt(xt,xt,.06,14);rt.rotateX(Math.PI/2);let Zi=new bt(xt+.022,xt+.022,.045,14);Zi.rotateX(Math.PI/2);let Ct=Ws(ye?.32:.3,.075,.055,.03),On=Ws(ye?.35:.33,.105,.04,.035),Ur=Ws(.3,.155,.055,.055),Ei=Ws(.33,.19,.04,.06),Js=Zt?rt:be?Ur:Ct,Wt=Zt?Zi:be?Ei:On,zn=Re+(Zt?.03:.045),si=aa(!1),tn=new zi({map:o.glow,color:i.headlight,transparent:!0,opacity:si.halo*.24,blending:Ut,depthWrite:!1}),Ti=[];for(let N=-1;N<=1;N+=2){let Y=N*Sn,ie=new Xe(Wt,d);ie.position.set(Y,Lt,Re+.02),fe(ie,.75),c.add(ie);let le=new Xe(Js,A);le.position.set(Y,Lt,zn),c.add(le);let Me=new Ds(tn);Me.position.set(Y,Lt,Re+.1),Me.scale.set(si.haloScale*.38,si.haloScale*.38,1),c.add(Me),Ti.push(Me)}i.id==="electric-sedan"&&fe(mt(c,n.width*.42,.045,.03,A,0,Lt,Re+.05,!1),.75);let Ki=null;if(t.player){Ki=new ut({map:o.beam,color:i.headlight,transparent:!0,opacity:si.beam,blending:Ut,depthWrite:!1});let N=new Ft(2.4,8.5);N.rotateX(-Math.PI/2);for(let Y=-1;Y<=1;Y+=2){let ie=new Xe(N,Ki);ie.position.set(Y*n.width*.28,.035,r+4.28),ie.renderOrder=2,c.add(ie)}}let ln=Ce?D:I-.04,Al=L+.16;if(se(n.width*.9,Math.min(.3,Math.max(.22,ln-L-.22)),.2,oe||be?.045:.06,u,0,Al,-r+.05,T),se(n.width*.82,.075,.18,.035,f,0,L+.035,-r+.02,T,.75),oe&&(se(n.width*.96,.085,.1,.025,_,0,L+.17,-r-.035,!1),!t.simple))for(let N=-1;N<=1;N+=2)fe(mt(c,.09,.11,.09,_,N*n.width*.29,L+.17,-r-.07,!1),.75);if(!t.simple&&(de||oe))for(let N=-1;N<=1;N+=1)fe(mt(c,.035,.12,.16,d,N*n.width*.17,L+.085,-r-.03,!1),.75);let $s=-r-.024,js=Math.max(L+.3,Ce?D-.16:I-.16),Fr=n.width*.31;if(oe)for(let N=-1;N<=1;N+=2)for(let Y=0;Y<2;Y+=1){let ie=N*(Fr+(Y===0?-.085:.085));fe(mt(c,.145,.12,.055,E,ie,js,$s,!1),.75)}else if(be||Ce)for(let N=-1;N<=1;N+=2)fe(mt(c,.095,.27,.055,E,N*n.width*.36,js+.02,$s,!1),.75);else for(let N=-1;N<=1;N+=2)fe(mt(c,ye?.34:.3,ye?.07:.115,.055,E,N*Fr,js,$s,!1),.75);fe(mt(c,n.width*.46,ye?.032:.05,.04,E,0,js,$s-.004,!1),.75),!t.simple&&be&&fe(mt(c,.035,.46,.035,f,0,I+.28,q-.025,!1),1);let El=new zi({map:o.glow,color:i.taillight,transparent:!0,opacity:.2,blending:Ut,depthWrite:!1}),ma=[],Tl=t.simple?[0]:[-Fr,Fr];for(let N=0;N<Tl.length;N+=1){let Y=new Ds(El);Y.position.set(Tl[N],js,$s-.16),Y.scale.set(.82,.82,1),c.add(Y),ma.push(Y)}if(fe(se(.46,.13,.025,.012,y,0,Al+.01,oe?-r-.112:-r-.102,!1),.75),!t.simple&&i.id!=="electric-sedan"){let N=new bt(.062,.062,.2,10);N.rotateX(Math.PI/2);let Y=be||Ce?[n.width*.24]:[-n.width*.24,n.width*.24];for(let ie=0;ie<Y.length;ie+=1){let le=new Xe(N,_);le.position.set(Y[ie],L+.075,-r-.085),fe(le,.75),c.add(le)}}for(let N=-1;N<=1;N+=2){let Y=X+ee+.05,ie=K-ee-.05;if(ie-Y>.5){let ft=(Y+ie)*.5;fe(mt(c,.09,.105,ie-Y,f,N*(Ue(ft)*.815),L+.06,ft,!1),.75),!t.simple&&(de||oe)&&fe(mt(c,.035,.035,ie-Y,u,N*(Ue(ft)*.865),L+.125,ft,!1),.75)}let le=N*(W+.08),Me=I+.07,pe=Z-.16;fe(se(be?.18:.15,.09,.17,.04,u,le,Me,pe,!1),.75),fe(mt(c,.055,.032,.11,d,N*(W+.028),I+.028,pe,!1),.75);let Fe=s==="van"||Ce?Z-.34:(Z+q)*.5-.06,nt=N*(Ue(Fe)*.965+.012);fe(se(.035,.028,.14,.012,oe||be?_:d,nt,I-.13,Fe,!1),1)}let ed=oe||de?.052:ye?.046:ke||Ce?.048:.042,Cl=new bi(ee+.012,ed,4,18,Math.PI);Cl.rotateY(Math.PI/2);let td=new ks(ee*.975,14),nd=M-v/2-.015,id=ke||Ce?d:u;for(let N=0;N<C.length;N+=1){let Y=C[N];for(let ie=-1;ie<=1;ie+=2){let le=new Xe(Cl,id);le.position.set(ie*(Ue(Y)*.992+.01),P,Y),T&&(le.castShadow=!0),c.add(le);let Me=new Xe(td,d);Me.position.set(ie*nd,P,Y),Me.rotation.y=ie>0?Math.PI/2:-Math.PI/2,c.add(Me)}}if(!t.simple){if(oe){let N=Z+(r-Z)*.45,Y=xe(N)-.012;fe(se(.4,.055,.5,.04,f,0,Y+.025,N,T),.75),fe(mt(c,.3,.028,.04,d,0,Y+.035,N+.24,!1),.75)}if(ke){let N=Ws(.26,.06,.24,.025),Y=new Xe(N,f);Y.position.set(0,B+.055,F-.22),fe(Y,.75),c.add(Y);for(let ie=-1;ie<=1;ie+=2)fe(mt(c,.05,.06,F-J-.28,f,ie*j*.74,B+.055,(F+J)*.5,!1),1),fe(mt(c,.11,.22,.035,d,ie*(M+v*.05),P-.02,-K-ee-.04,!1),1)}if(be)for(let N=-1;N<=1;N+=2)fe(mt(c,.055,.06,F-J-.24,f,N*j*.72,B+.055,(F+J)*.5,!1),.75),fe(mt(c,.035,.035,Z-q-.5,d,N*(W*.97),I-.045,(Z+q)*.5-.2,!1),1);if(Ce){let N=-r+.11,Y=q-.16,ie=(N+Y)*.5;for(let Me=-1;Me<=1;Me+=2)fe(mt(c,.1,.085,Y-N,f,Me*(n.width*.425),D,ie,!1),.75),fe(mt(c,.08,.3,.1,d,Me*(n.width*.42),D-.17,-r+.1,!1),.75);fe(mt(c,n.width*.86,.1,Y-N,f,0,D,ie,!1),.75),fe(mt(c,n.width*.72,.02,Y-N-.06,d,0,Ge+.024,ie,!1),.75);let le=q-.55;for(let Me=-1;Me<=1;Me+=2)fe(mt(c,.075,.6,.075,d,Me*n.width*.33,D+.28,le,!1),.75);fe(mt(c,n.width*.69,.07,.085,d,0,D+.57,le,!1),.75)}if(ye&&s!=="sprint")for(let N=-1;N<=1;N+=2){let Y=X+ee+.22;fe(mt(c,.045,.15,.3,d,N*(Ue(Y)*.955+.01),I-.24,Y,!1),.75)}}let Rl=new bt(P,P,v,20,1);Rl.rotateZ(Math.PI/2);let Pl=new bt(P*.52,P*.52,v*.92,16,1);Pl.rotateZ(Math.PI/2);let Il=new bt(P*.66,P*.66,v+.035,16,1);Il.rotateZ(Math.PI/2);let Ll=new bi(P*.66,P*.075,4,16);Ll.rotateY(Math.PI/2);let Dl=new bt(P*.17,P*.17,.05,12,1);Dl.rotateZ(Math.PI/2);let Nl=new We(.036,P*.58,P*.1);Nl.translate(0,P*.38,0);let kl=[],Ul=[],ga=[],xa=[[-1,K],[1,K],[-1,X],[1,X]];for(let N=0;N<xa.length;N+=1){let Y=xa[N][0],ie=xa[N][1],le=new At;le.userData.wheel=!0,le.position.set(Y*M,P,ie);let Me=new At,pe=new Xe(Rl,m);if(T&&(pe.castShadow=!0),Me.add(pe),t.simple){let Fe=new Xe(Il,b);Me.add(Fe),ga.push(Fe)}else{let Fe=new Xe(Pl,d);Me.add(Fe);let nt=Y*(v/2+.008),ft=[],lt=new Xe(Ll,b);lt.position.set(nt,0,0),Me.add(lt),ft.push(lt);let yt=new Xe(Dl,b);yt.position.set(nt,0,0),Me.add(yt),ft.push(yt);for(let hn=0;hn<5;hn+=1){let xn=new Xe(Nl,b);xn.position.set(nt,0,0),xn.rotation.x=hn/5*Math.PI*2,Me.add(xn),ft.push(xn)}let Gt=Vs(Me,ft,null);Gt.length&&ga.push(Gt[0].mesh)}le.add(Me),c.add(le),kl.push(Me),N<2&&Ul.push(le)}let an={wing:[],lip:[],ducktail:[]};{let N=Math.max(I+.3,ln+.17),Y=-r+.17,ie=se(n.width*.95,.065,.42,.04,f,0,N,Y,T);an.wing.push(ie);for(let pe=-1;pe<=1;pe+=2)an.wing.push(mt(c,.075,Math.max(.2,N-ln),.13,f,pe*n.width*.3,(N+ln)*.5-.04,Y+.05,!1)),an.wing.push(mt(c,.045,.2,.48,f,pe*n.width*.475,N+.045,Y,!1));an.lip.push(se(n.width*.88,.06,.22,.04,f,0,Math.max(I+.02,ln+.005),-r+.09,T));let le=ln+.13,Me=se(n.width*.95,.08,.38,.045,f,0,le,-r+.17,T);an.ducktail.push(Me),an.ducktail.push(se(n.width*.97,.12,.09,.03,f,0,le+.1,-r+.015,T));for(let pe=-1;pe<=1;pe+=2)an.ducktail.push(mt(c,.09,.17,.14,f,pe*n.width*.31,le-.105,-r+.25,!1))}Object.keys(an).forEach(function(N){an[N].forEach(function(Y){h.add(Y)})});function Fl(N){return N==="lip"?"lip":N==="none"?"none":N==="ducktail"?"ducktail":"wing"}let Or=Fl(n.spoiler);function Qs(N){Or=N||"none";for(let Y of Object.keys(an)){let ie=Y===Or;an[Y].forEach(function(le){le.visible=ie})}}Qs(Or);let Ji=se(n.width*.86,.075,.24,.04,f,0,Math.max(I+.03,ln+.02),-r+.09,T);Ji.visible=!1;let ya=Math.max(I+.42,ln+.26),$i=se(n.width*.96,.08,.44,.045,f,0,ya,-r+.23,T);$i.visible=!1;let er=[];for(let N=-1;N<=1;N+=2){let Y=mt(c,.085,Math.max(.24,ya-ln-.06),.12,f,N*n.width*.3,(ya+ln)*.5-.03,-r+.27,!1);Y.visible=!1,er.push(Y)}h.add(Ji),h.add($i),er.forEach(function(N){h.add(N)});let Ol=new Ft(n.width*1.62,n.length*1.12);Ol.rotateX(-Math.PI/2);let _a=new Xe(Ol,a.blob);if(_a.position.y=.022,_a.renderOrder=1,c.add(_a),t.player&&i.underglow){let N=new ut({map:o.glow,color:i.underglow,transparent:!0,opacity:.5,blending:Ut,depthWrite:!1}),Y=new Ft(n.width*1.5,n.length*1.24);Y.rotateX(-Math.PI/2);let ie=new Xe(Y,N);ie.position.y=.03,ie.renderOrder=2,c.add(ie)}function sd(){if(t.simple){let pe=[];c.traverseVisible(function(Fe){Fe.isMesh&&pe.push(Fe)}),Vs(c,pe,null);return}let N=new Map;for(let pe=0;pe<l.length;pe+=1)N.set(l[pe].mesh,l[pe].min);let Y=[],ie=[];c.updateMatrixWorld(!0),c.traverseVisible(function(pe){if(!pe.isMesh||pe===mn||h.has(pe))return;let Fe=pe.parent,nt=!1;for(;Fe&&Fe!==c;){if(Fe.userData&&Fe.userData.wheel){nt=!0;break}Fe=Fe.parent}if(nt){N.has(pe)&&ie.push({mesh:pe,min:N.get(pe)});return}Y.push(pe)});let le=Vs(c,Y,function(pe){return N.get(pe)||0});l.length=0;for(let pe=0;pe<ie.length;pe+=1)l.push(ie[pe]);for(let pe=0;pe<le.length;pe+=1)le[pe].min>0&&l.push(le[pe]);for(let pe of Object.keys(an)){let Fe=Vs(c,an[pe],null);an[pe]=Fe.map(function(nt){return nt.mesh})}Ji=Vs(c,[Ji],null)[0].mesh,$i=Vs(c,[$i].concat(er),null)[0].mesh,er.length=0,Ji.visible=!1,$i.visible=!1,Qs(Or)}sd();let zl=0;function rd(N){zl=Math.max(0,Math.min(3,Math.round(Number.isFinite(N)?N:0)));let Y=Ku(zl);for(let ie=0;ie<l.length;ie+=1){let le=l[ie];le.mesh.visible=Y>=le.min-1e-9}}function od(N,Y){let ie=Y&&Y.paint?ff(Y.paint):null;ie&&ie.color?(u.color.set(ie.color),f.color.set(ie.dark||ie.color)):N&&N.color?(u.color.set(N.color),f.color.set(N.dark||i.paintDark)):(u.color.set(i.paint),f.color.set(i.paintDark));let le=Y&&Y.rims||df("stock");if(le){b.color.set(le.color),le.metalness!=null&&(b.metalness=le.metalness),le.roughness!=null&&(b.roughness=le.roughness);let pe=le.radius||1;ga.forEach(function(Fe){Fe.scale.set(1,pe,pe)})}let Me=Y&&Y.spoiler||"stock";if(Me==="stock"?N&&N.design&&N.design.spoilerOn===!1?Qs("none"):Qs(Fl(n.spoiler)):Qs("none"),Ji.visible=Me==="lip",$i.visible=Me==="wing",er.forEach(function(pe){pe.visible=Me==="wing"}),mn){let pe=kr(Y&&Y.decal||"none");mn.visible=pe,pe&&(mn.position.set(0,B+(B-I)*.05,(F+J)*.5),mn.scale.set(j*1.34,1,Math.max(.4,(F-J)*.84)))}}let Bl=!1;function ad(N){let Y=!!N;if(Y===Bl)return;Bl=Y,E.emissiveIntensity=sl(Y),E.emissive.set(Qu(Y)),El.opacity=Y?.85:.2;let ie=ju(Y);for(let le=0;le<ma.length;le+=1)ma[le].scale.set(.82*ie,.82*ie,1)}function cd(){c.parent&&c.parent.remove(c);let N=new Set,Y=new Set;c.traverse(function(ie){ie.geometry&&!N.has(ie.geometry)&&(N.add(ie.geometry),typeof ie.geometry.dispose=="function"&&ie.geometry.dispose());let le=ie.material?Array.isArray(ie.material)?ie.material:[ie.material]:[];for(let Me=0;Me<le.length;Me+=1){let pe=le[Me];!pe||Y.has(pe)||(Y.add(pe),!(pe===a.rubber||pe===a.blob||pe===a.trim||pe===a.chrome||pe===a.plate)&&typeof pe.dispose=="function"&&pe.dispose())}}),gn&&typeof gn.dispose=="function"&&gn.dispose()}let tr=!1;function ld(N){let Y=!!N;if(Y===tr)return;tr=Y;let ie=aa(tr);A.emissiveIntensity=ie.lamp;let le=tr?1:.24/.72,Me=tr?1:.38/.78;tn.opacity=ie.halo*le;for(let pe=0;pe<Ti.length;pe+=1)Ti[pe].scale.set(ie.haloScale*Me,ie.haloScale*Me,1);Ki&&(Ki.opacity=ie.beam)}return{group:c,wheels:kl,steerPivots:Ul,setBrake:ad,setNight:ld,setDetail:rd,radius:P,paintMat:u,darkMat:f,applyLook:od,dispose:cd}}function Uf(i){return Pr(i,{shadows:!1,player:!1,simple:!0}).group}function ml(i,e){let t=Gs(null),n=Pr(t,{shadows:!0,player:!0}),s=Hs(null),r=new At;r.rotation.order="YXZ",r.add(n.group),i.add(r);let o=new zt(.22,1.8,10,1,!0);o.rotateX(-Math.PI/2),o.translate(0,0,-.9);let a=new ut({color:16742938,transparent:!0,opacity:.85,blending:Ut,depthWrite:!1}),c=new ut({color:16773808,transparent:!0,opacity:.95,blending:Ut,depthWrite:!1}),l=new At;[-.45,.45].forEach(S=>{let U=new Xe(o,a);U.position.set(S,.42,0),l.add(U);let O=new Xe(o,c);O.position.set(S,.42,0),O.scale.set(.45,.45,.62),l.add(O)}),l.position.z=-t.shape.length/2-.06,l.visible=!1,r.add(l);let h=null,u=1,f=0,p=0,g=0,x=1,m=0;function d(S){h=S||null}function _(){if(!h){u=1,f=0,p=0,g=0,x=0,m=1;return}h.updateMatrixWorld();let S=h.matrixWorld.elements;u=S[0],f=S[1],p=S[2],g=S[4],x=S[5],m=S[6]}function y(S,U,O){let V=new Float32Array(S*18),ae=new Float32Array(S*24),ge=O?new Float32Array(S*12):null,xe=new pt;xe.setAttribute("position",new it(V,3)),xe.setAttribute("color",new it(ae,4)),ge&&xe.setAttribute("uv",new it(ge,2)),xe.setDrawRange(0,0);let De=new Xe(xe,U);return De.frustumCulled=!1,De.visible=!1,i.add(De),{geo:xe,mesh:De,pos:V,col:ae,uv:ge,count:0,shown:0}}function b(S,U,O,V,ae,ge,xe,De,Ye,ce,Ie,Q,He,ue,Te,ze,Ze,Ke,Ne,_e,G,we){let Se=S.pos,Ve=S.col,Oe=U*18,st=U*24,ct=[O,ge,Ye,O,Ye,Q],vt=[V,xe,ce,V,ce,He],Tt=[ae,De,Ie,ae,Ie,ue];for(let $e=0;$e<6;$e+=1)Se[Oe+$e*3]=ct[$e],Se[Oe+$e*3+1]=vt[$e],Se[Oe+$e*3+2]=Tt[$e],Ve[st+$e*4]=Te,Ve[st+$e*4+1]=ze,Ve[st+$e*4+2]=Ze,Ve[st+$e*4+3]=Ke;if(S.uv){let $e=S.uv,Nt=U*12,$t=[Ne,G,G,Ne,G,Ne],ii=[_e,_e,we,_e,we,we];for(let pn=0;pn<6;pn+=1)$e[Nt+pn*2]=$t[pn],$e[Nt+pn*2+1]=ii[pn]}}function A(S,U){if(S.count=U,S.geo.attributes.position&&(S.geo.attributes.position.needsUpdate=!0,S.geo.attributes.color.needsUpdate=!0,S.geo.attributes.uv&&(S.geo.attributes.uv.needsUpdate=!0)),U<=0){S.shown=0,S.geo.setDrawRange(0,0),S.mesh.visible=!1;return}S.shown=U,S.geo.setDrawRange(0,U*6),S.mesh.visible=!0}let E=y(Pn.skidMarks,new ut({color:16777215,vertexColors:!0,transparent:!0,depthWrite:!1}),!1);E.mesh.renderOrder=1;let T=[];for(let S=0;S<Pn.skidMarks;S+=1)T.push({x:0,z:0,heading:0,life:0,alpha:.55});let P=0,v=0;function M(S,U,O,V){let ae=T[P];P=(P+1)%T.length,ae.x=S,ae.z=U,ae.heading=O,ae.life=fy,ae.alpha=V??.55,v+=1}let L=y(Pn.smokePuffs,new ut({map:pl().smoke,transparent:!0,depthWrite:!1,vertexColors:!0}),!0);L.mesh.renderOrder=3;let k=[];for(let S=0;S<Pn.smokePuffs;S+=1)k.push({x:0,y:0,z:0,size:1.5,alpha:.3,life:0,lifeMax:fl,drift:0});let ee=0,I=0;function z(S,U,O){let V=O||{},ae=k[ee];ee=(ee+1)%k.length,ae.x=S,ae.y=V.y!=null?V.y:.45,ae.z=U,ae.size=V.size!=null?V.size:1.5,ae.alpha=V.alpha!=null?V.alpha:.3,ae.life=fl,ae.lifeMax=fl,ae.drift=(Math.random()-.5)*.5,I+=1}let B=Pn.sparks!=null?Pn.sparks:36,Z=y(Pn.trailGhosts+B,new ut({color:16777215,vertexColors:!0,transparent:!0,blending:Ut,depthWrite:!1}),!1);Z.mesh.renderOrder=4;let q=[];for(let S=0;S<Pn.trailGhosts;S+=1)q.push({x:0,z:0,heading:0,life:0});let F=0,J=0;function W(S,U,O){let V=q[F];F=(F+1)%q.length,V.x=S,V.z=U,V.heading=O,V.life=Df}let j=[];for(let S=0;S<B;S+=1)j.push({x:0,y:0,z:0,vx:0,vy:0,vz:0,life:0,lifeMax:.4,size:.1,warm:1});let K=0;function X(S,U,O,V,ae,ge){let xe=Math.max(1,Math.min(V!=null?V|0:12,j.length)),De=Math.max(.2,ae??1);for(let Ye=0;Ye<xe;Ye+=1){let ce=j[K];K=(K+1)%j.length;let Ie=O+(Math.random()-.5)*3,Q=2.4+Math.random()*4.2+De*2.4;ce.x=S+(Math.random()-.5)*.5,ce.y=.35+Math.random()*.5,ce.z=U+(Math.random()-.5)*.5,ce.vx=Math.sin(Ie)*Q,ce.vy=1.4+Math.random()*3.2*De,ce.vz=Math.cos(Ie)*Q,ce.lifeMax=.26+Math.random()*.36+De*.08,ce.life=ce.lifeMax,ce.size=.075+Math.random()*.075,ce.warm=ge??.75}}function de(S,U){r.position.set(S.x,0,S.z),r.rotation.y=S.heading,Ce=cf(S.driftAngle,U);for(let O=0;O<n.steerPivots.length;O+=1)n.steerPivots[O].rotation.y=U*.42}let ye=0,oe=0,be=0,Ce=0;function ke(S,U,O){let V=O&&typeof O=="object"?O:{braking:!!O};if(ye+=S,n.setBrake(!!V.braking),U&&S>0){let Ie=If(U.speed,S,n.radius);for(let Q=0;Q<n.wheels.length;Q+=1)n.wheels[Q].rotation.x+=Ie}let ae=af(V.throttle||0,V.braking?1:0,U?U.speed:0);S>0&&(oe+=(ae-oe)*Math.min(1,S*9),be+=(Ce-be)*Math.min(1,S*10)),r.rotation.x=oe,r.rotation.z=be;for(let Ie=0;Ie<T.length;Ie+=1){let Q=T[Ie];Q.life<=0||(Q.life-=S,Q.life<0&&(Q.life=0))}for(let Ie=0;Ie<k.length;Ie+=1){let Q=k[Ie];Q.life<=0||(Q.life-=S,Q.life<0&&(Q.life=0),Q.y+=S*1.55,Q.x+=Q.drift*S)}let ge=!!(V.feel&&U);ge&&U.speed>10&&!V.nitro?(J-=S,J<=0&&(J=.045,W(U.x,U.z,U.heading))):J=0;for(let Ie=0;Ie<q.length;Ie+=1){let Q=q[Ie];if(!(Q.life<=0)&&(Q.life-=S,Q.life<=0||!ge)){Q.life=0;continue}}for(let Ie=0;Ie<j.length;Ie+=1){let Q=j[Ie];Q.life<=0||(Q.life-=S,Q.life<0&&(Q.life=0),Q.vy-=11*S,Q.x+=Q.vx*S,Q.y+=Q.vy*S,Q.z+=Q.vz*S,Q.y<.05&&(Q.y=.05,Q.vy*=-.35,Q.vx*=.55,Q.vz*=.55))}_();let xe=0;for(let Ie=0;Ie<T.length;Ie+=1){let Q=T[Ie];if(Q.life<=0)continue;let He=Math.min(1,Q.life/1.4),ue=Math.cos(Q.heading),Te=-Math.sin(Q.heading),ze=Math.sin(Q.heading),Ze=Math.cos(Q.heading),Ke=.17,Ne=.9,_e=Q.x-ue*Ke+ze*Ne,G=Q.z-Te*Ke+Ze*Ne,we=Q.x+ue*Ke+ze*Ne,Se=Q.z+Te*Ke+Ze*Ne,Ve=Q.x+ue*Ke-ze*Ne,Oe=Q.z+Te*Ke-Ze*Ne,st=Q.x-ue*Ke-ze*Ne,ct=Q.z-Te*Ke-Ze*Ne;b(E,xe,_e,.048,G,we,.048,Se,Ve,.048,Oe,st,.048,ct,.025,.031,.045,.66*Q.alpha*He),xe+=1}A(E,xe);let De=0;for(let Ie=0;Ie<k.length;Ie+=1){let Q=k[Ie];if(Q.life<=0)continue;let He=Q.life/Q.lifeMax,ue=Q.size*(1+(1-He)*1.85)*.5,Te=Q.x-u*ue-g*ue,ze=Q.y-f*ue-x*ue,Ze=Q.z-p*ue-m*ue,Ke=Q.x+u*ue-g*ue,Ne=Q.y+f*ue-x*ue,_e=Q.z+p*ue-m*ue,G=Q.x+u*ue+g*ue,we=Q.y+f*ue+x*ue,Se=Q.z+p*ue+m*ue,Ve=Q.x-u*ue+g*ue,Oe=Q.y-f*ue+x*ue,st=Q.z-p*ue+m*ue,ct=Q.alpha*Math.pow(Math.max(0,He),1.2);b(L,De,Te,ze,Ze,Ke,Ne,_e,G,we,Se,Ve,Oe,st,.8,.86,.94,ct,0,0,1,1),De+=1}A(L,De);let Ye=0;for(let Ie=0;Ie<q.length;Ie+=1){let Q=q[Ie];if(Q.life<=0||!ge)continue;let He=Q.life/Df,ue=Math.cos(Q.heading),Te=-Math.sin(Q.heading),ze=Math.sin(Q.heading),Ze=Math.cos(Q.heading),Ke=.95,Ne=1.9,_e=Q.x-ue*Ke+ze*Ne,G=Q.z-Te*Ke+Ze*Ne,we=Q.x+ue*Ke+ze*Ne,Se=Q.z+Te*Ke+Ze*Ne,Ve=Q.x+ue*Ke-ze*Ne,Oe=Q.z+Te*Ke-Ze*Ne,st=Q.x-ue*Ke-ze*Ne,ct=Q.z-Te*Ke-Ze*Ne;b(Z,Ye,_e,.05,G,we,.05,Se,Ve,.05,Oe,st,.05,ct,1,.4,.2,.2*He),Ye+=1}for(let Ie=0;Ie<j.length;Ie+=1){let Q=j[Ie];if(Q.life<=0)continue;let He=Q.life/Q.lifeMax,ue=Q.size*(.35+He*.65)*.5,Te=Q.x-u*ue-g*ue,ze=Q.y-f*ue-x*ue,Ze=Q.z-p*ue-m*ue,Ke=Q.x+u*ue-g*ue,Ne=Q.y+f*ue-x*ue,_e=Q.z+p*ue-m*ue,G=Q.x+u*ue+g*ue,we=Q.y+f*ue+x*ue,Se=Q.z+p*ue+m*ue,Ve=Q.x-u*ue+g*ue,Oe=Q.y-f*ue+x*ue,st=Q.z-p*ue+m*ue;b(Z,Ye,Te,ze,Ze,Ke,Ne,_e,G,we,Se,Ve,Oe,st,1,.55+Q.warm*.35,.18+Q.warm*.3,He),Ye+=1}A(Z,Ye);let ce=!!V.nitro;if(l.visible=ce,ce){let Ie=.9+Math.sin(ye*47)*.16+Math.random()*.25;l.scale.set(1.12,1.12,Ie*1.45),ge&&(J-=S,J<=0&&(J=.03,W(U.x,U.z,U.heading)))}}let Ge=!1,D=0;function fe(S,U){let O=Hs(S||null);if(O!==s){let V=Gs(S||null),ae=Pr(V,{shadows:!0,player:!0});r.add(ae.group),r.remove(n.group),n.dispose(),n=ae,t=V,s=O,l.position.z=-V.shape.length/2-.06,n.setNight(Ge),n.setDetail(D)}n.applyLook(S,U)}function se(S){Ge=!!S,n.setNight(Ge)}function ve(S){D=S,n.setDetail(D)}fe(null,null);let he=e||{};(he.color||he.dark)&&fe({color:he.color||t.paint,dark:he.dark||t.paintDark},null);let Ue=null;function Le(S,U){if(!S){Ue&&(Ue.visible=!1);return}let O=document.createElement("canvas");O.width=256,O.height=64;let V=O.getContext("2d"),ae=U||"#f4f7fb";V.clearRect(0,0,256,64),V.fillStyle="rgba(6,9,17,0.82)",V.fillRect(6,8,244,48),V.strokeStyle=ae,V.lineWidth=4,V.strokeRect(8,10,240,44),V.font="bold 32px system-ui, sans-serif",V.textAlign="center",V.textBaseline="middle",V.fillStyle=ae,V.fillText(String(S).toUpperCase(),128,34);let ge=new qt(O);if(ge.colorSpace=ht,!Ue)Ue=new Ds(new zi({map:ge,transparent:!0,depthWrite:!1})),Ue.position.set(0,2.4,0),Ue.scale.set(2.4,.6,1),Ue.renderOrder=6,r.add(Ue);else{let xe=Ue.material.map;Ue.material.map=ge,Ue.material.needsUpdate=!0,xe&&xe!==ge&&xe.dispose(),Ue.visible=!0}}function C(){for(let S=0;S<T.length;S+=1)T[S].life=0;for(let S=0;S<k.length;S+=1)k[S].life=0;for(let S=0;S<q.length;S+=1)q[S].life=0;for(let S=0;S<j.length;S+=1)j[S].life=0}function w(){let S=0;for(let V=0;V<T.length;V+=1)T[V].life>0&&(S+=1);let U=0;for(let V=0;V<k.length;V+=1)k[V].life>0&&(U+=1);let O=0;for(let V=0;V<j.length;V+=1)j[V].life>0&&(O+=1);return{skids:{pooled:T.length,active:S,cap:Pn.skids,dropped:v},smoke:{pooled:k.length,active:U,cap:Pn.smoke,puffed:I},sparks:{pooled:j.length,active:O,cap:B},batches:3,sceneChildren:i.children.length}}return{group:r,setPose:de,setCamera:d,setDesign:fe,setNight:se,setDetail:ve,setLabel:Le,dropSkid:M,puff:z,burst:X,clearEffects:C,update:ke,stats:w}}function Ff(i){let e=new We(1,1,1).toNonIndexed(),t=e.attributes.position.array,n=e.attributes.normal.array,s=t.length/3,r=new Float32Array(i.length*t.length),o=new Float32Array(i.length*n.length),a=new Float32Array(i.length*s*3);for(let l=0;l<i.length;l+=1){let h=i[l],u=h.color||[1,1,1],f=l*s,p=l*t.length;for(let g=0;g<s;g+=1){let x=g*3;r[p+x]=t[x]*h.w+h.x,r[p+x+1]=t[x+1]*h.h+h.y,r[p+x+2]=t[x+2]*h.d+h.z,o[p+x]=n[x],o[p+x+1]=n[x+1],o[p+x+2]=n[x+2];let m=(f+g)*3;a[m]=u[0],a[m+1]=u[1],a[m+2]=u[2]}}e.dispose();let c=new pt;return c.setAttribute("position",new it(r,3)),c.setAttribute("normal",new it(o,3)),c.setAttribute("color",new it(a,3)),c.computeBoundingSphere(),c}function Of(i){let e=new At;e.visible=!1,i.add(e);let t=Ff([{w:2,h:.55,d:4,x:0,y:.62,z:0,color:[.62,.89,1]},{w:1.55,h:.48,d:1.7,x:0,y:1.1,z:-.15,color:[.88,.98,1]},{w:1.7,h:.12,d:.45,x:0,y:1.34,z:-1.8,color:[.88,.98,1]}]),n=new ut({vertexColors:!0,transparent:!0,opacity:.42,depthWrite:!1}),s=new Xe(t,n);s.renderOrder=4,e.add(s);function r(a,c,l,h){e.visible=h!==!1,e.position.set(a,0,c),e.rotation.y=l}function o(){e.visible=!1}return{group:e,setPose:r,hide:o}}function zf(i,e=20){let t=Math.max(1,Math.floor(e)),n=new At;n.visible=!1,i.add(n);let s=Ff([{w:1.9,h:.5,d:4,x:0,y:.6,z:0,color:[1,1,1]},{w:1.5,h:.45,d:1.7,x:0,y:1.03,z:-.18,color:[.56,.56,.56]}]),r=new ut({vertexColors:!0}),o=new Cn(s,r,t);o.count=0,o.frustumCulled=!1,o.renderOrder=2,n.add(o);let a={position:{x:0,y:0,z:0},rotation:{y:0},matrix:new dt},c=new dt,l=new Be;function h(f){let p=Array.isArray(f)?f:[],g=Math.min(t,p.length);if(g<=0){o.count=0,n.visible=!1;return}o.count=g,n.visible=!0;for(let x=0;x<g;x+=1){let m=p[x];a.position.x=Number.isFinite(m.x)?m.x:0,a.position.y=0,a.position.z=Number.isFinite(m.z)?m.z:0,a.rotation.y=Number.isFinite(m.heading)?m.heading:0,c.makeRotationY(a.rotation.y),c.setPosition(a.position.x,0,a.position.z),o.setMatrixAt(x,c);let d=typeof m.color=="string"&&m.color?m.color:"#3a8fd0";try{l.set(d)}catch{l.set("#3a8fd0")}o.setColorAt(x,l)}o.instanceMatrix.needsUpdate=!0,o.instanceColor&&(o.instanceColor.needsUpdate=!0)}function u(){n.visible=!1}return{group:n,mesh:o,setCars:h,hide:u}}var Bf=new me({vertexColors:!0,roughness:.72,metalness:.12}),Gf=new ut({vertexColors:!0,toneMapped:!1}),Hf=new ut({vertexColors:!0,toneMapped:!1});for(let i of[Bf,Gf,Hf])i.userData.shared=!0;function Vf(i,e){let t=document.createElement("canvas");return t.width=i,t.height=e,t}function ha(){let i=[],e=[];function t(s,r,o,a,c,l,h,u,f){s.push({geo:r,color:o,x:a,y:c,z:l,ry:h,rx:u,rz:f})}let n={box(s,r,o,a,c,l,h,u=0,f=0,p=0){return t(i,new We(r,o,a),s,c,l,h,u,f,p),n},glowBox(s,r,o,a,c,l,h,u=0,f=0,p=0){return t(e,new We(r,o,a),s,c,l,h,u,f,p),n},cyl(s,r,o,a,c,l,h,u,f=0,p=0,g=0){return t(i,new bt(r,o,a,c),s,l,h,u,g,f,p),n},glowCyl(s,r,o,a,c,l,h,u,f=0,p=0,g=0){return t(e,new bt(r,o,a,c),s,l,h,u,g,f,p),n},cone(s,r,o,a,c,l,h,u=0,f=0,p=0){return t(i,new zt(r,o,a),s,c,l,h,u,f,p),n},glowCone(s,r,o,a,c,l,h,u=0,f=0,p=0){return t(e,new zt(r,o,a),s,c,l,h,u,f,p),n},sphere(s,r,o,a,c,l,h=1,u=1,f=1){let p={geo:new Gi(r,o,Math.max(4,o-2)),color:s,x:a,y:c,z:l,ry:0,rx:0,rz:0};return i.push(p),(h!==1||u!==1||f!==1)&&p.geo.applyMatrix4(new dt().makeScale(h,u,f)),n},glowSphere(s,r,o,a,c,l){return t(e,new Gi(r,o,Math.max(4,o-2)),s,a,c,l),n},torus(s,r,o,a,c,l,h,u,f,p=0,g=0,x=0){return t(i,new bi(r,o,a,c,l),s,h,u,f,g,p,x),n},glowTorus(s,r,o,a,c,l,h,u,f,p=0,g=0,x=0){return t(e,new bi(r,o,a,c,l),s,h,u,f,g,p,x),n},build(s){let r=new At;if(s){let c=gl(i.concat(e),Hf);return c&&r.add(c),r}let o=gl(i,Bf);o&&r.add(o);let a=gl(e,Gf);return a&&r.add(a),r}};return n}function gl(i,e){if(!i.length)return null;let t=[],n=new H,s=new Nn,r=new Ps,o=new H(1,1,1),a=new dt,c=0;for(let x=0;x<i.length;x+=1){let m=i[x],d=m.geo.index?m.geo.toNonIndexed():m.geo.clone();r.set(m.rx||0,m.ry||0,m.rz||0),s.setFromEuler(r),a.compose(n.set(m.x||0,m.y||0,m.z||0),s,o),d.applyMatrix4(a);let _=d.attributes.position.array,y=d.attributes.normal?d.attributes.normal.array:new Float32Array(_.length),b=d.attributes.uv?d.attributes.uv.array:new Float32Array(_.length/3*2),A=new Be(m.color),E=_.length/3;t.push({pos:_,nor:y,uv:b,color:A,vc:E}),c+=E,m.geo.dispose(),d.dispose()}let l=new Float32Array(c*3),h=new Float32Array(c*3),u=new Float32Array(c*2),f=new Float32Array(c*3),p=0;for(let x=0;x<t.length;x+=1){let m=t[x];l.set(m.pos,p*3),h.set(m.nor,p*3),u.set(m.uv,p*2);for(let d=0;d<m.vc;d+=1){let _=(p+d)*3;f[_]=m.color.r,f[_+1]=m.color.g,f[_+2]=m.color.b}p+=m.vc}let g=new pt;return g.setAttribute("position",new it(l,3)),g.setAttribute("normal",new it(h,3)),g.setAttribute("uv",new it(u,2)),g.setAttribute("color",new it(f,3)),g.computeBoundingSphere(),new Xe(g,e)}var xl=null,Ir=null,Fn=null;function yy(i,e,t){let n=Wi(t);if(Fn&&Fn.track===i&&Fn.atmosphere===n)return Fn;Fn&&(Fn.mat.dispose(),Fn.tex&&Fn.tex.dispose());let s=_y(i,e,n);s.userData.shared=!0;let r=new ut({map:s,toneMapped:!1,side:kt});return r.userData.shared=!0,Fn={track:i,atmosphere:n,tex:s,mat:r},Fn}function _y(i,e,t){let n=Vf(512,160),s=n.getContext("2d");s.fillStyle="#0c1118",s.fillRect(0,0,512,160),s.fillStyle=e.accent||"#ffb703",s.fillRect(0,0,512,8),s.fillRect(0,152,512,8),s.strokeStyle=e.accent||"#ffb703",s.lineWidth=4,s.strokeRect(6,14,500,132);for(let f=0;f<4;f+=1)for(let p=0;p<2;p+=1)(f+p)%2===0&&(s.fillStyle="#f4f7fb",s.fillRect(16+f*16,22+p*16,16,16),s.fillRect(496-(f+1)*16,22+p*16,16,16));let r=String(i.name||"DRIFT LOT"),o=62;for(s.font="900 "+o+"px sans-serif";s.measureText(r).width>430&&o>28;)o-=4,s.font="900 "+o+"px sans-serif";s.textAlign="center",s.textBaseline="middle",s.fillStyle=e.roadLine||"#f4f7fb",s.fillText(r,256,78);let a=Wi(t),c=a==="base"?"":" \xB7 "+wf(a).toUpperCase(),l="DRIFT LOT \xB7 "+String(i.subtitle||"").toUpperCase()+c,h=16;for(s.font="700 "+h+"px sans-serif";s.measureText(l).width>480&&h>10;)h-=1,s.font="700 "+h+"px sans-serif";s.fillStyle=e.accent||"#ffb703",s.fillText(l,256,126);let u=new qt(n);return u.colorSpace=ht,u}function by(){if(xl)return xl;let i=Vf(128,32),e=i.getContext("2d");for(let n=0;n<2;n+=1)for(let s=0;s<8;s+=1)e.fillStyle=(s+n)%2===0?"#f4f7fb":"#11151b",e.fillRect(s*16,n*16,16,16);let t=new qt(i);return t.colorSpace=ht,t.userData.shared=!0,xl=t,t}function vy(){return Ir||(Ir=new ut({map:by(),polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),Ir.userData.shared=!0,Ir)}function Wf(i,e,t,n){let s=new Ft(e,t);return new Xe(s,n)}function My(i,e,t){let n=ha(),s=e.width/2,r=t.accent||"#ffb703",o=i.kind;if(o==="neonArch"||o==="ringArch"||o==="dockSign"||o==="harborSign"||o==="iceArch"||o==="gantry"||o==="marketArch"||o==="valleyArch"||o==="canyonArch"||o==="quarryGate"){let a=s+1.4,c=o==="gantry"?8.2:8.6,h=o==="iceArch"?"#a9dcf5":o==="dockSign"?"#3a4048":o==="harborSign"?"#22495a":o==="marketArch"?"#b58a63":o==="valleyArch"?"#6f5a45":o==="canyonArch"?"#a85c36":o==="quarryGate"?"#6b6860":o==="neonArch"||o==="ringArch"?"#141a28":o==="iceArch"?"#cdeeff":o==="canyonArch"?"#8f4a2c":o==="quarryGate"?"#5c5a54":"#27313b",u=o==="neonArch"||o==="ringArch"?"#ff2e88":o==="dockSign"?"#ffb000":o==="harborSign"?"#4ad7ff":o==="iceArch"?"#7fd8ff":o==="canyonArch"?"#ffcf7a":o==="quarryGate"?"#ffd166":r,f=o==="gantry"?"#8fd3ff":o==="iceArch"?"#e8fbff":o==="marketArch"?"#ffd58a":o==="valleyArch"?"#fff3c4":o==="canyonArch"?"#fff0c2":o==="quarryGate"?"#ff8a3c":"#ffb703";if([-1,1].forEach(p=>{n.box(h,1.1,c,1.1,p*a,c/2,0),n.glowBox(u,.22,c*.55,.25,p*a*.94,c*.48,.6),o==="iceArch"&&(n.cone("#bfe9ff",.65,2.4,5,p*a,c+1.1,0),n.cone("#e8fbff",.4,1.5,5,p*a,c+.5,.4))}),n.box(h,a*2+1.4,1.15,1,0,c-.4,0),n.glowBox(u,a*2-.8,.34,.2,0,c-.6,.58),n.glowBox(f,a*2-2.6,.2,.2,0,c-.15,.58),o==="gantry")n.box("#23362c",6,2,.25,0,c-1.8,0),n.glowBox("#e8edf2",5,.22,.28,0,c-1.2,.05);else if(o==="dockSign"||o==="harborSign"){n.box("#121820",6.4,1.5,.3,0,c-1.8,0);for(let p=0;p<5;p+=1)n.glowBox(p%2===0?u:f,.75,.9,.18,-2.2+p*1.1,c-1.8,.22)}else if(o==="ringArch")n.glowBox("#4ad7ff",.28,c-.6,.28,0,c/2,.62);else if(o==="marketArch"){n.box("#f0d8b0",a*2+.8,.9,.25,0,c-1.75,.05);for(let p=0;p<5;p+=1)n.glowBox(p%2===0?r:"#ffd58a",1.15,.5,.2,-a+1.4+p*(a*2-2.8)/4,c-2.85,.56)}else if(o==="valleyArch")n.box("#4b3a2c",a*2+1.8,1,.3,0,c-1.75,.05),n.glowBox(r,a*2-1.8,.42,.2,0,c-1.75,.62),n.glowBox("#fff3c4",a*2-3.4,.22,.18,0,c-1.2,.62);else if(o==="canyonArch"){n.box("#7d3f24",a*2+1.2,1.2,.5,0,c-1.9,.05),n.glowBox("#ffb45a",a*2-2.2,.34,.22,0,c-1.9,.62);for(let p=0;p<5;p+=1)n.cone("#b5663c",.5+p%2*.25,1.6,5,-a+1+p*(a*2-2)/4,c-.5,0)}else if(o==="quarryGate"){n.box("#3e3c37",a*2+1.6,1.1,.45,0,c-1.85,.05);for(let p=0;p<7;p+=1)n.box(p%2===0?"#ffd166":"#25231f",.9,.45,.2,-a+.8+p*(a*2-1.6)/6,c-1.85,.58);n.glowBox("#ffd166",a*2-3.2,.2,.18,0,c-1.2,.58)}}else if(o==="radioTower"){n.cyl("#4a5563",2.4,3.4,2,8,0,1,0);for(let a=0;a<6;a+=1){let c=a%2===0?"#d9dee6":"#b3261e";n.cyl(c,1.55-a*.18,1.8-a*.18,4,8,0,4+a*4,0)}n.cyl("#7d8791",.22,.4,9,6,0,30,0),n.glowSphere("#ff3b30",.55,8,0,35,0),[-1,1].forEach(a=>{n.box("#39424d",2.2,.18,.18,a*1.4,24,0,0,0,a*.25)}),n.box("#1b2230",2.8,1.8,2.8,0,6,0),n.glowBox("#ffd27a",1.8,.5,.1,0,6.2,1.42)}else if(o==="hotelSign"){n.box("#1a2233",8,15,5,0,7.5,0),n.box("#101623",8.4,.7,5.4,0,15.2,0);for(let a=0;a<4;a+=1)for(let c=0;c<4;c+=1)(a*3+c)%3===0&&n.glowBox("#ffd27a",.9,.7,.12,-2.1+c*1.4,3+a*2.8,2.56);n.box("#0e1420",2.6,11,.5,2.2,8.5,2.7);for(let a=0;a<7;a+=1)n.glowBox(a%2===0?"#ff2e88":r,1.7,.8,.16,2.2,4.3+a*1.32,3);n.glowBox("#4ad7ff",8,.28,.18,0,15.65,2.62)}else if(o==="billboard")[-1,1].forEach(a=>{n.box("#3a2d25",.45,7,.45,a*4.2,3.5,0)}),n.box("#242b34",10.8,5,.35,0,7.6,0),n.glowBox(r,10,.28,.42,0,4.95,.02),n.glowBox("#4ad7ff",10,.22,.42,0,10.15,.02),n.glowBox("#f4f8ff",8.6,1.2,.16,0,8,.22),n.glowBox("#ff2e88",5.4,.9,.16,-1.4,6.2,.22);else if(o==="lighthouse")n.cyl("#8d8f8a",4.2,5,1.6,10,0,.8,0),n.cyl("#f2efe6",2.3,2.9,5,12,0,4.1,0),n.cyl("#c94a34",2,2.3,4.2,12,0,8.7,0),n.cyl("#f2efe6",1.65,1.95,3.8,12,0,12.7,0),n.cyl("#3d444b",2.3,2.3,.4,12,0,14.8,0),n.glowCyl("#ffe6a8",1.15,1.25,2.1,10,0,16,0),n.cone("#c94a34",1.8,2.2,10,0,18.1,0),n.glowSphere("#fff2b0",.7,8,0,16.1,0);else if(o==="pier"){n.box("#8a5a3a",4.2,.35,24,0,2.5,0);for(let a=-5;a<=5;a+=2)[-1,1].forEach(c=>{n.cyl("#5d3a22",.24,.28,3.8,6,c*1.85,1.6,a*2),n.glowSphere("#ffe2a8",.24,6,c*1.85,4.35,a*2)});n.box("#f4efe4",4.6,3,4,0,4.1,-9),n.cone("#c94a34",3.7,1.8,4,0,6.5,-9,Math.PI/4),n.glowBox("#ffd58a",1.8,.9,.1,0,4.4,-6.94)}else if(o==="beachHuts"){let a=["#ff6b5a","#ffd166","#2ec4b6"];for(let c=0;c<3;c+=1){let l=-4+c*4;n.box(a[c],3.4,2.8,3.2,0,1.4,l),n.cone("#f4efe4",2.7,1.7,4,0,3.6,l,Math.PI/4),n.box("#5d3a22",.95,1.9,.12,0,1.15,l+1.62),n.glowBox("#ffe2a8",.7,.55,.1,0,2,l+1.66)}}else if(o==="rockArch"){let a=t.props==="desert"?"#b9623a":"#9a765f",c=t.props==="desert"?"#8f4629":"#73604f";n.torus(a,5.4,1.5,6,12,Math.PI,0,5.4,0),n.torus(c,5.4,.7,5,12,Math.PI,0,5.4,0),[-1,1].forEach(l=>{n.box(c,2.6,3.2,4.4,l*5.4,1.6,0),n.sphere(a,1.8,7,l*6.2,.9,1.2,1.2,.8,1.4)}),n.box(a,3.6,1,3.2,0,.5,0,.4)}else if(o==="tunnelPortal")n.box("#7c8790",10,8,2.4,0,4,0),n.box("#10151c",4.6,5.6,.3,0,2.9,1.25),n.torus("#58626b",2.4,.45,5,12,Math.PI,0,5.7,1.35),[-1,1].forEach(a=>{n.box("#5b3a24",.5,6.2,.5,a*3,3.2,1.35),n.glowSphere("#ffd58a",.35,6,a*1.9,4.6,1.7)}),n.box("#5b3a24",7.2,.55,.6,0,6.35,1.35),n.cone("#eef5fa",3,2.4,4,0,9.1,0,Math.PI/4);else if(o==="lookoutTower"){let a="#7a4b2c";[-1,1].forEach(c=>{[-1,1].forEach(l=>{n.box(a,.42,10,.42,c*2,5,l*2)})}),n.box("#5b3520",5.2,.35,5.2,0,9.6,0),n.box("#5b3520",.22,7.8,.22,0,5.4,2.9,0,.55),n.box("#5b3520",.22,7.8,.22,0,5.4,-2.9,0,-.55),n.box("#8a5a3a",4.2,3.4,4.2,0,11.4,0),n.cone("#b3261e",3.7,2.2,4,0,14.2,0,Math.PI/4),n.glowBox("#ffd58a",2.4,.9,.1,0,11.8,2.16),n.glowBox("#ffd58a",.1,.9,2.2,2.16,11.8,0)}else if(o==="alpineCabin"||o==="chalet"){let a=o==="chalet",c=a?9:8,l=a?4.8:4.4,h=a?7:6;n.box("#6b4630",c,l,h,0,l/2,0),n.box("#4a2f22",c+.6,.4,h+.6,0,l+.2,0),n.cone("#3d2a20",c*.82,l*.9,4,0,l+l*.55,0,Math.PI/4),n.cone("#eef5fa",c*.62,l*.45,4,0,l+l*.95,0,Math.PI/4),n.box("#8d8f8a",1,3.2,1,c*.28,l+2,-h*.18),n.glowBox("#ffd58a",c*.34,1.1,.12,-c*.22,l*.55,h/2+.06),n.glowBox("#ffd58a",c*.24,1.1,.12,c*.26,l*.55,h/2+.06),n.box("#3d2416",1.3,2,.14,0,1,h/2+.06),n.glowBox("#ffb347",.5,.3,.12,0,l+.7,h/2+.05),a&&n.box("#eef5fa",c+1,.28,.8,0,.15,h/2+.5)}else if(o==="summitCross")n.sphere("#eef5fa",2.8,7,0,.6,0,1.4,.6,1.2),n.box("#e8edf2",.75,12,.75,0,6.6,0),n.box("#e8edf2",5.2,.75,.75,0,9.6,0),n.glowBox("#ffd58a",1.4,.22,1,0,7.6,0);else if(o==="gantryCrane"||o==="harborCrane"){let a=o==="gantryCrane"?"#f2b705":"#7bd0e8",c=o==="gantryCrane"?"#2a2b2d":"#1e3c4a",l=o==="gantryCrane"?14:17;[-1,1].forEach(h=>{[-1,1].forEach(u=>{n.box(a,.85,l,.85,h*6.2,l/2,u*3)})}),n.box(a,14.6,1.1,7.4,0,l+.4,0),n.box(c,l*1.15,.75,.75,-2.4,l+1.2,0),n.box(c,3,1.8,2.4,4.2,l-1,0),n.glowBox("#ffd58a",2,.6,.12,4.2,l-.8,1.25),n.box("#1b1f24",.16,4.8,.16,3.6,l-2.8,0),n.box(c,2,.6,1.6,3.6,l-5.3,0),n.box(a,2,.4,2,-5.2,l+1.6,0),n.glowBox(r,.5,.25,.5,-5.2,l+1.9,0)}else if(o==="containerTower"){let a=t.containerColors||["#b83b2f","#1f6f8b","#d98c1f","#2d6a4f","#6b7280"],c=0;for(let l=0;l<5;l+=1)for(let h=0;h<2;h+=1){let u=a[(c+h+l)%a.length];n.box(u,2.5,2.6,6.2,(h-.5)*2.8,1.3+l*2.62,(l%2===0?0:.7)*(h-.5),l%2===0?0:.18),c+=1}n.box("#2a2b2d",6.2,.4,7.4,0,13.3,0),n.glowSphere("#ff9f1c",.42,7,-2,14,2.4),n.glowSphere("#ff9f1c",.42,7,2,14,-2.4)}else if(o==="waterTower"){let a="#5c6670";[-1,1].forEach(c=>{[-1,1].forEach(l=>{n.box(a,.42,12,.42,c*2.6,6,l*2.6)})}),n.box(a,5.8,.36,.36,0,5.6,2.6),n.box(a,5.8,.36,.36,0,8.8,-2.6),n.cyl("#b9c3ca",3.8,3.8,4.4,12,0,13.4,0),n.cyl("#6f7a83",3.9,3.9,.4,12,0,11.2,0),n.cone("#5c6670",4.2,2.2,12,0,16.7,0),n.glowBox(r,4.2,.5,.14,0,13.4,3.82)}else if(o==="windpump"){let a="#6d7378";[-1,1].forEach(c=>{[-1,1].forEach(l=>{n.box(a,.3,12,.3,c*1.4,6,l*1.4,0,0,-c*.08)})}),n.box(a,2.8,.25,.25,0,4.5,0),n.box(a,.25,.25,2.8,0,8.5,0),n.cyl("#8a5a3a",1.4,1.6,1.6,8,0,12.8,-.3,0,0,0),n.torus("#b9c3ca",2.6,.16,5,14,Math.PI*2,0,12.8,2);for(let c=0;c<8;c+=1){let l=c/8*Math.PI*2;n.box("#d9dee6",.26,2.5,.1,Math.sin(l)*1.35,12.8+Math.cos(l)*1.35,2,0,0,-l)}n.box("#c94a34",.18,2.2,.18,0,12.8,.8,0,.4),n.box("#c94a34",1.9,1.3,.12,0,13,-.9),n.cyl("#7d8791",2.2,2.4,3.2,10,4.2,1.6,0),n.cone("#5c6670",2.5,1.4,10,4.2,3.9,0)}else if(o==="diner"){n.box("#f2e3c2",9.5,4,6,0,2,0),n.box("#c94a34",9.9,.75,6.4,0,4.15,0),n.box("#8d99a6",9.9,.4,6.4,0,.3,0);for(let a=0;a<4;a+=1)n.glowBox("#ffd58a",1.5,1.5,.12,-3+a*2,2.2,3.06);n.box("#5d3a22",1.1,2.2,.12,3.6,1.2,3.06),n.box("#242b34",5.4,2,.4,0,6,2.4,0,.15),n.glowBox("#ff3b30",4.6,.35,.2,0,6.9,2.6),n.glowBox("#4ad7ff",4.6,.28,.2,0,6.25,2.5),[-1,1].forEach(a=>{n.box("#8d99a6",.6,4.4,.6,a*4.4,2.2,2.4)})}else if(o==="highwayShield")[-1,1].forEach(a=>{n.box("#5c6670",.5,8,.5,a*3.2,4,0)}),n.box("#2c6b4f",8.2,4.4,.35,0,7.4,0),n.glowBox("#f7e7c4",7.2,.28,.42,0,9.7,.02),n.glowBox("#f7e7c4",7.2,.28,.42,0,5.1,.02),n.cyl("#ffb703",1.1,1.1,.3,12,-2,7.6,.25,Math.PI/2),n.glowBox("#ffb703",3,.5,.2,1.8,7.6,.22);else if(o==="ferry"){n.box("#16303d",7,2.6,22,0,1.5,0),n.box("#a23b2f",7.2,.7,22.2,0,.35,0),n.box("#dcebf2",6.2,2.6,15,0,4.1,-1.5),n.box("#a9c3d2",5.4,2.2,10.5,0,6.4,-2.4),n.box("#16303d",5.8,.4,11,0,7.6,-2.4);for(let a=0;a<6;a+=1)n.glowBox("#ffe2a8",.9,.55,.12,-2.2+a*.9,4.3,6.06),a<4&&n.glowBox("#ffe2a8",.8,.5,.12,-1.9+a*1.2,6.6,2.9);n.glowBox("#b9e6ff",2.2,.8,.12,0,6.8,2.88),n.cyl("#a23b2f",1.1,1.35,3.8,8,0,8.9,-1.2),n.cyl("#16303d",1.2,1.2,.9,8,0,10,-1.2),n.cyl("#dcebf2",.12,.16,4.2,6,0,11.2,4.2),n.glowSphere("#ffe2a8",.34,6,0,13.3,4.2)}else if(o==="beacon")n.cyl("#1f3340",4,4.8,1.5,10,0,.75,0),n.cyl("#dcebf2",2.2,2.8,5.2,12,0,4.1,0),n.cyl("#2b7d9b",1.9,2.2,4.4,12,0,8.9,0),n.cyl("#dcebf2",1.6,1.9,4.2,12,0,13.2,0),n.cyl("#1f3340",2.3,2.3,.4,12,0,15.4,0),n.glowCyl("#4ad7ff",1.15,1.25,2.2,10,0,16.7,0),n.cone("#1f3340",1.8,2.2,10,0,18.9,0),n.glowSphere("#aef0ff",.75,8,0,16.8,0);else if(o==="skiLift"){for(let a=0;a<4;a+=1){let c=-9+a*6;n.box("#b9c3ca",.28,11,.28,0,5.5,c),n.box("#b9c3ca",3.2,.22,.22,0,10.7,c),n.glowSphere("#ff3b30",.24,6,0,11.3,c),a<3&&[-1,1].forEach(l=>{n.box("#4a5560",.07,.07,6.6,l*1.5,10.9,c+3,0,.28),n.box("#c94a34",.9,.55,.9,l*1.5,9.9,c+2.2),n.box("#4a5560",.08,1.2,.08,l*1.5,10.5,c+2.2)})}n.box("#6b4630",3.4,2.6,3.4,0,13.1,-12.4),n.cone("#3d2a20",3.2,1.7,4,0,15.2,-12.4,Math.PI/4),n.glowBox("#ffd58a",1.6,.8,.12,0,13.3,-10.68)}else if(o==="summitMast")n.sphere("#eef5fa",3,7,0,.6,0,1.5,.65,1.3),n.cyl("#b3261e",.35,.9,6,8,0,3,0),n.cyl("#e8edf2",.24,.35,5,8,0,8.5,0),n.cyl("#b3261e",.15,.24,5,8,0,13.5,0),n.cyl("#8d99a6",.06,.15,6,6,0,19,0),n.glowSphere("#ff3b30",.55,8,0,22.2,0),[-1,1].forEach(a=>{n.box("#8d99a6",1.4,.18,1.4,a*1.1,10,0)}),n.box("#6b4630",2.6,2.2,2.6,3.8,1.1,2),n.cone("#eef5fa",2.4,1.3,4,3.8,2.9,2,Math.PI/4),n.glowBox("#ffd58a",1.1,.6,.12,3.8,1.4,3.32);else if(o==="controlTower"){n.cyl("#3a4554",2.6,3.2,2,10,0,1,0),n.cyl("#4a5563",1.7,2.2,12,10,0,8,0),n.cyl("#1a2230",2.8,1.8,2,12,0,15,0),n.glowCyl("#8fd3ff",2.45,2.45,3,12,0,17.5,0),n.cyl("#3a4554",2.9,2.9,.5,12,0,19.2,0),n.cone("#4a5563",2.8,1.8,12,0,20.3,0),n.cyl("#8d99a6",.1,.14,5,6,0,23.5,0),n.glowSphere("#ff2e88",.45,8,0,26.2,0);for(let a=0;a<8;a+=1){let c=a/8*Math.PI*2;n.glowBox("#bfe8ff",.15,1.2,.15,Math.sin(c)*2.3,17.5,Math.cos(c)*2.3)}}else if(o==="signTower"){n.box("#27313b",2.2,14,2.2,0,7,0),n.box("#101623",1,3,1,0,15.5,0),n.box("#0e1420",8.6,5.2,.45,0,11.2,1.2),n.glowBox(r,7.8,.3,.55,0,13.5,1.2),n.glowBox("#4ad7ff",7.8,.3,.55,0,9,1.2);for(let a=0;a<3;a+=1)n.glowBox(a===1?"#ff2e88":"#f0f5ff",5.8-a*.8,.55,.2,0,12.2-a*1.1,1.48);n.glowSphere("#ff2e88",.4,7,0,17.4,0)}else if(o==="bellTower")n.box("#8f7258",5.2,2.2,5.2,0,1.1,0),n.box("#a3866a",3.8,14,3.8,0,8.8,0),n.box("#7d6048",4.4,.7,4.4,0,15.9,0),n.cone("#6d3f2e",3.5,4.4,4,0,18.5,0,Math.PI/4),n.glowSphere("#fff0c2",1.15,8,0,12.8,2.05),n.box("#5b3a2a",1.7,1.7,.16,0,9,1.96),n.glowBox("#ffd58a",2.4,2.2,.12,0,9,-1.98),n.glowBox("#ffe8b0",.12,2.2,2.4,2.02,9,0),n.box("#6b4a35",1.15,2.2,.16,0,1.3,2.64);else if(o==="fountain")n.cyl("#a99b84",3,3.3,.8,8,0,.4,0),n.glowCyl("#8bd9e8",2.5,2.5,.16,8,0,.84,0),n.cyl("#b9ab92",.55,.75,2.2,8,0,1.8,0),n.cyl("#a99b84",1.45,.85,.35,8,0,3,0),n.glowCyl("#9fe4f0",1.15,1.15,.12,8,0,3.2,0),n.glowSphere("#d8f6ff",.32,6,0,3.55,0);else if(o==="townHall"){n.box("#b69a78",10.5,6.2,7.5,0,3.1,0),n.box("#9b7f5f",11,.65,8,0,6.5,0),n.cone("#8a6048",7.8,2.6,4,0,8,0,Math.PI/4),n.box("#c6ac8a",5,5.6,.8,0,3.1,4);for(let a=0;a<4;a+=1)n.cyl("#d8c6a6",.28,.32,4.8,6,-2.1+a*1.4,2.6,4.55);n.glowBox("#ffd58a",2.6,2.2,.14,0,1.4,3.82);for(let a=0;a<5;a+=1)n.glowBox("#ffe2a6",1.1,1.35,.12,-3.9+a*1.95,4.3,3.82);n.glowSphere("#fff0c2",.7,6,0,8.5,3.4),n.box("#7d6048",1.6,2.6,1.6,0,10.2,-1.2),n.cone("#6d3f2e",1.6,1.8,4,0,12.3,-1.2,Math.PI/4),n.box("#8d7258",12.4,.35,1.2,0,.18,4.55)}else if(o==="grainSilo"){let a="#c9c4b6";for(let c=0;c<3;c+=1){let l=-3+c*3,h=11+c%2*2;n.cyl(a,1.5,1.6,h,8,l,h/2,0),n.cyl("#a39d8f",1.62,1.62,.35,8,l,2.2,0),n.cone("#8f8a7d",1.72,1.8,8,l,h+.9,0)}n.box("#8d8a80",4.6,.5,.5,0,8.4,2),n.box("#b3aea2",.35,9.2,.35,5.4,4.6,.4),n.glowSphere("#ffd58a",.3,6,5.4,9.4,.4),n.box("#9c8a6c",3,2.6,2.2,5.4,10.6,.2),n.cone("#7e6b50",3.2,1.3,4,5.4,12.4,.2,Math.PI/4)}else if(o==="windTurbine"){let a="#eef0f2";n.cyl("#d7dbde",.38,.62,18,6,0,9,0),n.box("#d9dee6",1.8,.7,.8,0,18.2,.2);for(let c=0;c<3;c+=1){let l=c*Math.PI*2/3;n.box(a,.55,7.4,.16,Math.sin(l)*3.4,18.2+Math.cos(l)*3.4,.85,0,0,-l)}n.glowSphere("#ff3b30",.28,6,0,18.2,1),n.box("#b9c0c6",2,.3,2,0,.15,0)}else if(o==="driveInScreen")n.box("#5d4a3a",1.1,13,1.1,-4.4,6.5,0),n.box("#5d4a3a",1.1,13,1.1,4.4,6.5,0),n.box("#33302e",11.2,7.6,.7,0,9.2,0),n.glowBox("#bfe8ff",9.8,6,.16,0,9.2,.44),n.glowBox("#ffd37a",8.6,.5,.2,0,11,.54),n.glowBox("#4ad7ff",6.8,.4,.2,0,9.5,.54),n.glowBox("#ff8b5a",7.4,.4,.2,0,8,.54),n.box("#4a3b2e",2.2,2,1.6,-6.2,1,1.4),n.glowBox("#ffe2a6",1.4,.55,.12,-6.2,1.55,2.26);else if(o==="rockSpire")n.cyl("#8f4a2c",2.6,3.8,3.4,7,0,1.7,0),n.cyl("#b56238",1.9,2.7,4.4,6,.3,5.5,0),n.cyl("#c97845",1.2,1.9,4.2,6,-.2,9.7,0),n.cone("#d68a52",1.25,2.6,6,-.2,13.1,0),n.cyl("#7a3f27",.8,1.1,3.2,5,2.6,1.6,1.2),n.glowBox("#ffcf7a",.5,.5,.5,-.2,13.8,0);else if(o==="balancedRock")n.cyl("#7a4a34",3.4,4.6,2.2,7,0,1.1,0),n.cyl("#a05a36",1.6,2.4,1.8,7,0,3,0),n.sphere("#c47a48",3.6,7,0,7.2,0,1.15,.85,1),n.sphere("#d89358",1.6,6,-1.4,9.2,.5,1.2,.8,1),n.box("#8f4a2c",1.2,1.6,1.2,3.6,.8,.6,.4),n.glowBox("#ffe0a6",.55,.36,.2,-2.8,2.2,2.5);else if(o==="canyonLodge"){n.box("#8a5b3c",8.4,3.6,5.8,0,1.8,0),n.box("#b07a4e",8.8,.45,6.2,0,3.8,0),n.cone("#5b3a2a",6,2.4,4,0,5,0,Math.PI/4),n.box("#6d452e",2,2.4,.18,-1.6,1.3,2.95);for(let a=0;a<3;a+=1)n.glowBox("#ffd58a",1.1,1.2,.14,.8+a*1.7,2,2.95);n.box("#9c6b48",2.6,5.2,2.6,3.6,2.6,-1.2),n.cone("#6d452e",2.1,1.4,4,3.6,5.8,-1.2,Math.PI/4),n.glowSphere("#ffcf7a",.3,6,0,3.2,3.2),n.box("#7a5538",10.2,.28,1.2,0,.14,3.35)}else if(o==="stoneCrusher")n.box("#66635b",7.2,2.4,5,0,1.2,0),n.box("#7c7870",5,5.2,4.2,0,5,0),n.box("#4f4c46",6.4,1.6,5.4,0,7.8,0,Math.PI/4),n.box("#8a867c",2.4,3,.3,0,3.2,2.25),n.cone("#59564f",1.8,2.6,6,-2.8,4.6,1.4),[-1,1].forEach(a=>{n.cyl("#3d3b37",.9,.9,4.4,8,a*3.8,2.2,.4,0,0,Math.PI/2)}),n.glowBox("#ffd166",3.4,.45,.24,0,7.8,2.2),n.glowSphere("#ff6b3d",.35,6,2.1,9.2,0);else if(o==="excavator")n.box("#3e3c37",3,1.7,6.2,-1,.95,0),n.box("#6b6860",2.6,2.2,3,-.8,2.8,-.6),n.box("#e0a83c",3,2,3.2,-.8,3,.6),n.box("#2c2b28",1.8,1.6,.2,-.8,3.2,2.25),n.box("#e0a83c",.8,7,.8,.8,6,1.8,0,0,-.55),n.box("#e0a83c",.7,5.2,.7,3.4,8.6,3.2,0,0,.9),n.box("#4f4c46",2.2,1.8,2.4,5.6,7.4,3.8),n.cone("#77736a",.5,1.2,4,6,6.3,4.2,Math.PI/4),n.glowBox("#ffe2a6",.3,.5,.3,-.8,4.2,-2.2),n.glowSphere("#ffb703",.3,6,-.8,4.5,.2);else if(o==="mineHeadframe"){let a="#7a5a3c";[-1,1].forEach(c=>{n.box(a,.45,12,.45,c*2.2,6,0,0,0,c*.24),n.box(a,.45,12,.45,c*1,6,0,0,0,-c*.24)}),n.box("#4f4c46",4.6,.5,.5,0,10.6,0),n.box("#5d5a52",4.4,.5,.5,0,6.4,0),n.cyl("#8a867c",2.1,2.1,.45,10,0,12,0,Math.PI/2),n.cyl("#3d3b37",1.5,1.5,.5,8,0,12,0,Math.PI/2),n.box("#3d3b37",.2,6.6,.2,0,9,1.9),n.box("#3d3b37",.2,6.6,.2,0,9,-1.9),n.box("#8a5b3c",3.6,2.4,3.2,0,1.2,0),n.glowSphere("#ffcf7a",.32,6,2,11.8,.6),n.glowSphere("#ff6b3d",.28,6,-2,11.8,.6)}else n.box(r,3,10,3,0,5,0),n.glowBox("#f4f8ff",4,1,4,0,11,0);return n.build()}function Sy(i,e,t,n){let s=ha(),o=i.width/2+1.35;[-1,1].forEach(l=>{s.box("#2b333d",.75,7,.75,l*o,3.5,0),s.box(e.accent||"#ffb703",.85,.5,.85,l*o,.35,0)}),s.box("#2b333d",o*2+1.2,.85,.7,0,7,0),s.glowBox(e.accent||"#ffb703",o*2-.6,.16,.78,0,6.72,0);let a=s.build(!0),c=Wf(t,Math.min(i.width*.86,10.5),2.1,n);return c.position.set(0,5.45,.38),c.rotation.y=Math.PI,a.add(c),a}function wy(i){let e=new Ft(i.width,1.6);e.rotateX(-Math.PI/2);let t=new Xe(e,vy());return t.position.set(i.finish.x,.046,i.finish.z),t.rotation.y=i.finish.heading,t}function Ay(i,e){let t=ha(),n="#28313a",s=e.accent||"#ffb703",r=e.roadLine||"#f4f7fb";t.box(n,4.4,.6,14,0,.3,0);for(let o=0;o<4;o+=1)t.box(o%2===0?n:"#323d48",1,.55+o*.42,13.2,-1.6+o*1.05,.75+o*.21,0);for(let o=0;o<3;o+=1)for(let a=0;a<14;a+=1)t.box(a%3===0?s:r,.35,.28,.5,-1.2+o*1.05,1.35+o*.42,-6+a*.92);return[-1,1].forEach(o=>{t.box("#1e252c",.38,4.6,.38,-1.9,2.3,o*6.4),t.box("#1e252c",.38,5.2,.38,2,2.6,o*6.4)}),t.box("#1b2229",5.2,.35,14.8,.1,5.3,0,0,0,-.1),t.glowBox(e.accent||"#ffb703",.24,.2,12.5,-2.2,4.35,0),t.build(!0)}function Ey(i,e,t,n){let s=ha(),r=e.accent||"#ffb703";[-1,1].forEach(c=>{s.box("#2b333d",.45,6,.45,c*3.6,3,0)}),s.box("#10161f",8.8,3.3,.35,0,6.2,0),s.glowBox(r,8.5,.18,.42,0,4.6,.02),s.glowBox(r,8.5,.18,.42,0,7.8,.02);let o=s.build(!0),a=Wf(t,8,2.5,n);return a.position.set(0,6.2,.22),a.rotation.y=Math.PI,o.add(a),o}function Ty(){let i=new Map,e=[];function t(o,a){let c=a+"|"+o.uuid,l=i.get(c);return l||(l={material:o,category:a,pos:[],nor:[],uv:[],col:[],vertices:0,chunks:[]},i.set(c,l),e.push(l)),l}function n(o,a,c,l,h){let u=t(o,a),f=l.index?l.toNonIndexed():l.clone();f.applyMatrix4(h);let p=f.attributes.position.array,g=f.attributes.normal?f.attributes.normal.array:new Float32Array(p.length),x=f.attributes.uv?f.attributes.uv.array:new Float32Array(p.length/3*2),m=f.attributes.color?f.attributes.color.array:null,d=p.length/3;u.pos.push(p),u.nor.push(g),u.uv.push(x),u.col.push(m),u.chunks.push({index:c,start:u.vertices,count:d}),u.vertices+=d,f.dispose()}function s(o,a,c){o.updateMatrixWorld(!0),o.traverse(function(l){if(!l.isMesh)return;let h=Array.isArray(l.material)?l.material:[l.material];for(let u=0;u<h.length;u+=1)n(h[u],a,c,l.geometry,l.matrixWorld)}),o.traverse(function(l){l.isMesh&&l.geometry&&l.geometry.dispose()})}function r(o){for(let a=0;a<e.length;a+=1){let c=e[a],l=new Float32Array(c.vertices*3),h=new Float32Array(c.vertices*3),u=new Float32Array(c.vertices*2),f=new Float32Array(c.vertices*3);f.fill(1);let p=0;for(let m=0;m<c.pos.length;m+=1)l.set(c.pos[m],p*3),h.set(c.nor[m],p*3),u.set(c.uv[m],p*2),c.col[m]&&f.set(c.col[m],p*3),p+=c.pos[m].length/3;let g=new pt;g.setAttribute("position",new it(l,3)),g.setAttribute("normal",new it(h,3)),g.setAttribute("uv",new it(u,2)),g.setAttribute("color",new it(f,3)),g.computeBoundingSphere();let x=new Xe(g,c.material);x.userData.cutChunks=c.chunks,o.add(x),c.mesh=x}return e}return{addGroup:s,build:r}}function yl(i,e,t){let n=0;for(let s=0;s<e.length;s+=1){let r=e[s];(t===1/0||r.index<t)&&(n+=r.count)}i.geometry.setDrawRange(0,n),i.visible=n>0}function Cy(i,e){let t=new At,n=[],s=[],r=[e.accent||"#ffb703",e.roadLine||"#f4f7fb","#38d6ff","#ff5a7a","#ffd166","#8bd17c","#c9a7ff"].map(F=>new Be(F));function o(F,J,W){let j=Math.cos(F.ry),K=Math.sin(F.ry);return{x:F.x+J*j+W*K,z:F.z-J*K+W*j}}hl(i).forEach(function(F,J){for(let W=0;W<3;W+=1)for(let j=0;j<14;j+=1){if((j+W+J)%2===0)continue;let K=o(F,-1.2+W*1.05,-6+j*.92);n.push({x:K.x,y:1.49+W*.42,z:K.z,phase:(j*.7+W*1.3+J)%6.28})}[-1,1].forEach(function(W,j){let K=o(F,2.25,W*6.1);s.push({x:K.x,y:2.35,z:K.z,ry:F.ry,phase:(J+j)*1.7})})}),[.18,.38,.58,.78].forEach(function(F,J){let W=J%2===0?1:-1,j=ia(i,F,W,4.6);for(let X=0;X<5;X+=1){let de=o(j,-1.2+X*.6,X%2*.7);n.push({x:de.x,y:.02,z:de.z,phase:(X*1.1+J)%6.28})}let K=o(j,1.9,.2);s.push({x:K.x,y:2.35,z:K.z,ry:j.ry,phase:J*1.9})});let a=new We(.26,.5,.26).toNonIndexed(),c=new We(.16,.16,.16).toNonIndexed();c.translate(0,.33,0);let l=a.attributes.position.array,h=c.attributes.position.array,u=a.attributes.normal.array,f=c.attributes.normal.array,p=new Float32Array(l.length+h.length),g=new Float32Array(u.length+f.length);p.set(l,0),p.set(h,l.length),g.set(u,0),g.set(f,u.length);let x=new pt;x.setAttribute("position",new it(p,3)),x.setAttribute("normal",new it(g,3)),x.computeBoundingSphere(),a.dispose(),c.dispose();let m=new me({color:16777215,roughness:.9}),d=new Cn(x,m,n.length),_=new Pt;for(let F=0;F<n.length;F+=1){let J=n[F];_.position.set(J.x,J.y+.25,J.z),_.rotation.set(0,0,0),_.updateMatrix(),d.setMatrixAt(F,_.matrix),d.setColorAt(F,r[F%r.length])}d.instanceMatrix.needsUpdate=!0,d.instanceColor&&(d.instanceColor.needsUpdate=!0),d.computeBoundingSphere(),d.userData.lux=!0,t.add(d);let y=new Ft(.9,.55),b=new ut({color:16777215,side:kt,toneMapped:!1}),A=new Cn(y,b,s.length);for(let F=0;F<s.length;F+=1){let J=s[F];_.position.set(J.x,J.y,J.z),_.rotation.set(0,J.ry,0),_.updateMatrix(),A.setMatrixAt(F,_.matrix),A.setColorAt(F,r[(F+2)%r.length])}A.instanceMatrix.needsUpdate=!0,A.instanceColor&&(A.instanceColor.needsUpdate=!0),A.computeBoundingSphere(),A.userData.lux=!0,t.add(A);let E=new We(.34,.34,.14),T=new ut({color:16777215,toneMapped:!1}),P=new Cn(E,T,5),v=i.finish,M=Math.cos(v.heading),L=-Math.sin(v.heading),k=Math.sin(v.heading),ee=Math.cos(v.heading);for(let F=0;F<5;F+=1){let J=-3.2+F*1.6;_.position.set(v.x+M*J+k*.46,6.3,v.z+L*J+ee*.46),_.rotation.set(0,v.heading,0),_.updateMatrix(),P.setMatrixAt(F,_.matrix),P.setColorAt(F,new Be("#3a1111"))}P.instanceMatrix.needsUpdate=!0,P.instanceColor&&(P.instanceColor.needsUpdate=!0),P.computeBoundingSphere(),t.add(P);let I=new Be("#ff2f3f"),z=new Be("#4dff88"),B=new Be("#3a1111"),Z=new Pt;function q(F,J){for(let W=0;W<n.length;W+=1){let j=n[W],K=Math.sin(F*2.2+j.phase)*.035;_.position.set(j.x,j.y+.25+K,j.z),_.rotation.set(0,0,0),_.updateMatrix(),d.setMatrixAt(W,_.matrix)}d.instanceMatrix.needsUpdate=!0;for(let W=0;W<s.length;W+=1){let j=s[W];Z.position.set(j.x,j.y,j.z),Z.rotation.set(0,j.ry+Math.sin(F*1.7+j.phase)*.12,Math.sin(F*3.1+j.phase)*.18),Z.updateMatrix(),A.setMatrixAt(W,Z.matrix)}if(A.instanceMatrix.needsUpdate=!0,J){let W=Math.max(0,Math.min(5,J.lit|0));for(let j=0;j<5;j+=1)P.setColorAt(j,J.green?z:j<W?I:B)}else{let W=F%5,j=W<3?Math.min(5,Math.floor(W/.6)):5;for(let K=0;K<5;K+=1)P.setColorAt(K,K<j?j===5?z:I:B)}P.instanceColor&&(P.instanceColor.needsUpdate=!0)}return{group:t,animate:q}}function Xf(i,e,t){let n=new At,s=yy(i,e,t),r=new me({color:16777215,roughness:.72}),o=_f(i),a=Bs(o.length),c=o.map((A,E)=>o[a[E]]),l=new Cn(new We(.36,.14,1.7),r,c.length),h=new Pt,u=bf(e).map(A=>new Be(A));for(let A=0;A<c.length;A+=1){let E=c[A];h.position.set(E.x,.075,E.z),h.rotation.set(0,E.ry,0),h.scale.set(1,1,1),h.updateMatrix(),l.setMatrixAt(A,h.matrix),l.setColorAt(A,u[E.color])}l.instanceMatrix.needsUpdate=!0,l.instanceColor&&(l.instanceColor.needsUpdate=!0),l.receiveShadow=!0,l.computeBoundingSphere(),n.add(l);let f=Ty(),p=wy(i);f.addGroup(p,"line",null);let g=Sy(i,e,s.tex,s.mat);g.position.set(i.finish.x,0,i.finish.z),g.rotation.y=i.finish.heading,f.addGroup(g,"gate",null),Mf(i).forEach(function(A,E){let T=Ey(A,e,s.tex,s.mat);T.position.set(A.x,0,A.z),T.rotation.y=A.ry,f.addGroup(T,"sign",E)}),hl(i).forEach(function(A,E){let T=Ay(A,e);T.position.set(A.x,0,A.z),T.rotation.y=A.ry,f.addGroup(T,"stand",E)}),yf(i).forEach(function(A,E){let T=My(A,i,e);T.position.set(A.x,0,A.z),T.rotation.y=A.ry,A.scale&&A.scale!==1&&T.scale.setScalar(A.scale),f.addGroup(T,"landmark",E)});let x=Cy(i,e);n.add(x.group),n.userData.animate=x.animate;let m=f.build(n),d=m.filter(function(A){return A.category==="landmark"}),_=m.filter(function(A){return A.category==="sign"}),y=m.filter(function(A){return A.category==="stand"});function b(A){for(let E=0;E<d.length;E+=1){let T=d[E];yl(T.mesh,T.chunks,A.landmarkCount)}for(let E=0;E<_.length;E+=1){let T=_[E];yl(T.mesh,T.chunks,A.signCount)}for(let E=0;E<y.length;E+=1){let T=y[E];yl(T.mesh,T.chunks,A.standCount)}l.count=Math.max(0,Math.min(c.length,Math.ceil(c.length*A.kerbKeep))),x.group.visible=A.standCount>0}return{group:n,kerbMesh:l,landmarks:d.map(function(A){return A.mesh}),signs:_.map(function(A){return A.mesh}),stands:y.map(function(A){return A.mesh}),applyProfile:b}}var Yf=900,Ry=Math.PI*2;function Py(i,e){return{x:Math.sin(e)*i,z:Math.cos(e)*i}}function Xi(i,e){let t=document.createElement("canvas");return t.width=i,t.height=e,t}var Xs={},qf=null,ua=null,fa=null;function Sl(i){return i&&(i.userData=i.userData||{},i.userData.shared=!0),i}function Nr(i,e,t){if(i!==qf){for(let n of Object.keys(Xs)){let s=Xs[n];s&&typeof s.dispose=="function"&&s.dispose(),delete Xs[n]}qf=i}return Xs[e]||(Xs[e]=Sl(t())),Xs[e]}function Ys(i,e){let t=String(i||"#ffffff").replace("#",""),n=t.length===3?t.split("").map(r=>r+r).join(""):t,s=parseInt(n,16);return Number.isFinite(s)?"rgba("+(s>>16&255)+","+(s>>8&255)+","+(s&255)+","+e+")":"rgba(255,255,255,"+e+")"}function Mi(i){let e=i>>>0;return function(){return e=e*1664525+1013904223>>>0,e/4294967296}}function _l(i,e,t,n){if(e.stars)for(let s=0;s<e.stars;s+=1){let r=s*73%97/97*t,o=s*41%53/53*n*.55,a=.35+s*17%10/15;i.fillStyle="rgba(244,247,251,"+a.toFixed(2)+")",i.fillRect(r,o,2,2)}}function da(i,e,t,n,s,r){if(!e.sunGlow)return;let o=i.createRadialGradient(s,r,2,s,r,92);o.addColorStop(0,Ys(e.sunGlow,.95)),o.addColorStop(.3,Ys(e.sunGlow,.5)),o.addColorStop(1,Ys(e.sunGlow,0)),i.fillStyle=o,i.fillRect(0,0,t,n)}function Iy(i,e,t){let n=e||ta(i),s=i.mood||i.props||"night",r=t!=null&&t<1,o=r?Object.assign({},n,{stars:Math.round(n.stars*.5)}):n,a=512,c=256,l=Xi(r?256:512,r?128:256),h=l.getContext("2d");r&&h.scale(.5,.5);let u=h.createLinearGradient(0,c,0,0);u.addColorStop(0,i.fog),u.addColorStop(.28,i.sky),u.addColorStop(1,i.skyTop),h.fillStyle=u,h.fillRect(0,0,a,c);let f=h.createLinearGradient(0,c,0,c*.42);if(f.addColorStop(0,Ys(n.skyGlow,.85)),f.addColorStop(.3,Ys(n.skyGlow,.26)),f.addColorStop(1,Ys(n.skyGlow,0)),h.fillStyle=f,h.fillRect(0,c*.42,a,c*.58),s==="night"){_l(h,o,a,c),h.fillStyle="rgba(220,232,255,0.85)",h.beginPath(),h.arc(392,58,16,0,Math.PI*2),h.fill(),h.fillStyle="rgba(10,14,26,0.55)",h.beginPath(),h.arc(401,52,14,0,Math.PI*2),h.fill();let g=h.createRadialGradient(116,178,6,116,178,158);g.addColorStop(0,"rgba(255,176,112,0.46)"),g.addColorStop(.34,"rgba(255,132,82,0.20)"),g.addColorStop(1,"rgba(255,100,60,0)"),h.fillStyle=g,h.fillRect(0,0,a,c),h.fillStyle="rgba(255,196,142,0.88)",h.beginPath(),h.arc(116,178,19,0,Math.PI*2),h.fill(),h.fillStyle="rgba(255,160,110,0.11)",h.fillRect(0,172,a,46),h.fillStyle="rgba(120,150,230,0.08)",h.fillRect(0,128,a,34)}else if(s==="sunset"||s==="dusk"){_l(h,o,a,c);let g=s==="sunset"?360:120,x=172,m=h.createRadialGradient(g,x,8,g,x,150);m.addColorStop(0,"rgba(255,235,180,0.85)"),m.addColorStop(.35,"rgba(255,170,90,0.35)"),m.addColorStop(1,"rgba(255,120,60,0)"),h.fillStyle=m,h.fillRect(0,0,512,256),h.fillStyle="rgba(255,240,205,0.95)",h.beginPath(),h.arc(g,x,23,0,Math.PI*2),h.fill(),h.fillStyle="rgba(255,214,160,0.14)",h.fillRect(0,150,a,62),h.fillStyle="rgba(255,255,255,0.09)";for(let d=0;d<6;d+=1)h.fillRect(0,118+d*14,512,5)}else if(s==="rain"){_l(h,o,a,c);let g=Mi(23);for(let m=0;m<28;m+=1){let d=g()*512,_=20+g()*120,y=60+g()*130;h.fillStyle="rgba(90,120,140,0.16)",h.beginPath(),h.ellipse(d,_,y,14+g()*12,0,0,Math.PI*2),h.fill()}let x=h.createRadialGradient(330,170,8,330,170,128);x.addColorStop(0,"rgba(255,236,208,0.28)"),x.addColorStop(.4,"rgba(255,220,188,0.10)"),x.addColorStop(1,"rgba(255,220,188,0)"),h.fillStyle=x,h.fillRect(0,40,a,150),h.fillStyle="rgba(160,210,235,0.10)",h.fillRect(0,168,512,48)}else if(s==="snow"){let g=Mi(41);for(let x=0;x<24;x+=1){let m=g()*512,d=30+g()*115;h.fillStyle="rgba(255,255,255,0.28)",h.beginPath(),h.ellipse(m,d,50+g()*90,12+g()*10,0,0,Math.PI*2),h.fill()}h.fillStyle="rgba(255,255,255,0.35)",h.fillRect(0,0,512,4),da(h,n,a,c,a*.68,c*.7),h.fillStyle="rgba(255,248,232,0.88)",h.beginPath(),h.arc(a*.68,c*.7,19,0,Math.PI*2),h.fill(),h.fillStyle="rgba(255,244,224,0.10)",h.fillRect(0,162,a,36)}else if(s==="morning"){da(h,n,a,c,138,176);let g=h.createRadialGradient(138,176,8,138,176,140);g.addColorStop(0,"rgba(255,236,192,0.9)"),g.addColorStop(.32,"rgba(255,190,110,0.36)"),g.addColorStop(1,"rgba(255,150,80,0)"),h.fillStyle=g,h.fillRect(0,0,512,256),h.fillStyle="rgba(255,244,214,0.95)",h.beginPath(),h.arc(138,176,24,0,Math.PI*2),h.fill();let x=Mi(67);for(let m=0;m<9;m+=1){let d=x()*512,_=36+x()*92;h.fillStyle="rgba(255,246,226,0.24)",h.beginPath(),h.ellipse(d,_,52+x()*74,7+x()*7,0,0,Math.PI*2),h.fill()}h.fillStyle="rgba(255,225,180,0.10)",h.fillRect(0,150,512,42)}else if(s==="dawn"){da(h,n,a,c,380,178);let g=h.createRadialGradient(380,178,8,380,178,156);g.addColorStop(0,"rgba(255,232,206,0.92)"),g.addColorStop(.32,"rgba(255,166,140,0.38)"),g.addColorStop(1,"rgba(255,120,130,0)"),h.fillStyle=g,h.fillRect(0,0,512,256),h.fillStyle="rgba(255,240,220,0.96)",h.beginPath(),h.arc(380,178,26,0,Math.PI*2),h.fill(),h.fillStyle="rgba(255,190,180,0.12)";for(let m=0;m<7;m+=1)h.fillRect(0,128+m*16,512,5);let x=Mi(71);for(let m=0;m<12;m+=1){let d=x()*512,_=34+x()*78;h.fillStyle="rgba(255,228,222,0.22)",h.beginPath(),h.ellipse(d,_,58+x()*86,8+x()*8,0,0,Math.PI*2),h.fill()}}else if(s==="canyon"){da(h,n,a,c,388,166);let g=h.createRadialGradient(388,166,8,388,166,160);g.addColorStop(0,"rgba(255,244,206,0.95)"),g.addColorStop(.32,"rgba(255,188,110,0.4)"),g.addColorStop(1,"rgba(255,140,80,0)"),h.fillStyle=g,h.fillRect(0,0,a,c),h.fillStyle="rgba(255,246,218,0.96)",h.beginPath(),h.arc(388,166,23,0,Math.PI*2),h.fill(),h.fillStyle="rgba(255,206,150,0.18)";for(let m=0;m<6;m+=1)h.fillRect(0,138+m*13,512,4+m%2);let x=Mi(83);for(let m=0;m<7;m+=1){let d=x()*512,_=44+x()*62;h.fillStyle="rgba(255,226,198,0.26)",h.beginPath(),h.ellipse(d,_,34+x()*48,5+x()*5,0,0,Math.PI*2),h.fill()}}else if(s==="quarry"){let g=Mi(97);for(let m=0;m<30;m+=1){let d=g()*512,_=22+g()*108;h.fillStyle="rgba(210,212,206,0.2)",h.beginPath(),h.ellipse(d,_,62+g()*120,15+g()*14,0,0,Math.PI*2),h.fill()}let x=h.createRadialGradient(150,180,6,150,180,150);x.addColorStop(0,"rgba(248,246,232,0.5)"),x.addColorStop(.4,"rgba(220,222,212,0.16)"),x.addColorStop(1,"rgba(200,204,196,0)"),h.fillStyle=x,h.fillRect(0,0,512,256),h.fillStyle="rgba(244,242,228,0.7)",h.beginPath(),h.arc(150,180,16,0,Math.PI*2),h.fill(),h.fillStyle="rgba(160,164,156,0.16)",h.fillRect(0,172,512,52)}else{let m=h.createRadialGradient(356,176,6,356,176,146);m.addColorStop(0,"rgba(255,244,214,0.75)"),m.addColorStop(.34,"rgba(255,216,164,0.28)"),m.addColorStop(1,"rgba(255,200,140,0)"),h.fillStyle=m,h.fillRect(0,0,a,c),h.fillStyle="rgba(255,247,228,0.92)",h.beginPath(),h.arc(356,176,20,0,Math.PI*2),h.fill(),h.fillStyle="rgba(255,236,204,0.11)",h.fillRect(0,156,a,46);let d=Mi(59);for(let _=0;_<12;_+=1){let y=d()*512,b=40+d()*90;h.fillStyle="rgba(255,255,255,0.22)",h.beginPath(),h.ellipse(y,b,46+d()*70,7+d()*6,0,0,Math.PI*2),h.fill()}}let p=new qt(l);return p.colorSpace=ht,p}function Zf(i,e,t){return Nr(i,t!=null&&t<1?"skyLow":"sky",function(){return Iy(i,e,t)})}function Ly(i){let e=Xi(512,512),t=e.getContext("2d");if(t.fillStyle=i.ground,t.fillRect(0,0,512,512),i.props==="coast"){t.strokeStyle="rgba(255,255,255,0.09)",t.lineWidth=2;for(let s=0;s<26;s+=1){let r=s*22+6;t.beginPath();for(let o=0;o<=512;o+=32){let a=r+Math.sin((o+s*37)*.026)*4;o===0?t.moveTo(o,a):t.lineTo(o,a)}t.stroke()}}else if(i.props==="mountain")for(let s=0;s<1800;s+=1){let r=Math.random()*512,o=Math.random()*512;t.fillStyle=Math.random()>.4?"rgba(255,255,255,0.65)":"rgba(120,145,165,0.22)",t.fillRect(r,o,2+Math.random()*4,2+Math.random()*3)}else if(i.props==="dock"){t.strokeStyle="rgba(0,0,0,0.16)",t.lineWidth=3;for(let s=0;s<=512;s+=128)t.beginPath(),t.moveTo(s,0),t.lineTo(s,512),t.stroke(),t.beginPath(),t.moveTo(0,s),t.lineTo(512,s),t.stroke();for(let s=0;s<1200;s+=1)t.fillStyle=Math.random()>.5?"rgba(255,255,255,0.04)":"rgba(0,0,0,0.08)",t.fillRect(Math.random()*512,Math.random()*512,2+Math.random()*5,2+Math.random()*2)}else if(i.props==="desert"){t.strokeStyle="rgba(255,224,170,0.16)",t.lineWidth=3;for(let s=0;s<18;s+=1){let r=s*30+8;t.beginPath();for(let o=0;o<=512;o+=32){let a=r+Math.sin((o+s*41)*.022)*7;o===0?t.moveTo(o,a):t.lineTo(o,a)}t.stroke()}for(let s=0;s<900;s+=1)t.fillStyle=Math.random()>.5?"rgba(255,210,150,0.1)":"rgba(90,45,20,0.1)",t.fillRect(Math.random()*512,Math.random()*512,2+Math.random()*5,2+Math.random()*3)}else if(i.props==="harbor"){t.strokeStyle="rgba(200,230,240,0.07)",t.lineWidth=2;for(let s=0;s<=512;s+=128)t.beginPath(),t.moveTo(s,0),t.lineTo(s,512),t.stroke(),t.beginPath(),t.moveTo(0,s),t.lineTo(512,s),t.stroke();for(let s=0;s<26;s+=1){let r=Math.random()*512,o=Math.random()*512,a=10+Math.random()*34;t.fillStyle="rgba(8,27,40,0.38)",t.beginPath(),t.ellipse(r,o,a*1.8,a*.7,0,0,Math.PI*2),t.fill(),t.fillStyle="rgba(160,220,255,0.06)",t.beginPath(),t.ellipse(r-a*.3,o-a*.15,a*.9,a*.22,0,0,Math.PI*2),t.fill()}}else if(i.props==="snow"){for(let s=0;s<18;s+=1){let r=s*30+12;t.strokeStyle="rgba(160,190,215,0.16)",t.lineWidth=4,t.beginPath();for(let o=0;o<=512;o+=32){let a=r+Math.sin((o+s*29)*.018)*9;o===0?t.moveTo(o,a):t.lineTo(o,a)}t.stroke()}for(let s=0;s<1300;s+=1)t.fillStyle=Math.random()>.4?"rgba(255,255,255,0.8)":"rgba(150,180,205,0.2)",t.fillRect(Math.random()*512,Math.random()*512,2+Math.random()*4,2+Math.random()*3)}else if(i.props==="motorway"){t.strokeStyle="rgba(255,255,255,0.04)",t.lineWidth=2;for(let s=0;s<=512;s+=128)t.beginPath(),t.moveTo(s,0),t.lineTo(s,512),t.stroke(),t.beginPath(),t.moveTo(0,s),t.lineTo(512,s),t.stroke();for(let s=0;s<1800;s+=1)t.fillStyle=Math.random()>.5?"rgba(255,255,255,0.03)":"rgba(0,0,0,0.1)",t.fillRect(Math.random()*512,Math.random()*512,2+Math.random()*5,2+Math.random()*2)}else if(i.props==="oldtown"){t.strokeStyle="rgba(40,28,18,0.24)",t.lineWidth=2;for(let s=0;s<=512;s+=64)t.beginPath(),t.moveTo(s,0),t.lineTo(s,512),t.stroke(),t.beginPath(),t.moveTo(0,s),t.lineTo(512,s),t.stroke();for(let s=0;s<900;s+=1)t.fillStyle=Math.random()>.5?"rgba(255,228,180,0.08)":"rgba(50,35,22,0.1)",t.fillRect(Math.random()*512,Math.random()*512,3+Math.random()*5,2+Math.random()*3)}else if(i.props==="canyon"){for(let s=0;s<16;s+=1){let r=s*34;t.fillStyle=s%2===0?"rgba(255,198,130,0.16)":"rgba(120,52,28,0.18)",t.fillRect(0,r,512,16+s%3*5)}t.strokeStyle="rgba(70,30,16,0.22)",t.lineWidth=2;for(let s=0;s<24;s+=1){let r=s*97%512,o=s*61%512;t.beginPath(),t.moveTo(r,o),t.lineTo(r+40+s%5*18,o+18+s%4*12),t.lineTo(r+78+s%3*16,o+66+s%5*8),t.stroke()}for(let s=0;s<1300;s+=1)t.fillStyle=Math.random()>.5?"rgba(255,214,160,0.12)":"rgba(80,34,18,0.12)",t.fillRect(Math.random()*512,Math.random()*512,2+Math.random()*4,2+Math.random()*3)}else if(i.props==="quarry"){t.strokeStyle="rgba(48,46,42,0.16)",t.lineWidth=2;for(let s=0;s<=512;s+=128)t.beginPath(),t.moveTo(s,0),t.lineTo(s,512),t.stroke(),t.beginPath(),t.moveTo(0,s),t.lineTo(512,s),t.stroke();t.fillStyle="rgba(40,38,34,0.1)";for(let s=0;s<14;s+=1)t.fillRect(s*83%480,s*57%480,36+s%4*14,26+s%3*10);for(let s=0;s<1600;s+=1)t.fillStyle=Math.random()>.5?"rgba(240,238,226,0.14)":"rgba(50,48,44,0.14)",t.fillRect(Math.random()*512,Math.random()*512,2+Math.random()*5,2+Math.random()*3)}else if(i.props==="valley"){for(let s=0;s<12;s+=1){let r=s%4*128+s%2*20,o=Math.floor(s/4)*170+20;t.fillStyle=s%2===0?"rgba(120,170,84,0.20)":"rgba(58,105,52,0.22)",t.fillRect(r,o,170,120)}t.strokeStyle="rgba(30,66,32,0.16)",t.lineWidth=2;for(let s=0;s<22;s+=1){let r=s*24+8;t.beginPath();for(let o=0;o<=512;o+=32){let a=r+Math.sin((o+s*31)*.024)*4;o===0?t.moveTo(o,a):t.lineTo(o,a)}t.stroke()}for(let s=0;s<1300;s+=1)t.fillStyle=Math.random()>.5?"rgba(220,244,170,0.12)":"rgba(30,70,30,0.12)",t.fillRect(Math.random()*512,Math.random()*512,2+Math.random()*4,2+Math.random()*3)}else{t.strokeStyle="rgba(255,255,255,0.05)",t.lineWidth=2;for(let s=0;s<=512;s+=64)t.beginPath(),t.moveTo(s,0),t.lineTo(s,512),t.stroke(),t.beginPath(),t.moveTo(0,s),t.lineTo(512,s),t.stroke();for(let s=0;s<2200;s+=1)t.fillStyle=Math.random()>.5?"rgba(255,255,255,0.025)":"rgba(0,0,0,0.07)",t.fillRect(Math.random()*512,Math.random()*512,2+Math.random()*5,2+Math.random()*2)}let n=new qt(e);return n.colorSpace=ht,n.wrapS=n.wrapT=xi,n.repeat.set(9,9),n.anisotropy=4,n}function Dy(i){return Nr(i,"ground",function(){return Ly(i)})}function Ny(i,e){let s=Xi(256,512),r=s.getContext("2d"),o=Mi(101),a=e||sa({theme:i});r.fillStyle=i.road,r.fillRect(0,0,256,512),r.fillStyle="rgba(0,0,0,0.11)",r.fillRect(256*.22,0,256*.12,512),r.fillRect(256*.66,0,256*.12,512),r.fillStyle="rgba(255,255,255,0.05)",r.fillRect(256*.234,0,256*.086,512),r.fillRect(256*.68,0,256*.086,512),r.fillStyle="rgba(0,0,0,0.16)",r.fillRect(256*.1875,0,256*.039,512),r.fillRect(256*.766,0,256*.039,512);let c=r.createLinearGradient(0,0,256,0);c.addColorStop(0,"rgba(255,255,255,0)"),c.addColorStop(.35,"rgba(255,255,255,0.08)"),c.addColorStop(.5,"rgba(255,255,255,0.02)"),c.addColorStop(.68,"rgba(255,255,255,0.09)"),c.addColorStop(1,"rgba(255,255,255,0)"),r.fillStyle=c,r.fillRect(0,0,256,512);for(let f=0;f<12;f+=1){let p=f/12*512;r.fillStyle="rgba(255,255,255,0.05)",r.fillRect(256*.0625,p,256*.875,2)}let l=a==="wet"?700:1500;for(let f=0;f<l;f+=1)r.fillStyle=o()>.5?"rgba(255,255,255,0.045)":"rgba(0,0,0,0.09)",r.fillRect(o()*256,o()*512,1+o()*5,1+o()*3);if(a==="concrete"){r.fillStyle="rgba(0,0,0,0.28)";for(let f=0;f<512;f+=128)r.fillRect(0,f,256,4);r.fillStyle="rgba(0,0,0,0.16)",r.fillRect(256/2-2,0,4,512),r.fillStyle="rgba(255,255,255,0.05)",r.fillRect(0,6,256,2);for(let f=0;f<12;f+=1)r.fillStyle="rgba(0,0,0,0.10)",r.fillRect(o()*256,o()*512,18+o()*30,14+o()*26)}else if(a==="asphalt"){r.strokeStyle="rgba(0,0,0,0.22)",r.lineWidth=3;for(let f=0;f<3;f+=1){let p=30+f*78;r.beginPath(),r.moveTo(p,0);for(let g=0;g<=512;g+=64)r.lineTo(p+Math.sin((g+f*40)*.02)*5,g);r.stroke()}for(let f=0;f<10;f+=1)r.fillStyle="rgba(255,255,255,0.035)",r.fillRect(o()*256,o()*512,20+o()*34,16+o()*24)}else if(a==="wet"){for(let f=0;f<22;f+=1){let p=14+o()*228,g=o()*512;r.fillStyle="rgba(190,232,255,0.13)",r.beginPath(),r.ellipse(p,g,5+o()*18,12+o()*48,0,0,Math.PI*2),r.fill(),r.fillStyle="rgba(225,245,255,0.07)",r.beginPath(),r.ellipse(p-3,g-6,3+o()*7,5+o()*14,0,0,Math.PI*2),r.fill()}r.fillStyle="rgba(200,238,255,0.18)",r.fillRect(256*.1,0,12,512),r.fillRect(256*.87,0,14,512)}else if(a==="sand"){r.fillStyle="rgba(205,140,85,0.26)",r.fillRect(0,0,22,512),r.fillRect(234,0,22,512),r.fillStyle="rgba(236,190,130,0.16)";for(let f=0;f<16;f+=1){let p=o()*256;r.beginPath(),r.ellipse(p,o()*512,10+o()*26,4+o()*8,.3,0,Math.PI*2),r.fill()}r.strokeStyle="rgba(255,220,170,0.16)",r.lineWidth=2;for(let f=0;f<9;f+=1){let p=f*60+14;r.beginPath();for(let g=0;g<=256;g+=32){let x=p+Math.sin((g+f*29)*.03)*7;g===0?r.moveTo(g,x):r.lineTo(g,x)}r.stroke()}}else if(a==="snow"){let f=r.createLinearGradient(0,0,70,0);f.addColorStop(0,"rgba(244,251,255,0.92)"),f.addColorStop(.45,"rgba(228,242,250,0.55)"),f.addColorStop(1,"rgba(228,242,250,0)"),r.fillStyle=f,r.fillRect(0,0,70,512);let p=r.createLinearGradient(256,0,186,0);p.addColorStop(0,"rgba(244,251,255,0.92)"),p.addColorStop(.45,"rgba(228,242,250,0.55)"),p.addColorStop(1,"rgba(228,242,250,0)"),r.fillStyle=p,r.fillRect(186,0,70,512),r.fillStyle="rgba(232,244,250,0.22)",r.fillRect(256*.26,0,14,512),r.fillRect(256*.64,0,14,512);for(let g=0;g<120;g+=1)r.fillStyle="rgba(255,255,255,0.5)",r.fillRect(o()*256,o()*512,2+o()*5,1+o()*3)}r.fillStyle=i.roadLine,r.fillRect(8,0,9,512),r.fillRect(239,0,9,512);let h=0;for(r.fillStyle="rgba(0,0,0,0.16)";h<512;){let f=o()*12+4;r.fillRect(8,h,9,f),r.fillRect(239,h+20,9,f),h+=92}r.fillStyle=i.centerLine,i.props==="motorway"?(r.fillRect(256/2-7,0,4,512),r.fillRect(256/2+3,0,4,512)):(r.fillRect(256/2-5,0,10,220),r.fillRect(256/2-5,256,10,220));let u=new qt(s);return u.colorSpace=ht,u.wrapS=on,u.wrapT=xi,u.anisotropy=8,u}function ky(i,e){return Nr(i,"road",function(){return Ny(i,e)})}function Uy(i,e){let t=Xi(32,64),n=t.getContext("2d");n.fillStyle="#f2f5f8",n.fillRect(0,0,32,64),n.fillStyle=e&&e.accent||i.accent,n.fillRect(0,0,32,32),n.fillStyle="rgba(0,0,0,0.3)",n.fillRect(0,31,32,2),n.fillRect(0,63,32,1),n.fillStyle="rgba(0,0,0,0.12)",n.fillRect(0,0,3,64);for(let r=0;r<60;r+=1)n.fillStyle=Math.random()>.5?"rgba(0,0,0,0.12)":"rgba(255,255,255,0.1)",n.fillRect(Math.random()*32,Math.random()*64,2,2);let s=new qt(t);return s.colorSpace=ht,s.wrapS=on,s.wrapT=xi,s.anisotropy=8,s}function Fy(i,e){return Nr(i,"kerb",function(){return Uy(i,e)})}function Kf(){if(fa)return fa;let i=Xi(128,256),e=i.getContext("2d");e.clearRect(0,0,128,256);let t=[[26,18,.34],[64,26,.18],[102,16,.28]];for(let s=0;s<t.length;s+=1){let[r,o,a]=t[s],c=e.createLinearGradient(r-o,0,r+o,0);c.addColorStop(0,"rgba(255,255,255,0)"),c.addColorStop(.5,"rgba(255,255,255,"+a+")"),c.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=c,e.fillRect(r-o,0,o*2,256)}for(let s=0;s<40;s+=1){let r=Math.random()*256;e.fillStyle="rgba(255,255,255,0.06)",e.fillRect(Math.random()*90,r,16+Math.random()*30,2+Math.random()*4)}let n=new qt(i);return n.colorSpace=ht,n.wrapS=on,n.wrapT=xi,fa=Sl(n),fa}function Oy(i){let e=Xi(64,128),t=e.getContext("2d");t.fillStyle="#05070c",t.fillRect(0,0,64,128);for(let s=0;s<16;s+=1)for(let r=0;r<8;r+=1)Math.random()<.42||(t.globalAlpha=.45+Math.random()*.55,t.fillStyle=i.windowColor,t.fillRect(r*8+2,s*8+2,4,4));t.globalAlpha=1;let n=new qt(e);return n.colorSpace=ht,n}function wl(i){return Nr(i,"window",function(){return Oy(i)})}function qs(){if(ua)return ua;let i=Xi(256,256),e=i.getContext("2d"),t=e.createRadialGradient(128,128,8,128,128,126);t.addColorStop(0,"rgba(255,255,255,0.55)"),t.addColorStop(.5,"rgba(255,255,255,0.16)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,256,256);let n=new qt(i);return n.colorSpace=ht,ua=Sl(n),ua}function Lr(i,e,t,n,s){let r=i.length,o=new Float32Array(r*2*3),a=new Float32Array(r*2*2),c=[],l=s||0;for(let u=0;u<r;u+=1){let f=i[u],p=f.tz,g=-f.tx;o[u*6]=f.x+p*(l+e),o[u*6+1]=t,o[u*6+2]=f.z+g*(l+e),o[u*6+3]=f.x+p*(l-e),o[u*6+4]=t,o[u*6+5]=f.z+g*(l-e);let x=f.s/n;a[u*4]=0,a[u*4+1]=x,a[u*4+2]=1,a[u*4+3]=x}for(let u=0;u<r;u+=1){let f=(u+1)%r,p=u*2,g=u*2+1,x=f*2,m=f*2+1;c.push(p,g,x,g,m,x)}let h=new pt;return h.setAttribute("position",new it(o,3)),h.setAttribute("uv",new it(a,2)),h.setIndex(c),h.computeVertexNormals(),h}function Et(i,e,t){let n=i.tz,s=-i.tx;return{x:i.x+n*e*t,z:i.z+s*e*t,ry:i.heading}}function Yi(i,e){let t=e.x-i.bounds.cx,n=e.z-i.bounds.cz,s=Math.hypot(t,n)||1;return t/=s,n/=s,{x:t,z:n}}var Dr=null,pa=null,vl=null,bl=4;function zy(i,e){let t=i.map(function(s,r){return r});if(!e||i.length<8)return[t];let n=[];for(let s=0;s<bl;s+=1)n.push([]);for(let s=0;s<i.length;s+=1){let r=i[s],o=Math.atan2(r.z-e.cz,r.x-e.cx),a=Math.floor((o/Ry+.5)*bl)%bl;n[a].push(s)}return n.filter(function(s){return s.length>0})}function Ee(i,e,t,n,s,r){return n.length?$f(i,e,t,n,null,n.map(function(){return null}),s,r):null}function Ml(i,e,t,n,s,r,o){return n.length?$f(i,e,t,n,s,s,r,o):null}function $f(i,e,t,n,s,r,o,a){let c=zy(n,vl),l=null;for(let h=0;h<c.length;h+=1){let u=c[h],f=a&&Dr?Bs(u.length):u.map(function(m,d){return d}),p=f.map(function(m){return n[u[m]]}),g=new Cn(e,t,p.length),x=new Pt;for(let m=0;m<p.length;m+=1){let d=p[m];x.position.set(d.x,d.y||0,d.z),x.rotation.set(d.rx||0,d.ry||0,d.rz||0);let _=d.scale||1;x.scale.set(d.sx||_,d.sy||_,d.sz||_),x.updateMatrix(),g.setMatrixAt(m,x.matrix);let y=r[u[f[m]]];y&&g.setColorAt(m,y)}g.instanceMatrix.needsUpdate=!0,g.instanceColor&&(g.instanceColor.needsUpdate=!0),g.computeBoundingSphere(),g.castShadow=!!o,g.receiveShadow=!0,i.add(g),pa&&pa.push(g),a&&Dr&&Dr.push({mesh:g,total:p.length,key:a}),l||(l=g)}return l}function qi(i,e,t,n,s){if(!e.length)return null;let r=new Float32Array(e.length*3);for(let l=0;l<e.length;l+=1)r[l*3]=e[l].x,r[l*3+1]=e[l].y,r[l*3+2]=e[l].z;let o=new pt;o.setAttribute("position",new it(r,3));let a=new Ns({map:qs(),color:t,size:n||3.4,transparent:!0,opacity:s??.75,blending:Ut,depthWrite:!1,sizeAttenuation:!0}),c=new br(o,a);return o.computeBoundingSphere(),c.userData.lux=!0,i.add(c),c}function By(i,e,t,n){if(!n||!n.neon)return;let s=e.width/2,r=e.samples,o=r.length,a=Math.max(8,Math.round(e.length/22)),c=[],l=[];for(let g=0;g<a;g+=1){let x=r[Math.floor(g/a*o)],m=g%2===0?-1:1,d=Et(x,m,s+1.25),_={x:d.x,y:2.8+g%3*.8,z:d.z,ry:d.ry};(g%2===0?c:l).push(_)}let h=new We(.12,.32,2.4),u=new me({color:t.accent,emissive:t.accent,emissiveIntensity:2.2,roughness:.4}),f=new me({color:n.secondary,emissive:n.secondary,emissiveIntensity:2.4,roughness:.4}),p=i.children.length;Ee(i,h,u,c,!1),Ee(i,h,f,l,!1);for(let g=p;g<i.children.length;g+=1)i.children[g].userData.lux=!0;qi(i,c.concat(l),n.secondary,2.4,.38)}function Gy(i,e,t){let n=new At,s=i.width/2,r=!!e.wet||sa(i)==="wet",o=sa(i),a=t||ta(e),c=new Xe(Lr(i.samples,s+2.4,.012,10),new me({color:e.shoulder,roughness:r?.38:.98,metalness:r?.3:.02,side:kt,map:null}));c.receiveShadow=!0,n.add(c);let l=new Xe(Lr(i.samples,s,.03,5.5),new me({map:ky(e,o),roughness:e.roadRoughness!=null?e.roadRoughness:.58,metalness:e.roadMetalness!=null?e.roadMetalness:.22,envMapIntensity:r?1.6:1.2,side:kt}));l.receiveShadow=!0,n.add(l);let h=new me({map:Fy(e,a),roughness:.5,metalness:.05,side:kt});for(let u=-1;u<=1;u+=2){let f=new Xe(Lr(i.samples,.28,.046,1.8,u*(s-.3)),h);n.add(f)}if(r){let u=new Xe(Lr(i.samples,s*.96,.04,8),new ut({map:Kf(),color:e.skyTop||"#1b3040",transparent:!0,opacity:.3,blending:Ut,depthWrite:!1}));u.userData.lux=!0,n.add(u);let f=new ut({map:qs(),color:e.lightColor||"#bfe8ff",transparent:!0,opacity:.26,blending:Ut,depthWrite:!1,side:kt}),p=new Ft(1,1);p.rotateX(-Math.PI/2);let g=i.samples.length,x=[];for(let d=0;d<14;d+=1){let _=i.samples[Math.floor(d/14*g)],y=_.tz,b=-_.tx,E=(d%2===0?1:-1)*(s*.35+d*7%3*.8);x.push({x:_.x+y*E,y:.052,z:_.z+b*E,ry:_.heading,sx:2.4+d%3,sz:5+d%4})}let m=n.children.length;Ee(n,p,f,x,!1,"keep");for(let d=m;d<n.children.length;d+=1)n.children[d].userData.lux=!0}else{let u=new Xe(Lr(i.samples,s*.92,.041,7),new ut({map:Kf(),color:a.skyGlow,transparent:!0,opacity:a.drySheen,blending:Ut,depthWrite:!1}));u.userData.lux=!0,n.add(u)}return n}function dn(i,e,t){let n=i.samples,s=n.length,r=Math.max(12,Math.round(i.length/e)),o=[],a=[];for(let c=-1;c<=1;c+=2)for(let l=0;l<r;l+=1){let h=n[Math.floor(l/r*s)],u=Et(h,c,t);(c<0?o:a).push(Object.assign(u,{k:l}))}return{left:o,right:a,count:r}}function Hy(i,e,t){let n=i.width/2,s=dn(i,11,n+.9),r=[],o=[];s.left.concat(s.right).forEach(M=>{M.k%4===0?o.push({x:M.x,y:.4,z:M.z,ry:M.ry}):r.push({x:M.x,y:.4,z:M.z,ry:M.ry})});let a=new We(.55,.8,3.2);Ee(t,a,new me({color:3422786,roughness:.9}),r,!0,"keep"),Ee(t,a,new me({color:e.accent,roughness:.5,emissive:e.accent,emissiveIntensity:.25}),o,!0,"keep");let c=new We(.22,7.2,.22),l=new We(1.5,.26,.6),h=new me({color:2764598,roughness:.8}),u=new me({color:e.windowColor,emissive:e.windowColor,emissiveIntensity:2.4}),f=new Ft(1,1);f.rotateX(-Math.PI/2);let p=new ut({map:qs(),color:e.windowColor,transparent:!0,opacity:.24,blending:Ut,depthWrite:!1}),g=Math.max(6,Math.round(i.length/42)),x=[],m=[],d=[];for(let M=0;M<g;M+=1){let L=M%2===0?-1:1,k=i.samples[Math.floor(M/g*i.samples.length)],ee=Et(k,L,n+2.3);x.push({x:ee.x,y:3.6,z:ee.z,ry:ee.ry}),m.push({x:ee.x,y:7.35,z:ee.z,ry:ee.ry}),d.push({x:ee.x,y:.05,z:ee.z,ry:0,scale:15})}Ee(t,c,h,x,!1,"lampKeep"),Ee(t,l,u,m,!1,"lampKeep"),Ee(t,f,p,d,!1,"lampKeep"),qi(t,m.map(M=>({x:M.x,y:M.y-.2,z:M.z})),e.windowColor,3.4,.6);let _=wl(e),y=new me({color:790551,roughness:.95}),b=e.buildingColors||["#131a2a","#1a1f2e","#0f1622"],A=b.map(M=>new me({color:M,roughness:.85,emissive:16777215,emissiveMap:_,emissiveIntensity:1.25})),E=b.map(()=>[]),T=[],P=Math.max(14,Math.round(i.length/17));for(let M=0;M<P;M+=1){let L=i.samples[Math.floor(M/P*i.samples.length)],k=Yi(i,L),ee=n+14+M*7%12,I=8+M*5%6,z=8+M*3%5,B=10+M*13%19,Z=L.x+k.x*ee,q=L.z+k.z*ee,F=L.heading+(M%3-1)*.14;E[M%b.length].push({x:Z,y:B/2,z:q,ry:F,sx:I,sy:B,sz:z}),T.push({x:Z,y:B+.16,z:q,ry:F,sx:I+.5,sy:.32,sz:z+.5})}let v=new We(1,1,1);for(let M=0;M<E.length;M+=1)Ee(t,v,A[M],E[M],!1,"keep");Ee(t,v,y,T,!1,"keep")}function Vy(i,e,t){let n=i.width/2,s=dn(i,11,n+.85),r=[],o=[];s.left.concat(s.right).forEach(d=>{d.k%2===0?r.push({x:d.x,y:.35,z:d.z,ry:d.ry}):o.push({x:d.x,y:.35,z:d.z,ry:d.ry})});let a=new We(.35,.7,2.6);Ee(t,a,new me({color:15789540,roughness:.65}),r,!0,"keep"),Ee(t,a,new me({color:14173746,roughness:.65}),o,!0,"keep");let c=[],l=Math.max(16,Math.round(i.length/13));for(let d=0;d<l;d+=1){let _=d%2===0?-1:1,y=i.samples[Math.floor(d/l*i.samples.length)],b=Et(y,_,n+6+d*11%16),A=1.2+d*7%18/10;c.push({x:b.x,y:A*.35,z:b.z,ry:d*1.7,scale:A})}Ee(t,new kn(1,0),new me({color:8022616,roughness:1}),c,!0,"keep");let h=Math.max(16,Math.round(i.length/15)),u=[],f=[];for(let d=0;d<h;d+=1){let _=d%2===0?-1:1,y=i.samples[Math.floor(d/h*i.samples.length)],b=Et(y,_,n+4+d*7%10),A=.8+d*5%7/10;u.push({x:b.x,y:2.3*A,z:b.z,ry:d*.7,rz:(d%5-2)*.04,scale:A}),f.push({x:b.x+(d%3-1)*.2,y:5.1*A,z:b.z,ry:d*.9,scale:A})}Ee(t,new bt(.16,.28,4.8,6),new me({color:7031344,roughness:.95}),u,!1,"keep");let p=new me({color:3111492,roughness:.9});Ee(t,new zt(1.7,1.2,6),p,f,!1,"keep");let g=Math.max(5,Math.round(i.length/55)),x=[],m=[];for(let d=0;d<g;d+=1){let _=d%2===0?-1:1,y=i.samples[Math.floor(d/g*i.samples.length)],b=Et(y,_,n+2.2);x.push({x:b.x,y:3.3,z:b.z,ry:b.ry}),m.push({x:b.x,y:6.75,z:b.z,ry:b.ry})}Ee(t,new bt(.1,.14,6.6,6),new me({color:4931640,roughness:.7}),x,!1,"lampKeep"),Ee(t,new We(1.1,.24,.5),new me({color:16769704,emissive:16766346,emissiveIntensity:1.8}),m,!1,"lampKeep")}function Wy(i,e,t){let n=i.width/2,s=dn(i,10,n+.85),r=[];s.left.concat(s.right).forEach(y=>{r.push({x:y.x,y:.65,z:y.z,ry:y.ry})}),Ee(t,new We(.2,1.3,.2),new me({color:e.accent,roughness:.55,emissive:e.accent,emissiveIntensity:.2}),r,!1,"keep");let o=new zt(1.15,4.6,6),a=new me({color:16777215,roughness:.95}),c=Math.max(30,Math.round(i.length/3.2)),l=Bs(c),h=[],u=[],f=[new Be("#1f4a36"),new Be("#2a5d42"),new Be("#1b4030")];for(let y=0;y<l.length;y+=1){let b=l[y],A=b%2===0?-1:1,E=i.samples[Math.floor(b/c*i.samples.length)],T=Et(E,A,n+4.5+b*13%20),P=.75+b*7%10/10;h.push({x:T.x,y:2.2*P,z:T.z,ry:b*.9,scale:P}),u.push(f[b%f.length])}h.length&&Ml(t,o,a,h,u,!1,"keep");let p=[];for(let y=0;y<28;y+=1){let b=y%2===0?1:-1,A=i.samples[Math.floor(y/28*i.samples.length)],E=Et(A,b,n+5+y*17%18),T=.8+y*5%14/10;p.push({x:E.x,y:T*.3,z:E.z,ry:y*1.3,scale:T})}Ee(t,new kn(1,0),new me({color:7766667,roughness:1}),p,!0,"keep");let g=Math.max(5,Math.round(i.length/60)),x=[],m=[];for(let y=0;y<g;y+=1){let b=y%2===0?-1:1,A=i.samples[Math.floor(y/g*i.samples.length)],E=Et(A,b,n+2.1);x.push({x:E.x,y:2.9,z:E.z,ry:E.ry}),m.push({x:E.x,y:5.85,z:E.z,ry:E.ry})}Ee(t,new bt(.1,.14,5.8,6),new me({color:4936796,roughness:.7}),x,!1,"lampKeep"),Ee(t,new We(.8,.26,.5),new me({color:16774358,emissive:16769704,emissiveIntensity:2}),m,!1,"lampKeep");let d=new zt(52,70,6),_=[];for(let y=0;y<9;y+=1){let b=y/9*Math.PI*2+.3,A=190+y%3*28,E=.7+y%3*.25;_.push({x:i.bounds.cx+Math.sin(b)*A,y:30*E,z:i.bounds.cz+Math.cos(b)*A,ry:0,sx:.8+y%2*.4,sy:E,sz:.8+(y+1)%2*.4})}Ee(t,d,new me({color:10467273,roughness:1}),_,!1)}function Jf(i,e,t){let n=i.width/2,s=e.containerColors||["#b83b2f","#1f6f8b","#d98c1f","#2d6a4f","#6b7280"],r=i.samples,o=r.length,a=new We(2.5,2.6,6.2);a.translate(0,1.3,0);let c=dn(i,10,n+.9),l=c.left.concat(c.right).map(k=>({x:k.x,y:.45,z:k.z,ry:k.ry}));Ee(t,new We(.5,.9,2.6),new me({color:3357507,roughness:.8,metalness:.2}),l,!0,"keep");let h=s.map(()=>[]),u=Math.max(14,Math.round(i.length/12));for(let k=-1;k<=1;k+=2)for(let ee=0;ee<u;ee+=1){let I=r[Math.floor(ee/u*o)],z=Et(I,k,n+3.4),B=h[(ee+(k>0?2:0))%h.length];B.push({x:z.x,y:0,z:z.z,ry:z.ry+(ee%2*.18-.09)}),ee%4===1&&B.push({x:z.x,y:2.6,z:z.z,ry:z.ry+.12})}for(let k=0;k<s.length;k+=1)h[k].length&&Ee(t,a,new me({color:s[k],roughness:.75,metalness:.2}),h[k],!0,"keep");let f=e.buildingColors||["#2a3138","#343c44","#222930"],p=new We(1,1,1),g=new me({color:1317150,roughness:.9}),x=f.map(()=>[]),m=[],d=Math.max(6,Math.round(i.length/55));for(let k=0;k<d;k+=1){let ee=r[Math.floor((k+.4)/d*o)],I=Yi(i,ee),z=n+20+k*7%9,B=12+k%3*3,Z=8+k%2*3,q=5+k%3*2,F=ee.x+I.x*z,J=ee.z+I.z*z,W=ee.heading+(k%3-1)*.1;x[k%f.length].push({x:F,y:q/2,z:J,ry:W,sx:B,sy:q,sz:Z}),m.push({x:F,y:q+.22,z:J,ry:W,sx:B+.5,sy:.44,sz:Z+.5})}for(let k=0;k<x.length;k+=1)Ee(t,p,new me({color:f[k],roughness:.85,metalness:.15}),x[k],!1,"keep");Ee(t,p,g,m,!1,"keep");let _=new me({color:2763565,roughness:.85}),y=new me({color:16765578,emissive:16757575,emissiveIntensity:2.2}),b=new We(.24,8,.24),A=new We(1.4,.28,.7),E=new Ft(1,1);E.rotateX(-Math.PI/2);let T=new ut({map:qs(),color:16757575,transparent:!0,opacity:.18,blending:Ut,depthWrite:!1}),P=[],v=[],M=[],L=Math.max(5,Math.round(i.length/62));for(let k=0;k<L;k+=1){let ee=k%2===0?-1:1,I=r[Math.floor(k/L*o)],z=Et(I,ee,n+2.2);P.push({x:z.x,y:4,z:z.z,ry:z.ry}),v.push({x:z.x,y:8.15,z:z.z,ry:z.ry}),M.push({x:z.x,y:.05,z:z.z,ry:0,scale:15})}Ee(t,b,_,P,!1,"lampKeep"),Ee(t,A,y,v,!1,"lampKeep"),Ee(t,E,T,M,!1,"lampKeep"),qi(t,v.map(k=>({x:k.x,y:k.y-.15,z:k.z})),"#ffb347",3.2,.55)}function Xy(i,e,t){let n=e.bounds,s=70,r=n.minX-s,o=n.maxX+s,a=n.minZ-s,c=n.maxZ+s,l=t.height||26,h=t.count||320,u=new Float32Array(h*3);for(let x=0;x<h;x+=1)u[x*3]=r+Math.random()*(o-r),u[x*3+1]=Math.random()*l,u[x*3+2]=a+Math.random()*(c-a);let f=new pt;f.setAttribute("position",new it(u,3));let p=new Ns({color:t.color,size:t.size,transparent:!0,opacity:t.opacity,depthWrite:!1}),g=new br(f,p);f.computeBoundingSphere(),i.add(g),i.userData.weather={points:g,count:h,minX:r,maxX:o,minZ:a,maxZ:c,height:l,speed:t.speed,driftX:t.driftX||0}}function Yy(i,e,t){let n=i.width/2,s=dn(i,9,n+.95),r=[],o=[];s.left.concat(s.right).forEach(P=>{r.push({x:P.x,y:.55,z:P.z,ry:P.ry}),P.k%3===0&&o.push({x:P.x,y:1.12,z:P.z,ry:P.ry})}),Ee(t,new We(.28,1.1,2.8),new me({color:7031350,roughness:.9}),r,!0,"keep"),Ee(t,new We(.3,.16,.5),new me({color:e.accent,emissive:e.accent,emissiveIntensity:.4,roughness:.5}),o,!1,"keep");let a=new bt(.3,.38,3.6,6),c=new bt(.16,.18,1.5,6),l=new me({color:4156228,roughness:.9}),h=[],u=[],f=Math.max(18,Math.round(i.length/14));for(let P=0;P<f;P+=1){let v=P%2===0?-1:1,M=i.samples[Math.floor(P/f*i.samples.length)],L=Et(M,v,n+4+P*11%18),k=.8+P*7%10/10;h.push({x:L.x,y:1.8*k,z:L.z,ry:P*1.1,scale:k}),u.push({x:L.x+v*.42*k,y:2.3*k,z:L.z,ry:0,scale:k}),P%3===0&&u.push({x:L.x-v*.38*k,y:2.7*k,z:L.z+.2,ry:0,scale:k})}Ee(t,a,l,h,!0,"keep"),Ee(t,c,l,u,!0,"keep");let p=[],g=Math.max(20,Math.round(i.length/11));for(let P=0;P<g;P+=1){let v=P%2===0?1:-1,M=i.samples[Math.floor(P/g*i.samples.length)],L=Et(M,v,n+7+P*17%22),k=1.1+P*5%16/10;p.push({x:L.x,y:k*.4,z:L.z,ry:P*1.4,scale:k})}Ee(t,new kn(1,0),new me({color:11034426,roughness:1}),p,!0,"keep");let x=new me({color:9063480,roughness:1}),m=new bt(18,26,34,7),d=[];for(let P=0;P<7;P+=1){let v=P/7*Math.PI*2+.4,M=190+P%3*30,L=.6+P%3*.25;d.push({x:i.bounds.cx+Math.sin(v)*M,y:16*L,z:i.bounds.cz+Math.cos(v)*M,ry:0,sx:.8+P%2*.4,sy:L,sz:.8+(P+1)%2*.4})}Ee(t,m,x,d,!1);let _=new me({color:3813163,roughness:.8}),y=new me({color:2911055,roughness:.7,emissive:928286,emissiveIntensity:.4}),b=Math.max(4,Math.round(i.length/110)),A=[],E=[];for(let P=0;P<b;P+=1){let v=i.samples[Math.floor((P+.5)/b*i.samples.length)],M=Et(v,P%2===0?-1:1,n+3.2);A.push({x:M.x,y:2.7,z:M.z,ry:M.ry}),E.push({x:M.x,y:5.1,z:M.z,ry:M.ry})}Ee(t,new We(.22,5.4,.22),_,A,!1,"keep"),Ee(t,new We(3.2,1.3,.14),y,E,!1,"keep");let T=new Xe(new ks(24,24),new ut({color:16761466,fog:!1}));T.position.set(i.bounds.cx-130,42,i.bounds.cz-150),T.lookAt(i.bounds.cx,30,i.bounds.cz),t.add(T)}function qy(i,e,t){let n=i.width/2,s=i.samples,r=s.length,o=e.lightColor||"#bfe8ff",a=dn(i,10,n+.9),c=[],l=[];a.left.concat(a.right).forEach(X=>{X.k%3===0?l.push({x:X.x,y:.45,z:X.z,ry:X.ry}):c.push({x:X.x,y:.45,z:X.z,ry:X.ry})});let h=new We(.4,.9,2.4);Ee(t,h,new me({color:2569021,roughness:.6,metalness:.3}),c,!0,"keep"),Ee(t,h,new me({color:e.accent,emissive:e.accent,emissiveIntensity:.5,roughness:.4}),l,!0,"keep");let u=e.containerColors||["#25455a","#1b5f73","#8a3a2f","#3a4a56","#b9862f"],f=new We(2.5,2.6,6.2);f.translate(0,1.3,0);let p=u.map(()=>[]),g=Math.max(14,Math.round(i.length/13));for(let X=-1;X<=1;X+=2)for(let de=0;de<g;de+=1){let ye=s[Math.floor(de/g*r)],oe=Et(ye,X,n+3.6),be=p[(de+(X>0?2:0))%p.length];be.push({x:oe.x,y:0,z:oe.z,ry:oe.ry+(de%2*.16-.08)}),de%5===2&&be.push({x:oe.x,y:2.6,z:oe.z,ry:oe.ry+.1})}for(let X=0;X<u.length;X+=1)p[X].length&&Ee(t,f,new me({color:u[X],roughness:.45,metalness:.35}),p[X],!0,"keep");let x=e.buildingColors||["#182732","#1d303c","#12202b"],m=new We(1,1,1),d=new me({color:1120801,roughness:.9}),_=x.map(()=>[]),y=[],b=Math.max(6,Math.round(i.length/55));for(let X=0;X<b;X+=1){let de=s[Math.floor((X+.4)/b*r)],ye=Yi(i,de),oe=n+20+X*7%9,be=12+X%3*3,Ce=8+X%2*3,ke=5+X%3*2,Ge=de.x+ye.x*oe,D=de.z+ye.z*oe,fe=de.heading+(X%3-1)*.1;_[X%x.length].push({x:Ge,y:ke/2,z:D,ry:fe,sx:be,sy:ke,sz:Ce}),y.push({x:Ge,y:ke+.24,z:D,ry:fe,sx:be+.6,sy:.48,sz:Ce+.6})}for(let X=0;X<_.length;X+=1)Ee(t,m,new me({color:x[X],roughness:.75,metalness:.15}),_[X],!1,"keep");Ee(t,m,d,y,!1,"keep");let A=i.bounds,E=new me({color:531240,roughness:.12,metalness:.78}),T=new Ft(160,Math.max(220,A.maxZ-A.minZ+220));T.rotateX(-Math.PI/2),[-1,1].forEach(X=>{let de=new Xe(T,E);de.position.set(X<0?A.minX-84:A.maxX+84,.008,A.cz),t.add(de)});let P=new Ft(1,1);P.rotateX(-Math.PI/2);let v=new ut({color:o,transparent:!0,opacity:.3,blending:Ut,depthWrite:!1}),M=[];for(let X=0;X<16;X+=1){let de=X%2===0?-1:1,ye=A.minZ+X*37%Math.max(1,A.maxZ-A.minZ),oe=de<0?A.minX-84+(X%5*18-36):A.maxX+84+(X%5*18-36);M.push({x:oe,y:.02,z:ye,ry:0,sx:2.2,sz:26})}Ee(t,P,v,M,!1,"keep");let L=new We(.24,8.4,.24),k=new We(1.5,.28,.72),ee=new me({color:2765627,roughness:.7,metalness:.4}),I=new me({color:o,emissive:o,emissiveIntensity:2.6}),z=qs(),B=new Ft(1,1);B.rotateX(-Math.PI/2);let Z=new ut({map:z,color:o,transparent:!0,opacity:.26,blending:Ut,depthWrite:!1}),q=new ut({map:z,color:o,transparent:!0,opacity:.35,blending:Ut,depthWrite:!1}),F=Math.max(6,Math.round(i.length/40)),J=[],W=[],j=[],K=[];for(let X=0;X<F;X+=1){let de=X%2===0?-1:1,ye=s[Math.floor(X/F*r)],oe=Et(ye,de,n+2.3);J.push({x:oe.x,y:4.2,z:oe.z,ry:oe.ry}),W.push({x:oe.x,y:8.55,z:oe.z,ry:oe.ry}),j.push({x:oe.x,y:.06,z:oe.z,ry:0,scale:16}),K.push({x:ye.x,y:.062,z:ye.z,ry:ye.heading,sx:2.6,sz:16})}Ee(t,L,ee,J,!1,"lampKeep"),Ee(t,k,I,W,!1,"lampKeep"),Ee(t,B,Z,j,!1,"lampKeep"),Ee(t,B,q,K,!1,"lampKeep"),qi(t,W.map(X=>({x:X.x,y:X.y-.2,z:X.z})),o,3.6,.65)}function Zy(i,e,t){let n=i.width/2,s=i.samples,r=s.length,o=[],a=dn(i,8,n+1.5);a.left.concat(a.right).forEach((y,b)=>{let A=1.4+b*7%10/10;o.push({x:y.x,y:.35*A,z:y.z,ry:b*1.1,scale:A})}),Ee(t,new Zo(1,1),new me({color:15397624,roughness:.95}),o,!0,"keep");let c=dn(i,14,n+1.1),l=c.left.concat(c.right).map(y=>({x:y.x,y:1.5,z:y.z,ry:y.ry}));Ee(t,new We(.16,3,.16),new me({color:e.accent,roughness:.5,emissive:e.accent,emissiveIntensity:.25}),l,!1,"keep");let h=Math.max(36,Math.round(i.length/3.4)),u=Bs(h),f=[],p=[],g=[],x=[new Be("#1c4034"),new Be("#245244"),new Be("#18362c")];for(let y=0;y<u.length;y+=1){let b=u[y],A=b%2===0?-1:1,E=s[Math.floor(b/h*r)],T=Et(E,A,n+5+b*13%22),P=.75+b*7%10/10;f.push({x:T.x,y:2.3*P,z:T.z,ry:b*.9,scale:P}),p.push({x:T.x,y:3.7*P,z:T.z,ry:b*.9,scale:P}),g.push(x[b%x.length])}if(f.length){let y=new zt(1.15,4.8,7),b=new me({color:16777215,roughness:.95}),A=new zt(.78,2.4,7),E=new me({color:15923452,roughness:.9});Ml(t,y,b,f,g,!1,"keep"),Ml(t,A,E,p,p.map(function(){return null}),!1,"keep")}let m=[];for(let y=0;y<26;y+=1){let b=y%2===0?1:-1,A=s[Math.floor(y/26*r)],E=Et(A,b,n+6+y*17%20),T=.8+y*5%14/10;m.push({x:E.x,y:T*.3,z:E.z,ry:y*1.3,scale:T})}Ee(t,new kn(1,0),new me({color:10465987,roughness:1}),m,!0,"keep");let d=new zt(50,76,6),_=[];for(let y=0;y<8;y+=1){let b=y/8*Math.PI*2+.2,A=190+y%3*26,E=.7+y%3*.25;_.push({x:i.bounds.cx+Math.sin(b)*A,y:32*E,z:i.bounds.cz+Math.cos(b)*A,ry:0,sx:.8+y%2*.4,sy:E,sz:.8+(y+1)%2*.4})}Ee(t,d,new me({color:15003382,roughness:1}),_,!1)}function Ky(i,e,t){let n=i.width/2,s=i.samples,r=s.length,o=e.windowColor||"#bfe0ff",a=dn(i,8,n+.9),c=[],l=[];a.left.concat(a.right).forEach(W=>{c.push({x:W.x,y:.55,z:W.z,ry:W.ry}),W.k%3===0&&l.push({x:W.x,y:.15,z:W.z,ry:W.ry})}),Ee(t,new We(.3,.55,2.2),new me({color:9279910,roughness:.35,metalness:.65}),c,!0,"keep"),Ee(t,new We(.3,.18,.6),new me({color:e.accent,emissive:e.accent,emissiveIntensity:1.2,roughness:.4}),l,!1,"keep");let h=new We(.24,9,.24),u=new We(1.8,.28,.7),f=new me({color:2830908,roughness:.7,metalness:.4}),p=new me({color:o,emissive:o,emissiveIntensity:2.8}),g=qs(),x=new Ft(1,1);x.rotateX(-Math.PI/2);let m=new ut({map:g,color:o,transparent:!0,opacity:.2,blending:Ut,depthWrite:!1}),d=Math.max(8,Math.round(i.length/38)),_=[],y=[],b=[];for(let W=0;W<d;W+=1){let j=W%2===0?-1:1,K=s[Math.floor(W/d*r)],X=Et(K,j,n+2.4);_.push({x:X.x,y:4.5,z:X.z,ry:X.ry}),y.push({x:X.x,y:9.15,z:X.z,ry:X.ry}),b.push({x:X.x,y:.055,z:X.z,ry:0,scale:19})}Ee(t,h,f,_,!1,"lampKeep"),Ee(t,u,p,y,!1,"lampKeep"),Ee(t,x,m,b,!1,"lampKeep"),qi(t,y.map(W=>({x:W.x,y:W.y-.2,z:W.z})),o,3.8,.65);let A=new me({color:4871523,roughness:.55,metalness:.5}),E=new me({color:3111506,emissive:1722926,emissiveIntensity:.8,roughness:.6}),T=new me({color:e.accent,emissive:e.accent,emissiveIntensity:1.5}),P=Math.max(3,Math.round(i.length/170)),v=[],M=[],L=[],k=[];for(let W=0;W<P;W+=1){let j=s[Math.floor((W+.5)/P*r)],K=Math.sin(j.heading),X=Math.cos(j.heading),de=Math.cos(j.heading),ye=-Math.sin(j.heading);[-1,1].forEach(oe=>{v.push({x:j.x+de*oe*(n+1.2),y:4.1,z:j.z+ye*oe*(n+1.2),ry:j.heading})}),M.push({x:j.x,y:8,z:j.z,ry:j.heading}),L.push({x:j.x,y:6.4,z:j.z,ry:j.heading}),k.push({x:j.x+K*.02,y:5.55,z:j.z+X*.02,ry:j.heading})}Ee(t,new We(.45,8.2,.45),A,v,!1,"keep"),Ee(t,new We(i.width+3.2,.7,.7),A,M,!1,"keep"),Ee(t,new We(6.2,2.1,.18),E,L,!1,"keep"),Ee(t,new We(5.4,.16,.22),T,k,!1,"keep");let ee=wl(e),I=new me({color:527122,roughness:.95}),z=e.buildingColors||["#101626","#151b2a","#0b101d"],B=z.map(W=>new me({color:W,roughness:.85,emissive:16777215,emissiveMap:ee,emissiveIntensity:1.35})),Z=new We(1,1,1),q=z.map(()=>[]),F=[],J=Math.max(18,Math.round(i.length/19));for(let W=0;W<J;W+=1){let j=s[Math.floor(W/J*r)],K=Yi(i,j),X=n+22+W*11%18,de=9+W*5%7,ye=9+W*3%6,oe=16+W*13%28,be=j.x+K.x*X,Ce=j.z+K.z*X,ke=j.heading+(W%3-1)*.12;q[W%z.length].push({x:be,y:oe/2,z:Ce,ry:ke,sx:de,sy:oe,sz:ye}),F.push({x:be,y:oe+.2,z:Ce,ry:ke,sx:de+.6,sy:.4,sz:ye+.6})}for(let W=0;W<q.length;W+=1)Ee(t,Z,B[W],q[W],!1,"keep");Ee(t,Z,I,F,!1,"keep")}function Jy(i,e,t){let n=i.width/2,s=i.samples,r=s.length,o=dn(i,8.5,n+.9),a=o.left.concat(o.right).map(v=>({x:v.x,y:.38,z:v.z,ry:v.ry}));Ee(t,new We(.55,.76,1.8),new me({color:10127984,roughness:.95}),a,!0,"keep");let c=wl(e),l=e.buildingColors||["#8c6f5a","#735747","#a3876f"],h=l.map(v=>new me({color:v,roughness:.9,emissive:16777215,emissiveMap:c,emissiveIntensity:.75})),u=l.map(()=>[]),f=[],p=Math.max(14,Math.round(i.length/12)),g=new We(1,1,1);for(let v=0;v<p;v+=1){let M=s[Math.floor(v/p*r)],L=Yi(i,M),k=n+9+v*5%7,ee=7+v*5%5,I=7+v*3%4,z=8+v*11%13,B=M.x+L.x*k,Z=M.z+L.z*k,q=M.heading+(v%3-1)*.08;u[v%l.length].push({x:B,y:z/2,z:Z,ry:q,sx:ee,sy:z,sz:I}),f.push({x:B,y:z+.15+z*.14,z:Z,ry:q+Math.PI/4,sx:ee*.78,sy:z*.32,sz:I*.78})}for(let v=0;v<u.length;v+=1)Ee(t,g,h[v],u[v],!1,"keep");Ee(t,new zt(1,1,4),new me({color:7028528,roughness:.95}),f,!1,"keep");let x=[],m=[],d=Math.max(8,Math.round(i.length/26));for(let v=0;v<d;v+=1){let M=v%2===0?-1:1,L=s[Math.floor(v/d*r)],k=Et(L,M,n+5.2+v%3*1.1),ee=2.4+v%3*.5;x.push({x:k.x,y:ee*.42,z:k.z,ry:0,sx:1,sy:ee*.85,sz:1}),m.push({x:k.x,y:ee+1,z:k.z,ry:v*.7,sx:2.1,sy:3.2,sz:2.1})}Ee(t,new bt(.18,.26,1,5),new me({color:5980464,roughness:.95}),x,!1,"keep"),Ee(t,new zt(1,1,6),new me({color:5208634,roughness:.95}),m,!1,"keep");let _=new We(.18,4.8,.18),y=new We(1,.24,.5),b=new me({color:3090982,roughness:.8}),A=new me({color:e.windowColor,emissive:e.windowColor,emissiveIntensity:1.8}),E=Math.max(6,Math.round(i.length/46)),T=[],P=[];for(let v=0;v<E;v+=1){let M=v%2===0?-1:1,L=s[Math.floor(v/E*r)],k=Et(L,M,n+2.1);T.push({x:k.x,y:2.4,z:k.z,ry:k.ry}),P.push({x:k.x,y:4.85,z:k.z,ry:k.ry})}Ee(t,_,b,T,!1,"lampKeep"),Ee(t,y,A,P,!1,"lampKeep"),qi(t,P.map(v=>({x:v.x,y:v.y-.15,z:v.z})),e.windowColor,2.4,.45)}function $y(i,e,t){let n=i.width/2,s=i.samples,r=s.length,o=dn(i,9,n+1),a=[],c=[];o.left.concat(o.right).forEach(d=>{a.push({x:d.x,y:.55,z:d.z,ry:d.ry}),d.k%2===0&&c.push({x:d.x,y:.72,z:d.z,ry:d.ry})}),Ee(t,new We(.2,1.1,.2),new me({color:8018490,roughness:.95}),a,!0,"keep"),Ee(t,new We(.14,.18,3.6),new me({color:9070660,roughness:.95}),c,!1,"keep");let l=[],h=[],u=Math.max(14,Math.round(i.length/21));for(let d=0;d<u;d+=1){let _=d%2===0?-1:1,y=s[Math.floor(d/u*r)],b=Et(y,_,n+8+d*7%16),A=3.2+d%4*.8;l.push({x:b.x,y:A*.4,z:b.z,ry:0,sx:1,sy:A*.8,sz:1}),h.push({x:b.x,y:A+1.7,z:b.z,ry:d*.6,sx:2.7,sy:4.6,sz:2.7})}Ee(t,new bt(.24,.34,1,5),new me({color:5915184,roughness:.95}),l,!1,"keep"),Ee(t,new zt(1,1,6),new me({color:4157496,roughness:.95}),h,!1,"keep");let f=new zt(1,1,7),p=[];for(let d=0;d<12;d+=1){let _=d/12*Math.PI*2+.2,y=245+d%3*34;p.push({x:i.bounds.cx+Math.sin(_)*y,y:0,z:i.bounds.cz+Math.cos(_)*y,ry:0,sx:70+d%4*18,sy:24+d%5*9,sz:70+(d+1)%4*18})}Ee(t,f,new me({color:7182946,roughness:1}),p,!1);let g=[],x=[],m=7;for(let d=0;d<m;d+=1){let _=s[Math.floor((d+.5)/m*r)],y=Yi(i,_),b=n+26+d*11%22,A=6+d%3*2,E=8+d%2*3,T=4.2+d%3,P=_.x+y.x*b,v=_.z+y.z*b;g.push({x:P,y:T/2,z:v,ry:_.heading,sx:A,sy:T,sz:E}),x.push({x:P,y:T+1.2,z:v,ry:_.heading+Math.PI/4,sx:A*.78,sy:2.4,sz:E*.78})}Ee(t,new We(1,1,1),new me({color:10701370,roughness:.95}),g,!1,"keep"),Ee(t,new zt(1,1,4),new me({color:4865332,roughness:.95}),x,!1,"keep")}function jy(i,e,t){let n=i.width/2,s=i.samples,r=s.length,o=dn(i,10,n+1),a=[];o.left.concat(o.right).forEach(p=>{a.push({x:p.x,y:.65,z:p.z,ry:p.ry})}),Ee(t,new We(.3,1.3,.3),new me({color:8013096,roughness:.95}),a,!0,"keep");let c=[],l=Math.max(18,Math.round(i.length/20));for(let p=0;p<l;p+=1){let g=p%2===0?-1:1,x=s[Math.floor(p/l*r)],m=Et(x,g,n+7+p*7%14),d=1.2+p%4*.55;c.push({x:m.x,y:d*.7,z:m.z,ry:p*.7,sx:d,sy:d*1.1,sz:d*.9})}Ee(t,new kn(1,0),new me({color:11033654,roughness:1}),c,!1,"keep");let h=[],u=Math.max(14,Math.round(i.length/26));for(let p=0;p<u;p+=1){let g=p%2===0?1:-1,x=s[Math.floor((p+.5)/u*r)],m=Et(x,g,n+4+p*5%9);h.push({x:m.x,y:.55,z:m.z,ry:p*.9,sx:1.3,sy:1,sz:1.3})}Ee(t,new kn(1,0),new me({color:7305794,roughness:1}),h,!1);let f=[];for(let p=0;p<12;p+=1){let g=p/12*Math.PI*2+.35,x=225+p%3*32;f.push({x:i.bounds.cx+Math.sin(g)*x,y:16+p%4*6,z:i.bounds.cz+Math.cos(g)*x,ry:p*.5,sx:36+p%4*12,sy:38+p%5*10,sz:32+(p+1)%4*10})}Ee(t,new bt(.8,1,1,6),new me({color:10245684,roughness:1}),f,!1)}function Qy(i,e,t){let n=i.width/2,s=i.samples,r=s.length,o=dn(i,9,n+1.1),a=[];o.left.concat(o.right).forEach(x=>{a.push({x:x.x,y:.45,z:x.z,ry:x.ry})}),Ee(t,new We(.7,.9,2.4),new me({color:10131082,roughness:.95}),a,!0,"keep");let c=[],l=Math.max(18,Math.round(i.length/22));for(let x=0;x<l;x+=1){let m=x%2===0?-1:1,d=s[Math.floor(x/l*r)],_=Et(d,m,n+6+x*9%16),y=1.3+x%5*.5;c.push({x:_.x,y:y*.55,z:_.z,ry:x*.8,sx:y,sy:y*.8,sz:y})}Ee(t,new kn(1,0),new me({color:7433830,roughness:1}),c,!1,"keep");let h=[];for(let x=0;x<10;x+=1){let m=x/10*Math.PI*2+.15,d=58+x%3*22,_=9+x%4*3;h.push({x:i.bounds.cx+Math.sin(m)*d,y:_*.32,z:i.bounds.cz+Math.cos(m)*d,ry:x,sx:_,sy:_*.65,sz:_})}Ee(t,new zt(1,1,7),new me({color:9407360,roughness:1}),h,!1);let u=[];for(let x=0;x<12;x+=1){let m=x/12*Math.PI*2+.4,d=230+x%3*34;u.push({x:i.bounds.cx+Math.sin(m)*d,y:12+x%3*5,z:i.bounds.cz+Math.cos(m)*d,ry:x*.6,sx:58+x%4*16,sy:24+x%5*8,sz:48+(x+1)%4*14})}Ee(t,new bt(.76,1,1,7),new me({color:8420466,roughness:1}),u,!1);let f=[],p=[],g=8;for(let x=0;x<g;x+=1){let m=s[Math.floor((x+.5)/g*r)],d=Yi(i,m),_=n+5,y=m.x+d.x*_,b=m.z+d.z*_;f.push({x:y,y:4.5,z:b,ry:m.heading}),p.push({x:y,y:9.2,z:b,ry:m.heading})}Ee(t,new bt(.16,.24,9,5),new me({color:5065541,roughness:.7,metalness:.3}),f,!1),Ee(t,new We(1.8,.45,.7),new me({color:14210244,emissive:16773314,emissiveIntensity:.5,roughness:.5}),p,!1),qi(t,p.map(x=>({x:x.x,y:x.y-.3,z:x.z})),"#fff0c8",3.4,.55)}function e_(i,e,t,n,s){e.props==="city"?Hy(i,e,t):e.props==="coast"?Vy(i,e,t):e.props==="mountain"?Wy(i,e,t):e.props==="dock"?Jf(i,e,t):e.props==="desert"?Yy(i,e,t):e.props==="harbor"?qy(i,e,t):e.props==="snow"?Zy(i,e,t):e.props==="motorway"?Ky(i,e,t):e.props==="oldtown"?Jy(i,e,t):e.props==="valley"?$y(i,e,t):e.props==="canyon"?jy(i,e,t):e.props==="quarry"?Qy(i,e,t):Jf(i,e,t),By(t,i,e,n);let r=Ef(i,s);r&&Xy(t,i,r)}function t_(i){for(i.traverse(e=>{let t=e.geometry;t&&!(t.userData&&t.userData.shared)&&t.dispose();let n=Array.isArray(e.material)?e.material:[e.material];for(let s=0;s<n.length;s+=1){let r=n[s];!r||r.userData&&r.userData.shared||(r.map&&!(r.map.userData&&r.map.userData.shared)&&r.map.dispose(),r.emissiveMap&&r.emissiveMap!==r.map&&!(r.emissiveMap.userData&&r.emissiveMap.userData.shared)&&r.emissiveMap.dispose(),r.dispose())}});i.children.length;)i.remove(i.children[0])}function jf(i){let e=new Oi({canvas:i,antialias:!0}),t=window.matchMedia&&window.matchMedia("(pointer: coarse)").matches||window.innerWidth<700,n=nl(window.devicePixelRatio||1,t,"high");e.setPixelRatio(n),e.outputColorSpace=ht,e.toneMapping=Cr,e.toneMappingExposure=1.25,e.shadowMap.enabled=!0,e.shadowMap.type=Kc;let s=new Ls;s.background=new Be(zs.night),s.fog=new _r("#0c1426",110,240);let r=new Xe(new Gi(500,32,16),new ut({color:659219,side:en,fog:!1,depthWrite:!1}));r.renderOrder=-1,s.add(r);let o=new Jt(62,1,.1,700);o.position.set(0,5.2,-10),o.lookAt(0,1,0);let a=new Fs(13229292,1316634,1.05);s.add(a);let c=new vi(16773328,2.4);c.position.set(38,62,26),c.castShadow=!0;let l=new vi(10475775,.5);l.position.set(-38,42,-26),s.add(l);let h=t?1024:2048;c.shadow.mapSize.set(h,h),c.shadow.camera.near=1,c.shadow.camera.far=280,c.shadow.camera.left=-64,c.shadow.camera.right=64,c.shadow.camera.top=64,c.shadow.camera.bottom=-64,c.shadow.bias=-6e-4,c.shadow.normalBias=.022,c.shadow.radius=2.4,c.shadow.camera.updateProjectionMatrix(),s.add(c);let u=new Pt;s.add(u),c.target=u;let f=new H(38,62,26),p=NaN,g=NaN;function x(S,U){S===p&&U===g||(p=S,g=U,u.position.set(S,0,U),c.position.set(S+f.x,f.y,U+f.z),u.updateMatrixWorld(),c.updateMatrixWorld())}let m=new me({color:2830131,roughness:.96,metalness:.02}),d=new Xe(new Ft(Yf,Yf),m);d.rotation.x=-Math.PI/2,d.receiveShadow=!0,s.add(d);let _=null,y=null,b=null,A=0,E=null,T=null,P=0,v=!1,M=.5,L=[],k=null,ee=0,I=ll(0),z=[],B=null,Z=null,q=1;function F(){let S=!v&&P<1;y&&y.traverse(function(U){U.userData&&U.userData.lux&&(U.visible=S)}),l.intensity=S?M:0}let J=new At,W=Pf();for(let S=0;S<W.length;S+=1){let U=W[S],O=Uf(oa[U.styleIndex]),V=Py(U.radius,U.angle);O.position.set(V.x,0,V.z),O.rotation.y=U.angle+Math.PI/2+(S%2===0?.12:-.14),J.add(O)}s.add(J);function j(){I=ll(ee);for(let S=0;S<L.length;S+=1){let U=L[S],O=I[U.key]!=null?I[U.key]:I.keep;U.mesh.count=cl(U.total,O)}if(k&&k.applyProfile(I),b){let S=b.points.geometry.attributes.position.count;b.points.geometry.setDrawRange(0,cl(S,I.weatherKeep))}}function K(S,U){if(!S||!S.theme)return;let O=Tf(S,U),V=ta(O);b=null,E=null,T=null,L=[],k=null,z=[],B=O,Z=V,q=1,y&&(s.remove(y),t_(y)),r.material.map=Zf(O,V,1),r.material.color.set("#ffffff"),r.material.needsUpdate=!0,s.background=new Be(O.sky),s.fog=new _r(O.fog,O.fogNear,O.fogFar),e.toneMappingExposure=V.exposure,a.color.set(O.hemiSky),a.groundColor.set(O.hemiGround),a.intensity=O.hemiInt,c.color.set(O.sunColor),c.intensity=O.sunInt,f.set(O.sunPos[0],O.sunPos[1],O.sunPos[2]),p=NaN,g=NaN,x(S.start?S.start.x:S.bounds.cx,S.start?S.start.z:S.bounds.cz),M=V.fill,l.color.set(V.secondary),l.intensity=M,l.position.set(-O.sunPos[0],42,-O.sunPos[2]),_=Dy(O),m.map=_,m.color.set("#ffffff"),m.needsUpdate=!0,y=new At,y.userData={},y.add(Gy(S,O,V)),Dr=L,pa=z,vl=S.bounds,e_(S,O,y,V,U),Dr=null,k=Xf(S,O,U),y.add(k.group),E=k.group.userData.animate||null,pa=null,vl=null,k.group.traverse(function(ae){!ae.isMesh&&!ae.isPoints||(ae.isInstancedMesh?ae.boundingSphere||ae.computeBoundingSphere():ae.geometry&&!ae.geometry.boundingSphere&&ae.geometry.computeBoundingSphere(),z.push(ae))}),s.add(y),b=y.userData.weather||null,A=performance.now(),F(),j()}function X(){let S=window.innerWidth,U=window.innerHeight;e.setSize(S,U,!1),o.aspect=S/U,o.updateProjectionMatrix()}function de(S){P=Math.max(0,S||0),F(),ee=Math.max(0,Math.min(3,Math.round(Number.isFinite(S)?S:0))),j();let U=il(ee);B&&U.skyDetail!==q&&(q=U.skyDetail,r.material.map=Zf(B,Z,q),r.material.needsUpdate=!0);let O=U.pixelRatio>=2?n:Math.min(n,1);Math.abs(e.getPixelRatio()-O)>1e-6&&(e.setPixelRatio(O),X());let V=U.shadows&&C;e.shadowMap.enabled!==V&&(e.shadowMap.enabled=V,c.castShadow=V,s.traverse(function(ae){if(!ae.material)return;let ge=Array.isArray(ae.material)?ae.material:[ae.material];for(let xe=0;xe<ge.length;xe+=1)ge[xe].needsUpdate=!0}))}let ye=0,oe=.5;function be(S,U){ye=Math.max(ye,S),U!=null&&(oe=Math.max(oe,U))}let Ce=new H,ke=!1,Ge=0;function D(S,U,O,V){let ae=V||{},ge=Math.sin(S.heading),xe=Math.cos(S.heading),De=O&&!!ae.nitro,Ye=ae.throttle||0,ce=U>0?U:0;if(O&&ce>0){let Ne=sf(S.speed,Ye),_e=Ne>Ge?9:3.2;Ge+=(Ne-Ge)*(1-Math.exp(-_e*ce))}else O||(Ge=0);let Ie=De?1.15:0,Q=9.5+(O?nf(S.speed,De,Ge)+Ie:0),He=O?rf(S.speed,De):6.75,ue=ce>0?1-Math.exp(-He*ce):1;o.position.x+=(S.x-ge*Q-o.position.x)*ue,o.position.z+=(S.z-xe*Q-o.position.z)*ue,o.position.y+=(4.7+(O?Rr(S.speed)*.28:0)-o.position.y)*ue;let Te=O?of(S.speed,De):7.5,ze=S.x+ge*Te,Ze=S.z+xe*Te;if(!ke)Ce.set(ze,1.15,Ze),ke=!0;else{let Ne=ce>0?1-Math.exp(-12*ce):1;Ce.x+=(ze-Ce.x)*Ne,Ce.y+=(1.15-Ce.y)*Ne,Ce.z+=(Ze-Ce.z)*Ne}o.lookAt(Ce),x(Ce.x,Ce.z);let Ke=O?tf(S.speed,De,!!ae.rush)+(De?9:0):62;if(o.fov+=(Ke-o.fov)*ue,o.updateProjectionMatrix(),O&&ye>0){ye-=U;let Ne=Math.min(.5,ye)*oe;o.position.x+=(Math.random()-.5)*Ne,o.position.y+=(Math.random()-.5)*Ne}else O||(ye=0)}function fe(S,U,O){o.position.set(S.x,S.y,S.z),Ce.set(U.x,U.y,U.z),ke=!0,o.lookAt(Ce),x(U.x,U.z),O!=null&&o.fov!==O&&(o.fov=O,o.updateProjectionMatrix())}function se(){return{x:o.position.x,y:o.position.y,z:o.position.z,fov:o.fov}}function ve(){let S=s.fog&&s.fog.far?s.fog.far:240;for(let U=0;U<z.length;U+=1){let O=z[U];if(O.userData&&O.userData.lux)continue;if(!O.isInstancedMesh&&O.geometry&&O.geometry.drawRange&&O.geometry.drawRange.count===0){O.visible=!1;continue}let V=O.isInstancedMesh?O.boundingSphere:O.geometry&&O.geometry.boundingSphere;if(!V)continue;let ae=S+V.radius,ge=V.center.x-o.position.x,xe=V.center.z-o.position.z;O.visible=ge*ge+xe*xe<=ae*ae}}function he(S){T=S?{lit:Math.max(0,Math.min(5,S.lit|0)),green:!!S.green}:null,E&&E(performance.now()/1e3,T)}function Ue(){try{typeof e.compile=="function"&&e.compile(s,o)}catch{}e.render(s,o),A=performance.now()}function Le(){ve();let S=performance.now(),U=Math.min(.05,(S-A)/1e3);if(A=S,E&&E(S/1e3,T),b&&U>0){let O=b.points.geometry.attributes.position,V=O.array;for(let ae=0;ae<V.length;ae+=3)V[ae]+=b.driftX*U,V[ae+1]-=b.speed*U,V[ae+1]<0&&(V[ae+1]=b.height,V[ae]=b.minX+Math.random()*(b.maxX-b.minX),V[ae+2]=b.minZ+Math.random()*(b.maxZ-b.minZ)),V[ae]>b.maxX&&(V[ae]=b.minX);O.needsUpdate=!0}e.render(s,o)}let C=!0;function w(S){v=S==="low";let U=Ju(e,c,S,window.devicePixelRatio||1,t);return F(),U.shadows!==C&&(s.traverse(function(O){if(!O||!O.material)return;(Array.isArray(O.material)?O.material:[O.material]).forEach(function(ae){ae.needsUpdate=!0})}),C=U.shadows),U}return X(),{renderer:e,scene:s,camera:o,resize:X,follow:D,shake:be,render:Le,setTrack:K,setStartLights:he,setQuality:w,setEffectsLevel:de,prewarm:Ue,setCameraPose:fe,getCameraPose:se}}var Qf=.66,n_=17*Math.PI/180,i_=5.75;function s_(i){if(!i)return null;let e=new Oi({canvas:i,antialias:!0,alpha:!0,powerPreference:"low-power"});e.setClearColor(0,0),e.outputColorSpace=ht,e.toneMapping=Cr,e.toneMappingExposure=1.18,e.shadowMap.enabled=!1;let t=new Ls,n=new Jt(34,1,.1,40),s=new Fs(15004159,1909804,.95);t.add(s);let r=new vi(16777215,2.7);r.position.set(4.5,7.5,6),t.add(r);let o=new vi(9426175,1.9);o.position.set(-6,4.5,-5),t.add(o);let a=new At,c=new Xe(new bt(2.35,2.5,.14,48),new me({color:1778219,roughness:.32,metalness:.6}));c.position.y=-.07,a.add(c);let l=new Ko(2.28,2.36,64);l.rotateX(-Math.PI/2);let h=new Xe(l,new ut({color:15906565,transparent:!0,opacity:.7,depthWrite:!1}));h.position.y=.012,a.add(h),t.add(a);let u=new At;t.add(u);let f="high",p=ul(f),g=!1,x=0,m=0,d=-1,_=!1,y=null,b="",A=4.15,E=.78;function T(){p=ul(f);let B=window.devicePixelRatio||1,Z=Math.min(B,p.pixelRatioCap);e.getPixelRatio()!==Z&&e.setPixelRatio(Z),o.visible=p.lights>=3,d=-1}function P(){let B=Math.max(1,i.clientWidth||i.width||320),Z=Math.max(1,i.clientHeight||i.height||200);(i.width!==Math.round(B*e.getPixelRatio())||i.height!==Math.round(Z*e.getPixelRatio()))&&e.setSize(B,Z,!1);let q=B/Z;n.aspect!==q&&(n.aspect=q,n.updateProjectionMatrix());let F=Math.max(.86,Math.min(1.18,A/4.15)),J=Math.max(1,1.18/q),W=i_*F*J;n.position.set(Math.sin(Qf)*W,Math.tan(n_)*W,Math.cos(Qf)*W),n.lookAt(0,E*Math.min(1,J),0)}function v(B){let Z=B==="low"?"low":"high";Z!==f&&(f=Z,T())}function M(B){let Z=y,q=Gs(B||null),F=Pr(q,{shadows:!1,player:!1});F.group.position.y=.02,F.setNight(_),F.setBrake(!1),y=F,b=Hs(B||null);let J=q.shape||{};A=J.length||4.15,E=.48+(J.roofHeight||1.35)*.22,u.add(F.group),Z&&typeof Z.dispose=="function"&&Z.dispose()}function L(B,Z){let q=Hs(B||null);(!y||q!==b)&&M(B||null),y.applyLook(B||null,Z||null),g&&(d=-1)}function k(B){_=!!B,y&&y.setNight(_)}function ee(B){g=!!B,m=0,d=-1,g&&(y||M(null),x=0,P(),y.setBrake(!1))}function I(B){if(!g||!y||(m===0&&(m=B),d>=0&&B-d<1e3/p.fpsCap-.5))return!1;let Z=Math.min(.1,Math.max(0,(B-m)/1e3));return m=B,d=B,x+=Z,u.rotation.y=-.14+Math.sin(x*Lf*1.15)*.22,y.setBrake(!1),P(),e.render(t,n),!0}function z(){g&&(P(),d=-1)}return T(),L(null,null),{setActive:ee,setQuality:v,setCar:L,setNight:k,render:I,resize:z}}function D2(i){let e=jf(i),t=ml(e.scene);t.setCamera(e.camera);let n=Of(e.scene),s=zf(e.scene,20);s.hide();let r=ml(e.scene,{color:"#3a8fd0",dark:"#1d4f75"});return r.setCamera(e.camera),r.group.visible=!1,{world:e,view:t,ghostView:n,fieldView:s,rivalView:r}}export{s_ as createShowroom,D2 as initEngine};
/**
 * @license
 * Copyright 2010-2023 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
