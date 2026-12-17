var Jd=0,mh=1,$d=2;var ju=1,pc=2,ei=3,wi=0,sn=1,zt=2;var Mi=0,Es=1,Ut=2,gh=3,xh=4,jd=5,ki=100,Qd=101,ep=102,yh=103,bh=104,tp=200,np=201,ip=202,sp=203,Ml=204,vl=205,rp=206,op=207,ap=208,lp=209,cp=210,hp=211,up=212,fp=213,dp=214,pp=0,mp=1,gp=2,Io=3,xp=4,yp=5,bp=6,_p=7,mc=0,Mp=1,vp=2,vi=0,Sp=1,wp=2,Tp=3,Nr=4,Ap=5,Ep=6;var Qu=300,Ps=301,Is=302,_r=303,Sl=304,ua=306,Gn=1e3,ln=1001,wl=1002,an=1003,_h=1004;var Oa=1005;var bn=1006,Rp=1007;var Mr=1008;var Si=1009,Cp=1010,Pp=1011,gc=1012,ef=1013,bi=1014,_i=1015,vr=1016,tf=1017,nf=1018,Fi=1020,Ip=1021,In=1023,Lp=1024,Dp=1025,Oi=1026,Ls=1027,Np=1028,sf=1029,kp=1030,rf=1031,of=1033,za=33776,Ba=33777,Ha=33778,Ga=33779,Mh=35840,vh=35841,Sh=35842,wh=35843,af=36196,Th=37492,Ah=37496,Eh=37808,Rh=37809,Ch=37810,Ph=37811,Ih=37812,Lh=37813,Dh=37814,Nh=37815,kh=37816,Uh=37817,Fh=37818,Oh=37819,zh=37820,Bh=37821,Va=36492,Hh=36494,Gh=36495,Up=36283,Vh=36284,Wh=36285,Xh=36286;var Lo=2300,Do=2301,Wa=2302,Yh=2400,qh=2401,Zh=2402;var lf=3e3,zi=3001,Fp=3200,Op=3201,xc=0,zp=1,_n="",ut="srgb",ri="srgb-linear",yc="display-p3",fa="display-p3-linear",No="linear",Ct="srgb",ko="rec709",Uo="p3";var ns=7680;var Kh=519,Bp=512,Hp=513,Gp=514,cf=515,Vp=516,Wp=517,Xp=518,Yp=519,Tl=35044;var Jh="300 es",Al=1035,ii=2e3,Fo=2001,Ti=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Xa=Math.PI/180,El=180/Math.PI;function si(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(tn[i&255]+tn[i>>8&255]+tn[i>>16&255]+tn[i>>24&255]+"-"+tn[e&255]+tn[e>>8&255]+"-"+tn[e>>16&15|64]+tn[e>>24&255]+"-"+tn[t&63|128]+tn[t>>8&255]+"-"+tn[t>>16&255]+tn[t>>24&255]+tn[n&255]+tn[n>>8&255]+tn[n>>16&255]+tn[n>>24&255]).toLowerCase()}function Jt(i,e,t){return Math.max(e,Math.min(t,i))}function qp(i,e){return(i%e+e)%e}function Ya(i,e,t){return(1-t)*i+t*e}function $h(i){return(i&i-1)===0&&i!==0}function Rl(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function ni(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function St(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Te=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Jt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ht=class i{constructor(e,t,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],x=s[0],p=s[3],m=s[6],M=s[1],y=s[4],_=s[7],A=s[2],S=s[5],T=s[8];return r[0]=o*x+a*M+l*A,r[3]=o*p+a*y+l*S,r[6]=o*m+a*_+l*T,r[1]=c*x+h*M+u*A,r[4]=c*p+h*y+u*S,r[7]=c*m+h*_+u*T,r[2]=f*x+d*M+g*A,r[5]=f*p+d*y+g*S,r[8]=f*m+d*_+g*T,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,g=t*u+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=u*x,e[1]=(s*c-h*n)*x,e[2]=(a*n-s*o)*x,e[3]=f*x,e[4]=(h*t-s*l)*x,e[5]=(s*r-a*t)*x,e[6]=d*x,e[7]=(n*l-c*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(qa.makeScale(e,t)),this}rotate(e){return this.premultiply(qa.makeRotation(-e)),this}translate(e,t){return this.premultiply(qa.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},qa=new ht;function hf(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Oo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Zp(){let i=Oo("canvas");return i.style.display="block",i}var jh={};function mr(i){i in jh||(jh[i]=!0)}var Qh=new ht().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),eu=new ht().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),$r={[ri]:{transfer:No,primaries:ko,toReference:i=>i,fromReference:i=>i},[ut]:{transfer:Ct,primaries:ko,toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[fa]:{transfer:No,primaries:Uo,toReference:i=>i.applyMatrix3(eu),fromReference:i=>i.applyMatrix3(Qh)},[yc]:{transfer:Ct,primaries:Uo,toReference:i=>i.convertSRGBToLinear().applyMatrix3(eu),fromReference:i=>i.applyMatrix3(Qh).convertLinearToSRGB()}},Kp=new Set([ri,fa]),Mt={enabled:!0,_workingColorSpace:ri,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!Kp.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,e,t){if(this.enabled===!1||e===t||!e||!t)return i;let n=$r[e].toReference,s=$r[t].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,e){return this.convert(i,this._workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this._workingColorSpace)},getPrimaries:function(i){return $r[i].primaries},getTransfer:function(i){return i===_n?No:$r[i].transfer}};function Rs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Za(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var is,zo=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{is===void 0&&(is=Oo("canvas")),is.width=e.width,is.height=e.height;let n=is.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=is}return t.width>2048||t.height>2048?t.toDataURL("image/jpeg",.6):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Oo("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Rs(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Rs(t[n]/255)*255):t[n]=Rs(t[n]);return{data:t,width:e.width,height:e.height}}else return e}},Jp=0,Bo=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Jp++}),this.uuid=si(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ka(s[o].image)):r.push(Ka(s[o]))}else r=Ka(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Ka(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?zo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:{}}var $p=0,Mn=class i extends Ti{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ln,s=ln,r=bn,o=Mr,a=In,l=Si,c=i.DEFAULT_ANISOTROPY,h=_n){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:$p++}),this.uuid=si(),this.name="",this.source=new Bo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Te(0,0),this.repeat=new Te(1,1),this.center=new Te(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ht,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(mr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===zi?ut:_n),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Qu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Gn:e.x=e.x-Math.floor(e.x);break;case ln:e.x=e.x<0?0:1;break;case wl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Gn:e.y=e.y-Math.floor(e.y);break;case ln:e.y=e.y<0?0:1;break;case wl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return mr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===ut?zi:lf}set encoding(e){mr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===zi?ut:_n}};Mn.DEFAULT_IMAGE=null;Mn.DEFAULT_MAPPING=Qu;Mn.DEFAULT_ANISOTROPY=1;var $t=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],g=l[9],x=l[2],p=l[6],m=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(g+p)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(c+1)/2,_=(d+1)/2,A=(m+1)/2,S=(h+f)/4,T=(u+x)/4,D=(g+p)/4;return y>_&&y>A?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=S/n,r=T/n):_>A?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=S/s,r=D/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=T/r,s=D/r),this.set(n,s,r,t),this}let M=Math.sqrt((p-g)*(p-g)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(M)<.001&&(M=1),this.x=(p-g)/M,this.y=(u-x)/M,this.z=(f-h)/M,this.w=Math.acos((c+d+m-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Cl=class extends Ti{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new $t(0,0,e,t),this.scissorTest=!1,this.viewport=new $t(0,0,e,t);let s={width:e,height:t,depth:1};n.encoding!==void 0&&(mr("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===zi?ut:_n),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:bn,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new Mn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(e,t,n=1){(this.width!==e||this.height!==t||this.depth!==n)&&(this.width=e,this.height=t,this.depth=n,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Bo(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},oi=class extends Cl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ho=class extends Mn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=an,this.minFilter=an,this.wrapR=ln,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Pl=class extends Mn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=an,this.minFilter=an,this.wrapR=ln,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Vn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],g=r[o+2],x=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=g,e[t+3]=x;return}if(u!==x||l!==f||c!==d||h!==g){let p=1-a,m=l*f+c*d+h*g+u*x,M=m>=0?1:-1,y=1-m*m;if(y>Number.EPSILON){let A=Math.sqrt(y),S=Math.atan2(A,m*M);p=Math.sin(p*S)/A,a=Math.sin(a*S)/A}let _=a*M;if(l=l*p+f*_,c=c*p+d*_,h=h*p+g*_,u=u*p+x*_,p===1-a){let A=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=A,c*=A,h*=A,u*=A}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return e[t]=a*g+h*u+l*d-c*f,e[t+1]=l*g+h*f+c*u-a*d,e[t+2]=c*g+h*d+a*f-l*u,e[t+3]=h*g-a*u-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),f=l(n/2),d=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Jt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,f=Math.sin(t*h)/c;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=Math.random(),t=Math.sqrt(1-e),n=Math.sqrt(e),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(t*Math.cos(s),n*Math.sin(r),n*Math.cos(r),t*Math.sin(s))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(tu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(tu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ja.copy(this).projectOnVector(e),this.sub(Ja)}reflect(e){return this.sub(Ja.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Jt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,n=Math.sqrt(1-e**2);return this.x=n*Math.cos(t),this.y=n*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ja=new B,tu=new Vn,ai=class{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Rn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Rn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Rn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Rn):Rn.fromBufferAttribute(r,o),Rn.applyMatrix4(e.matrixWorld),this.expandByPoint(Rn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),jr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),jr.copy(n.boundingBox)),jr.applyMatrix4(e.matrixWorld),this.union(jr)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,Rn),Rn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(or),Qr.subVectors(this.max,or),ss.subVectors(e.a,or),rs.subVectors(e.b,or),os.subVectors(e.c,or),pi.subVectors(rs,ss),mi.subVectors(os,rs),Pi.subVectors(ss,os);let t=[0,-pi.z,pi.y,0,-mi.z,mi.y,0,-Pi.z,Pi.y,pi.z,0,-pi.x,mi.z,0,-mi.x,Pi.z,0,-Pi.x,-pi.y,pi.x,0,-mi.y,mi.x,0,-Pi.y,Pi.x,0];return!$a(t,ss,rs,os,Qr)||(t=[1,0,0,0,1,0,0,0,1],!$a(t,ss,rs,os,Qr))?!1:(eo.crossVectors(pi,mi),t=[eo.x,eo.y,eo.z],$a(t,ss,rs,os,Qr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Rn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Rn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Kn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Kn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Kn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Kn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Kn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Kn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Kn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Kn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Kn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Kn=[new B,new B,new B,new B,new B,new B,new B,new B],Rn=new B,jr=new ai,ss=new B,rs=new B,os=new B,pi=new B,mi=new B,Pi=new B,or=new B,Qr=new B,eo=new B,Ii=new B;function $a(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ii.fromArray(i,r);let a=s.x*Math.abs(Ii.x)+s.y*Math.abs(Ii.y)+s.z*Math.abs(Ii.z),l=e.dot(Ii),c=t.dot(Ii),h=n.dot(Ii);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var jp=new ai,ar=new B,ja=new B,li=class{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):jp.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ar.subVectors(e,this.center);let t=ar.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(ar,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ja.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ar.copy(e.center).add(ja)),this.expandByPoint(ar.copy(e.center).sub(ja))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Jn=new B,Qa=new B,to=new B,gi=new B,el=new B,no=new B,tl=new B,Sr=class{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Jn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Jn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Jn.copy(this.origin).addScaledVector(this.direction,t),Jn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Qa.copy(e).add(t).multiplyScalar(.5),to.copy(t).sub(e).normalize(),gi.copy(this.origin).sub(Qa);let r=e.distanceTo(t)*.5,o=-this.direction.dot(to),a=gi.dot(this.direction),l=-gi.dot(to),c=gi.lengthSq(),h=Math.abs(1-o*o),u,f,d,g;if(h>0)if(u=o*l-a,f=o*a-l,g=r*h,u>=0)if(f>=-g)if(f<=g){let x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Qa).addScaledVector(to,f),d}intersectSphere(e,t){Jn.subVectors(e.center,this.origin);let n=Jn.dot(this.direction),s=Jn.dot(Jn)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Jn)!==null}intersectTriangle(e,t,n,s,r){el.subVectors(t,e),no.subVectors(n,e),tl.crossVectors(el,no);let o=this.direction.dot(tl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;gi.subVectors(this.origin,e);let l=a*this.direction.dot(no.crossVectors(gi,no));if(l<0)return null;let c=a*this.direction.dot(el.cross(gi));if(c<0||l+c>o)return null;let h=-a*gi.dot(tl);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},yt=class i{constructor(e,t,n,s,r,o,a,l,c,h,u,f,d,g,x,p){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,u,f,d,g,x,p)}set(e,t,n,s,r,o,a,l,c,h,u,f,d,g,x,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=g,m[11]=x,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/as.setFromMatrixColumn(e,0).length(),r=1/as.setFromMatrixColumn(e,1).length(),o=1/as.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,d=o*u,g=a*h,x=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+g*c,t[5]=f-x*c,t[9]=-a*l,t[2]=x-f*c,t[6]=g+d*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*h,d=l*u,g=c*h,x=c*u;t[0]=f+x*a,t[4]=g*a-d,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-g,t[6]=x+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*h,d=l*u,g=c*h,x=c*u;t[0]=f-x*a,t[4]=-o*u,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*h,t[9]=x-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*h,d=o*u,g=a*h,x=a*u;t[0]=l*h,t[4]=g*c-d,t[8]=f*c+x,t[1]=l*u,t[5]=x*c+f,t[9]=d*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,d=o*c,g=a*l,x=a*c;t[0]=l*h,t[4]=x-f*u,t[8]=g*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=d*u+g,t[10]=f-x*u}else if(e.order==="XZY"){let f=o*l,d=o*c,g=a*l,x=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+x,t[5]=o*h,t[9]=d*u-g,t[2]=g*u-d,t[6]=a*h,t[10]=x*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Qp,e,e0)}lookAt(e,t,n){let s=this.elements;return pn.subVectors(e,t),pn.lengthSq()===0&&(pn.z=1),pn.normalize(),xi.crossVectors(n,pn),xi.lengthSq()===0&&(Math.abs(n.z)===1?pn.x+=1e-4:pn.z+=1e-4,pn.normalize(),xi.crossVectors(n,pn)),xi.normalize(),io.crossVectors(pn,xi),s[0]=xi.x,s[4]=io.x,s[8]=pn.x,s[1]=xi.y,s[5]=io.y,s[9]=pn.y,s[2]=xi.z,s[6]=io.z,s[10]=pn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],x=n[6],p=n[10],m=n[14],M=n[3],y=n[7],_=n[11],A=n[15],S=s[0],T=s[4],D=s[8],v=s[12],b=s[1],R=s[5],I=s[9],Y=s[13],L=s[2],N=s[6],H=s[10],Z=s[14],X=s[3],J=s[7],q=s[11],G=s[15];return r[0]=o*S+a*b+l*L+c*X,r[4]=o*T+a*R+l*N+c*J,r[8]=o*D+a*I+l*H+c*q,r[12]=o*v+a*Y+l*Z+c*G,r[1]=h*S+u*b+f*L+d*X,r[5]=h*T+u*R+f*N+d*J,r[9]=h*D+u*I+f*H+d*q,r[13]=h*v+u*Y+f*Z+d*G,r[2]=g*S+x*b+p*L+m*X,r[6]=g*T+x*R+p*N+m*J,r[10]=g*D+x*I+p*H+m*q,r[14]=g*v+x*Y+p*Z+m*G,r[3]=M*S+y*b+_*L+A*X,r[7]=M*T+y*R+_*N+A*J,r[11]=M*D+y*I+_*H+A*q,r[15]=M*v+y*Y+_*Z+A*G,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],d=e[14],g=e[3],x=e[7],p=e[11],m=e[15];return g*(+r*l*u-s*c*u-r*a*f+n*c*f+s*a*d-n*l*d)+x*(+t*l*d-t*c*f+r*o*f-s*o*d+s*c*h-r*l*h)+p*(+t*c*u-t*a*d-r*o*u+n*o*d+r*a*h-n*c*h)+m*(-s*a*h-t*l*u+t*a*f+s*o*u-n*o*f+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],d=e[11],g=e[12],x=e[13],p=e[14],m=e[15],M=u*p*c-x*f*c+x*l*d-a*p*d-u*l*m+a*f*m,y=g*f*c-h*p*c-g*l*d+o*p*d+h*l*m-o*f*m,_=h*x*c-g*u*c+g*a*d-o*x*d-h*a*m+o*u*m,A=g*u*l-h*x*l-g*a*f+o*x*f+h*a*p-o*u*p,S=t*M+n*y+s*_+r*A;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/S;return e[0]=M*T,e[1]=(x*f*r-u*p*r-x*s*d+n*p*d+u*s*m-n*f*m)*T,e[2]=(a*p*r-x*l*r+x*s*c-n*p*c-a*s*m+n*l*m)*T,e[3]=(u*l*r-a*f*r-u*s*c+n*f*c+a*s*d-n*l*d)*T,e[4]=y*T,e[5]=(h*p*r-g*f*r+g*s*d-t*p*d-h*s*m+t*f*m)*T,e[6]=(g*l*r-o*p*r-g*s*c+t*p*c+o*s*m-t*l*m)*T,e[7]=(o*f*r-h*l*r+h*s*c-t*f*c-o*s*d+t*l*d)*T,e[8]=_*T,e[9]=(g*u*r-h*x*r-g*n*d+t*x*d+h*n*m-t*u*m)*T,e[10]=(o*x*r-g*a*r+g*n*c-t*x*c-o*n*m+t*a*m)*T,e[11]=(h*a*r-o*u*r-h*n*c+t*u*c+o*n*d-t*a*d)*T,e[12]=A*T,e[13]=(h*x*s-g*u*s+g*n*f-t*x*f-h*n*p+t*u*p)*T,e[14]=(g*a*s-o*x*s-g*n*l+t*x*l+o*n*p-t*a*p)*T,e[15]=(o*u*s-h*a*s+h*n*l-t*u*l-o*n*f+t*a*f)*T,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,g=r*u,x=o*h,p=o*u,m=a*u,M=l*c,y=l*h,_=l*u,A=n.x,S=n.y,T=n.z;return s[0]=(1-(x+m))*A,s[1]=(d+_)*A,s[2]=(g-y)*A,s[3]=0,s[4]=(d-_)*S,s[5]=(1-(f+m))*S,s[6]=(p+M)*S,s[7]=0,s[8]=(g+y)*T,s[9]=(p-M)*T,s[10]=(1-(f+x))*T,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=as.set(s[0],s[1],s[2]).length(),o=as.set(s[4],s[5],s[6]).length(),a=as.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Cn.copy(this);let c=1/r,h=1/o,u=1/a;return Cn.elements[0]*=c,Cn.elements[1]*=c,Cn.elements[2]*=c,Cn.elements[4]*=h,Cn.elements[5]*=h,Cn.elements[6]*=h,Cn.elements[8]*=u,Cn.elements[9]*=u,Cn.elements[10]*=u,t.setFromRotationMatrix(Cn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=ii){let l=this.elements,c=2*r/(t-e),h=2*r/(n-s),u=(t+e)/(t-e),f=(n+s)/(n-s),d,g;if(a===ii)d=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Fo)d=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=ii){let l=this.elements,c=1/(t-e),h=1/(n-s),u=1/(o-r),f=(t+e)*c,d=(n+s)*h,g,x;if(a===ii)g=(o+r)*u,x=-2*u;else if(a===Fo)g=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},as=new B,Cn=new yt,Qp=new B(0,0,0),e0=new B(1,1,1),xi=new B,io=new B,pn=new B,nu=new yt,iu=new Vn,Ds=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(Jt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Jt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Jt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Jt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Jt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Jt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return nu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(nu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return iu.setFromEuler(this),this.setFromQuaternion(iu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ds.DEFAULT_ORDER="XYZ";var Go=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},t0=0,su=new B,ls=new Vn,$n=new yt,so=new B,lr=new B,n0=new B,i0=new Vn,ru=new B(1,0,0),ou=new B(0,1,0),au=new B(0,0,1),s0={type:"added"},r0={type:"removed"},Tt=class i extends Ti{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:t0++}),this.uuid=si(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new B,t=new Ds,n=new Vn,s=new B(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new yt},normalMatrix:{value:new ht}}),this.matrix=new yt,this.matrixWorld=new yt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Go,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ls.setFromAxisAngle(e,t),this.quaternion.multiply(ls),this}rotateOnWorldAxis(e,t){return ls.setFromAxisAngle(e,t),this.quaternion.premultiply(ls),this}rotateX(e){return this.rotateOnAxis(ru,e)}rotateY(e){return this.rotateOnAxis(ou,e)}rotateZ(e){return this.rotateOnAxis(au,e)}translateOnAxis(e,t){return su.copy(e).applyQuaternion(this.quaternion),this.position.add(su.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ru,e)}translateY(e){return this.translateOnAxis(ou,e)}translateZ(e){return this.translateOnAxis(au,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4($n.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?so.copy(e):so.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),lr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?$n.lookAt(lr,so,this.up):$n.lookAt(so,lr,this.up),this.quaternion.setFromRotationMatrix($n),s&&($n.extractRotation(s.matrixWorld),ls.setFromRotationMatrix($n),this.quaternion.premultiply(ls.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?this:(e&&e.isObject3D&&(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(s0)),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(r0)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),$n.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),$n.multiply(e.parent.matrixWorld)),e.applyMatrix4($n),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lr,e,n0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lr,i0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++){let r=t[n];(r.matrixWorldAutoUpdate===!0||e===!0)&&r.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++){let a=s[r];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Tt.DEFAULT_UP=new B(0,1,0);Tt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Tt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Pn=new B,jn=new B,nl=new B,Qn=new B,cs=new B,hs=new B,lu=new B,il=new B,sl=new B,rl=new B,ro=!1,Ui=class i{constructor(e=new B,t=new B,n=new B){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Pn.subVectors(e,t),s.cross(Pn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Pn.subVectors(s,t),jn.subVectors(n,t),nl.subVectors(e,t);let o=Pn.dot(Pn),a=Pn.dot(jn),l=Pn.dot(nl),c=jn.dot(jn),h=jn.dot(nl),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,g=(o*h-a*l)*f;return r.set(1-d-g,g,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Qn)===null?!1:Qn.x>=0&&Qn.y>=0&&Qn.x+Qn.y<=1}static getUV(e,t,n,s,r,o,a,l){return ro===!1&&(ro=!0),this.getInterpolation(e,t,n,s,r,o,a,l)}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,Qn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Qn.x),l.addScaledVector(o,Qn.y),l.addScaledVector(a,Qn.z),l)}static isFrontFacing(e,t,n,s){return Pn.subVectors(n,t),jn.subVectors(e,t),Pn.cross(jn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Pn.subVectors(this.c,this.b),jn.subVectors(this.a,this.b),Pn.cross(jn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,n,s,r){return ro===!1&&(ro=!0),i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;cs.subVectors(s,n),hs.subVectors(r,n),il.subVectors(e,n);let l=cs.dot(il),c=hs.dot(il);if(l<=0&&c<=0)return t.copy(n);sl.subVectors(e,s);let h=cs.dot(sl),u=hs.dot(sl);if(h>=0&&u<=h)return t.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(cs,o);rl.subVectors(e,r);let d=cs.dot(rl),g=hs.dot(rl);if(g>=0&&d<=g)return t.copy(r);let x=d*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(hs,a);let p=h*g-d*u;if(p<=0&&u-h>=0&&d-g>=0)return lu.subVectors(r,s),a=(u-h)/(u-h+(d-g)),t.copy(s).addScaledVector(lu,a);let m=1/(p+x+f);return o=x*m,a=f*m,t.copy(n).addScaledVector(cs,o).addScaledVector(hs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},uf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},yi={h:0,s:0,l:0},oo={h:0,s:0,l:0};function ol(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Xe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ut){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Mt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=Mt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Mt.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=Mt.workingColorSpace){if(e=qp(e,1),t=Jt(t,0,1),n=Jt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=ol(o,r,e+1/3),this.g=ol(o,r,e),this.b=ol(o,r,e-1/3)}return Mt.toWorkingColorSpace(this,s),this}setStyle(e,t=ut){function n(r){r!==void 0&&parseFloat(r)<1}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ut){let n=uf[e.toLowerCase()];return n!==void 0&&this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Rs(e.r),this.g=Rs(e.g),this.b=Rs(e.b),this}copyLinearToSRGB(e){return this.r=Za(e.r),this.g=Za(e.g),this.b=Za(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ut){return Mt.fromWorkingColorSpace(nn.copy(this),e),Math.round(Jt(nn.r*255,0,255))*65536+Math.round(Jt(nn.g*255,0,255))*256+Math.round(Jt(nn.b*255,0,255))}getHexString(e=ut){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Mt.workingColorSpace){Mt.fromWorkingColorSpace(nn.copy(this),t);let n=nn.r,s=nn.g,r=nn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Mt.workingColorSpace){return Mt.fromWorkingColorSpace(nn.copy(this),t),e.r=nn.r,e.g=nn.g,e.b=nn.b,e}getStyle(e=ut){Mt.fromWorkingColorSpace(nn.copy(this),e);let t=nn.r,n=nn.g,s=nn.b;return e!==ut?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(yi),this.setHSL(yi.h+e,yi.s+t,yi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(yi),e.getHSL(oo);let n=Ya(yi.h,oo.h,t),s=Ya(yi.s,oo.s,t),r=Ya(yi.l,oo.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},nn=new Xe;Xe.NAMES=uf;var o0=0,Ln=class extends Ti{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:o0++}),this.uuid=si(),this.name="",this.type="Material",this.blending=Es,this.side=wi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ml,this.blendDst=vl,this.blendEquation=ki,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xe(0,0,0),this.blendAlpha=0,this.depthFunc=Io,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Kh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ns,this.stencilZFail=ns,this.stencilZPass=ns,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0)continue;let s=this[t];s!==void 0&&(s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Es&&(n.blending=this.blending),this.side!==wi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ml&&(n.blendSrc=this.blendSrc),this.blendDst!==vl&&(n.blendDst=this.blendDst),this.blendEquation!==ki&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Io&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Kh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ns&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ns&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ns&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},pt=class extends Ln{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=mc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Gt=new B,ao=new Te,nt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Tl,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=_i,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ao.fromBufferAttribute(this,t),ao.applyMatrix3(e),this.setXY(t,ao.x,ao.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix3(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix4(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyNormalMatrix(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.transformDirection(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ni(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=St(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ni(t,this.array)),t}setX(e,t){return this.normalized&&(t=St(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ni(t,this.array)),t}setY(e,t){return this.normalized&&(t=St(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ni(t,this.array)),t}setZ(e,t){return this.normalized&&(t=St(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ni(t,this.array)),t}setW(e,t){return this.normalized&&(t=St(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=St(t,this.array),n=St(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=St(t,this.array),n=St(n,this.array),s=St(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=St(t,this.array),n=St(n,this.array),s=St(s,this.array),r=St(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Tl&&(e.usage=this.usage),e}};var Vo=class extends nt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Wo=class extends nt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var mt=class extends nt{constructor(e,t,n){super(new Float32Array(e),t,n)}};var a0=0,yn=new yt,al=new Tt,us=new B,mn=new ai,cr=new ai,Kt=new B,gt=class i extends Ti{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:a0++}),this.uuid=si(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(hf(e)?Wo:Vo)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ht().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return yn.makeRotationFromQuaternion(e),this.applyMatrix4(yn),this}rotateX(e){return yn.makeRotationX(e),this.applyMatrix4(yn),this}rotateY(e){return yn.makeRotationY(e),this.applyMatrix4(yn),this}rotateZ(e){return yn.makeRotationZ(e),this.applyMatrix4(yn),this}translate(e,t,n){return yn.makeTranslation(e,t,n),this.applyMatrix4(yn),this}scale(e,t,n){return yn.makeScale(e,t,n),this.applyMatrix4(yn),this}lookAt(e){return al.lookAt(e),al.updateMatrix(),this.applyMatrix4(al.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(us).negate(),this.translate(us.x,us.y,us.z),this}setFromPoints(e){let t=[];for(let n=0,s=e.length;n<s;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new mt(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ai);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];mn.setFromBufferAttribute(r),this.morphTargetsRelative?(Kt.addVectors(this.boundingBox.min,mn.min),this.boundingBox.expandByPoint(Kt),Kt.addVectors(this.boundingBox.max,mn.max),this.boundingBox.expandByPoint(Kt)):(this.boundingBox.expandByPoint(mn.min),this.boundingBox.expandByPoint(mn.max))}}else this.boundingBox.makeEmpty();isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new li);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){this.boundingSphere.set(new B,1/0);return}if(e){let n=this.boundingSphere.center;if(mn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];cr.setFromBufferAttribute(a),this.morphTargetsRelative?(Kt.addVectors(mn.min,cr.min),mn.expandByPoint(Kt),Kt.addVectors(mn.max,cr.max),mn.expandByPoint(Kt)):(mn.expandByPoint(cr.min),mn.expandByPoint(cr.max))}mn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Kt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Kt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Kt.fromBufferAttribute(a,c),l&&(us.fromBufferAttribute(e,c),Kt.add(us)),s=Math.max(s,n.distanceToSquared(Kt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return;let n=e.array,s=t.position.array,r=t.normal.array,o=t.uv.array,a=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new nt(new Float32Array(4*a),4));let l=this.getAttribute("tangent").array,c=[],h=[];for(let b=0;b<a;b++)c[b]=new B,h[b]=new B;let u=new B,f=new B,d=new B,g=new Te,x=new Te,p=new Te,m=new B,M=new B;function y(b,R,I){u.fromArray(s,b*3),f.fromArray(s,R*3),d.fromArray(s,I*3),g.fromArray(o,b*2),x.fromArray(o,R*2),p.fromArray(o,I*2),f.sub(u),d.sub(u),x.sub(g),p.sub(g);let Y=1/(x.x*p.y-p.x*x.y);isFinite(Y)&&(m.copy(f).multiplyScalar(p.y).addScaledVector(d,-x.y).multiplyScalar(Y),M.copy(d).multiplyScalar(x.x).addScaledVector(f,-p.x).multiplyScalar(Y),c[b].add(m),c[R].add(m),c[I].add(m),h[b].add(M),h[R].add(M),h[I].add(M))}let _=this.groups;_.length===0&&(_=[{start:0,count:n.length}]);for(let b=0,R=_.length;b<R;++b){let I=_[b],Y=I.start,L=I.count;for(let N=Y,H=Y+L;N<H;N+=3)y(n[N+0],n[N+1],n[N+2])}let A=new B,S=new B,T=new B,D=new B;function v(b){T.fromArray(r,b*3),D.copy(T);let R=c[b];A.copy(R),A.sub(T.multiplyScalar(T.dot(R))).normalize(),S.crossVectors(D,R);let Y=S.dot(h[b])<0?-1:1;l[b*4]=A.x,l[b*4+1]=A.y,l[b*4+2]=A.z,l[b*4+3]=Y}for(let b=0,R=_.length;b<R;++b){let I=_[b],Y=I.start,L=I.count;for(let N=Y,H=Y+L;N<H;N+=3)v(n[N+0]),v(n[N+1]),v(n[N+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new nt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new B,r=new B,o=new B,a=new B,l=new B,c=new B,h=new B,u=new B;if(e)for(let f=0,d=e.count;f<d;f+=3){let g=e.getX(f+0),x=e.getX(f+1),p=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,p),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,p),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Kt.fromBufferAttribute(e,t),Kt.normalize(),e.setXYZ(t,Kt.x,Kt.y,Kt.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,g=0;for(let x=0,p=l.length;x<p;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*h;for(let m=0;m<h;m++)f[g++]=c[d++]}return new nt(f,h,u)}if(this.index===null)return this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=e(f,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},cu=new yt,Li=new Sr,lo=new li,hu=new B,fs=new B,ds=new B,ps=new B,ll=new B,co=new B,ho=new Te,uo=new Te,fo=new Te,uu=new B,fu=new B,du=new B,po=new B,mo=new B,We=class extends Tt{constructor(e=new gt,t=new pt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){co.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(ll.fromBufferAttribute(u,e),o?co.addScaledVector(ll,h):co.addScaledVector(ll.sub(t),h))}t.add(co)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),lo.copy(n.boundingSphere),lo.applyMatrix4(r),Li.copy(e.ray).recast(e.near),!(lo.containsPoint(Li.origin)===!1&&(Li.intersectSphere(lo,hu)===null||Li.origin.distanceToSquared(hu)>(e.far-e.near)**2))&&(cu.copy(r).invert(),Li.copy(e.ray).applyMatrix4(cu),!(n.boundingBox!==null&&Li.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Li)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let p=f[g],m=o[p.materialIndex],M=Math.max(p.start,d.start),y=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let _=M,A=y;_<A;_+=3){let S=a.getX(_),T=a.getX(_+1),D=a.getX(_+2);s=go(this,m,e,n,c,h,u,S,T,D),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let p=g,m=x;p<m;p+=3){let M=a.getX(p),y=a.getX(p+1),_=a.getX(p+2);s=go(this,o,e,n,c,h,u,M,y,_),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let p=f[g],m=o[p.materialIndex],M=Math.max(p.start,d.start),y=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let _=M,A=y;_<A;_+=3){let S=_,T=_+1,D=_+2;s=go(this,m,e,n,c,h,u,S,T,D),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let p=g,m=x;p<m;p+=3){let M=p,y=p+1,_=p+2;s=go(this,o,e,n,c,h,u,M,y,_),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function l0(i,e,t,n,s,r,o,a){let l;if(e.side===sn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===wi,a),l===null)return null;mo.copy(a),mo.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(mo);return c<t.near||c>t.far?null:{distance:c,point:mo.clone(),object:i}}function go(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,fs),i.getVertexPosition(l,ds),i.getVertexPosition(c,ps);let h=l0(i,e,t,n,fs,ds,ps,po);if(h){s&&(ho.fromBufferAttribute(s,a),uo.fromBufferAttribute(s,l),fo.fromBufferAttribute(s,c),h.uv=Ui.getInterpolation(po,fs,ds,ps,ho,uo,fo,new Te)),r&&(ho.fromBufferAttribute(r,a),uo.fromBufferAttribute(r,l),fo.fromBufferAttribute(r,c),h.uv1=Ui.getInterpolation(po,fs,ds,ps,ho,uo,fo,new Te),h.uv2=h.uv1),o&&(uu.fromBufferAttribute(o,a),fu.fromBufferAttribute(o,l),du.fromBufferAttribute(o,c),h.normal=Ui.getInterpolation(po,fs,ds,ps,uu,fu,du,new B),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new B,materialIndex:0};Ui.getNormal(fs,ds,ps,u.normal),h.face=u}return h}var Ye=class i extends gt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new mt(c,3)),this.setAttribute("normal",new mt(h,3)),this.setAttribute("uv",new mt(u,2));function g(x,p,m,M,y,_,A,S,T,D,v){let b=_/T,R=A/D,I=_/2,Y=A/2,L=S/2,N=T+1,H=D+1,Z=0,X=0,J=new B;for(let q=0;q<H;q++){let G=q*R-Y;for(let ne=0;ne<N;ne++){let K=ne*b-I;J[x]=K*M,J[p]=G*y,J[m]=L,c.push(J.x,J.y,J.z),J[x]=0,J[p]=0,J[m]=S>0?1:-1,h.push(J.x,J.y,J.z),u.push(ne/T),u.push(1-q/D),Z+=1}}for(let q=0;q<D;q++)for(let G=0;G<T;G++){let ne=f+G+N*q,K=f+G+N*(q+1),z=f+(G+1)+N*(q+1),ae=f+(G+1)+N*q;l.push(ne,K,ae),l.push(K,z,ae),X+=6}a.addGroup(d,X,v),d+=X,f+=Z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ns(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?e[t][n]=null:e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function on(i){let e={};for(let t=0;t<i.length;t++){let n=Ns(i[t]);for(let s in n)e[s]=n[s]}return e}function c0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function ff(i){return i.getRenderTarget()===null?i.outputColorSpace:Mt.workingColorSpace}var h0={clone:Ns,merge:on},u0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,f0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ci=class extends Ln{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=u0,this.fragmentShader=f0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ns(e.uniforms),this.uniformsGroups=c0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Xo=class extends Tt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new yt,this.projectionMatrix=new yt,this.projectionMatrixInverse=new yt,this.coordinateSystem=ii}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Qt=class extends Xo{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=El*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Xa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return El*2*Math.atan(Math.tan(Xa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Xa*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ms=-90,gs=1,Il=class extends Tt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Qt(ms,gs,e,t);s.layers=this.layers,this.add(s);let r=new Qt(ms,gs,e,t);r.layers=this.layers,this.add(r);let o=new Qt(ms,gs,e,t);o.layers=this.layers,this.add(o);let a=new Qt(ms,gs,e,t);a.layers=this.layers,this.add(a);let l=new Qt(ms,gs,e,t);l.layers=this.layers,this.add(l);let c=new Qt(ms,gs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===ii)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Fo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Yo=class extends Mn{constructor(e,t,n,s,r,o,a,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:Ps,super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ll=class extends oi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];t.encoding!==void 0&&(mr("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===zi?ut:_n),this.texture=new Yo(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:bn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ye(5,5,5),r=new ci({name:"CubemapFromEquirect",uniforms:Ns(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:sn,blending:Mi});r.uniforms.tEquirect.value=t;let o=new We(s,r),a=t.minFilter;return t.minFilter===Mr&&(t.minFilter=bn),new Il(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},cl=new B,d0=new B,p0=new ht,ti=class{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=cl.subVectors(n,t).cross(d0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(cl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||p0.getNormalMatrix(e),s=this.coplanarPoint(cl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Di=new li,xo=new B,wr=class{constructor(e=new ti,t=new ti,n=new ti,s=new ti,r=new ti,o=new ti){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ii){let n=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],f=s[7],d=s[8],g=s[9],x=s[10],p=s[11],m=s[12],M=s[13],y=s[14],_=s[15];if(n[0].setComponents(l-r,f-c,p-d,_-m).normalize(),n[1].setComponents(l+r,f+c,p+d,_+m).normalize(),n[2].setComponents(l+o,f+h,p+g,_+M).normalize(),n[3].setComponents(l-o,f-h,p-g,_-M).normalize(),n[4].setComponents(l-a,f-u,p-x,_-y).normalize(),t===ii)n[5].setComponents(l+a,f+u,p+x,_+y).normalize();else if(t===Fo)n[5].setComponents(a,u,x,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Di.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Di.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Di)}intersectsSprite(e){return Di.center.set(0,0,0),Di.radius=.7071067811865476,Di.applyMatrix4(e.matrixWorld),this.intersectsSphere(Di)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(xo.x=s.normal.x>0?e.max.x:e.min.x,xo.y=s.normal.y>0?e.max.y:e.min.y,xo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(xo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function df(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function m0(i,e){let t=e.isWebGL2,n=new WeakMap;function s(c,h){let u=c.array,f=c.usage,d=u.byteLength,g=i.createBuffer();i.bindBuffer(h,g),i.bufferData(h,u,f),c.onUploadCallback();let x;if(u instanceof Float32Array)x=i.FLOAT;else if(u instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(t)x=i.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else x=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)x=i.SHORT;else if(u instanceof Uint32Array)x=i.UNSIGNED_INT;else if(u instanceof Int32Array)x=i.INT;else if(u instanceof Int8Array)x=i.BYTE;else if(u instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:g,type:x,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:d}}function r(c,h,u){let f=h.array,d=h._updateRange,g=h.updateRanges;if(i.bindBuffer(u,c),d.count===-1&&g.length===0&&i.bufferSubData(u,0,f),g.length!==0){for(let x=0,p=g.length;x<p;x++){let m=g[x];t?i.bufferSubData(u,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count):i.bufferSubData(u,m.start*f.BYTES_PER_ELEMENT,f.subarray(m.start,m.start+m.count))}h.clearUpdateRanges()}d.count!==-1&&(t?i.bufferSubData(u,d.offset*f.BYTES_PER_ELEMENT,f,d.offset,d.count):i.bufferSubData(u,d.offset*f.BYTES_PER_ELEMENT,f.subarray(d.offset,d.offset+d.count)),d.count=-1),h.onUploadCallback()}function o(c){return c.isInterleavedBufferAttribute&&(c=c.data),n.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let h=n.get(c);h&&(i.deleteBuffer(h.buffer),n.delete(c))}function l(c,h){if(c.isGLBufferAttribute){let f=n.get(c);(!f||f.version<c.version)&&n.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);let u=n.get(c);if(u===void 0)n.set(c,s(c,h));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(u.buffer,c,h),u.version=c.version}}return{get:o,remove:a,update:l}}var Bt=class i extends gt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=e/a,f=t/l,d=[],g=[],x=[],p=[];for(let m=0;m<h;m++){let M=m*f-o;for(let y=0;y<c;y++){let _=y*u-r;g.push(_,-M,0),x.push(0,0,1),p.push(y/a),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let M=0;M<a;M++){let y=M+c*m,_=M+c*(m+1),A=M+1+c*(m+1),S=M+1+c*m;d.push(y,_,S),d.push(_,A,S)}this.setIndex(d),this.setAttribute("position",new mt(g,3)),this.setAttribute("normal",new mt(x,3)),this.setAttribute("uv",new mt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},g0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,x0=`#ifdef USE_ALPHAHASH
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
#endif`,y0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,b0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_0=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,M0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,v0=`#ifdef USE_AOMAP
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
#endif`,S0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,w0=`#ifdef USE_BATCHING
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
#endif`,T0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,A0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,E0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,R0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,C0=`#ifdef USE_IRIDESCENCE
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
#endif`,P0=`#ifdef USE_BUMPMAP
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
#endif`,I0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,L0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,D0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,N0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,k0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,U0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,F0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,O0=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,z0=`#define PI 3.141592653589793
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
} // validated`,B0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,H0=`vec3 transformedNormal = objectNormal;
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
#endif`,G0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,V0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,W0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,X0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Y0="gl_FragColor = linearToOutputTexel( gl_FragColor );",q0=`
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
}`,Z0=`#ifdef USE_ENVMAP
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
#endif`,K0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,J0=`#ifdef USE_ENVMAP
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
#endif`,$0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,j0=`#ifdef USE_ENVMAP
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
#endif`,Q0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,em=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,tm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,nm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,im=`#ifdef USE_GRADIENTMAP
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
}`,sm=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,rm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,om=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,am=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lm=`uniform bool receiveShadow;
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
#endif`,cm=`#ifdef USE_ENVMAP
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
#endif`,hm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,um=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,fm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,dm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,pm=`PhysicalMaterial material;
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
#endif`,mm=`struct PhysicalMaterial {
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
}`,gm=`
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
#endif`,xm=`#if defined( RE_IndirectDiffuse )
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
#endif`,ym=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,bm=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,_m=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Mm=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,vm=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,Sm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,wm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Tm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Am=`#if defined( USE_POINTS_UV )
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
#endif`,Em=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Rm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Cm=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Pm=`#ifdef USE_MORPHNORMALS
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
#endif`,Im=`#ifdef USE_MORPHTARGETS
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
#endif`,Lm=`#ifdef USE_MORPHTARGETS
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
#endif`,Dm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Nm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,km=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Um=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Om=`#ifdef USE_NORMALMAP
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
#endif`,zm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Bm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Hm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Gm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Vm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Wm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Xm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ym=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,qm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Zm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Km=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Jm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,$m=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,jm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Qm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,eg=`float getShadowMask() {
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
}`,tg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ng=`#ifdef USE_SKINNING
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
#endif`,ig=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,sg=`#ifdef USE_SKINNING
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
#endif`,rg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,og=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ag=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,lg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,cg=`#ifdef USE_TRANSMISSION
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
#endif`,hg=`#ifdef USE_TRANSMISSION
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
#endif`,ug=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,mg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,gg=`uniform sampler2D t2D;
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
}`,xg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,bg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_g=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mg=`#include <common>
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
}`,vg=`#if DEPTH_PACKING == 3200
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
}`,Sg=`#define DISTANCE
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
}`,wg=`#define DISTANCE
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
}`,Tg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ag=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Eg=`uniform float scale;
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
}`,Rg=`uniform vec3 diffuse;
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
}`,Cg=`#include <common>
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
}`,Pg=`uniform vec3 diffuse;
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
}`,Ig=`#define LAMBERT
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
}`,Lg=`#define LAMBERT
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
}`,Dg=`#define MATCAP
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
}`,Ng=`#define MATCAP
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
}`,kg=`#define NORMAL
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
}`,Ug=`#define NORMAL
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
}`,Fg=`#define PHONG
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
}`,Og=`#define PHONG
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
}`,zg=`#define STANDARD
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
}`,Bg=`#define STANDARD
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
}`,Hg=`#define TOON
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
}`,Gg=`#define TOON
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
}`,Vg=`uniform float size;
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
}`,Wg=`uniform vec3 diffuse;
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
}`,Xg=`#include <common>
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
}`,Yg=`uniform vec3 color;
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
}`,qg=`uniform float rotation;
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
}`,Zg=`uniform vec3 diffuse;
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
}`,lt={alphahash_fragment:g0,alphahash_pars_fragment:x0,alphamap_fragment:y0,alphamap_pars_fragment:b0,alphatest_fragment:_0,alphatest_pars_fragment:M0,aomap_fragment:v0,aomap_pars_fragment:S0,batching_pars_vertex:w0,batching_vertex:T0,begin_vertex:A0,beginnormal_vertex:E0,bsdfs:R0,iridescence_fragment:C0,bumpmap_pars_fragment:P0,clipping_planes_fragment:I0,clipping_planes_pars_fragment:L0,clipping_planes_pars_vertex:D0,clipping_planes_vertex:N0,color_fragment:k0,color_pars_fragment:U0,color_pars_vertex:F0,color_vertex:O0,common:z0,cube_uv_reflection_fragment:B0,defaultnormal_vertex:H0,displacementmap_pars_vertex:G0,displacementmap_vertex:V0,emissivemap_fragment:W0,emissivemap_pars_fragment:X0,colorspace_fragment:Y0,colorspace_pars_fragment:q0,envmap_fragment:Z0,envmap_common_pars_fragment:K0,envmap_pars_fragment:J0,envmap_pars_vertex:$0,envmap_physical_pars_fragment:cm,envmap_vertex:j0,fog_vertex:Q0,fog_pars_vertex:em,fog_fragment:tm,fog_pars_fragment:nm,gradientmap_pars_fragment:im,lightmap_fragment:sm,lightmap_pars_fragment:rm,lights_lambert_fragment:om,lights_lambert_pars_fragment:am,lights_pars_begin:lm,lights_toon_fragment:hm,lights_toon_pars_fragment:um,lights_phong_fragment:fm,lights_phong_pars_fragment:dm,lights_physical_fragment:pm,lights_physical_pars_fragment:mm,lights_fragment_begin:gm,lights_fragment_maps:xm,lights_fragment_end:ym,logdepthbuf_fragment:bm,logdepthbuf_pars_fragment:_m,logdepthbuf_pars_vertex:Mm,logdepthbuf_vertex:vm,map_fragment:Sm,map_pars_fragment:wm,map_particle_fragment:Tm,map_particle_pars_fragment:Am,metalnessmap_fragment:Em,metalnessmap_pars_fragment:Rm,morphcolor_vertex:Cm,morphnormal_vertex:Pm,morphtarget_pars_vertex:Im,morphtarget_vertex:Lm,normal_fragment_begin:Dm,normal_fragment_maps:Nm,normal_pars_fragment:km,normal_pars_vertex:Um,normal_vertex:Fm,normalmap_pars_fragment:Om,clearcoat_normal_fragment_begin:zm,clearcoat_normal_fragment_maps:Bm,clearcoat_pars_fragment:Hm,iridescence_pars_fragment:Gm,opaque_fragment:Vm,packing:Wm,premultiplied_alpha_fragment:Xm,project_vertex:Ym,dithering_fragment:qm,dithering_pars_fragment:Zm,roughnessmap_fragment:Km,roughnessmap_pars_fragment:Jm,shadowmap_pars_fragment:$m,shadowmap_pars_vertex:jm,shadowmap_vertex:Qm,shadowmask_pars_fragment:eg,skinbase_vertex:tg,skinning_pars_vertex:ng,skinning_vertex:ig,skinnormal_vertex:sg,specularmap_fragment:rg,specularmap_pars_fragment:og,tonemapping_fragment:ag,tonemapping_pars_fragment:lg,transmission_fragment:cg,transmission_pars_fragment:hg,uv_pars_fragment:ug,uv_pars_vertex:fg,uv_vertex:dg,worldpos_vertex:pg,background_vert:mg,background_frag:gg,backgroundCube_vert:xg,backgroundCube_frag:yg,cube_vert:bg,cube_frag:_g,depth_vert:Mg,depth_frag:vg,distanceRGBA_vert:Sg,distanceRGBA_frag:wg,equirect_vert:Tg,equirect_frag:Ag,linedashed_vert:Eg,linedashed_frag:Rg,meshbasic_vert:Cg,meshbasic_frag:Pg,meshlambert_vert:Ig,meshlambert_frag:Lg,meshmatcap_vert:Dg,meshmatcap_frag:Ng,meshnormal_vert:kg,meshnormal_frag:Ug,meshphong_vert:Fg,meshphong_frag:Og,meshphysical_vert:zg,meshphysical_frag:Bg,meshtoon_vert:Hg,meshtoon_frag:Gg,points_vert:Vg,points_frag:Wg,shadow_vert:Xg,shadow_frag:Yg,sprite_vert:qg,sprite_frag:Zg},ke={common:{diffuse:{value:new Xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ht},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ht}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ht},normalScale:{value:new Te(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0},uvTransform:{value:new ht}},sprite:{diffuse:{value:new Xe(16777215)},opacity:{value:1},center:{value:new Te(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ht},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0}}},Hn={basic:{uniforms:on([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.fog]),vertexShader:lt.meshbasic_vert,fragmentShader:lt.meshbasic_frag},lambert:{uniforms:on([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,ke.lights,{emissive:{value:new Xe(0)}}]),vertexShader:lt.meshlambert_vert,fragmentShader:lt.meshlambert_frag},phong:{uniforms:on([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,ke.lights,{emissive:{value:new Xe(0)},specular:{value:new Xe(1118481)},shininess:{value:30}}]),vertexShader:lt.meshphong_vert,fragmentShader:lt.meshphong_frag},standard:{uniforms:on([ke.common,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.roughnessmap,ke.metalnessmap,ke.fog,ke.lights,{emissive:{value:new Xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag},toon:{uniforms:on([ke.common,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.gradientmap,ke.fog,ke.lights,{emissive:{value:new Xe(0)}}]),vertexShader:lt.meshtoon_vert,fragmentShader:lt.meshtoon_frag},matcap:{uniforms:on([ke.common,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,{matcap:{value:null}}]),vertexShader:lt.meshmatcap_vert,fragmentShader:lt.meshmatcap_frag},points:{uniforms:on([ke.points,ke.fog]),vertexShader:lt.points_vert,fragmentShader:lt.points_frag},dashed:{uniforms:on([ke.common,ke.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:lt.linedashed_vert,fragmentShader:lt.linedashed_frag},depth:{uniforms:on([ke.common,ke.displacementmap]),vertexShader:lt.depth_vert,fragmentShader:lt.depth_frag},normal:{uniforms:on([ke.common,ke.bumpmap,ke.normalmap,ke.displacementmap,{opacity:{value:1}}]),vertexShader:lt.meshnormal_vert,fragmentShader:lt.meshnormal_frag},sprite:{uniforms:on([ke.sprite,ke.fog]),vertexShader:lt.sprite_vert,fragmentShader:lt.sprite_frag},background:{uniforms:{uvTransform:{value:new ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:lt.background_vert,fragmentShader:lt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:lt.backgroundCube_vert,fragmentShader:lt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:lt.cube_vert,fragmentShader:lt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:lt.equirect_vert,fragmentShader:lt.equirect_frag},distanceRGBA:{uniforms:on([ke.common,ke.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:lt.distanceRGBA_vert,fragmentShader:lt.distanceRGBA_frag},shadow:{uniforms:on([ke.lights,ke.fog,{color:{value:new Xe(0)},opacity:{value:1}}]),vertexShader:lt.shadow_vert,fragmentShader:lt.shadow_frag}};Hn.physical={uniforms:on([Hn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ht},clearcoatNormalScale:{value:new Te(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ht},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ht},sheen:{value:0},sheenColor:{value:new Xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ht},transmissionSamplerSize:{value:new Te},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ht},attenuationDistance:{value:0},attenuationColor:{value:new Xe(0)},specularColor:{value:new Xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ht},anisotropyVector:{value:new Te},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ht}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag};var yo={r:0,b:0,g:0};function Kg(i,e,t,n,s,r,o){let a=new Xe(0),l=r===!0?0:1,c,h,u=null,f=0,d=null;function g(p,m){let M=!1,y=m.isScene===!0?m.background:null;y&&y.isTexture&&(y=(m.backgroundBlurriness>0?t:e).get(y)),y===null?x(a,l):y&&y.isColor&&(x(y,1),M=!0);let _=i.xr.getEnvironmentBlendMode();_==="additive"?n.buffers.color.setClear(0,0,0,1,o):_==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||M)&&i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil),y&&(y.isCubeTexture||y.mapping===ua)?(h===void 0&&(h=new We(new Ye(1,1,1),new ci({name:"BackgroundCubeMaterial",uniforms:Ns(Hn.backgroundCube.uniforms),vertexShader:Hn.backgroundCube.vertexShader,fragmentShader:Hn.backgroundCube.fragmentShader,side:sn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,S,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=m.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,h.material.toneMapped=Mt.getTransfer(y.colorSpace)!==Ct,(u!==y||f!==y.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=y,f=y.version,d=i.toneMapping),h.layers.enableAll(),p.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new We(new Bt(2,2),new ci({name:"BackgroundMaterial",uniforms:Ns(Hn.background.uniforms),vertexShader:Hn.background.vertexShader,fragmentShader:Hn.background.fragmentShader,side:wi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,c.material.toneMapped=Mt.getTransfer(y.colorSpace)!==Ct,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||f!==y.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=y,f=y.version,d=i.toneMapping),c.layers.enableAll(),p.unshift(c,c.geometry,c.material,0,0,null))}function x(p,m){p.getRGB(yo,ff(i)),n.buffers.color.setClear(yo.r,yo.g,yo.b,m,o)}return{getClearColor:function(){return a},setClearColor:function(p,m=1){a.set(p),l=m,x(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(p){l=p,x(a,l)},render:g}}function Jg(i,e,t,n){let s=i.getParameter(i.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:e.get("OES_vertex_array_object"),o=n.isWebGL2||r!==null,a={},l=p(null),c=l,h=!1;function u(L,N,H,Z,X){let J=!1;if(o){let q=x(Z,H,N);c!==q&&(c=q,d(c.object)),J=m(L,Z,H,X),J&&M(L,Z,H,X)}else{let q=N.wireframe===!0;(c.geometry!==Z.id||c.program!==H.id||c.wireframe!==q)&&(c.geometry=Z.id,c.program=H.id,c.wireframe=q,J=!0)}X!==null&&t.update(X,i.ELEMENT_ARRAY_BUFFER),(J||h)&&(h=!1,D(L,N,H,Z),X!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(X).buffer))}function f(){return n.isWebGL2?i.createVertexArray():r.createVertexArrayOES()}function d(L){return n.isWebGL2?i.bindVertexArray(L):r.bindVertexArrayOES(L)}function g(L){return n.isWebGL2?i.deleteVertexArray(L):r.deleteVertexArrayOES(L)}function x(L,N,H){let Z=H.wireframe===!0,X=a[L.id];X===void 0&&(X={},a[L.id]=X);let J=X[N.id];J===void 0&&(J={},X[N.id]=J);let q=J[Z];return q===void 0&&(q=p(f()),J[Z]=q),q}function p(L){let N=[],H=[],Z=[];for(let X=0;X<s;X++)N[X]=0,H[X]=0,Z[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:H,attributeDivisors:Z,object:L,attributes:{},index:null}}function m(L,N,H,Z){let X=c.attributes,J=N.attributes,q=0,G=H.getAttributes();for(let ne in G)if(G[ne].location>=0){let z=X[ne],ae=J[ne];if(ae===void 0&&(ne==="instanceMatrix"&&L.instanceMatrix&&(ae=L.instanceMatrix),ne==="instanceColor"&&L.instanceColor&&(ae=L.instanceColor)),z===void 0||z.attribute!==ae||ae&&z.data!==ae.data)return!0;q++}return c.attributesNum!==q||c.index!==Z}function M(L,N,H,Z){let X={},J=N.attributes,q=0,G=H.getAttributes();for(let ne in G)if(G[ne].location>=0){let z=J[ne];z===void 0&&(ne==="instanceMatrix"&&L.instanceMatrix&&(z=L.instanceMatrix),ne==="instanceColor"&&L.instanceColor&&(z=L.instanceColor));let ae={};ae.attribute=z,z&&z.data&&(ae.data=z.data),X[ne]=ae,q++}c.attributes=X,c.attributesNum=q,c.index=Z}function y(){let L=c.newAttributes;for(let N=0,H=L.length;N<H;N++)L[N]=0}function _(L){A(L,0)}function A(L,N){let H=c.newAttributes,Z=c.enabledAttributes,X=c.attributeDivisors;H[L]=1,Z[L]===0&&(i.enableVertexAttribArray(L),Z[L]=1),X[L]!==N&&((n.isWebGL2?i:e.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](L,N),X[L]=N)}function S(){let L=c.newAttributes,N=c.enabledAttributes;for(let H=0,Z=N.length;H<Z;H++)N[H]!==L[H]&&(i.disableVertexAttribArray(H),N[H]=0)}function T(L,N,H,Z,X,J,q){q===!0?i.vertexAttribIPointer(L,N,H,X,J):i.vertexAttribPointer(L,N,H,Z,X,J)}function D(L,N,H,Z){if(n.isWebGL2===!1&&(L.isInstancedMesh||Z.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;y();let X=Z.attributes,J=H.getAttributes(),q=N.defaultAttributeValues;for(let G in J){let ne=J[G];if(ne.location>=0){let K=X[G];if(K===void 0&&(G==="instanceMatrix"&&L.instanceMatrix&&(K=L.instanceMatrix),G==="instanceColor"&&L.instanceColor&&(K=L.instanceColor)),K!==void 0){let z=K.normalized,ae=K.itemSize,_e=t.get(K);if(_e===void 0)continue;let he=_e.buffer,Me=_e.type,Ce=_e.bytesPerElement,Pe=n.isWebGL2===!0&&(Me===i.INT||Me===i.UNSIGNED_INT||K.gpuType===ef);if(K.isInterleavedBufferAttribute){let qe=K.data,F=qe.stride,Ae=K.offset;if(qe.isInstancedInterleavedBuffer){for(let te=0;te<ne.locationSize;te++)A(ne.location+te,qe.meshPerAttribute);L.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=qe.meshPerAttribute*qe.count)}else for(let te=0;te<ne.locationSize;te++)_(ne.location+te);i.bindBuffer(i.ARRAY_BUFFER,he);for(let te=0;te<ne.locationSize;te++)T(ne.location+te,ae/ne.locationSize,Me,z,F*Ce,(Ae+ae/ne.locationSize*te)*Ce,Pe)}else{if(K.isInstancedBufferAttribute){for(let qe=0;qe<ne.locationSize;qe++)A(ne.location+qe,K.meshPerAttribute);L.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let qe=0;qe<ne.locationSize;qe++)_(ne.location+qe);i.bindBuffer(i.ARRAY_BUFFER,he);for(let qe=0;qe<ne.locationSize;qe++)T(ne.location+qe,ae/ne.locationSize,Me,z,ae*Ce,ae/ne.locationSize*qe*Ce,Pe)}}else if(q!==void 0){let z=q[G];if(z!==void 0)switch(z.length){case 2:i.vertexAttrib2fv(ne.location,z);break;case 3:i.vertexAttrib3fv(ne.location,z);break;case 4:i.vertexAttrib4fv(ne.location,z);break;default:i.vertexAttrib1fv(ne.location,z)}}}}S()}function v(){I();for(let L in a){let N=a[L];for(let H in N){let Z=N[H];for(let X in Z)g(Z[X].object),delete Z[X];delete N[H]}delete a[L]}}function b(L){if(a[L.id]===void 0)return;let N=a[L.id];for(let H in N){let Z=N[H];for(let X in Z)g(Z[X].object),delete Z[X];delete N[H]}delete a[L.id]}function R(L){for(let N in a){let H=a[N];if(H[L.id]===void 0)continue;let Z=H[L.id];for(let X in Z)g(Z[X].object),delete Z[X];delete H[L.id]}}function I(){Y(),h=!0,c!==l&&(c=l,d(c.object))}function Y(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:u,reset:I,resetDefaultState:Y,dispose:v,releaseStatesOfGeometry:b,releaseStatesOfProgram:R,initAttributes:y,enableAttribute:_,disableUnusedAttributes:S}}function $g(i,e,t,n){let s=n.isWebGL2,r;function o(h){r=h}function a(h,u){i.drawArrays(r,h,u),t.update(u,r,1)}function l(h,u,f){if(f===0)return;let d,g;if(s)d=i,g="drawArraysInstanced";else if(d=e.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",d===null)return;d[g](r,h,u,f),t.update(u,r,f)}function c(h,u,f){if(f===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<f;g++)this.render(h[g],u[g]);else{d.multiDrawArraysWEBGL(r,h,0,u,0,f);let g=0;for(let x=0;x<f;x++)g+=u[x];t.update(g,r,1)}}this.setMode=o,this.render=a,this.renderInstances=l,this.renderMultiDraw=c}function jg(i,e,t){let n;function s(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let T=e.get("EXT_texture_filter_anisotropic");n=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=typeof WebGL2RenderingContext<"u"&&i.constructor.name==="WebGL2RenderingContext",a=t.precision!==void 0?t.precision:"highp",l=r(a);l!==a&&(a=l);let c=o||e.has("WEBGL_draw_buffers"),h=t.logarithmicDepthBuffer===!0,u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),f=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),p=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),m=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),y=f>0,_=o||e.has("OES_texture_float"),A=y&&_,S=o?i.getParameter(i.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:c,getMaxAnisotropy:s,getMaxPrecision:r,precision:a,logarithmicDepthBuffer:h,maxTextures:u,maxVertexTextures:f,maxTextureSize:d,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:p,maxVaryings:m,maxFragmentUniforms:M,vertexTextures:y,floatFragmentTextures:_,floatVertexTextures:A,maxSamples:S}}function Qg(i){let e=this,t=null,n=0,s=!1,r=!1,o=new ti,a=new ht,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,x=u.clipIntersection,p=u.clipShadows,m=i.get(u);if(!s||g===null||g.length===0||r&&!p)r?h(null):c();else{let M=r?0:n,y=M*4,_=m.clippingState||null;l.value=_,_=h(g,f,y,d);for(let A=0;A!==y;++A)_[A]=t[A];m.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,g){let x=u!==null?u.length:0,p=null;if(x!==0){if(p=l.value,g!==!0||p===null){let m=d+x*4,M=f.matrixWorldInverse;a.getNormalMatrix(M),(p===null||p.length<m)&&(p=new Float32Array(m));for(let y=0,_=d;y!==x;++y,_+=4)o.copy(u[y]).applyMatrix4(M,a),o.normal.toArray(p,_),p[_+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,p}}function e1(i){let e=new WeakMap;function t(o,a){return a===_r?o.mapping=Ps:a===Sl&&(o.mapping=Is),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===_r||a===Sl)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Ll(l.height/2);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var qo=class extends Xo{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ss=4,pu=[.125,.215,.35,.446,.526,.582],ws=20,hl=new qo,mu=new Xe,ul=null,fl=0,dl=0,Ni=(1+Math.sqrt(5))/2,xs=1/Ni,gu=[new B(1,1,1),new B(-1,1,1),new B(1,1,-1),new B(-1,1,-1),new B(0,Ni,xs),new B(0,Ni,-xs),new B(xs,0,Ni),new B(-xs,0,Ni),new B(Ni,xs,0),new B(-Ni,xs,0)],Zo=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){ul=this._renderer.getRenderTarget(),fl=this._renderer.getActiveCubeFace(),dl=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=bu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=yu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ul,fl,dl),e.scissorTest=!1,bo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ps||e.mapping===Is?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ul=this._renderer.getRenderTarget(),fl=this._renderer.getActiveCubeFace(),dl=this._renderer.getActiveMipmapLevel();let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:bn,minFilter:bn,generateMipmaps:!1,type:vr,format:In,colorSpace:ri,depthBuffer:!1},s=xu(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=xu(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=t1(r)),this._blurMaterial=n1(r,e,t)}return s}_compileMaterial(e){let t=new We(this._lodPlanes[0],e);this._renderer.compile(t,hl)}_sceneToCubeUV(e,t,n,s){let a=new Qt(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(mu),h.toneMapping=vi,h.autoClear=!1;let d=new pt({name:"PMREM.Background",side:sn,depthWrite:!1,depthTest:!1}),g=new We(new Ye,d),x=!1,p=e.background;p?p.isColor&&(d.color.copy(p),e.background=null,x=!0):(d.color.copy(mu),x=!0);for(let m=0;m<6;m++){let M=m%3;M===0?(a.up.set(0,l[m],0),a.lookAt(c[m],0,0)):M===1?(a.up.set(0,0,l[m]),a.lookAt(0,c[m],0)):(a.up.set(0,l[m],0),a.lookAt(0,0,c[m]));let y=this._cubeSize;bo(s,M*y,m>2?y:0,y,y),h.setRenderTarget(s),x&&h.render(g,a),h.render(e,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=u,e.background=p}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Ps||e.mapping===Is;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=bu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=yu());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new We(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;bo(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,hl)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=gu[(s-1)%gu.length];this._blur(e,s-1,s,r,o)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial,h=3,u=new We(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*ws-1),x=r/g,p=isFinite(r)?1+Math.floor(h*x):ws;p>ws;let m=[],M=0;for(let T=0;T<ws;++T){let D=T/x,v=Math.exp(-D*D/2);m.push(v),T===0?M+=v:T<p&&(M+=2*v)}for(let T=0;T<m.length;T++)m[T]=m[T]/M;f.envMap.value=e.texture,f.samples.value=p,f.weights.value=m,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:y}=this;f.dTheta.value=g,f.mipInt.value=y-n;let _=this._sizeLods[s],A=3*_*(s>y-Ss?s-y+Ss:0),S=4*(this._cubeSize-_);bo(t,A,S,3*_,2*_),l.setRenderTarget(t),l.render(u,hl)}};function t1(i){let e=[],t=[],n=[],s=i,r=i-Ss+1+pu.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>i-Ss?l=pu[o-i+Ss-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,x=3,p=2,m=1,M=new Float32Array(x*g*d),y=new Float32Array(p*g*d),_=new Float32Array(m*g*d);for(let S=0;S<d;S++){let T=S%3*2/3-1,D=S>2?0:-1,v=[T,D,0,T+2/3,D,0,T+2/3,D+1,0,T,D,0,T+2/3,D+1,0,T,D+1,0];M.set(v,x*g*S),y.set(f,p*g*S);let b=[S,S,S,S,S,S];_.set(b,m*g*S)}let A=new gt;A.setAttribute("position",new nt(M,x)),A.setAttribute("uv",new nt(y,p)),A.setAttribute("faceIndex",new nt(_,m)),e.push(A),s>Ss&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function xu(i,e,t){let n=new oi(i,e,t);return n.texture.mapping=ua,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function bo(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function n1(i,e,t){let n=new Float32Array(ws),s=new B(0,1,0);return new ci({name:"SphericalGaussianBlur",defines:{n:ws,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:bc(),fragmentShader:`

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
		`,blending:Mi,depthTest:!1,depthWrite:!1})}function yu(){return new ci({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:bc(),fragmentShader:`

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
		`,blending:Mi,depthTest:!1,depthWrite:!1})}function bu(){return new ci({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:bc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Mi,depthTest:!1,depthWrite:!1})}function bc(){return`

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
	`}function i1(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===_r||l===Sl,h=l===Ps||l===Is;if(c||h)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let u=e.get(a);return t===null&&(t=new Zo(i)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),e.set(a,u),u.texture}else{if(e.has(a))return e.get(a).texture;{let u=a.image;if(c&&u&&u.height>0||h&&u&&s(u)){t===null&&(t=new Zo(i));let f=c?t.fromEquirectangular(a):t.fromCubemap(a);return e.set(a,f),a.addEventListener("dispose",r),f.texture}else return null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function s1(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(n){n.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(n){let s=t(n);return s}}}function r1(i,e,t,n){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);for(let g in f.morphAttributes){let x=f.morphAttributes[g];for(let p=0,m=x.length;p<m;p++)e.remove(x[p])}f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function l(u){let f=u.attributes;for(let g in f)e.update(f[g],i.ARRAY_BUFFER);let d=u.morphAttributes;for(let g in d){let x=d[g];for(let p=0,m=x.length;p<m;p++)e.update(x[p],i.ARRAY_BUFFER)}}function c(u){let f=[],d=u.index,g=u.attributes.position,x=0;if(d!==null){let M=d.array;x=d.version;for(let y=0,_=M.length;y<_;y+=3){let A=M[y+0],S=M[y+1],T=M[y+2];f.push(A,S,S,T,T,A)}}else if(g!==void 0){let M=g.array;x=g.version;for(let y=0,_=M.length/3-1;y<_;y+=3){let A=y+0,S=y+1,T=y+2;f.push(A,S,S,T,T,A)}}else return;let p=new(hf(f)?Wo:Vo)(f,1);p.version=x;let m=r.get(u);m&&e.remove(m),r.set(u,p)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function o1(i,e,t,n){let s=n.isWebGL2,r;function o(d){r=d}let a,l;function c(d){a=d.type,l=d.bytesPerElement}function h(d,g){i.drawElements(r,g,a,d*l),t.update(g,r,1)}function u(d,g,x){if(x===0)return;let p,m;if(s)p=i,m="drawElementsInstanced";else if(p=e.get("ANGLE_instanced_arrays"),m="drawElementsInstancedANGLE",p===null)return;p[m](r,g,a,d*l,x),t.update(g,r,x)}function f(d,g,x){if(x===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<x;m++)this.render(d[m]/l,g[m]);else{p.multiDrawElementsWEBGL(r,g,0,a,d,0,x);let m=0;for(let M=0;M<x;M++)m+=g[M];t.update(m,r,1)}}this.setMode=o,this.setIndex=c,this.render=h,this.renderInstances=u,this.renderMultiDraw=f}function a1(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function l1(i,e){return i[0]-e[0]}function c1(i,e){return Math.abs(e[1])-Math.abs(i[1])}function h1(i,e,t){let n={},s=new Float32Array(8),r=new WeakMap,o=new $t,a=[];for(let c=0;c<8;c++)a[c]=[c,0];function l(c,h,u){let f=c.morphTargetInfluences;if(e.isWebGL2===!0){let d=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,g=d!==void 0?d.length:0,x=r.get(h);if(x===void 0||x.count!==g){let L=function(){I.dispose(),r.delete(h),h.removeEventListener("dispose",L)};x!==void 0&&x.texture.dispose();let M=h.morphAttributes.position!==void 0,y=h.morphAttributes.normal!==void 0,_=h.morphAttributes.color!==void 0,A=h.morphAttributes.position||[],S=h.morphAttributes.normal||[],T=h.morphAttributes.color||[],D=0;M===!0&&(D=1),y===!0&&(D=2),_===!0&&(D=3);let v=h.attributes.position.count*D,b=1;v>e.maxTextureSize&&(b=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let R=new Float32Array(v*b*4*g),I=new Ho(R,v,b,g);I.type=_i,I.needsUpdate=!0;let Y=D*4;for(let N=0;N<g;N++){let H=A[N],Z=S[N],X=T[N],J=v*b*4*N;for(let q=0;q<H.count;q++){let G=q*Y;M===!0&&(o.fromBufferAttribute(H,q),R[J+G+0]=o.x,R[J+G+1]=o.y,R[J+G+2]=o.z,R[J+G+3]=0),y===!0&&(o.fromBufferAttribute(Z,q),R[J+G+4]=o.x,R[J+G+5]=o.y,R[J+G+6]=o.z,R[J+G+7]=0),_===!0&&(o.fromBufferAttribute(X,q),R[J+G+8]=o.x,R[J+G+9]=o.y,R[J+G+10]=o.z,R[J+G+11]=X.itemSize===4?o.w:1)}}x={count:g,texture:I,size:new Te(v,b)},r.set(h,x),h.addEventListener("dispose",L)}let p=0;for(let M=0;M<f.length;M++)p+=f[M];let m=h.morphTargetsRelative?1:1-p;u.getUniforms().setValue(i,"morphTargetBaseInfluence",m),u.getUniforms().setValue(i,"morphTargetInfluences",f),u.getUniforms().setValue(i,"morphTargetsTexture",x.texture,t),u.getUniforms().setValue(i,"morphTargetsTextureSize",x.size)}else{let d=f===void 0?0:f.length,g=n[h.id];if(g===void 0||g.length!==d){g=[];for(let y=0;y<d;y++)g[y]=[y,0];n[h.id]=g}for(let y=0;y<d;y++){let _=g[y];_[0]=y,_[1]=f[y]}g.sort(c1);for(let y=0;y<8;y++)y<d&&g[y][1]?(a[y][0]=g[y][0],a[y][1]=g[y][1]):(a[y][0]=Number.MAX_SAFE_INTEGER,a[y][1]=0);a.sort(l1);let x=h.morphAttributes.position,p=h.morphAttributes.normal,m=0;for(let y=0;y<8;y++){let _=a[y],A=_[0],S=_[1];A!==Number.MAX_SAFE_INTEGER&&S?(x&&h.getAttribute("morphTarget"+y)!==x[A]&&h.setAttribute("morphTarget"+y,x[A]),p&&h.getAttribute("morphNormal"+y)!==p[A]&&h.setAttribute("morphNormal"+y,p[A]),s[y]=S,m+=S):(x&&h.hasAttribute("morphTarget"+y)===!0&&h.deleteAttribute("morphTarget"+y),p&&h.hasAttribute("morphNormal"+y)===!0&&h.deleteAttribute("morphNormal"+y),s[y]=0)}let M=h.morphTargetsRelative?1:1-m;u.getUniforms().setValue(i,"morphTargetBaseInfluence",M),u.getUniforms().setValue(i,"morphTargetInfluences",s)}}return{update:l}}function u1(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var Ko=class extends Mn{constructor(e,t,n,s,r,o,a,l,c,h){if(h=h!==void 0?h:Oi,h!==Oi&&h!==Ls)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Oi&&(n=bi),n===void 0&&h===Ls&&(n=Fi),super(null,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:an,this.minFilter=l!==void 0?l:an,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},pf=new Mn,mf=new Ko(1,1);mf.compareFunction=cf;var gf=new Ho,xf=new Pl,yf=new Yo,_u=[],Mu=[],vu=new Float32Array(16),Su=new Float32Array(9),wu=new Float32Array(4);function Hs(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=_u[s];if(r===void 0&&(r=new Float32Array(s),_u[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Yt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function qt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function da(i,e){let t=Mu[e];t===void 0&&(t=new Int32Array(e),Mu[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function f1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function d1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;i.uniform2fv(this.addr,e),qt(t,e)}}function p1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Yt(t,e))return;i.uniform3fv(this.addr,e),qt(t,e)}}function m1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;i.uniform4fv(this.addr,e),qt(t,e)}}function g1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Yt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),qt(t,e)}else{if(Yt(t,n))return;wu.set(n),i.uniformMatrix2fv(this.addr,!1,wu),qt(t,n)}}function x1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Yt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),qt(t,e)}else{if(Yt(t,n))return;Su.set(n),i.uniformMatrix3fv(this.addr,!1,Su),qt(t,n)}}function y1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Yt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),qt(t,e)}else{if(Yt(t,n))return;vu.set(n),i.uniformMatrix4fv(this.addr,!1,vu),qt(t,n)}}function b1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function _1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;i.uniform2iv(this.addr,e),qt(t,e)}}function M1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Yt(t,e))return;i.uniform3iv(this.addr,e),qt(t,e)}}function v1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;i.uniform4iv(this.addr,e),qt(t,e)}}function S1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function w1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;i.uniform2uiv(this.addr,e),qt(t,e)}}function T1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Yt(t,e))return;i.uniform3uiv(this.addr,e),qt(t,e)}}function A1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;i.uniform4uiv(this.addr,e),qt(t,e)}}function E1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r=this.type===i.SAMPLER_2D_SHADOW?mf:pf;t.setTexture2D(e||r,s)}function R1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||xf,s)}function C1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||yf,s)}function P1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||gf,s)}function I1(i){switch(i){case 5126:return f1;case 35664:return d1;case 35665:return p1;case 35666:return m1;case 35674:return g1;case 35675:return x1;case 35676:return y1;case 5124:case 35670:return b1;case 35667:case 35671:return _1;case 35668:case 35672:return M1;case 35669:case 35673:return v1;case 5125:return S1;case 36294:return w1;case 36295:return T1;case 36296:return A1;case 35678:case 36198:case 36298:case 36306:case 35682:return E1;case 35679:case 36299:case 36307:return R1;case 35680:case 36300:case 36308:case 36293:return C1;case 36289:case 36303:case 36311:case 36292:return P1}}function L1(i,e){i.uniform1fv(this.addr,e)}function D1(i,e){let t=Hs(e,this.size,2);i.uniform2fv(this.addr,t)}function N1(i,e){let t=Hs(e,this.size,3);i.uniform3fv(this.addr,t)}function k1(i,e){let t=Hs(e,this.size,4);i.uniform4fv(this.addr,t)}function U1(i,e){let t=Hs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function F1(i,e){let t=Hs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function O1(i,e){let t=Hs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function z1(i,e){i.uniform1iv(this.addr,e)}function B1(i,e){i.uniform2iv(this.addr,e)}function H1(i,e){i.uniform3iv(this.addr,e)}function G1(i,e){i.uniform4iv(this.addr,e)}function V1(i,e){i.uniform1uiv(this.addr,e)}function W1(i,e){i.uniform2uiv(this.addr,e)}function X1(i,e){i.uniform3uiv(this.addr,e)}function Y1(i,e){i.uniform4uiv(this.addr,e)}function q1(i,e,t){let n=this.cache,s=e.length,r=da(t,s);Yt(n,r)||(i.uniform1iv(this.addr,r),qt(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||pf,r[o])}function Z1(i,e,t){let n=this.cache,s=e.length,r=da(t,s);Yt(n,r)||(i.uniform1iv(this.addr,r),qt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||xf,r[o])}function K1(i,e,t){let n=this.cache,s=e.length,r=da(t,s);Yt(n,r)||(i.uniform1iv(this.addr,r),qt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||yf,r[o])}function J1(i,e,t){let n=this.cache,s=e.length,r=da(t,s);Yt(n,r)||(i.uniform1iv(this.addr,r),qt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||gf,r[o])}function $1(i){switch(i){case 5126:return L1;case 35664:return D1;case 35665:return N1;case 35666:return k1;case 35674:return U1;case 35675:return F1;case 35676:return O1;case 5124:case 35670:return z1;case 35667:case 35671:return B1;case 35668:case 35672:return H1;case 35669:case 35673:return G1;case 5125:return V1;case 36294:return W1;case 36295:return X1;case 36296:return Y1;case 35678:case 36198:case 36298:case 36306:case 35682:return q1;case 35679:case 36299:case 36307:return Z1;case 35680:case 36300:case 36308:case 36293:return K1;case 36289:case 36303:case 36311:case 36292:return J1}}var Dl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=I1(t.type)}},Nl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=$1(t.type)}},kl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},pl=/(\w+)(\])?(\[|\.)?/g;function Tu(i,e){i.seq.push(e),i.map[e.id]=e}function j1(i,e,t){let n=i.name,s=n.length;for(pl.lastIndex=0;;){let r=pl.exec(n),o=pl.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Tu(t,c===void 0?new Dl(a,i,e):new Nl(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new kl(a),Tu(t,u)),t=u}}}var Cs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);j1(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Au(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Q1=37297,ex=0;function tx(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}function nx(i){let e=Mt.getPrimaries(Mt.workingColorSpace),t=Mt.getPrimaries(i),n;switch(e===t?n="":e===Uo&&t===ko?n="LinearDisplayP3ToLinearSRGB":e===ko&&t===Uo&&(n="LinearSRGBToLinearDisplayP3"),i){case ri:case fa:return[n,"LinearTransferOETF"];case ut:case yc:return[n,"sRGBTransferOETF"];default:return[n,"LinearTransferOETF"]}}function Eu(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+tx(i.getShaderSource(e),o)}else return s}function ix(i,e){let t=nx(e);return`vec4 ${i}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function sx(i,e){let t;switch(e){case Sp:t="Linear";break;case wp:t="Reinhard";break;case Tp:t="OptimizedCineon";break;case Nr:t="ACESFilmic";break;case Ep:t="AgX";break;case Ap:t="Custom";break;default:t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function rx(i){return[i.extensionDerivatives||i.envMapCubeUVHeight||i.bumpMap||i.normalMapTangentSpace||i.clearcoatNormalMap||i.flatShading||i.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(i.extensionFragDepth||i.logarithmicDepthBuffer)&&i.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",i.extensionDrawBuffers&&i.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(i.extensionShaderTextureLOD||i.envMap||i.transmission)&&i.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Ts).join(`
`)}function ox(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Ts).join(`
`)}function ax(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function lx(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Ts(i){return i!==""}function Ru(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Cu(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var cx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ul(i){return i.replace(cx,ux)}var hx=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function ux(i,e){let t=lt[e];if(t===void 0){let n=hx.get(e);if(n!==void 0)t=lt[n];else throw new Error("Can not resolve #include <"+e+">")}return Ul(t)}var fx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Pu(i){return i.replace(fx,dx)}function dx(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Iu(i){let e="precision "+i.precision+` float;
precision `+i.precision+" int;";return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function px(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===ju?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===pc?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ei&&(e="SHADOWMAP_TYPE_VSM"),e}function mx(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ps:case Is:e="ENVMAP_TYPE_CUBE";break;case ua:e="ENVMAP_TYPE_CUBE_UV";break}return e}function gx(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Is&&(e="ENVMAP_MODE_REFRACTION"),e}function xx(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case mc:e="ENVMAP_BLENDING_MULTIPLY";break;case Mp:e="ENVMAP_BLENDING_MIX";break;case vp:e="ENVMAP_BLENDING_ADD";break}return e}function yx(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function bx(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=px(t),c=mx(t),h=gx(t),u=xx(t),f=yx(t),d=t.isWebGL2?"":rx(t),g=ox(t),x=ax(r),p=s.createProgram(),m,M,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Ts).join(`
`),m.length>0&&(m+=`
`),M=[d,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Ts).join(`
`),M.length>0&&(M+=`
`)):(m=[Iu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ts).join(`
`),M=[d,Iu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==vi?"#define TONE_MAPPING":"",t.toneMapping!==vi?lt.tonemapping_pars_fragment:"",t.toneMapping!==vi?sx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",lt.colorspace_pars_fragment,ix("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ts).join(`
`)),o=Ul(o),o=Ru(o,t),o=Cu(o,t),a=Ul(a),a=Ru(a,t),a=Cu(a,t),o=Pu(o),a=Pu(a),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,M=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===Jh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Jh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+M);let _=y+m+o,A=y+M+a,S=Au(s,s.VERTEX_SHADER,_),T=Au(s,s.FRAGMENT_SHADER,A);s.attachShader(p,S),s.attachShader(p,T),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function D(I){if(i.debug.checkShaderErrors){let Y=s.getProgramInfoLog(p).trim(),L=s.getShaderInfoLog(S).trim(),N=s.getShaderInfoLog(T).trim(),H=!0,Z=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,S,T);else{let X=Eu(s,S,"vertex"),J=Eu(s,T,"fragment")}else Y!==""||(L===""||N==="")&&(Z=!1);Z&&(I.diagnostics={runnable:H,programLog:Y,vertexShader:{log:L,prefix:m},fragmentShader:{log:N,prefix:M}})}s.deleteShader(S),s.deleteShader(T),v=new Cs(s,p),b=lx(s,p)}let v;this.getUniforms=function(){return v===void 0&&D(this),v};let b;this.getAttributes=function(){return b===void 0&&D(this),b};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(p,Q1)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ex++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=S,this.fragmentShader=T,this}var _x=0,Fl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Ol(e),t.set(e,n)),n}},Ol=class{constructor(e){this.id=_x++,this.code=e,this.usedTimes=0}};function Mx(i,e,t,n,s,r,o){let a=new Go,l=new Fl,c=[],h=s.isWebGL2,u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(v){return v===0?"uv":`uv${v}`}function p(v,b,R,I,Y){let L=I.fog,N=Y.geometry,H=v.isMeshStandardMaterial?I.environment:null,Z=(v.isMeshStandardMaterial?t:e).get(v.envMap||H),X=Z&&Z.mapping===ua?Z.image.height:null,J=g[v.type];v.precision!==null&&(d=s.getMaxPrecision(v.precision),v.precision);let q=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,G=q!==void 0?q.length:0,ne=0;N.morphAttributes.position!==void 0&&(ne=1),N.morphAttributes.normal!==void 0&&(ne=2),N.morphAttributes.color!==void 0&&(ne=3);let K,z,ae,_e;if(J){let wt=Hn[J];K=wt.vertexShader,z=wt.fragmentShader}else K=v.vertexShader,z=v.fragmentShader,l.update(v),ae=l.getVertexShaderID(v),_e=l.getFragmentShaderID(v);let he=i.getRenderTarget(),Me=Y.isInstancedMesh===!0,Ce=Y.isBatchedMesh===!0,Pe=!!v.map,qe=!!v.matcap,F=!!Z,Ae=!!v.aoMap,te=!!v.lightMap,me=!!v.bumpMap,ue=!!v.normalMap,Ue=!!v.displacementMap,De=!!v.emissiveMap,C=!!v.metalnessMap,w=!!v.roughnessMap,j=v.anisotropy>0,ve=v.clearcoat>0,E=v.iridescence>0,O=v.sheen>0,Q=v.transmission>0,ee=j&&!!v.anisotropyMap,fe=ve&&!!v.clearcoatMap,xe=ve&&!!v.clearcoatNormalMap,Se=ve&&!!v.clearcoatRoughnessMap,le=E&&!!v.iridescenceMap,Ke=E&&!!v.iridescenceThicknessMap,Ne=O&&!!v.sheenColorMap,be=O&&!!v.sheenRoughnessMap,V=!!v.specularMap,Ie=!!v.specularColorMap,de=!!v.specularIntensityMap,Be=Q&&!!v.transmissionMap,Ge=Q&&!!v.thicknessMap,Fe=!!v.gradientMap,ge=!!v.alphaMap,k=v.alphaTest>0,we=!!v.alphaHash,Re=!!v.extensions,Ve=!!N.attributes.uv1,He=!!N.attributes.uv2,tt=!!N.attributes.uv3,ot=vi;return v.toneMapped&&(he===null||he.isXRRenderTarget===!0)&&(ot=i.toneMapping),{isWebGL2:h,shaderID:J,shaderType:v.type,shaderName:v.name,vertexShader:K,fragmentShader:z,defines:v.defines,customVertexShaderID:ae,customFragmentShaderID:_e,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:d,batching:Ce,instancing:Me,instancingColor:Me&&Y.instanceColor!==null,supportsVertexTextures:f,outputColorSpace:he===null?i.outputColorSpace:he.isXRRenderTarget===!0?he.texture.colorSpace:ri,map:Pe,matcap:qe,envMap:F,envMapMode:F&&Z.mapping,envMapCubeUVHeight:X,aoMap:Ae,lightMap:te,bumpMap:me,normalMap:ue,displacementMap:f&&Ue,emissiveMap:De,normalMapObjectSpace:ue&&v.normalMapType===zp,normalMapTangentSpace:ue&&v.normalMapType===xc,metalnessMap:C,roughnessMap:w,anisotropy:j,anisotropyMap:ee,clearcoat:ve,clearcoatMap:fe,clearcoatNormalMap:xe,clearcoatRoughnessMap:Se,iridescence:E,iridescenceMap:le,iridescenceThicknessMap:Ke,sheen:O,sheenColorMap:Ne,sheenRoughnessMap:be,specularMap:V,specularColorMap:Ie,specularIntensityMap:de,transmission:Q,transmissionMap:Be,thicknessMap:Ge,gradientMap:Fe,opaque:v.transparent===!1&&v.blending===Es,alphaMap:ge,alphaTest:k,alphaHash:we,combine:v.combine,mapUv:Pe&&x(v.map.channel),aoMapUv:Ae&&x(v.aoMap.channel),lightMapUv:te&&x(v.lightMap.channel),bumpMapUv:me&&x(v.bumpMap.channel),normalMapUv:ue&&x(v.normalMap.channel),displacementMapUv:Ue&&x(v.displacementMap.channel),emissiveMapUv:De&&x(v.emissiveMap.channel),metalnessMapUv:C&&x(v.metalnessMap.channel),roughnessMapUv:w&&x(v.roughnessMap.channel),anisotropyMapUv:ee&&x(v.anisotropyMap.channel),clearcoatMapUv:fe&&x(v.clearcoatMap.channel),clearcoatNormalMapUv:xe&&x(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Se&&x(v.clearcoatRoughnessMap.channel),iridescenceMapUv:le&&x(v.iridescenceMap.channel),iridescenceThicknessMapUv:Ke&&x(v.iridescenceThicknessMap.channel),sheenColorMapUv:Ne&&x(v.sheenColorMap.channel),sheenRoughnessMapUv:be&&x(v.sheenRoughnessMap.channel),specularMapUv:V&&x(v.specularMap.channel),specularColorMapUv:Ie&&x(v.specularColorMap.channel),specularIntensityMapUv:de&&x(v.specularIntensityMap.channel),transmissionMapUv:Be&&x(v.transmissionMap.channel),thicknessMapUv:Ge&&x(v.thicknessMap.channel),alphaMapUv:ge&&x(v.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(ue||j),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,vertexUv1s:Ve,vertexUv2s:He,vertexUv3s:tt,pointsUvs:Y.isPoints===!0&&!!N.attributes.uv&&(Pe||ge),fog:!!L,useFog:v.fog===!0,fogExp2:L&&L.isFogExp2,flatShading:v.flatShading===!0,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:Y.isSkinnedMesh===!0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:G,morphTextureStride:ne,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:ot,useLegacyLights:i._useLegacyLights,decodeVideoTexture:Pe&&v.map.isVideoTexture===!0&&Mt.getTransfer(v.map.colorSpace)===Ct,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===zt,flipSided:v.side===sn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionDerivatives:Re&&v.extensions.derivatives===!0,extensionFragDepth:Re&&v.extensions.fragDepth===!0,extensionDrawBuffers:Re&&v.extensions.drawBuffers===!0,extensionShaderTextureLOD:Re&&v.extensions.shaderTextureLOD===!0,extensionClipCullDistance:Re&&v.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()}}function m(v){let b=[];if(v.shaderID?b.push(v.shaderID):(b.push(v.customVertexShaderID),b.push(v.customFragmentShaderID)),v.defines!==void 0)for(let R in v.defines)b.push(R),b.push(v.defines[R]);return v.isRawShaderMaterial===!1&&(M(b,v),y(b,v),b.push(i.outputColorSpace)),b.push(v.customProgramCacheKey),b.join()}function M(v,b){v.push(b.precision),v.push(b.outputColorSpace),v.push(b.envMapMode),v.push(b.envMapCubeUVHeight),v.push(b.mapUv),v.push(b.alphaMapUv),v.push(b.lightMapUv),v.push(b.aoMapUv),v.push(b.bumpMapUv),v.push(b.normalMapUv),v.push(b.displacementMapUv),v.push(b.emissiveMapUv),v.push(b.metalnessMapUv),v.push(b.roughnessMapUv),v.push(b.anisotropyMapUv),v.push(b.clearcoatMapUv),v.push(b.clearcoatNormalMapUv),v.push(b.clearcoatRoughnessMapUv),v.push(b.iridescenceMapUv),v.push(b.iridescenceThicknessMapUv),v.push(b.sheenColorMapUv),v.push(b.sheenRoughnessMapUv),v.push(b.specularMapUv),v.push(b.specularColorMapUv),v.push(b.specularIntensityMapUv),v.push(b.transmissionMapUv),v.push(b.thicknessMapUv),v.push(b.combine),v.push(b.fogExp2),v.push(b.sizeAttenuation),v.push(b.morphTargetsCount),v.push(b.morphAttributeCount),v.push(b.numDirLights),v.push(b.numPointLights),v.push(b.numSpotLights),v.push(b.numSpotLightMaps),v.push(b.numHemiLights),v.push(b.numRectAreaLights),v.push(b.numDirLightShadows),v.push(b.numPointLightShadows),v.push(b.numSpotLightShadows),v.push(b.numSpotLightShadowsWithMaps),v.push(b.numLightProbes),v.push(b.shadowMapType),v.push(b.toneMapping),v.push(b.numClippingPlanes),v.push(b.numClipIntersection),v.push(b.depthPacking)}function y(v,b){a.disableAll(),b.isWebGL2&&a.enable(0),b.supportsVertexTextures&&a.enable(1),b.instancing&&a.enable(2),b.instancingColor&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),v.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.skinning&&a.enable(4),b.morphTargets&&a.enable(5),b.morphNormals&&a.enable(6),b.morphColors&&a.enable(7),b.premultipliedAlpha&&a.enable(8),b.shadowMapEnabled&&a.enable(9),b.useLegacyLights&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),v.push(a.mask)}function _(v){let b=g[v.type],R;if(b){let I=Hn[b];R=h0.clone(I.uniforms)}else R=v.uniforms;return R}function A(v,b){let R;for(let I=0,Y=c.length;I<Y;I++){let L=c[I];if(L.cacheKey===b){R=L,++R.usedTimes;break}}return R===void 0&&(R=new bx(i,b,v,r),c.push(R)),R}function S(v){if(--v.usedTimes===0){let b=c.indexOf(v);c[b]=c[c.length-1],c.pop(),v.destroy()}}function T(v){l.remove(v)}function D(){l.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:_,acquireProgram:A,releaseProgram:S,releaseShaderCache:T,programs:c,dispose:D}}function vx(){let i=new WeakMap;function e(r){let o=i.get(r);return o===void 0&&(o={},i.set(r,o)),o}function t(r){i.delete(r)}function n(r,o,a){i.get(r)[o]=a}function s(){i=new WeakMap}return{get:e,remove:t,update:n,dispose:s}}function Sx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Lu(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Du(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u,f,d,g,x,p){let m=i[e];return m===void 0?(m={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:x,group:p},i[e]=m):(m.id=u.id,m.object=u,m.geometry=f,m.material=d,m.groupOrder=g,m.renderOrder=u.renderOrder,m.z=x,m.group=p),e++,m}function a(u,f,d,g,x,p){let m=o(u,f,d,g,x,p);d.transmission>0?n.push(m):d.transparent===!0?s.push(m):t.push(m)}function l(u,f,d,g,x,p){let m=o(u,f,d,g,x,p);d.transmission>0?n.unshift(m):d.transparent===!0?s.unshift(m):t.unshift(m)}function c(u,f){t.length>1&&t.sort(u||Sx),n.length>1&&n.sort(f||Lu),s.length>1&&s.sort(f||Lu)}function h(){for(let u=e,f=i.length;u<f;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function wx(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Du,i.set(n,[o])):s>=r.length?(o=new Du,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Tx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new B,color:new Xe};break;case"SpotLight":t={position:new B,direction:new B,color:new Xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new B,color:new Xe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new B,skyColor:new Xe,groundColor:new Xe};break;case"RectAreaLight":t={color:new Xe,position:new B,halfWidth:new B,halfHeight:new B};break}return i[e.id]=t,t}}}function Ax(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Ex=0;function Rx(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Cx(i,e){let t=new Tx,n=Ax(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new B);let r=new B,o=new yt,a=new yt;function l(h,u){let f=0,d=0,g=0;for(let I=0;I<9;I++)s.probe[I].set(0,0,0);let x=0,p=0,m=0,M=0,y=0,_=0,A=0,S=0,T=0,D=0,v=0;h.sort(Rx);let b=u===!0?Math.PI:1;for(let I=0,Y=h.length;I<Y;I++){let L=h[I],N=L.color,H=L.intensity,Z=L.distance,X=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)f+=N.r*H*b,d+=N.g*H*b,g+=N.b*H*b;else if(L.isLightProbe){for(let J=0;J<9;J++)s.probe[J].addScaledVector(L.sh.coefficients[J],H);v++}else if(L.isDirectionalLight){let J=t.get(L);if(J.color.copy(L.color).multiplyScalar(L.intensity*b),L.castShadow){let q=L.shadow,G=n.get(L);G.shadowBias=q.bias,G.shadowNormalBias=q.normalBias,G.shadowRadius=q.radius,G.shadowMapSize=q.mapSize,s.directionalShadow[x]=G,s.directionalShadowMap[x]=X,s.directionalShadowMatrix[x]=L.shadow.matrix,_++}s.directional[x]=J,x++}else if(L.isSpotLight){let J=t.get(L);J.position.setFromMatrixPosition(L.matrixWorld),J.color.copy(N).multiplyScalar(H*b),J.distance=Z,J.coneCos=Math.cos(L.angle),J.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),J.decay=L.decay,s.spot[m]=J;let q=L.shadow;if(L.map&&(s.spotLightMap[T]=L.map,T++,q.updateMatrices(L),L.castShadow&&D++),s.spotLightMatrix[m]=q.matrix,L.castShadow){let G=n.get(L);G.shadowBias=q.bias,G.shadowNormalBias=q.normalBias,G.shadowRadius=q.radius,G.shadowMapSize=q.mapSize,s.spotShadow[m]=G,s.spotShadowMap[m]=X,S++}m++}else if(L.isRectAreaLight){let J=t.get(L);J.color.copy(N).multiplyScalar(H),J.halfWidth.set(L.width*.5,0,0),J.halfHeight.set(0,L.height*.5,0),s.rectArea[M]=J,M++}else if(L.isPointLight){let J=t.get(L);if(J.color.copy(L.color).multiplyScalar(L.intensity*b),J.distance=L.distance,J.decay=L.decay,L.castShadow){let q=L.shadow,G=n.get(L);G.shadowBias=q.bias,G.shadowNormalBias=q.normalBias,G.shadowRadius=q.radius,G.shadowMapSize=q.mapSize,G.shadowCameraNear=q.camera.near,G.shadowCameraFar=q.camera.far,s.pointShadow[p]=G,s.pointShadowMap[p]=X,s.pointShadowMatrix[p]=L.shadow.matrix,A++}s.point[p]=J,p++}else if(L.isHemisphereLight){let J=t.get(L);J.skyColor.copy(L.color).multiplyScalar(H*b),J.groundColor.copy(L.groundColor).multiplyScalar(H*b),s.hemi[y]=J,y++}}M>0&&(e.isWebGL2?i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=ke.LTC_FLOAT_1,s.rectAreaLTC2=ke.LTC_FLOAT_2):(s.rectAreaLTC1=ke.LTC_HALF_1,s.rectAreaLTC2=ke.LTC_HALF_2):i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=ke.LTC_FLOAT_1,s.rectAreaLTC2=ke.LTC_FLOAT_2):i.has("OES_texture_half_float_linear")===!0&&(s.rectAreaLTC1=ke.LTC_HALF_1,s.rectAreaLTC2=ke.LTC_HALF_2)),s.ambient[0]=f,s.ambient[1]=d,s.ambient[2]=g;let R=s.hash;(R.directionalLength!==x||R.pointLength!==p||R.spotLength!==m||R.rectAreaLength!==M||R.hemiLength!==y||R.numDirectionalShadows!==_||R.numPointShadows!==A||R.numSpotShadows!==S||R.numSpotMaps!==T||R.numLightProbes!==v)&&(s.directional.length=x,s.spot.length=m,s.rectArea.length=M,s.point.length=p,s.hemi.length=y,s.directionalShadow.length=_,s.directionalShadowMap.length=_,s.pointShadow.length=A,s.pointShadowMap.length=A,s.spotShadow.length=S,s.spotShadowMap.length=S,s.directionalShadowMatrix.length=_,s.pointShadowMatrix.length=A,s.spotLightMatrix.length=S+T-D,s.spotLightMap.length=T,s.numSpotLightShadowsWithMaps=D,s.numLightProbes=v,R.directionalLength=x,R.pointLength=p,R.spotLength=m,R.rectAreaLength=M,R.hemiLength=y,R.numDirectionalShadows=_,R.numPointShadows=A,R.numSpotShadows=S,R.numSpotMaps=T,R.numLightProbes=v,s.version=Ex++)}function c(h,u){let f=0,d=0,g=0,x=0,p=0,m=u.matrixWorldInverse;for(let M=0,y=h.length;M<y;M++){let _=h[M];if(_.isDirectionalLight){let A=s.directional[f];A.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),A.direction.sub(r),A.direction.transformDirection(m),f++}else if(_.isSpotLight){let A=s.spot[g];A.position.setFromMatrixPosition(_.matrixWorld),A.position.applyMatrix4(m),A.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),A.direction.sub(r),A.direction.transformDirection(m),g++}else if(_.isRectAreaLight){let A=s.rectArea[x];A.position.setFromMatrixPosition(_.matrixWorld),A.position.applyMatrix4(m),a.identity(),o.copy(_.matrixWorld),o.premultiply(m),a.extractRotation(o),A.halfWidth.set(_.width*.5,0,0),A.halfHeight.set(0,_.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),x++}else if(_.isPointLight){let A=s.point[d];A.position.setFromMatrixPosition(_.matrixWorld),A.position.applyMatrix4(m),d++}else if(_.isHemisphereLight){let A=s.hemi[p];A.direction.setFromMatrixPosition(_.matrixWorld),A.direction.transformDirection(m),p++}}}return{setup:l,setupView:c,state:s}}function Nu(i,e){let t=new Cx(i,e),n=[],s=[];function r(){n.length=0,s.length=0}function o(u){n.push(u)}function a(u){s.push(u)}function l(u){t.setup(n,u)}function c(u){t.setupView(n,u)}return{init:r,state:{lightsArray:n,shadowsArray:s,lights:t},setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Px(i,e){let t=new WeakMap;function n(r,o=0){let a=t.get(r),l;return a===void 0?(l=new Nu(i,e),t.set(r,[l])):o>=a.length?(l=new Nu(i,e),a.push(l)):l=a[o],l}function s(){t=new WeakMap}return{get:n,dispose:s}}var zl=class extends Ln{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Fp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Bl=class extends Ln{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},Ix=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Lx=`uniform sampler2D shadow_pass;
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
}`;function Dx(i,e,t){let n=new wr,s=new Te,r=new Te,o=new $t,a=new zl({depthPacking:Op}),l=new Bl,c={},h=t.maxTextureSize,u={[wi]:sn,[sn]:wi,[zt]:zt},f=new ci({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Te},radius:{value:4}},vertexShader:Ix,fragmentShader:Lx}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new gt;g.setAttribute("position",new nt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new We(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ju;let m=this.type;this.render=function(S,T,D){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||S.length===0)return;let v=i.getRenderTarget(),b=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),I=i.state;I.setBlending(Mi),I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let Y=m!==ei&&this.type===ei,L=m===ei&&this.type!==ei;for(let N=0,H=S.length;N<H;N++){let Z=S[N],X=Z.shadow;if(X===void 0||X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);let J=X.getFrameExtents();if(s.multiply(J),r.copy(X.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/J.x),s.x=r.x*J.x,X.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/J.y),s.y=r.y*J.y,X.mapSize.y=r.y)),X.map===null||Y===!0||L===!0){let G=this.type!==ei?{minFilter:an,magFilter:an}:{};X.map!==null&&X.map.dispose(),X.map=new oi(s.x,s.y,G),X.map.texture.name=Z.name+".shadowMap",X.camera.updateProjectionMatrix()}i.setRenderTarget(X.map),i.clear();let q=X.getViewportCount();for(let G=0;G<q;G++){let ne=X.getViewport(G);o.set(r.x*ne.x,r.y*ne.y,r.x*ne.z,r.y*ne.w),I.viewport(o),X.updateMatrices(Z,G),n=X.getFrustum(),_(T,D,X.camera,Z,this.type)}X.isPointLightShadow!==!0&&this.type===ei&&M(X,D),X.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(v,b,R)};function M(S,T){let D=e.update(x);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new oi(s.x,s.y)),f.uniforms.shadow_pass.value=S.map.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(T,null,D,f,x,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(T,null,D,d,x,null)}function y(S,T,D,v){let b=null,R=D.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(R!==void 0)b=R;else if(b=D.isPointLight===!0?l:a,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){let I=b.uuid,Y=T.uuid,L=c[I];L===void 0&&(L={},c[I]=L);let N=L[Y];N===void 0&&(N=b.clone(),L[Y]=N,T.addEventListener("dispose",A)),b=N}if(b.visible=T.visible,b.wireframe=T.wireframe,v===ei?b.side=T.shadowSide!==null?T.shadowSide:T.side:b.side=T.shadowSide!==null?T.shadowSide:u[T.side],b.alphaMap=T.alphaMap,b.alphaTest=T.alphaTest,b.map=T.map,b.clipShadows=T.clipShadows,b.clippingPlanes=T.clippingPlanes,b.clipIntersection=T.clipIntersection,b.displacementMap=T.displacementMap,b.displacementScale=T.displacementScale,b.displacementBias=T.displacementBias,b.wireframeLinewidth=T.wireframeLinewidth,b.linewidth=T.linewidth,D.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let I=i.properties.get(b);I.light=D}return b}function _(S,T,D,v,b){if(S.visible===!1)return;if(S.layers.test(T.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&b===ei)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,S.matrixWorld);let Y=e.update(S),L=S.material;if(Array.isArray(L)){let N=Y.groups;for(let H=0,Z=N.length;H<Z;H++){let X=N[H],J=L[X.materialIndex];if(J&&J.visible){let q=y(S,J,v,b);S.onBeforeShadow(i,S,T,D,Y,q,X),i.renderBufferDirect(D,null,Y,q,S,X),S.onAfterShadow(i,S,T,D,Y,q,X)}}}else if(L.visible){let N=y(S,L,v,b);S.onBeforeShadow(i,S,T,D,Y,N,null),i.renderBufferDirect(D,null,Y,N,S,null),S.onAfterShadow(i,S,T,D,Y,N,null)}}let I=S.children;for(let Y=0,L=I.length;Y<L;Y++)_(I[Y],T,D,v,b)}function A(S){S.target.removeEventListener("dispose",A);for(let D in c){let v=c[D],b=S.target.uuid;b in v&&(v[b].dispose(),delete v[b])}}}function Nx(i,e,t){let n=t.isWebGL2;function s(){let k=!1,we=new $t,Re=null,Ve=new $t(0,0,0,0);return{setMask:function(He){Re!==He&&!k&&(i.colorMask(He,He,He,He),Re=He)},setLocked:function(He){k=He},setClear:function(He,tt,ot,ft,wt){wt===!0&&(He*=ft,tt*=ft,ot*=ft),we.set(He,tt,ot,ft),Ve.equals(we)===!1&&(i.clearColor(He,tt,ot,ft),Ve.copy(we))},reset:function(){k=!1,Re=null,Ve.set(-1,0,0,0)}}}function r(){let k=!1,we=null,Re=null,Ve=null;return{setTest:function(He){He?Ce(i.DEPTH_TEST):Pe(i.DEPTH_TEST)},setMask:function(He){we!==He&&!k&&(i.depthMask(He),we=He)},setFunc:function(He){if(Re!==He){switch(He){case pp:i.depthFunc(i.NEVER);break;case mp:i.depthFunc(i.ALWAYS);break;case gp:i.depthFunc(i.LESS);break;case Io:i.depthFunc(i.LEQUAL);break;case xp:i.depthFunc(i.EQUAL);break;case yp:i.depthFunc(i.GEQUAL);break;case bp:i.depthFunc(i.GREATER);break;case _p:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Re=He}},setLocked:function(He){k=He},setClear:function(He){Ve!==He&&(i.clearDepth(He),Ve=He)},reset:function(){k=!1,we=null,Re=null,Ve=null}}}function o(){let k=!1,we=null,Re=null,Ve=null,He=null,tt=null,ot=null,ft=null,wt=null;return{setTest:function(dt){k||(dt?Ce(i.STENCIL_TEST):Pe(i.STENCIL_TEST))},setMask:function(dt){we!==dt&&!k&&(i.stencilMask(dt),we=dt)},setFunc:function(dt,Ft,xt){(Re!==dt||Ve!==Ft||He!==xt)&&(i.stencilFunc(dt,Ft,xt),Re=dt,Ve=Ft,He=xt)},setOp:function(dt,Ft,xt){(tt!==dt||ot!==Ft||ft!==xt)&&(i.stencilOp(dt,Ft,xt),tt=dt,ot=Ft,ft=xt)},setLocked:function(dt){k=dt},setClear:function(dt){wt!==dt&&(i.clearStencil(dt),wt=dt)},reset:function(){k=!1,we=null,Re=null,Ve=null,He=null,tt=null,ot=null,ft=null,wt=null}}}let a=new s,l=new r,c=new o,h=new WeakMap,u=new WeakMap,f={},d={},g=new WeakMap,x=[],p=null,m=!1,M=null,y=null,_=null,A=null,S=null,T=null,D=null,v=new Xe(0,0,0),b=0,R=!1,I=null,Y=null,L=null,N=null,H=null,Z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,J=0,q=i.getParameter(i.VERSION);q.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(q)[1]),X=J>=1):q.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),X=J>=2);let G=null,ne={},K=i.getParameter(i.SCISSOR_BOX),z=i.getParameter(i.VIEWPORT),ae=new $t().fromArray(K),_e=new $t().fromArray(z);function he(k,we,Re,Ve){let He=new Uint8Array(4),tt=i.createTexture();i.bindTexture(k,tt),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ot=0;ot<Re;ot++)n&&(k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY)?i.texImage3D(we,0,i.RGBA,1,1,Ve,0,i.RGBA,i.UNSIGNED_BYTE,He):i.texImage2D(we+ot,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,He);return tt}let Me={};Me[i.TEXTURE_2D]=he(i.TEXTURE_2D,i.TEXTURE_2D,1),Me[i.TEXTURE_CUBE_MAP]=he(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(Me[i.TEXTURE_2D_ARRAY]=he(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Me[i.TEXTURE_3D]=he(i.TEXTURE_3D,i.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),l.setClear(1),c.setClear(0),Ce(i.DEPTH_TEST),l.setFunc(Io),De(!1),C(mh),Ce(i.CULL_FACE),ue(Mi);function Ce(k){f[k]!==!0&&(i.enable(k),f[k]=!0)}function Pe(k){f[k]!==!1&&(i.disable(k),f[k]=!1)}function qe(k,we){return d[k]!==we?(i.bindFramebuffer(k,we),d[k]=we,n&&(k===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=we),k===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=we)),!0):!1}function F(k,we){let Re=x,Ve=!1;if(k)if(Re=g.get(we),Re===void 0&&(Re=[],g.set(we,Re)),k.isWebGLMultipleRenderTargets){let He=k.texture;if(Re.length!==He.length||Re[0]!==i.COLOR_ATTACHMENT0){for(let tt=0,ot=He.length;tt<ot;tt++)Re[tt]=i.COLOR_ATTACHMENT0+tt;Re.length=He.length,Ve=!0}}else Re[0]!==i.COLOR_ATTACHMENT0&&(Re[0]=i.COLOR_ATTACHMENT0,Ve=!0);else Re[0]!==i.BACK&&(Re[0]=i.BACK,Ve=!0);Ve&&(t.isWebGL2?i.drawBuffers(Re):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(Re))}function Ae(k){return p!==k?(i.useProgram(k),p=k,!0):!1}let te={[ki]:i.FUNC_ADD,[Qd]:i.FUNC_SUBTRACT,[ep]:i.FUNC_REVERSE_SUBTRACT};if(n)te[yh]=i.MIN,te[bh]=i.MAX;else{let k=e.get("EXT_blend_minmax");k!==null&&(te[yh]=k.MIN_EXT,te[bh]=k.MAX_EXT)}let me={[tp]:i.ZERO,[np]:i.ONE,[ip]:i.SRC_COLOR,[Ml]:i.SRC_ALPHA,[cp]:i.SRC_ALPHA_SATURATE,[ap]:i.DST_COLOR,[rp]:i.DST_ALPHA,[sp]:i.ONE_MINUS_SRC_COLOR,[vl]:i.ONE_MINUS_SRC_ALPHA,[lp]:i.ONE_MINUS_DST_COLOR,[op]:i.ONE_MINUS_DST_ALPHA,[hp]:i.CONSTANT_COLOR,[up]:i.ONE_MINUS_CONSTANT_COLOR,[fp]:i.CONSTANT_ALPHA,[dp]:i.ONE_MINUS_CONSTANT_ALPHA};function ue(k,we,Re,Ve,He,tt,ot,ft,wt,dt){if(k===Mi){m===!0&&(Pe(i.BLEND),m=!1);return}if(m===!1&&(Ce(i.BLEND),m=!0),k!==jd){if(k!==M||dt!==R){if((y!==ki||S!==ki)&&(i.blendEquation(i.FUNC_ADD),y=ki,S=ki),dt)switch(k){case Es:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ut:i.blendFunc(i.ONE,i.ONE);break;case gh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case xh:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:break}else switch(k){case Es:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ut:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case gh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case xh:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:break}_=null,A=null,T=null,D=null,v.set(0,0,0),b=0,M=k,R=dt}return}He=He||we,tt=tt||Re,ot=ot||Ve,(we!==y||He!==S)&&(i.blendEquationSeparate(te[we],te[He]),y=we,S=He),(Re!==_||Ve!==A||tt!==T||ot!==D)&&(i.blendFuncSeparate(me[Re],me[Ve],me[tt],me[ot]),_=Re,A=Ve,T=tt,D=ot),(ft.equals(v)===!1||wt!==b)&&(i.blendColor(ft.r,ft.g,ft.b,wt),v.copy(ft),b=wt),M=k,R=!1}function Ue(k,we){k.side===zt?Pe(i.CULL_FACE):Ce(i.CULL_FACE);let Re=k.side===sn;we&&(Re=!Re),De(Re),k.blending===Es&&k.transparent===!1?ue(Mi):ue(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),l.setFunc(k.depthFunc),l.setTest(k.depthTest),l.setMask(k.depthWrite),a.setMask(k.colorWrite);let Ve=k.stencilWrite;c.setTest(Ve),Ve&&(c.setMask(k.stencilWriteMask),c.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),c.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),j(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?Ce(i.SAMPLE_ALPHA_TO_COVERAGE):Pe(i.SAMPLE_ALPHA_TO_COVERAGE)}function De(k){I!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),I=k)}function C(k){k!==Jd?(Ce(i.CULL_FACE),k!==Y&&(k===mh?i.cullFace(i.BACK):k===$d?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Pe(i.CULL_FACE),Y=k}function w(k){k!==L&&(X&&i.lineWidth(k),L=k)}function j(k,we,Re){k?(Ce(i.POLYGON_OFFSET_FILL),(N!==we||H!==Re)&&(i.polygonOffset(we,Re),N=we,H=Re)):Pe(i.POLYGON_OFFSET_FILL)}function ve(k){k?Ce(i.SCISSOR_TEST):Pe(i.SCISSOR_TEST)}function E(k){k===void 0&&(k=i.TEXTURE0+Z-1),G!==k&&(i.activeTexture(k),G=k)}function O(k,we,Re){Re===void 0&&(G===null?Re=i.TEXTURE0+Z-1:Re=G);let Ve=ne[Re];Ve===void 0&&(Ve={type:void 0,texture:void 0},ne[Re]=Ve),(Ve.type!==k||Ve.texture!==we)&&(G!==Re&&(i.activeTexture(Re),G=Re),i.bindTexture(k,we||Me[k]),Ve.type=k,Ve.texture=we)}function Q(){let k=ne[G];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function ee(){try{i.compressedTexImage2D.apply(i,arguments)}catch{}}function fe(){try{i.compressedTexImage3D.apply(i,arguments)}catch{}}function xe(){try{i.texSubImage2D.apply(i,arguments)}catch{}}function Se(){try{i.texSubImage3D.apply(i,arguments)}catch{}}function le(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch{}}function Ke(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch{}}function Ne(){try{i.texStorage2D.apply(i,arguments)}catch{}}function be(){try{i.texStorage3D.apply(i,arguments)}catch{}}function V(){try{i.texImage2D.apply(i,arguments)}catch{}}function Ie(){try{i.texImage3D.apply(i,arguments)}catch{}}function de(k){ae.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),ae.copy(k))}function Be(k){_e.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),_e.copy(k))}function Ge(k,we){let Re=u.get(we);Re===void 0&&(Re=new WeakMap,u.set(we,Re));let Ve=Re.get(k);Ve===void 0&&(Ve=i.getUniformBlockIndex(we,k.name),Re.set(k,Ve))}function Fe(k,we){let Ve=u.get(we).get(k);h.get(we)!==Ve&&(i.uniformBlockBinding(we,Ve,k.__bindingPointIndex),h.set(we,Ve))}function ge(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),n===!0&&(i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null)),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),f={},G=null,ne={},d={},g=new WeakMap,x=[],p=null,m=!1,M=null,y=null,_=null,A=null,S=null,T=null,D=null,v=new Xe(0,0,0),b=0,R=!1,I=null,Y=null,L=null,N=null,H=null,ae.set(0,0,i.canvas.width,i.canvas.height),_e.set(0,0,i.canvas.width,i.canvas.height),a.reset(),l.reset(),c.reset()}return{buffers:{color:a,depth:l,stencil:c},enable:Ce,disable:Pe,bindFramebuffer:qe,drawBuffers:F,useProgram:Ae,setBlending:ue,setMaterial:Ue,setFlipSided:De,setCullFace:C,setLineWidth:w,setPolygonOffset:j,setScissorTest:ve,activeTexture:E,bindTexture:O,unbindTexture:Q,compressedTexImage2D:ee,compressedTexImage3D:fe,texImage2D:V,texImage3D:Ie,updateUBOMapping:Ge,uniformBlockBinding:Fe,texStorage2D:Ne,texStorage3D:be,texSubImage2D:xe,texSubImage3D:Se,compressedTexSubImage2D:le,compressedTexSubImage3D:Ke,scissor:de,viewport:Be,reset:ge}}function kx(i,e,t,n,s,r,o){let a=s.isWebGL2,l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,w){return d?new OffscreenCanvas(C,w):Oo("canvas")}function x(C,w,j,ve){let E=1;if((C.width>ve||C.height>ve)&&(E=ve/Math.max(C.width,C.height)),E<1||w===!0)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap){let O=w?Rl:Math.floor,Q=O(E*C.width),ee=O(E*C.height);u===void 0&&(u=g(Q,ee));let fe=j?g(Q,ee):u;return fe.width=Q,fe.height=ee,fe.getContext("2d").drawImage(C,0,0,Q,ee),fe}else return"data"in C,C;return C}function p(C){return $h(C.width)&&$h(C.height)}function m(C){return a?!1:C.wrapS!==ln||C.wrapT!==ln||C.minFilter!==an&&C.minFilter!==bn}function M(C,w){return C.generateMipmaps&&w&&C.minFilter!==an&&C.minFilter!==bn}function y(C){i.generateMipmap(C)}function _(C,w,j,ve,E=!1){if(a===!1)return w;if(C!==null&&i[C]!==void 0)return i[C];let O=w;if(w===i.RED&&(j===i.FLOAT&&(O=i.R32F),j===i.HALF_FLOAT&&(O=i.R16F),j===i.UNSIGNED_BYTE&&(O=i.R8)),w===i.RED_INTEGER&&(j===i.UNSIGNED_BYTE&&(O=i.R8UI),j===i.UNSIGNED_SHORT&&(O=i.R16UI),j===i.UNSIGNED_INT&&(O=i.R32UI),j===i.BYTE&&(O=i.R8I),j===i.SHORT&&(O=i.R16I),j===i.INT&&(O=i.R32I)),w===i.RG&&(j===i.FLOAT&&(O=i.RG32F),j===i.HALF_FLOAT&&(O=i.RG16F),j===i.UNSIGNED_BYTE&&(O=i.RG8)),w===i.RGBA){let Q=E?No:Mt.getTransfer(ve);j===i.FLOAT&&(O=i.RGBA32F),j===i.HALF_FLOAT&&(O=i.RGBA16F),j===i.UNSIGNED_BYTE&&(O=Q===Ct?i.SRGB8_ALPHA8:i.RGBA8),j===i.UNSIGNED_SHORT_4_4_4_4&&(O=i.RGBA4),j===i.UNSIGNED_SHORT_5_5_5_1&&(O=i.RGB5_A1)}return(O===i.R16F||O===i.R32F||O===i.RG16F||O===i.RG32F||O===i.RGBA16F||O===i.RGBA32F)&&e.get("EXT_color_buffer_float"),O}function A(C,w,j){return M(C,j)===!0||C.isFramebufferTexture&&C.minFilter!==an&&C.minFilter!==bn?Math.log2(Math.max(w.width,w.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?w.mipmaps.length:1}function S(C){return C===an||C===_h||C===Oa?i.NEAREST:i.LINEAR}function T(C){let w=C.target;w.removeEventListener("dispose",T),v(w),w.isVideoTexture&&h.delete(w)}function D(C){let w=C.target;w.removeEventListener("dispose",D),R(w)}function v(C){let w=n.get(C);if(w.__webglInit===void 0)return;let j=C.source,ve=f.get(j);if(ve){let E=ve[w.__cacheKey];E.usedTimes--,E.usedTimes===0&&b(C),Object.keys(ve).length===0&&f.delete(j)}n.remove(C)}function b(C){let w=n.get(C);i.deleteTexture(w.__webglTexture);let j=C.source,ve=f.get(j);delete ve[w.__cacheKey],o.memory.textures--}function R(C){let w=C.texture,j=n.get(C),ve=n.get(w);if(ve.__webglTexture!==void 0&&(i.deleteTexture(ve.__webglTexture),o.memory.textures--),C.depthTexture&&C.depthTexture.dispose(),C.isWebGLCubeRenderTarget)for(let E=0;E<6;E++){if(Array.isArray(j.__webglFramebuffer[E]))for(let O=0;O<j.__webglFramebuffer[E].length;O++)i.deleteFramebuffer(j.__webglFramebuffer[E][O]);else i.deleteFramebuffer(j.__webglFramebuffer[E]);j.__webglDepthbuffer&&i.deleteRenderbuffer(j.__webglDepthbuffer[E])}else{if(Array.isArray(j.__webglFramebuffer))for(let E=0;E<j.__webglFramebuffer.length;E++)i.deleteFramebuffer(j.__webglFramebuffer[E]);else i.deleteFramebuffer(j.__webglFramebuffer);if(j.__webglDepthbuffer&&i.deleteRenderbuffer(j.__webglDepthbuffer),j.__webglMultisampledFramebuffer&&i.deleteFramebuffer(j.__webglMultisampledFramebuffer),j.__webglColorRenderbuffer)for(let E=0;E<j.__webglColorRenderbuffer.length;E++)j.__webglColorRenderbuffer[E]&&i.deleteRenderbuffer(j.__webglColorRenderbuffer[E]);j.__webglDepthRenderbuffer&&i.deleteRenderbuffer(j.__webglDepthRenderbuffer)}if(C.isWebGLMultipleRenderTargets)for(let E=0,O=w.length;E<O;E++){let Q=n.get(w[E]);Q.__webglTexture&&(i.deleteTexture(Q.__webglTexture),o.memory.textures--),n.remove(w[E])}n.remove(w),n.remove(C)}let I=0;function Y(){I=0}function L(){let C=I;return C>=s.maxTextures,I+=1,C}function N(C){let w=[];return w.push(C.wrapS),w.push(C.wrapT),w.push(C.wrapR||0),w.push(C.magFilter),w.push(C.minFilter),w.push(C.anisotropy),w.push(C.internalFormat),w.push(C.format),w.push(C.type),w.push(C.generateMipmaps),w.push(C.premultiplyAlpha),w.push(C.flipY),w.push(C.unpackAlignment),w.push(C.colorSpace),w.join()}function H(C,w){let j=n.get(C);if(C.isVideoTexture&&Ue(C),C.isRenderTargetTexture===!1&&C.version>0&&j.__version!==C.version){let ve=C.image;if(ve!==null){if(ve.complete!==!1){ae(j,C,w);return}}}t.bindTexture(i.TEXTURE_2D,j.__webglTexture,i.TEXTURE0+w)}function Z(C,w){let j=n.get(C);if(C.version>0&&j.__version!==C.version){ae(j,C,w);return}t.bindTexture(i.TEXTURE_2D_ARRAY,j.__webglTexture,i.TEXTURE0+w)}function X(C,w){let j=n.get(C);if(C.version>0&&j.__version!==C.version){ae(j,C,w);return}t.bindTexture(i.TEXTURE_3D,j.__webglTexture,i.TEXTURE0+w)}function J(C,w){let j=n.get(C);if(C.version>0&&j.__version!==C.version){_e(j,C,w);return}t.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture,i.TEXTURE0+w)}let q={[Gn]:i.REPEAT,[ln]:i.CLAMP_TO_EDGE,[wl]:i.MIRRORED_REPEAT},G={[an]:i.NEAREST,[_h]:i.NEAREST_MIPMAP_NEAREST,[Oa]:i.NEAREST_MIPMAP_LINEAR,[bn]:i.LINEAR,[Rp]:i.LINEAR_MIPMAP_NEAREST,[Mr]:i.LINEAR_MIPMAP_LINEAR},ne={[Bp]:i.NEVER,[Yp]:i.ALWAYS,[Hp]:i.LESS,[cf]:i.LEQUAL,[Gp]:i.EQUAL,[Xp]:i.GEQUAL,[Vp]:i.GREATER,[Wp]:i.NOTEQUAL};function K(C,w,j){if(j?(i.texParameteri(C,i.TEXTURE_WRAP_S,q[w.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,q[w.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,q[w.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,G[w.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,G[w.minFilter])):(i.texParameteri(C,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(C,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,i.CLAMP_TO_EDGE),w.wrapS!==ln||w.wrapT,i.texParameteri(C,i.TEXTURE_MAG_FILTER,S(w.magFilter)),i.texParameteri(C,i.TEXTURE_MIN_FILTER,S(w.minFilter)),w.minFilter!==an&&w.minFilter),w.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,ne[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let ve=e.get("EXT_texture_filter_anisotropic");if(w.magFilter===an||w.minFilter!==Oa&&w.minFilter!==Mr||w.type===_i&&e.has("OES_texture_float_linear")===!1||a===!1&&w.type===vr&&e.has("OES_texture_half_float_linear")===!1)return;(w.anisotropy>1||n.get(w).__currentAnisotropy)&&(i.texParameterf(C,ve.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy)}}function z(C,w){let j=!1;C.__webglInit===void 0&&(C.__webglInit=!0,w.addEventListener("dispose",T));let ve=w.source,E=f.get(ve);E===void 0&&(E={},f.set(ve,E));let O=N(w);if(O!==C.__cacheKey){E[O]===void 0&&(E[O]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,j=!0),E[O].usedTimes++;let Q=E[C.__cacheKey];Q!==void 0&&(E[C.__cacheKey].usedTimes--,Q.usedTimes===0&&b(w)),C.__cacheKey=O,C.__webglTexture=E[O].texture}return j}function ae(C,w,j){let ve=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(ve=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(ve=i.TEXTURE_3D);let E=z(C,w),O=w.source;t.bindTexture(ve,C.__webglTexture,i.TEXTURE0+j);let Q=n.get(O);if(O.version!==Q.__version||E===!0){t.activeTexture(i.TEXTURE0+j);let ee=Mt.getPrimaries(Mt.workingColorSpace),fe=w.colorSpace===_n?null:Mt.getPrimaries(w.colorSpace),xe=w.colorSpace===_n||ee===fe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,xe);let Se=m(w)&&p(w.image)===!1,le=x(w.image,Se,!1,s.maxTextureSize);le=De(w,le);let Ke=p(le)||a,Ne=r.convert(w.format,w.colorSpace),be=r.convert(w.type),V=_(w.internalFormat,Ne,be,w.colorSpace,w.isVideoTexture);K(ve,w,Ke);let Ie,de=w.mipmaps,Be=a&&w.isVideoTexture!==!0&&V!==af,Ge=Q.__version===void 0||E===!0,Fe=A(w,le,Ke);if(w.isDepthTexture)V=i.DEPTH_COMPONENT,a?w.type===_i?V=i.DEPTH_COMPONENT32F:w.type===bi?V=i.DEPTH_COMPONENT24:w.type===Fi?V=i.DEPTH24_STENCIL8:V=i.DEPTH_COMPONENT16:w.type,w.format===Oi&&V===i.DEPTH_COMPONENT&&w.type!==gc&&w.type!==bi&&(w.type=bi,be=r.convert(w.type)),w.format===Ls&&V===i.DEPTH_COMPONENT&&(V=i.DEPTH_STENCIL,w.type!==Fi&&(w.type=Fi,be=r.convert(w.type))),Ge&&(Be?t.texStorage2D(i.TEXTURE_2D,1,V,le.width,le.height):t.texImage2D(i.TEXTURE_2D,0,V,le.width,le.height,0,Ne,be,null));else if(w.isDataTexture)if(de.length>0&&Ke){Be&&Ge&&t.texStorage2D(i.TEXTURE_2D,Fe,V,de[0].width,de[0].height);for(let ge=0,k=de.length;ge<k;ge++)Ie=de[ge],Be?t.texSubImage2D(i.TEXTURE_2D,ge,0,0,Ie.width,Ie.height,Ne,be,Ie.data):t.texImage2D(i.TEXTURE_2D,ge,V,Ie.width,Ie.height,0,Ne,be,Ie.data);w.generateMipmaps=!1}else Be?(Ge&&t.texStorage2D(i.TEXTURE_2D,Fe,V,le.width,le.height),t.texSubImage2D(i.TEXTURE_2D,0,0,0,le.width,le.height,Ne,be,le.data)):t.texImage2D(i.TEXTURE_2D,0,V,le.width,le.height,0,Ne,be,le.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Be&&Ge&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Fe,V,de[0].width,de[0].height,le.depth);for(let ge=0,k=de.length;ge<k;ge++)Ie=de[ge],w.format!==In?Ne!==null&&(Be?t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ge,0,0,0,Ie.width,Ie.height,le.depth,Ne,Ie.data,0,0):t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ge,V,Ie.width,Ie.height,le.depth,0,Ie.data,0,0)):Be?t.texSubImage3D(i.TEXTURE_2D_ARRAY,ge,0,0,0,Ie.width,Ie.height,le.depth,Ne,be,Ie.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ge,V,Ie.width,Ie.height,le.depth,0,Ne,be,Ie.data)}else{Be&&Ge&&t.texStorage2D(i.TEXTURE_2D,Fe,V,de[0].width,de[0].height);for(let ge=0,k=de.length;ge<k;ge++)Ie=de[ge],w.format!==In?Ne!==null&&(Be?t.compressedTexSubImage2D(i.TEXTURE_2D,ge,0,0,Ie.width,Ie.height,Ne,Ie.data):t.compressedTexImage2D(i.TEXTURE_2D,ge,V,Ie.width,Ie.height,0,Ie.data)):Be?t.texSubImage2D(i.TEXTURE_2D,ge,0,0,Ie.width,Ie.height,Ne,be,Ie.data):t.texImage2D(i.TEXTURE_2D,ge,V,Ie.width,Ie.height,0,Ne,be,Ie.data)}else if(w.isDataArrayTexture)Be?(Ge&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Fe,V,le.width,le.height,le.depth),t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,le.width,le.height,le.depth,Ne,be,le.data)):t.texImage3D(i.TEXTURE_2D_ARRAY,0,V,le.width,le.height,le.depth,0,Ne,be,le.data);else if(w.isData3DTexture)Be?(Ge&&t.texStorage3D(i.TEXTURE_3D,Fe,V,le.width,le.height,le.depth),t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,le.width,le.height,le.depth,Ne,be,le.data)):t.texImage3D(i.TEXTURE_3D,0,V,le.width,le.height,le.depth,0,Ne,be,le.data);else if(w.isFramebufferTexture){if(Ge)if(Be)t.texStorage2D(i.TEXTURE_2D,Fe,V,le.width,le.height);else{let ge=le.width,k=le.height;for(let we=0;we<Fe;we++)t.texImage2D(i.TEXTURE_2D,we,V,ge,k,0,Ne,be,null),ge>>=1,k>>=1}}else if(de.length>0&&Ke){Be&&Ge&&t.texStorage2D(i.TEXTURE_2D,Fe,V,de[0].width,de[0].height);for(let ge=0,k=de.length;ge<k;ge++)Ie=de[ge],Be?t.texSubImage2D(i.TEXTURE_2D,ge,0,0,Ne,be,Ie):t.texImage2D(i.TEXTURE_2D,ge,V,Ne,be,Ie);w.generateMipmaps=!1}else Be?(Ge&&t.texStorage2D(i.TEXTURE_2D,Fe,V,le.width,le.height),t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ne,be,le)):t.texImage2D(i.TEXTURE_2D,0,V,Ne,be,le);M(w,Ke)&&y(ve),Q.__version=O.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function _e(C,w,j){if(w.image.length!==6)return;let ve=z(C,w),E=w.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+j);let O=n.get(E);if(E.version!==O.__version||ve===!0){t.activeTexture(i.TEXTURE0+j);let Q=Mt.getPrimaries(Mt.workingColorSpace),ee=w.colorSpace===_n?null:Mt.getPrimaries(w.colorSpace),fe=w.colorSpace===_n||Q===ee?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,fe);let xe=w.isCompressedTexture||w.image[0].isCompressedTexture,Se=w.image[0]&&w.image[0].isDataTexture,le=[];for(let ge=0;ge<6;ge++)!xe&&!Se?le[ge]=x(w.image[ge],!1,!0,s.maxCubemapSize):le[ge]=Se?w.image[ge].image:w.image[ge],le[ge]=De(w,le[ge]);let Ke=le[0],Ne=p(Ke)||a,be=r.convert(w.format,w.colorSpace),V=r.convert(w.type),Ie=_(w.internalFormat,be,V,w.colorSpace),de=a&&w.isVideoTexture!==!0,Be=O.__version===void 0||ve===!0,Ge=A(w,Ke,Ne);K(i.TEXTURE_CUBE_MAP,w,Ne);let Fe;if(xe){de&&Be&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ge,Ie,Ke.width,Ke.height);for(let ge=0;ge<6;ge++){Fe=le[ge].mipmaps;for(let k=0;k<Fe.length;k++){let we=Fe[k];w.format!==In?be!==null&&(de?t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,k,0,0,we.width,we.height,be,we.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,k,Ie,we.width,we.height,0,we.data)):de?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,k,0,0,we.width,we.height,be,V,we.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,k,Ie,we.width,we.height,0,be,V,we.data)}}}else{Fe=w.mipmaps,de&&Be&&(Fe.length>0&&Ge++,t.texStorage2D(i.TEXTURE_CUBE_MAP,Ge,Ie,le[0].width,le[0].height));for(let ge=0;ge<6;ge++)if(Se){de?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,le[ge].width,le[ge].height,be,V,le[ge].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,Ie,le[ge].width,le[ge].height,0,be,V,le[ge].data);for(let k=0;k<Fe.length;k++){let Re=Fe[k].image[ge].image;de?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,k+1,0,0,Re.width,Re.height,be,V,Re.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,k+1,Ie,Re.width,Re.height,0,be,V,Re.data)}}else{de?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,be,V,le[ge]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,Ie,be,V,le[ge]);for(let k=0;k<Fe.length;k++){let we=Fe[k];de?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,k+1,0,0,be,V,we.image[ge]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,k+1,Ie,be,V,we.image[ge])}}}M(w,Ne)&&y(i.TEXTURE_CUBE_MAP),O.__version=E.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function he(C,w,j,ve,E,O){let Q=r.convert(j.format,j.colorSpace),ee=r.convert(j.type),fe=_(j.internalFormat,Q,ee,j.colorSpace);if(!n.get(w).__hasExternalTextures){let Se=Math.max(1,w.width>>O),le=Math.max(1,w.height>>O);E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY?t.texImage3D(E,O,fe,Se,le,w.depth,0,Q,ee,null):t.texImage2D(E,O,fe,Se,le,0,Q,ee,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),ue(w)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ve,E,n.get(j).__webglTexture,0,me(w)):(E===i.TEXTURE_2D||E>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&E<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ve,E,n.get(j).__webglTexture,O),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Me(C,w,j){if(i.bindRenderbuffer(i.RENDERBUFFER,C),w.depthBuffer&&!w.stencilBuffer){let ve=a===!0?i.DEPTH_COMPONENT24:i.DEPTH_COMPONENT16;if(j||ue(w)){let E=w.depthTexture;E&&E.isDepthTexture&&(E.type===_i?ve=i.DEPTH_COMPONENT32F:E.type===bi&&(ve=i.DEPTH_COMPONENT24));let O=me(w);ue(w)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,O,ve,w.width,w.height):i.renderbufferStorageMultisample(i.RENDERBUFFER,O,ve,w.width,w.height)}else i.renderbufferStorage(i.RENDERBUFFER,ve,w.width,w.height);i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.RENDERBUFFER,C)}else if(w.depthBuffer&&w.stencilBuffer){let ve=me(w);j&&ue(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ve,i.DEPTH24_STENCIL8,w.width,w.height):ue(w)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ve,i.DEPTH24_STENCIL8,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,i.DEPTH_STENCIL,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.RENDERBUFFER,C)}else{let ve=w.isWebGLMultipleRenderTargets===!0?w.texture:[w.texture];for(let E=0;E<ve.length;E++){let O=ve[E],Q=r.convert(O.format,O.colorSpace),ee=r.convert(O.type),fe=_(O.internalFormat,Q,ee,O.colorSpace),xe=me(w);j&&ue(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,xe,fe,w.width,w.height):ue(w)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,xe,fe,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,fe,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ce(C,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(w.depthTexture).__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),H(w.depthTexture,0);let ve=n.get(w.depthTexture).__webglTexture,E=me(w);if(w.depthTexture.format===Oi)ue(w)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ve,0,E):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ve,0);else if(w.depthTexture.format===Ls)ue(w)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ve,0,E):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ve,0);else throw new Error("Unknown depthTexture format")}function Pe(C){let w=n.get(C),j=C.isWebGLCubeRenderTarget===!0;if(C.depthTexture&&!w.__autoAllocateDepthBuffer){if(j)throw new Error("target.depthTexture not supported in Cube render targets");Ce(w.__webglFramebuffer,C)}else if(j){w.__webglDepthbuffer=[];for(let ve=0;ve<6;ve++)t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[ve]),w.__webglDepthbuffer[ve]=i.createRenderbuffer(),Me(w.__webglDepthbuffer[ve],C,!1)}else t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer=i.createRenderbuffer(),Me(w.__webglDepthbuffer,C,!1);t.bindFramebuffer(i.FRAMEBUFFER,null)}function qe(C,w,j){let ve=n.get(C);w!==void 0&&he(ve.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),j!==void 0&&Pe(C)}function F(C){let w=C.texture,j=n.get(C),ve=n.get(w);C.addEventListener("dispose",D),C.isWebGLMultipleRenderTargets!==!0&&(ve.__webglTexture===void 0&&(ve.__webglTexture=i.createTexture()),ve.__version=w.version,o.memory.textures++);let E=C.isWebGLCubeRenderTarget===!0,O=C.isWebGLMultipleRenderTargets===!0,Q=p(C)||a;if(E){j.__webglFramebuffer=[];for(let ee=0;ee<6;ee++)if(a&&w.mipmaps&&w.mipmaps.length>0){j.__webglFramebuffer[ee]=[];for(let fe=0;fe<w.mipmaps.length;fe++)j.__webglFramebuffer[ee][fe]=i.createFramebuffer()}else j.__webglFramebuffer[ee]=i.createFramebuffer()}else{if(a&&w.mipmaps&&w.mipmaps.length>0){j.__webglFramebuffer=[];for(let ee=0;ee<w.mipmaps.length;ee++)j.__webglFramebuffer[ee]=i.createFramebuffer()}else j.__webglFramebuffer=i.createFramebuffer();if(O&&s.drawBuffers){let ee=C.texture;for(let fe=0,xe=ee.length;fe<xe;fe++){let Se=n.get(ee[fe]);Se.__webglTexture===void 0&&(Se.__webglTexture=i.createTexture(),o.memory.textures++)}}if(a&&C.samples>0&&ue(C)===!1){let ee=O?w:[w];j.__webglMultisampledFramebuffer=i.createFramebuffer(),j.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let fe=0;fe<ee.length;fe++){let xe=ee[fe];j.__webglColorRenderbuffer[fe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,j.__webglColorRenderbuffer[fe]);let Se=r.convert(xe.format,xe.colorSpace),le=r.convert(xe.type),Ke=_(xe.internalFormat,Se,le,xe.colorSpace,C.isXRRenderTarget===!0),Ne=me(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ne,Ke,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.RENDERBUFFER,j.__webglColorRenderbuffer[fe])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(j.__webglDepthRenderbuffer=i.createRenderbuffer(),Me(j.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(E){t.bindTexture(i.TEXTURE_CUBE_MAP,ve.__webglTexture),K(i.TEXTURE_CUBE_MAP,w,Q);for(let ee=0;ee<6;ee++)if(a&&w.mipmaps&&w.mipmaps.length>0)for(let fe=0;fe<w.mipmaps.length;fe++)he(j.__webglFramebuffer[ee][fe],C,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,fe);else he(j.__webglFramebuffer[ee],C,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0);M(w,Q)&&y(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(O){let ee=C.texture;for(let fe=0,xe=ee.length;fe<xe;fe++){let Se=ee[fe],le=n.get(Se);t.bindTexture(i.TEXTURE_2D,le.__webglTexture),K(i.TEXTURE_2D,Se,Q),he(j.__webglFramebuffer,C,Se,i.COLOR_ATTACHMENT0+fe,i.TEXTURE_2D,0),M(Se,Q)&&y(i.TEXTURE_2D)}t.unbindTexture()}else{let ee=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&a&&(ee=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ee,ve.__webglTexture),K(ee,w,Q),a&&w.mipmaps&&w.mipmaps.length>0)for(let fe=0;fe<w.mipmaps.length;fe++)he(j.__webglFramebuffer[fe],C,w,i.COLOR_ATTACHMENT0,ee,fe);else he(j.__webglFramebuffer,C,w,i.COLOR_ATTACHMENT0,ee,0);M(w,Q)&&y(ee),t.unbindTexture()}C.depthBuffer&&Pe(C)}function Ae(C){let w=p(C)||a,j=C.isWebGLMultipleRenderTargets===!0?C.texture:[C.texture];for(let ve=0,E=j.length;ve<E;ve++){let O=j[ve];if(M(O,w)){let Q=C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,ee=n.get(O).__webglTexture;t.bindTexture(Q,ee),y(Q),t.unbindTexture()}}}function te(C){if(a&&C.samples>0&&ue(C)===!1){let w=C.isWebGLMultipleRenderTargets?C.texture:[C.texture],j=C.width,ve=C.height,E=i.COLOR_BUFFER_BIT,O=[],Q=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ee=n.get(C),fe=C.isWebGLMultipleRenderTargets===!0;if(fe)for(let xe=0;xe<w.length;xe++)t.bindFramebuffer(i.FRAMEBUFFER,ee.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ee.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ee.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ee.__webglFramebuffer);for(let xe=0;xe<w.length;xe++){O.push(i.COLOR_ATTACHMENT0+xe),C.depthBuffer&&O.push(Q);let Se=ee.__ignoreDepthValues!==void 0?ee.__ignoreDepthValues:!1;if(Se===!1&&(C.depthBuffer&&(E|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&(E|=i.STENCIL_BUFFER_BIT)),fe&&i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ee.__webglColorRenderbuffer[xe]),Se===!0&&(i.invalidateFramebuffer(i.READ_FRAMEBUFFER,[Q]),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[Q])),fe){let le=n.get(w[xe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,le,0)}i.blitFramebuffer(0,0,j,ve,0,0,j,ve,E,i.NEAREST),c&&i.invalidateFramebuffer(i.READ_FRAMEBUFFER,O)}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),fe)for(let xe=0;xe<w.length;xe++){t.bindFramebuffer(i.FRAMEBUFFER,ee.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.RENDERBUFFER,ee.__webglColorRenderbuffer[xe]);let Se=n.get(w[xe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ee.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.TEXTURE_2D,Se,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ee.__webglMultisampledFramebuffer)}}function me(C){return Math.min(s.maxSamples,C.samples)}function ue(C){let w=n.get(C);return a&&C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Ue(C){let w=o.render.frame;h.get(C)!==w&&(h.set(C,w),C.update())}function De(C,w){let j=C.colorSpace,ve=C.format,E=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||C.format===Al||j!==ri&&j!==_n&&Mt.getTransfer(j)===Ct&&a===!1&&(e.has("EXT_sRGB")===!0&&ve===In?(C.format=Al,C.minFilter=bn,C.generateMipmaps=!1):w=zo.sRGBToLinear(w)),w}this.allocateTextureUnit=L,this.resetTextureUnits=Y,this.setTexture2D=H,this.setTexture2DArray=Z,this.setTexture3D=X,this.setTextureCube=J,this.rebindTextures=qe,this.setupRenderTarget=F,this.updateRenderTargetMipmap=Ae,this.updateMultisampleRenderTarget=te,this.setupDepthRenderbuffer=Pe,this.setupFrameBufferTexture=he,this.useMultisampledRTT=ue}function Ux(i,e,t){let n=t.isWebGL2;function s(r,o=_n){let a,l=Mt.getTransfer(o);if(r===Si)return i.UNSIGNED_BYTE;if(r===tf)return i.UNSIGNED_SHORT_4_4_4_4;if(r===nf)return i.UNSIGNED_SHORT_5_5_5_1;if(r===Cp)return i.BYTE;if(r===Pp)return i.SHORT;if(r===gc)return i.UNSIGNED_SHORT;if(r===ef)return i.INT;if(r===bi)return i.UNSIGNED_INT;if(r===_i)return i.FLOAT;if(r===vr)return n?i.HALF_FLOAT:(a=e.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===Ip)return i.ALPHA;if(r===In)return i.RGBA;if(r===Lp)return i.LUMINANCE;if(r===Dp)return i.LUMINANCE_ALPHA;if(r===Oi)return i.DEPTH_COMPONENT;if(r===Ls)return i.DEPTH_STENCIL;if(r===Al)return a=e.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===Np)return i.RED;if(r===sf)return i.RED_INTEGER;if(r===kp)return i.RG;if(r===rf)return i.RG_INTEGER;if(r===of)return i.RGBA_INTEGER;if(r===za||r===Ba||r===Ha||r===Ga)if(l===Ct)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===za)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Ba)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Ha)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Ga)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===za)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Ba)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Ha)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Ga)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Mh||r===vh||r===Sh||r===wh)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===Mh)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===vh)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Sh)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===wh)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===af)return a=e.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===Th||r===Ah)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(r===Th)return l===Ct?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===Ah)return l===Ct?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Eh||r===Rh||r===Ch||r===Ph||r===Ih||r===Lh||r===Dh||r===Nh||r===kh||r===Uh||r===Fh||r===Oh||r===zh||r===Bh)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(r===Eh)return l===Ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Rh)return l===Ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Ch)return l===Ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Ph)return l===Ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Ih)return l===Ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Lh)return l===Ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Dh)return l===Ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Nh)return l===Ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===kh)return l===Ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Uh)return l===Ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Fh)return l===Ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Oh)return l===Ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===zh)return l===Ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Bh)return l===Ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Va||r===Hh||r===Gh)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(r===Va)return l===Ct?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Hh)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Gh)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Up||r===Vh||r===Wh||r===Xh)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(r===Va)return a.COMPRESSED_RED_RGTC1_EXT;if(r===Vh)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Wh)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Xh)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Fi?n?i.UNSIGNED_INT_24_8:(a=e.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):i[r]!==void 0?i[r]:null}return{convert:s}}var Hl=class extends Qt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Dt=class extends Tt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Fx={type:"move"},gr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Dt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Dt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Dt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let p=t.getJointPose(x,n),m=this._getHandJoint(c,x);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Fx)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Dt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Gl=class extends Ti{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,g=null,x=t.getContextAttributes(),p=null,m=null,M=[],y=[],_=new Te,A=null,S=new Qt;S.layers.enable(1),S.viewport=new $t;let T=new Qt;T.layers.enable(2),T.viewport=new $t;let D=[S,T],v=new Hl;v.layers.enable(1),v.layers.enable(2);let b=null,R=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let z=M[K];return z===void 0&&(z=new gr,M[K]=z),z.getTargetRaySpace()},this.getControllerGrip=function(K){let z=M[K];return z===void 0&&(z=new gr,M[K]=z),z.getGripSpace()},this.getHand=function(K){let z=M[K];return z===void 0&&(z=new gr,M[K]=z),z.getHandSpace()};function I(K){let z=y.indexOf(K.inputSource);if(z===-1)return;let ae=M[z];ae!==void 0&&(ae.update(K.inputSource,K.frame,c||o),ae.dispatchEvent({type:K.type,data:K.inputSource}))}function Y(){s.removeEventListener("select",I),s.removeEventListener("selectstart",I),s.removeEventListener("selectend",I),s.removeEventListener("squeeze",I),s.removeEventListener("squeezestart",I),s.removeEventListener("squeezeend",I),s.removeEventListener("end",Y),s.removeEventListener("inputsourceschange",L);for(let K=0;K<M.length;K++){let z=y[K];z!==null&&(y[K]=null,M[K].disconnect(z))}b=null,R=null,e.setRenderTarget(p),d=null,f=null,u=null,s=null,m=null,ne.stop(),n.isPresenting=!1,e.setPixelRatio(A),e.setSize(_.width,_.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting},this.setReferenceSpaceType=function(K){a=K,n.isPresenting},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",I),s.addEventListener("selectstart",I),s.addEventListener("selectend",I),s.addEventListener("squeeze",I),s.addEventListener("squeezestart",I),s.addEventListener("squeezeend",I),s.addEventListener("end",Y),s.addEventListener("inputsourceschange",L),x.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(_),s.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let z={antialias:s.renderState.layers===void 0?x.antialias:!0,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,z),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),m=new oi(d.framebufferWidth,d.framebufferHeight,{format:In,type:Si,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil})}else{let z=null,ae=null,_e=null;x.depth&&(_e=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,z=x.stencil?Ls:Oi,ae=x.stencil?Fi:bi);let he={colorFormat:t.RGBA8,depthFormat:_e,scaleFactor:r};u=new XRWebGLBinding(s,t),f=u.createProjectionLayer(he),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),m=new oi(f.textureWidth,f.textureHeight,{format:In,type:Si,depthTexture:new Ko(f.textureWidth,f.textureHeight,ae,void 0,void 0,void 0,void 0,void 0,void 0,z),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0});let Me=e.properties.get(m);Me.__ignoreDepthValues=f.ignoreDepthValues}m.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),ne.setContext(s),ne.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function L(K){for(let z=0;z<K.removed.length;z++){let ae=K.removed[z],_e=y.indexOf(ae);_e>=0&&(y[_e]=null,M[_e].disconnect(ae))}for(let z=0;z<K.added.length;z++){let ae=K.added[z],_e=y.indexOf(ae);if(_e===-1){for(let Me=0;Me<M.length;Me++)if(Me>=y.length){y.push(ae),_e=Me;break}else if(y[Me]===null){y[Me]=ae,_e=Me;break}if(_e===-1)break}let he=M[_e];he&&he.connect(ae)}}let N=new B,H=new B;function Z(K,z,ae){N.setFromMatrixPosition(z.matrixWorld),H.setFromMatrixPosition(ae.matrixWorld);let _e=N.distanceTo(H),he=z.projectionMatrix.elements,Me=ae.projectionMatrix.elements,Ce=he[14]/(he[10]-1),Pe=he[14]/(he[10]+1),qe=(he[9]+1)/he[5],F=(he[9]-1)/he[5],Ae=(he[8]-1)/he[0],te=(Me[8]+1)/Me[0],me=Ce*Ae,ue=Ce*te,Ue=_e/(-Ae+te),De=Ue*-Ae;z.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(De),K.translateZ(Ue),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert();let C=Ce+Ue,w=Pe+Ue,j=me-De,ve=ue+(_e-De),E=qe*Pe/w*C,O=F*Pe/w*C;K.projectionMatrix.makePerspective(j,ve,E,O,C,w),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}function X(K,z){z===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(z.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;v.near=T.near=S.near=K.near,v.far=T.far=S.far=K.far,(b!==v.near||R!==v.far)&&(s.updateRenderState({depthNear:v.near,depthFar:v.far}),b=v.near,R=v.far);let z=K.parent,ae=v.cameras;X(v,z);for(let _e=0;_e<ae.length;_e++)X(ae[_e],z);ae.length===2?Z(v,S,T):v.projectionMatrix.copy(S.projectionMatrix),J(K,v,z)};function J(K,z,ae){ae===null?K.matrix.copy(z.matrixWorld):(K.matrix.copy(ae.matrixWorld),K.matrix.invert(),K.matrix.multiply(z.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(z.projectionMatrix),K.projectionMatrixInverse.copy(z.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=El*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(K){l=K,f!==null&&(f.fixedFoveation=K),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=K)};let q=null;function G(K,z){if(h=z.getViewerPose(c||o),g=z,h!==null){let ae=h.views;d!==null&&(e.setRenderTargetFramebuffer(m,d.framebuffer),e.setRenderTarget(m));let _e=!1;ae.length!==v.cameras.length&&(v.cameras.length=0,_e=!0);for(let he=0;he<ae.length;he++){let Me=ae[he],Ce=null;if(d!==null)Ce=d.getViewport(Me);else{let qe=u.getViewSubImage(f,Me);Ce=qe.viewport,he===0&&(e.setRenderTargetTextures(m,qe.colorTexture,f.ignoreDepthValues?void 0:qe.depthStencilTexture),e.setRenderTarget(m))}let Pe=D[he];Pe===void 0&&(Pe=new Qt,Pe.layers.enable(he),Pe.viewport=new $t,D[he]=Pe),Pe.matrix.fromArray(Me.transform.matrix),Pe.matrix.decompose(Pe.position,Pe.quaternion,Pe.scale),Pe.projectionMatrix.fromArray(Me.projectionMatrix),Pe.projectionMatrixInverse.copy(Pe.projectionMatrix).invert(),Pe.viewport.set(Ce.x,Ce.y,Ce.width,Ce.height),he===0&&(v.matrix.copy(Pe.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),_e===!0&&v.cameras.push(Pe)}}for(let ae=0;ae<M.length;ae++){let _e=y[ae],he=M[ae];_e!==null&&he!==void 0&&he.update(_e,z,c||o)}q&&q(K,z),z.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:z}),g=null}let ne=new df;ne.setAnimationLoop(G),this.setAnimationLoop=function(K){q=K},this.dispose=function(){}}};function Ox(i,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,ff(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,M,y,_){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(p,m):m.isMeshToonMaterial?(r(p,m),u(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m)):m.isMeshStandardMaterial?(r(p,m),f(p,m),m.isMeshPhysicalMaterial&&d(p,m,_)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),x(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?l(p,m,M,y):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===sn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===sn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let M=e.get(m).envMap;if(M&&(p.envMap.value=M,p.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap){p.lightMap.value=m.lightMap;let y=i._useLegacyLights===!0?Math.PI:1;p.lightMapIntensity.value=m.lightMapIntensity*y,t(m.lightMap,p.lightMapTransform)}m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,M,y){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*M,p.scale.value=y*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function f(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),e.get(m).envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,M){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===sn&&p.clearcoatNormalScale.value.negate())),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=M.texture,p.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function x(p,m){let M=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(M.matrixWorld),p.nearDistance.value=M.shadow.camera.near,p.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function zx(i,e,t,n){let s={},r={},o=[],a=t.isWebGL2?i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(M,y){let _=y.program;n.uniformBlockBinding(M,_)}function c(M,y){let _=s[M.id];_===void 0&&(g(M),_=h(M),s[M.id]=_,M.addEventListener("dispose",p));let A=y.program;n.updateUBOMapping(M,A);let S=e.render.frame;r[M.id]!==S&&(f(M),r[M.id]=S)}function h(M){let y=u();M.__bindingPointIndex=y;let _=i.createBuffer(),A=M.__size,S=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,A,S),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,_),_}function u(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return 0}function f(M){let y=s[M.id],_=M.uniforms,A=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let S=0,T=_.length;S<T;S++){let D=Array.isArray(_[S])?_[S]:[_[S]];for(let v=0,b=D.length;v<b;v++){let R=D[v];if(d(R,S,v,A)===!0){let I=R.__offset,Y=Array.isArray(R.value)?R.value:[R.value],L=0;for(let N=0;N<Y.length;N++){let H=Y[N],Z=x(H);typeof H=="number"||typeof H=="boolean"?(R.__data[0]=H,i.bufferSubData(i.UNIFORM_BUFFER,I+L,R.__data)):H.isMatrix3?(R.__data[0]=H.elements[0],R.__data[1]=H.elements[1],R.__data[2]=H.elements[2],R.__data[3]=0,R.__data[4]=H.elements[3],R.__data[5]=H.elements[4],R.__data[6]=H.elements[5],R.__data[7]=0,R.__data[8]=H.elements[6],R.__data[9]=H.elements[7],R.__data[10]=H.elements[8],R.__data[11]=0):(H.toArray(R.__data,L),L+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,I,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(M,y,_,A){let S=M.value,T=y+"_"+_;if(A[T]===void 0)return typeof S=="number"||typeof S=="boolean"?A[T]=S:A[T]=S.clone(),!0;{let D=A[T];if(typeof S=="number"||typeof S=="boolean"){if(D!==S)return A[T]=S,!0}else if(D.equals(S)===!1)return D.copy(S),!0}return!1}function g(M){let y=M.uniforms,_=0,A=16;for(let T=0,D=y.length;T<D;T++){let v=Array.isArray(y[T])?y[T]:[y[T]];for(let b=0,R=v.length;b<R;b++){let I=v[b],Y=Array.isArray(I.value)?I.value:[I.value];for(let L=0,N=Y.length;L<N;L++){let H=Y[L],Z=x(H),X=_%A;X!==0&&A-X<Z.boundary&&(_+=A-X),I.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=_,_+=Z.storage}}}let S=_%A;return S>0&&(_+=A-S),M.__size=_,M.__cache={},this}function x(M){let y={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(y.boundary=4,y.storage=4):M.isVector2?(y.boundary=8,y.storage=8):M.isVector3||M.isColor?(y.boundary=16,y.storage=12):M.isVector4?(y.boundary=16,y.storage=16):M.isMatrix3?(y.boundary=48,y.storage=48):M.isMatrix4?(y.boundary=64,y.storage=64):M.isTexture,y}function p(M){let y=M.target;y.removeEventListener("dispose",p);let _=o.indexOf(y.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function m(){for(let M in s)i.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:l,update:c,dispose:m}}var Bi=class{constructor(e={}){let{canvas:t=Zp(),context:n=null,depth:s=!0,stencil:r=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=e;this.isWebGLRenderer=!0;let f;n!==null?f=n.getContextAttributes().alpha:f=o;let d=new Uint32Array(4),g=new Int32Array(4),x=null,p=null,m=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ut,this._useLegacyLights=!1,this.toneMapping=vi,this.toneMappingExposure=1;let y=this,_=!1,A=0,S=0,T=null,D=-1,v=null,b=new $t,R=new $t,I=null,Y=new Xe(0),L=0,N=t.width,H=t.height,Z=1,X=null,J=null,q=new $t(0,0,N,H),G=new $t(0,0,N,H),ne=!1,K=new wr,z=!1,ae=!1,_e=null,he=new yt,Me=new Te,Ce=new B,Pe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function qe(){return T===null?Z:1}let F=n;function Ae(P,$){for(let se=0;se<P.length;se++){let re=P[se],ie=t.getContext(re,$);if(ie!==null)return ie}return null}try{let P={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r160"),t.addEventListener("webglcontextlost",ge,!1),t.addEventListener("webglcontextrestored",k,!1),t.addEventListener("webglcontextcreationerror",we,!1),F===null){let $=["webgl2","webgl","experimental-webgl"];if(y.isWebGL1Renderer===!0&&$.shift(),F=Ae($,P),F===null)throw Ae($)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&F instanceof WebGLRenderingContext,F.getShaderPrecisionFormat===void 0&&(F.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(P){throw P}let te,me,ue,Ue,De,C,w,j,ve,E,O,Q,ee,fe,xe,Se,le,Ke,Ne,be,V,Ie,de,Be;function Ge(){te=new s1(F),me=new jg(F,te,e),te.init(me),Ie=new Ux(F,te,me),ue=new Nx(F,te,me),Ue=new a1(F),De=new vx,C=new kx(F,te,ue,De,me,Ie,Ue),w=new e1(y),j=new i1(y),ve=new m0(F,me),de=new Jg(F,te,ve,me),E=new r1(F,ve,Ue,de),O=new u1(F,E,ve,Ue),Ne=new h1(F,me,C),Se=new Qg(De),Q=new Mx(y,w,j,te,me,de,Se),ee=new Ox(y,De),fe=new wx,xe=new Px(te,me),Ke=new Kg(y,w,j,ue,O,f,l),le=new Dx(y,O,me),Be=new zx(F,Ue,me,ue),be=new $g(F,te,Ue,me),V=new o1(F,te,Ue,me),Ue.programs=Q.programs,y.capabilities=me,y.extensions=te,y.properties=De,y.renderLists=fe,y.shadowMap=le,y.state=ue,y.info=Ue}Ge();let Fe=new Gl(y,F);this.xr=Fe,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let P=te.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=te.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return Z},this.setPixelRatio=function(P){P!==void 0&&(Z=P,this.setSize(N,H,!1))},this.getSize=function(P){return P.set(N,H)},this.setSize=function(P,$,se=!0){Fe.isPresenting||(N=P,H=$,t.width=Math.floor(P*Z),t.height=Math.floor($*Z),se===!0&&(t.style.width=P+"px",t.style.height=$+"px"),this.setViewport(0,0,P,$))},this.getDrawingBufferSize=function(P){return P.set(N*Z,H*Z).floor()},this.setDrawingBufferSize=function(P,$,se){N=P,H=$,Z=se,t.width=Math.floor(P*se),t.height=Math.floor($*se),this.setViewport(0,0,P,$)},this.getCurrentViewport=function(P){return P.copy(b)},this.getViewport=function(P){return P.copy(q)},this.setViewport=function(P,$,se,re){P.isVector4?q.set(P.x,P.y,P.z,P.w):q.set(P,$,se,re),ue.viewport(b.copy(q).multiplyScalar(Z).floor())},this.getScissor=function(P){return P.copy(G)},this.setScissor=function(P,$,se,re){P.isVector4?G.set(P.x,P.y,P.z,P.w):G.set(P,$,se,re),ue.scissor(R.copy(G).multiplyScalar(Z).floor())},this.getScissorTest=function(){return ne},this.setScissorTest=function(P){ue.setScissorTest(ne=P)},this.setOpaqueSort=function(P){X=P},this.setTransparentSort=function(P){J=P},this.getClearColor=function(P){return P.copy(Ke.getClearColor())},this.setClearColor=function(){Ke.setClearColor.apply(Ke,arguments)},this.getClearAlpha=function(){return Ke.getClearAlpha()},this.setClearAlpha=function(){Ke.setClearAlpha.apply(Ke,arguments)},this.clear=function(P=!0,$=!0,se=!0){let re=0;if(P){let ie=!1;if(T!==null){let ze=T.texture.format;ie=ze===of||ze===rf||ze===sf}if(ie){let ze=T.texture.type,Ze=ze===Si||ze===bi||ze===gc||ze===Fi||ze===tf||ze===nf,je=Ke.getClearColor(),Qe=Ke.getClearAlpha(),Je=je.r,it=je.g,at=je.b;Ze?(d[0]=Je,d[1]=it,d[2]=at,d[3]=Qe,F.clearBufferuiv(F.COLOR,0,d)):(g[0]=Je,g[1]=it,g[2]=at,g[3]=Qe,F.clearBufferiv(F.COLOR,0,g))}else re|=F.COLOR_BUFFER_BIT}$&&(re|=F.DEPTH_BUFFER_BIT),se&&(re|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(re)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ge,!1),t.removeEventListener("webglcontextrestored",k,!1),t.removeEventListener("webglcontextcreationerror",we,!1),fe.dispose(),xe.dispose(),De.dispose(),w.dispose(),j.dispose(),O.dispose(),de.dispose(),Be.dispose(),Q.dispose(),Fe.dispose(),Fe.removeEventListener("sessionstart",wt),Fe.removeEventListener("sessionend",dt),_e&&(_e.dispose(),_e=null),Ft.stop()};function ge(P){P.preventDefault(),_=!0}function k(){_=!1;let P=Ue.autoReset,$=le.enabled,se=le.autoUpdate,re=le.needsUpdate,ie=le.type;Ge(),Ue.autoReset=P,le.enabled=$,le.autoUpdate=se,le.needsUpdate=re,le.type=ie}function we(P){}function Re(P){let $=P.target;$.removeEventListener("dispose",Re),Ve($)}function Ve(P){He(P),De.remove(P)}function He(P){let $=De.get(P).programs;$!==void 0&&($.forEach(function(se){Q.releaseProgram(se)}),P.isShaderMaterial&&Q.releaseShaderCache(P))}this.renderBufferDirect=function(P,$,se,re,ie,ze){$===null&&($=Pe);let Ze=ie.isMesh&&ie.matrixWorld.determinant()<0,je=Gr(P,$,se,re,ie);ue.setMaterial(re,Ze);let Qe=se.index,Je=1;if(re.wireframe===!0){if(Qe=E.getWireframeAttribute(se),Qe===void 0)return;Je=2}let it=se.drawRange,at=se.attributes.position,kt=it.start*Je,Ot=(it.start+it.count)*Je;ze!==null&&(kt=Math.max(kt,ze.start*Je),Ot=Math.min(Ot,(ze.start+ze.count)*Je)),Qe!==null?(kt=Math.max(kt,0),Ot=Math.min(Ot,Qe.count)):at!=null&&(kt=Math.max(kt,0),Ot=Math.min(Ot,at.count));let Et=Ot-kt;if(Et<0||Et===1/0)return;de.setup(ie,re,je,se,Qe);let jt,Rt=be;if(Qe!==null&&(jt=ve.get(Qe),Rt=V,Rt.setIndex(jt)),ie.isMesh)re.wireframe===!0?(ue.setLineWidth(re.wireframeLinewidth*qe()),Rt.setMode(F.LINES)):Rt.setMode(F.TRIANGLES);else if(ie.isLine){let st=re.linewidth;st===void 0&&(st=1),ue.setLineWidth(st*qe()),ie.isLineSegments?Rt.setMode(F.LINES):ie.isLineLoop?Rt.setMode(F.LINE_LOOP):Rt.setMode(F.LINE_STRIP)}else ie.isPoints?Rt.setMode(F.POINTS):ie.isSprite&&Rt.setMode(F.TRIANGLES);if(ie.isBatchedMesh)Rt.renderMultiDraw(ie._multiDrawStarts,ie._multiDrawCounts,ie._multiDrawCount);else if(ie.isInstancedMesh)Rt.renderInstances(kt,Et,ie.count);else if(se.isInstancedBufferGeometry){let st=se._maxInstanceCount!==void 0?se._maxInstanceCount:1/0,On=Math.min(se.instanceCount,st);Rt.renderInstances(kt,Et,On)}else Rt.render(kt,Et)};function tt(P,$,se){P.transparent===!0&&P.side===zt&&P.forceSinglePass===!1?(P.side=sn,P.needsUpdate=!0,ui(P,$,se),P.side=wi,P.needsUpdate=!0,ui(P,$,se),P.side=zt):ui(P,$,se)}this.compile=function(P,$,se=null){se===null&&(se=P),p=xe.get(se),p.init(),M.push(p),se.traverseVisible(function(ie){ie.isLight&&ie.layers.test($.layers)&&(p.pushLight(ie),ie.castShadow&&p.pushShadow(ie))}),P!==se&&P.traverseVisible(function(ie){ie.isLight&&ie.layers.test($.layers)&&(p.pushLight(ie),ie.castShadow&&p.pushShadow(ie))}),p.setupLights(y._useLegacyLights);let re=new Set;return P.traverse(function(ie){let ze=ie.material;if(ze)if(Array.isArray(ze))for(let Ze=0;Ze<ze.length;Ze++){let je=ze[Ze];tt(je,se,ie),re.add(je)}else tt(ze,se,ie),re.add(ze)}),M.pop(),p=null,re},this.compileAsync=function(P,$,se=null){let re=this.compile(P,$,se);return new Promise(ie=>{function ze(){if(re.forEach(function(Ze){De.get(Ze).currentProgram.isReady()&&re.delete(Ze)}),re.size===0){ie(P);return}setTimeout(ze,10)}te.get("KHR_parallel_shader_compile")!==null?ze():setTimeout(ze,10)})};let ot=null;function ft(P){ot&&ot(P)}function wt(){Ft.stop()}function dt(){Ft.start()}let Ft=new df;Ft.setAnimationLoop(ft),typeof self<"u"&&Ft.setContext(self),this.setAnimationLoop=function(P){ot=P,Fe.setAnimationLoop(P),P===null?Ft.stop():Ft.start()},Fe.addEventListener("sessionstart",wt),Fe.addEventListener("sessionend",dt),this.render=function(P,$){if($!==void 0&&$.isCamera!==!0||_===!0)return;P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),Fe.enabled===!0&&Fe.isPresenting===!0&&(Fe.cameraAutoUpdate===!0&&Fe.updateCamera($),$=Fe.getCamera()),P.isScene===!0&&P.onBeforeRender(y,P,$,T),p=xe.get(P,M.length),p.init(),M.push(p),he.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),K.setFromProjectionMatrix(he),ae=this.localClippingEnabled,z=Se.init(this.clippingPlanes,ae),x=fe.get(P,m.length),x.init(),m.push(x),xt(P,$,0,y.sortObjects),x.finish(),y.sortObjects===!0&&x.sort(X,J),this.info.render.frame++,z===!0&&Se.beginShadows();let se=p.state.shadowsArray;if(le.render(se,P,$),z===!0&&Se.endShadows(),this.info.autoReset===!0&&this.info.reset(),Ke.render(x,P),p.setupLights(y._useLegacyLights),$.isArrayCamera){let re=$.cameras;for(let ie=0,ze=re.length;ie<ze;ie++){let Ze=re[ie];xn(x,P,Ze,Ze.viewport)}}else xn(x,P,$);T!==null&&(C.updateMultisampleRenderTarget(T),C.updateRenderTargetMipmap(T)),P.isScene===!0&&P.onAfterRender(y,P,$),de.resetDefaultState(),D=-1,v=null,M.pop(),M.length>0?p=M[M.length-1]:p=null,m.pop(),m.length>0?x=m[m.length-1]:x=null};function xt(P,$,se,re){if(P.visible===!1)return;if(P.layers.test($.layers)){if(P.isGroup)se=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update($);else if(P.isLight)p.pushLight(P),P.castShadow&&p.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||K.intersectsSprite(P)){re&&Ce.setFromMatrixPosition(P.matrixWorld).applyMatrix4(he);let Ze=O.update(P),je=P.material;je.visible&&x.push(P,Ze,je,se,Ce.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||K.intersectsObject(P))){let Ze=O.update(P),je=P.material;if(re&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),Ce.copy(P.boundingSphere.center)):(Ze.boundingSphere===null&&Ze.computeBoundingSphere(),Ce.copy(Ze.boundingSphere.center)),Ce.applyMatrix4(P.matrixWorld).applyMatrix4(he)),Array.isArray(je)){let Qe=Ze.groups;for(let Je=0,it=Qe.length;Je<it;Je++){let at=Qe[Je],kt=je[at.materialIndex];kt&&kt.visible&&x.push(P,Ze,kt,se,Ce.z,at)}}else je.visible&&x.push(P,Ze,je,se,Ce.z,null)}}let ze=P.children;for(let Ze=0,je=ze.length;Ze<je;Ze++)xt(ze[Ze],$,se,re)}function xn(P,$,se,re){let ie=P.opaque,ze=P.transmissive,Ze=P.transparent;p.setupLightsView(se),z===!0&&Se.setGlobalState(y.clippingPlanes,se),ze.length>0&&Ci(ie,ze,$,se),re&&ue.viewport(b.copy(re)),ie.length>0&&Fn(ie,$,se),ze.length>0&&Fn(ze,$,se),Ze.length>0&&Fn(Ze,$,se),ue.buffers.depth.setTest(!0),ue.buffers.depth.setMask(!0),ue.buffers.color.setMask(!0),ue.setPolygonOffset(!1)}function Ci(P,$,se,re){if((se.isScene===!0?se.overrideMaterial:null)!==null)return;let ze=me.isWebGL2;_e===null&&(_e=new oi(1,1,{generateMipmaps:!0,type:te.has("EXT_color_buffer_half_float")?vr:Si,minFilter:Mr,samples:ze?4:0})),y.getDrawingBufferSize(Me),ze?_e.setSize(Me.x,Me.y):_e.setSize(Rl(Me.x),Rl(Me.y));let Ze=y.getRenderTarget();y.setRenderTarget(_e),y.getClearColor(Y),L=y.getClearAlpha(),L<1&&y.setClearColor(16777215,.5),y.clear();let je=y.toneMapping;y.toneMapping=vi,Fn(P,se,re),C.updateMultisampleRenderTarget(_e),C.updateRenderTargetMipmap(_e);let Qe=!1;for(let Je=0,it=$.length;Je<it;Je++){let at=$[Je],kt=at.object,Ot=at.geometry,Et=at.material,jt=at.group;if(Et.side===zt&&kt.layers.test(re.layers)){let Rt=Et.side;Et.side=sn,Et.needsUpdate=!0,fn(kt,se,re,Ot,Et,jt),Et.side=Rt,Et.needsUpdate=!0,Qe=!0}}Qe===!0&&(C.updateMultisampleRenderTarget(_e),C.updateRenderTargetMipmap(_e)),y.setRenderTarget(Ze),y.setClearColor(Y,L),y.toneMapping=je}function Fn(P,$,se){let re=$.isScene===!0?$.overrideMaterial:null;for(let ie=0,ze=P.length;ie<ze;ie++){let Ze=P[ie],je=Ze.object,Qe=Ze.geometry,Je=re===null?Ze.material:re,it=Ze.group;je.layers.test(se.layers)&&fn(je,$,se,Qe,Je,it)}}function fn(P,$,se,re,ie,ze){P.onBeforeRender(y,$,se,re,ie,ze),P.modelViewMatrix.multiplyMatrices(se.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),ie.onBeforeRender(y,$,se,re,P,ze),ie.transparent===!0&&ie.side===zt&&ie.forceSinglePass===!1?(ie.side=sn,ie.needsUpdate=!0,y.renderBufferDirect(se,$,re,ie,P,ze),ie.side=wi,ie.needsUpdate=!0,y.renderBufferDirect(se,$,re,ie,P,ze),ie.side=zt):y.renderBufferDirect(se,$,re,ie,P,ze),P.onAfterRender(y,$,se,re,ie,ze)}function ui(P,$,se){$.isScene!==!0&&($=Pe);let re=De.get(P),ie=p.state.lights,ze=p.state.shadowsArray,Ze=ie.state.version,je=Q.getParameters(P,ie.state,ze,$,se),Qe=Q.getProgramCacheKey(je),Je=re.programs;re.environment=P.isMeshStandardMaterial?$.environment:null,re.fog=$.fog,re.envMap=(P.isMeshStandardMaterial?j:w).get(P.envMap||re.environment),Je===void 0&&(P.addEventListener("dispose",Re),Je=new Map,re.programs=Je);let it=Je.get(Qe);if(it!==void 0){if(re.currentProgram===it&&re.lightsStateVersion===Ze)return Qs(P,je),it}else je.uniforms=Q.getUniforms(P),P.onBuild(se,je,y),P.onBeforeCompile(je,y),it=Q.acquireProgram(je,Qe),Je.set(Qe,it),re.uniforms=je.uniforms;let at=re.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(at.clippingPlanes=Se.uniform),Qs(P,je),re.needsLights=wn(P),re.lightsStateVersion=Ze,re.needsLights&&(at.ambientLightColor.value=ie.state.ambient,at.lightProbe.value=ie.state.probe,at.directionalLights.value=ie.state.directional,at.directionalLightShadows.value=ie.state.directionalShadow,at.spotLights.value=ie.state.spot,at.spotLightShadows.value=ie.state.spotShadow,at.rectAreaLights.value=ie.state.rectArea,at.ltc_1.value=ie.state.rectAreaLTC1,at.ltc_2.value=ie.state.rectAreaLTC2,at.pointLights.value=ie.state.point,at.pointLightShadows.value=ie.state.pointShadow,at.hemisphereLights.value=ie.state.hemi,at.directionalShadowMap.value=ie.state.directionalShadowMap,at.directionalShadowMatrix.value=ie.state.directionalShadowMatrix,at.spotShadowMap.value=ie.state.spotShadowMap,at.spotLightMatrix.value=ie.state.spotLightMatrix,at.spotLightMap.value=ie.state.spotLightMap,at.pointShadowMap.value=ie.state.pointShadowMap,at.pointShadowMatrix.value=ie.state.pointShadowMatrix),re.currentProgram=it,re.uniformsList=null,it}function js(P){if(P.uniformsList===null){let $=P.currentProgram.getUniforms();P.uniformsList=Cs.seqWithValue($.seq,P.uniforms)}return P.uniformsList}function Qs(P,$){let se=De.get(P);se.outputColorSpace=$.outputColorSpace,se.batching=$.batching,se.instancing=$.instancing,se.instancingColor=$.instancingColor,se.skinning=$.skinning,se.morphTargets=$.morphTargets,se.morphNormals=$.morphNormals,se.morphColors=$.morphColors,se.morphTargetsCount=$.morphTargetsCount,se.numClippingPlanes=$.numClippingPlanes,se.numIntersection=$.numClipIntersection,se.vertexAlphas=$.vertexAlphas,se.vertexTangents=$.vertexTangents,se.toneMapping=$.toneMapping}function Gr(P,$,se,re,ie){$.isScene!==!0&&($=Pe),C.resetTextureUnits();let ze=$.fog,Ze=re.isMeshStandardMaterial?$.environment:null,je=T===null?y.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:ri,Qe=(re.isMeshStandardMaterial?j:w).get(re.envMap||Ze),Je=re.vertexColors===!0&&!!se.attributes.color&&se.attributes.color.itemSize===4,it=!!se.attributes.tangent&&(!!re.normalMap||re.anisotropy>0),at=!!se.morphAttributes.position,kt=!!se.morphAttributes.normal,Ot=!!se.morphAttributes.color,Et=vi;re.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(Et=y.toneMapping);let jt=se.morphAttributes.position||se.morphAttributes.normal||se.morphAttributes.color,Rt=jt!==void 0?jt.length:0,st=De.get(re),On=p.state.lights;if(z===!0&&(ae===!0||P!==v)){let cn=P===v&&re.id===D;Se.setState(re,P,cn)}let It=!1;re.version===st.__version?(st.needsLights&&st.lightsStateVersion!==On.state.version||st.outputColorSpace!==je||ie.isBatchedMesh&&st.batching===!1||!ie.isBatchedMesh&&st.batching===!0||ie.isInstancedMesh&&st.instancing===!1||!ie.isInstancedMesh&&st.instancing===!0||ie.isSkinnedMesh&&st.skinning===!1||!ie.isSkinnedMesh&&st.skinning===!0||ie.isInstancedMesh&&st.instancingColor===!0&&ie.instanceColor===null||ie.isInstancedMesh&&st.instancingColor===!1&&ie.instanceColor!==null||st.envMap!==Qe||re.fog===!0&&st.fog!==ze||st.numClippingPlanes!==void 0&&(st.numClippingPlanes!==Se.numPlanes||st.numIntersection!==Se.numIntersection)||st.vertexAlphas!==Je||st.vertexTangents!==it||st.morphTargets!==at||st.morphNormals!==kt||st.morphColors!==Ot||st.toneMapping!==Et||me.isWebGL2===!0&&st.morphTargetsCount!==Rt)&&(It=!0):(It=!0,st.__version=re.version);let en=st.currentProgram;It===!0&&(en=ui(re,$,ie));let er=!1,fi=!1,$i=!1,Zt=en.getUniforms(),Tn=st.uniforms;if(ue.useProgram(en.program)&&(er=!0,fi=!0,$i=!0),re.id!==D&&(D=re.id,fi=!0),er||v!==P){Zt.setValue(F,"projectionMatrix",P.projectionMatrix),Zt.setValue(F,"viewMatrix",P.matrixWorldInverse);let cn=Zt.map.cameraPosition;cn!==void 0&&cn.setValue(F,Ce.setFromMatrixPosition(P.matrixWorld)),me.logarithmicDepthBuffer&&Zt.setValue(F,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(re.isMeshPhongMaterial||re.isMeshToonMaterial||re.isMeshLambertMaterial||re.isMeshBasicMaterial||re.isMeshStandardMaterial||re.isShaderMaterial)&&Zt.setValue(F,"isOrthographic",P.isOrthographicCamera===!0),v!==P&&(v=P,fi=!0,$i=!0)}if(ie.isSkinnedMesh){Zt.setOptional(F,ie,"bindMatrix"),Zt.setOptional(F,ie,"bindMatrixInverse");let cn=ie.skeleton;cn&&me.floatVertexTextures&&(cn.boneTexture===null&&cn.computeBoneTexture(),Zt.setValue(F,"boneTexture",cn.boneTexture,C))}ie.isBatchedMesh&&(Zt.setOptional(F,ie,"batchingTexture"),Zt.setValue(F,"batchingTexture",ie._matricesTexture,C));let tr=se.morphAttributes;if((tr.position!==void 0||tr.normal!==void 0||tr.color!==void 0&&me.isWebGL2===!0)&&Ne.update(ie,se,en),(fi||st.receiveShadow!==ie.receiveShadow)&&(st.receiveShadow=ie.receiveShadow,Zt.setValue(F,"receiveShadow",ie.receiveShadow)),re.isMeshGouraudMaterial&&re.envMap!==null&&(Tn.envMap.value=Qe,Tn.flipEnvMap.value=Qe.isCubeTexture&&Qe.isRenderTargetTexture===!1?-1:1),fi&&(Zt.setValue(F,"toneMappingExposure",y.toneMappingExposure),st.needsLights&&Vr(Tn,$i),ze&&re.fog===!0&&ee.refreshFogUniforms(Tn,ze),ee.refreshMaterialUniforms(Tn,re,Z,H,_e),Cs.upload(F,js(st),Tn,C)),re.isShaderMaterial&&re.uniformsNeedUpdate===!0&&(Cs.upload(F,js(st),Tn,C),re.uniformsNeedUpdate=!1),re.isSpriteMaterial&&Zt.setValue(F,"center",ie.center),Zt.setValue(F,"modelViewMatrix",ie.modelViewMatrix),Zt.setValue(F,"normalMatrix",ie.normalMatrix),Zt.setValue(F,"modelMatrix",ie.matrixWorld),re.isShaderMaterial||re.isRawShaderMaterial){let cn=re.uniformsGroups;for(let nr=0,Ra=cn.length;nr<Ra;nr++)if(me.isWebGL2){let Wr=cn[nr];Be.update(Wr,en),Be.bind(Wr,en)}}return en}function Vr(P,$){P.ambientLightColor.needsUpdate=$,P.lightProbe.needsUpdate=$,P.directionalLights.needsUpdate=$,P.directionalLightShadows.needsUpdate=$,P.pointLights.needsUpdate=$,P.pointLightShadows.needsUpdate=$,P.spotLights.needsUpdate=$,P.spotLightShadows.needsUpdate=$,P.rectAreaLights.needsUpdate=$,P.hemisphereLights.needsUpdate=$}function wn(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(P,$,se){De.get(P.texture).__webglTexture=$,De.get(P.depthTexture).__webglTexture=se;let re=De.get(P);re.__hasExternalTextures=!0,re.__hasExternalTextures&&(re.__autoAllocateDepthBuffer=se===void 0,re.__autoAllocateDepthBuffer||te.has("WEBGL_multisampled_render_to_texture")===!0&&(re.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(P,$){let se=De.get(P);se.__webglFramebuffer=$,se.__useDefaultFramebuffer=$===void 0},this.setRenderTarget=function(P,$=0,se=0){T=P,A=$,S=se;let re=!0,ie=null,ze=!1,Ze=!1;if(P){let Qe=De.get(P);Qe.__useDefaultFramebuffer!==void 0?(ue.bindFramebuffer(F.FRAMEBUFFER,null),re=!1):Qe.__webglFramebuffer===void 0?C.setupRenderTarget(P):Qe.__hasExternalTextures&&C.rebindTextures(P,De.get(P.texture).__webglTexture,De.get(P.depthTexture).__webglTexture);let Je=P.texture;(Je.isData3DTexture||Je.isDataArrayTexture||Je.isCompressedArrayTexture)&&(Ze=!0);let it=De.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(it[$])?ie=it[$][se]:ie=it[$],ze=!0):me.isWebGL2&&P.samples>0&&C.useMultisampledRTT(P)===!1?ie=De.get(P).__webglMultisampledFramebuffer:Array.isArray(it)?ie=it[se]:ie=it,b.copy(P.viewport),R.copy(P.scissor),I=P.scissorTest}else b.copy(q).multiplyScalar(Z).floor(),R.copy(G).multiplyScalar(Z).floor(),I=ne;if(ue.bindFramebuffer(F.FRAMEBUFFER,ie)&&me.drawBuffers&&re&&ue.drawBuffers(P,ie),ue.viewport(b),ue.scissor(R),ue.setScissorTest(I),ze){let Qe=De.get(P.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+$,Qe.__webglTexture,se)}else if(Ze){let Qe=De.get(P.texture),Je=$||0;F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,Qe.__webglTexture,se||0,Je)}D=-1},this.readRenderTargetPixels=function(P,$,se,re,ie,ze,Ze){if(!(P&&P.isWebGLRenderTarget))return;let je=De.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Ze!==void 0&&(je=je[Ze]),je){ue.bindFramebuffer(F.FRAMEBUFFER,je);try{let Qe=P.texture,Je=Qe.format,it=Qe.type;if(Je!==In&&Ie.convert(Je)!==F.getParameter(F.IMPLEMENTATION_COLOR_READ_FORMAT))return;let at=it===vr&&(te.has("EXT_color_buffer_half_float")||me.isWebGL2&&te.has("EXT_color_buffer_float"));if(it!==Si&&Ie.convert(it)!==F.getParameter(F.IMPLEMENTATION_COLOR_READ_TYPE)&&!(it===_i&&(me.isWebGL2||te.has("OES_texture_float")||te.has("WEBGL_color_buffer_float")))&&!at)return;$>=0&&$<=P.width-re&&se>=0&&se<=P.height-ie&&F.readPixels($,se,re,ie,Ie.convert(Je),Ie.convert(it),ze)}finally{let Qe=T!==null?De.get(T).__webglFramebuffer:null;ue.bindFramebuffer(F.FRAMEBUFFER,Qe)}}},this.copyFramebufferToTexture=function(P,$,se=0){let re=Math.pow(2,-se),ie=Math.floor($.image.width*re),ze=Math.floor($.image.height*re);C.setTexture2D($,0),F.copyTexSubImage2D(F.TEXTURE_2D,se,0,0,P.x,P.y,ie,ze),ue.unbindTexture()},this.copyTextureToTexture=function(P,$,se,re=0){let ie=$.image.width,ze=$.image.height,Ze=Ie.convert(se.format),je=Ie.convert(se.type);C.setTexture2D(se,0),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,se.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,se.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,se.unpackAlignment),$.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,re,P.x,P.y,ie,ze,Ze,je,$.image.data):$.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,re,P.x,P.y,$.mipmaps[0].width,$.mipmaps[0].height,Ze,$.mipmaps[0].data):F.texSubImage2D(F.TEXTURE_2D,re,P.x,P.y,Ze,je,$.image),re===0&&se.generateMipmaps&&F.generateMipmap(F.TEXTURE_2D),ue.unbindTexture()},this.copyTextureToTexture3D=function(P,$,se,re,ie=0){if(y.isWebGL1Renderer)return;let ze=P.max.x-P.min.x+1,Ze=P.max.y-P.min.y+1,je=P.max.z-P.min.z+1,Qe=Ie.convert(re.format),Je=Ie.convert(re.type),it;if(re.isData3DTexture)C.setTexture3D(re,0),it=F.TEXTURE_3D;else if(re.isDataArrayTexture||re.isCompressedArrayTexture)C.setTexture2DArray(re,0),it=F.TEXTURE_2D_ARRAY;else return;F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,re.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,re.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,re.unpackAlignment);let at=F.getParameter(F.UNPACK_ROW_LENGTH),kt=F.getParameter(F.UNPACK_IMAGE_HEIGHT),Ot=F.getParameter(F.UNPACK_SKIP_PIXELS),Et=F.getParameter(F.UNPACK_SKIP_ROWS),jt=F.getParameter(F.UNPACK_SKIP_IMAGES),Rt=se.isCompressedTexture?se.mipmaps[ie]:se.image;F.pixelStorei(F.UNPACK_ROW_LENGTH,Rt.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Rt.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,P.min.x),F.pixelStorei(F.UNPACK_SKIP_ROWS,P.min.y),F.pixelStorei(F.UNPACK_SKIP_IMAGES,P.min.z),se.isDataTexture||se.isData3DTexture?F.texSubImage3D(it,ie,$.x,$.y,$.z,ze,Ze,je,Qe,Je,Rt.data):se.isCompressedArrayTexture?F.compressedTexSubImage3D(it,ie,$.x,$.y,$.z,ze,Ze,je,Qe,Rt.data):F.texSubImage3D(it,ie,$.x,$.y,$.z,ze,Ze,je,Qe,Je,Rt),F.pixelStorei(F.UNPACK_ROW_LENGTH,at),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,kt),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Ot),F.pixelStorei(F.UNPACK_SKIP_ROWS,Et),F.pixelStorei(F.UNPACK_SKIP_IMAGES,jt),ie===0&&re.generateMipmaps&&F.generateMipmap(it),ue.unbindTexture()},this.initTexture=function(P){P.isCubeTexture?C.setTextureCube(P,0):P.isData3DTexture?C.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?C.setTexture2DArray(P,0):C.setTexture2D(P,0),ue.unbindTexture()},this.resetState=function(){A=0,S=0,T=null,ue.reset(),de.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ii}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===yc?"display-p3":"srgb",t.unpackColorSpace=Mt.workingColorSpace===fa?"display-p3":"srgb"}get outputEncoding(){return this.outputColorSpace===ut?zi:lf}set outputEncoding(e){this.outputColorSpace=e===zi?ut:ri}get useLegacyLights(){return this._useLegacyLights}set useLegacyLights(e){this._useLegacyLights=e}},Vl=class extends Bi{};Vl.prototype.isWebGL1Renderer=!0;var Tr=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Xe(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ks=class extends Tt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}},Wl=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Tl,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=si()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=si()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=si()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},rn=new B,Jo=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.applyMatrix4(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.applyNormalMatrix(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.transformDirection(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}setX(e,t){return this.normalized&&(t=St(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=St(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=St(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=St(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=ni(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=ni(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=ni(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=ni(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=St(t,this.array),n=St(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=St(t,this.array),n=St(n,this.array),s=St(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=St(t,this.array),n=St(n,this.array),s=St(s,this.array),r=St(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new nt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Hi=class extends Ln{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Xe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ys,hr=new B,bs=new B,_s=new B,Ms=new Te,ur=new Te,bf=new yt,_o=new B,fr=new B,Mo=new B,ku=new Te,ml=new Te,Uu=new Te,Us=class extends Tt{constructor(e=new Hi){if(super(),this.isSprite=!0,this.type="Sprite",ys===void 0){ys=new gt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Wl(t,5);ys.setIndex([0,1,2,0,2,3]),ys.setAttribute("position",new Jo(n,3,0,!1)),ys.setAttribute("uv",new Jo(n,2,3,!1))}this.geometry=ys,this.material=e,this.center=new Te(.5,.5)}raycast(e,t){e.camera,bs.setFromMatrixScale(this.matrixWorld),bf.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),_s.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&bs.multiplyScalar(-_s.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;vo(_o.set(-.5,-.5,0),_s,o,bs,s,r),vo(fr.set(.5,-.5,0),_s,o,bs,s,r),vo(Mo.set(.5,.5,0),_s,o,bs,s,r),ku.set(0,0),ml.set(1,0),Uu.set(1,1);let a=e.ray.intersectTriangle(_o,fr,Mo,!1,hr);if(a===null&&(vo(fr.set(-.5,.5,0),_s,o,bs,s,r),ml.set(0,1),a=e.ray.intersectTriangle(_o,Mo,fr,!1,hr),a===null))return;let l=e.ray.origin.distanceTo(hr);l<e.near||l>e.far||t.push({distance:l,point:hr.clone(),uv:Ui.getInterpolation(hr,_o,fr,Mo,ku,ml,Uu,new Te),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function vo(i,e,t,n,s,r){Ms.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(ur.x=r*Ms.x-s*Ms.y,ur.y=s*Ms.x+r*Ms.y):ur.copy(Ms),i.copy(e),i.x+=ur.x,i.y+=ur.y,i.applyMatrix4(bf)}var $o=class extends nt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},vs=new yt,Fu=new yt,So=[],Ou=new ai,Bx=new yt,dr=new We,pr=new li,vn=class extends We{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new $o(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Bx)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ai),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,vs),Ou.copy(e.boundingBox).applyMatrix4(vs),this.boundingBox.union(Ou)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new li),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,vs),pr.copy(e.boundingSphere).applyMatrix4(vs),this.boundingSphere.union(pr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}raycast(e,t){let n=this.matrixWorld,s=this.count;if(dr.geometry=this.geometry,dr.material=this.material,dr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),pr.copy(this.boundingSphere),pr.applyMatrix4(n),e.ray.intersectsSphere(pr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,vs),Fu.multiplyMatrices(n,vs),dr.matrixWorld=Fu,dr.raycast(e,So);for(let o=0,a=So.length;o<a;o++){let l=So[o];l.instanceId=r,l.object=this,t.push(l)}So.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new $o(new Float32Array(this.instanceMatrix.count*3),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var Ar=class extends Ln{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Xe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},zu=new B,Bu=new B,Hu=new yt,gl=new Sr,wo=new li,Xl=class extends Tt{constructor(e=new gt,t=new Ar){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)zu.fromBufferAttribute(t,s-1),Bu.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=zu.distanceTo(Bu);e.setAttribute("lineDistance",new mt(n,1))}return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),wo.copy(n.boundingSphere),wo.applyMatrix4(s),wo.radius+=r,e.ray.intersectsSphere(wo)===!1)return;Hu.copy(s).invert(),gl.copy(e.ray).applyMatrix4(Hu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=new B,h=new B,u=new B,f=new B,d=this.isLineSegments?2:1,g=n.index,p=n.attributes.position;if(g!==null){let m=Math.max(0,o.start),M=Math.min(g.count,o.start+o.count);for(let y=m,_=M-1;y<_;y+=d){let A=g.getX(y),S=g.getX(y+1);if(c.fromBufferAttribute(p,A),h.fromBufferAttribute(p,S),gl.distanceSqToSegment(c,h,f,u)>l)continue;f.applyMatrix4(this.matrixWorld);let D=e.ray.origin.distanceTo(f);D<e.near||D>e.far||t.push({distance:D,point:u.clone().applyMatrix4(this.matrixWorld),index:y,face:null,faceIndex:null,object:this})}}else{let m=Math.max(0,o.start),M=Math.min(p.count,o.start+o.count);for(let y=m,_=M-1;y<_;y+=d){if(c.fromBufferAttribute(p,y),h.fromBufferAttribute(p,y+1),gl.distanceSqToSegment(c,h,f,u)>l)continue;f.applyMatrix4(this.matrixWorld);let S=e.ray.origin.distanceTo(f);S<e.near||S>e.far||t.push({distance:S,point:u.clone().applyMatrix4(this.matrixWorld),index:y,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}},Gu=new B,Vu=new B,jo=class extends Xl{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Gu.fromBufferAttribute(t,s),Vu.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Gu.distanceTo(Vu);e.setAttribute("lineDistance",new mt(n,1))}return this}};var Gi=class extends Ln{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Xe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Wu=new yt,Yl=new Sr,To=new li,Ao=new B,Fs=class extends Tt{constructor(e=new gt,t=new Gi){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),To.copy(n.boundingSphere),To.applyMatrix4(s),To.radius+=r,e.ray.intersectsSphere(To)===!1)return;Wu.copy(s).invert(),Yl.copy(e.ray).applyMatrix4(Wu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let g=f,x=d;g<x;g++){let p=c.getX(g);Ao.fromBufferAttribute(u,p),Xu(Ao,p,l,s,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let g=f,x=d;g<x;g++)Ao.fromBufferAttribute(u,g),Xu(Ao,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Xu(i,e,t,n,s,r,o){let a=Yl.distanceSqToPoint(i);if(a<t){let l=new B;Yl.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,object:o})}}var Vt=class extends Mn{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Sn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new Te:new B);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new B,s=[],r=[],o=[],a=new B,l=new yt;for(let d=0;d<=e;d++){let g=d/e;s[d]=this.getTangentAt(g,new B)}r[0]=new B,o[0]=new B;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Jt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(Jt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Er=class extends Sn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t){let n=t||new Te,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ql=class extends Er{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function _c(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var Eo=new B,xl=new _c,yl=new _c,bl=new _c,Zl=class extends Sn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new B){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Eo.subVectors(s[0],s[1]).add(s[0]),c=Eo);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Eo.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Eo),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),p=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),g<1e-4&&(g=x),p<1e-4&&(p=x),xl.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,g,x,p),yl.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,g,x,p),bl.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,g,x,p)}else this.curveType==="catmullrom"&&(xl.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),yl.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),bl.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(xl.calc(l),yl.calc(l),bl.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new B().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Yu(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function Hx(i,e){let t=1-i;return t*t*e}function Gx(i,e){return 2*(1-i)*i*e}function Vx(i,e){return i*i*e}function xr(i,e,t,n){return Hx(i,e)+Gx(i,t)+Vx(i,n)}function Wx(i,e){let t=1-i;return t*t*t*e}function Xx(i,e){let t=1-i;return 3*t*t*i*e}function Yx(i,e){return 3*(1-i)*i*i*e}function qx(i,e){return i*i*i*e}function yr(i,e,t,n,s){return Wx(i,e)+Xx(i,t)+Yx(i,n)+qx(i,s)}var Qo=class extends Sn{constructor(e=new Te,t=new Te,n=new Te,s=new Te){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Te){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(yr(e,s.x,r.x,o.x,a.x),yr(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Kl=class extends Sn{constructor(e=new B,t=new B,n=new B,s=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new B){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(yr(e,s.x,r.x,o.x,a.x),yr(e,s.y,r.y,o.y,a.y),yr(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ea=class extends Sn{constructor(e=new Te,t=new Te){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Te){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Te){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Jl=class extends Sn{constructor(e=new B,t=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new B){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new B){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ta=class extends Sn{constructor(e=new Te,t=new Te,n=new Te){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Te){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(xr(e,s.x,r.x,o.x),xr(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},$l=class extends Sn{constructor(e=new B,t=new B,n=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new B){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(xr(e,s.x,r.x,o.x),xr(e,s.y,r.y,o.y),xr(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},na=class extends Sn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Te){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Yu(a,l.x,c.x,h.x,u.x),Yu(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Te().fromArray(s))}return this}},jl=Object.freeze({__proto__:null,ArcCurve:ql,CatmullRomCurve3:Zl,CubicBezierCurve:Qo,CubicBezierCurve3:Kl,EllipseCurve:Er,LineCurve:ea,LineCurve3:Jl,QuadraticBezierCurve:ta,QuadraticBezierCurve3:$l,SplineCurve:na}),Ql=class extends Sn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new jl[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new jl[s.type]().fromJSON(s))}return this}},ia=class extends Ql{constructor(e){super(),this.type="Path",this.currentPoint=new Te,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new ea(this.currentPoint.clone(),new Te(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new ta(this.currentPoint.clone(),new Te(e,t),new Te(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new Qo(this.currentPoint.clone(),new Te(e,t),new Te(n,s),new Te(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new na(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new Er(e,t,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},sa=class i extends gt{constructor(e=[new Te(0,-.5),new Te(.5,0),new Te(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=Jt(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/t,u=new B,f=new Te,d=new B,g=new B,x=new B,p=0,m=0;for(let M=0;M<=e.length-1;M++)switch(M){case 0:p=e[M+1].x-e[M].x,m=e[M+1].y-e[M].y,d.x=m*1,d.y=-p,d.z=m*0,x.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:l.push(x.x,x.y,x.z);break;default:p=e[M+1].x-e[M].x,m=e[M+1].y-e[M].y,d.x=m*1,d.y=-p,d.z=m*0,g.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),l.push(d.x,d.y,d.z),x.copy(g)}for(let M=0;M<=t;M++){let y=n+M*h*s,_=Math.sin(y),A=Math.cos(y);for(let S=0;S<=e.length-1;S++){u.x=e[S].x*_,u.y=e[S].y,u.z=e[S].x*A,o.push(u.x,u.y,u.z),f.x=M/t,f.y=S/(e.length-1),a.push(f.x,f.y);let T=l[3*S+0]*_,D=l[3*S+1],v=l[3*S+0]*A;c.push(T,D,v)}}for(let M=0;M<t;M++)for(let y=0;y<e.length-1;y++){let _=y+M*e.length,A=_,S=_+e.length,T=_+e.length+1,D=_+1;r.push(A,S,D),r.push(T,D,S)}this.setIndex(r),this.setAttribute("position",new mt(o,3)),this.setAttribute("uv",new mt(a,2)),this.setAttribute("normal",new mt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var Os=class i extends gt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new B,h=new Te;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let d=n+u/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new mt(o,3)),this.setAttribute("normal",new mt(a,3)),this.setAttribute("uv",new mt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},bt=class i extends gt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],g=0,x=[],p=n/2,m=0;M(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new mt(u,3)),this.setAttribute("normal",new mt(f,3)),this.setAttribute("uv",new mt(d,2));function M(){let _=new B,A=new B,S=0,T=(t-e)/n;for(let D=0;D<=r;D++){let v=[],b=D/r,R=b*(t-e)+e;for(let I=0;I<=s;I++){let Y=I/s,L=Y*l+a,N=Math.sin(L),H=Math.cos(L);A.x=R*N,A.y=-b*n+p,A.z=R*H,u.push(A.x,A.y,A.z),_.set(N,T,H).normalize(),f.push(_.x,_.y,_.z),d.push(Y,1-b),v.push(g++)}x.push(v)}for(let D=0;D<s;D++)for(let v=0;v<r;v++){let b=x[v][D],R=x[v+1][D],I=x[v+1][D+1],Y=x[v][D+1];h.push(b,R,Y),h.push(R,I,Y),S+=6}c.addGroup(m,S,0),m+=S}function y(_){let A=g,S=new Te,T=new B,D=0,v=_===!0?e:t,b=_===!0?1:-1;for(let I=1;I<=s;I++)u.push(0,p*b,0),f.push(0,b,0),d.push(.5,.5),g++;let R=g;for(let I=0;I<=s;I++){let L=I/s*l+a,N=Math.cos(L),H=Math.sin(L);T.x=v*H,T.y=p*b,T.z=v*N,u.push(T.x,T.y,T.z),f.push(0,b,0),S.x=N*.5+.5,S.y=H*.5*b+.5,d.push(S.x,S.y),g++}for(let I=0;I<s;I++){let Y=A+I,L=R+I;_===!0?h.push(L,L+1,Y):h.push(L+1,L,Y),D+=3}c.addGroup(m,D,_===!0?1:2),m+=D}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ht=class i extends bt{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ra=class i extends gt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new mt(r,3)),this.setAttribute("normal",new mt(r.slice(),3)),this.setAttribute("uv",new mt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){let y=new B,_=new B,A=new B;for(let S=0;S<t.length;S+=3)d(t[S+0],y),d(t[S+1],_),d(t[S+2],A),l(y,_,A,M)}function l(M,y,_,A){let S=A+1,T=[];for(let D=0;D<=S;D++){T[D]=[];let v=M.clone().lerp(_,D/S),b=y.clone().lerp(_,D/S),R=S-D;for(let I=0;I<=R;I++)I===0&&D===S?T[D][I]=v:T[D][I]=v.clone().lerp(b,I/R)}for(let D=0;D<S;D++)for(let v=0;v<2*(S-D)-1;v++){let b=Math.floor(v/2);v%2===0?(f(T[D][b+1]),f(T[D+1][b]),f(T[D][b])):(f(T[D][b+1]),f(T[D+1][b+1]),f(T[D+1][b]))}}function c(M){let y=new B;for(let _=0;_<r.length;_+=3)y.x=r[_+0],y.y=r[_+1],y.z=r[_+2],y.normalize().multiplyScalar(M),r[_+0]=y.x,r[_+1]=y.y,r[_+2]=y.z}function h(){let M=new B;for(let y=0;y<r.length;y+=3){M.x=r[y+0],M.y=r[y+1],M.z=r[y+2];let _=p(M)/2/Math.PI+.5,A=m(M)/Math.PI+.5;o.push(_,1-A)}g(),u()}function u(){for(let M=0;M<o.length;M+=6){let y=o[M+0],_=o[M+2],A=o[M+4],S=Math.max(y,_,A),T=Math.min(y,_,A);S>.9&&T<.1&&(y<.2&&(o[M+0]+=1),_<.2&&(o[M+2]+=1),A<.2&&(o[M+4]+=1))}}function f(M){r.push(M.x,M.y,M.z)}function d(M,y){let _=M*3;y.x=e[_+0],y.y=e[_+1],y.z=e[_+2]}function g(){let M=new B,y=new B,_=new B,A=new B,S=new Te,T=new Te,D=new Te;for(let v=0,b=0;v<r.length;v+=9,b+=6){M.set(r[v+0],r[v+1],r[v+2]),y.set(r[v+3],r[v+4],r[v+5]),_.set(r[v+6],r[v+7],r[v+8]),S.set(o[b+0],o[b+1]),T.set(o[b+2],o[b+3]),D.set(o[b+4],o[b+5]),A.copy(M).add(y).add(_).divideScalar(3);let R=p(A);x(S,b+0,M,R),x(T,b+2,y,R),x(D,b+4,_,R)}}function x(M,y,_,A){A<0&&M.x===1&&(o[y]=M.x-1),_.x===0&&_.z===0&&(o[y]=A/2/Math.PI+.5)}function p(M){return Math.atan2(M.z,-M.x)}function m(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}},Wn=class i extends ra{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Rr=class extends ia{constructor(e){super(e),this.uuid=si(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new ia().fromJSON(s))}return this}},Zx={triangulate:function(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=_f(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,u,f,d;if(n&&(r=Qx(i,e,r,t)),i.length>80*t){a=c=i[0],l=h=i[1];for(let g=t;g<s;g+=t)u=i[g],f=i[g+1],u<a&&(a=u),f<l&&(l=f),u>c&&(c=u),f>h&&(h=f);d=Math.max(c-a,h-l),d=d!==0?32767/d:0}return Cr(r,o,t,a,l,d,0),o}};function _f(i,e,t,n,s){let r,o;if(s===hy(i,e,t,n)>0)for(r=e;r<t;r+=n)o=qu(r,i[r],i[r+1],o);else for(r=t-n;r>=e;r-=n)o=qu(r,i[r],i[r+1],o);return o&&pa(o,o.next)&&(Ir(o),o=o.next),o}function Vi(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(pa(t,t.next)||Nt(t.prev,t,t.next)===0)){if(Ir(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Cr(i,e,t,n,s,r,o){if(!i)return;!o&&r&&sy(i,n,s,r);let a=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?Jx(i,n,s,r):Kx(i)){e.push(l.i/t|0),e.push(i.i/t|0),e.push(c.i/t|0),Ir(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=$x(Vi(i),e,t),Cr(i,e,t,n,s,r,2)):o===2&&jx(i,e,t,n,s,r):Cr(Vi(i),e,t,n,s,r,1);break}}}function Kx(i){let e=i.prev,t=i,n=i.next;if(Nt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=s<r?s<o?s:o:r<o?r:o,u=a<l?a<c?a:c:l<c?l:c,f=s>r?s>o?s:o:r>o?r:o,d=a>l?a>c?a:c:l>c?l:c,g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&As(s,a,r,l,o,c,g.x,g.y)&&Nt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Jx(i,e,t,n){let s=i.prev,r=i,o=i.next;if(Nt(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,f=o.y,d=a<l?a<c?a:c:l<c?l:c,g=h<u?h<f?h:f:u<f?u:f,x=a>l?a>c?a:c:l>c?l:c,p=h>u?h>f?h:f:u>f?u:f,m=ec(d,g,e,t,n),M=ec(x,p,e,t,n),y=i.prevZ,_=i.nextZ;for(;y&&y.z>=m&&_&&_.z<=M;){if(y.x>=d&&y.x<=x&&y.y>=g&&y.y<=p&&y!==s&&y!==o&&As(a,h,l,u,c,f,y.x,y.y)&&Nt(y.prev,y,y.next)>=0||(y=y.prevZ,_.x>=d&&_.x<=x&&_.y>=g&&_.y<=p&&_!==s&&_!==o&&As(a,h,l,u,c,f,_.x,_.y)&&Nt(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;y&&y.z>=m;){if(y.x>=d&&y.x<=x&&y.y>=g&&y.y<=p&&y!==s&&y!==o&&As(a,h,l,u,c,f,y.x,y.y)&&Nt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;_&&_.z<=M;){if(_.x>=d&&_.x<=x&&_.y>=g&&_.y<=p&&_!==s&&_!==o&&As(a,h,l,u,c,f,_.x,_.y)&&Nt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function $x(i,e,t){let n=i;do{let s=n.prev,r=n.next.next;!pa(s,r)&&Mf(s,n,n.next,r)&&Pr(s,r)&&Pr(r,s)&&(e.push(s.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),Ir(n),Ir(n.next),n=i=r),n=n.next}while(n!==i);return Vi(n)}function jx(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&ay(o,a)){let l=vf(o,a);o=Vi(o,o.next),l=Vi(l,l.next),Cr(o,e,t,n,s,r,0),Cr(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Qx(i,e,t,n){let s=[],r,o,a,l,c;for(r=0,o=e.length;r<o;r++)a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=_f(i,a,l,n,!1),c===c.next&&(c.steiner=!0),s.push(oy(c));for(s.sort(ey),r=0;r<s.length;r++)t=ty(s[r],t);return t}function ey(i,e){return i.x-e.x}function ty(i,e){let t=ny(i,e);if(!t)return e;let n=vf(t,i);return Vi(n,n.next),Vi(t,t.next)}function ny(i,e){let t=e,n=-1/0,s,r=i.x,o=i.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){let f=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=r&&f>n&&(n=f,s=t.x<t.next.x?t:t.next,f===r))return s}t=t.next}while(t!==e);if(!s)return null;let a=s,l=s.x,c=s.y,h=1/0,u;t=s;do r>=t.x&&t.x>=l&&r!==t.x&&As(o<c?r:n,o,l,c,o<c?n:r,o,t.x,t.y)&&(u=Math.abs(o-t.y)/(r-t.x),Pr(t,i)&&(u<h||u===h&&(t.x>s.x||t.x===s.x&&iy(s,t)))&&(s=t,h=u)),t=t.next;while(t!==a);return s}function iy(i,e){return Nt(i.prev,i,e.prev)<0&&Nt(e.next,i,i.next)<0}function sy(i,e,t,n){let s=i;do s.z===0&&(s.z=ec(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,ry(s)}function ry(i){let e,t,n,s,r,o,a,l,c=1;do{for(t=i,i=null,r=null,o=0;t;){for(o++,n=t,a=0,e=0;e<c&&(a++,n=n.nextZ,!!n);e++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||t.z<=n.z)?(s=t,t=t.nextZ,a--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;t=n}r.nextZ=null,c*=2}while(o>1);return i}function ec(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function oy(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function As(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function ay(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!ly(i,e)&&(Pr(i,e)&&Pr(e,i)&&cy(i,e)&&(Nt(i.prev,i,e.prev)||Nt(i,e.prev,e))||pa(i,e)&&Nt(i.prev,i,i.next)>0&&Nt(e.prev,e,e.next)>0)}function Nt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function pa(i,e){return i.x===e.x&&i.y===e.y}function Mf(i,e,t,n){let s=Co(Nt(i,e,t)),r=Co(Nt(i,e,n)),o=Co(Nt(t,n,i)),a=Co(Nt(t,n,e));return!!(s!==r&&o!==a||s===0&&Ro(i,t,e)||r===0&&Ro(i,n,e)||o===0&&Ro(t,i,n)||a===0&&Ro(t,e,n))}function Ro(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Co(i){return i>0?1:i<0?-1:0}function ly(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Mf(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Pr(i,e){return Nt(i.prev,i,i.next)<0?Nt(i,e,i.next)>=0&&Nt(i,i.prev,e)>=0:Nt(i,e,i.prev)<0||Nt(i,i.next,e)<0}function cy(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function vf(i,e){let t=new tc(i.i,i.x,i.y),n=new tc(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function qu(i,e,t,n){let s=new tc(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ir(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function tc(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function hy(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var br=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Zu(e),Ku(n,e);let o=e.length;t.forEach(Zu);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,Ku(n,t[l]);let a=Zx.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Zu(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Ku(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var oa=class i extends gt{constructor(e=new Rr([new Te(.5,.5),new Te(-.5,.5),new Te(-.5,-.5),new Te(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new mt(s,3)),this.setAttribute("uv",new mt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:d-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,M=t.UVGenerator!==void 0?t.UVGenerator:uy,y,_=!1,A,S,T,D;m&&(y=m.getSpacedPoints(h),_=!0,f=!1,A=m.computeFrenetFrames(h,!1),S=new B,T=new B,D=new B),f||(p=0,d=0,g=0,x=0);let v=a.extractPoints(c),b=v.shape,R=v.holes;if(!br.isClockWise(b)){b=b.reverse();for(let F=0,Ae=R.length;F<Ae;F++){let te=R[F];br.isClockWise(te)&&(R[F]=te.reverse())}}let Y=br.triangulateShape(b,R),L=b;for(let F=0,Ae=R.length;F<Ae;F++){let te=R[F];b=b.concat(te)}function N(F,Ae,te){return F.clone().addScaledVector(Ae,te)}let H=b.length,Z=Y.length;function X(F,Ae,te){let me,ue,Ue,De=F.x-Ae.x,C=F.y-Ae.y,w=te.x-F.x,j=te.y-F.y,ve=De*De+C*C,E=De*j-C*w;if(Math.abs(E)>Number.EPSILON){let O=Math.sqrt(ve),Q=Math.sqrt(w*w+j*j),ee=Ae.x-C/O,fe=Ae.y+De/O,xe=te.x-j/Q,Se=te.y+w/Q,le=((xe-ee)*j-(Se-fe)*w)/(De*j-C*w);me=ee+De*le-F.x,ue=fe+C*le-F.y;let Ke=me*me+ue*ue;if(Ke<=2)return new Te(me,ue);Ue=Math.sqrt(Ke/2)}else{let O=!1;De>Number.EPSILON?w>Number.EPSILON&&(O=!0):De<-Number.EPSILON?w<-Number.EPSILON&&(O=!0):Math.sign(C)===Math.sign(j)&&(O=!0),O?(me=-C,ue=De,Ue=Math.sqrt(ve)):(me=De,ue=C,Ue=Math.sqrt(ve/2))}return new Te(me/Ue,ue/Ue)}let J=[];for(let F=0,Ae=L.length,te=Ae-1,me=F+1;F<Ae;F++,te++,me++)te===Ae&&(te=0),me===Ae&&(me=0),J[F]=X(L[F],L[te],L[me]);let q=[],G,ne=J.concat();for(let F=0,Ae=R.length;F<Ae;F++){let te=R[F];G=[];for(let me=0,ue=te.length,Ue=ue-1,De=me+1;me<ue;me++,Ue++,De++)Ue===ue&&(Ue=0),De===ue&&(De=0),G[me]=X(te[me],te[Ue],te[De]);q.push(G),ne=ne.concat(G)}for(let F=0;F<p;F++){let Ae=F/p,te=d*Math.cos(Ae*Math.PI/2),me=g*Math.sin(Ae*Math.PI/2)+x;for(let ue=0,Ue=L.length;ue<Ue;ue++){let De=N(L[ue],J[ue],me);he(De.x,De.y,-te)}for(let ue=0,Ue=R.length;ue<Ue;ue++){let De=R[ue];G=q[ue];for(let C=0,w=De.length;C<w;C++){let j=N(De[C],G[C],me);he(j.x,j.y,-te)}}}let K=g+x;for(let F=0;F<H;F++){let Ae=f?N(b[F],ne[F],K):b[F];_?(T.copy(A.normals[0]).multiplyScalar(Ae.x),S.copy(A.binormals[0]).multiplyScalar(Ae.y),D.copy(y[0]).add(T).add(S),he(D.x,D.y,D.z)):he(Ae.x,Ae.y,0)}for(let F=1;F<=h;F++)for(let Ae=0;Ae<H;Ae++){let te=f?N(b[Ae],ne[Ae],K):b[Ae];_?(T.copy(A.normals[F]).multiplyScalar(te.x),S.copy(A.binormals[F]).multiplyScalar(te.y),D.copy(y[F]).add(T).add(S),he(D.x,D.y,D.z)):he(te.x,te.y,u/h*F)}for(let F=p-1;F>=0;F--){let Ae=F/p,te=d*Math.cos(Ae*Math.PI/2),me=g*Math.sin(Ae*Math.PI/2)+x;for(let ue=0,Ue=L.length;ue<Ue;ue++){let De=N(L[ue],J[ue],me);he(De.x,De.y,u+te)}for(let ue=0,Ue=R.length;ue<Ue;ue++){let De=R[ue];G=q[ue];for(let C=0,w=De.length;C<w;C++){let j=N(De[C],G[C],me);_?he(j.x,j.y+y[h-1].y,y[h-1].x+te):he(j.x,j.y,u+te)}}}z(),ae();function z(){let F=s.length/3;if(f){let Ae=0,te=H*Ae;for(let me=0;me<Z;me++){let ue=Y[me];Me(ue[2]+te,ue[1]+te,ue[0]+te)}Ae=h+p*2,te=H*Ae;for(let me=0;me<Z;me++){let ue=Y[me];Me(ue[0]+te,ue[1]+te,ue[2]+te)}}else{for(let Ae=0;Ae<Z;Ae++){let te=Y[Ae];Me(te[2],te[1],te[0])}for(let Ae=0;Ae<Z;Ae++){let te=Y[Ae];Me(te[0]+H*h,te[1]+H*h,te[2]+H*h)}}n.addGroup(F,s.length/3-F,0)}function ae(){let F=s.length/3,Ae=0;_e(L,Ae),Ae+=L.length;for(let te=0,me=R.length;te<me;te++){let ue=R[te];_e(ue,Ae),Ae+=ue.length}n.addGroup(F,s.length/3-F,1)}function _e(F,Ae){let te=F.length;for(;--te>=0;){let me=te,ue=te-1;ue<0&&(ue=F.length-1);for(let Ue=0,De=h+p*2;Ue<De;Ue++){let C=H*Ue,w=H*(Ue+1),j=Ae+me+C,ve=Ae+ue+C,E=Ae+ue+w,O=Ae+me+w;Ce(j,ve,E,O)}}}function he(F,Ae,te){l.push(F),l.push(Ae),l.push(te)}function Me(F,Ae,te){Pe(F),Pe(Ae),Pe(te);let me=s.length/3,ue=M.generateTopUV(n,s,me-3,me-2,me-1);qe(ue[0]),qe(ue[1]),qe(ue[2])}function Ce(F,Ae,te,me){Pe(F),Pe(Ae),Pe(me),Pe(Ae),Pe(te),Pe(me);let ue=s.length/3,Ue=M.generateSideWallUV(n,s,ue-6,ue-3,ue-2,ue-1);qe(Ue[0]),qe(Ue[1]),qe(Ue[3]),qe(Ue[1]),qe(Ue[2]),qe(Ue[3])}function Pe(F){s.push(l[F*3+0]),s.push(l[F*3+1]),s.push(l[F*3+2])}function qe(F){r.push(F.x),r.push(F.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return fy(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new jl[s.type]().fromJSON(s)),new i(n,e.options)}},uy={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new Te(r,o),new Te(a,l),new Te(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],f=e[s*3],d=e[s*3+1],g=e[s*3+2],x=e[r*3],p=e[r*3+1],m=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new Te(o,1-l),new Te(c,1-u),new Te(f,1-g),new Te(x,1-m)]:[new Te(a,1-l),new Te(h,1-u),new Te(d,1-g),new Te(p,1-m)]}};function fy(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var aa=class i extends ra{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var la=class i extends gt{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],u=e,f=(t-e)/s,d=new B,g=new Te;for(let x=0;x<=s;x++){for(let p=0;p<=n;p++){let m=r+p/n*o;d.x=u*Math.cos(m),d.y=u*Math.sin(m),l.push(d.x,d.y,d.z),c.push(0,0,1),g.x=(d.x/t+1)/2,g.y=(d.y/t+1)/2,h.push(g.x,g.y)}u+=f}for(let x=0;x<s;x++){let p=x*(n+1);for(let m=0;m<n;m++){let M=m+p,y=M,_=M+n+1,A=M+n+2,S=M+1;a.push(y,_,S),a.push(_,A,S)}}this.setIndex(a),this.setAttribute("position",new mt(l,3)),this.setAttribute("normal",new mt(c,3)),this.setAttribute("uv",new mt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Wi=class i extends gt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new B,f=new B,d=[],g=[],x=[],p=[];for(let m=0;m<=n;m++){let M=[],y=m/n,_=0;m===0&&o===0?_=.5/t:m===n&&l===Math.PI&&(_=-.5/t);for(let A=0;A<=t;A++){let S=A/t;u.x=-e*Math.cos(s+S*r)*Math.sin(o+y*a),u.y=e*Math.cos(o+y*a),u.z=e*Math.sin(s+S*r)*Math.sin(o+y*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),p.push(S+_,1-y),M.push(c++)}h.push(M)}for(let m=0;m<n;m++)for(let M=0;M<t;M++){let y=h[m][M+1],_=h[m][M],A=h[m+1][M],S=h[m+1][M+1];(m!==0||o>0)&&d.push(y,_,S),(m!==n-1||l<Math.PI)&&d.push(_,A,S)}this.setIndex(d),this.setAttribute("position",new mt(g,3)),this.setAttribute("normal",new mt(x,3)),this.setAttribute("uv",new mt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var hi=class i extends gt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new B,u=new B,f=new B;for(let d=0;d<=n;d++)for(let g=0;g<=s;g++){let x=g/s*r,p=d/n*Math.PI*2;u.x=(e+t*Math.cos(p))*Math.cos(x),u.y=(e+t*Math.cos(p))*Math.sin(x),u.z=t*Math.sin(p),a.push(u.x,u.y,u.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(g/s),c.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=s;g++){let x=(s+1)*d+g-1,p=(s+1)*(d-1)+g-1,m=(s+1)*(d-1)+g,M=(s+1)*d+g;o.push(x,p,M),o.push(p,m,M)}this.setIndex(o),this.setAttribute("position",new mt(a,3)),this.setAttribute("normal",new mt(l,3)),this.setAttribute("uv",new mt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var ye=class extends Ln{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Xe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xc,this.normalScale=new Te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Lr=class extends ye{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Te(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Jt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Xe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Xe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Xe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var ca=class extends Ln{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xc,this.normalScale=new Te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=mc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function Po(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function dy(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var zs=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},nc=class extends zs{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Yh,endingEnd:Yh}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case qh:r=e,a=2*t-n;break;case Zh:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case qh:o=e,l=2*n-t;break;case Zh:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-t)/(s-t),x=g*g,p=x*g,m=-f*p+2*f*x-f*g,M=(1+f)*p+(-1.5-2*f)*x+(-.5+f)*g+1,y=(-1-d)*p+(1.5+d)*x+.5*g,_=d*p-d*x;for(let A=0;A!==a;++A)r[A]=m*o[h+A]+M*o[c+A]+y*o[l+A]+_*o[u+A];return r}},ic=class extends zs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},sc=class extends zs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Dn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Po(t,this.TimeBufferType),this.values=Po(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Po(e.times,Array),values:Po(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new sc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ic(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new nc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Lo:t=this.InterpolantFactoryMethodDiscrete;break;case Do:t=this.InterpolantFactoryMethodLinear;break;case Wa:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Lo;case this.InterpolantFactoryMethodLinear:return Do;case this.InterpolantFactoryMethodSmooth:return Wa}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){e=!1;break}if(o!==null&&o>l){e=!1;break}o=l}if(s!==void 0&&dy(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Wa,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){let x=t[u+g];if(x!==t[f+g]||x!==t[d+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Dn.prototype.TimeBufferType=Float32Array;Dn.prototype.ValueBufferType=Float32Array;Dn.prototype.DefaultInterpolation=Do;var Xi=class extends Dn{};Xi.prototype.ValueTypeName="bool";Xi.prototype.ValueBufferType=Array;Xi.prototype.DefaultInterpolation=Lo;Xi.prototype.InterpolantFactoryMethodLinear=void 0;Xi.prototype.InterpolantFactoryMethodSmooth=void 0;var rc=class extends Dn{};rc.prototype.ValueTypeName="color";var oc=class extends Dn{};oc.prototype.ValueTypeName="number";var ac=class extends zs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)Vn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Dr=class extends Dn{InterpolantFactoryMethodLinear(e){return new ac(this.times,this.values,this.getValueSize(),e)}};Dr.prototype.ValueTypeName="quaternion";Dr.prototype.DefaultInterpolation=Do;Dr.prototype.InterpolantFactoryMethodSmooth=void 0;var Yi=class extends Dn{};Yi.prototype.ValueTypeName="string";Yi.prototype.ValueBufferType=Array;Yi.prototype.DefaultInterpolation=Lo;Yi.prototype.InterpolantFactoryMethodLinear=void 0;Yi.prototype.InterpolantFactoryMethodSmooth=void 0;var lc=class extends Dn{};lc.prototype.ValueTypeName="vector";var cc=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],g=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null}}},py=new cc,hc=class{constructor(e){this.manager=e!==void 0?e:py,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};hc.DEFAULT_MATERIAL_NAME="__DEFAULT";var ha=class extends Tt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Xe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}},Bs=class extends ha{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Tt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Xe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},_l=new yt,Ju=new B,$u=new B,uc=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Te(512,512),this.map=null,this.mapPass=null,this.matrix=new yt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new wr,this._frameExtents=new Te(1,1),this._viewportCount=1,this._viewports=[new $t(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Ju.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ju),$u.setFromMatrixPosition(e.target.matrixWorld),t.lookAt($u),t.updateMatrixWorld(),_l.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(_l),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(_l)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var fc=class extends uc{constructor(){super(new qo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ai=class extends ha{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Tt.DEFAULT_UP),this.updateMatrix(),this.target=new Tt,this.shadow=new fc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Mc="\\[\\]\\.:\\/",my=new RegExp("["+Mc+"]","g"),vc="[^"+Mc+"]",gy="[^"+Mc.replace("\\.","")+"]",xy=/((?:WC+[\/:])*)/.source.replace("WC",vc),yy=/(WCOD+)?/.source.replace("WCOD",gy),by=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",vc),_y=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",vc),My=new RegExp("^"+xy+yy+by+_y+"$"),vy=["material","materials","bones","map"],dc=class{constructor(e,t,n){let s=n||Lt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Lt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(my,"")}static parseTrackName(e){let t=My.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);vy.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return;if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material||!e.material.materials)return;e=e.material.materials;break;case"bones":if(!e.skeleton)return;e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material||!e.material.map)return;e=e.material.map;break;default:if(e[n]===void 0)return;e=e[n]}if(c!==void 0){if(e[c]===void 0)return;e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry||!e.geometry.morphAttributes)return;e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Lt.Composite=dc;Lt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Lt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Lt.prototype.GetterByBindingType=[Lt.prototype._getValue_direct,Lt.prototype._getValue_array,Lt.prototype._getValue_arrayElement,Lt.prototype._getValue_toArray];Lt.prototype.SetterByBindingTypeAndVersioning=[[Lt.prototype._setValue_direct,Lt.prototype._setValue_direct_setNeedsUpdate,Lt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_array,Lt.prototype._setValue_array_setNeedsUpdate,Lt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_arrayElement,Lt.prototype._setValue_arrayElement_setNeedsUpdate,Lt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_fromArray,Lt.prototype._setValue_fromArray_setNeedsUpdate,Lt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Q2=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}}));typeof window<"u"&&(window.__THREE__||(window.__THREE__="160"));function Sc(i,e,t){let n=Number.isFinite(i)&&i>0?i:1;return t==="low"?Math.min(n,1):Math.min(n,e?1.25:2)}var Sf=Object.freeze([Object.freeze({level:0,skyDetail:1,particles:1,speedLines:1,edgeBlur:1,carDetail:1,shadows:!0,pixelRatio:2}),Object.freeze({level:1,skyDetail:1,particles:1,speedLines:.94,edgeBlur:.9,carDetail:.75,shadows:!0,pixelRatio:2}),Object.freeze({level:2,skyDetail:.5,particles:.5,speedLines:.8,edgeBlur:.8,carDetail:.5,shadows:!0,pixelRatio:1}),Object.freeze({level:3,skyDetail:.5,particles:.25,speedLines:.68,edgeBlur:.7,carDetail:.35,shadows:!1,pixelRatio:1})]);function wc(i){let e=Math.max(0,Math.min(Sf.length-1,Math.round(Number.isFinite(i)?i:0)));return Sf[e]}function wf(i){return wc(i).carDetail}function Sy(i){return i==="low"?{quality:"low",shadows:!1,smoke:!1,shake:!1,pixelRatioCap:1}:{quality:i==="auto"?"auto":"high",shadows:!0,smoke:!0,shake:!0,pixelRatioCap:2}}function Tf(i,e,t,n,s){let r=Sy(t);return i&&(i.shadowMap&&(i.shadowMap.enabled=r.shadows,i.shadowMap.needsUpdate=!0),typeof i.setPixelRatio=="function"&&i.setPixelRatio(Sc(n,s,r.quality))),e&&(e.castShadow=r.shadows),r}var Gs={ink:"#060911",ink2:"#0c1322",surface:"#111a2e",paper:"#f4f7fb",dim:"#9aa7bd",accent:"#ffb703",accentHot:"#ffd166",accentDeep:"#8a4f00",secondary:"#38d6ff",secondaryDeep:"#0a3f52",danger:"#ff3b30",night:"#070b16",fog:"#0a1020",road:"#1b212c",roadLight:"#222a38",kerb:"#eef2f7",lamp:"#fff4d6",lampGlow:"#ffe6a8",tail:"#ff2a1a",tailDim:"#5a0c08",glass:"#0a1220"},wy=1.8,Ty=6;function Xn(i){return i<0?0:i>1?1:i}function Af(i){let e=String(i).replace("#","").trim(),t=e.length===3?e.split("").map(s=>s+s).join(""):e,n=parseInt(t,16);return!Number.isFinite(n)||t.length!==6?{r:0,g:0,b:0}:{r:n>>16&255,g:n>>8&255,b:n&255}}function Ay(i){let e=function(t){return Math.max(0,Math.min(255,Math.round(t))).toString(16).padStart(2,"0")};return"#"+e(i.r)+e(i.g)+e(i.b)}function At(i,e,t){let n=Af(i),s=Af(e),r=Xn(Number.isFinite(t)?t:0);return Ay({r:n.r+(s.r-n.r)*r,g:n.g+(s.g-n.g)*r,b:n.b+(s.b-n.b)*r})}function Tc(i){return i?Ty:wy}function Ef(i){return i?1.45:1}function Rf(i){return At(Gs.tailDim,Gs.tail,i?1:.55)}var Ey=62;var Ry=14;function Vs(i){let e=Number.isFinite(i)?i:0;return Xn((e-8)/22)}function Pf(i,e,t){let n=Number.isFinite(i)?i:0,s=Xn((n-Ry)/14),r=e?1:0,o=t?1:0;return Ey+s*15+r*(2+s*5.5)+o*(1.2+s*4.2)}function If(i,e,t){let n=Vs(i),s=e?1:0,r=Xn(Number.isFinite(t)?t:0);return n*2.6+s*1.3+r*1.9}function Lf(i,e){let t=Number.isFinite(i)?i:0,n=Number.isFinite(e)?e:0;return n<=.4||t>7?0:Xn(1-t/7)*Xn(n)}function Df(i,e){let t=Vs(i),n=e?1:0;return 6.75-t*2.1-n*.6}function Nf(i,e){return 7.5+Vs(i)*2.4+(e?.9:0)}function kf(i,e,t){let n=Xn(Number.isFinite(i)?i:0),s=Xn(Number.isFinite(e)?e:0),r=Number.isFinite(t)?t:0,o=Xn(r/10);return s*.055-n*.036*(.25+o*.75)}function Uf(i,e){let t=Number.isFinite(i)?i:0,n=Number.isFinite(e)?e:0;return Math.max(-.17,Math.min(.17,t*.22+n*.05))}var Cf={city:{secondary:"#38d6ff",skyGlow:"#ff8a2c",sunGlow:"",stars:42,exposure:1.38,fill:.55,neon:!0,drySheen:.16},coast:{secondary:"#ff5a7a",skyGlow:"#ffd08a",sunGlow:"#ffe2a6",stars:0,exposure:1.16,fill:.4,neon:!1,drySheen:.12},mountain:{secondary:"#3fd0c9",skyGlow:"#dff2ff",sunGlow:"#fff6dc",stars:0,exposure:1.2,fill:.5,neon:!1,drySheen:.14},dock:{secondary:"#38d6ff",skyGlow:"#ff9b4a",sunGlow:"#ffc27a",stars:6,exposure:1.3,fill:.5,neon:!0,drySheen:.15},desert:{secondary:"#ff4f9a",skyGlow:"#ffb46a",sunGlow:"#ffd08a",stars:0,exposure:1.16,fill:.4,neon:!1,drySheen:.1},harbor:{secondary:"#38d6ff",skyGlow:"#4ad7ff",sunGlow:"",stars:18,exposure:1.34,fill:.6,neon:!0,drySheen:.22},snow:{secondary:"#7fe3ff",skyGlow:"#f4fbff",sunGlow:"#ffffff",stars:0,exposure:1.12,fill:.5,neon:!1,drySheen:.14},motorway:{secondary:"#38d6ff",skyGlow:"#ff3d9a",sunGlow:"",stars:36,exposure:1.42,fill:.65,neon:!0,drySheen:.2},oldtown:{secondary:"#f6d37a",skyGlow:"#ffc27a",sunGlow:"#ffe2b0",stars:0,exposure:1.18,fill:.45,neon:!1,drySheen:.14},valley:{secondary:"#ffd2e0",skyGlow:"#ffb48a",sunGlow:"#ffe6c2",stars:0,exposure:1.15,fill:.45,neon:!1,drySheen:.12},canyon:{secondary:"#ffd08a",skyGlow:"#ffb46a",sunGlow:"#ffe2a6",stars:0,exposure:1.18,fill:.42,neon:!1,drySheen:.1},quarry:{secondary:"#d7d2c0",skyGlow:"#d9d6c8",sunGlow:"#f4f0e2",stars:0,exposure:1.1,fill:.5,neon:!1,drySheen:.16}};function ma(i){let e=i&&i.props?i.props:"city",t=Cf[e]||Cf.city;return{accent:i&&i.accent?i.accent:"#ffb703",secondary:t.secondary,skyGlow:t.skyGlow,sunGlow:t.sunGlow,stars:t.stars,exposure:t.exposure,fill:t.fill,neon:t.neon,drySheen:t.drySheen}}var Cy=["asphalt","concrete","wet","sand","snow","cobble","gravel"];function xa(i){let e=i&&i.theme?i.theme:{};return e.surface&&Cy.indexOf(e.surface)!==-1?e.surface:e.props==="dock"||e.props==="motorway"?"concrete":e.props==="harbor"?"wet":e.props==="desert"||e.props==="canyon"?"sand":e.props==="snow"?"snow":e.props==="oldtown"?"cobble":e.props==="quarry"?"gravel":"asphalt"}var Ff=Object.freeze({city:Object.freeze({horizon:"skyline",shoulder:"sidewalk",roadside:"street",chevron:["#f2b705","#f4f7fb"]}),coast:Object.freeze({horizon:"islands",shoulder:"boardwalk",roadside:"beach",chevron:["#c94a34","#f4efe4"]}),mountain:Object.freeze({horizon:"peaks",shoulder:"gravel",roadside:"trail",chevron:["#3a4a52","#f4f7fb"]}),dock:Object.freeze({horizon:"cranes",shoulder:"steel",roadside:"yard",chevron:["#2a2e33","#ffb000"]}),desert:Object.freeze({horizon:"mesas",shoulder:"sand",roadside:"highway",chevron:["#a8553a","#f7e7c4"]}),harbor:Object.freeze({horizon:"harbor",shoulder:"wetdock",roadside:"quay",chevron:["#1f3340","#4ad7ff"]}),snow:Object.freeze({horizon:"snowpeaks",shoulder:"snow",roadside:"alpine",chevron:["#7fa7c9","#f4fbff"]}),motorway:Object.freeze({horizon:"ring",shoulder:"concrete",roadside:"motorway",chevron:["#20242c","#ff2e88"]}),oldtown:Object.freeze({horizon:"rooftops",shoulder:"cobble",roadside:"market",chevron:["#8a3b2a","#f0d8b0"]}),valley:Object.freeze({horizon:"hills",shoulder:"grass",roadside:"farm",chevron:["#2f8f6a","#f4f0e0"]}),canyon:Object.freeze({horizon:"canyon",shoulder:"dirt",roadside:"switchback",chevron:["#8a3d22","#f2d3a0"]}),quarry:Object.freeze({horizon:"terraces",shoulder:"gravel",roadside:"pit",chevron:["#55534c","#e8e2d0"]})});function kr(i){let e=i&&i.props?i.props:"city";return Ff[e]||Ff.city}var Of={city:[{kind:"neonArch",s:.06,side:1,offset:0,span:!0,scale:1},{kind:"radioTower",s:.3,side:1,offset:12,scale:1},{kind:"hotelSign",s:.55,side:1,offset:8,scale:1},{kind:"billboard",s:.8,side:1,offset:9,scale:1}],coast:[{kind:"lighthouse",s:.06,side:1,offset:12,scale:1},{kind:"pier",s:.3,side:1,offset:8,scale:1},{kind:"beachHuts",s:.55,side:1,offset:7,scale:1},{kind:"rockArch",s:.8,side:1,offset:10,scale:1}],mountain:[{kind:"tunnelPortal",s:.06,side:1,offset:6,scale:1},{kind:"lookoutTower",s:.3,side:1,offset:10,scale:1},{kind:"alpineCabin",s:.55,side:1,offset:8,scale:1},{kind:"summitCross",s:.8,side:1,offset:12,scale:1}],dock:[{kind:"gantryCrane",s:.06,side:1,offset:7,scale:1},{kind:"containerTower",s:.3,side:1,offset:8,scale:1},{kind:"waterTower",s:.55,side:1,offset:9,scale:1},{kind:"dockSign",s:.8,side:1,offset:0,span:!0,scale:1}],desert:[{kind:"rockArch",s:.06,side:1,offset:7,scale:1},{kind:"windpump",s:.3,side:1,offset:8,scale:1},{kind:"diner",s:.55,side:1,offset:9,scale:1},{kind:"highwayShield",s:.8,side:1,offset:7,scale:1}],harbor:[{kind:"ferry",s:.06,side:1,offset:14,scale:1},{kind:"harborCrane",s:.3,side:1,offset:9,scale:1},{kind:"beacon",s:.55,side:1,offset:8,scale:1},{kind:"harborSign",s:.8,side:1,offset:0,span:!0,scale:1}],snow:[{kind:"chalet",s:.06,side:1,offset:10,scale:1},{kind:"skiLift",s:.3,side:1,offset:9,scale:1},{kind:"iceArch",s:.55,side:1,offset:0,span:!0,scale:1},{kind:"summitMast",s:.8,side:1,offset:11,scale:1}],motorway:[{kind:"gantry",s:.06,side:1,offset:0,span:!0,scale:1},{kind:"controlTower",s:.3,side:1,offset:11,scale:1},{kind:"signTower",s:.55,side:1,offset:8,scale:1},{kind:"ringArch",s:.8,side:1,offset:0,span:!0,scale:1}],oldtown:[{kind:"marketArch",s:.06,side:1,offset:0,span:!0,scale:1},{kind:"bellTower",s:.3,side:1,offset:9,scale:1},{kind:"fountain",s:.55,side:-1,offset:8,scale:1},{kind:"townHall",s:.8,side:1,offset:10,scale:1}],valley:[{kind:"valleyArch",s:.06,side:1,offset:0,span:!0,scale:1},{kind:"grainSilo",s:.3,side:1,offset:10,scale:1},{kind:"windTurbine",s:.55,side:1,offset:12,scale:1},{kind:"driveInScreen",s:.8,side:1,offset:10,scale:1}],canyon:[{kind:"canyonArch",s:.06,side:1,offset:0,span:!0,scale:1},{kind:"rockSpire",s:.3,side:1,offset:9,scale:1},{kind:"balancedRock",s:.55,side:1,offset:9,scale:1},{kind:"canyonLodge",s:.8,side:1,offset:8,scale:1}],quarry:[{kind:"quarryGate",s:.06,side:1,offset:0,span:!0,scale:1},{kind:"stoneCrusher",s:.3,side:1,offset:10,scale:1},{kind:"excavator",s:.55,side:1,offset:9,scale:1},{kind:"mineHeadframe",s:.8,side:1,offset:9,scale:1}]};function zf(i,e){let t=i.samples,n=t.length,s=(e%1+1)%1,r=Math.min(n-1,Math.floor(s*n));return{sample:t[r],index:r}}function Bf(i,e){let t=e.tz,n=-e.tx,s=e.x-i.bounds.cx,r=e.z-i.bounds.cz;return t*s+n*r<0&&(t=-t,n=-n),{x:t,z:n}}function Py(i,e){let{sample:t}=zf(i,e.s),n=i.width/2;if(e.span)return{kind:e.kind,x:t.x,z:t.z,ry:t.heading,heading:t.heading,span:!0,scale:e.scale||1};let s=Bf(i,t),r=e.side<0?-1:1,o=n+(e.offset||8);return{kind:e.kind,x:t.x+s.x*o*r,z:t.z+s.z*o*r,ry:t.heading,heading:t.heading,span:!1,scale:e.scale||1}}function Iy(i){let e=i&&i.id;return(Of[e]||Of.city).map(n=>Object.assign({},n))}function Hf(i){return Iy(i).map(e=>Py(i,e))}function Gf(i,e=4.5,t=.22){let n=i.samples,s=n.length,r=i.width/2,o=Math.max(8,Math.round(i.length/e)),a=[];for(let l=0;l<o;l+=1){let c=n[Math.floor(l/o*s)],h=c.tz,u=-c.tx;for(let f=-1;f<=1;f+=2)a.push({x:c.x+h*f*(r+t),z:c.z+u*f*(r+t),ry:c.heading,color:l%2===0?0:1,side:f,k:l})}return a}function Vf(i){let e=i&&i.props;return{city:["#f2b705","#20242c"],coast:["#efe7d8","#c94a34"],mountain:["#e8edf2","#3a4a52"],dock:["#d9a514","#2a2e33"],desert:["#f0d9b5","#a8553a"],harbor:["#9fd8ea","#1f3340"],snow:["#f4fbff","#7fa7c9"],motorway:["#ff2e88","#20242c"],oldtown:["#f0d8b0","#8a3b2a"],valley:["#f4f0e0","#2f8f6a"],canyon:["#f2d3a0","#8a3d22"],quarry:["#e8e2d0","#55534c"]}[e]||["#eef2f7","#3a3f47"]}function Ws(i){let e=Math.max(0,i|0),t=[];for(let n=0;n<4;n+=1)for(let s=0;s<e;s+=1)s%4===n&&t.push(s);return t}function Ur(i,e){let t=Math.max(0,i|0),n=Number.isFinite(e)?e:1,s=n<0?0:n>1?1:n;return Math.min(t,Math.ceil(t*s))}var Ly=[{level:0,landmarkCount:4,keep:1,kerbKeep:1,lampKeep:1,signCount:2,standCount:2,weatherKeep:1},{level:1,landmarkCount:3,keep:.75,kerbKeep:.75,lampKeep:.75,signCount:1,standCount:1,weatherKeep:.75},{level:2,landmarkCount:2,keep:.5,kerbKeep:.5,lampKeep:.5,signCount:1,standCount:1,weatherKeep:.5},{level:3,landmarkCount:1,keep:.25,kerbKeep:.25,lampKeep:.5,signCount:0,standCount:0,weatherKeep:.25}];function Ac(i){let e=Math.max(0,Math.min(3,Math.round(Number.isFinite(i)?i:0)));return Ly[e]}function Wf(i,e,t){let n=1/0;for(let s=0;s<i.samples.length;s+=1){let r=i.samples[s],o=Math.hypot(r.x-e,r.z-t);o<n&&(n=o)}return n}function Ec(i,e,t,n){let s=i.width/2+2.5,r=[t||1,t===-1?1:-1],o=[n,n+2,n+4,n+7,n+10,n+14];for(let a=0;a<r.length;a+=1)for(let l=0;l<o.length;l+=1){let c=ga(i,e,r[a],o[l]);if(Wf(i,c.x,c.z)>=s)return c}return ga(i,e,t,n)}var $e=Object.freeze({postWidth:.75,postHeight:7,postOffset:1.35,plinthWidth:.95,plinthHeight:.45,postTileCount:5,postTileWidth:.5,postTileHeight:.34,postTileStep:.36,postTileY:.95,postStripWidth:.14,postStripHeight:4.3,postStripY:4.85,postFrontZ:-.42,beamY:7,beamHeight:.85,beamDepth:.7,beamOverhang:1.2,checkerInset:.5,checkerBlock:.55,checkerRows:2,checkerRowHeight:.36,checkerRowOffset:.2,checkerFaceZ:-.38,checkerDepth:.08,stripY:6.5,stripHeight:.14,stripInset:1,panelWidth:4.9,panelHeight:1,panelY:6.3,panelZ:-.36,panelDepth:.16,panelTrim:.08,panelTrimDepth:.08,panelTrimInset:.02,lightCount:5,lightSpacing:1,lightSize:.42,lightY:6.3,lightZ:-.52,lightDepth:.14});function Rc(i){let e=i&&Number.isFinite(i.width)?i.width:12,n=Math.max(6,e)/2+$e.postOffset,s=n*2+$e.beamOverhang,r=s-$e.checkerInset,o=2*Math.max(6,Math.round(r/(2*$e.checkerBlock))),a=[];for(let u=0;u<$e.lightCount;u+=1)a.push((u-($e.lightCount-1)/2)*$e.lightSpacing);let l=$e.panelY+$e.panelHeight/2,c=$e.panelY-$e.panelHeight/2,h=$e.panelZ-$e.panelDepth/2;return{postSpan:n,postWidth:$e.postWidth,postHeight:$e.postHeight,plinthWidth:$e.plinthWidth,plinthHeight:$e.plinthHeight,postTileCount:$e.postTileCount,postTileWidth:$e.postTileWidth,postTileHeight:$e.postTileHeight,postTileStep:$e.postTileStep,postTileY:$e.postTileY,postStripWidth:$e.postStripWidth,postStripHeight:$e.postStripHeight,postStripY:$e.postStripY,postFrontZ:$e.postFrontZ,beamWidth:s,beamY:$e.beamY,beamHeight:$e.beamHeight,beamDepth:$e.beamDepth,checkerWidth:r,checkerCount:o,checkerBlockWidth:r/o,checkerRows:$e.checkerRows,checkerRowHeight:$e.checkerRowHeight,checkerRowOffset:$e.checkerRowOffset,checkerFaceZ:$e.checkerFaceZ,checkerDepth:$e.checkerDepth,stripWidth:s-$e.stripInset,stripY:$e.stripY,stripHeight:$e.stripHeight,panelWidth:$e.panelWidth,panelHeight:$e.panelHeight,panelY:$e.panelY,panelZ:$e.panelZ,panelDepth:$e.panelDepth,panelTop:l,panelBottom:c,panelFrontZ:h,panelTrim:$e.panelTrim,panelTrimDepth:$e.panelTrimDepth,panelTrimZ:h-$e.panelTrimInset,trimTopY:l-$e.panelTrim/2,trimBottomY:c+$e.panelTrim/2,lightCount:$e.lightCount,lightOffsets:a,lightSize:$e.lightSize,lightY:$e.lightY,lightZ:$e.lightZ,lightDepth:$e.lightDepth,lightFrontZ:$e.lightZ-$e.lightDepth/2}}function Xf(i){return[{s:.2,side:1,offset:6.5},{s:.7,side:1,offset:6.5}].map(e=>Ec(i,e.s,e.side,e.offset))}function Cc(i){return[{s:.12,side:1,offset:7.5},{s:.62,side:1,offset:7.5}].map(e=>Ec(i,e.s,e.side,e.offset))}function ga(i,e,t,n){let{sample:s}=zf(i,e),r=Bf(i,s),o=t<0?-1:1,a=i.width/2+n;return{x:s.x+r.x*a*o,z:s.z+r.z*a*o,ry:s.heading,heading:s.heading}}function Yf(i){let e=i.samples,t=e.length,n=i.width/2,s=Math.max(3,Math.min(6,Math.round(t/70))),r=[];for(let u=0;u<t;u+=1){let f=e[(u-s+t)%t],d=e[(u+s)%t],g=f.tx*d.tz-f.tz*d.tx,x=Math.asin(Math.max(-1,Math.min(1,g)));r.push({i:u,angle:x})}let o=.14,a=Math.max(10,Math.round(t/13)),l=r.filter(u=>Math.abs(u.angle)>o).sort((u,f)=>Math.abs(f.angle)-Math.abs(u.angle)),c=[];for(let u=0;u<l.length&&c.length<8;u+=1){let f=l[u],d=!1;for(let g=0;g<c.length;g+=1){let x=Math.abs(c[g].i-f.i);if(Math.min(x,t-x)<a){d=!0;break}}d||c.push(f)}c.sort((u,f)=>u.i-f.i);let h=[];for(let u=0;u<c.length;u+=1){let f=c[u],d=e[f.i],g=e[(f.i-s+t)%t],x=e[(f.i+s)%t],p=(g.x+x.x)/2-d.x,m=(g.z+x.z)/2-d.z,M=d.tz,y=-d.tx,_=p*M+m*y>=0?1:-1,A=-_,S=null,T=[A,-A],D=[n+1.6,n+2.3,n+3.2];for(let v=0;v<T.length&&!S;v+=1)for(let b=0;b<D.length;b+=1){let R=d.x+M*T[v]*D[b],I=d.z+y*T[v]*D[b];if(Wf(i,R,I)>=n+1.3){S={x:R,z:I,side:T[v]};break}}S&&h.push({x:S.x,z:S.z,ry:d.heading,heading:d.heading,side:S.side,arrow:_===1?1:-1,strength:Math.abs(f.angle),index:f.i})}return h}function qf(i,e,t,n){let s=Math.max(1,e|0),r=Number.isFinite(n)?n:.5,o=[];for(let a=0;a<s;a+=1){let l=((a+r)/s%1+1)%1,c=a%2===0?1:-1,h=Ec(i,l,c,t);o.push({x:h.x,z:h.z,ry:h.ry,heading:h.heading,fraction:l,k:a})}return o}var Dy=Object.freeze(["base","dusk","night","rain"]),Ny=Object.freeze({base:{label:"Base",blurb:"The track's own light."},dusk:{label:"Dusk",blurb:"Low sun, warm haze and the first lamps."},night:{label:"Night",blurb:"Dark sky, bright lamps and headlights."},rain:{label:"Rain",blurb:"Wet road, spray and a grey sky."}});function qi(i){return Dy.indexOf(i)>=0?i:"base"}function Kf(i){return Ny[qi(i)].label}function ya(i){return!!(i&&i.theme&&(i.theme.snow||i.theme.props==="snow"))}function Jf(i){return!!(i&&i.theme&&i.theme.props==="desert")}function Zf(i){return!!(i&&i.theme&&i.theme.props==="harbor")}function $f(i,e){let t=qi(e);return t==="base"||t==="dusk"||t==="night"?ya(i)?"snow":Zf(i)?"rain":null:ya(i)?"snow":Jf(i)?"dust":"rain"}var cb=Object.freeze({city:"city",coast:"coast",mountain:"wind",dock:"dock",desert:"desert",harbor:"rain",snow:"snow",motorway:"motorway",oldtown:"oldtown",valley:"wind",canyon:"wind",quarry:"quarry"});function Pc(i,e){let t=$f(i,e);return t==="rain"?{kind:"rain",color:"#b9dcff",speed:38,driftX:6,driftZ:1.2,streak:.48,opacity:.52,count:860,splash:60,splashLife:.24,height:12,width:22,depth:26}:t==="snow"?{kind:"snow",color:"#ffffff",size:.15,speed:3.2,driftX:1.5,driftZ:.4,sway:.7,opacity:1,count:700,height:14,width:22,depth:26}:t==="dust"?{kind:"dust",color:"#efc590",size:.13,speed:1.4,driftX:9.5,driftZ:.6,sway:.4,opacity:.62,count:500,height:11,width:24,depth:28}:null}function jf(i,e){let t=$f(i,e);return t==="rain"?{kind:"rain",color:"#d5e9ff",size:.36,opacity:.32,count:96,life:.42}:t==="snow"?{kind:"snow",color:"#ffffff",size:.42,opacity:.5,count:96,life:.5}:t==="dust"?{kind:"dust",color:"#e2b27c",size:.4,opacity:.3,count:72,life:.55}:null}function Qf(i,e){let t=qi(e),n=i&&i.theme||{};if(t==="base")return n;let s=!!n.wet;if(t==="dusk")return{...n,sky:At(n.sky||"#9bbbd6","#e07a4a",.55),skyTop:At(n.skyTop||"#3d6a96","#2a1d4a",.6),fog:At(n.fog||"#b9cfe0","#d98a5a",.5),ground:At(n.ground||"#d7e2e8","#6b4a3a",.35),shoulder:At(n.shoulder||"#aab8c0","#8a6a52",.35),hemiSky:At(n.hemiSky||"#e8f2ff","#ffd0a0",.55),hemiGround:At(n.hemiGround||"#586470","#3a2a2a",.5),hemiInt:Math.min(n.hemiInt||1,.9),sunColor:At(n.sunColor||"#fff4e0","#ff9a4a",.78),sunInt:Math.max(.85,(n.sunInt||2.2)*.78),sunPos:[n.sunPos?n.sunPos[0]:40,26,n.sunPos?n.sunPos[2]:20],mood:"dusk",night:!1,wet:s,stars:8};if(t==="night")return{...n,sky:At(n.sky||"#9bbbd6","#05070f",.78),skyTop:At(n.skyTop||"#3d6a96","#02030a",.82),fog:At(n.fog||"#b9cfe0","#070b18",.72),ground:At(n.ground||"#d7e2e8","#0e1218",.65),shoulder:At(n.shoulder||"#aab8c0","#181e28",.6),hemiSky:At(n.hemiSky||"#e8f2ff","#c08a7c",.5),hemiGround:At(n.hemiGround||"#586470","#2a1916",.65),hemiInt:Math.max(.6,(n.hemiInt||1)*.76),sunColor:At(n.sunColor||"#fff4e0","#ff9c5c",.78),sunInt:Math.max(.8,(n.sunInt||2.2)*.54),sunPos:[n.sunPos?n.sunPos[0]:40,28,n.sunPos?n.sunPos[2]:20],mood:"night",night:!0,wet:s,stars:36};let r=ya(i),o=Jf(i),a=!r&&!o;return{...n,sky:At(n.sky||"#9bbbd6","#16232e",.72),skyTop:At(n.skyTop||"#3d6a96","#070d16",.78),fog:At(n.fog||"#b9cfe0","#1a2a36",.68),ground:At(n.ground||"#d7e2e8",o?"#6b4a3a":"#182229",.6),shoulder:At(n.shoulder||"#aab8c0",o?"#8a6a52":"#243039",.55),hemiSky:At(n.hemiSky||"#e8f2ff","#9fc4dd",.55),hemiGround:At(n.hemiGround||"#586470","#121a20",.65),hemiInt:Math.max(.6,(n.hemiInt||1)*.78),sunColor:At(n.sunColor||"#fff4e0","#9fc6ff",.7),sunInt:Math.max(.7,(n.sunInt||2.2)*.5),sunPos:[n.sunPos?n.sunPos[0]:40,70,n.sunPos?n.sunPos[2]:20],mood:r?"snow":o?"dusk":"rain",night:!r&&!o,wet:a,roadRoughness:a?.16:n.roadRoughness,roadMetalness:a?.62:n.roadMetalness,lightColor:n.lightColor||"#bfe8ff",stars:r?0:18}}function Ic(i,e,t){let n=Math.max(0,i|0),s=Math.max(0,Math.min(n,e|0)),r=[];for(let o=0;o<n;o+=1)t?r.push("green"):r.push(n-1-o<s?"red":"off");return r}var ed=new ye({vertexColors:!0,roughness:.72,metalness:.12}),td=new pt({vertexColors:!0,toneMapped:!1}),nd=new pt({vertexColors:!0,toneMapped:!1});for(let i of[ed,td,nd])i.userData.shared=!0;function id(i,e){let t=document.createElement("canvas");return t.width=i,t.height=e,t}function Xs(){let i=[],e=[];function t(s,r,o,a,l,c,h,u,f){s.push({geo:r,color:o,x:a,y:l,z:c,ry:h,rx:u,rz:f})}let n={box(s,r,o,a,l,c,h,u=0,f=0,d=0){return t(i,new Ye(r,o,a),s,l,c,h,u,f,d),n},glowBox(s,r,o,a,l,c,h,u=0,f=0,d=0){return t(e,new Ye(r,o,a),s,l,c,h,u,f,d),n},cyl(s,r,o,a,l,c,h,u,f=0,d=0,g=0){return t(i,new bt(r,o,a,l),s,c,h,u,g,f,d),n},glowCyl(s,r,o,a,l,c,h,u,f=0,d=0,g=0){return t(e,new bt(r,o,a,l),s,c,h,u,g,f,d),n},cone(s,r,o,a,l,c,h,u=0,f=0,d=0){return t(i,new Ht(r,o,a),s,l,c,h,u,f,d),n},glowCone(s,r,o,a,l,c,h,u=0,f=0,d=0){return t(e,new Ht(r,o,a),s,l,c,h,u,f,d),n},sphere(s,r,o,a,l,c,h=1,u=1,f=1){let d={geo:new Wi(r,o,Math.max(4,o-2)),color:s,x:a,y:l,z:c,ry:0,rx:0,rz:0};return i.push(d),(h!==1||u!==1||f!==1)&&d.geo.applyMatrix4(new yt().makeScale(h,u,f)),n},glowSphere(s,r,o,a,l,c){return t(e,new Wi(r,o,Math.max(4,o-2)),s,a,l,c),n},torus(s,r,o,a,l,c,h,u,f,d=0,g=0,x=0){return t(i,new hi(r,o,a,l,c),s,h,u,f,g,d,x),n},glowTorus(s,r,o,a,l,c,h,u,f,d=0,g=0,x=0){return t(e,new hi(r,o,a,l,c),s,h,u,f,g,d,x),n},build(s){let r=new Dt;if(s){let l=Lc(i.concat(e),nd);return l&&r.add(l),r}let o=Lc(i,ed);o&&r.add(o);let a=Lc(e,td);return a&&r.add(a),r}};return n}function Lc(i,e){if(!i.length)return null;let t=[],n=new B,s=new Vn,r=new Ds,o=new B(1,1,1),a=new yt,l=0;for(let x=0;x<i.length;x+=1){let p=i[x],m=p.geo.index?p.geo.toNonIndexed():p.geo.clone();r.set(p.rx||0,p.ry||0,p.rz||0),s.setFromEuler(r),a.compose(n.set(p.x||0,p.y||0,p.z||0),s,o),m.applyMatrix4(a);let M=m.attributes.position.array,y=m.attributes.normal?m.attributes.normal.array:new Float32Array(M.length),_=m.attributes.uv?m.attributes.uv.array:new Float32Array(M.length/3*2),A=new Xe(p.color),S=M.length/3;t.push({pos:M,nor:y,uv:_,color:A,vc:S}),l+=S,p.geo.dispose(),m.dispose()}let c=new Float32Array(l*3),h=new Float32Array(l*3),u=new Float32Array(l*2),f=new Float32Array(l*3),d=0;for(let x=0;x<t.length;x+=1){let p=t[x];c.set(p.pos,d*3),h.set(p.nor,d*3),u.set(p.uv,d*2);for(let m=0;m<p.vc;m+=1){let M=(d+m)*3;f[M]=p.color.r,f[M+1]=p.color.g,f[M+2]=p.color.b}d+=p.vc}let g=new gt;return g.setAttribute("position",new nt(c,3)),g.setAttribute("normal",new nt(h,3)),g.setAttribute("uv",new nt(u,2)),g.setAttribute("color",new nt(f,3)),g.computeBoundingSphere(),new We(g,e)}var Dc=null,Fr=null,Yn=null;function ky(i,e,t){let n=qi(t);if(Yn&&Yn.track===i&&Yn.atmosphere===n)return Yn;Yn&&(Yn.mat.dispose(),Yn.tex&&Yn.tex.dispose());let s=Uy(i,e,n);s.userData.shared=!0;let r=new pt({map:s,toneMapped:!1,side:zt});return r.userData.shared=!0,Yn={track:i,atmosphere:n,tex:s,mat:r},Yn}function Uy(i,e,t){let n=id(512,160),s=n.getContext("2d");s.fillStyle="#0c1118",s.fillRect(0,0,512,160),s.fillStyle=e.accent||"#ffb703",s.fillRect(0,0,512,8),s.fillRect(0,152,512,8),s.strokeStyle=e.accent||"#ffb703",s.lineWidth=4,s.strokeRect(6,14,500,132);for(let f=0;f<4;f+=1)for(let d=0;d<2;d+=1)(f+d)%2===0&&(s.fillStyle="#f4f7fb",s.fillRect(16+f*16,22+d*16,16,16),s.fillRect(496-(f+1)*16,22+d*16,16,16));let r=String(i.name||"DRIFT LOT"),o=62;for(s.font="900 "+o+"px sans-serif";s.measureText(r).width>430&&o>28;)o-=4,s.font="900 "+o+"px sans-serif";s.textAlign="center",s.textBaseline="middle",s.fillStyle=e.roadLine||"#f4f7fb",s.fillText(r,256,78);let a=qi(t),l=a==="base"?"":" \xB7 "+Kf(a).toUpperCase(),c="DRIFT LOT \xB7 "+String(i.subtitle||"").toUpperCase()+l,h=16;for(s.font="700 "+h+"px sans-serif";s.measureText(c).width>480&&h>10;)h-=1,s.font="700 "+h+"px sans-serif";s.fillStyle=e.accent||"#ffb703",s.fillText(c,256,126);let u=new Vt(n);return u.colorSpace=ut,u}function Fy(){if(Dc)return Dc;let i=id(128,32),e=i.getContext("2d");for(let n=0;n<2;n+=1)for(let s=0;s<8;s+=1)e.fillStyle=(s+n)%2===0?"#f4f7fb":"#11151b",e.fillRect(s*16,n*16,16,16);let t=new Vt(i);return t.colorSpace=ut,t.userData.shared=!0,Dc=t,t}function Oy(){return Fr||(Fr=new pt({map:Fy(),polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),Fr.userData.shared=!0,Fr)}function zy(i,e,t,n){let s=new Bt(e,t);return new We(s,n)}function By(i,e,t){let n=Xs(),s=e.width/2,r=t.accent||"#ffb703",o=i.kind;if(o==="neonArch"||o==="ringArch"||o==="dockSign"||o==="harborSign"||o==="iceArch"||o==="gantry"||o==="marketArch"||o==="valleyArch"||o==="canyonArch"||o==="quarryGate"){let a=s+1.4,l=o==="gantry"?8.2:8.6,h=o==="iceArch"?"#a9dcf5":o==="dockSign"?"#3a4048":o==="harborSign"?"#22495a":o==="marketArch"?"#b58a63":o==="valleyArch"?"#6f5a45":o==="canyonArch"?"#a85c36":o==="quarryGate"?"#6b6860":o==="neonArch"||o==="ringArch"?"#141a28":o==="iceArch"?"#cdeeff":o==="canyonArch"?"#8f4a2c":o==="quarryGate"?"#5c5a54":"#27313b",u=o==="neonArch"||o==="ringArch"?"#ff2e88":o==="dockSign"?"#ffb000":o==="harborSign"?"#4ad7ff":o==="iceArch"?"#7fd8ff":o==="canyonArch"?"#ffcf7a":o==="quarryGate"?"#ffd166":r,f=o==="gantry"?"#8fd3ff":o==="iceArch"?"#e8fbff":o==="marketArch"?"#ffd58a":o==="valleyArch"?"#fff3c4":o==="canyonArch"?"#fff0c2":o==="quarryGate"?"#ff8a3c":"#ffb703";if([-1,1].forEach(d=>{n.box(h,1.1,l,1.1,d*a,l/2,0),n.glowBox(u,.22,l*.55,.25,d*a*.94,l*.48,.6),o==="iceArch"&&(n.cone("#bfe9ff",.65,2.4,5,d*a,l+1.1,0),n.cone("#e8fbff",.4,1.5,5,d*a,l+.5,.4))}),n.box(h,a*2+1.4,1.15,1,0,l-.4,0),n.glowBox(u,a*2-.8,.34,.2,0,l-.6,.58),n.glowBox(f,a*2-2.6,.2,.2,0,l-.15,.58),o==="gantry")n.box("#23362c",6,2,.25,0,l-1.8,0),n.glowBox("#e8edf2",5,.22,.28,0,l-1.2,.05);else if(o==="dockSign"||o==="harborSign"){n.box("#121820",6.4,1.5,.3,0,l-1.8,0);for(let d=0;d<5;d+=1)n.glowBox(d%2===0?u:f,.75,.9,.18,-2.2+d*1.1,l-1.8,.22)}else if(o==="ringArch")n.glowBox("#4ad7ff",.28,l-.6,.28,0,l/2,.62);else if(o==="marketArch"){n.box("#f0d8b0",a*2+.8,.9,.25,0,l-1.75,.05);for(let d=0;d<5;d+=1)n.glowBox(d%2===0?r:"#ffd58a",1.15,.5,.2,-a+1.4+d*(a*2-2.8)/4,l-2.85,.56)}else if(o==="valleyArch")n.box("#4b3a2c",a*2+1.8,1,.3,0,l-1.75,.05),n.glowBox(r,a*2-1.8,.42,.2,0,l-1.75,.62),n.glowBox("#fff3c4",a*2-3.4,.22,.18,0,l-1.2,.62);else if(o==="canyonArch"){n.box("#7d3f24",a*2+1.2,1.2,.5,0,l-1.9,.05),n.glowBox("#ffb45a",a*2-2.2,.34,.22,0,l-1.9,.62);for(let d=0;d<5;d+=1)n.cone("#b5663c",.5+d%2*.25,1.6,5,-a+1+d*(a*2-2)/4,l-.5,0)}else if(o==="quarryGate"){n.box("#3e3c37",a*2+1.6,1.1,.45,0,l-1.85,.05);for(let d=0;d<7;d+=1)n.box(d%2===0?"#ffd166":"#25231f",.9,.45,.2,-a+.8+d*(a*2-1.6)/6,l-1.85,.58);n.glowBox("#ffd166",a*2-3.2,.2,.18,0,l-1.2,.58)}}else if(o==="radioTower"){n.cyl("#4a5563",2.4,3.4,2,8,0,1,0);for(let a=0;a<6;a+=1){let l=a%2===0?"#d9dee6":"#b3261e";n.cyl(l,1.55-a*.18,1.8-a*.18,4,8,0,4+a*4,0)}n.cyl("#7d8791",.22,.4,9,6,0,30,0),n.glowSphere("#ff3b30",.55,8,0,35,0),[-1,1].forEach(a=>{n.box("#39424d",2.2,.18,.18,a*1.4,24,0,0,0,a*.25)}),n.box("#1b2230",2.8,1.8,2.8,0,6,0),n.glowBox("#ffd27a",1.8,.5,.1,0,6.2,1.42)}else if(o==="hotelSign"){n.box("#1a2233",8,15,5,0,7.5,0),n.box("#101623",8.4,.7,5.4,0,15.2,0);for(let a=0;a<4;a+=1)for(let l=0;l<4;l+=1)(a*3+l)%3===0&&n.glowBox("#ffd27a",.9,.7,.12,-2.1+l*1.4,3+a*2.8,2.56);n.box("#0e1420",2.6,11,.5,2.2,8.5,2.7);for(let a=0;a<7;a+=1)n.glowBox(a%2===0?"#ff2e88":r,1.7,.8,.16,2.2,4.3+a*1.32,3);n.glowBox("#4ad7ff",8,.28,.18,0,15.65,2.62)}else if(o==="billboard")[-1,1].forEach(a=>{n.box("#3a2d25",.45,7,.45,a*4.2,3.5,0)}),n.box("#242b34",10.8,5,.35,0,7.6,0),n.glowBox(r,10,.28,.42,0,4.95,.02),n.glowBox("#4ad7ff",10,.22,.42,0,10.15,.02),n.glowBox("#f4f8ff",8.6,1.2,.16,0,8,.22),n.glowBox("#ff2e88",5.4,.9,.16,-1.4,6.2,.22);else if(o==="lighthouse")n.cyl("#8d8f8a",4.2,5,1.6,10,0,.8,0),n.cyl("#f2efe6",2.3,2.9,5,12,0,4.1,0),n.cyl("#c94a34",2,2.3,4.2,12,0,8.7,0),n.cyl("#f2efe6",1.65,1.95,3.8,12,0,12.7,0),n.cyl("#3d444b",2.3,2.3,.4,12,0,14.8,0),n.glowCyl("#ffe6a8",1.15,1.25,2.1,10,0,16,0),n.cone("#c94a34",1.8,2.2,10,0,18.1,0),n.glowSphere("#fff2b0",.7,8,0,16.1,0);else if(o==="pier"){n.box("#8a5a3a",4.2,.35,24,0,2.5,0);for(let a=-5;a<=5;a+=2)[-1,1].forEach(l=>{n.cyl("#5d3a22",.24,.28,3.8,6,l*1.85,1.6,a*2),n.glowSphere("#ffe2a8",.24,6,l*1.85,4.35,a*2)});n.box("#f4efe4",4.6,3,4,0,4.1,-9),n.cone("#c94a34",3.7,1.8,4,0,6.5,-9,Math.PI/4),n.glowBox("#ffd58a",1.8,.9,.1,0,4.4,-6.94)}else if(o==="beachHuts"){let a=["#ff6b5a","#ffd166","#2ec4b6"];for(let l=0;l<3;l+=1){let c=-4+l*4;n.box(a[l],3.4,2.8,3.2,0,1.4,c),n.cone("#f4efe4",2.7,1.7,4,0,3.6,c,Math.PI/4),n.box("#5d3a22",.95,1.9,.12,0,1.15,c+1.62),n.glowBox("#ffe2a8",.7,.55,.1,0,2,c+1.66)}}else if(o==="rockArch"){let a=t.props==="desert"?"#b9623a":"#9a765f",l=t.props==="desert"?"#8f4629":"#73604f";n.torus(a,5.4,1.5,6,12,Math.PI,0,5.4,0),n.torus(l,5.4,.7,5,12,Math.PI,0,5.4,0),[-1,1].forEach(c=>{n.box(l,2.6,3.2,4.4,c*5.4,1.6,0),n.sphere(a,1.8,7,c*6.2,.9,1.2,1.2,.8,1.4)}),n.box(a,3.6,1,3.2,0,.5,0,.4)}else if(o==="tunnelPortal")n.box("#7c8790",2.6,8,10,.4,4,0),n.box("#10151c",.3,5.6,4.6,-.95,2.9,0),n.torus("#58626b",2.4,.45,5,12,Math.PI,-1.05,5.7,0,0,Math.PI/2,0),[-1,1].forEach(a=>{n.box("#5b3a24",.5,6.2,.5,-1.05,3.2,a*3),n.glowSphere("#ffd58a",.35,6,-1.45,4.6,a*1.9)}),n.box("#5b3a24",.6,.55,7.2,-1.05,6.35,0),n.box("#6b747c",3.2,.7,10.6,.3,8.2,0),n.cone("#eef5fa",4.2,2.4,4,.4,9.8,0,Math.PI/4),n.box("#607a52",1.2,.8,9,-1.7,.4,0);else if(o==="lookoutTower"){let a="#7a4b2c";[-1,1].forEach(l=>{[-1,1].forEach(c=>{n.box(a,.42,10,.42,l*2,5,c*2)})}),n.box("#5b3520",5.2,.35,5.2,0,9.6,0),n.box("#5b3520",.22,7.8,.22,0,5.4,2.9,0,.55),n.box("#5b3520",.22,7.8,.22,0,5.4,-2.9,0,-.55),n.box("#8a5a3a",4.2,3.4,4.2,0,11.4,0),n.cone("#b3261e",3.7,2.2,4,0,14.2,0,Math.PI/4),n.glowBox("#ffd58a",2.4,.9,.1,0,11.8,2.16),n.glowBox("#ffd58a",.1,.9,2.2,2.16,11.8,0)}else if(o==="alpineCabin"||o==="chalet"){let a=o==="chalet",l=a?9:8,c=a?4.8:4.4,h=a?7:6;n.box("#6b4630",l,c,h,0,c/2,0),n.box("#4a2f22",l+.6,.4,h+.6,0,c+.2,0),n.cone("#3d2a20",l*.82,c*.9,4,0,c+c*.55,0,Math.PI/4),n.cone("#eef5fa",l*.62,c*.45,4,0,c+c*.95,0,Math.PI/4),n.box("#8d8f8a",1,3.2,1,l*.28,c+2,-h*.18),n.glowBox("#ffd58a",l*.34,1.1,.12,-l*.22,c*.55,h/2+.06),n.glowBox("#ffd58a",l*.24,1.1,.12,l*.26,c*.55,h/2+.06),n.box("#3d2416",1.3,2,.14,0,1,h/2+.06),n.glowBox("#ffb347",.5,.3,.12,0,c+.7,h/2+.05),a&&n.box("#eef5fa",l+1,.28,.8,0,.15,h/2+.5)}else if(o==="summitCross")n.sphere("#eef5fa",2.8,7,0,.6,0,1.4,.6,1.2),n.box("#e8edf2",.75,12,.75,0,6.6,0),n.box("#e8edf2",5.2,.75,.75,0,9.6,0),n.glowBox("#ffd58a",1.4,.22,1,0,7.6,0);else if(o==="gantryCrane"||o==="harborCrane"){let a=o==="gantryCrane"?"#f2b705":"#7bd0e8",l=o==="gantryCrane"?"#2a2b2d":"#1e3c4a",c=o==="gantryCrane"?14:17;[-1,1].forEach(h=>{[-1,1].forEach(u=>{n.box(a,.85,c,.85,h*6.2,c/2,u*3)})}),n.box(a,14.6,1.1,7.4,0,c+.4,0),n.box(l,c*1.15,.75,.75,-2.4,c+1.2,0),n.box(l,3,1.8,2.4,4.2,c-1,0),n.glowBox("#ffd58a",2,.6,.12,4.2,c-.8,1.25),n.box("#1b1f24",.16,4.8,.16,3.6,c-2.8,0),n.box(l,2,.6,1.6,3.6,c-5.3,0),n.box(a,2,.4,2,-5.2,c+1.6,0),n.glowBox(r,.5,.25,.5,-5.2,c+1.9,0)}else if(o==="containerTower"){let a=t.containerColors||["#b83b2f","#1f6f8b","#d98c1f","#2d6a4f","#6b7280"],l=0;for(let c=0;c<5;c+=1)for(let h=0;h<2;h+=1){let u=a[(l+h+c)%a.length];n.box(u,2.5,2.6,6.2,(h-.5)*2.8,1.3+c*2.62,(c%2===0?0:.7)*(h-.5),c%2===0?0:.18),l+=1}n.box("#2a2b2d",6.2,.4,7.4,0,13.3,0),n.glowSphere("#ff9f1c",.42,7,-2,14,2.4),n.glowSphere("#ff9f1c",.42,7,2,14,-2.4)}else if(o==="waterTower"){let a="#5c6670";[-1,1].forEach(l=>{[-1,1].forEach(c=>{n.box(a,.42,12,.42,l*2.6,6,c*2.6)})}),n.box(a,5.8,.36,.36,0,5.6,2.6),n.box(a,5.8,.36,.36,0,8.8,-2.6),n.cyl("#b9c3ca",3.8,3.8,4.4,12,0,13.4,0),n.cyl("#6f7a83",3.9,3.9,.4,12,0,11.2,0),n.cone("#5c6670",4.2,2.2,12,0,16.7,0),n.glowBox(r,4.2,.5,.14,0,13.4,3.82)}else if(o==="windpump"){let a="#6d7378";[-1,1].forEach(l=>{[-1,1].forEach(c=>{n.box(a,.3,12,.3,l*1.4,6,c*1.4,0,0,-l*.08)})}),n.box(a,2.8,.25,.25,0,4.5,0),n.box(a,.25,.25,2.8,0,8.5,0),n.cyl("#8a5a3a",1.4,1.6,1.6,8,0,12.8,-.3,0,0,0),n.torus("#b9c3ca",2.6,.16,5,14,Math.PI*2,0,12.8,2);for(let l=0;l<8;l+=1){let c=l/8*Math.PI*2;n.box("#d9dee6",.26,2.5,.1,Math.sin(c)*1.35,12.8+Math.cos(c)*1.35,2,0,0,-c)}n.box("#c94a34",.18,2.2,.18,0,12.8,.8,0,.4),n.box("#c94a34",1.9,1.3,.12,0,13,-.9),n.cyl("#7d8791",2.2,2.4,3.2,10,4.2,1.6,0),n.cone("#5c6670",2.5,1.4,10,4.2,3.9,0)}else if(o==="diner"){n.box("#f2e3c2",9.5,4,6,0,2,0),n.box("#c94a34",9.9,.75,6.4,0,4.15,0),n.box("#8d99a6",9.9,.4,6.4,0,.3,0);for(let a=0;a<4;a+=1)n.glowBox("#ffd58a",1.5,1.5,.12,-3+a*2,2.2,3.06);n.box("#5d3a22",1.1,2.2,.12,3.6,1.2,3.06),n.box("#242b34",5.4,2,.4,0,6,2.4,0,.15),n.glowBox("#ff3b30",4.6,.35,.2,0,6.9,2.6),n.glowBox("#4ad7ff",4.6,.28,.2,0,6.25,2.5),[-1,1].forEach(a=>{n.box("#8d99a6",.6,4.4,.6,a*4.4,2.2,2.4)})}else if(o==="highwayShield")[-1,1].forEach(a=>{n.box("#5c6670",.5,8,.5,a*3.2,4,0)}),n.box("#2c6b4f",8.2,4.4,.35,0,7.4,0),n.glowBox("#f7e7c4",7.2,.28,.42,0,9.7,.02),n.glowBox("#f7e7c4",7.2,.28,.42,0,5.1,.02),n.cyl("#ffb703",1.1,1.1,.3,12,-2,7.6,.25,Math.PI/2),n.glowBox("#ffb703",3,.5,.2,1.8,7.6,.22);else if(o==="ferry"){n.box("#16303d",7,2.6,22,0,1.5,0),n.box("#a23b2f",7.2,.7,22.2,0,.35,0),n.box("#dcebf2",6.2,2.6,15,0,4.1,-1.5),n.box("#a9c3d2",5.4,2.2,10.5,0,6.4,-2.4),n.box("#16303d",5.8,.4,11,0,7.6,-2.4);for(let a=0;a<6;a+=1)n.glowBox("#ffe2a8",.9,.55,.12,-2.2+a*.9,4.3,6.06),a<4&&n.glowBox("#ffe2a8",.8,.5,.12,-1.9+a*1.2,6.6,2.9);n.glowBox("#b9e6ff",2.2,.8,.12,0,6.8,2.88),n.cyl("#a23b2f",1.1,1.35,3.8,8,0,8.9,-1.2),n.cyl("#16303d",1.2,1.2,.9,8,0,10,-1.2),n.cyl("#dcebf2",.12,.16,4.2,6,0,11.2,4.2),n.glowSphere("#ffe2a8",.34,6,0,13.3,4.2)}else if(o==="beacon")n.cyl("#1f3340",4,4.8,1.5,10,0,.75,0),n.cyl("#dcebf2",2.2,2.8,5.2,12,0,4.1,0),n.cyl("#2b7d9b",1.9,2.2,4.4,12,0,8.9,0),n.cyl("#dcebf2",1.6,1.9,4.2,12,0,13.2,0),n.cyl("#1f3340",2.3,2.3,.4,12,0,15.4,0),n.glowCyl("#4ad7ff",1.15,1.25,2.2,10,0,16.7,0),n.cone("#1f3340",1.8,2.2,10,0,18.9,0),n.glowSphere("#aef0ff",.75,8,0,16.8,0);else if(o==="skiLift"){for(let a=0;a<4;a+=1){let l=-9+a*6;n.box("#b9c3ca",.28,11,.28,0,5.5,l),n.box("#b9c3ca",3.2,.22,.22,0,10.7,l),n.glowSphere("#ff3b30",.24,6,0,11.3,l),a<3&&[-1,1].forEach(c=>{n.box("#4a5560",.07,.07,6.6,c*1.5,10.9,l+3,0,.28),n.box("#c94a34",.9,.55,.9,c*1.5,9.9,l+2.2),n.box("#4a5560",.08,1.2,.08,c*1.5,10.5,l+2.2)})}n.box("#6b4630",3.4,2.6,3.4,0,13.1,-12.4),n.cone("#3d2a20",3.2,1.7,4,0,15.2,-12.4,Math.PI/4),n.glowBox("#ffd58a",1.6,.8,.12,0,13.3,-10.68)}else if(o==="summitMast")n.sphere("#eef5fa",3,7,0,.6,0,1.5,.65,1.3),n.cyl("#b3261e",.35,.9,6,8,0,3,0),n.cyl("#e8edf2",.24,.35,5,8,0,8.5,0),n.cyl("#b3261e",.15,.24,5,8,0,13.5,0),n.cyl("#8d99a6",.06,.15,6,6,0,19,0),n.glowSphere("#ff3b30",.55,8,0,22.2,0),[-1,1].forEach(a=>{n.box("#8d99a6",1.4,.18,1.4,a*1.1,10,0)}),n.box("#6b4630",2.6,2.2,2.6,3.8,1.1,2),n.cone("#eef5fa",2.4,1.3,4,3.8,2.9,2,Math.PI/4),n.glowBox("#ffd58a",1.1,.6,.12,3.8,1.4,3.32);else if(o==="controlTower"){n.cyl("#3a4554",2.6,3.2,2,10,0,1,0),n.cyl("#4a5563",1.7,2.2,12,10,0,8,0),n.cyl("#1a2230",2.8,1.8,2,12,0,15,0),n.glowCyl("#8fd3ff",2.45,2.45,3,12,0,17.5,0),n.cyl("#3a4554",2.9,2.9,.5,12,0,19.2,0),n.cone("#4a5563",2.8,1.8,12,0,20.3,0),n.cyl("#8d99a6",.1,.14,5,6,0,23.5,0),n.glowSphere("#ff2e88",.45,8,0,26.2,0);for(let a=0;a<8;a+=1){let l=a/8*Math.PI*2;n.glowBox("#bfe8ff",.15,1.2,.15,Math.sin(l)*2.3,17.5,Math.cos(l)*2.3)}}else if(o==="signTower"){n.box("#27313b",2.2,14,2.2,0,7,0),n.box("#101623",1,3,1,0,15.5,0),n.box("#0e1420",8.6,5.2,.45,0,11.2,1.2),n.glowBox(r,7.8,.3,.55,0,13.5,1.2),n.glowBox("#4ad7ff",7.8,.3,.55,0,9,1.2);for(let a=0;a<3;a+=1)n.glowBox(a===1?"#ff2e88":"#f0f5ff",5.8-a*.8,.55,.2,0,12.2-a*1.1,1.48);n.glowSphere("#ff2e88",.4,7,0,17.4,0)}else if(o==="bellTower")n.box("#8f7258",5.2,2.2,5.2,0,1.1,0),n.box("#a3866a",3.8,14,3.8,0,8.8,0),n.box("#7d6048",4.4,.7,4.4,0,15.9,0),n.cone("#6d3f2e",3.5,4.4,4,0,18.5,0,Math.PI/4),n.glowSphere("#fff0c2",1.15,8,0,12.8,2.05),n.box("#5b3a2a",1.7,1.7,.16,0,9,1.96),n.glowBox("#ffd58a",2.4,2.2,.12,0,9,-1.98),n.glowBox("#ffe8b0",.12,2.2,2.4,2.02,9,0),n.box("#6b4a35",1.15,2.2,.16,0,1.3,2.64);else if(o==="fountain")n.cyl("#a99b84",3,3.3,.8,8,0,.4,0),n.glowCyl("#8bd9e8",2.5,2.5,.16,8,0,.84,0),n.cyl("#b9ab92",.55,.75,2.2,8,0,1.8,0),n.cyl("#a99b84",1.45,.85,.35,8,0,3,0),n.glowCyl("#9fe4f0",1.15,1.15,.12,8,0,3.2,0),n.glowSphere("#d8f6ff",.32,6,0,3.55,0);else if(o==="townHall"){n.box("#b69a78",10.5,6.2,7.5,0,3.1,0),n.box("#9b7f5f",11,.65,8,0,6.5,0),n.cone("#8a6048",7.8,2.6,4,0,8,0,Math.PI/4),n.box("#c6ac8a",5,5.6,.8,0,3.1,4);for(let a=0;a<4;a+=1)n.cyl("#d8c6a6",.28,.32,4.8,6,-2.1+a*1.4,2.6,4.55);n.glowBox("#ffd58a",2.6,2.2,.14,0,1.4,3.82);for(let a=0;a<5;a+=1)n.glowBox("#ffe2a6",1.1,1.35,.12,-3.9+a*1.95,4.3,3.82);n.glowSphere("#fff0c2",.7,6,0,8.5,3.4),n.box("#7d6048",1.6,2.6,1.6,0,10.2,-1.2),n.cone("#6d3f2e",1.6,1.8,4,0,12.3,-1.2,Math.PI/4),n.box("#8d7258",12.4,.35,1.2,0,.18,4.55)}else if(o==="grainSilo"){let a="#c9c4b6";for(let l=0;l<3;l+=1){let c=-3+l*3,h=11+l%2*2;n.cyl(a,1.5,1.6,h,8,c,h/2,0),n.cyl("#a39d8f",1.62,1.62,.35,8,c,2.2,0),n.cone("#8f8a7d",1.72,1.8,8,c,h+.9,0)}n.box("#8d8a80",4.6,.5,.5,0,8.4,2),n.box("#b3aea2",.35,9.2,.35,5.4,4.6,.4),n.glowSphere("#ffd58a",.3,6,5.4,9.4,.4),n.box("#9c8a6c",3,2.6,2.2,5.4,10.6,.2),n.cone("#7e6b50",3.2,1.3,4,5.4,12.4,.2,Math.PI/4)}else if(o==="windTurbine"){let a="#eef0f2";n.cyl("#d7dbde",.38,.62,18,6,0,9,0),n.box("#d9dee6",1.8,.7,.8,0,18.2,.2);for(let l=0;l<3;l+=1){let c=l*Math.PI*2/3;n.box(a,.55,7.4,.16,Math.sin(c)*3.4,18.2+Math.cos(c)*3.4,.85,0,0,-c)}n.glowSphere("#ff3b30",.28,6,0,18.2,1),n.box("#b9c0c6",2,.3,2,0,.15,0)}else if(o==="driveInScreen")n.box("#5d4a3a",1.1,13,1.1,-4.4,6.5,0),n.box("#5d4a3a",1.1,13,1.1,4.4,6.5,0),n.box("#33302e",11.2,7.6,.7,0,9.2,0),n.glowBox("#bfe8ff",9.8,6,.16,0,9.2,.44),n.glowBox("#ffd37a",8.6,.5,.2,0,11,.54),n.glowBox("#4ad7ff",6.8,.4,.2,0,9.5,.54),n.glowBox("#ff8b5a",7.4,.4,.2,0,8,.54),n.box("#4a3b2e",2.2,2,1.6,-6.2,1,1.4),n.glowBox("#ffe2a6",1.4,.55,.12,-6.2,1.55,2.26);else if(o==="rockSpire")n.cyl("#8f4a2c",2.6,3.8,3.4,7,0,1.7,0),n.cyl("#b56238",1.9,2.7,4.4,6,.3,5.5,0),n.cyl("#c97845",1.2,1.9,4.2,6,-.2,9.7,0),n.cone("#d68a52",1.25,2.6,6,-.2,13.1,0),n.cyl("#7a3f27",.8,1.1,3.2,5,2.6,1.6,1.2),n.glowBox("#ffcf7a",.5,.5,.5,-.2,13.8,0);else if(o==="balancedRock")n.cyl("#7a4a34",3.4,4.6,2.2,7,0,1.1,0),n.cyl("#a05a36",1.6,2.4,1.8,7,0,3,0),n.sphere("#c47a48",3.6,7,0,7.2,0,1.15,.85,1),n.sphere("#d89358",1.6,6,-1.4,9.2,.5,1.2,.8,1),n.box("#8f4a2c",1.2,1.6,1.2,3.6,.8,.6,.4),n.glowBox("#ffe0a6",.55,.36,.2,-2.8,2.2,2.5);else if(o==="canyonLodge"){n.box("#8a5b3c",8.4,3.6,5.8,0,1.8,0),n.box("#b07a4e",8.8,.45,6.2,0,3.8,0),n.cone("#5b3a2a",6,2.4,4,0,5,0,Math.PI/4),n.box("#6d452e",2,2.4,.18,-1.6,1.3,2.95);for(let a=0;a<3;a+=1)n.glowBox("#ffd58a",1.1,1.2,.14,.8+a*1.7,2,2.95);n.box("#9c6b48",2.6,5.2,2.6,3.6,2.6,-1.2),n.cone("#6d452e",2.1,1.4,4,3.6,5.8,-1.2,Math.PI/4),n.glowSphere("#ffcf7a",.3,6,0,3.2,3.2),n.box("#7a5538",10.2,.28,1.2,0,.14,3.35)}else if(o==="stoneCrusher")n.box("#66635b",7.2,2.4,5,0,1.2,0),n.box("#7c7870",5,5.2,4.2,0,5,0),n.box("#4f4c46",6.4,1.6,5.4,0,7.8,0,Math.PI/4),n.box("#8a867c",2.4,3,.3,0,3.2,2.25),n.cone("#59564f",1.8,2.6,6,-2.8,4.6,1.4),[-1,1].forEach(a=>{n.cyl("#3d3b37",.9,.9,4.4,8,a*3.8,2.2,.4,0,0,Math.PI/2)}),n.glowBox("#ffd166",3.4,.45,.24,0,7.8,2.2),n.glowSphere("#ff6b3d",.35,6,2.1,9.2,0);else if(o==="excavator")n.box("#3e3c37",3,1.7,6.2,-1,.95,0),n.box("#6b6860",2.6,2.2,3,-.8,2.8,-.6),n.box("#e0a83c",3,2,3.2,-.8,3,.6),n.box("#2c2b28",1.8,1.6,.2,-.8,3.2,2.25),n.box("#e0a83c",.8,7,.8,.8,6,1.8,0,0,-.55),n.box("#e0a83c",.7,5.2,.7,3.4,8.6,3.2,0,0,.9),n.box("#4f4c46",2.2,1.8,2.4,5.6,7.4,3.8),n.cone("#77736a",.5,1.2,4,6,6.3,4.2,Math.PI/4),n.glowBox("#ffe2a6",.3,.5,.3,-.8,4.2,-2.2),n.glowSphere("#ffb703",.3,6,-.8,4.5,.2);else if(o==="mineHeadframe"){let a="#7a5a3c";[-1,1].forEach(l=>{n.box(a,.45,12,.45,l*2.2,6,0,0,0,l*.24),n.box(a,.45,12,.45,l*1,6,0,0,0,-l*.24)}),n.box("#4f4c46",4.6,.5,.5,0,10.6,0),n.box("#5d5a52",4.4,.5,.5,0,6.4,0),n.cyl("#8a867c",2.1,2.1,.45,10,0,12,0,Math.PI/2),n.cyl("#3d3b37",1.5,1.5,.5,8,0,12,0,Math.PI/2),n.box("#3d3b37",.2,6.6,.2,0,9,1.9),n.box("#3d3b37",.2,6.6,.2,0,9,-1.9),n.box("#8a5b3c",3.6,2.4,3.2,0,1.2,0),n.glowSphere("#ffcf7a",.32,6,2,11.8,.6),n.glowSphere("#ff6b3d",.28,6,-2,11.8,.6)}else n.box(r,3,10,3,0,5,0),n.glowBox("#f4f8ff",4,1,4,0,11,0);return n.build()}function Hy(i,e){let t=Xs(),n=Rc(i),s=e.accent||"#ffb703",r="#2b333d",o="#f4f7fb",a="#0a0f17";[-1,1].forEach(l=>{let c=l*n.postSpan;t.box(r,n.postWidth,n.postHeight,n.postWidth,c,n.postHeight/2,0),t.box(s,n.plinthWidth,n.plinthHeight,n.plinthWidth,c,n.plinthHeight/2,0);for(let h=0;h<n.postTileCount;h+=1)t.box(h%2===0?o:a,n.postTileWidth,n.postTileHeight,n.checkerDepth,c,n.postTileY+h*n.postTileStep,n.postFrontZ);t.glowBox(s,n.postStripWidth,n.postStripHeight,n.checkerDepth,c,n.postStripY,n.postFrontZ)}),t.box(r,n.beamWidth,n.beamHeight,n.beamDepth,0,n.beamY,0);for(let l=0;l<n.checkerRows;l+=1){let c=n.beamY+(l===0?n.checkerRowOffset:-n.checkerRowOffset);for(let h=0;h<n.checkerCount;h+=1){let u=-n.checkerWidth/2+(h+.5)*n.checkerBlockWidth,f=(h+l)%2===0;t.box(f?o:a,n.checkerBlockWidth,n.checkerRowHeight,n.checkerDepth,u,c,n.checkerFaceZ)}}return t.glowBox(s,n.stripWidth,n.stripHeight,n.beamDepth,0,n.stripY,0),t.box("#070b11",n.panelWidth,n.panelHeight,n.panelDepth,0,n.panelY,n.panelZ),t.glowBox(s,n.panelWidth,n.panelTrim,n.panelTrimDepth,0,n.trimTopY,n.panelTrimZ),t.glowBox(s,n.panelWidth,n.panelTrim,n.panelTrimDepth,0,n.trimBottomY,n.panelTrimZ),t.build(!0)}function Gy(i){let e=new Bt(i.width,1.6);e.rotateX(-Math.PI/2);let t=new We(e,Oy());return t.position.set(i.finish.x,.046,i.finish.z),t.rotation.y=i.finish.heading,t}function Vy(i,e){let t=Xs(),n="#28313a",s=e.accent||"#ffb703",r=e.roadLine||"#f4f7fb";t.box(n,4.4,.6,14,0,.3,0);for(let o=0;o<4;o+=1)t.box(o%2===0?n:"#323d48",1,.55+o*.42,13.2,-1.6+o*1.05,.75+o*.21,0);for(let o=0;o<3;o+=1)for(let a=0;a<14;a+=1)t.box(a%3===0?s:r,.35,.28,.5,-1.2+o*1.05,1.35+o*.42,-6+a*.92);return[-1,1].forEach(o=>{t.box("#1e252c",.38,4.6,.38,-1.9,2.3,o*6.4),t.box("#1e252c",.38,5.2,.38,2,2.6,o*6.4)}),t.box("#1b2229",5.2,.35,14.8,.1,5.3,0,0,0,-.1),t.glowBox(e.accent||"#ffb703",.24,.2,12.5,-2.2,4.35,0),t.build(!0)}function Wy(i,e,t,n){let s=Xs(),r=e.accent||"#ffb703";[-1,1].forEach(l=>{s.box("#2b333d",.45,6,.45,l*3.6,3,0)}),s.box("#10161f",8.8,3.3,.35,0,6.2,0),s.glowBox(r,8.5,.18,.42,0,4.6,.02),s.glowBox(r,8.5,.18,.42,0,7.8,.02);let o=s.build(!0),a=zy(t,8,2.5,n);return a.position.set(0,6.2,.22),a.rotation.y=Math.PI,o.add(a),o}function Xy(){let i=new Map,e=[];function t(o,a){let l=a+"|"+o.uuid,c=i.get(l);return c||(c={material:o,category:a,pos:[],nor:[],uv:[],col:[],vertices:0,chunks:[]},i.set(l,c),e.push(c)),c}function n(o,a,l,c,h){let u=t(o,a),f=c.index?c.toNonIndexed():c.clone();f.applyMatrix4(h);let d=f.attributes.position.array,g=f.attributes.normal?f.attributes.normal.array:new Float32Array(d.length),x=f.attributes.uv?f.attributes.uv.array:new Float32Array(d.length/3*2),p=f.attributes.color?f.attributes.color.array:null,m=d.length/3;u.pos.push(d),u.nor.push(g),u.uv.push(x),u.col.push(p),u.chunks.push({index:l,start:u.vertices,count:m}),u.vertices+=m,f.dispose()}function s(o,a,l){o.updateMatrixWorld(!0),o.traverse(function(c){if(!c.isMesh)return;let h=Array.isArray(c.material)?c.material:[c.material];for(let u=0;u<h.length;u+=1)n(h[u],a,l,c.geometry,c.matrixWorld)}),o.traverse(function(c){c.isMesh&&c.geometry&&c.geometry.dispose()})}function r(o){for(let a=0;a<e.length;a+=1){let l=e[a],c=new Float32Array(l.vertices*3),h=new Float32Array(l.vertices*3),u=new Float32Array(l.vertices*2),f=new Float32Array(l.vertices*3);f.fill(1);let d=0;for(let p=0;p<l.pos.length;p+=1)c.set(l.pos[p],d*3),h.set(l.nor[p],d*3),u.set(l.uv[p],d*2),l.col[p]&&f.set(l.col[p],d*3),d+=l.pos[p].length/3;let g=new gt;g.setAttribute("position",new nt(c,3)),g.setAttribute("normal",new nt(h,3)),g.setAttribute("uv",new nt(u,2)),g.setAttribute("color",new nt(f,3)),g.computeBoundingSphere();let x=new We(g,l.material);x.userData.cutChunks=l.chunks,o.add(x),l.mesh=x}return e}return{addGroup:s,build:r}}function Or(i,e,t){let n=0;for(let s=0;s<e.length;s+=1){let r=e[s];(t===1/0||r.index<t)&&(n+=r.count)}i.geometry.setDrawRange(0,n),i.visible=n>0}function Yy(i,e){let t=new Dt,n=[],s=[],r=[e.accent||"#ffb703",e.roadLine||"#f4f7fb","#38d6ff","#ff5a7a","#ffd166","#8bd17c","#c9a7ff"].map(q=>new Xe(q));function o(q,G,ne){let K=Math.cos(q.ry),z=Math.sin(q.ry);return{x:q.x+G*K+ne*z,z:q.z-G*z+ne*K}}Cc(i).forEach(function(q,G){for(let ne=0;ne<3;ne+=1)for(let K=0;K<14;K+=1){if((K+ne+G)%2===0)continue;let z=o(q,-1.2+ne*1.05,-6+K*.92);n.push({x:z.x,y:1.49+ne*.42,z:z.z,phase:(K*.7+ne*1.3+G)%6.28})}[-1,1].forEach(function(ne,K){let z=o(q,2.25,ne*6.1);s.push({x:z.x,y:2.35,z:z.z,ry:q.ry,phase:(G+K)*1.7})})}),[.18,.38,.58,.78].forEach(function(q,G){let ne=G%2===0?1:-1,K=ga(i,q,ne,4.6);for(let ae=0;ae<5;ae+=1){let _e=o(K,-1.2+ae*.6,ae%2*.7);n.push({x:_e.x,y:.02,z:_e.z,phase:(ae*1.1+G)%6.28})}let z=o(K,1.9,.2);s.push({x:z.x,y:2.35,z:z.z,ry:K.ry,phase:G*1.9})});let a=new Ye(.26,.5,.26).toNonIndexed(),l=new Ye(.16,.16,.16).toNonIndexed();l.translate(0,.33,0);let c=a.attributes.position.array,h=l.attributes.position.array,u=a.attributes.normal.array,f=l.attributes.normal.array,d=new Float32Array(c.length+h.length),g=new Float32Array(u.length+f.length);d.set(c,0),d.set(h,c.length),g.set(u,0),g.set(f,u.length);let x=new gt;x.setAttribute("position",new nt(d,3)),x.setAttribute("normal",new nt(g,3)),x.computeBoundingSphere(),a.dispose(),l.dispose();let p=new ye({color:16777215,roughness:.9}),m=new vn(x,p,n.length),M=new Tt;for(let q=0;q<n.length;q+=1){let G=n[q];M.position.set(G.x,G.y+.25,G.z),M.rotation.set(0,0,0),M.updateMatrix(),m.setMatrixAt(q,M.matrix),m.setColorAt(q,r[q%r.length])}m.instanceMatrix.needsUpdate=!0,m.instanceColor&&(m.instanceColor.needsUpdate=!0),m.computeBoundingSphere(),m.userData.lux=!0,t.add(m);let y=new Bt(.9,.55),_=new pt({color:16777215,side:zt,toneMapped:!1}),A=new vn(y,_,s.length);for(let q=0;q<s.length;q+=1){let G=s[q];M.position.set(G.x,G.y,G.z),M.rotation.set(0,G.ry,0),M.updateMatrix(),A.setMatrixAt(q,M.matrix),A.setColorAt(q,r[(q+2)%r.length])}A.instanceMatrix.needsUpdate=!0,A.instanceColor&&(A.instanceColor.needsUpdate=!0),A.computeBoundingSphere(),A.userData.lux=!0,t.add(A);let S=Rc(i),T=new Ye(S.lightSize,S.lightSize,S.lightDepth),D=new pt({color:16777215,toneMapped:!1}),v=new vn(T,D,S.lightCount),b=i.finish,R=Math.cos(b.heading),I=-Math.sin(b.heading),Y=Math.sin(b.heading),L=Math.cos(b.heading);for(let q=0;q<S.lightCount;q+=1){let G=S.lightOffsets[q];M.position.set(b.x+R*G+Y*S.lightZ,S.lightY,b.z+I*G+L*S.lightZ),M.rotation.set(0,b.heading,0),M.updateMatrix(),v.setMatrixAt(q,M.matrix),v.setColorAt(q,new Xe("#3a1111"))}v.instanceMatrix.needsUpdate=!0,v.instanceColor&&(v.instanceColor.needsUpdate=!0),v.computeBoundingSphere(),t.add(v);let N=new Xe("#ff2f3f"),H=new Xe("#4dff88"),Z=new Xe("#3a1111"),X=new Tt;function J(q,G){for(let z=0;z<n.length;z+=1){let ae=n[z],_e=Math.sin(q*2.2+ae.phase)*.035;M.position.set(ae.x,ae.y+.25+_e,ae.z),M.rotation.set(0,0,0),M.updateMatrix(),m.setMatrixAt(z,M.matrix)}m.instanceMatrix.needsUpdate=!0;for(let z=0;z<s.length;z+=1){let ae=s[z];X.position.set(ae.x,ae.y,ae.z),X.rotation.set(0,ae.ry+Math.sin(q*1.7+ae.phase)*.12,Math.sin(q*3.1+ae.phase)*.18),X.updateMatrix(),A.setMatrixAt(z,X.matrix)}A.instanceMatrix.needsUpdate=!0;let ne=S.lightCount,K;if(G)K=Ic(ne,G.lit,G.green);else{let z=q%5,ae=z<3?Math.min(ne,Math.floor(z/.6)):ne;K=Ic(ne,ae,ae===ne)}for(let z=0;z<ne;z+=1)v.setColorAt(z,K[z]==="green"?H:K[z]==="red"?N:Z);v.instanceColor&&(v.instanceColor.needsUpdate=!0)}return{group:t,animate:J}}function qy(i,e){let t=Xs(),n=e.chevron[0],s=e.chevron[1];t.box("#1b222b",.26,2.3,.26,0,1.15,0),t.box("#141a22",2.9,1.6,.16,0,2.4,0),t.glowBox(n,2.98,.1,.2,0,3.16,0),t.glowBox(n,2.98,.1,.2,0,1.64,0);let r=i.arrow>=0?1:-1;for(let o=0;o<3;o+=1){let a=(-.82+o*.72)*r;t.glowBox(s,.9,.2,.1,a,2.4+.22,-.12,0,0,-r*Math.PI/4),t.glowBox(s,.9,.2,.1,a,2.4-.22,-.12,0,0,r*Math.PI/4)}return t.build()}function Zy(i,e,t){let n=t%2?1:-1;e==="street"?(i.box("#2f4a3c",.7,1,.7,1,.5,.5),i.box("#b23a2e",.3,.8,.3,-.8,.4,-.6),i.glowBox("#ffd166",.4,.2,.4,-.8,.9,-.6),i.box("#3c4654",.5,.7,1.1,.5,.35,-1)):e==="beach"?(i.cyl("#e8e0cc",.06,.08,2.3,6,.6,1.15,.4),i.cone("#e4573d",1.4,.7,8,.6,2.3,.4),i.glowBox("#f7e7c4",.25,.06,1.5,.6,2.62,.4),i.box("#3aa7b8",1.3,.12,2,-.8,.06,.2,.25),i.box("#d8cfb8",.6,.5,.5,-.5,.25,-1.1)):e==="trail"?([-.6,0,.6].forEach((s,r)=>{i.cyl("#6b4a30",.32,.32,2.4,7,.4,.34+(r===1?.6:0),s,0,Math.PI/2,0)}),i.box("#3f4a52",.16,1.8,.16,-1,.9,.8),i.glowBox("#f2b705",.2,.3,.5,-1,1.65,.8),i.box("#e8e4d8",.2,1.2,.2,-.9,.6,-.9)):e==="yard"?(i.cyl("#b83b2f",.4,.4,1,8,.9,.5,.6),i.cyl("#1f6f8b",.4,.4,1,8,.9,.5,-.3),i.cyl("#d98c1f",.4,.4,1,8,.9,1.5,.15),i.box("#8a6a44",1.5,.16,1.7,-.6,.08,.2),i.box("#8a6a44",1.3,.16,1.5,-.6,.28,.2),i.cone("#ff8a2a",.3,.7,6,-.9,.35,-1)):e==="highway"?(i.cyl("#3f7a4a",.28,.34,2.4,7,.7,1.2,.3),i.cyl("#3f7a4a",.18,.2,1.1,6,.1,1.5,.3,0,Math.PI/2,0),i.cyl("#3f7a4a",.18,.2,.9,6,1.3,1.1,.3,0,Math.PI/2,0),i.box("#4a3a2a",.14,1.9,.14,-.9,.95,-.7),i.glowBox("#f2d3a0",.55,.55,.08,-.9,1.9,-.7,0,0,Math.PI/4),i.torus("#23262b",.5,.2,6,10,Math.PI*2,-.4,.25,1,Math.PI/2,0,0)):e==="quay"?([-1,1].forEach(s=>{i.cyl("#2a3038",.28,.34,.8,8,.8,.4,s*1.1),i.cyl("#2a3038",.14,.14,.2,6,.8,.86,s*1.1)}),i.box("#2b7a94",.9,.5,.7,-.7,.25,.2),i.box("#3a95b0",.8,.5,.6,-.7,.75,.25,.2),i.glowBox("#4ad7ff",.3,.16,.3,-.2,1.1,-1)):e==="alpine"?([-.7,.7].forEach(s=>{i.box("#3a4a52",.12,2.2,.12,.6,1.1,s),i.glowBox("#e74c3c",.16,.36,.16,.6,2.1,s)}),i.sphere("#f4fbff",.55,7,-.6,.4,.2,1.2,.8,1.1),i.sphere("#dfeef8",.36,6,-.7,.95,.3,1.1,.8,1),i.box("#8a3b2a",.7,.25,1.6,-.5,.14,-.9)):e==="motorway"?(i.box("#d9a514",.8,1.7,.6,.9,.85,.4),i.glowBox("#ffe08a",.5,.6,.1,.9,1.2,.05),i.box("#3a4450",.16,1.1,.16,-.8,.55,-.7),i.glowBox("#ff2e88",.22,.28,.2,-.8,1.18,-.7),i.cyl("#ff8a2a",.4,.4,.9,8,-.4,.45,.9),i.glowBox("#f4f7fb",.82,.2,.82,-.4,.56,.9)):e==="market"?(i.cyl("#7a5230",.42,.46,1,8,.8,.5,.6),i.cyl("#5a3c22",.46,.42,.12,8,.8,.55,.6),i.box("#8c6f5a",1.2,.5,1.6,-.8,.25,.3),i.sphere("#d9532f",.22,6,-.5,.68,.1,1,1,1),i.sphere("#f2b705",.2,6,-.9,.68,.4),i.sphere("#3f8f5a",.24,6,-.6,.68,.75),i.box("#2a2f36",.18,1.8,.18,-.2,.9,-1),i.glowBox("#ffe0a6",.34,.34,.34,-.2,1.9,-1)):e==="farm"?(i.cyl("#d9b45a",.7,.7,1.2,10,.8,.7,.2,0,Math.PI/2,0),i.box("#7a5a3a",.16,1.1,.16,-1,.55,.9),i.box("#7a5a3a",.16,1.1,.16,-1,.55,-.2),i.box("#8a6844",.12,.16,1.4,-1,.78,.35),i.box("#8a6844",.12,.16,1.4,-1,.5,.35),i.cyl("#b8bcc2",.26,.3,.7,8,-.2,.35,-1)):e==="switchback"?(i.sphere("#9a5530",.6,7,.8,.45,.5,1.2,.8,1.1),i.sphere("#b76a3e",.42,6,.7,1,.4),i.sphere("#7f4328",.3,6,.85,1.4,.5),i.box("#6a4226",.18,1.6,.18,-.8,.8,-.6),i.glowBox("#f2d3a0",.6,.6,.1,-.8,1.65,-.6,0,0,Math.PI/4),i.box("#7f4328",1.2,.7,1.4,-.4,.35,.9,.3)):e==="pit"?(i.sphere("#7d7a70",.7,6,.9,.5,.4,1.2,.8,1.1),i.sphere("#96928a",.5,6,.6,.95,.2),i.sphere("#615f58",.4,6,1,.35,.9),i.cyl("#e0a83c",.42,.42,.95,8,-.8,.48,-.5),i.glowBox("#f1efe6",.84,.2,.84,-.8,.58,-.5),i.box("#4a4a4a",.16,1.7,.16,-.4,.85,-1),i.glowBox("#e8c547",.66,.66,.1,-.4,1.75,-1,0,0,Math.PI/4)):i.box("#3c4654",.8+Math.abs(n)*.2,.8,.8,.6,.4,.2)}function sd(i,e,t){let n=new Dt,s=ky(i,e,t),r=new ye({color:16777215,roughness:.72}),o=Gf(i),a=Ws(o.length),l=o.map((b,R)=>o[a[R]]),c=new vn(new Ye(.36,.14,1.7),r,l.length),h=new Tt,u=Vf(e).map(b=>new Xe(b));for(let b=0;b<l.length;b+=1){let R=l[b];h.position.set(R.x,.075,R.z),h.rotation.set(0,R.ry,0),h.scale.set(1,1,1),h.updateMatrix(),c.setMatrixAt(b,h.matrix),c.setColorAt(b,u[R.color])}c.instanceMatrix.needsUpdate=!0,c.instanceColor&&(c.instanceColor.needsUpdate=!0),c.receiveShadow=!0,c.computeBoundingSphere(),n.add(c);let f=Xy(),d=Gy(i);f.addGroup(d,"line",null);let g=Hy(i,e);g.position.set(i.finish.x,0,i.finish.z),g.rotation.y=i.finish.heading,f.addGroup(g,"gate",null),Xf(i).forEach(function(b,R){let I=Wy(b,e,s.tex,s.mat);I.position.set(b.x,0,b.z),I.rotation.y=b.ry,f.addGroup(I,"sign",R)}),Cc(i).forEach(function(b,R){let I=Vy(b,e);I.position.set(b.x,0,b.z),I.rotation.y=b.ry,f.addGroup(I,"stand",R)}),Hf(i).forEach(function(b,R){let I=By(b,i,e);I.position.set(b.x,0,b.z),I.rotation.y=b.ry,b.scale&&b.scale!==1&&I.scale.setScalar(b.scale),f.addGroup(I,"landmark",R)});let x=kr(e),p=Yf(i);p.forEach(function(b,R){let I=qy(b,x);I.position.set(b.x,0,b.z),I.rotation.y=b.ry,f.addGroup(I,"chevron",R)});let m=10;qf(i,m,5.6,.5).forEach(function(b,R){let I=Xs();Zy(I,x.roadside,R);let Y=I.build();Y.position.set(b.x,0,b.z),Y.rotation.y=b.ry+(R%3-1)*.08,f.addGroup(Y,"roadside",R)});let M=Yy(i,e);n.add(M.group),n.userData.animate=M.animate;let y=f.build(n),_=y.filter(function(b){return b.category==="landmark"}),A=y.filter(function(b){return b.category==="sign"}),S=y.filter(function(b){return b.category==="stand"}),T=y.filter(function(b){return b.category==="chevron"}),D=y.filter(function(b){return b.category==="roadside"});function v(b){for(let Y=0;Y<_.length;Y+=1){let L=_[Y];Or(L.mesh,L.chunks,b.landmarkCount)}for(let Y=0;Y<A.length;Y+=1){let L=A[Y];Or(L.mesh,L.chunks,b.signCount)}for(let Y=0;Y<S.length;Y+=1){let L=S[Y];Or(L.mesh,L.chunks,b.standCount)}let R=Math.max(1,Math.round(p.length*b.keep));for(let Y=0;Y<T.length;Y+=1){let L=T[Y];Or(L.mesh,L.chunks,R)}let I=Math.max(1,Math.round(m*b.keep));for(let Y=0;Y<D.length;Y+=1){let L=D[Y];Or(L.mesh,L.chunks,I)}c.count=Math.max(0,Math.min(l.length,Math.ceil(l.length*b.kerbKeep))),M.group.visible=b.standCount>0}return{group:n,kerbMesh:c,landmarks:_.map(function(b){return b.mesh}),signs:A.map(function(b){return b.mesh}),stands:S.map(function(b){return b.mesh}),applyProfile:v}}function zr(i,e,t){let n=t/2,s=i-e;if(s>=-n&&s<=n)return i;let r=Math.floor((s+n)/t);return i-r*t}function rd(i,e,t,n){let s=Number.isFinite(n)?Math.max(0,Math.min(1,n)):1,r=Ur(e,s),o=i==="rain"&&t>0&&s>=.75?Ur(t,s):0,a=i==="rain"?0:r,l=i==="rain"?(r+o)*2:r;return{streaks:r,splashes:o,points:a,drawn:l}}function od(i,e,t,n){let s=n??6,r=Math.max(0,i)+Math.max(0,e)*Math.max(0,t),o=Math.min(s,Math.floor(r));return{n:o,carry:Math.min(s,r-o)}}var ad=900,Ky=Math.PI*2;function Ei(i,e){let t=document.createElement("canvas");return t.width=i,t.height=e,t}var Ys={},ld=null,ba=null,_a=null;function Oc(i){return i&&(i.userData=i.userData||{},i.userData.shared=!0),i}function Zs(i,e,t){if(i!==ld){for(let n of Object.keys(Ys)){let s=Ys[n];s&&typeof s.dispose=="function"&&s.dispose(),delete Ys[n]}ld=i}return Ys[e]||(Ys[e]=Oc(t())),Ys[e]}function qs(i,e){let t=String(i||"#ffffff").replace("#",""),n=t.length===3?t.split("").map(r=>r+r).join(""):t,s=parseInt(n,16);return Number.isFinite(s)?"rgba("+(s>>16&255)+","+(s>>8&255)+","+(s&255)+","+e+")":"rgba(255,255,255,"+e+")"}function Nn(i){let e=i>>>0;return function(){return e=e*1664525+1013904223>>>0,e/4294967296}}function Nc(i,e,t,n){if(e.stars)for(let s=0;s<e.stars;s+=1){let r=s*73%97/97*t,o=s*41%53/53*n*.55,a=.35+s*17%10/15;i.fillStyle="rgba(244,247,251,"+a.toFixed(2)+")",i.fillRect(r,o,2,2)}}function Ma(i,e,t,n,s,r){if(!e.sunGlow)return;let o=i.createRadialGradient(s,r,2,s,r,92);o.addColorStop(0,qs(e.sunGlow,.95)),o.addColorStop(.3,qs(e.sunGlow,.5)),o.addColorStop(1,qs(e.sunGlow,0)),i.fillStyle=o,i.fillRect(0,0,t,n)}function Jy(i,e,t){let n=e||ma(i),s=i.mood||i.props||"night",r=t!=null&&t<1,o=r?Object.assign({},n,{stars:Math.round(n.stars*.5)}):n,a=512,l=256,c=Ei(r?256:512,r?128:256),h=c.getContext("2d");r&&h.scale(.5,.5);let u=h.createLinearGradient(0,l,0,0);u.addColorStop(0,i.fog),u.addColorStop(.28,i.sky),u.addColorStop(1,i.skyTop),h.fillStyle=u,h.fillRect(0,0,a,l);let f=h.createLinearGradient(0,l,0,l*.42);if(f.addColorStop(0,qs(n.skyGlow,.85)),f.addColorStop(.3,qs(n.skyGlow,.26)),f.addColorStop(1,qs(n.skyGlow,0)),h.fillStyle=f,h.fillRect(0,l*.42,a,l*.58),s==="night"){Nc(h,o,a,l),h.fillStyle="rgba(220,232,255,0.85)",h.beginPath(),h.arc(392,58,16,0,Math.PI*2),h.fill(),h.fillStyle="rgba(10,14,26,0.55)",h.beginPath(),h.arc(401,52,14,0,Math.PI*2),h.fill();let g=h.createRadialGradient(116,178,6,116,178,158);g.addColorStop(0,"rgba(255,176,112,0.46)"),g.addColorStop(.34,"rgba(255,132,82,0.20)"),g.addColorStop(1,"rgba(255,100,60,0)"),h.fillStyle=g,h.fillRect(0,0,a,l),h.fillStyle="rgba(255,196,142,0.88)",h.beginPath(),h.arc(116,178,19,0,Math.PI*2),h.fill(),h.fillStyle="rgba(255,160,110,0.11)",h.fillRect(0,172,a,46),h.fillStyle="rgba(120,150,230,0.08)",h.fillRect(0,128,a,34)}else if(s==="sunset"||s==="dusk"){Nc(h,o,a,l);let g=s==="sunset"?360:120,x=172,p=h.createRadialGradient(g,x,8,g,x,150);p.addColorStop(0,"rgba(255,235,180,0.85)"),p.addColorStop(.35,"rgba(255,170,90,0.35)"),p.addColorStop(1,"rgba(255,120,60,0)"),h.fillStyle=p,h.fillRect(0,0,512,256),h.fillStyle="rgba(255,240,205,0.95)",h.beginPath(),h.arc(g,x,23,0,Math.PI*2),h.fill(),h.fillStyle="rgba(255,214,160,0.14)",h.fillRect(0,150,a,62),h.fillStyle="rgba(255,255,255,0.09)";for(let m=0;m<6;m+=1)h.fillRect(0,118+m*14,512,5)}else if(s==="rain"){Nc(h,o,a,l);let g=Nn(23);for(let p=0;p<28;p+=1){let m=g()*512,M=20+g()*120,y=60+g()*130;h.fillStyle="rgba(90,120,140,0.16)",h.beginPath(),h.ellipse(m,M,y,14+g()*12,0,0,Math.PI*2),h.fill()}let x=h.createRadialGradient(330,170,8,330,170,128);x.addColorStop(0,"rgba(255,236,208,0.28)"),x.addColorStop(.4,"rgba(255,220,188,0.10)"),x.addColorStop(1,"rgba(255,220,188,0)"),h.fillStyle=x,h.fillRect(0,40,a,150),h.fillStyle="rgba(160,210,235,0.10)",h.fillRect(0,168,512,48)}else if(s==="snow"){let g=Nn(41);for(let x=0;x<24;x+=1){let p=g()*512,m=30+g()*115;h.fillStyle="rgba(255,255,255,0.28)",h.beginPath(),h.ellipse(p,m,50+g()*90,12+g()*10,0,0,Math.PI*2),h.fill()}h.fillStyle="rgba(255,255,255,0.35)",h.fillRect(0,0,512,4),Ma(h,n,a,l,a*.68,l*.7),h.fillStyle="rgba(255,248,232,0.88)",h.beginPath(),h.arc(a*.68,l*.7,19,0,Math.PI*2),h.fill(),h.fillStyle="rgba(255,244,224,0.10)",h.fillRect(0,162,a,36)}else if(s==="morning"){Ma(h,n,a,l,138,176);let g=h.createRadialGradient(138,176,8,138,176,140);g.addColorStop(0,"rgba(255,236,192,0.9)"),g.addColorStop(.32,"rgba(255,190,110,0.36)"),g.addColorStop(1,"rgba(255,150,80,0)"),h.fillStyle=g,h.fillRect(0,0,512,256),h.fillStyle="rgba(255,244,214,0.95)",h.beginPath(),h.arc(138,176,24,0,Math.PI*2),h.fill();let x=Nn(67);for(let p=0;p<9;p+=1){let m=x()*512,M=36+x()*92;h.fillStyle="rgba(255,246,226,0.24)",h.beginPath(),h.ellipse(m,M,52+x()*74,7+x()*7,0,0,Math.PI*2),h.fill()}h.fillStyle="rgba(255,225,180,0.10)",h.fillRect(0,150,512,42)}else if(s==="dawn"){Ma(h,n,a,l,380,178);let g=h.createRadialGradient(380,178,8,380,178,156);g.addColorStop(0,"rgba(255,232,206,0.92)"),g.addColorStop(.32,"rgba(255,166,140,0.38)"),g.addColorStop(1,"rgba(255,120,130,0)"),h.fillStyle=g,h.fillRect(0,0,512,256),h.fillStyle="rgba(255,240,220,0.96)",h.beginPath(),h.arc(380,178,26,0,Math.PI*2),h.fill(),h.fillStyle="rgba(255,190,180,0.12)";for(let p=0;p<7;p+=1)h.fillRect(0,128+p*16,512,5);let x=Nn(71);for(let p=0;p<12;p+=1){let m=x()*512,M=34+x()*78;h.fillStyle="rgba(255,228,222,0.22)",h.beginPath(),h.ellipse(m,M,58+x()*86,8+x()*8,0,0,Math.PI*2),h.fill()}}else if(s==="canyon"){Ma(h,n,a,l,388,166);let g=h.createRadialGradient(388,166,8,388,166,160);g.addColorStop(0,"rgba(255,244,206,0.95)"),g.addColorStop(.32,"rgba(255,188,110,0.4)"),g.addColorStop(1,"rgba(255,140,80,0)"),h.fillStyle=g,h.fillRect(0,0,a,l),h.fillStyle="rgba(255,246,218,0.96)",h.beginPath(),h.arc(388,166,23,0,Math.PI*2),h.fill(),h.fillStyle="rgba(255,206,150,0.18)";for(let p=0;p<6;p+=1)h.fillRect(0,138+p*13,512,4+p%2);let x=Nn(83);for(let p=0;p<7;p+=1){let m=x()*512,M=44+x()*62;h.fillStyle="rgba(255,226,198,0.26)",h.beginPath(),h.ellipse(m,M,34+x()*48,5+x()*5,0,0,Math.PI*2),h.fill()}}else if(s==="quarry"){let g=Nn(97);for(let p=0;p<30;p+=1){let m=g()*512,M=22+g()*108;h.fillStyle="rgba(210,212,206,0.2)",h.beginPath(),h.ellipse(m,M,62+g()*120,15+g()*14,0,0,Math.PI*2),h.fill()}let x=h.createRadialGradient(150,180,6,150,180,150);x.addColorStop(0,"rgba(248,246,232,0.5)"),x.addColorStop(.4,"rgba(220,222,212,0.16)"),x.addColorStop(1,"rgba(200,204,196,0)"),h.fillStyle=x,h.fillRect(0,0,512,256),h.fillStyle="rgba(244,242,228,0.7)",h.beginPath(),h.arc(150,180,16,0,Math.PI*2),h.fill(),h.fillStyle="rgba(160,164,156,0.16)",h.fillRect(0,172,512,52)}else{let p=h.createRadialGradient(356,176,6,356,176,146);p.addColorStop(0,"rgba(255,244,214,0.75)"),p.addColorStop(.34,"rgba(255,216,164,0.28)"),p.addColorStop(1,"rgba(255,200,140,0)"),h.fillStyle=p,h.fillRect(0,0,a,l),h.fillStyle="rgba(255,247,228,0.92)",h.beginPath(),h.arc(356,176,20,0,Math.PI*2),h.fill(),h.fillStyle="rgba(255,236,204,0.11)",h.fillRect(0,156,a,46);let m=Nn(59);for(let M=0;M<12;M+=1){let y=m()*512,_=40+m()*90;h.fillStyle="rgba(255,255,255,0.22)",h.beginPath(),h.ellipse(y,_,46+m()*70,7+m()*6,0,0,Math.PI*2),h.fill()}}$y(h,kr(i).horizon,a,l);let d=new Vt(c);return d.colorSpace=ut,d}function $y(i,e,t,n){let s=Nn(e.length*37+11|0),r=n*.9,o="rgba(12,18,30,0.72)",a="rgba(22,32,48,0.58)";if(i.save(),e==="skyline"){let l=-10;for(;l<t+10;){let c=16+s()*28,h=30+s()*78;i.fillStyle=l%3===0?o:a,i.fillRect(l,r-h,c,h+30),s()>.35&&i.fillRect(l+c*.4,r-h-12,3,12);for(let u=r-h+8;u<r-4;u+=11)for(let f=l+4;f<l+c-4;f+=8)s()>.42&&(i.fillStyle=s()>.5?"rgba(255,214,140,0.8)":"rgba(120,200,255,0.6)",i.fillRect(f,u,3,4));l+=c+2+s()*8}}else if(e==="islands")for(let l=0;l<4;l+=1){let c=l*150+40+s()*30,h=70+s()*70,u=22+s()*12;i.fillStyle="rgba(24,62,70,0.62)",i.beginPath(),i.ellipse(c,r+6,h,u,0,Math.PI,Math.PI*2),i.fill(),i.fillStyle="rgba(30,86,84,0.56)",i.beginPath(),i.ellipse(c+h*.35,r+8,h*.45,u*.7,0,Math.PI,Math.PI*2),i.fill(),i.fillStyle="rgba(10,34,40,0.8)",i.fillRect(c-2,r-u-12,3,18),i.beginPath(),i.ellipse(c+14,r-u-10,16,5,-.4,0,Math.PI*2),i.fill()}else if(e==="peaks"||e==="snowpeaks"){let l=e==="snowpeaks";for(let c=0;c<2;c+=1){i.fillStyle=c===0?"rgba(44,72,96,0.5)":l?"rgba(92,124,150,0.85)":"rgba(28,52,68,0.72)",i.beginPath(),i.moveTo(-20,r+20);let h=-20;for(;h<t+40;){let u=46+s()*70,f=(c===0?48:74)+s()*55;i.lineTo(h+u*.5,r-f),i.lineTo(h+u,r+6),h+=u*(.62+s()*.2)}if(i.lineTo(t+40,r+20),i.closePath(),i.fill(),c===1){i.fillStyle=l?"rgba(235,248,255,0.85)":"rgba(210,228,240,0.38)";for(let u=0;u<5;u+=1){let f=30+u*104+s()*30,d=26+s()*20;i.beginPath(),i.moveTo(f,r-84),i.lineTo(f-d*.6,r-84+d),i.lineTo(f+d*.6,r-84+d),i.closePath(),i.fill()}}}}else if(e==="cranes"){for(let l=0;l<5;l+=1){let c=30+l*108+s()*20,h=58+s()*28;i.strokeStyle="rgba(20,18,26,0.78)",i.lineWidth=4,i.beginPath(),i.moveTo(c,r+12),i.lineTo(c,r-h),i.lineTo(c+46,r-h),i.stroke(),i.lineWidth=2,i.beginPath(),i.moveTo(c,r-h+14),i.lineTo(c+30,r-h),i.stroke(),i.fillStyle="rgba(255,176,80,0.9)",i.fillRect(c+12,r-h+2,4,4)}for(let l=0;l<9;l+=1){let c=30+s()*44;i.fillStyle=l%2?"rgba(22,22,34,0.72)":"rgba(44,32,38,0.62)",i.fillRect(l*58-10,r-12-s()*14,c,28)}}else if(e==="mesas")for(let l=0;l<4;l+=1){let c=-30+l*148+s()*30,h=96+s()*60,u=42+s()*34;i.fillStyle="rgba(126,62,42,0.62)",i.beginPath(),i.moveTo(c,r+14),i.lineTo(c+14,r-u),i.lineTo(c+h-18,r-u),i.lineTo(c+h,r+14),i.closePath(),i.fill(),i.fillStyle="rgba(186,104,64,0.42)",i.fillRect(c+18,r-u+10,h-40,5),i.fillRect(c+12,r-u+24,h-28,4)}else if(e==="harbor"){i.fillStyle="rgba(16,34,48,0.76)",i.fillRect(0,r-8,t,40);for(let l=0;l<9;l+=1){let c=32+s()*46,h=16+s()*22,u=l*58+s()*14-10;i.fillStyle=l%2?"rgba(18,40,56,0.8)":"rgba(28,52,68,0.72)",i.fillRect(u,r-h,c,h+12);for(let f=0;f<3;f+=1)s()>.4&&(i.fillStyle="rgba(255,206,130,0.85)",i.fillRect(u+5+f*9,r-h+6,4,5))}i.fillStyle="rgba(74,215,255,0.7)";for(let l=0;l<6;l+=1)i.fillRect(50+l*86,r-14,5,5)}else if(e==="ring"){i.strokeStyle="rgba(18,20,36,0.72)",i.lineWidth=10,i.beginPath(),i.arc(t*.5,r+40,210,Math.PI*1.08,Math.PI*1.92),i.stroke(),i.strokeStyle="rgba(255,46,136,0.75)",i.lineWidth=2,i.beginPath(),i.arc(t*.5,r+40,216,Math.PI*1.08,Math.PI*1.92),i.stroke();for(let l=0;l<11;l+=1){let c=Math.PI+l/10*Math.PI,h=t*.5+Math.cos(c)*210,u=r+40+Math.sin(c)*210;u<r+6&&(i.fillStyle=l%2?"rgba(255,214,120,0.9)":"rgba(150,210,255,0.85)",i.fillRect(h-2,u-8,4,4))}for(let l=0;l<6;l+=1){let c=30+s()*44;i.fillStyle="rgba(16,18,34,0.78)",i.fillRect(l*96-10,r-c,44,c+20),i.fillStyle="rgba(255,60,150,0.5)",i.fillRect(l*96+30,r-c+10,3,c-12)}}else if(e==="rooftops")for(let l=0;l<10;l+=1){let c=l*56-18+s()*10,h=40+s()*22,u=34+s()*30;i.fillStyle=l%2?"rgba(88,48,36,0.68)":"rgba(66,38,32,0.72)",i.fillRect(c,r-u,h,u+20),i.beginPath(),i.moveTo(c-4,r-u),i.lineTo(c+h*.5,r-u-20),i.lineTo(c+h+4,r-u),i.closePath(),i.fill(),i.fillRect(c+h*.7,r-u-26,7,16);for(let f=0;f<2;f+=1)s()>.3&&(i.fillStyle="rgba(255,224,150,0.85)",i.fillRect(c+8+f*16,r-u+10,6,8))}else if(e==="hills"){for(let l=0;l<2;l+=1){i.fillStyle=l===0?"rgba(52,92,82,0.5)":"rgba(38,78,66,0.72)",i.beginPath(),i.moveTo(-10,r+20);for(let c=-10;c<=t+20;c+=36){let h=r-(l===0?34:22)-Math.sin(c*.018+l)*20-Math.cos(c*.007)*12;i.lineTo(c,h)}i.lineTo(t+20,r+20),i.closePath(),i.fill()}i.strokeStyle="rgba(244,240,224,0.75)",i.lineWidth=2;for(let l=0;l<5;l+=1){let c=40+l*104,h=r-44-l%2*14;i.beginPath(),i.moveTo(c,h),i.lineTo(c,h-22),i.moveTo(c,h-22),i.lineTo(c-10,h-40),i.moveTo(c,h-22),i.lineTo(c+11,h-39),i.moveTo(c,h-22),i.lineTo(c-2,h-45),i.stroke()}}else if(e==="canyon")for(let l=0;l<5;l+=1){let c=-20+l*118+s()*26,h=74+s()*44,u=64+s()*44;i.fillStyle="rgba(124,54,30,0.66)",i.beginPath(),i.moveTo(c,r+16),i.lineTo(c+10,r-u),i.lineTo(c+h*.42,r-u-12),i.lineTo(c+h*.6,r-u+6),i.lineTo(c+h,r+16),i.closePath(),i.fill(),i.fillStyle="rgba(214,128,72,0.42)";for(let f=0;f<4;f+=1)i.fillRect(c+12,r-u+16+f*14,h-26,4)}else if(e==="terraces"){for(let l=0;l<4;l+=1){let c=r-l*14;i.fillStyle=l%2?"rgba(88,86,78,0.55)":"rgba(112,108,98,0.5)",i.beginPath(),i.moveTo(-10,r+20),i.lineTo(-10,c-8);for(let h=0;h<=t;h+=64)i.lineTo(h,c-8-(h/64+l)%2*10);i.lineTo(t+10,r+20),i.closePath(),i.fill()}i.strokeStyle="rgba(232,226,208,0.5)",i.lineWidth=2;for(let l=0;l<6;l+=1)i.beginPath(),i.moveTo(l*98-10,r-4),i.lineTo(l*98-10,r-46),i.stroke()}else i.fillStyle=a,i.fillRect(0,r-10,t,30);i.restore()}function cd(i,e,t){return Zs(i,t!=null&&t<1?"skyLow":"sky",function(){return Jy(i,e,t)})}function jy(i){let e=Ei(512,512),t=e.getContext("2d");if(t.fillStyle=i.ground,t.fillRect(0,0,512,512),i.props==="coast"){t.strokeStyle="rgba(255,255,255,0.09)",t.lineWidth=2;for(let s=0;s<26;s+=1){let r=s*22+6;t.beginPath();for(let o=0;o<=512;o+=32){let a=r+Math.sin((o+s*37)*.026)*4;o===0?t.moveTo(o,a):t.lineTo(o,a)}t.stroke()}}else if(i.props==="mountain")for(let s=0;s<1800;s+=1){let r=Math.random()*512,o=Math.random()*512;t.fillStyle=Math.random()>.4?"rgba(255,255,255,0.65)":"rgba(120,145,165,0.22)",t.fillRect(r,o,2+Math.random()*4,2+Math.random()*3)}else if(i.props==="dock"){t.strokeStyle="rgba(0,0,0,0.16)",t.lineWidth=3;for(let s=0;s<=512;s+=128)t.beginPath(),t.moveTo(s,0),t.lineTo(s,512),t.stroke(),t.beginPath(),t.moveTo(0,s),t.lineTo(512,s),t.stroke();for(let s=0;s<1200;s+=1)t.fillStyle=Math.random()>.5?"rgba(255,255,255,0.04)":"rgba(0,0,0,0.08)",t.fillRect(Math.random()*512,Math.random()*512,2+Math.random()*5,2+Math.random()*2)}else if(i.props==="desert"){t.strokeStyle="rgba(255,224,170,0.16)",t.lineWidth=3;for(let s=0;s<18;s+=1){let r=s*30+8;t.beginPath();for(let o=0;o<=512;o+=32){let a=r+Math.sin((o+s*41)*.022)*7;o===0?t.moveTo(o,a):t.lineTo(o,a)}t.stroke()}for(let s=0;s<900;s+=1)t.fillStyle=Math.random()>.5?"rgba(255,210,150,0.1)":"rgba(90,45,20,0.1)",t.fillRect(Math.random()*512,Math.random()*512,2+Math.random()*5,2+Math.random()*3)}else if(i.props==="harbor"){t.strokeStyle="rgba(200,230,240,0.07)",t.lineWidth=2;for(let s=0;s<=512;s+=128)t.beginPath(),t.moveTo(s,0),t.lineTo(s,512),t.stroke(),t.beginPath(),t.moveTo(0,s),t.lineTo(512,s),t.stroke();for(let s=0;s<26;s+=1){let r=Math.random()*512,o=Math.random()*512,a=10+Math.random()*34;t.fillStyle="rgba(8,27,40,0.38)",t.beginPath(),t.ellipse(r,o,a*1.8,a*.7,0,0,Math.PI*2),t.fill(),t.fillStyle="rgba(160,220,255,0.06)",t.beginPath(),t.ellipse(r-a*.3,o-a*.15,a*.9,a*.22,0,0,Math.PI*2),t.fill()}}else if(i.props==="snow"){for(let s=0;s<18;s+=1){let r=s*30+12;t.strokeStyle="rgba(160,190,215,0.16)",t.lineWidth=4,t.beginPath();for(let o=0;o<=512;o+=32){let a=r+Math.sin((o+s*29)*.018)*9;o===0?t.moveTo(o,a):t.lineTo(o,a)}t.stroke()}for(let s=0;s<1300;s+=1)t.fillStyle=Math.random()>.4?"rgba(255,255,255,0.8)":"rgba(150,180,205,0.2)",t.fillRect(Math.random()*512,Math.random()*512,2+Math.random()*4,2+Math.random()*3)}else if(i.props==="motorway"){t.strokeStyle="rgba(255,255,255,0.04)",t.lineWidth=2;for(let s=0;s<=512;s+=128)t.beginPath(),t.moveTo(s,0),t.lineTo(s,512),t.stroke(),t.beginPath(),t.moveTo(0,s),t.lineTo(512,s),t.stroke();for(let s=0;s<1800;s+=1)t.fillStyle=Math.random()>.5?"rgba(255,255,255,0.03)":"rgba(0,0,0,0.1)",t.fillRect(Math.random()*512,Math.random()*512,2+Math.random()*5,2+Math.random()*2)}else if(i.props==="oldtown"){t.strokeStyle="rgba(40,28,18,0.24)",t.lineWidth=2;for(let s=0;s<=512;s+=64)t.beginPath(),t.moveTo(s,0),t.lineTo(s,512),t.stroke(),t.beginPath(),t.moveTo(0,s),t.lineTo(512,s),t.stroke();for(let s=0;s<900;s+=1)t.fillStyle=Math.random()>.5?"rgba(255,228,180,0.08)":"rgba(50,35,22,0.1)",t.fillRect(Math.random()*512,Math.random()*512,3+Math.random()*5,2+Math.random()*3)}else if(i.props==="canyon"){for(let s=0;s<16;s+=1){let r=s*34;t.fillStyle=s%2===0?"rgba(255,198,130,0.16)":"rgba(120,52,28,0.18)",t.fillRect(0,r,512,16+s%3*5)}t.strokeStyle="rgba(70,30,16,0.22)",t.lineWidth=2;for(let s=0;s<24;s+=1){let r=s*97%512,o=s*61%512;t.beginPath(),t.moveTo(r,o),t.lineTo(r+40+s%5*18,o+18+s%4*12),t.lineTo(r+78+s%3*16,o+66+s%5*8),t.stroke()}for(let s=0;s<1300;s+=1)t.fillStyle=Math.random()>.5?"rgba(255,214,160,0.12)":"rgba(80,34,18,0.12)",t.fillRect(Math.random()*512,Math.random()*512,2+Math.random()*4,2+Math.random()*3)}else if(i.props==="quarry"){t.strokeStyle="rgba(48,46,42,0.16)",t.lineWidth=2;for(let s=0;s<=512;s+=128)t.beginPath(),t.moveTo(s,0),t.lineTo(s,512),t.stroke(),t.beginPath(),t.moveTo(0,s),t.lineTo(512,s),t.stroke();t.fillStyle="rgba(40,38,34,0.1)";for(let s=0;s<14;s+=1)t.fillRect(s*83%480,s*57%480,36+s%4*14,26+s%3*10);for(let s=0;s<1600;s+=1)t.fillStyle=Math.random()>.5?"rgba(240,238,226,0.14)":"rgba(50,48,44,0.14)",t.fillRect(Math.random()*512,Math.random()*512,2+Math.random()*5,2+Math.random()*3)}else if(i.props==="valley"){for(let s=0;s<12;s+=1){let r=s%4*128+s%2*20,o=Math.floor(s/4)*170+20;t.fillStyle=s%2===0?"rgba(120,170,84,0.20)":"rgba(58,105,52,0.22)",t.fillRect(r,o,170,120)}t.strokeStyle="rgba(30,66,32,0.16)",t.lineWidth=2;for(let s=0;s<22;s+=1){let r=s*24+8;t.beginPath();for(let o=0;o<=512;o+=32){let a=r+Math.sin((o+s*31)*.024)*4;o===0?t.moveTo(o,a):t.lineTo(o,a)}t.stroke()}for(let s=0;s<1300;s+=1)t.fillStyle=Math.random()>.5?"rgba(220,244,170,0.12)":"rgba(30,70,30,0.12)",t.fillRect(Math.random()*512,Math.random()*512,2+Math.random()*4,2+Math.random()*3)}else{t.strokeStyle="rgba(255,255,255,0.05)",t.lineWidth=2;for(let s=0;s<=512;s+=64)t.beginPath(),t.moveTo(s,0),t.lineTo(s,512),t.stroke(),t.beginPath(),t.moveTo(0,s),t.lineTo(512,s),t.stroke();for(let s=0;s<2200;s+=1)t.fillStyle=Math.random()>.5?"rgba(255,255,255,0.025)":"rgba(0,0,0,0.07)",t.fillRect(Math.random()*512,Math.random()*512,2+Math.random()*5,2+Math.random()*2)}let n=new Vt(e);return n.colorSpace=ut,n.wrapS=n.wrapT=Gn,n.repeat.set(9,9),n.anisotropy=4,n}function Qy(i){return Zs(i,"ground",function(){return jy(i)})}function e2(i,e){let s=Ei(256,512),r=s.getContext("2d"),o=Nn(101),a=e||xa({theme:i});r.fillStyle=i.road,r.fillRect(0,0,256,512),r.fillStyle="rgba(0,0,0,0.11)",r.fillRect(256*.22,0,256*.12,512),r.fillRect(256*.66,0,256*.12,512),r.fillStyle="rgba(255,255,255,0.05)",r.fillRect(256*.234,0,256*.086,512),r.fillRect(256*.68,0,256*.086,512),r.fillStyle="rgba(0,0,0,0.16)",r.fillRect(256*.1875,0,256*.039,512),r.fillRect(256*.766,0,256*.039,512);let l=r.createLinearGradient(0,0,256,0);l.addColorStop(0,"rgba(255,255,255,0)"),l.addColorStop(.35,"rgba(255,255,255,0.08)"),l.addColorStop(.5,"rgba(255,255,255,0.02)"),l.addColorStop(.68,"rgba(255,255,255,0.09)"),l.addColorStop(1,"rgba(255,255,255,0)"),r.fillStyle=l,r.fillRect(0,0,256,512);for(let f=0;f<12;f+=1){let d=f/12*512;r.fillStyle="rgba(255,255,255,0.05)",r.fillRect(256*.0625,d,256*.875,2)}let c=a==="wet"?700:1500;for(let f=0;f<c;f+=1)r.fillStyle=o()>.5?"rgba(255,255,255,0.045)":"rgba(0,0,0,0.09)",r.fillRect(o()*256,o()*512,1+o()*5,1+o()*3);if(a==="concrete"){r.fillStyle="rgba(0,0,0,0.28)";for(let f=0;f<512;f+=128)r.fillRect(0,f,256,4);r.fillStyle="rgba(0,0,0,0.16)",r.fillRect(256/2-2,0,4,512),r.fillStyle="rgba(255,255,255,0.05)",r.fillRect(0,6,256,2);for(let f=0;f<12;f+=1)r.fillStyle="rgba(0,0,0,0.10)",r.fillRect(o()*256,o()*512,18+o()*30,14+o()*26)}else if(a==="asphalt"){r.strokeStyle="rgba(0,0,0,0.22)",r.lineWidth=3;for(let f=0;f<3;f+=1){let d=30+f*78;r.beginPath(),r.moveTo(d,0);for(let g=0;g<=512;g+=64)r.lineTo(d+Math.sin((g+f*40)*.02)*5,g);r.stroke()}for(let f=0;f<10;f+=1)r.fillStyle="rgba(255,255,255,0.035)",r.fillRect(o()*256,o()*512,20+o()*34,16+o()*24)}else if(a==="wet"){for(let f=0;f<22;f+=1){let d=14+o()*228,g=o()*512;r.fillStyle="rgba(190,232,255,0.13)",r.beginPath(),r.ellipse(d,g,5+o()*18,12+o()*48,0,0,Math.PI*2),r.fill(),r.fillStyle="rgba(225,245,255,0.07)",r.beginPath(),r.ellipse(d-3,g-6,3+o()*7,5+o()*14,0,0,Math.PI*2),r.fill()}r.fillStyle="rgba(200,238,255,0.18)",r.fillRect(256*.1,0,12,512),r.fillRect(256*.87,0,14,512)}else if(a==="sand"){r.fillStyle="rgba(205,140,85,0.26)",r.fillRect(0,0,22,512),r.fillRect(234,0,22,512),r.fillStyle="rgba(236,190,130,0.16)";for(let f=0;f<16;f+=1){let d=o()*256;r.beginPath(),r.ellipse(d,o()*512,10+o()*26,4+o()*8,.3,0,Math.PI*2),r.fill()}r.strokeStyle="rgba(255,220,170,0.16)",r.lineWidth=2;for(let f=0;f<9;f+=1){let d=f*60+14;r.beginPath();for(let g=0;g<=256;g+=32){let x=d+Math.sin((g+f*29)*.03)*7;g===0?r.moveTo(g,x):r.lineTo(g,x)}r.stroke()}}else if(a==="cobble"){r.fillStyle="rgba(24,20,18,0.55)",r.fillRect(0,0,256,512);let f=26,d=22;for(let g=0;g*d<512+d;g+=1)for(let x=-1;x*f<256+f;x+=1){let p=x*f+(g%2?f*.5:0),m=g*d,M=58+Math.floor(o()*34);r.fillStyle="rgb("+(M+12)+","+(M+4)+","+M+")";let y=2+o()*1.6;r.beginPath(),r.roundRect?r.roundRect(p+y,m+y,f-y*2,d-y*2,5):r.rect(p+y,m+y,f-y*2,d-y*2),r.fill(),r.fillStyle="rgba(255,232,196,0.13)",r.fillRect(p+y+3,m+y+2,f-y*2-8,2)}}else if(a==="gravel"){r.fillStyle="rgba(214,208,190,0.12)",r.fillRect(0,0,256,512);for(let f=0;f<1800;f+=1){let d=o()*256,g=o()*512,x=1+o()*2.6;r.fillStyle=o()>.45?"rgba(232,226,208,0.5)":"rgba(36,34,30,0.42)",r.beginPath(),r.arc(d,g,x,0,Math.PI*2),r.fill()}r.fillStyle="rgba(226,220,200,0.22)",r.fillRect(256*.24,0,20,512),r.fillRect(256*.68,0,20,512);for(let f=0;f<10;f+=1)r.fillStyle="rgba(90,86,78,0.16)",r.fillRect(0,o()*512,256,3)}else if(a==="snow"){let f=r.createLinearGradient(0,0,70,0);f.addColorStop(0,"rgba(244,251,255,0.92)"),f.addColorStop(.45,"rgba(228,242,250,0.55)"),f.addColorStop(1,"rgba(228,242,250,0)"),r.fillStyle=f,r.fillRect(0,0,70,512);let d=r.createLinearGradient(256,0,186,0);d.addColorStop(0,"rgba(244,251,255,0.92)"),d.addColorStop(.45,"rgba(228,242,250,0.55)"),d.addColorStop(1,"rgba(228,242,250,0)"),r.fillStyle=d,r.fillRect(186,0,70,512),r.fillStyle="rgba(232,244,250,0.22)",r.fillRect(256*.26,0,14,512),r.fillRect(256*.64,0,14,512);for(let g=0;g<120;g+=1)r.fillStyle="rgba(255,255,255,0.5)",r.fillRect(o()*256,o()*512,2+o()*5,1+o()*3)}r.fillStyle=i.roadLine,r.fillRect(8,0,9,512),r.fillRect(239,0,9,512);let h=0;for(r.fillStyle="rgba(0,0,0,0.16)";h<512;){let f=o()*12+4;r.fillRect(8,h,9,f),r.fillRect(239,h+20,9,f),h+=92}r.fillStyle=i.centerLine,i.props==="motorway"?(r.fillRect(256/2-7,0,4,512),r.fillRect(256/2+3,0,4,512)):(r.fillRect(256/2-5,0,10,220),r.fillRect(256/2-5,256,10,220));let u=new Vt(s);return u.colorSpace=ut,u.wrapS=ln,u.wrapT=Gn,u.anisotropy=8,u}function t2(i,e){return Zs(i,"road",function(){return e2(i,e)})}function n2(i,e){let n=Ei(256,256),s=n.getContext("2d"),r=Nn(e.length*29+7);if(s.fillStyle=i.shoulder,s.fillRect(0,0,256,256),e==="sidewalk"){s.strokeStyle="rgba(20,24,32,0.35)",s.lineWidth=3;for(let a=0;a<=256;a+=64)s.beginPath(),s.moveTo(a,0),s.lineTo(a,256),s.stroke(),s.beginPath(),s.moveTo(0,a),s.lineTo(256,a),s.stroke();for(let a=0;a<500;a+=1)s.fillStyle=r()>.5?"rgba(255,255,255,0.06)":"rgba(0,0,0,0.08)",s.fillRect(r()*256,r()*256,3,3)}else if(e==="boardwalk"){s.strokeStyle="rgba(58,34,18,0.42)",s.lineWidth=3;for(let a=0;a<=256;a+=26)s.beginPath(),s.moveTo(0,a),s.lineTo(256,a),s.stroke();for(let a=0;a<700;a+=1)s.fillStyle=r()>.5?"rgba(255,222,170,0.12)":"rgba(60,34,16,0.14)",s.fillRect(r()*256,Math.floor(r()*10)*26+3,10+r()*30,2)}else if(e==="gravel")for(let a=0;a<1900;a+=1)s.fillStyle=r()>.45?"rgba(240,236,222,0.5)":"rgba(40,38,34,0.42)",s.beginPath(),s.arc(r()*256,r()*256,1+r()*2.8,0,Math.PI*2),s.fill();else if(e==="steel"||e==="wetdock"||e==="concrete"){s.strokeStyle="rgba(0,0,0,0.3)",s.lineWidth=3;for(let a=0;a<=256;a+=64)s.beginPath(),s.moveTo(a,0),s.lineTo(a,256),s.stroke(),s.beginPath(),s.moveTo(0,a),s.lineTo(256,a),s.stroke();for(let a=0;a<900;a+=1)s.fillStyle=r()>.5?"rgba(255,255,255,0.06)":"rgba(0,0,0,0.12)",s.fillRect(r()*256,r()*256,2+r()*4,2+r()*3);if(e==="wetdock")for(let a=0;a<14;a+=1)s.fillStyle="rgba(160,220,255,0.14)",s.beginPath(),s.ellipse(r()*256,r()*256,14+r()*30,6+r()*16,0,0,Math.PI*2),s.fill()}else if(e==="sand"||e==="dirt"){s.strokeStyle="rgba(255,224,170,0.16)",s.lineWidth=3;for(let a=0;a<16;a+=1){let l=a*17+5;s.beginPath();for(let c=0;c<=256;c+=24){let h=l+Math.sin((c+a*31)*.04)*4;c===0?s.moveTo(c,h):s.lineTo(c,h)}s.stroke()}for(let a=0;a<800;a+=1)s.fillStyle=r()>.5?"rgba(255,222,170,0.14)":"rgba(70,40,20,0.14)",s.fillRect(r()*256,r()*256,2+r()*4,2+r()*3)}else if(e==="snow"){for(let a=0;a<24;a+=1)s.fillStyle="rgba(255,255,255,0.38)",s.beginPath(),s.ellipse(r()*256,r()*256,24+r()*44,8+r()*16,0,0,Math.PI*2),s.fill();for(let a=0;a<500;a+=1)s.fillStyle="rgba(150,185,215,0.25)",s.fillRect(r()*256,r()*256,2+r()*3,2)}else if(e==="cobble"){s.strokeStyle="rgba(40,28,18,0.4)",s.lineWidth=2;for(let a=0;a<=256;a+=24){s.beginPath(),s.moveTo(0,a),s.lineTo(256,a),s.stroke();for(let l=a/24%2?12:0;l<=256;l+=24)s.beginPath(),s.moveTo(l,a),s.lineTo(l,a+24),s.stroke()}for(let a=0;a<500;a+=1)s.fillStyle=r()>.5?"rgba(255,232,190,0.12)":"rgba(50,32,18,0.12)",s.fillRect(r()*256,r()*256,4+r()*5,3)}else if(e==="grass")for(let a=0;a<2200;a+=1){s.strokeStyle=r()>.5?"rgba(220,244,170,0.28)":"rgba(30,74,34,0.3)",s.lineWidth=1.4;let l=r()*256,c=r()*256;s.beginPath(),s.moveTo(l,c),s.lineTo(l+(r()-.5)*4,c-4-r()*6),s.stroke()}let o=new Vt(n);return o.colorSpace=ut,o.wrapS=Gn,o.wrapT=Gn,o.anisotropy=4,o}function i2(i,e){return Zs(i,"shoulder",function(){return n2(i,e)})}function s2(i,e){let t=Ei(32,64),n=t.getContext("2d");n.fillStyle="#f2f5f8",n.fillRect(0,0,32,64),n.fillStyle=e&&e.accent||i.accent,n.fillRect(0,0,32,32),n.fillStyle="rgba(0,0,0,0.3)",n.fillRect(0,31,32,2),n.fillRect(0,63,32,1),n.fillStyle="rgba(0,0,0,0.12)",n.fillRect(0,0,3,64);for(let r=0;r<60;r+=1)n.fillStyle=Math.random()>.5?"rgba(0,0,0,0.12)":"rgba(255,255,255,0.1)",n.fillRect(Math.random()*32,Math.random()*64,2,2);let s=new Vt(t);return s.colorSpace=ut,s.wrapS=ln,s.wrapT=Gn,s.anisotropy=8,s}function r2(i,e){return Zs(i,"kerb",function(){return s2(i,e)})}function hd(){if(_a)return _a;let i=Ei(128,256),e=i.getContext("2d");e.clearRect(0,0,128,256);let t=[[26,18,.34],[64,26,.18],[102,16,.28]];for(let s=0;s<t.length;s+=1){let[r,o,a]=t[s],l=e.createLinearGradient(r-o,0,r+o,0);l.addColorStop(0,"rgba(255,255,255,0)"),l.addColorStop(.5,"rgba(255,255,255,"+a+")"),l.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=l,e.fillRect(r-o,0,o*2,256)}for(let s=0;s<40;s+=1){let r=Math.random()*256;e.fillStyle="rgba(255,255,255,0.06)",e.fillRect(Math.random()*90,r,16+Math.random()*30,2+Math.random()*4)}let n=new Vt(i);return n.colorSpace=ut,n.wrapS=ln,n.wrapT=Gn,_a=Oc(n),_a}function o2(i){let e=Ei(64,128),t=e.getContext("2d");t.fillStyle="#05070c",t.fillRect(0,0,64,128);for(let s=0;s<16;s+=1)for(let r=0;r<8;r+=1)Math.random()<.42||(t.globalAlpha=.45+Math.random()*.55,t.fillStyle=i.windowColor,t.fillRect(r*8+2,s*8+2,4,4));t.globalAlpha=1;let n=new Vt(e);return n.colorSpace=ut,n}function zc(i){return Zs(i,"window",function(){return o2(i)})}function Ri(){if(ba)return ba;let i=Ei(256,256),e=i.getContext("2d"),t=e.createRadialGradient(128,128,8,128,128,126);t.addColorStop(0,"rgba(255,255,255,0.55)"),t.addColorStop(.5,"rgba(255,255,255,0.16)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,256,256);let n=new Vt(i);return n.colorSpace=ut,ba=Oc(n),ba}function Br(i,e,t,n,s){let r=i.length,o=new Float32Array(r*2*3),a=new Float32Array(r*2*2),l=[],c=s||0;for(let u=0;u<r;u+=1){let f=i[u],d=f.tz,g=-f.tx;o[u*6]=f.x+d*(c+e),o[u*6+1]=t,o[u*6+2]=f.z+g*(c+e),o[u*6+3]=f.x+d*(c-e),o[u*6+4]=t,o[u*6+5]=f.z+g*(c-e);let x=f.s/n;a[u*4]=0,a[u*4+1]=x,a[u*4+2]=1,a[u*4+3]=x}for(let u=0;u<r;u+=1){let f=(u+1)%r,d=u*2,g=u*2+1,x=f*2,p=f*2+1;l.push(d,g,x,g,p,x)}let h=new gt;return h.setAttribute("position",new nt(o,3)),h.setAttribute("uv",new nt(a,2)),h.setIndex(l),h.computeVertexNormals(),h}function Pt(i,e,t){let n=i.tz,s=-i.tx;return{x:i.x+n*e*t,z:i.z+s*e*t,ry:i.heading}}function Zi(i,e){let t=e.x-i.bounds.cx,n=e.z-i.bounds.cz,s=Math.hypot(t,n)||1;return t/=s,n/=s,{x:t,z:n}}var Hr=null,va=null,Uc=null,kc=4;function a2(i,e){let t=i.map(function(s,r){return r});if(!e||i.length<8)return[t];let n=[];for(let s=0;s<kc;s+=1)n.push([]);for(let s=0;s<i.length;s+=1){let r=i[s],o=Math.atan2(r.z-e.cz,r.x-e.cx),a=Math.floor((o/Ky+.5)*kc)%kc;n[a].push(s)}return n.filter(function(s){return s.length>0})}function Le(i,e,t,n,s,r){return n.length?fd(i,e,t,n,null,n.map(function(){return null}),s,r):null}function Fc(i,e,t,n,s,r,o){return n.length?fd(i,e,t,n,s,s,r,o):null}function fd(i,e,t,n,s,r,o,a){let l=a2(n,Uc),c=null;for(let h=0;h<l.length;h+=1){let u=l[h],f=a&&Hr?Ws(u.length):u.map(function(p,m){return m}),d=f.map(function(p){return n[u[p]]}),g=new vn(e,t,d.length),x=new Tt;for(let p=0;p<d.length;p+=1){let m=d[p];x.position.set(m.x,m.y||0,m.z),x.rotation.set(m.rx||0,m.ry||0,m.rz||0);let M=m.scale||1;x.scale.set(m.sx||M,m.sy||M,m.sz||M),x.updateMatrix(),g.setMatrixAt(p,x.matrix);let y=r[u[f[p]]];y&&g.setColorAt(p,y)}g.instanceMatrix.needsUpdate=!0,g.instanceColor&&(g.instanceColor.needsUpdate=!0),g.computeBoundingSphere(),g.castShadow=!!o,g.receiveShadow=!0,i.add(g),va&&va.push(g),a&&Hr&&Hr.push({mesh:g,total:d.length,key:a}),c||(c=g)}return c}function Ki(i,e,t,n,s){if(!e.length)return null;let r=new Float32Array(e.length*3);for(let c=0;c<e.length;c+=1)r[c*3]=e[c].x,r[c*3+1]=e[c].y,r[c*3+2]=e[c].z;let o=new gt;o.setAttribute("position",new nt(r,3));let a=new Gi({map:Ri(),color:t,size:n||3.4,transparent:!0,opacity:s??.75,blending:Ut,depthWrite:!1,sizeAttenuation:!0}),l=new Fs(o,a);return o.computeBoundingSphere(),l.userData.lux=!0,i.add(l),l}function l2(i,e,t,n){if(!n||!n.neon)return;let s=e.width/2,r=e.samples,o=r.length,a=Math.max(8,Math.round(e.length/22)),l=[],c=[];for(let g=0;g<a;g+=1){let x=r[Math.floor(g/a*o)],p=g%2===0?-1:1,m=Pt(x,p,s+1.25),M={x:m.x,y:2.8+g%3*.8,z:m.z,ry:m.ry};(g%2===0?l:c).push(M)}let h=new Ye(.12,.32,2.4),u=new ye({color:t.accent,emissive:t.accent,emissiveIntensity:2.2,roughness:.4}),f=new ye({color:n.secondary,emissive:n.secondary,emissiveIntensity:2.4,roughness:.4}),d=i.children.length;Le(i,h,u,l,!1),Le(i,h,f,c,!1);for(let g=d;g<i.children.length;g+=1)i.children[g].userData.lux=!0;Ki(i,l.concat(c),n.secondary,2.4,.38)}function c2(i,e,t){let n=new Dt,s=i.width/2,r=!!e.wet||xa(i)==="wet",o=xa(i),a=t||ma(e),l=kr(e),c=new We(Br(i.samples,s+2.4,.012,7),new ye({color:16777215,roughness:r||l.shoulder==="wetdock"?.38:.98,metalness:r||l.shoulder==="steel"||l.shoulder==="wetdock"?.3:.02,side:zt,map:i2(e,l.shoulder)}));c.receiveShadow=!0,n.add(c);let h=new We(Br(i.samples,s,.03,5.5),new ye({map:t2(e,o),roughness:e.roadRoughness!=null?e.roadRoughness:.58,metalness:e.roadMetalness!=null?e.roadMetalness:.22,envMapIntensity:r?1.6:1.2,side:zt}));h.receiveShadow=!0,n.add(h);let u=new ye({map:r2(e,a),roughness:.5,metalness:.05,side:zt});for(let f=-1;f<=1;f+=2){let d=new We(Br(i.samples,.28,.046,1.8,f*(s-.3)),u);n.add(d)}if(r){let f=new We(Br(i.samples,s*.96,.04,8),new pt({map:hd(),color:e.skyTop||"#1b3040",transparent:!0,opacity:.3,blending:Ut,depthWrite:!1}));f.userData.lux=!0,n.add(f);let d=new pt({map:Ri(),color:e.lightColor||"#bfe8ff",transparent:!0,opacity:.26,blending:Ut,depthWrite:!1,side:zt}),g=new Bt(1,1);g.rotateX(-Math.PI/2);let x=i.samples.length,p=[];for(let M=0;M<14;M+=1){let y=i.samples[Math.floor(M/14*x)],_=y.tz,A=-y.tx,T=(M%2===0?1:-1)*(s*.35+M*7%3*.8);p.push({x:y.x+_*T,y:.052,z:y.z+A*T,ry:y.heading,sx:2.4+M%3,sz:5+M%4})}let m=n.children.length;Le(n,g,d,p,!1,"keep");for(let M=m;M<n.children.length;M+=1)n.children[M].userData.lux=!0}else{let f=new We(Br(i.samples,s*.92,.041,7),new pt({map:hd(),color:a.skyGlow,transparent:!0,opacity:a.drySheen,blending:Ut,depthWrite:!1}));f.userData.lux=!0,n.add(f)}return n}function gn(i,e,t){let n=i.samples,s=n.length,r=Math.max(12,Math.round(i.length/e)),o=[],a=[];for(let l=-1;l<=1;l+=2)for(let c=0;c<r;c+=1){let h=n[Math.floor(c/r*s)],u=Pt(h,l,t);(l<0?o:a).push(Object.assign(u,{k:c}))}return{left:o,right:a,count:r}}function h2(i,e,t){let n=i.width/2,s=gn(i,11,n+.9),r=[],o=[];s.left.concat(s.right).forEach(b=>{b.k%4===0?o.push({x:b.x,y:.4,z:b.z,ry:b.ry}):r.push({x:b.x,y:.4,z:b.z,ry:b.ry})});let a=new Ye(.55,.8,3.2);Le(t,a,new ye({color:3422786,roughness:.9}),r,!0,"keep"),Le(t,a,new ye({color:e.accent,roughness:.5,emissive:e.accent,emissiveIntensity:.25}),o,!0,"keep");let l=new Ye(.22,7.2,.22),c=new Ye(1.5,.26,.6),h=new ye({color:2764598,roughness:.8}),u=new ye({color:e.windowColor,emissive:e.windowColor,emissiveIntensity:2.4}),f=new Bt(1,1);f.rotateX(-Math.PI/2);let d=new pt({map:Ri(),color:e.windowColor,transparent:!0,opacity:.24,blending:Ut,depthWrite:!1}),g=Math.max(6,Math.round(i.length/42)),x=[],p=[],m=[];for(let b=0;b<g;b+=1){let R=b%2===0?-1:1,I=i.samples[Math.floor(b/g*i.samples.length)],Y=Pt(I,R,n+2.3);x.push({x:Y.x,y:3.6,z:Y.z,ry:Y.ry}),p.push({x:Y.x,y:7.35,z:Y.z,ry:Y.ry}),m.push({x:Y.x,y:.05,z:Y.z,ry:0,scale:15})}Le(t,l,h,x,!1,"lampKeep"),Le(t,c,u,p,!1,"lampKeep"),Le(t,f,d,m,!1,"lampKeep"),Ki(t,p.map(b=>({x:b.x,y:b.y-.2,z:b.z})),e.windowColor,3.4,.6);let M=zc(e),y=new ye({color:790551,roughness:.95}),_=e.buildingColors||["#131a2a","#1a1f2e","#0f1622"],A=_.map(b=>new ye({color:b,roughness:.85,emissive:16777215,emissiveMap:M,emissiveIntensity:1.25})),S=_.map(()=>[]),T=[],D=Math.max(14,Math.round(i.length/17));for(let b=0;b<D;b+=1){let R=i.samples[Math.floor(b/D*i.samples.length)],I=Zi(i,R),Y=n+14+b*7%12,L=8+b*5%6,N=8+b*3%5,H=10+b*13%19,Z=R.x+I.x*Y,X=R.z+I.z*Y,J=R.heading+(b%3-1)*.14;S[b%_.length].push({x:Z,y:H/2,z:X,ry:J,sx:L,sy:H,sz:N}),T.push({x:Z,y:H+.16,z:X,ry:J,sx:L+.5,sy:.32,sz:N+.5})}let v=new Ye(1,1,1);for(let b=0;b<S.length;b+=1)Le(t,v,A[b],S[b],!1,"keep");Le(t,v,y,T,!1,"keep")}function u2(i,e,t){let n=i.width/2,s=gn(i,11,n+.85),r=[],o=[];s.left.concat(s.right).forEach(_=>{_.k%2===0?r.push({x:_.x,y:.35,z:_.z,ry:_.ry}):o.push({x:_.x,y:.35,z:_.z,ry:_.ry})});let a=new Ye(.35,.7,2.6);Le(t,a,new ye({color:15789540,roughness:.65}),r,!0,"keep"),Le(t,a,new ye({color:14173746,roughness:.65}),o,!0,"keep");let l=[],c=Math.max(16,Math.round(i.length/13));for(let _=0;_<c;_+=1){let A=_%2===0?-1:1,S=i.samples[Math.floor(_/c*i.samples.length)],T=Pt(S,A,n+6+_*11%16),D=1.2+_*7%18/10;l.push({x:T.x,y:D*.35,z:T.z,ry:_*1.7,scale:D})}Le(t,new Wn(1,0),new ye({color:8022616,roughness:1}),l,!0,"keep");let h=Math.max(16,Math.round(i.length/15)),u=[],f=[];for(let _=0;_<h;_+=1){let A=_%2===0?-1:1,S=i.samples[Math.floor(_/h*i.samples.length)],T=Pt(S,A,n+4+_*7%10),D=.8+_*5%7/10;u.push({x:T.x,y:2.3*D,z:T.z,ry:_*.7,rz:(_%5-2)*.04,scale:D}),f.push({x:T.x+(_%3-1)*.2,y:5.1*D,z:T.z,ry:_*.9,scale:D})}Le(t,new bt(.16,.28,4.8,6),new ye({color:7031344,roughness:.95}),u,!1,"keep");let d=new ye({color:3111492,roughness:.9});Le(t,new Ht(1.7,1.2,6),d,f,!1,"keep");let g=Math.max(5,Math.round(i.length/55)),x=[],p=[];for(let _=0;_<g;_+=1){let A=_%2===0?-1:1,S=i.samples[Math.floor(_/g*i.samples.length)],T=Pt(S,A,n+2.2);x.push({x:T.x,y:3.3,z:T.z,ry:T.ry}),p.push({x:T.x,y:6.75,z:T.z,ry:T.ry})}Le(t,new bt(.1,.14,6.6,6),new ye({color:4931640,roughness:.7}),x,!1,"lampKeep"),Le(t,new Ye(1.1,.24,.5),new ye({color:16769704,emissive:16766346,emissiveIntensity:1.8}),p,!1,"lampKeep");let m=i.bounds,M=Math.max(m.maxX-m.minX,m.maxZ-m.minZ),y=[];for(let _=0;_<7;_+=1){let A=_/7*Math.PI*2+.35,S=M*.72+60+_%3*24;y.push({x:m.cx+Math.sin(A)*S,y:6+_%3*3,z:m.cz+Math.cos(A)*S,ry:_*.7,sx:1.6+_%3*.5,sy:.5+_%2*.25,sz:1.3+(_+1)%3*.4})}Le(t,new Ht(34,26,7),new ye({color:3103836,roughness:1}),y,!1)}function f2(i,e,t){let n=i.width/2,s=gn(i,10,n+.85),r=[];s.left.concat(s.right).forEach(y=>{r.push({x:y.x,y:.65,z:y.z,ry:y.ry})}),Le(t,new Ye(.2,1.3,.2),new ye({color:e.accent,roughness:.55,emissive:e.accent,emissiveIntensity:.2}),r,!1,"keep");let o=new Ht(1.15,4.6,6),a=new ye({color:16777215,roughness:.95}),l=Math.max(30,Math.round(i.length/3.2)),c=Ws(l),h=[],u=[],f=[new Xe("#1f4a36"),new Xe("#2a5d42"),new Xe("#1b4030")];for(let y=0;y<c.length;y+=1){let _=c[y],A=_%2===0?-1:1,S=i.samples[Math.floor(_/l*i.samples.length)],T=Pt(S,A,n+4.5+_*13%20),D=.75+_*7%10/10;h.push({x:T.x,y:2.2*D,z:T.z,ry:_*.9,scale:D}),u.push(f[_%f.length])}h.length&&Fc(t,o,a,h,u,!1,"keep");let d=[];for(let y=0;y<28;y+=1){let _=y%2===0?1:-1,A=i.samples[Math.floor(y/28*i.samples.length)],S=Pt(A,_,n+5+y*17%18),T=.8+y*5%14/10;d.push({x:S.x,y:T*.3,z:S.z,ry:y*1.3,scale:T})}Le(t,new Wn(1,0),new ye({color:7766667,roughness:1}),d,!0,"keep");let g=Math.max(5,Math.round(i.length/60)),x=[],p=[];for(let y=0;y<g;y+=1){let _=y%2===0?-1:1,A=i.samples[Math.floor(y/g*i.samples.length)],S=Pt(A,_,n+2.1);x.push({x:S.x,y:2.9,z:S.z,ry:S.ry}),p.push({x:S.x,y:5.85,z:S.z,ry:S.ry})}Le(t,new bt(.1,.14,5.8,6),new ye({color:4936796,roughness:.7}),x,!1,"lampKeep"),Le(t,new Ye(.8,.26,.5),new ye({color:16774358,emissive:16769704,emissiveIntensity:2}),p,!1,"lampKeep");let m=new Ht(52,70,6),M=[];for(let y=0;y<9;y+=1){let _=y/9*Math.PI*2+.3,A=190+y%3*28,S=.7+y%3*.25;M.push({x:i.bounds.cx+Math.sin(_)*A,y:30*S,z:i.bounds.cz+Math.cos(_)*A,ry:0,sx:.8+y%2*.4,sy:S,sz:.8+(y+1)%2*.4})}Le(t,m,new ye({color:10467273,roughness:1}),M,!1)}function ud(i,e,t){let n=i.width/2,s=e.containerColors||["#b83b2f","#1f6f8b","#d98c1f","#2d6a4f","#6b7280"],r=i.samples,o=r.length,a=new Ye(2.5,2.6,6.2);a.translate(0,1.3,0);let l=gn(i,10,n+.9),c=l.left.concat(l.right).map(I=>({x:I.x,y:.45,z:I.z,ry:I.ry}));Le(t,new Ye(.5,.9,2.6),new ye({color:3357507,roughness:.8,metalness:.2}),c,!0,"keep");let h=s.map(()=>[]),u=Math.max(14,Math.round(i.length/12));for(let I=-1;I<=1;I+=2)for(let Y=0;Y<u;Y+=1){let L=r[Math.floor(Y/u*o)],N=Pt(L,I,n+3.4),H=h[(Y+(I>0?2:0))%h.length];H.push({x:N.x,y:0,z:N.z,ry:N.ry+(Y%2*.18-.09)}),Y%4===1&&H.push({x:N.x,y:2.6,z:N.z,ry:N.ry+.12})}for(let I=0;I<s.length;I+=1)h[I].length&&Le(t,a,new ye({color:s[I],roughness:.75,metalness:.2}),h[I],!0,"keep");let f=e.buildingColors||["#2a3138","#343c44","#222930"],d=new Ye(1,1,1),g=new ye({color:1317150,roughness:.9}),x=f.map(()=>[]),p=[],m=Math.max(6,Math.round(i.length/55));for(let I=0;I<m;I+=1){let Y=r[Math.floor((I+.4)/m*o)],L=Zi(i,Y),N=n+20+I*7%9,H=12+I%3*3,Z=8+I%2*3,X=5+I%3*2,J=Y.x+L.x*N,q=Y.z+L.z*N,G=Y.heading+(I%3-1)*.1;x[I%f.length].push({x:J,y:X/2,z:q,ry:G,sx:H,sy:X,sz:Z}),p.push({x:J,y:X+.22,z:q,ry:G,sx:H+.5,sy:.44,sz:Z+.5})}for(let I=0;I<x.length;I+=1)Le(t,d,new ye({color:f[I],roughness:.85,metalness:.15}),x[I],!1,"keep");Le(t,d,g,p,!1,"keep");let M=new ye({color:2763565,roughness:.85}),y=new ye({color:16765578,emissive:16757575,emissiveIntensity:2.2}),_=new Ye(.24,8,.24),A=new Ye(1.4,.28,.7),S=new Bt(1,1);S.rotateX(-Math.PI/2);let T=new pt({map:Ri(),color:16757575,transparent:!0,opacity:.18,blending:Ut,depthWrite:!1}),D=[],v=[],b=[],R=Math.max(5,Math.round(i.length/62));for(let I=0;I<R;I+=1){let Y=I%2===0?-1:1,L=r[Math.floor(I/R*o)],N=Pt(L,Y,n+2.2);D.push({x:N.x,y:4,z:N.z,ry:N.ry}),v.push({x:N.x,y:8.15,z:N.z,ry:N.ry}),b.push({x:N.x,y:.05,z:N.z,ry:0,scale:15})}Le(t,_,M,D,!1,"lampKeep"),Le(t,A,y,v,!1,"lampKeep"),Le(t,S,T,b,!1,"lampKeep"),Ki(t,v.map(I=>({x:I.x,y:I.y-.15,z:I.z})),"#ffb347",3.2,.55)}function d2(i,e,t){let n=Math.max(1,t.count|0),s=e.bounds,r=t.width||26,o=t.depth||26,a=t.height||14,l=Nn(21994+n),c=new gt,h={kind:t.kind,spec:t,width:r,depth:o,height:a,count:n,splashCount:0,splashLife:null,splashMax:t.splashLife||.24,splashActive:0,streaksActive:0,pointsActive:0,speed:t.speed,driftX:t.driftX||0,driftZ:t.driftZ||0,sway:t.sway||0,object:null};if(t.kind==="rain"){let u=Math.max(0,t.splash|0),f=new Float32Array((u+n)*6);h.splashCount=u,h.splashLife=new Float32Array(u);for(let x=0;x<n;x+=1){let p=s.cx+(l()-.5)*r,m=l()*a,M=s.cz+(l()-.5)*o,y=x*6;f[y]=p,f[y+1]=m,f[y+2]=M,f[y+3]=p,f[y+4]=m+(t.streak||.5),f[y+5]=M}for(let x=0;x<u;x+=1){let p=s.cx+(l()-.5)*20,m=s.cz+(l()-.5)*24,M=(n+x)*6;f[M]=p,f[M+1]=.03,f[M+2]=m,f[M+3]=p,f[M+4]=.03,f[M+5]=m,h.splashLife[x]=l()*h.splashMax}c.setAttribute("position",new nt(f,3));let d=new Ar({color:t.color,transparent:!0,opacity:t.opacity,depthWrite:!1,blending:Ut}),g=new jo(c,d);g.frustumCulled=!1,i.add(g),h.object=g}else{let u=new Float32Array(n*3);for(let g=0;g<n;g+=1)u[g*3]=s.cx+(l()-.5)*r,u[g*3+1]=l()*a,u[g*3+2]=s.cz+(l()-.5)*o;c.setAttribute("position",new nt(u,3));let f=new Gi({color:t.color,size:t.size,map:Ri(),transparent:!0,opacity:t.opacity,depthWrite:!1}),d=new Fs(c,f);d.frustumCulled=!1,i.add(d),h.object=d}i.userData.weather=h}function p2(i,e){let t=Math.max(1,e.count|0),n=new Float32Array(t*3);for(let a=0;a<t;a+=1)n[a*3+1]=-500;let s=new gt;s.setAttribute("position",new nt(n,3));let r=new Gi({color:e.color,size:e.size,map:Ri(),transparent:!0,opacity:e.opacity,depthWrite:!1}),o=new Fs(s,r);o.frustumCulled=!1,i.add(o),i.userData.spray={points:o,spec:e,count:t,life:new Float32Array(t),vel:new Float32Array(t*3),next:0,carry:0}}function m2(i,e,t){let n=i.width/2,s=gn(i,9,n+.95),r=[],o=[];s.left.concat(s.right).forEach(D=>{r.push({x:D.x,y:.55,z:D.z,ry:D.ry}),D.k%3===0&&o.push({x:D.x,y:1.12,z:D.z,ry:D.ry})}),Le(t,new Ye(.28,1.1,2.8),new ye({color:7031350,roughness:.9}),r,!0,"keep"),Le(t,new Ye(.3,.16,.5),new ye({color:e.accent,emissive:e.accent,emissiveIntensity:.4,roughness:.5}),o,!1,"keep");let a=new bt(.3,.38,3.6,6),l=new bt(.16,.18,1.5,6),c=new ye({color:4156228,roughness:.9}),h=[],u=[],f=Math.max(18,Math.round(i.length/14));for(let D=0;D<f;D+=1){let v=D%2===0?-1:1,b=i.samples[Math.floor(D/f*i.samples.length)],R=Pt(b,v,n+4+D*11%18),I=.8+D*7%10/10;h.push({x:R.x,y:1.8*I,z:R.z,ry:D*1.1,scale:I}),u.push({x:R.x+v*.42*I,y:2.3*I,z:R.z,ry:0,scale:I}),D%3===0&&u.push({x:R.x-v*.38*I,y:2.7*I,z:R.z+.2,ry:0,scale:I})}Le(t,a,c,h,!0,"keep"),Le(t,l,c,u,!0,"keep");let d=[],g=Math.max(20,Math.round(i.length/11));for(let D=0;D<g;D+=1){let v=D%2===0?1:-1,b=i.samples[Math.floor(D/g*i.samples.length)],R=Pt(b,v,n+7+D*17%22),I=1.1+D*5%16/10;d.push({x:R.x,y:I*.4,z:R.z,ry:D*1.4,scale:I})}Le(t,new Wn(1,0),new ye({color:11034426,roughness:1}),d,!0,"keep");let x=new ye({color:9063480,roughness:1}),p=new bt(18,26,34,7),m=[];for(let D=0;D<7;D+=1){let v=D/7*Math.PI*2+.4,b=190+D%3*30,R=.6+D%3*.25;m.push({x:i.bounds.cx+Math.sin(v)*b,y:16*R,z:i.bounds.cz+Math.cos(v)*b,ry:0,sx:.8+D%2*.4,sy:R,sz:.8+(D+1)%2*.4})}Le(t,p,x,m,!1);let M=new ye({color:3813163,roughness:.8}),y=new ye({color:2911055,roughness:.7,emissive:928286,emissiveIntensity:.4}),_=Math.max(4,Math.round(i.length/110)),A=[],S=[];for(let D=0;D<_;D+=1){let v=i.samples[Math.floor((D+.5)/_*i.samples.length)],b=Pt(v,D%2===0?-1:1,n+3.2);A.push({x:b.x,y:2.7,z:b.z,ry:b.ry}),S.push({x:b.x,y:5.1,z:b.z,ry:b.ry})}Le(t,new Ye(.22,5.4,.22),M,A,!1,"keep"),Le(t,new Ye(3.2,1.3,.14),y,S,!1,"keep");let T=new We(new Os(24,24),new pt({color:16761466,fog:!1}));T.position.set(i.bounds.cx-130,42,i.bounds.cz-150),T.lookAt(i.bounds.cx,30,i.bounds.cz),t.add(T)}function g2(i,e,t){let n=i.width/2,s=i.samples,r=s.length,o=e.lightColor||"#bfe8ff",a=gn(i,10,n+.9),l=[],c=[];a.left.concat(a.right).forEach(z=>{z.k%3===0?c.push({x:z.x,y:.45,z:z.z,ry:z.ry}):l.push({x:z.x,y:.45,z:z.z,ry:z.ry})});let h=new Ye(.4,.9,2.4);Le(t,h,new ye({color:2569021,roughness:.6,metalness:.3}),l,!0,"keep"),Le(t,h,new ye({color:e.accent,emissive:e.accent,emissiveIntensity:.5,roughness:.4}),c,!0,"keep");let u=e.containerColors||["#25455a","#1b5f73","#8a3a2f","#3a4a56","#b9862f"],f=new Ye(2.5,2.6,6.2);f.translate(0,1.3,0);let d=u.map(()=>[]),g=Math.max(14,Math.round(i.length/13));for(let z=-1;z<=1;z+=2)for(let ae=0;ae<g;ae+=1){let _e=s[Math.floor(ae/g*r)],he=Pt(_e,z,n+3.6),Me=d[(ae+(z>0?2:0))%d.length];Me.push({x:he.x,y:0,z:he.z,ry:he.ry+(ae%2*.16-.08)}),ae%5===2&&Me.push({x:he.x,y:2.6,z:he.z,ry:he.ry+.1})}for(let z=0;z<u.length;z+=1)d[z].length&&Le(t,f,new ye({color:u[z],roughness:.45,metalness:.35}),d[z],!0,"keep");let x=e.buildingColors||["#182732","#1d303c","#12202b"],p=new Ye(1,1,1),m=new ye({color:1120801,roughness:.9}),M=x.map(()=>[]),y=[],_=Math.max(6,Math.round(i.length/55));for(let z=0;z<_;z+=1){let ae=s[Math.floor((z+.4)/_*r)],_e=Zi(i,ae),he=n+20+z*7%9,Me=12+z%3*3,Ce=8+z%2*3,Pe=5+z%3*2,qe=ae.x+_e.x*he,F=ae.z+_e.z*he,Ae=ae.heading+(z%3-1)*.1;M[z%x.length].push({x:qe,y:Pe/2,z:F,ry:Ae,sx:Me,sy:Pe,sz:Ce}),y.push({x:qe,y:Pe+.24,z:F,ry:Ae,sx:Me+.6,sy:.48,sz:Ce+.6})}for(let z=0;z<M.length;z+=1)Le(t,p,new ye({color:x[z],roughness:.75,metalness:.15}),M[z],!1,"keep");Le(t,p,m,y,!1,"keep");let A=i.bounds,S=new ye({color:531240,roughness:.12,metalness:.78}),T=new Bt(160,Math.max(220,A.maxZ-A.minZ+220));T.rotateX(-Math.PI/2),[-1,1].forEach(z=>{let ae=new We(T,S);ae.position.set(z<0?A.minX-84:A.maxX+84,.008,A.cz),t.add(ae)});let D=new Bt(1,1);D.rotateX(-Math.PI/2);let v=new pt({color:o,transparent:!0,opacity:.3,blending:Ut,depthWrite:!1}),b=[];for(let z=0;z<16;z+=1){let ae=z%2===0?-1:1,_e=A.minZ+z*37%Math.max(1,A.maxZ-A.minZ),he=ae<0?A.minX-84+(z%5*18-36):A.maxX+84+(z%5*18-36);b.push({x:he,y:.02,z:_e,ry:0,sx:2.2,sz:26})}Le(t,D,v,b,!1,"keep");let R=new Ye(.24,8.4,.24),I=new Ye(1.5,.28,.72),Y=new ye({color:2765627,roughness:.7,metalness:.4}),L=new ye({color:o,emissive:o,emissiveIntensity:2.6}),N=Ri(),H=new Bt(1,1);H.rotateX(-Math.PI/2);let Z=new pt({map:N,color:o,transparent:!0,opacity:.26,blending:Ut,depthWrite:!1}),X=new pt({map:N,color:o,transparent:!0,opacity:.35,blending:Ut,depthWrite:!1}),J=Math.max(6,Math.round(i.length/40)),q=[],G=[],ne=[],K=[];for(let z=0;z<J;z+=1){let ae=z%2===0?-1:1,_e=s[Math.floor(z/J*r)],he=Pt(_e,ae,n+2.3);q.push({x:he.x,y:4.2,z:he.z,ry:he.ry}),G.push({x:he.x,y:8.55,z:he.z,ry:he.ry}),ne.push({x:he.x,y:.06,z:he.z,ry:0,scale:16}),K.push({x:_e.x,y:.062,z:_e.z,ry:_e.heading,sx:2.6,sz:16})}Le(t,R,Y,q,!1,"lampKeep"),Le(t,I,L,G,!1,"lampKeep"),Le(t,H,Z,ne,!1,"lampKeep"),Le(t,H,X,K,!1,"lampKeep"),Ki(t,G.map(z=>({x:z.x,y:z.y-.2,z:z.z})),o,3.6,.65)}function x2(i,e,t){let n=i.width/2,s=i.samples,r=s.length,o=[],a=gn(i,8,n+1.5);a.left.concat(a.right).forEach((y,_)=>{let A=1.4+_*7%10/10;o.push({x:y.x,y:.35*A,z:y.z,ry:_*1.1,scale:A})}),Le(t,new aa(1,1),new ye({color:15397624,roughness:.95}),o,!0,"keep");let l=gn(i,14,n+1.1),c=l.left.concat(l.right).map(y=>({x:y.x,y:1.5,z:y.z,ry:y.ry}));Le(t,new Ye(.16,3,.16),new ye({color:e.accent,roughness:.5,emissive:e.accent,emissiveIntensity:.25}),c,!1,"keep");let h=Math.max(36,Math.round(i.length/3.4)),u=Ws(h),f=[],d=[],g=[],x=[new Xe("#1c4034"),new Xe("#245244"),new Xe("#18362c")];for(let y=0;y<u.length;y+=1){let _=u[y],A=_%2===0?-1:1,S=s[Math.floor(_/h*r)],T=Pt(S,A,n+5+_*13%22),D=.75+_*7%10/10;f.push({x:T.x,y:2.3*D,z:T.z,ry:_*.9,scale:D}),d.push({x:T.x,y:3.7*D,z:T.z,ry:_*.9,scale:D}),g.push(x[_%x.length])}if(f.length){let y=new Ht(1.15,4.8,7),_=new ye({color:16777215,roughness:.95}),A=new Ht(.78,2.4,7),S=new ye({color:15923452,roughness:.9});Fc(t,y,_,f,g,!1,"keep"),Fc(t,A,S,d,d.map(function(){return null}),!1,"keep")}let p=[];for(let y=0;y<26;y+=1){let _=y%2===0?1:-1,A=s[Math.floor(y/26*r)],S=Pt(A,_,n+6+y*17%20),T=.8+y*5%14/10;p.push({x:S.x,y:T*.3,z:S.z,ry:y*1.3,scale:T})}Le(t,new Wn(1,0),new ye({color:10465987,roughness:1}),p,!0,"keep");let m=new Ht(50,76,6),M=[];for(let y=0;y<8;y+=1){let _=y/8*Math.PI*2+.2,A=190+y%3*26,S=.7+y%3*.25;M.push({x:i.bounds.cx+Math.sin(_)*A,y:32*S,z:i.bounds.cz+Math.cos(_)*A,ry:0,sx:.8+y%2*.4,sy:S,sz:.8+(y+1)%2*.4})}Le(t,m,new ye({color:15003382,roughness:1}),M,!1)}function y2(i,e,t){let n=i.width/2,s=i.samples,r=s.length,o=e.windowColor||"#bfe0ff",a=gn(i,8,n+.9),l=[],c=[];a.left.concat(a.right).forEach(G=>{l.push({x:G.x,y:.55,z:G.z,ry:G.ry}),G.k%3===0&&c.push({x:G.x,y:.15,z:G.z,ry:G.ry})}),Le(t,new Ye(.3,.55,2.2),new ye({color:9279910,roughness:.35,metalness:.65}),l,!0,"keep"),Le(t,new Ye(.3,.18,.6),new ye({color:e.accent,emissive:e.accent,emissiveIntensity:1.2,roughness:.4}),c,!1,"keep");let h=new Ye(.24,9,.24),u=new Ye(1.8,.28,.7),f=new ye({color:2830908,roughness:.7,metalness:.4}),d=new ye({color:o,emissive:o,emissiveIntensity:2.8}),g=Ri(),x=new Bt(1,1);x.rotateX(-Math.PI/2);let p=new pt({map:g,color:o,transparent:!0,opacity:.2,blending:Ut,depthWrite:!1}),m=Math.max(8,Math.round(i.length/38)),M=[],y=[],_=[];for(let G=0;G<m;G+=1){let ne=G%2===0?-1:1,K=s[Math.floor(G/m*r)],z=Pt(K,ne,n+2.4);M.push({x:z.x,y:4.5,z:z.z,ry:z.ry}),y.push({x:z.x,y:9.15,z:z.z,ry:z.ry}),_.push({x:z.x,y:.055,z:z.z,ry:0,scale:19})}Le(t,h,f,M,!1,"lampKeep"),Le(t,u,d,y,!1,"lampKeep"),Le(t,x,p,_,!1,"lampKeep"),Ki(t,y.map(G=>({x:G.x,y:G.y-.2,z:G.z})),o,3.8,.65);let A=new ye({color:4871523,roughness:.55,metalness:.5}),S=new ye({color:3111506,emissive:1722926,emissiveIntensity:.8,roughness:.6}),T=new ye({color:e.accent,emissive:e.accent,emissiveIntensity:1.5}),D=Math.max(3,Math.round(i.length/170)),v=[],b=[],R=[],I=[];for(let G=0;G<D;G+=1){let ne=s[Math.floor((G+.5)/D*r)],K=Math.sin(ne.heading),z=Math.cos(ne.heading),ae=Math.cos(ne.heading),_e=-Math.sin(ne.heading);[-1,1].forEach(he=>{v.push({x:ne.x+ae*he*(n+1.2),y:4.1,z:ne.z+_e*he*(n+1.2),ry:ne.heading})}),b.push({x:ne.x,y:8,z:ne.z,ry:ne.heading}),R.push({x:ne.x,y:6.4,z:ne.z,ry:ne.heading}),I.push({x:ne.x+K*.02,y:5.55,z:ne.z+z*.02,ry:ne.heading})}Le(t,new Ye(.45,8.2,.45),A,v,!1,"keep"),Le(t,new Ye(i.width+3.2,.7,.7),A,b,!1,"keep"),Le(t,new Ye(6.2,2.1,.18),S,R,!1,"keep"),Le(t,new Ye(5.4,.16,.22),T,I,!1,"keep");let Y=zc(e),L=new ye({color:527122,roughness:.95}),N=e.buildingColors||["#101626","#151b2a","#0b101d"],H=N.map(G=>new ye({color:G,roughness:.85,emissive:16777215,emissiveMap:Y,emissiveIntensity:1.35})),Z=new Ye(1,1,1),X=N.map(()=>[]),J=[],q=Math.max(18,Math.round(i.length/19));for(let G=0;G<q;G+=1){let ne=s[Math.floor(G/q*r)],K=Zi(i,ne),z=n+22+G*11%18,ae=9+G*5%7,_e=9+G*3%6,he=16+G*13%28,Me=ne.x+K.x*z,Ce=ne.z+K.z*z,Pe=ne.heading+(G%3-1)*.12;X[G%N.length].push({x:Me,y:he/2,z:Ce,ry:Pe,sx:ae,sy:he,sz:_e}),J.push({x:Me,y:he+.2,z:Ce,ry:Pe,sx:ae+.6,sy:.4,sz:_e+.6})}for(let G=0;G<X.length;G+=1)Le(t,Z,H[G],X[G],!1,"keep");Le(t,Z,L,J,!1,"keep")}function b2(i,e,t){let n=i.width/2,s=i.samples,r=s.length,o=gn(i,8.5,n+.9),a=o.left.concat(o.right).map(v=>({x:v.x,y:.38,z:v.z,ry:v.ry}));Le(t,new Ye(.55,.76,1.8),new ye({color:10127984,roughness:.95}),a,!0,"keep");let l=zc(e),c=e.buildingColors||["#8c6f5a","#735747","#a3876f"],h=c.map(v=>new ye({color:v,roughness:.9,emissive:16777215,emissiveMap:l,emissiveIntensity:.75})),u=c.map(()=>[]),f=[],d=Math.max(14,Math.round(i.length/12)),g=new Ye(1,1,1);for(let v=0;v<d;v+=1){let b=s[Math.floor(v/d*r)],R=Zi(i,b),I=n+9+v*5%7,Y=7+v*5%5,L=7+v*3%4,N=8+v*11%13,H=b.x+R.x*I,Z=b.z+R.z*I,X=b.heading+(v%3-1)*.08;u[v%c.length].push({x:H,y:N/2,z:Z,ry:X,sx:Y,sy:N,sz:L}),f.push({x:H,y:N+.15+N*.14,z:Z,ry:X+Math.PI/4,sx:Y*.78,sy:N*.32,sz:L*.78})}for(let v=0;v<u.length;v+=1)Le(t,g,h[v],u[v],!1,"keep");Le(t,new Ht(1,1,4),new ye({color:7028528,roughness:.95}),f,!1,"keep");let x=[],p=[],m=Math.max(8,Math.round(i.length/26));for(let v=0;v<m;v+=1){let b=v%2===0?-1:1,R=s[Math.floor(v/m*r)],I=Pt(R,b,n+5.2+v%3*1.1),Y=2.4+v%3*.5;x.push({x:I.x,y:Y*.42,z:I.z,ry:0,sx:1,sy:Y*.85,sz:1}),p.push({x:I.x,y:Y+1,z:I.z,ry:v*.7,sx:2.1,sy:3.2,sz:2.1})}Le(t,new bt(.18,.26,1,5),new ye({color:5980464,roughness:.95}),x,!1,"keep"),Le(t,new Ht(1,1,6),new ye({color:5208634,roughness:.95}),p,!1,"keep");let M=new Ye(.18,4.8,.18),y=new Ye(1,.24,.5),_=new ye({color:3090982,roughness:.8}),A=new ye({color:e.windowColor,emissive:e.windowColor,emissiveIntensity:1.8}),S=Math.max(6,Math.round(i.length/46)),T=[],D=[];for(let v=0;v<S;v+=1){let b=v%2===0?-1:1,R=s[Math.floor(v/S*r)],I=Pt(R,b,n+2.1);T.push({x:I.x,y:2.4,z:I.z,ry:I.ry}),D.push({x:I.x,y:4.85,z:I.z,ry:I.ry})}Le(t,M,_,T,!1,"lampKeep"),Le(t,y,A,D,!1,"lampKeep"),Ki(t,D.map(v=>({x:v.x,y:v.y-.15,z:v.z})),e.windowColor,2.4,.45)}function _2(i,e,t){let n=i.width/2,s=i.samples,r=s.length,o=gn(i,9,n+1),a=[],l=[];o.left.concat(o.right).forEach(R=>{a.push({x:R.x,y:.55,z:R.z,ry:R.ry}),R.k%2===0&&l.push({x:R.x,y:.72,z:R.z,ry:R.ry})}),Le(t,new Ye(.2,1.1,.2),new ye({color:8018490,roughness:.95}),a,!0,"keep"),Le(t,new Ye(.14,.18,3.6),new ye({color:9070660,roughness:.95}),l,!1,"keep");let c=[],h=[],u=Math.max(14,Math.round(i.length/21));for(let R=0;R<u;R+=1){let I=R%2===0?-1:1,Y=s[Math.floor(R/u*r)],L=Pt(Y,I,n+8+R*7%16),N=3.2+R%4*.8;c.push({x:L.x,y:N*.4,z:L.z,ry:0,sx:1,sy:N*.8,sz:1}),h.push({x:L.x,y:N+1.7,z:L.z,ry:R*.6,sx:2.7,sy:4.6,sz:2.7})}Le(t,new bt(.24,.34,1,5),new ye({color:5915184,roughness:.95}),c,!1,"keep"),Le(t,new Ht(1,1,6),new ye({color:4157496,roughness:.95}),h,!1,"keep");let f=new Ht(1,1,7),d=[];for(let R=0;R<12;R+=1){let I=R/12*Math.PI*2+.2,Y=245+R%3*34;d.push({x:i.bounds.cx+Math.sin(I)*Y,y:0,z:i.bounds.cz+Math.cos(I)*Y,ry:0,sx:70+R%4*18,sy:24+R%5*9,sz:70+(R+1)%4*18})}Le(t,f,new ye({color:7182946,roughness:1}),d,!1);let g=[],x=[],p=7;for(let R=0;R<p;R+=1){let I=s[Math.floor((R+.5)/p*r)],Y=Zi(i,I),L=n+26+R*11%22,N=6+R%3*2,H=8+R%2*3,Z=4.2+R%3,X=I.x+Y.x*L,J=I.z+Y.z*L;g.push({x:X,y:Z/2,z:J,ry:I.heading,sx:N,sy:Z,sz:H}),x.push({x:X,y:Z+1.2,z:J,ry:I.heading+Math.PI/4,sx:N*.78,sy:2.4,sz:H*.78})}Le(t,new Ye(1,1,1),new ye({color:10701370,roughness:.95}),g,!1,"keep"),Le(t,new Ht(1,1,4),new ye({color:4865332,roughness:.95}),x,!1,"keep");let m=i.bounds,M=Math.max(m.maxX-m.minX,m.maxZ-m.minZ),y=[],_=[],A=[];for(let R=0;R<8;R+=1){let I=R/8*Math.PI*2+.2,Y=M*.7+55+R%3*20,L=m.cx+Math.sin(I)*Y,N=m.cz+Math.cos(I)*Y,H=30+R%3*6;y.push({x:L,y:H/2,z:N,ry:0,sx:1,sy:H,sz:1}),_.push({x:L,y:H+.6,z:N,ry:0}),A.push({x:L,y:H+.6,z:N,ry:I*2.3,scale:1})}Le(t,new bt(.7,1.3,1,6),new ye({color:15262936,roughness:.7}),y,!1),Le(t,new Ye(.5,.5,.5),new ye({color:14210248,roughness:.6}),_,!1);let S=new Ye(18,.5,.9),T=new ye({color:15921126,roughness:.6}),D=new vn(S,T,A.length*3),v=new Tt,b=0;for(let R=0;R<A.length;R+=1){let I=A[R];for(let Y=0;Y<3;Y+=1)v.position.set(I.x,I.y,I.z),v.rotation.set(0,I.ry,Y/3*Math.PI),v.scale.set(1,1,1),v.translateX(8.4),v.updateMatrix(),D.setMatrixAt(b,v.matrix),b+=1}D.instanceMatrix.needsUpdate=!0,D.computeBoundingSphere(),D.receiveShadow=!0,t.add(D)}function M2(i,e,t){let n=i.width/2,s=i.samples,r=s.length,o=gn(i,10,n+1),a=[];o.left.concat(o.right).forEach(d=>{a.push({x:d.x,y:.65,z:d.z,ry:d.ry})}),Le(t,new Ye(.3,1.3,.3),new ye({color:8013096,roughness:.95}),a,!0,"keep");let l=[],c=Math.max(18,Math.round(i.length/20));for(let d=0;d<c;d+=1){let g=d%2===0?-1:1,x=s[Math.floor(d/c*r)],p=Pt(x,g,n+7+d*7%14),m=1.2+d%4*.55;l.push({x:p.x,y:m*.7,z:p.z,ry:d*.7,sx:m,sy:m*1.1,sz:m*.9})}Le(t,new Wn(1,0),new ye({color:11033654,roughness:1}),l,!1,"keep");let h=[],u=Math.max(14,Math.round(i.length/26));for(let d=0;d<u;d+=1){let g=d%2===0?1:-1,x=s[Math.floor((d+.5)/u*r)],p=Pt(x,g,n+4+d*5%9);h.push({x:p.x,y:.55,z:p.z,ry:d*.9,sx:1.3,sy:1,sz:1.3})}Le(t,new Wn(1,0),new ye({color:7305794,roughness:1}),h,!1);let f=[];for(let d=0;d<12;d+=1){let g=d/12*Math.PI*2+.35,x=225+d%3*32;f.push({x:i.bounds.cx+Math.sin(g)*x,y:16+d%4*6,z:i.bounds.cz+Math.cos(g)*x,ry:d*.5,sx:36+d%4*12,sy:38+d%5*10,sz:32+(d+1)%4*10})}Le(t,new bt(.8,1,1,6),new ye({color:10245684,roughness:1}),f,!1)}function v2(i,e,t){let n=i.width/2,s=i.samples,r=s.length,o=gn(i,9,n+1.1),a=[];o.left.concat(o.right).forEach(x=>{a.push({x:x.x,y:.45,z:x.z,ry:x.ry})}),Le(t,new Ye(.7,.9,2.4),new ye({color:10131082,roughness:.95}),a,!0,"keep");let l=[],c=Math.max(18,Math.round(i.length/22));for(let x=0;x<c;x+=1){let p=x%2===0?-1:1,m=s[Math.floor(x/c*r)],M=Pt(m,p,n+6+x*9%16),y=1.3+x%5*.5;l.push({x:M.x,y:y*.55,z:M.z,ry:x*.8,sx:y,sy:y*.8,sz:y})}Le(t,new Wn(1,0),new ye({color:7433830,roughness:1}),l,!1,"keep");let h=[];for(let x=0;x<10;x+=1){let p=x/10*Math.PI*2+.15,m=58+x%3*22,M=9+x%4*3;h.push({x:i.bounds.cx+Math.sin(p)*m,y:M*.32,z:i.bounds.cz+Math.cos(p)*m,ry:x,sx:M,sy:M*.65,sz:M})}Le(t,new Ht(1,1,7),new ye({color:9407360,roughness:1}),h,!1);let u=[];for(let x=0;x<12;x+=1){let p=x/12*Math.PI*2+.4,m=230+x%3*34;u.push({x:i.bounds.cx+Math.sin(p)*m,y:12+x%3*5,z:i.bounds.cz+Math.cos(p)*m,ry:x*.6,sx:58+x%4*16,sy:24+x%5*8,sz:48+(x+1)%4*14})}Le(t,new bt(.76,1,1,7),new ye({color:8420466,roughness:1}),u,!1);let f=[],d=[],g=8;for(let x=0;x<g;x+=1){let p=s[Math.floor((x+.5)/g*r)],m=Zi(i,p),M=n+5,y=p.x+m.x*M,_=p.z+m.z*M;f.push({x:y,y:4.5,z:_,ry:p.heading}),d.push({x:y,y:9.2,z:_,ry:p.heading})}Le(t,new bt(.16,.24,9,5),new ye({color:5065541,roughness:.7,metalness:.3}),f,!1),Le(t,new Ye(1.8,.45,.7),new ye({color:14210244,emissive:16773314,emissiveIntensity:.5,roughness:.5}),d,!1),Ki(t,d.map(x=>({x:x.x,y:x.y-.3,z:x.z})),"#fff0c8",3.4,.55)}function S2(i,e,t,n,s,r){e.props==="city"?h2(i,e,t):e.props==="coast"?u2(i,e,t):e.props==="mountain"?f2(i,e,t):e.props==="dock"?ud(i,e,t):e.props==="desert"?m2(i,e,t):e.props==="harbor"?g2(i,e,t):e.props==="snow"?x2(i,e,t):e.props==="motorway"?y2(i,e,t):e.props==="oldtown"?b2(i,e,t):e.props==="valley"?_2(i,e,t):e.props==="canyon"?M2(i,e,t):e.props==="quarry"?v2(i,e,t):ud(i,e,t),l2(t,i,e,n);let o=r!==void 0?r:Pc(i,s);o&&d2(t,i,o);let a=jf(i,s);a&&p2(t,a)}function w2(i){for(i.traverse(e=>{let t=e.geometry;t&&!(t.userData&&t.userData.shared)&&t.dispose();let n=Array.isArray(e.material)?e.material:[e.material];for(let s=0;s<n.length;s+=1){let r=n[s];!r||r.userData&&r.userData.shared||(r.map&&!(r.map.userData&&r.map.userData.shared)&&r.map.dispose(),r.emissiveMap&&r.emissiveMap!==r.map&&!(r.emissiveMap.userData&&r.emissiveMap.userData.shared)&&r.emissiveMap.dispose(),r.dispose())}});i.children.length;)i.remove(i.children[0])}function dd(i){let e=new Bi({canvas:i,antialias:!0}),t=window.matchMedia&&window.matchMedia("(pointer: coarse)").matches||window.innerWidth<700,n=Sc(window.devicePixelRatio||1,t,"high");e.setPixelRatio(n),e.outputColorSpace=ut,e.toneMapping=Nr,e.toneMappingExposure=1.25,e.shadowMap.enabled=!0,e.shadowMap.type=pc;let s=new ks;s.background=new Xe(Gs.night),s.fog=new Tr("#0c1426",110,240);let r=new We(new Wi(500,32,16),new pt({color:659219,side:sn,fog:!1,depthWrite:!1}));r.renderOrder=-1,s.add(r);let o=new Qt(62,1,.1,700);o.position.set(0,5.2,-10),o.lookAt(0,1,0);let a=new Bs(13229292,1316634,1.05);s.add(a);let l=new Ai(16773328,2.4);l.position.set(38,62,26),l.castShadow=!0;let c=new Ai(10475775,.5);c.position.set(-38,42,-26),s.add(c);let h=t?1024:2048;l.shadow.mapSize.set(h,h),l.shadow.camera.near=1,l.shadow.camera.far=280,l.shadow.camera.left=-64,l.shadow.camera.right=64,l.shadow.camera.top=64,l.shadow.camera.bottom=-64,l.shadow.bias=-6e-4,l.shadow.normalBias=.022,l.shadow.radius=2.4,l.shadow.camera.updateProjectionMatrix(),s.add(l);let u=new Tt;s.add(u),l.target=u;let f=new B(38,62,26),d=NaN,g=NaN;function x(E,O){E===d&&O===g||(d=E,g=O,u.position.set(E,0,O),l.position.set(E+f.x,f.y,O+f.z),u.updateMatrixWorld(),l.updateMatrixWorld())}let p=new ye({color:2830131,roughness:.96,metalness:.02}),m=new We(new Bt(ad,ad),p);m.rotation.x=-Math.PI/2,m.receiveShadow=!0,s.add(m);let M=null,y=null,_=null,A=null,S=0,T=null,D=null,v=0,b=!1,R=.5,I=[],Y=null,L=0,N=Ac(0),H=[],Z=null,X=null,J=1;function q(){let E=!b&&v<1;y&&y.traverse(function(O){O.userData&&O.userData.lux&&(O.visible=E)}),c.intensity=E?R:0}function G(){N=Ac(L);for(let E=0;E<I.length;E+=1){let O=I[E],Q=N[O.key]!=null?N[O.key]:N.keep;O.mesh.count=Ur(O.total,Q)}if(Y&&Y.applyProfile(N),_){let E=rd(_.kind,_.count,_.splashCount,N.weatherKeep);_.streaksActive=E.streaks,_.splashActive=E.splashes,_.pointsActive=E.points,_.object.geometry.setDrawRange(0,E.drawn)}}function ne(E,O){if(!E||!E.theme)return;let Q=Qf(E,O),ee=ma(Q);_=null,A=null,T=null,D=null,I=[],Y=null,H=[],Z=Q,X=ee,J=1,y&&(s.remove(y),w2(y)),r.material.map=cd(Q,ee,1),r.material.color.set("#ffffff"),r.material.needsUpdate=!0;let fe=Pc(E,O),xe=fe&&fe.kind==="rain"?.84:fe&&fe.kind==="snow"?.9:1;s.background=new Xe(Q.sky),s.fog=new Tr(Q.fog,Q.fogNear,Q.fogFar*xe),e.toneMappingExposure=ee.exposure,a.color.set(Q.hemiSky),a.groundColor.set(Q.hemiGround),a.intensity=Q.hemiInt,l.color.set(Q.sunColor),l.intensity=Q.sunInt,f.set(Q.sunPos[0],Q.sunPos[1],Q.sunPos[2]),d=NaN,g=NaN,x(E.start?E.start.x:E.bounds.cx,E.start?E.start.z:E.bounds.cz),R=ee.fill,c.color.set(ee.secondary),c.intensity=R,c.position.set(-Q.sunPos[0],42,-Q.sunPos[2]),M=Qy(Q),p.map=M,p.color.set("#ffffff"),p.needsUpdate=!0,y=new Dt,y.userData={},y.add(c2(E,Q,ee)),Hr=I,va=H,Uc=E.bounds,S2(E,Q,y,ee,O,fe),Hr=null,Y=sd(E,Q,O),y.add(Y.group),T=Y.group.userData.animate||null,va=null,Uc=null,Y.group.traverse(function(Se){!Se.isMesh&&!Se.isPoints||(Se.isInstancedMesh?Se.boundingSphere||Se.computeBoundingSphere():Se.geometry&&!Se.geometry.boundingSphere&&Se.geometry.computeBoundingSphere(),H.push(Se))}),s.add(y),_=y.userData.weather||null,A=y.userData.spray||null,S=performance.now(),q(),G()}function K(){let E=window.innerWidth,O=window.innerHeight;e.setSize(E,O,!1),o.aspect=E/O,o.updateProjectionMatrix()}function z(E){v=Math.max(0,E||0),q(),L=Math.max(0,Math.min(3,Math.round(Number.isFinite(E)?E:0))),G();let O=wc(L);Z&&O.skyDetail!==J&&(J=O.skyDetail,r.material.map=cd(Z,X,J),r.material.needsUpdate=!0);let Q=O.pixelRatio>=2?n:Math.min(n,1);Math.abs(e.getPixelRatio()-Q)>1e-6&&(e.setPixelRatio(Q),K());let ee=O.shadows&&j;e.shadowMap.enabled!==ee&&(e.shadowMap.enabled=ee,l.castShadow=ee,s.traverse(function(fe){if(!fe.material)return;let xe=Array.isArray(fe.material)?fe.material:[fe.material];for(let Se=0;Se<xe.length;Se+=1)xe[Se].needsUpdate=!0}))}let ae=0,_e=.5;function he(E,O){ae=Math.max(ae,E),O!=null&&(_e=Math.max(_e,O))}let Me=new B,Ce=!1,Pe=0,qe=0;function F(E,O,Q,ee){let fe=ee||{},xe=Math.sin(E.heading),Se=Math.cos(E.heading),le=Q&&!!fe.nitro,Ke=fe.throttle||0,Ne=O>0?O:0;if(Q&&Ne>0){let k=Lf(E.speed,Ke),we=k>Pe?9:3.2;Pe+=(k-Pe)*(1-Math.exp(-we*Ne))}else Q||(Pe=0);let be=le?1.15:0,V=9.5+(Q?If(E.speed,le,Pe)+be:0),Ie=Q?Df(E.speed,le):6.75,de=Ne>0?1-Math.exp(-Ie*Ne):1;o.position.x+=(E.x-xe*V-o.position.x)*de,o.position.z+=(E.z-Se*V-o.position.z)*de,o.position.y+=(4.7+(Q?Vs(E.speed)*.28:0)-o.position.y)*de;let Be=Q?Nf(E.speed,le):7.5,Ge=E.x+xe*Be,Fe=E.z+Se*Be;if(!Ce)Me.set(Ge,1.15,Fe),Ce=!0;else{let k=Ne>0?1-Math.exp(-12*Ne):1;Me.x+=(Ge-Me.x)*k,Me.y+=(1.15-Me.y)*k,Me.z+=(Fe-Me.z)*k}o.lookAt(Me),x(Me.x,Me.z);let ge=Q?Pf(E.speed,le,!!fe.rush)+(le?9:0):62;if(o.fov+=(ge-o.fov)*de,o.updateProjectionMatrix(),Q&&ae>0){ae-=O;let k=Math.min(.5,ae)*_e;o.position.x+=(Math.random()-.5)*k,o.position.y+=(Math.random()-.5)*k}else Q||(ae=0);if(Q&&Ne>0){let k=Vs(E.speed);if(k>.45){let we=(k-.45)/.55,Re=we*we*(le?.06:.03);qe+=Ne,o.position.y+=Math.sin(qe*41)*Re,o.position.x+=Math.cos(qe*33)*Re*.5}}Ae(E,Ne,Q)}function Ae(E,O,Q){if(!A)return;let ee=A,fe=ee.points.geometry.attributes.position,xe=fe.array,Se=ee.vel,le=ee.life,Ke=!1;if(O>0)for(let be=0;be<ee.count;be+=1){if(le[be]<=0)continue;le[be]-=O;let V=be*3;le[be]<=0?(xe[V]=0,xe[V+1]=-500,xe[V+2]=0):(xe[V]+=Se[V]*O,xe[V+1]+=Se[V+1]*O,xe[V+2]+=Se[V+2]*O,Se[V+1]-=2.4*O,Se[V]*=1-1.6*O,Se[V+2]*=1-1.6*O),Ke=!0}let Ne=E?Math.abs(E.speed||0):0;if(Q&&O>0&&E&&Ne>5){let be=Math.abs(E.driftAngle||0),V=!!E.drifting||be>.2,Ie=16+Ne*4+(V?60:0),de=od(ee.carry,Ie,O,6);ee.carry=de.carry;let Be=de.n;if(Be>0){let Ge=Math.sin(E.heading),Fe=Math.cos(E.heading),ge=Math.cos(E.heading),k=-Math.sin(E.heading),we=E.driftAngle>=0?1:-1,Re=1.2+Ne*.05;for(let Ve=0;Ve<Be;Ve+=1){let He=ee.next;ee.next=(ee.next+1)%ee.count;let tt=He*3,ot=Ve%2===0?-1:1;xe[tt]=E.x-Ge*1.75+ge*ot*.72,xe[tt+1]=.08,xe[tt+2]=E.z-Fe*1.75+k*ot*.72;let ft=ot*.5+we*be*2.2;Se[tt]=-Ge*Re+ge*ft+(E.vx||0)*.1+(Math.random()-.5)*1.2,Se[tt+1]=.9+Math.random()*1.1,Se[tt+2]=-Fe*Re+k*ft+(E.vz||0)*.1+(Math.random()-.5)*1.2,le[He]=ee.spec.life*(.7+Math.random()*.5)}Ke=!0}}Ke&&(fe.needsUpdate=!0)}function te(E,O){if(!_||!(E>0))return;let Q=o.position,ee=_.spec,fe=_.object.geometry.attributes.position,xe=fe.array,Se=_.speed;if(_.kind==="rain"){let le=_.height,Ke=_.driftX,Ne=_.driftZ,be=Math.sqrt(Ke*Ke+Se*Se+Ne*Ne)||1,V=(ee.streak||.5)/be,Ie=_.splashMax,de=_.splashLife;for(let Be=0;Be<_.splashActive;Be+=1){let Ge=(_.count+Be)*6,Fe=de[Be]+E;if(Fe>=Ie){Fe=0;let ge=Q.x+(Math.random()-.5)*20,k=Q.z+(Math.random()-.5)*24;xe[Ge]=ge,xe[Ge+2]=k,xe[Ge+3]=ge,xe[Ge+5]=k,xe[Ge+1]=.03,xe[Ge+4]=.03}de[Be]=Fe,xe[Ge+4]=.03+Math.sin(Math.PI*Math.min(1,Fe/Ie))*.16}for(let Be=0;Be<_.streaksActive;Be+=1){let Ge=Be*6,Fe=.82+Be*7%10*.036,ge=zr(xe[Ge]+Ke*E,Q.x,_.width),k=xe[Ge+1]-Se*Fe*E,we=zr(xe[Ge+2]+Ne*E,Q.z,_.depth);k<.02&&(k+=le),xe[Ge]=ge,xe[Ge+1]=k,xe[Ge+2]=we,xe[Ge+3]=ge-Ke*V,xe[Ge+4]=k+Se*Fe*V,xe[Ge+5]=we-Ne*V}}else{let le=_.height,Ke=_.driftX,Ne=_.driftZ,be=_.sway;for(let V=0;V<_.pointsActive;V+=1){let Ie=V*3,de=.72+V*5%9*.07,Be=be?Math.sin(O*.9+V*.7)*be:0,Ge=zr(xe[Ie]+(Ke+Be)*E,Q.x,_.width),Fe=xe[Ie+1]-Se*de*E,ge=zr(xe[Ie+2]+Ne*E,Q.z,_.depth);Fe<.05&&(Fe+=le),xe[Ie]=Ge,xe[Ie+1]=Fe,xe[Ie+2]=ge}}fe.needsUpdate=!0}function me(E,O,Q){o.position.set(E.x,E.y,E.z),Me.set(O.x,O.y,O.z),Ce=!0,o.lookAt(Me),x(O.x,O.z),Q!=null&&o.fov!==Q&&(o.fov=Q,o.updateProjectionMatrix())}function ue(){return{x:o.position.x,y:o.position.y,z:o.position.z,fov:o.fov}}function Ue(){let E=s.fog&&s.fog.far?s.fog.far:240;for(let O=0;O<H.length;O+=1){let Q=H[O];if(Q.userData&&Q.userData.lux)continue;if(!Q.isInstancedMesh&&Q.geometry&&Q.geometry.drawRange&&Q.geometry.drawRange.count===0){Q.visible=!1;continue}let ee=Q.isInstancedMesh?Q.boundingSphere:Q.geometry&&Q.geometry.boundingSphere;if(!ee)continue;let fe=E+ee.radius,xe=ee.center.x-o.position.x,Se=ee.center.z-o.position.z;Q.visible=xe*xe+Se*Se<=fe*fe}}function De(E){D=E?{lit:Math.max(0,Math.min(5,E.lit|0)),green:!!E.green}:null,T&&T(performance.now()/1e3,D)}function C(){try{typeof e.compile=="function"&&e.compile(s,o)}catch{}e.render(s,o),S=performance.now()}function w(){Ue();let E=performance.now(),O=Math.min(.05,(E-S)/1e3);S=E,T&&T(E/1e3,D),te(O,E/1e3),e.render(s,o)}let j=!0;function ve(E){b=E==="low";let O=Tf(e,l,E,window.devicePixelRatio||1,t);return q(),O.shadows!==j&&(s.traverse(function(Q){if(!Q||!Q.material)return;(Array.isArray(Q.material)?Q.material:[Q.material]).forEach(function(fe){fe.needsUpdate=!0})}),j=O.shadows),O}return K(),{renderer:e,scene:s,camera:o,resize:K,follow:F,shake:he,render:w,setTrack:ne,setStartLights:De,setQuality:ve,setEffectsLevel:z,prewarm:C,setCameraPose:me,getCameraPose:ue}}var Bc={engineForce:15,engineForceMul:1,brakeForce:26,reverseForce:8,drag:.011,rolling:.35,grip:7.5,gripMul:1,gripHandbrake:1.15,gripHandbrakeMul:1,steerRate:1.75,steerRateMul:1,steerSpeedRef:6,steerHighSpeedCut:.35,steerCutMul:1,handbrakeTurn:1.66,assistAngle:.54,assistGain:3.2,assistMax:1.2,assistGripHandbrakeMul:.84,assistDriftMinAngleMul:.72,assistDriftMinSpeedMul:.9,assistEngineForceMul:1.08,assistBrakeForceMul:1.1,assistSteerRateMul:1.08,assistSteerCutMul:.84,driftMinSpeed:5,driftMinAngle:.22,driftMaxAngle:.9,driftMaxSpeed:26,scorePerSecond:138,multiplierEvery:1.4,multiplierMax:8,chainGrace:.32,cleanExitBonus:1.18,cleanExitMinTime:.6,cleanExitPulse:2.4,runSeconds:90,crashSpeed:4,crashLock:.32,slowMoDuration:.32,slowMoScale:.35,nitroForce:18,nitroBurst:1.8,nitroCooldown:1.6,nitroStartCharge:.6,nitroFillDrift:.34,nitroFillNearMiss:.22,nearMissDistance:3.4,nearMissWall:.95,nearMissMinSpeed:8,nearMissCooldown:.9,nearMissHold:.06,countdownSeconds:3,countdownGoHold:.5,starThresholds:[5e3,3e4,7e4],arenaRadius:55,carRadius:1.4,carLength:4,carWidth:2,colors:{car:"#e23b2e",carDark:"#8e1f15",ground:"#1b212c",lines:"#222a38",accent:"#ffb703",sky:"#070b16",fog:"#0a1020"}};var pd={bodyW:2,bodyH:.55,bodyL:4,bodyY:.62,noseW:1.9,noseH:.28,noseD:.7,noseY:.48,cabinW:1.62,cabinH:.52,cabinL:1.75,cabinZ:-.15,cabinY:1.12,roofW:1.66,roofH:.12,roofL:1.55,roofY:1.42,spoilerOn:!0,spoilerW:1.85,spoilerH:.1,spoilerD:.42,spoilerY:1.12,spoilerZ:-1.9,spoilerStandX:.6,lightX:.62,lightY:.66,lightW:.42,lightH:.16,lightD:.08,wheelX:.96,wheelZ:1.34,wheelY:.38,wheelScale:1};var T2={city:[9800,11500,13300],coast:[6800,8600,10400],mountain:[1900,2500,3150],dock:[6900,7700,8500],desert:[5200,5700,6200],harbor:[6200,7500,8900],snow:[2050,2650,3250],motorway:[3350,3650,3950],oldtown:[2100,3e3,3950],valley:[1600,1750,1850],canyon:[610,800,1e3],quarry:[2e3,2400,2850]};function A2(i,e,t,n,s){let r=s*s,o=r*s,a=.5*(2*e[0]+(-i[0]+t[0])*s+(2*i[0]-5*e[0]+4*t[0]-n[0])*r+(-i[0]+3*e[0]-3*t[0]+n[0])*o),l=.5*(2*e[1]+(-i[1]+t[1])*s+(2*i[1]-5*e[1]+4*t[1]-n[1])*r+(-i[1]+3*e[1]-3*t[1]+n[1])*o);return[a,l]}function E2(i,e=16){let t=i.length,n=[];for(let l=0;l<t;l+=1){let c=i[(l-1+t)%t],h=i[l],u=i[(l+1)%t],f=i[(l+2)%t];for(let d=0;d<e;d+=1)n.push(A2(c,h,u,f,d/e))}let s=n.length,r=[],o=0;for(let l=0;l<s;l+=1){let c=n[(l-1+s)%s],h=n[(l+1)%s],u=h[0]-c[0],f=h[1]-c[1],d=Math.hypot(u,f)||1;l>0&&(o+=Math.hypot(n[l][0]-n[l-1][0],n[l][1]-n[l-1][1]));let g=u/d,x=f/d;r.push({x:n[l][0],z:n[l][1],tx:g,tz:x,heading:Math.atan2(g,x),s:o})}let a=o+Math.hypot(n[0][0]-n[s-1][0],n[0][1]-n[s-1][1]);return{samples:r,length:a}}function R2(i){let{samples:e,length:t}=E2(i.layout,i.segments||16),n=e.length,s=1/0,r=-1/0,o=1/0,a=-1/0;for(let p=0;p<n;p+=1)s=Math.min(s,e[p].x),r=Math.max(r,e[p].x),o=Math.min(o,e[p].z),a=Math.max(a,e[p].z);let l=i.width/2,c={minX:s-l,maxX:r+l,minZ:o-l,maxZ:a+l,cx:(s+r)/2,cz:(o+a)/2},h=n-4;for(let p=0;p<n;p+=1)if(e[p].s>=t-6){h=p;break}let u=e[h],f=e[0],d={x:u.x,z:u.z,heading:u.heading},g={x:f.x,z:f.z,heading:f.heading,index:0},x=[.25,.5,.75].map(p=>Math.floor(n*p));return{...i,starThresholds:T2[i.id]||Bc.starThresholds,samples:e,length:t,bounds:c,start:d,finish:g,checkpoints:x,startIndex:h}}var C2=[{id:"city",name:"NEON DISTRICT",subtitle:"Night streets",difficulty:{level:1,label:"Easy"},unlockScore:0,width:15,layout:[[-56,-34],[-18,-40],[22,-34],[52,-36],[64,-12],[54,16],[26,22],[6,14],[-10,26],[-38,36],[-64,22],[-72,-8]],tuning:{engineForce:15,grip:7.5,gripHandbrake:1.2,steerRate:1.78,steerHighSpeedCut:.35,gripLossSpeed:26},theme:{sky:"#060a12",skyTop:"#02040a",fog:"#0a0f1a",fogNear:90,fogFar:230,ground:"#12161d",shoulder:"#1b2028",road:"#24272e",roadLine:"#e8e2c8",centerLine:"#f2b705",hemiSky:"#8fa6d6",hemiGround:"#12141a",hemiInt:.8,sunColor:"#bcd2ff",sunInt:1.2,sunPos:[40,72,24],accent:"#f2b705",props:"city",surface:"asphalt",mood:"night",night:!0,buildingColors:["#131a2a","#1a1f2e","#0f1622"],windowColor:"#ffd27a"}},{id:"coast",name:"SUNSET COAST",subtitle:"Coastal road at sunset",difficulty:{level:2,label:"Medium"},unlockScore:12610,width:13,layout:[[-84,-22],[-58,-40],[-22,-44],[16,-40],[50,-30],[74,-10],[76,14],[52,30],[22,30],[2,20],[-22,22],[-46,36],[-72,30],[-88,6]],tuning:{engineForce:15.5,grip:7,gripHandbrake:1.15,steerRate:1.89,steerHighSpeedCut:.36,gripLossSpeed:20},theme:{sky:"#e9a36c",skyTop:"#2c4f7c",fog:"#e9a36c",fogNear:120,fogFar:290,ground:"#12505e",shoulder:"#d8c08f",road:"#3a3b3d",roadLine:"#f5efe0",centerLine:"#f2b705",hemiSky:"#ffe0b8",hemiGround:"#1a3f4a",hemiInt:.95,sunColor:"#ffb060",sunInt:2.6,sunPos:[-90,34,-30],accent:"#ff8a3c",props:"coast",surface:"asphalt",mood:"sunset"}},{id:"mountain",name:"RIDGE PASS",subtitle:"Mountain pass",difficulty:{level:3,label:"Hard"},unlockScore:9860,width:10,layout:[[-64,-24],[-38,-40],[-8,-32],[16,-42],[42,-32],[66,-14],[62,14],[36,18],[14,8],[-6,20],[-26,34],[-54,30],[-74,6]],tuning:{engineForce:14.8,grip:6.4,gripHandbrake:1.05,steerRate:2,steerHighSpeedCut:.38,gripLossSpeed:15},theme:{sky:"#9bbbd6",skyTop:"#3d6a96",fog:"#b9cfe0",fogNear:110,fogFar:270,ground:"#d7e2e8",shoulder:"#aab8c0",road:"#33383d",roadLine:"#f4f7f8",centerLine:"#f2b705",hemiSky:"#e8f2ff",hemiGround:"#586470",hemiInt:1,sunColor:"#fff4e0",sunInt:2.5,sunPos:[50,82,-30],accent:"#5cc8ff",props:"mountain",surface:"asphalt",mood:"alpine"}},{id:"dock",name:"DOCKYARD RUN",subtitle:"Industrial dock",difficulty:{level:4,label:"Expert"},unlockScore:2970,width:12,layout:[[-78,-26],[-42,-38],[-4,-34],[34,-38],[70,-28],[84,0],[66,24],[38,18],[16,34],[-14,40],[-42,28],[-64,34],[-84,6]],tuning:{engineForce:16,grip:6,gripHandbrake:1,steerRate:2.05,steerHighSpeedCut:.4,gripLossSpeed:12},theme:{sky:"#4b3540",skyTop:"#1c1a2e",fog:"#4b3540",fogNear:100,fogFar:250,ground:"#3b3d3f",shoulder:"#4a4b4d",road:"#2e3033",roadLine:"#e6d9b8",centerLine:"#ffb000",hemiSky:"#ffc590",hemiGround:"#231f24",hemiInt:.85,sunColor:"#ff9c5a",sunInt:1.9,sunPos:[-60,42,30],accent:"#ff9f1c",props:"dock",surface:"concrete",mood:"dusk",containerColors:["#b83b2f","#1f6f8b","#d98c1f","#2d6a4f","#6b7280"]}},{id:"desert",name:"DUST HIGHWAY",subtitle:"Desert highway",difficulty:{level:5,label:"Pro"},unlockScore:8140,width:16,layout:[[-118,-34],[-76,-50],[-26,-48],[24,-50],[74,-46],[112,-30],[128,-4],[116,26],[84,38],[44,40],[0,36],[-46,40],[-94,36],[-124,14]],tuning:{engineForce:16.2,grip:6.8,gripHandbrake:1.1,steerRate:1.73,steerHighSpeedCut:.3,gripLossSpeed:22},theme:{sky:"#e07a4a",skyTop:"#2a1d4a",fog:"#d98a5a",fogNear:130,fogFar:320,ground:"#b8703e",shoulder:"#d9a05f",road:"#3a3438",roadLine:"#f7e7c4",centerLine:"#f2b705",hemiSky:"#ffd0a0",hemiGround:"#6b3b2a",hemiInt:.9,sunColor:"#ff9a4a",sunInt:2.2,sunPos:[-120,26,-40],accent:"#ff7a3c",props:"desert",surface:"sand",mood:"sunset"}},{id:"harbor",name:"RAIN HARBOR",subtitle:"Rain-soaked harbor",difficulty:{level:6,label:"Elite"},unlockScore:5870,width:14,layout:[[-84,-30],[-52,-44],[-18,-36],[12,-44],[46,-40],[78,-24],[90,-2],[74,20],[46,16],[18,28],[-12,38],[-44,30],[-66,36],[-88,12]],tuning:{engineForce:15.3,grip:5.6,gripHandbrake:.95,steerRate:2.11,steerHighSpeedCut:.41,gripLossSpeed:10},theme:{sky:"#16232e",skyTop:"#070d16",fog:"#1a2a36",fogNear:70,fogFar:200,ground:"#182229",shoulder:"#243039",road:"#1b2228",roadLine:"#dfe9ef",centerLine:"#f2c94c",hemiSky:"#9fc4dd",hemiGround:"#121a20",hemiInt:.78,sunColor:"#9fc6ff",sunInt:1,sunPos:[30,70,-20],accent:"#4ad7ff",props:"harbor",surface:"wet",mood:"rain",night:!0,wet:!0,roadRoughness:.16,roadMetalness:.62,lightColor:"#bfe8ff",windowColor:"#b9e6ff",containerColors:["#25455a","#1b5f73","#8a3a2f","#3a4a56","#b9862f"],buildingColors:["#182732","#1d303c","#12202b"]}},{id:"snow",name:"FROST PASS",subtitle:"Snow pass",difficulty:{level:7,label:"Master"},unlockScore:8440,width:9,layout:[[-72,-32],[-44,-46],[-14,-38],[14,-46],[44,-40],[68,-24],[66,-2],[42,10],[18,4],[0,18],[-18,34],[-44,30],[-58,14],[-76,22],[-88,4],[-84,-16]],tuning:{engineForce:14.5,grip:4.4,gripHandbrake:.85,steerRate:1.92,steerHighSpeedCut:.37,gripLossSpeed:6},theme:{sky:"#c9d9e8",skyTop:"#6f8fb0",fog:"#d7e3ee",fogNear:80,fogFar:230,ground:"#e8eff4",shoulder:"#cfdbe3",road:"#3b4249",roadLine:"#f4f8fb",centerLine:"#f2b705",hemiSky:"#f2f8ff",hemiGround:"#6c7c8a",hemiInt:1,sunColor:"#eaf4ff",sunInt:1.7,sunPos:[40,60,-50],accent:"#3fa9f5",props:"snow",surface:"snow",mood:"snow",snow:!0}},{id:"motorway",name:"NIGHT RING",subtitle:"Motorway ring at night",difficulty:{level:8,label:"Legend"},unlockScore:3070,width:18,layout:[[-128,-30],[-86,-50],[-32,-58],[26,-58],[78,-50],[116,-32],[136,-2],[130,28],[102,46],[58,54],[6,52],[-46,54],[-94,44],[-128,22],[-138,-6]],tuning:{engineForce:17,grip:8.2,gripHandbrake:1.25,steerRate:1.62,steerHighSpeedCut:.28,gripLossSpeed:18},theme:{sky:"#05070f",skyTop:"#02030a",fog:"#070b18",fogNear:100,fogFar:280,ground:"#0e1218",shoulder:"#181e28",road:"#1a1e26",roadLine:"#e8edf2",centerLine:"#ffcc33",hemiSky:"#7f9cd6",hemiGround:"#0b0e14",hemiInt:.72,sunColor:"#a8c0ff",sunInt:1,sunPos:[60,90,30],accent:"#ff2e88",props:"motorway",surface:"concrete",mood:"night",night:!0,windowColor:"#bfe0ff",buildingColors:["#101626","#151b2a","#0b101d"]}}],md=[{id:"oldtown",name:"OLD TOWN",subtitle:"Tight market streets",difficulty:{level:9,label:"Ace"},unlockScore:3750,width:11,tuning:{engineForce:15.2,grip:8.4,gripHandbrake:1.28,steerRate:2.22,steerHighSpeedCut:.44,gripLossSpeed:14},theme:{sky:"#d9a05f",skyTop:"#2d5781",fog:"#d8b389",fogNear:55,fogFar:190,ground:"#7c6a52",shoulder:"#b49c7a",road:"#3b3a3d",roadLine:"#f4ead4",centerLine:"#f2b705",hemiSky:"#ffe4c2",hemiGround:"#40352b",hemiInt:.95,sunColor:"#ffd2a0",sunInt:2.3,sunPos:[-70,45,40],accent:"#d9532f",props:"oldtown",surface:"cobble",mood:"morning",buildingColors:["#8c6f5a","#735747","#a3876f"],windowColor:"#ffe0a6"}},{id:"valley",name:"SUNRISE VALLEY",subtitle:"Fast sweepers at dawn",difficulty:{level:10,label:"Mythic"},unlockScore:3760,width:17,tuning:{engineForce:17.6,grip:8,gripHandbrake:1.2,steerRate:1.5,steerHighSpeedCut:.24,gripLossSpeed:30},theme:{sky:"#f0a58a",skyTop:"#3a4f86",fog:"#e8c4b2",fogNear:110,fogFar:330,ground:"#5d8a4a",shoulder:"#95a36c",road:"#3c3d40",roadLine:"#f5f1e6",centerLine:"#f2c14e",hemiSky:"#ffe6d0",hemiGround:"#33482c",hemiInt:1,sunColor:"#ffd7b0",sunInt:2.2,sunPos:[100,50,30],accent:"#2f9e8f",props:"valley",surface:"asphalt",mood:"dawn",buildingColors:["#8c5a45","#6e4936","#a36e52"],windowColor:"#ffe0a6"}},{id:"canyon",name:"RED CANYON",subtitle:"Tight rock switchbacks",difficulty:{level:11,label:"Apex"},unlockScore:1770,width:10.4,tuning:{engineForce:15.2,grip:8.4,gripHandbrake:1.28,steerRate:2.22,steerHighSpeedCut:.44,gripLossSpeed:21},theme:{sky:"#e8a15c",skyTop:"#3f5f9e",fog:"#e2b07e",fogNear:90,fogFar:260,ground:"#a65932",shoulder:"#c98a55",road:"#45403c",roadLine:"#f7ead2",centerLine:"#ffd166",hemiSky:"#ffe2c2",hemiGround:"#5a2d1c",hemiInt:.98,sunColor:"#ffd09a",sunInt:2.35,sunPos:[-80,52,34],accent:"#d9822b",props:"canyon",surface:"sand",mood:"canyon",buildingColors:["#9c5530","#b76a3e","#7f4328"],windowColor:"#ffe0a6"}},{id:"quarry",name:"STONE QUARRY",subtitle:"Wide pit with a blind hairpin",difficulty:{level:12,label:"Icon"},unlockScore:940,width:12.5,tuning:{engineForce:16.4,grip:8.3,gripHandbrake:1.22,steerRate:1.98,steerHighSpeedCut:.36,gripLossSpeed:16},theme:{sky:"#9c9a8a",skyTop:"#4a5866",fog:"#a9a89c",fogNear:95,fogFar:260,ground:"#7d7a70",shoulder:"#a19d8f",road:"#4a4a4a",roadLine:"#f1efe6",centerLine:"#e8c547",hemiSky:"#e6e4d8",hemiGround:"#3a3833",hemiInt:.94,sunColor:"#f2ead8",sunInt:2,sunPos:[70,62,-20],accent:"#e0a83c",props:"quarry",surface:"gravel",mood:"quarry",buildingColors:["#77746a","#8c887b","#615f58"],windowColor:"#ffe6b0"}}];function P2(i){return{...i,extra:!0,pending:!0}}var Ib=md.map(function(i){return i.id}),Hc=C2.map(R2).concat(md.map(P2));var Nb=Object.freeze({left:"a",right:"d",accelerate:"w",brake:"s",drift:"space",nitro:"shift"});var Ub=Object.freeze({A:0,B:1,X:2,Y:3,LB:4,RB:5,LT:6,RT:7,BACK:8,START:9});var I2=3;var Hb=Object.freeze({version:I2,credits:"mirror of save.credits",done:"map of event id to { score, credits, stars, bestTime }",daily:"today's daily result or null",weekly:"this week's weekly event result or null"});var L2=10,Xb=1/L2;var D2=[{id:"stock",name:"Factory",price:0,color:null,dark:null},{id:"rally-red",name:"Rally red",price:350,color:"#c1121f",dark:"#75020c"},{id:"sunburst",name:"Sunburst",price:450,color:"#f2c21a",dark:"#8c6a04"},{id:"electric",name:"Electric",price:550,color:"#2f7fd8",dark:"#16467e"},{id:"midnight",name:"Midnight",price:700,color:"#1b2026",dark:"#080a0c"},{id:"pearl",name:"Pearl",price:800,color:"#e8edf1",dark:"#8f9aa2"},{id:"lime",name:"Lime",price:900,color:"#8fd14f",dark:"#426b1c"},{id:"hot-pink",name:"Hot pink",price:1050,color:"#f0549e",dark:"#8d1f57"},{id:"burnt",name:"Burnt orange",price:1200,color:"#ff7a1a",dark:"#9e3c06"},{id:"ice",name:"Ice cyan",price:1400,color:"#26c6da",dark:"#0d6570"},{id:"royal",name:"Royal purple",price:1650,color:"#8b5cf6",dark:"#41228c"},{id:"gunmetal",name:"Gunmetal",price:2e3,color:"#5b6570",dark:"#2b3238"}],gd={"sprint-lite":[{id:"candy-teal",name:"Candy teal",price:1500,color:"#14cfae",dark:"#076b59"},{id:"lemon",name:"Lemon",price:1500,color:"#f6e05e",dark:"#8a7d12"}],"iron-bull":[{id:"crimson-chrome",name:"Crimson chrome",price:1500,color:"#b3122a",dark:"#5c0714"},{id:"brass",name:"Brass",price:1500,color:"#c9a227",dark:"#6f5710"}]},N2=[{id:"stock",name:"Factory",color:"#b9c3ca",metalness:.8,roughness:.35,radius:1},{id:"sport",name:"Sport",color:"#e9eff3",metalness:.92,roughness:.2,radius:1.15},{id:"dark",name:"Shadow",color:"#252b30",metalness:.65,roughness:.5,radius:1.05},{id:"gold",name:"Gold",color:"#f2b705",metalness:.9,roughness:.25,radius:.95}];function Gc(i,e){for(let t=0;t<i.length;t+=1)if(i[t].id===e)return i[t];return null}function xd(i){let e=Gc(D2,i);if(e)return e;let t=Object.keys(gd);for(let n=0;n<t.length;n+=1){let s=Gc(gd[t[n]],i);if(s)return s}return null}function yd(i){return Gc(N2,i)}var bd=6,k2=15,U2=13,$b={free:{label:"Free run",blurb:"90 seconds. Solo drift run, no opponents.",intro:"90 seconds alone on the lot. No rivals or traffic. Slide, build the chain, bank it.",overTitle:"Run complete",scoreLabel:"Run score",resultLabel:"Best score"},timeAttack:{label:"Time attack",blurb:"One lap. Beat the target time, no opponents.",intro:"One lap against the clock. No rivals or traffic. Beat the target time.",overTitle:"Lap over",scoreLabel:"Lap score",resultLabel:"Best lap"},checkpointRush:{label:"Checkpoint rush",blurb:"Reach gates to add seconds before time runs out. Reach "+bd+" gates to win.",intro:"Start with "+k2+" seconds. Each gate adds "+U2+" more. Reach "+bd+" gates to win.",overTitle:"Rush over",scoreLabel:"Rush score",resultLabel:"Best run"},elimination:{label:"Elimination",blurb:"Keep the rival behind you for 90 seconds.",intro:"Keep the rival behind you for 90 seconds. If it passes, you lose.",overTitle:"Duel over",scoreLabel:"Duel score",resultLabel:"Best duel"},knockout:{label:"Knockout",blurb:"Eight cars. Last car each lap is out.",intro:"Eight cars on the grid. Last car each lap is out. Be the last one left.",overTitle:"Knockout done",scoreLabel:"Race score",resultLabel:"Best place"},rush:{label:"Rush",blurb:"Heavy traffic. Score with speed and close passes.",intro:"60 seconds in heavy traffic. Speed and close passes score. A crash costs your chain.",overTitle:"Rush run over",scoreLabel:"Rush points",resultLabel:"Best Rush run"}};var jb=Object.freeze({city:24.94,coast:26.27,mountain:32.36,dock:32.33,desert:29.33,harbor:29.79,snow:39.78,motorway:29.5,oldtown:40.46,valley:36.48,canyon:49.2,quarry:43.97});var F2=Object.freeze([Object.freeze({id:"easy",name:"Easy",rivalScoreScale:.84,rivalSkillShift:-.08,rivalPaceShift:-.35,blurb:"Rivals score 16% less, run slower and drive with less skill."}),Object.freeze({id:"normal",name:"Normal",rivalScoreScale:1,rivalSkillShift:0,rivalPaceShift:0,blurb:"Standard rivals. Your scoring and cash stay the same at every level."}),Object.freeze({id:"hard",name:"Hard",rivalScoreScale:1.2,rivalSkillShift:.08,rivalPaceShift:.4,blurb:"Rivals score 20% more, run faster and drive sharper. You need more points to win; cash stays the same."})]),e_=Object.freeze(F2.map(i=>i.id));var q_=Object.freeze(["version","tutorialDone","credits","owned","selected","upgrades","selectedTrackId","unlocked","tracks","carBests","career","ghostOn","ghosts","looks","selectedMode","atmosphere","modeBests","modeWins","leaderboards","guideDone","difficulty","difficultyPicked","assistSteer","assistBrake","soundOn","masterVolume","engineVolume","musicVolume","sfxVolume","controls","quality","gamepad","vibration","keyMap","stats","achievements"]);var z2=[{id:"vortex",name:"VORTEX",paint:"#e23b2e",paintDark:"#8e1f15",stripe:"#ffb703",glass:"#0a1220",rim:"#e8edf3",rimDark:"#232a33",headlight:"#fff4d6",taillight:"#ff2a1a",underglow:"#ffb703",shape:{kind:"hatch",length:4.1,width:1.92,noseHeight:.58,beltHeight:.84,roofHeight:1.32,cabinFront:.72,cabinRear:-1.42,roofFront:.22,roofRear:-1.18,cabinWidth:1.62,roofWidth:1.34,spoiler:"wing",wheelRadius:.36,wheelWidth:.3,wheelFront:1.28,wheelRear:-1.32}},{id:"kaze",name:"KAZE",paint:"#1fb6c9",paintDark:"#0d5f6b",stripe:"#f4f7fb",glass:"#07161c",rim:"#202a33",rimDark:"#0f1418",headlight:"#e9fbff",taillight:"#ff3b6b",underglow:null,shape:{kind:"coupe",length:3.85,width:1.8,noseHeight:.6,beltHeight:.8,roofHeight:1.34,cabinFront:.62,cabinRear:-1.52,roofFront:.18,roofRear:-1.32,cabinWidth:1.5,roofWidth:1.18,spoiler:"lip",wheelRadius:.34,wheelWidth:.28,wheelFront:1.2,wheelRear:-1.22}},{id:"sable",name:"SABLE",paint:"#7b3fe4",paintDark:"#3a1a78",stripe:"#ffd166",glass:"#0d0a1c",rim:"#f2c14e",rimDark:"#2a2130",headlight:"#fff0c2",taillight:"#ff2a1a",underglow:null,shape:{kind:"muscle",length:4.55,width:1.98,noseHeight:.66,beltHeight:.88,roofHeight:1.24,cabinFront:.4,cabinRear:-1.2,roofFront:.04,roofRear:-.8,cabinWidth:1.58,roofWidth:1.26,spoiler:"wing",wheelRadius:.38,wheelWidth:.34,wheelFront:1.42,wheelRear:-1.44}},{id:"comet",name:"COMET",paint:"#eef1f6",paintDark:"#8f98a8",stripe:"#ffb703",glass:"#101826",rim:"#39424f",rimDark:"#1b2129",headlight:"#fff8e6",taillight:"#ff3b30",underglow:null,shape:{kind:"van",length:4.6,width:2,noseHeight:.8,beltHeight:.98,roofHeight:1.78,cabinFront:1.05,cabinRear:-2.02,roofFront:.82,roofRear:-1.94,cabinWidth:1.84,roofWidth:1.64,spoiler:"none",wheelRadius:.38,wheelWidth:.32,wheelFront:1.42,wheelRear:-1.5}},{id:"dune",name:"DUNE",paint:"#ff8a1f",paintDark:"#9c4a00",stripe:"#111a2e",glass:"#121212",rim:"#15181c",rimDark:"#0a0c0f",headlight:"#fff1cf",taillight:"#ff2a1a",underglow:null,shape:{kind:"pickup",length:4.75,width:2.02,noseHeight:.82,beltHeight:.96,roofHeight:1.66,cabinFront:.78,cabinRear:-.6,roofFront:.56,roofRear:-.52,cabinWidth:1.68,roofWidth:1.44,spoiler:"none",wheelRadius:.43,wheelWidth:.36,wheelFront:1.46,wheelRear:-1.48}}];function B2(){return z2[0]}function un(i,e,t){return Math.max(e,Math.min(t,i))}function Ks(i){let e=B2(),t={...pd,...i&&i.design||{}},n=i&&i.design&&i.design.kind||e.shape&&e.shape.kind||"hatch",s=Math.max(2.9,Number(t.bodyL)||e.shape.length),r=Math.max(1.55,Number(t.bodyW)||e.shape.width),o=s/2,a=Math.max(.38,t.noseY+t.noseH*.5),l=Math.max(a+.16,t.bodyY+t.bodyH*.5),c=Math.max(l+.24,t.roofY),h=t.wheelScale||1,u=un(.32*h,.23,.42),f={hatch:.92,coupe:.88,sprint:.94,rally:.84,sedan:.88,classic:.88,muscle:.88,bull:.82,van:.88,pickup:.84,roadster:.8,hyper:.76,super:.76,hypercar:.7},d=un((Number(t.wheelY)||.38)*h*(f[n]||.86),.29,.45),g=2*d+.065,x=a,p=l,m=c,M=n==="muscle"||n==="classic"||n==="bull",y=n==="roadster"||n==="super"||n==="hyper"||n==="hypercar";n==="van"?(p=Math.max(g,l-.14),m=Math.max(1.9,p+.72),x=Math.max(a,p-.12)):n==="pickup"?(p=Math.max(g,l),m=Math.max(c,p+.58),x=Math.max(a,p-.22)):M?(p=Math.max(g,l),m=Math.max(c,p+(n==="muscle"?.31:n==="classic"?.33:.36)),x=Math.max(a,p-(n==="bull"?.19:.17))):y?(p=Math.max(g,l),m=Math.max(c,p+(n==="roadster"?.32:n==="hyper"?.3:n==="hypercar"?.28:.31)),x=Math.max(a,p-.22)):(p=Math.max(g,l),m=Math.max(c,p+({hatch:.46,rally:.5,sprint:.43,coupe:.43,sedan:.46}[n]||.44)),x=Math.max(a,p-(n==="coupe"||n==="hatch"||n==="sprint"?.3:.27))),x=Math.min(x,p-.12),m=Math.max(m,p+.28);let _=Math.max(.04,d*.13),A=o-d-_-.085,S=o-d-(n==="pickup"?.24:n==="van"?.2:M?.18:y?.16:.22),T=un(Math.max(un(t.wheelZ,.6,o-.35),S),.6,Math.max(.6,A)),D=-T,v=un(t.wheelX,r*.35,r*.58),b=un(t.cabinZ+t.cabinL*.5,-o+.35,o-.35),R=un(t.cabinZ-t.cabinL*.5,-o+.35,b-.35);n==="van"?(b=o-.34,R=-o+.03):n==="pickup"?(b=Math.min(b,o-.7),R=un(R,-o+.3,b-1.05)):n==="hatch"||n==="rally"||n==="sprint"?(b=Math.max(b,o-s*(n==="sprint"?.28:n==="rally"?.26:.275)),R=-o+(n==="sprint"?.22:.29)):n==="coupe"?(b=Math.max(b,o-s*.29),R=Math.min(R,-o+.68)):n==="sedan"?R=Math.min(R,-o+.92):n==="muscle"?(b=Math.min(b,o-s*.44),R=Math.max(R,-o+.86)):(n==="classic"||n==="bull")&&(b=Math.min(b,o-s*.43),R=Math.max(R,-o+.9)),b=un(b,-o+.5,o-Math.max(.38,d*.7)),R=un(R,-o+.05,b-.85);let I=Math.max(.24,m-p),Y={hatch:[1,.4],rally:[.95,.4],sprint:[1,.42],coupe:[1.1,1.05],sedan:[1.05,.95],muscle:[1.2,.78],classic:[1.12,.82],bull:[1.18,.8],pickup:[.72,.22],van:[.45,.1],roadster:[1.3,1.2],hyper:[1.38,1.3],super:[1.4,1.3],hypercar:[1.45,1.35]},L={hatch:[.86,.74],rally:[.86,.74],sprint:[.86,.74],coupe:[.84,.68],sedan:[.86,.72],classic:[.84,.66],muscle:[.88,.76],bull:[.88,.76],pickup:[.86,.78],van:[.94,.9],roadster:[.84,.66],hyper:[.84,.66],super:[.86,.68],hypercar:[.86,.66]},N=Y[n]||[1,.8],H=Math.max(.2,(b-R)*.48),Z=b-un(I*N[0],.12,H),X=R+un(I*N[1],.06,H);if(Z-X<.3){let he=(Z+X)/2;Z=he+.15,X=he-.15}Z=un(Z,R+.26,b-.06),X=un(X,R+.02,Z-.26);let J=L[n]||L.hatch,q=r*J[0],G=Math.min(q*.94,r*J[1]),ne=n==="roadster"||n==="super"||n==="hyper"||n==="hypercar",K=t.spoilerOn===!1?"none":ne||i&&i.carClass==="DRIFT"?"wing":i&&i.carClass==="MUSCLE"?"ducktail":"lip",z=y||n==="coupe"||n==="sedan"||n==="sprint",ae=n==="hatch"||n==="rally"||n==="sprint"||M,_e=n==="muscle"?"#15171d":n==="classic"?"#f2e5c6":n==="bull"?"#f1ece2":n==="rally"?"#f4f1e6":n==="sprint"?"#1d2f2b":"#f2e8d8";return{...e,id:i&&i.id||e.id,name:i&&i.name||e.name,paint:i&&i.color||e.paint,paintDark:i&&i.dark||e.paintDark,headlight:z?"#e8f8ff":"#fff3d2",taillight:z?"#ff2f45":"#ff2a1a",stripe:_e,stripes:ae,glass:n==="van"||n==="pickup"?"#0a1014":"#0b1522",shape:{kind:n,length:s,width:r,noseHeight:x,beltHeight:p,roofHeight:m,cabinFront:b,cabinRear:R,roofFront:Z,roofRear:X,cabinWidth:q,roofWidth:G,spoiler:K,wheelRadius:d,wheelWidth:u,wheelFront:T,wheelRear:D,wheelX:v}}}function Js(i){let e=Ks(i).shape;return[e.kind,e.length,e.width,e.noseHeight,e.beltHeight,e.roofHeight,e.cabinFront,e.cabinRear,e.roofFront,e.roofRear,e.cabinWidth,e.roofWidth,e.wheelRadius,e.wheelWidth,e.wheelFront,e.wheelRear,e.wheelX].map(function(t){return typeof t=="string"?t:Number(t).toFixed(4)}).join("|")}var kn=Object.freeze({skidMarks:180,smokePuffs:36,trailGhosts:8,speedLines:44,sparks:36,skids:180,smoke:36});function wa(i){return i?{lamp:5.2,halo:1,haloScale:1.32,beam:.42}:{lamp:2.8,halo:.2,haloScale:.6,beam:.2}}function Md(i,e,t){return!(t>0)||!(e>0)||!Number.isFinite(i)?0:i*e/t}var vd=.45;function Sd(i,e){if(!e||!i)return!1;let t=Number(i.x),n=Number(i.y),s=Number(i.z);return!(!Number.isFinite(t)||!Number.isFinite(n)||!Number.isFinite(s)||s<-1||s>1||t<-.96||t>.96||n<-.52||n>.98)}var H2=.75;function Vc(i,e){let t=i==="low";return e?{pixelRatioCap:H2,fpsCap:t?20:30,lights:t?2:3}:t?{pixelRatioCap:1,fpsCap:20,lights:2}:{pixelRatioCap:1.5,fpsCap:30,lights:3}}var G2=1;function wd(i){return/swiftshader|llvmpipe|softpipe|software|basic render/i.test(String(i||""))}function Td(i,e){let t=i&&Number.isFinite(i.fpsCap)&&i.fpsCap>0?i.fpsCap:30;return Math.max(1e3/t,e?1e3/G2:0)}var V2=14,Wc=1.1,Ad=.3,Ta=null;function Xc(i,e){let t=document.createElement("canvas");t.width=t.height=i;let n=t.getContext("2d"),s=i/2,r=n.createRadialGradient(s,s,1,s,s,s-1);for(let[a,l]of e)r.addColorStop(a,l);n.fillStyle=r,n.fillRect(0,0,i,i);let o=new Vt(t);return o.colorSpace=ut,o}function W2(){let i=document.createElement("canvas");i.width=64,i.height=128;let e=i.getContext("2d"),t=e.createLinearGradient(0,0,0,128);t.addColorStop(0,"rgba(255,255,255,0.85)"),t.addColorStop(.35,"rgba(255,255,255,0.4)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,64,128);let n=new Vt(i);return n.colorSpace=ut,n}function X2(){return Xc(128,[[0,"rgba(255,255,255,0.85)"],[.55,"rgba(255,255,255,0.28)"],[1,"rgba(255,255,255,0)"]])}function Y2(){let i=document.createElement("canvas");i.width=256,i.height=128;let e=i.getContext("2d"),t=e.createLinearGradient(0,0,0,128);t.addColorStop(0,"#1a2c42"),t.addColorStop(.28,"#456a8c"),t.addColorStop(.44,"#8fb0c9"),t.addColorStop(.49,"#d8c7a8"),t.addColorStop(.52,"#5d6b7d"),t.addColorStop(.68,"#1c242e"),t.addColorStop(1,"#070a10"),e.fillStyle=t,e.fillRect(0,0,256,128);function n(r,o,a,l,c,h){let u=e.createLinearGradient(r-o,0,r+o,0);u.addColorStop(0,"rgba(255,255,255,0)"),u.addColorStop(.5,c),u.addColorStop(1,"rgba(255,255,255,0)"),e.globalAlpha=h,e.fillStyle=u,e.fillRect(r-o,a,o*2,l-a),e.globalAlpha=1}n(44,20,16,62,"#ffffff",.48),n(128,26,10,60,"#fff1d2",.55),n(208,18,20,62,"#b9e6ff",.48),e.fillStyle="rgba(255,244,220,0.32)",e.fillRect(0,62,256,2),e.fillStyle="rgba(8,12,18,0.32)",e.fillRect(0,70,256,6);let s=new Vt(i);return s.mapping=_r,s.colorSpace=ut,s}function qc(){return Ta||(Ta={glow:Xc(128,[[0,"rgba(255,255,255,0.95)"],[.35,"rgba(255,255,255,0.42)"],[1,"rgba(255,255,255,0)"]]),shadow:Xc(128,[[0,"rgba(0,0,0,0.95)"],[.45,"rgba(0,0,0,0.68)"],[.78,"rgba(0,0,0,0.18)"],[1,"rgba(0,0,0,0)"]]),beam:W2(),smoke:X2(),env:Y2()},Ta)}var Aa=null;function q2(){if(Aa)return Aa;let i=qc();return Aa={rubber:new ye({color:724241,roughness:.95}),trim:new ye({color:1119515,roughness:.55,metalness:.22,envMap:i.env,envMapIntensity:.35}),trimFlat:new ye({color:1119515,roughness:.55,metalness:.22}),chrome:new ye({color:13095128,roughness:.2,metalness:.94,envMap:i.env,envMapIntensity:.9}),chromeFlat:new ye({color:13095128,roughness:.2,metalness:.94}),plate:new ye({color:15265265,roughness:.55}),blob:new pt({map:i.shadow,color:0,transparent:!0,opacity:.58,depthWrite:!1})},Aa}function Z2(i,e,t,n){let s=e.index?e.toNonIndexed():e.clone();s.applyMatrix4(t);let r=s.attributes.position.array,o=s.attributes.normal?s.attributes.normal.array:null,a=s.attributes.uv?s.attributes.uv.array:null,l=r.length/3;if(i.pos.push(r),i.nor.push(o||new Float32Array(r.length)),i.uv.push(a||new Float32Array(l*2)),n)if(s.attributes.color)i.col.push(s.attributes.color.array);else{let c=new Float32Array(l*3);c.fill(1),i.col.push(c)}i.vertices+=l,s.dispose()}function $s(i,e,t){let n=new Map;i.updateMatrixWorld(!0);let s=new yt().copy(i.matrixWorld).invert();for(let o=0;o<e.length;o+=1){let a=e[o];if(!a||!a.isMesh||Array.isArray(a.material))continue;let l=t?t(a):0,c=a.material.uuid+"|"+l,h=n.get(c);h||(h={material:a.material,min:l,pos:[],nor:[],uv:[],col:[],wantColor:!!a.material.vertexColors,vertices:0,castShadow:!1,receiveShadow:!1,renderOrder:0},n.set(c,h));let u=new yt().multiplyMatrices(s,a.matrixWorld);Z2(h,a.geometry,u,h.wantColor),a.castShadow&&(h.castShadow=!0),a.receiveShadow&&(h.receiveShadow=!0),a.renderOrder>h.renderOrder&&(h.renderOrder=a.renderOrder)}let r=[];n.forEach(function(o){let a=new Float32Array(o.vertices*3),l=new Float32Array(o.vertices*3),c=new Float32Array(o.vertices*2),h=0;for(let d=0;d<o.pos.length;d+=1)a.set(o.pos[d],h*3),l.set(o.nor[d],h*3),c.set(o.uv[d],h*2),h+=o.pos[d].length/3;let u=new gt;if(u.setAttribute("position",new nt(a,3)),u.setAttribute("normal",new nt(l,3)),u.setAttribute("uv",new nt(c,2)),o.wantColor){let d=new Float32Array(o.vertices*3),g=0;for(let x=0;x<o.col.length;x+=1)d.set(o.col[x],g*3),g+=o.col[x].length/3;u.setAttribute("color",new nt(d,3))}u.computeBoundingSphere();let f=new We(u,o.material);f.castShadow=o.castShadow,f.receiveShadow=o.receiveShadow,f.renderOrder=o.renderOrder,i.add(f),r.push({mesh:f,min:o.min})});for(let o=0;o<e.length;o+=1){let a=e[o];!a||!a.isMesh||(a.parent&&a.parent.remove(a),a.geometry&&typeof a.geometry.dispose=="function"&&a.geometry.dispose())}return r}function vt(i,e,t,n,s,r,o,a,l){let c=new We(new Ye(e,t,n),s);return c.position.set(r,o,a),l&&(c.castShadow=!0),i.add(c),c}function Un(i){let e=Math.max(0,Math.min(1,i));return e*e*(3-2*e)}function Wt(i,e,t){return i+(e-i)*t}function Ji(i,e,t,n){let s=Math.max(.002,i/2),r=Math.max(.002,e/2),o=Math.max(.003,Math.min(n||.02,s-.002,r-.002)),a=new Rr;a.moveTo(-s+o,-r),a.lineTo(s-o,-r),a.quadraticCurveTo(s,-r,s,-r+o),a.lineTo(s,r-o),a.quadraticCurveTo(s,r,s-o,r),a.lineTo(-s+o,r),a.quadraticCurveTo(-s,r,-s,r-o),a.lineTo(-s,-r+o),a.quadraticCurveTo(-s,-r,-s+o,-r);let l=new oa(a,{depth:t,bevelEnabled:!0,bevelThickness:Math.min(t*.14,.022),bevelSize:Math.min(o*.35,Math.min(i,e)*.1,.018),bevelSegments:1,steps:1,curveSegments:2});return l.translate(0,0,-t/2),l.computeVertexNormals(),l}function Ed(i,e,t,n,s,r){let o=Math.max(.04,t),a=[{z:-o*.5,w:i*s,h:e*r},{z:-o*.5+Math.min(.035,o*.25),w:i*.985,h:e*.995},{z:o*.5,w:i,h:e}];return Yc(a,function(l){let c=l.w*.5,h=l.h*.5,u=Math.max(.008,Math.min(n||.05,c*.42,h*.42));return[[0,-h],[c-u,-h],[c,-h+u],[c,h-u],[c-u,h],[0,h],[-c+u,h],[-c,h-u],[-c,-h+u],[-c+u,-h]]})}function Yc(i,e,t){let n=i.map(function(h){return e(h)}),s=n[0].length,r=[],o=t?[]:null;for(let h=0;h<i.length;h+=1){let u=i[h],f=n[h];for(let d=0;d<s;d+=1){let g=f[d][0],x=f[d][1];if(r.push(g,x,u.z),o){let p=t(g,x,u.z,u);o.push(p[0],p[1],p[2])}}}let a=[];for(let h=0;h<i.length-1;h+=1)for(let u=0;u<s;u+=1){let f=(u+1)%s,d=h*s+u,g=h*s+f,x=(h+1)*s+u,p=(h+1)*s+f;a.push(d,g,x,g,p,x)}function l(h,u,f){let d=r.length/3,g=0,x=0;for(let m=0;m<s;m+=1)g+=u[m][0],x+=u[m][1];g/=s,x/=s;let p=h.z;if(r.push(g,x,p),o){let m=t(g,x,p,h);o.push(m[0],m[1],m[2])}for(let m=0;m<s;m+=1){let M=u[m],y=u[(m+1)%s],_=r.length/3;if(r.push(M[0],M[1],p),o){let A=t(M[0],M[1],p,h);o.push(A[0],A[1],A[2])}if(r.push(y[0],y[1],p),o){let A=t(y[0],y[1],p,h);o.push(A[0],A[1],A[2])}f?a.push(d,_,_+1):a.push(d,_+1,_)}}l(i[0],n[0],!1),l(i[i.length-1],n[n.length-1],!0);let c=new gt;return c.setAttribute("position",new nt(new Float32Array(r),3)),o&&c.setAttribute("color",new nt(new Float32Array(o),3)),c.setIndex(a),c.computeVertexNormals(),c}function K2(i){let e=i.length,t=i[0].length,n=[];for(let o=0;o<e;o+=1)for(let a=0;a<t;a+=1){let l=i[o][a];n.push(l[0],l[1],l[2])}let s=[];for(let o=0;o<e-1;o+=1)for(let a=0;a<t-1;a+=1){let l=o*t+a,c=l+1,h=l+t,u=h+1;s.push(l,h,c,c,h,u)}let r=new gt;return r.setAttribute("position",new nt(new Float32Array(n),3)),r.setIndex(s),r.computeVertexNormals(),r}function Rd(i,e,t,n){let s=[],r=[];for(let a=0;a<i.length;a+=1){let l=i[a],c=l.y+n;s.push(e-t,c,l.z,e+t,c,l.z)}for(let a=0;a<i.length-1;a+=1){let l=a*2,c=l+1,h=l+2,u=l+3;r.push(l,h,c,c,h,u)}let o=new gt;return o.setAttribute("position",new nt(new Float32Array(s),3)),o.setIndex(r),o.computeVertexNormals(),o}function Ea(i,e){let t=e||{},n=i.shape,s=n.kind||"hatch",r=n.length/2,o=qc(),a=q2(),l=new Dt,c=[],h=new Set,u=!!t.showroom&&!t.simple,f=u?o.env:null,d=t.simple?new ye({color:i.paint,roughness:.3,metalness:.52,vertexColors:!0,envMap:f,envMapIntensity:.5}):new Lr({color:i.paint,roughness:.26,metalness:.5,clearcoat:1,clearcoatRoughness:.075,envMap:f,envMapIntensity:.68,vertexColors:!0}),g=new ye({color:i.paintDark,roughness:.44,metalness:.38,envMap:f,envMapIntensity:.42}),x=new ye({color:i.stripe,roughness:.36,metalness:.22,emissive:i.stripe,emissiveIntensity:.06,envMap:f,envMapIntensity:.4,side:zt}),p=new Xe(i.glass).lerp(new Xe(5996452),.26),m=t.simple?new ye({color:p,roughness:.08,metalness:.4,side:zt,envMap:f,envMapIntensity:.75}):new Lr({color:p,roughness:.06,metalness:.35,clearcoat:1,clearcoatRoughness:.03,envMap:f,envMapIntensity:1.5,emissive:793390,emissiveIntensity:.08,side:zt}),M=a.rubber,y=u?a.trim:a.trimFlat,_=u?a.chrome:a.chromeFlat,A=a.plate,S=new ye({color:i.rim,roughness:.3,metalness:.62,envMap:f,envMapIntensity:.8}),T=new ye({color:i.headlight,emissive:i.headlight,emissiveIntensity:wa(!1).lamp,roughness:.2,metalness:.05,envMap:f,envMapIntensity:.25}),D=new ye({color:Gs.tailDim,emissive:i.taillight,emissiveIntensity:Tc(!1),roughness:.22,metalness:.1,envMap:f,envMapIntensity:.25}),v=!!t.shadows,b=n.wheelRadius,R=n.wheelWidth,I=Math.max(.18,Math.min(.25,b*.55)),Y=Math.max(.028,Math.min(b*.095,Math.max(.028,n.beltHeight-.055-2*b))),L=b+Y,N=n.beltHeight,H=n.noseHeight,Z=n.roofHeight,X=Math.min(n.cabinFront,r-.15),J=Math.max(n.cabinRear,-r+.03),q=n.roofFront,G=n.roofRear,ne=(n.cabinWidth||n.width*.42)/2,K=Math.min(ne*.95,(n.roofWidth||ne*1.64)/2),z=n.wheelFront,ae=n.wheelRear,_e=s==="super"||s==="hyper"||s==="hypercar"||s==="roadster",he=_e||s==="sprint"||s==="coupe",Me=s==="muscle"||s==="classic"||s==="bull",Ce=s==="van",Pe=s==="pickup",qe=s==="rally",F=Math.max(I+.28,N-.3),Ae=N-.055;function te(U,W){return W!=null&&c.push({mesh:U,min:W}),U}function me(U,W,oe,ce,Ee,pe,Oe,et,ct,rt){let _t=new We(Ji(U,W,oe,ce),Ee);return _t.position.set(pe,Oe,et),ct&&(_t.castShadow=!0),rt!=null&&c.push({mesh:_t,min:rt}),l.add(_t),_t}function ue(U){if(U>=X){let W=Math.max(0,Math.min(1,(U-X)/Math.max(.05,r-X))),oe=Wt(N-.025,H-.025,Un(W)),ce=Me?.034:he?.016:0;return oe+=Math.sin(Math.PI*W)*ce,oe}if(U<=J){if(Pe){if(U<=J-.18)return F;let oe=Math.max(0,Math.min(1,(J-U)/.18));return Wt(N-.025,F,Un(oe))}let W=Math.max(0,Math.min(1,(J-U)/Math.max(.05,J+r)));return Wt(N-.025,N-.035,Un(W))}return N-.025}function Ue(U){let W=I,oe=[z,ae];for(let ce=0;ce<oe.length;ce+=1){let Ee=Math.abs(U-oe[ce]);if(Ee<L){let pe=b+Math.sqrt(Math.max(0,L*L-Ee*Ee));pe>W&&(W=pe)}}return W}function De(U){let W=n.width/2,oe=W,ce=Un((U-(r-.42))/.42),Ee=Un((-r+.34-U)/.34);oe*=1-.11*ce-.08*Ee;let pe=(U-z)/(b*1.06),Oe=(U-ae)/(b*1.06),et=Math.exp(-pe*pe),ct=Math.exp(-Oe*Oe),rt=_e?.036:he?.032:Me?.019:qe||Pe?.025:.022,_t=Me?.075:_e?.054:he?.038:qe||Pe?.032:.028,Xt=Math.min(1,W*.6);return oe+=et*rt*Xt+ct*_t*Xt,(Me||_e||s==="coupe"||s==="classic"||s==="bull")&&(oe+=.018*Un((z-U)/Math.max(.5,z-ae))),oe}function C(U){return Math.max(.4,De(U)-R*.5-.006)}function w(U){let W=Ue(U),oe=Math.max(ue(U),W+.055);return{z:U,yb:W,yt:oe,w:De(U)}}let j=[z,ae],ve=[];function E(U){U>=-r&&U<=r&&ve.push(U)}E(-r),E(r);for(let U=0;U<=12;U+=1)E(-r+U/12*2*r);for(let U=0;U<j.length;U+=1){let W=j[U],oe=[-1,-.72,-.38,0,.38,.72,1];for(let ce=0;ce<oe.length;ce+=1)E(W+oe[ce]*L);E(W-L-.035),E(W+L+.035)}E(X),E(J),E(q),E(G),ve.sort(function(U,W){return U-W});let O=[];for(let U=0;U<ve.length;U+=1){let W=ve[U];O.length&&W-O[O.length-1].z<.022||O.push(w(W))}O[O.length-1].z<r-.001&&O.push(w(r)),O[0].z>-r+.001&&O.unshift(w(-r));function Q(U,W,oe,ce){let Ee=Math.max(.12,N-I),Oe=.42+.58*Math.pow(Math.max(0,Math.min(1,(W-I)/Ee)),.72);return[Oe*.96,Oe*.985,Oe]}function ee(U){let W=U.w,oe=U.yb,ce=U.yt,Ee=Math.max(.05,ce-oe),pe=W*.8,Oe=W*.84,et=Ee*.032,ct=oe+Ee*.56,rt=[[pe*.5,oe],[pe*.95,oe+Ee*.025],[pe,oe+Ee*.12],[W*.9,oe+Ee*.3],[W*.922,ct-.055],[W*.958,ct-.032],[W*.998,ct-.012],[W*.994,ct+.05],[W*.965,oe+Ee*.78],[W*.925,oe+Ee*.905],[Oe,ce-Math.min(.036,Ee*.075)],[Oe*.62,ce]],_t=rt.slice().reverse().map(function(Xt){return[-Xt[0],Xt[1]]});return[[0,oe]].concat(rt,[[0,ce+et]],_t)}let fe=Yc(O,ee,Q),xe=new We(fe,d);v&&(xe.castShadow=!0),l.add(xe);function Se(U){let W=Ue(U),oe=Math.max(ue(U),W+.045);return oe+(oe-W)*.04}function le(U){if(U>=q){let W=Math.max(0,Math.min(1,(U-q)/Math.max(.001,X-q)));return Wt(Z,N+.022,Un(W))}if(U<=G){let W=Math.max(0,Math.min(1,(G-U)/Math.max(.001,G-J)));return Wt(Z,N+.022,Un(W))}return Z}function Ke(U){if(U>=q){let W=Math.max(0,Math.min(1,(U-q)/Math.max(.001,X-q)));return Wt(K,ne*.95,W)}if(U<=G){let W=Math.max(0,Math.min(1,(G-U)/Math.max(.001,G-J)));return Wt(K,ne*.96,W)}return K}let Ne=X-.012,be=J+.016,V=[],Ie=10;for(let U=0;U<=Ie;U+=1)V.push(Wt(be,Ne,U/Ie));V.push(q-.06,q,q+.06,G-.06,G,G+.06),V.sort(function(U,W){return U-W});let de=[];for(let U=0;U<V.length;U+=1){let W=Math.max(be,Math.min(Ne,V[U]));de.length&&W-de[de.length-1].z<.02||de.push({z:W})}let Be=N-.028;function Ge(U,W,oe){let ce=Math.max(0,Math.min(1,(W-Be)/Math.max(.12,Z-Be))),Ee=.78+.22*Un(ce);return[Ee,Ee*.995,Ee]}function Fe(U){let W=Be,oe=Math.max(W+.04,le(U.z)),ce=oe-W,Ee=Ke(U.z),pe=Math.max(Ee*.74,K*.97),Oe=ce*.045,et=[[Ee*.74,W],[Ee*.94,W+ce*.08],[Ee,W+ce*.24],[Ee*.955,W+ce*.48],[Ee*.86,W+ce*.72],[pe,W+ce*.9],[pe*.58,oe]],ct=et.slice().reverse().map(function(rt){return[-rt[0],rt[1]]});return[[0,W]].concat(et,[[0,oe+Oe]],ct)}let ge=Yc(de,Fe,Ge),k=new We(ge,d);v&&(k.castShadow=!0),l.add(k);function we(U){let W=new We(K2(U),m);return l.add(W),W}let Re=Math.max(.1,X-q),Ve=Math.max(.08,G-J),He=Math.max(.2,Z-N),tt=Ce?.055:Pe?.08:.085,ot=Ce?.045:Pe?.06:.065;(function(){let W=X-(Ce?.055:.075),oe=Math.min(W-.18,q+(Ce?.05:.085)),ce=Ce?.88:Pe?.72:he?.78:.76,Ee=ne*ce,pe=K*Math.min(.94,ce+.02),Oe=4,et=Ce?.03:.026,ct=Ce?.024:.02,rt=Ce?.026:.016,_t=[];for(let Xt=0;Xt<=Oe;Xt+=1){let dn=Xt/Oe,An=Wt(W,oe,dn),En=le(An)+ct,di=Wt(Ee,pe,Un(dn)),qn=[];for(let Bn=0;Bn<=4;Bn+=1){let Zn=-1+Bn*.5,Jr=rt*(1-Zn*Zn)*(1-.35*dn);qn.push([Zn*di,En,An+et+Jr])}_t.push(qn)}we(_t)})(),(function(){let W=J+(Ce?.06:.08),oe=Math.max(W+.16,G-(Ce?.06:.08)),ce=Pe?.7:Ce?.86:he?.78:.76,Ee=ne*ce,pe=K*Math.min(.94,ce+.02),Oe=4,et=-.026,ct=.02,rt=[];for(let _t=0;_t<=Oe;_t+=1){let Xt=_t/Oe,dn=Wt(W,oe,Xt),An=le(dn)+ct,En=Wt(Ee,pe,Un(Xt)),di=[];for(let qn=0;qn<=4;qn+=1){let Bn=-1+qn*.5,Zn=.014*(1-Bn*Bn)*(1-.35*Xt);di.push([Bn*En,An,dn+et-Zn])}rt.push(di)}we(rt)})();function ft(U,W){let oe=Ke(U),ce=Be,Ee=Math.max(ce+.04,le(U)),pe=Math.max(.04,Ee-ce),Oe=Math.max(oe*.74,K*.97),et=[[0,oe*.74],[.08,oe*.94],[.24,oe],[.48,oe*.955],[.72,oe*.86],[.9,Oe],[1,Oe*.58]],ct=Math.max(0,Math.min(1,(W-ce)/pe));for(let rt=1;rt<et.length;rt+=1)if(ct<=et[rt][0]){let _t=(ct-et[rt-1][0])/(et[rt][0]-et[rt-1][0]);return Wt(et[rt-1][1],et[rt][1],_t)}return et[et.length-1][1]}function wt(U){let W=N+Math.max(.034,He*.09),oe=Z-Math.max(.036,He*.09);if(oe<=W+.05)return;let ce=(W-N)/He,Ee=Math.max(0,Math.min(1,(oe-N)/He)),pe=X-Re*ce-.07,Oe=X-Re*Ee-.075,et=J+Ve*ce+.07,ct=J+Ve*Ee+.085;if(pe-et<.22)return;function rt(_t,Xt){if(Xt-_t<.04)return;let dn=4,An=3,En=[];for(let di=0;di<=An;di+=1){let qn=di/An,Bn=[];for(let Zn=0;Zn<=dn;Zn+=1){let Jr=Wt(_t,Xt,Zn/dn),Zd=Wt(et,pe,Jr),fh=Wt(ct,Oe,Jr),dh=Wt(Zd,fh,qn),Kd=Math.max(W+.055,Math.min(oe,le(fh)-.04)),ph=Wt(W,Kd,qn);Bn.push([U*(ft(dh,ph)+.026),ph,dh])}En.push(Bn)}we(En)}Ce?rt(.24,1):s==="hatch"||s==="rally"||s==="sedan"?(rt(0,.45),rt(.55,1)):rt(0,1)}wt(-1),wt(1);function dt(U,W,oe,ce,Ee,pe){if(W-U<.12)return;let Oe=7,et=[];for(let rt=0;rt<=Oe;rt+=1){let _t=Wt(U,W,rt/Oe);et.push({z:_t,y:Ee(_t)})}let ct=new We(Rd(et,oe,ce,.014),x);pe!=null&&c.push({mesh:ct,min:pe}),l.add(ct)}let Ft=i.stripes!==!1,xt=Me?.062:.042,xn=n.width*.11,Ci=Math.min(X+.05,r-.16),Fn=r-.11;Ft&&Fn-Ci>.2&&(dt(Ci,Fn,xn,xt,Se,.5),dt(Ci,Fn,-xn,xt,Se,.5));let fn=q-.07,ui=G+.07,js=function(){return Z+(Z-N)*.045};if(Ft&&fn-ui>.2&&(dt(ui,fn,xn*.85,xt,js,.5),dt(ui,fn,-xn*.85,xt,js,.5)),Ft&&!Pe&&!Ce){let U=-r+.13,W=J-.18;W-U>.2&&(dt(U,W,xn,xt,Se,.5),dt(U,W,-xn,xt,Se,.5))}function Qs(U,W,oe){let ce=Math.min(X+.1,r-.22),Ee=r-.17;if(Ee-ce<.2)return;let pe=[];for(let et=0;et<=6;et+=1){let ct=Wt(ce,Ee,et/6);pe.push({z:ct,y:Se(ct)})}let Oe=new We(Rd(pe,U,W,.011),d);oe!=null&&c.push({mesh:Oe,min:oe}),l.add(Oe)}let Gr=n.width*.215,Vr=Me?.038:.026;Qs(Gr,Vr,.5),Qs(-Gr,Vr,.5);let wn=null,P=null,$=null,se=function(){return!1};if(!t.simple){P=document.createElement("canvas"),P.width=P.height=256,$=new Vt(P),$.colorSpace=ut;let U=new Bt(1,1);U.rotateX(-Math.PI/2);let W=new ye({map:$,transparent:!0,roughness:.45,metalness:.1,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});wn=new We(U,W),wn.visible=!1,wn.renderOrder=3,l.add(wn),se=function(oe){let ce=P.getContext("2d");if(!ce||typeof ce.clearRect!="function"||(ce.clearRect(0,0,256,256),!oe||oe==="none"))return $.needsUpdate=!0,!1;let Ee="#f4f7f9";if(ce.fillStyle=Ee,ce.strokeStyle=Ee,oe==="stripe")ce.fillRect(22,0,24,256),ce.fillRect(210,0,24,256);else if(oe==="twin")ce.fillRect(86,0,28,256),ce.fillRect(142,0,28,256);else if(oe==="racer"){ce.font="bold 42px sans-serif",ce.textAlign="center",ce.textBaseline="middle";let pe=[46,128,210];for(let Oe=0;Oe<pe.length;Oe+=1){let et=pe[Oe];ce.fillStyle=Ee,ce.beginPath(),ce.arc(128,et,42,0,Math.PI*2),ce.fill(),ce.fillStyle="#101418",ce.fillText("07",128,et+4)}}else if(oe==="chevron"){ce.lineWidth=18,ce.lineJoin="miter";for(let pe=0;pe<4;pe+=1){let Oe=42+pe*48;ce.beginPath(),ce.moveTo(Oe,32),ce.lineTo(Oe+28,128),ce.lineTo(Oe,224),ce.stroke()}}else if(oe==="checker")for(let pe=0;pe<8;pe+=1)for(let Oe=0;Oe<8;Oe+=1)(Oe+pe)%2===0&&ce.fillRect(48+Oe*20,48+pe*20,20,20);else return $.needsUpdate=!0,!1;return $.needsUpdate=!0,!0}}let re=I,ie=Math.max(H,I+.3),ze=Math.max(.28,ie-re),Ze=Math.max(.2,ze-.035),je=(ie+re)*.5-.005,Qe=new We(Ed(n.width*.94,Ze,.16,Me||Ce?.045:.055,.92,.98),d);Qe.position.set(0,je,r-.01),v&&(Qe.castShadow=!0),l.add(Qe);let Je=r+.062,it=Math.max(.11,I*.78),at=n.width*(_e?.97:Me?.95:.92);if(me(at,.055,_e?.3:Me?.28:.26,.022,g,0,it,r-.03,v,.75),!t.simple&&(_e||Me||qe))for(let U=-1;U<=1;U+=2)te(vt(l,.05,_e?.11:.08,.13,g,U*n.width*.435,it+(_e?.07:.05),r+.035,!1),.75);let Ot=n.width*(Ce?.48:Me?.42:_e?.56:he?.5:.38),Et=Math.min(Ce?.2:Me?.18:_e?.16:.14,Math.max(he?.112:.09,ze*(Me||Ce?.32:he?.31:.26))),jt=re+ze*(Me||Ce?.47:.5);me(Ot,Et,.03,.02,y,0,jt,Je-.006,!1);let Rt=Me||Ce||s==="classic"||s==="bull";if(!t.simple)if(Rt){for(let U=-1;U<=1;U+=1)te(vt(l,Ot*.86,.016,.016,_,0,jt+U*Et*.27,Je+.004,!1),.75);me(Ot+.032,.02,.026,.008,_,0,jt+Et*.5+.012,Je+.002,!1,.75),me(Ot+.032,.02,.026,.008,_,0,jt-Et*.5-.012,Je+.002,!1,.75);for(let U=-1;U<=1;U+=2)me(.02,Et+.026,.026,.008,_,U*(Ot*.5+.014),jt,Je+.002,!1,.75)}else{for(let U=-1;U<=1;U+=2)te(vt(l,Ot*.82,.01,.012,y,0,jt+U*Et*.27,Je+.006,!1),.75);me(Ot*.48,.016,.02,.007,_,0,jt,Je+.006,!1,.75)}if(me(n.width*(Ce?.54:Me?.5:_e?.56:he?.52:.46),Math.max(he?.072:.055,Ze*(he?.2:.17)),.03,.022,y,0,re+Ze*(he||_e?.19:.17),Je-.008,!1),Me&&(me(n.width*.96,.078,.1,.022,_,0,re+Ze*.19,Je-.03,!1),!t.simple))for(let U=-1;U<=1;U+=2)te(vt(l,.085,.1,.06,_,U*n.width*.29,re+Ze*.19,Je-.005,!1),.75);let st=s==="classic"||s==="muscle"||s==="hatch"||s==="rally"||s==="sprint",On=ie-Math.min(Me?.17:Ce?.19:.155,ze*(Ce?.3:.34)),It=n.width*(Ce?.335:Me?.325:.31),en=Me?.106:.094,er=new bt(en,en,.028,16);er.rotateX(Math.PI/2);let fi=new bt(en+.02,en+.02,.032,16);fi.rotateX(Math.PI/2);let $i=new bt(en*.28,en*.28,.018,12);$i.rotateX(Math.PI/2);let Zt=new hi(en*.56,en*.055,4,12),Tn=he?.34:.3,tr=Ji(Tn,.056,.026,.022),cn=Ji(Tn+.05,.104,.03,.032),nr=Ji(.065,.024,.018,.01),Ra=Ji(.28,.14,.028,.045),Wr=Ji(.32,.175,.032,.055),Dd=st?er:Ce?Ra:tr,Nd=st?fi:Ce?Wr:cn,kd=st?$i:nr,Xr=wa(!1),Kc=new Hi({map:o.glow,color:i.headlight,transparent:!0,opacity:Xr.halo,blending:Ut,depthWrite:!1}),Ca=[];for(let U=-1;U<=1;U+=2){let W=U*It,oe=new We(Nd,y);oe.position.set(W,On,st?Je-.002:Je-.004),te(oe,.25),l.add(oe);let ce=new We(Dd,T);if(ce.position.set(W,On,st?Je+.004:Je+.003),l.add(ce),!t.simple&&st){let pe=new We(Zt,y);pe.position.set(W,On,Je+.018),te(pe,.25),l.add(pe)}else if(!t.simple){let pe=new We(kd,y);pe.position.set(W+U*Tn*.26,On,Je+.01),te(pe,.25),l.add(pe)}let Ee=new Us(Kc);Ee.position.set(W,On,Je+.035),Ee.scale.set(Xr.haloScale,Xr.haloScale,1),l.add(Ee),Ca.push(Ee)}i.id==="electric-sedan"&&me(n.width*.68,.032,.022,.013,T,0,On,Je+.004,!1,0);let Yr=null;if(t.player){Yr=new pt({map:o.beam,color:i.headlight,transparent:!0,opacity:Xr.beam,blending:Ut,depthWrite:!1});let U=new Bt(2.4,8.5);U.rotateX(-Math.PI/2);for(let W=-1;W<=1;W+=2){let oe=new We(U,Yr);oe.position.set(W*n.width*.28,.035,r+4.28),oe.renderOrder=2,l.add(oe)}}let zn=Pe?Ae:N-.04,Jc=I+.16,Ud=Math.min(.3,Math.max(.22,zn-I-.22)),Pa=new We(Ed(n.width*.94,Ud,.16,Me||Ce?.045:.055,.92,.98),d);Pa.position.set(0,Jc,-r+.01),v&&(Pa.castShadow=!0),l.add(Pa);let ji=-r-.07;if(me(n.width*.82,.07,.14,.032,g,0,I+.032,-r+.005,v,.75),Me&&(me(n.width*.96,.078,.09,.022,_,0,I+.165,ji+.025,!1),!t.simple))for(let U=-1;U<=1;U+=2)te(vt(l,.085,.1,.065,_,U*n.width*.29,I+.165,ji+.01,!1),.75);if(!t.simple&&(_e||Me))for(let U=-1;U<=1;U+=1)te(vt(l,.032,.11,.13,y,U*n.width*.17,I+.08,ji+.04,!1),.75);let ir=-r-.026,Qi=Math.max(I+.3,Pe?Ae-.16:N-.16),qr=n.width*.31,Fd=Me?.17:Ce||Pe?.31:he?.075:.115,Od=Ce||Pe?n.width*.8:Me?n.width*.68:n.width*.8;if(me(Od,Fd,.022,.018,y,0,Qi+(Ce||Pe?.02:0),-r-.008,!1,0),Me)for(let U=-1;U<=1;U+=2)for(let W=0;W<2;W+=1){let oe=U*(qr+(W===0?-.082:.082));te(me(.132,.105,.032,.018,D,oe,Qi,ir-.004,!1),0)}else if(Ce||Pe)for(let U=-1;U<=1;U+=2)te(me(.085,.26,.032,.018,D,U*n.width*.36,Qi+.02,ir-.004,!1),0);else for(let U=-1;U<=1;U+=2)te(me(he?.36:.3,he?.052:.09,.032,.018,D,U*qr,Qi,ir-.004,!1),0);te(me(n.width*(Me?.38:.48),he?.026:.036,.028,.013,D,0,Qi,ir-.008,!1),0),!t.simple&&Ce&&te(vt(l,.03,.44,.03,g,0,N+.26,J-.02,!1),1);let $c=new Hi({map:o.glow,color:i.taillight,transparent:!0,opacity:.3,blending:Ut,depthWrite:!1}),Ia=[],jc=t.simple?[0]:[-qr,qr];for(let U=0;U<jc.length;U+=1){let W=new Us($c);W.position.set(jc[U],Qi,ir-.12),W.scale.set(.7,.7,1),l.add(W),Ia.push(W)}if(te(me(.44,.12,.022,.012,A,0,Jc+.005,Me?ji-.03:ji+.004,!1),.75),!t.simple&&i.id!=="electric-sedan"){let U=Ce||Pe?.054:.048,W=new bt(U,U,.16,12);W.rotateX(Math.PI/2);let oe=Ce||Pe?[n.width*.24]:[-n.width*.24,n.width*.24];for(let ce=0;ce<oe.length;ce+=1){let Ee=new We(W,_);Ee.position.set(oe[ce],I+.075,ji+.055),te(Ee,.75),l.add(Ee)}}for(let U=-1;U<=1;U+=2){let W=ae+L+.05,oe=z-L-.05;if(oe-W>.5){let ct=(W+oe)*.5;if(te(vt(l,.09,.105,oe-W,g,U*(De(ct)*.815),I+.06,ct,!1),.75),!t.simple&&(_e||Me)&&te(vt(l,.035,.035,oe-W,d,U*(De(ct)*.865),I+.125,ct,!1),.75),!t.simple&&(_e||he)){let rt=z-L-.26,_t=U*(De(rt)*.994+.003);te(vt(l,.022,.11,.22,y,_t,I+.23,rt,!1),.75)}}let ce=U*(ne+.06),Ee=N+.066,pe=X-.18;te(me(Ce?.17:.15,.075,.13,.035,d,ce,Ee,pe,!1),.75),te(vt(l,.06,.03,.1,y,U*(ne+.012),N+.024,pe,!1),.75),te(vt(l,.1,.052,.012,m,ce,Ee,pe-.066,!1),.75);let Oe=s==="van"||Pe?X-.34:(X+J)*.5-.06,et=U*(De(Oe)*.965+.012);te(me(.035,.028,.14,.012,Me||Ce?_:y,et,N-.13,Oe,!1),1)}let zd=Me||_e?.036:he?.032:qe||Pe?.035:.03,Qc=new hi(L+.008,zd,4,14,Math.PI);Qc.rotateY(Math.PI/2);let Bd=new Os(L*.965,12),Hd=qe||Pe?y:d;for(let U=0;U<j.length;U+=1){let W=j[U],oe=C(W);for(let ce=-1;ce<=1;ce+=2){let Ee=new We(Qc,Hd);Ee.position.set(ce*(De(W)*.994+.004),b,W),v&&(Ee.castShadow=!0),l.add(Ee);let pe=new We(Bd,y);pe.position.set(ce*(oe-R*.5-.012),b,W),pe.rotation.y=ce>0?Math.PI/2:-Math.PI/2,l.add(pe)}}if(!t.simple){if(Me){let U=X+(r-X)*.45,W=Se(U)-.012;te(me(.4,.055,.5,.04,g,0,W+.025,U,v),.75),te(vt(l,.3,.028,.04,y,0,W+.035,U+.24,!1),.75)}if(qe){let U=Ji(.26,.06,.24,.025),W=new We(U,g);W.position.set(0,Z+.055,q-.22),te(W,.75),l.add(W);for(let Oe=-1;Oe<=1;Oe+=2)te(vt(l,.05,.06,q-G-.28,g,Oe*K*.74,Z+.055,(q+G)*.5,!1),1),te(vt(l,.11,.22,.035,y,Oe*(C(-z)+R*.05),b-.02,-z-L-.04,!1),1);let oe=Z+.126,ce=q-.1;te(me(.52,.036,.06,.014,y,0,oe-.068,ce,!1),0);let Ee=new bt(.086,.086,.05,10);Ee.rotateX(Math.PI/2);let pe=new bt(.058,.058,.03,10);pe.rotateX(Math.PI/2);for(let Oe=0;Oe<4;Oe+=1){let et=-.21+Oe*.14,ct=new We(Ee,y);ct.position.set(et,oe,ce+.018),te(ct,0),l.add(ct);let rt=new We(pe,T);rt.position.set(et,oe,ce+.03),te(rt,0),l.add(rt)}}if(Ce)for(let U=-1;U<=1;U+=2)te(vt(l,.055,.06,q-G-.24,g,U*K*.72,Z+.055,(q+G)*.5,!1),.75),te(vt(l,.035,.035,X-J-.5,y,U*(ne*.97),N-.045,(X+J)*.5-.2,!1),1);if(Pe){let U=-r+.11,W=J-.16,oe=(U+W)*.5;for(let Ee=-1;Ee<=1;Ee+=2)te(vt(l,.1,.085,W-U,g,Ee*(n.width*.425),Ae,oe,!1),.75),te(vt(l,.08,.3,.1,y,Ee*(n.width*.42),Ae-.17,-r+.1,!1),.75);te(vt(l,n.width*.86,.1,W-U,g,0,Ae,oe,!1),.75),te(vt(l,n.width*.72,.02,W-U-.06,y,0,F+.024,oe,!1),.75);let ce=J-.55;for(let Ee=-1;Ee<=1;Ee+=2)te(vt(l,.075,.6,.075,y,Ee*n.width*.33,Ae+.28,ce,!1),.75);te(vt(l,n.width*.69,.07,.085,y,0,Ae+.57,ce,!1),.75)}if(he&&s!=="sprint")for(let U=-1;U<=1;U+=2){let W=ae+L+.22;te(vt(l,.045,.15,.3,y,U*(De(W)*.955+.01),N-.24,W,!1),.75)}}let Zr=R*.5,eh=new sa([new Te(0,-Zr),new Te(b*.62,-Zr),new Te(b,-R*.3),new Te(b,R*.3),new Te(b*.62,Zr),new Te(0,Zr)],12);eh.rotateZ(Math.PI/2);let La=b*.7,th=new bt(b*.6,b*.6,R*.88,16,1);th.rotateZ(Math.PI/2);let nh=new bt(La,La,R+.03,16,1);nh.rotateZ(Math.PI/2);let ih=new hi(La,b*.044,4,16);ih.rotateY(Math.PI/2);let sh=new bt(b*.16,b*.16,.04,12,1);sh.rotateZ(Math.PI/2);let rh=new Ye(Math.max(.022,b*.072),b*.56,b*.085);rh.translate(0,b*.39,0);let oh=[],ah=[],Da=[],Na=[[-1,z],[1,z],[-1,ae],[1,ae]];for(let U=0;U<Na.length;U+=1){let W=Na[U][0],oe=Na[U][1],ce=new Dt;ce.userData.wheel=!0,ce.position.set(W*C(oe),b,oe);let Ee=new Dt,pe=new We(eh,M);if(v&&(pe.castShadow=!0),Ee.add(pe),t.simple){let Oe=new We(nh,S);Ee.add(Oe),Da.push(Oe)}else{let Oe=new We(th,y);Ee.add(Oe);let et=W*(R/2+.004),ct=[],rt=new We(ih,S);rt.position.set(et,0,0),Ee.add(rt),ct.push(rt);let _t=new We(sh,S);_t.position.set(et,0,0),Ee.add(_t),ct.push(_t);for(let dn=0;dn<5;dn+=1)for(let An=-1;An<=1;An+=2){let En=new We(rh,S);En.position.set(et,0,0),En.rotation.x=dn/5*Math.PI*2+An*.15,Ee.add(En),ct.push(En)}let Xt=$s(Ee,ct,null);Xt.length&&Da.push(Xt[0].mesh)}ce.add(Ee),l.add(ce),oh.push(Ee),U<2&&ah.push(ce)}let hn={wing:[],lip:[],ducktail:[]};{let U=Math.max(N+.24,zn+.14),W=-r+.17,oe=me(n.width*.88,.052,.34,.03,g,0,U,W,v);hn.wing.push(oe);for(let pe=-1;pe<=1;pe+=2)hn.wing.push(vt(l,.062,Math.max(.16,U-zn-.02),.1,g,pe*n.width*.32,(U+zn)*.5-.02,W+.04,!1)),hn.wing.push(vt(l,.032,.11,.36,g,pe*n.width*.44,U+.02,W,!1));hn.lip.push(me(n.width*.84,.048,.17,.03,g,0,Math.max(N+.02,zn+.005),-r+.09,v));let ce=zn+.1,Ee=me(n.width*.9,.07,.32,.038,g,0,ce,-r+.16,v);hn.ducktail.push(Ee),hn.ducktail.push(me(n.width*.93,.09,.07,.026,g,0,ce+.075,-r+.02,v));for(let pe=-1;pe<=1;pe+=2)hn.ducktail.push(vt(l,.075,.15,.12,g,pe*n.width*.31,ce-.095,-r+.23,!1))}Object.keys(hn).forEach(function(U){hn[U].forEach(function(W){h.add(W)})});function lh(U){return U==="lip"?"lip":U==="none"?"none":U==="ducktail"?"ducktail":"wing"}let Kr=lh(n.spoiler);function sr(U){Kr=U||"none";for(let W of Object.keys(hn)){let oe=W===Kr;hn[W].forEach(function(ce){ce.visible=oe})}}sr(Kr);let es=me(n.width*.84,.06,.19,.032,g,0,Math.max(N+.02,zn+.01),-r+.09,v);es.visible=!1;let ka=Math.max(N+.34,zn+.22),ts=me(n.width*.9,.065,.36,.036,g,0,ka,-r+.23,v);ts.visible=!1;let rr=[];for(let U=-1;U<=1;U+=2){let W=vt(l,.075,Math.max(.2,ka-zn-.04),.1,g,U*n.width*.32,(ka+zn)*.5-.02,-r+.24,!1);W.visible=!1,rr.push(W)}h.add(es),h.add(ts),rr.forEach(function(U){h.add(U)});let ch=new Bt(n.width*1.48,n.length*1.06);ch.rotateX(-Math.PI/2);let Ua=new We(ch,a.blob);if(Ua.position.y=.022,Ua.renderOrder=1,l.add(Ua),t.player&&i.underglow){let U=new pt({map:o.glow,color:i.underglow,transparent:!0,opacity:.5,blending:Ut,depthWrite:!1}),W=new Bt(n.width*1.5,n.length*1.24);W.rotateX(-Math.PI/2);let oe=new We(W,U);oe.position.y=.03,oe.renderOrder=2,l.add(oe)}function Gd(){if(t.simple){let pe=[];l.traverseVisible(function(Oe){Oe.isMesh&&pe.push(Oe)}),$s(l,pe,null);return}let U=new Map;for(let pe=0;pe<c.length;pe+=1)U.set(c[pe].mesh,c[pe].min);let W=[],oe=[];l.updateMatrixWorld(!0),l.traverseVisible(function(pe){if(!pe.isMesh||pe===wn||h.has(pe))return;let Oe=pe.parent,et=!1;for(;Oe&&Oe!==l;){if(Oe.userData&&Oe.userData.wheel){et=!0;break}Oe=Oe.parent}if(et){U.has(pe)&&oe.push({mesh:pe,min:U.get(pe)});return}W.push(pe)});let ce=$s(l,W,function(pe){return U.get(pe)||0});c.length=0;for(let pe=0;pe<oe.length;pe+=1)c.push(oe[pe]);for(let pe=0;pe<ce.length;pe+=1)ce[pe].min>0&&c.push(ce[pe]);for(let pe of Object.keys(hn)){let Oe=$s(l,hn[pe],null);hn[pe]=Oe.map(function(et){return et.mesh})}es=$s(l,[es],null)[0].mesh,ts=$s(l,[ts].concat(rr),null)[0].mesh,rr.length=0,es.visible=!1,ts.visible=!1,sr(Kr)}Gd();let hh=0;function Vd(U){hh=Math.max(0,Math.min(3,Math.round(Number.isFinite(U)?U:0)));let W=wf(hh);for(let oe=0;oe<c.length;oe+=1){let ce=c[oe];ce.mesh.visible=W>=ce.min-1e-9}}function Wd(U,W){let oe=W&&W.paint?xd(W.paint):null;oe&&oe.color?(d.color.set(oe.color),g.color.set(oe.dark||oe.color)):U&&U.color?(d.color.set(U.color),g.color.set(U.dark||i.paintDark)):(d.color.set(i.paint),g.color.set(i.paintDark));let ce=W&&W.rims||yd("stock");if(ce){S.color.set(ce.color),ce.metalness!=null&&(S.metalness=ce.metalness),ce.roughness!=null&&(S.roughness=ce.roughness);let pe=ce.radius||1;Da.forEach(function(Oe){Oe.scale.set(1,pe,pe)})}let Ee=W&&W.spoiler||"stock";if(Ee==="stock"?U&&U.design&&U.design.spoilerOn===!1?sr("none"):sr(lh(n.spoiler)):sr("none"),es.visible=Ee==="lip",ts.visible=Ee==="wing",rr.forEach(function(pe){pe.visible=Ee==="wing"}),wn){let pe=se(W&&W.decal||"none");wn.visible=pe,pe&&(wn.position.set(0,Z+(Z-N)*.05,(q+G)*.5),wn.scale.set(K*1.34,1,Math.max(.4,(q-G)*.84)))}}let uh=!1;function Xd(U){let W=!!U;if(W===uh)return;uh=W,D.emissiveIntensity=Tc(W),D.emissive.set(Rf(W)),$c.opacity=W?.9:.3;let oe=Ef(W);for(let ce=0;ce<Ia.length;ce+=1)Ia[ce].scale.set(.7*oe,.7*oe,1)}function Yd(){l.parent&&l.parent.remove(l);let U=new Set,W=new Set;l.traverse(function(oe){oe.geometry&&!U.has(oe.geometry)&&(U.add(oe.geometry),typeof oe.geometry.dispose=="function"&&oe.geometry.dispose());let ce=oe.material?Array.isArray(oe.material)?oe.material:[oe.material]:[];for(let Ee=0;Ee<ce.length;Ee+=1){let pe=ce[Ee];!pe||W.has(pe)||(W.add(pe),!(pe===a.rubber||pe===a.blob||pe===a.trim||pe===a.chrome||pe===a.plate)&&typeof pe.dispose=="function"&&pe.dispose())}}),$&&typeof $.dispose=="function"&&$.dispose()}let Fa=!1;function qd(U){let W=!!U;if(W===Fa)return;Fa=W;let oe=wa(Fa);T.emissiveIntensity=oe.lamp,Kc.opacity=oe.halo;for(let ce=0;ce<Ca.length;ce+=1)Ca[ce].scale.set(oe.haloScale,oe.haloScale,1);Yr&&(Yr.opacity=oe.beam)}return{group:l,wheels:oh,steerPivots:ah,setBrake:Xd,setNight:qd,setDetail:Vd,radius:b,paintMat:d,darkMat:g,applyLook:Wd,dispose:Yd}}function Zc(i,e){let t=Ks(null),n=Ea(t,{shadows:!0,player:!0}),s=Js(null),r=new Dt;r.rotation.order="YXZ",r.add(n.group),i.add(r);let o=new Ht(.18,1.05,10,1,!0);o.rotateX(-Math.PI/2),o.translate(0,0,-.525);let a=new pt({color:3123455,transparent:!0,opacity:.72,blending:Ut,depthWrite:!1}),l=new pt({color:14678015,transparent:!0,opacity:.92,blending:Ut,depthWrite:!1}),c=new Dt;[-.45,.45].forEach(E=>{let O=new We(o,a);O.position.set(E,.42,0),c.add(O);let Q=new We(o,l);Q.position.set(E,.42,0),Q.scale.set(.42,.42,.55),c.add(Q)}),c.position.z=-t.shape.length/2-.06,c.visible=!1,r.add(c);let h=null,u=1,f=0,d=0,g=0,x=1,p=0;function m(E){h=E||null}function M(){if(!h){u=1,f=0,d=0,g=0,x=0,p=1;return}h.updateMatrixWorld();let E=h.matrixWorld.elements;u=E[0],f=E[1],d=E[2],g=E[4],x=E[5],p=E[6]}function y(E,O,Q){let ee=new Float32Array(E*18),fe=new Float32Array(E*24),xe=Q?new Float32Array(E*12):null,Se=new gt;Se.setAttribute("position",new nt(ee,3)),Se.setAttribute("color",new nt(fe,4)),xe&&Se.setAttribute("uv",new nt(xe,2)),Se.setDrawRange(0,0);let le=new We(Se,O);return le.frustumCulled=!1,le.visible=!1,i.add(le),{geo:Se,mesh:le,pos:ee,col:fe,uv:xe,count:0,shown:0}}function _(E,O,Q,ee,fe,xe,Se,le,Ke,Ne,be,V,Ie,de,Be,Ge,Fe,ge,k,we,Re,Ve){let He=E.pos,tt=E.col,ot=O*18,ft=O*24,wt=[Q,xe,Ke,Q,Ke,V],dt=[ee,Se,Ne,ee,Ne,Ie],Ft=[fe,le,be,fe,be,de];for(let xt=0;xt<6;xt+=1)He[ot+xt*3]=wt[xt],He[ot+xt*3+1]=dt[xt],He[ot+xt*3+2]=Ft[xt],tt[ft+xt*4]=Be,tt[ft+xt*4+1]=Ge,tt[ft+xt*4+2]=Fe,tt[ft+xt*4+3]=ge;if(E.uv){let xt=E.uv,xn=O*12,Ci=[k,Re,Re,k,Re,k],Fn=[we,we,Ve,we,Ve,Ve];for(let fn=0;fn<6;fn+=1)xt[xn+fn*2]=Ci[fn],xt[xn+fn*2+1]=Fn[fn]}}function A(E,O){if(E.count=O,E.geo.attributes.position&&(E.geo.attributes.position.needsUpdate=!0,E.geo.attributes.color.needsUpdate=!0,E.geo.attributes.uv&&(E.geo.attributes.uv.needsUpdate=!0)),O<=0){E.shown=0,E.geo.setDrawRange(0,0),E.mesh.visible=!1;return}E.shown=O,E.geo.setDrawRange(0,O*6),E.mesh.visible=!0}let S=y(kn.skidMarks,new pt({color:16777215,vertexColors:!0,transparent:!0,depthWrite:!1}),!1);S.mesh.renderOrder=1;let T=[];for(let E=0;E<kn.skidMarks;E+=1)T.push({x:0,z:0,heading:0,life:0,alpha:.55});let D=0,v=0;function b(E,O,Q,ee){let fe=T[D];D=(D+1)%T.length,fe.x=E,fe.z=O,fe.heading=Q,fe.life=V2,fe.alpha=ee??.55,v+=1}let R=y(kn.smokePuffs,new pt({map:qc().smoke,transparent:!0,depthWrite:!1,vertexColors:!0}),!0);R.mesh.renderOrder=3;let I=[];for(let E=0;E<kn.smokePuffs;E+=1)I.push({x:0,y:0,z:0,size:1.5,alpha:.3,life:0,lifeMax:Wc,drift:0});let Y=0,L=0;function N(E,O,Q){let ee=Q||{},fe=I[Y];Y=(Y+1)%I.length,fe.x=E,fe.y=ee.y!=null?ee.y:.45,fe.z=O,fe.size=ee.size!=null?ee.size:1.5,fe.alpha=ee.alpha!=null?ee.alpha:.3,fe.life=Wc,fe.lifeMax=Wc,fe.drift=(Math.random()-.5)*.5,L+=1}let H=kn.sparks!=null?kn.sparks:36,Z=y(kn.trailGhosts+H,new pt({color:16777215,vertexColors:!0,transparent:!0,blending:Ut,depthWrite:!1}),!1);Z.mesh.renderOrder=4;let X=[];for(let E=0;E<kn.trailGhosts;E+=1)X.push({x:0,z:0,heading:0,life:0});let J=0,q=0;function G(E,O,Q){let ee=X[J];J=(J+1)%X.length,ee.x=E,ee.z=O,ee.heading=Q,ee.life=Ad}let ne=[];for(let E=0;E<H;E+=1)ne.push({x:0,y:0,z:0,vx:0,vy:0,vz:0,life:0,lifeMax:.4,size:.1,warm:1});let K=0;function z(E,O,Q,ee,fe,xe){let Se=Math.max(1,Math.min(ee!=null?ee|0:12,ne.length)),le=Math.max(.2,fe??1);for(let Ke=0;Ke<Se;Ke+=1){let Ne=ne[K];K=(K+1)%ne.length;let be=Q+(Math.random()-.5)*3,V=2.4+Math.random()*4.2+le*2.4;Ne.x=E+(Math.random()-.5)*.5,Ne.y=.35+Math.random()*.5,Ne.z=O+(Math.random()-.5)*.5,Ne.vx=Math.sin(be)*V,Ne.vy=1.4+Math.random()*3.2*le,Ne.vz=Math.cos(be)*V,Ne.lifeMax=.26+Math.random()*.36+le*.08,Ne.life=Ne.lifeMax,Ne.size=.075+Math.random()*.075,Ne.warm=xe??.75}}function ae(E,O){r.position.set(E.x,0,E.z),r.rotation.y=E.heading,Ce=Uf(E.driftAngle,O);for(let Q=0;Q<n.steerPivots.length;Q+=1)n.steerPivots[Q].rotation.y=O*.42}let _e=0,he=0,Me=0,Ce=0;function Pe(E,O,Q){let ee=Q&&typeof Q=="object"?Q:{braking:!!Q};if(_e+=E,n.setBrake(!!ee.braking),O&&E>0){let be=Md(O.speed,E,n.radius);for(let V=0;V<n.wheels.length;V+=1)n.wheels[V].rotation.x+=be}let fe=kf(ee.throttle||0,ee.braking?1:0,O?O.speed:0);E>0&&(he+=(fe-he)*Math.min(1,E*9),Me+=(Ce-Me)*Math.min(1,E*10)),r.rotation.x=he,r.rotation.z=Me;for(let be=0;be<T.length;be+=1){let V=T[be];V.life<=0||(V.life-=E,V.life<0&&(V.life=0))}for(let be=0;be<I.length;be+=1){let V=I[be];V.life<=0||(V.life-=E,V.life<0&&(V.life=0),V.y+=E*1.55,V.x+=V.drift*E)}let xe=!!(ee.feel&&O);xe&&O.speed>10&&!ee.nitro?(q-=E,q<=0&&(q=.045,G(O.x,O.z,O.heading))):q=0;for(let be=0;be<X.length;be+=1){let V=X[be];if(!(V.life<=0)&&(V.life-=E,V.life<=0||!xe)){V.life=0;continue}}for(let be=0;be<ne.length;be+=1){let V=ne[be];V.life<=0||(V.life-=E,V.life<0&&(V.life=0),V.vy-=11*E,V.x+=V.vx*E,V.y+=V.vy*E,V.z+=V.vz*E,V.y<.05&&(V.y=.05,V.vy*=-.35,V.vx*=.55,V.vz*=.55))}if(M(),Ue&&De)if(h){Ue.getWorldPosition(C);let be=h.matrixWorld.elements,V=C.x-be[12],Ie=C.y-be[13],de=C.z-be[14],Be=V*-be[8]+Ie*-be[9]+de*-be[10];C.project(h),Ue.visible=Sd(C,Be>.1)}else Ue.visible=!0;let Se=0;for(let be=0;be<T.length;be+=1){let V=T[be];if(V.life<=0)continue;let Ie=Math.min(1,V.life/1.4),de=Math.cos(V.heading),Be=-Math.sin(V.heading),Ge=Math.sin(V.heading),Fe=Math.cos(V.heading),ge=.17,k=.9,we=V.x-de*ge+Ge*k,Re=V.z-Be*ge+Fe*k,Ve=V.x+de*ge+Ge*k,He=V.z+Be*ge+Fe*k,tt=V.x+de*ge-Ge*k,ot=V.z+Be*ge-Fe*k,ft=V.x-de*ge-Ge*k,wt=V.z-Be*ge-Fe*k;_(S,Se,we,.048,Re,Ve,.048,He,tt,.048,ot,ft,.048,wt,.025,.031,.045,.66*V.alpha*Ie),Se+=1}A(S,Se);let le=0;for(let be=0;be<I.length;be+=1){let V=I[be];if(V.life<=0)continue;let Ie=V.life/V.lifeMax,de=V.size*(1+(1-Ie)*1.85)*.5,Be=V.x-u*de-g*de,Ge=V.y-f*de-x*de,Fe=V.z-d*de-p*de,ge=V.x+u*de-g*de,k=V.y+f*de-x*de,we=V.z+d*de-p*de,Re=V.x+u*de+g*de,Ve=V.y+f*de+x*de,He=V.z+d*de+p*de,tt=V.x-u*de+g*de,ot=V.y-f*de+x*de,ft=V.z-d*de+p*de,wt=V.alpha*Math.pow(Math.max(0,Ie),1.2);_(R,le,Be,Ge,Fe,ge,k,we,Re,Ve,He,tt,ot,ft,.8,.86,.94,wt,0,0,1,1),le+=1}A(R,le);let Ke=0;for(let be=0;be<X.length;be+=1){let V=X[be];if(V.life<=0||!xe)continue;let Ie=V.life/Ad,de=Math.cos(V.heading),Be=-Math.sin(V.heading),Ge=Math.sin(V.heading),Fe=Math.cos(V.heading),ge=.95,k=1.9,we=V.x-de*ge+Ge*k,Re=V.z-Be*ge+Fe*k,Ve=V.x+de*ge+Ge*k,He=V.z+Be*ge+Fe*k,tt=V.x+de*ge-Ge*k,ot=V.z+Be*ge-Fe*k,ft=V.x-de*ge-Ge*k,wt=V.z-Be*ge-Fe*k;_(Z,Ke,we,.05,Re,Ve,.05,He,tt,.05,ot,ft,.05,wt,1,.4,.2,.2*Ie),Ke+=1}for(let be=0;be<ne.length;be+=1){let V=ne[be];if(V.life<=0)continue;let Ie=V.life/V.lifeMax,de=V.size*(.35+Ie*.65)*.5,Be=V.x-u*de-g*de,Ge=V.y-f*de-x*de,Fe=V.z-d*de-p*de,ge=V.x+u*de-g*de,k=V.y+f*de-x*de,we=V.z+d*de-p*de,Re=V.x+u*de+g*de,Ve=V.y+f*de+x*de,He=V.z+d*de+p*de,tt=V.x-u*de+g*de,ot=V.y-f*de+x*de,ft=V.z-d*de+p*de;_(Z,Ke,Be,Ge,Fe,ge,k,we,Re,Ve,He,tt,ot,ft,1,.55+V.warm*.35,.18+V.warm*.3,Ie),Ke+=1}A(Z,Ke);let Ne=!!ee.nitro;if(c.visible=Ne,Ne){let be=.9+Math.sin(_e*47)*.16+Math.random()*.25;c.scale.set(1.05,1.05,be*1.05),xe&&(q-=E,q<=0&&(q=.03,G(O.x,O.z,O.heading)))}}let qe=!1,F=0;function Ae(E,O){let Q=Js(E||null);if(Q!==s){let ee=Ks(E||null),fe=Ea(ee,{shadows:!0,player:!0});r.add(fe.group),r.remove(n.group),n.dispose(),n=fe,t=ee,s=Q,c.position.z=-ee.shape.length/2-.06,n.setNight(qe),n.setDetail(F)}n.applyLook(E,O)}function te(E){qe=!!E,n.setNight(qe)}function me(E){F=E,n.setDetail(F)}Ae(null,null);let ue=e||{};(ue.color||ue.dark)&&Ae({color:ue.color||t.paint,dark:ue.dark||t.paintDark},null);let Ue=null,De=!1,C=new B;function w(E,O){if(!E){De=!1,Ue&&(Ue.visible=!1);return}De=!0;let Q=document.createElement("canvas");Q.width=256,Q.height=64;let ee=Q.getContext("2d"),fe=O||"#f4f7fb";ee.clearRect(0,0,256,64),ee.fillStyle="rgba(6,9,17,0.82)",ee.fillRect(6,8,244,48),ee.strokeStyle=fe,ee.lineWidth=4,ee.strokeRect(8,10,240,44),ee.font="bold 32px system-ui, sans-serif",ee.textAlign="center",ee.textBaseline="middle",ee.fillStyle=fe,ee.fillText(String(E).toUpperCase(),128,34);let xe=new Vt(Q);if(xe.colorSpace=ut,!Ue)Ue=new Us(new Hi({map:xe,transparent:!0,depthWrite:!1})),Ue.position.set(0,2.4,0),Ue.scale.set(2.4,.6,1),Ue.renderOrder=6,r.add(Ue);else{let Se=Ue.material.map;Ue.material.map=xe,Ue.material.needsUpdate=!0,Se&&Se!==xe&&Se.dispose(),Ue.visible=!0}}function j(){for(let E=0;E<T.length;E+=1)T[E].life=0;for(let E=0;E<I.length;E+=1)I[E].life=0;for(let E=0;E<X.length;E+=1)X[E].life=0;for(let E=0;E<ne.length;E+=1)ne[E].life=0}function ve(){let E=0;for(let ee=0;ee<T.length;ee+=1)T[ee].life>0&&(E+=1);let O=0;for(let ee=0;ee<I.length;ee+=1)I[ee].life>0&&(O+=1);let Q=0;for(let ee=0;ee<ne.length;ee+=1)ne[ee].life>0&&(Q+=1);return{skids:{pooled:T.length,active:E,cap:kn.skids,dropped:v},smoke:{pooled:I.length,active:O,cap:kn.smoke,puffed:L},sparks:{pooled:ne.length,active:Q,cap:H},batches:3,sceneChildren:i.children.length}}return{group:r,setPose:ae,setCamera:m,setDesign:Ae,setNight:te,setDetail:me,setLabel:w,dropSkid:b,puff:N,burst:z,clearEffects:j,update:Pe,stats:ve}}function Cd(i){let e=new Ye(1,1,1).toNonIndexed(),t=e.attributes.position.array,n=e.attributes.normal.array,s=t.length/3,r=new Float32Array(i.length*t.length),o=new Float32Array(i.length*n.length),a=new Float32Array(i.length*s*3);for(let c=0;c<i.length;c+=1){let h=i[c],u=h.color||[1,1,1],f=c*s,d=c*t.length;for(let g=0;g<s;g+=1){let x=g*3,p=t[x+1],m=p+.5,M=h.topX!=null?1+(h.topX-1)*m:1,y=h.topZ!=null?1+(h.topZ-1)*m:1;r[d+x]=t[x]*h.w*M+h.x,r[d+x+1]=p*h.h+h.y,r[d+x+2]=t[x+2]*h.d*y+h.z,o[d+x]=n[x],o[d+x+1]=n[x+1],o[d+x+2]=n[x+2];let _=(f+g)*3;a[_]=u[0],a[_+1]=u[1],a[_+2]=u[2]}}e.dispose();let l=new gt;return l.setAttribute("position",new nt(r,3)),l.setAttribute("normal",new nt(o,3)),l.setAttribute("color",new nt(a,3)),i.some(c=>c.topX!=null||c.topZ!=null)&&l.computeVertexNormals(),l.computeBoundingSphere(),l}function Pd(i){let e=new Dt;e.visible=!1,i.add(e);let t=Cd([{w:2,h:.55,d:4,x:0,y:.62,z:0,color:[.62,.89,1]},{w:1.55,h:.48,d:1.7,x:0,y:1.1,z:-.15,color:[.88,.98,1]},{w:1.7,h:.12,d:.45,x:0,y:1.34,z:-1.8,color:[.88,.98,1]}]),n=new pt({vertexColors:!0,transparent:!0,opacity:.42,depthWrite:!1}),s=new We(t,n);s.renderOrder=4,e.add(s);function r(a,l,c,h){e.visible=h!==!1,e.position.set(a,0,l),e.rotation.y=c}function o(){e.visible=!1}return{group:e,setPose:r,hide:o}}function Id(i,e=20){let t=Math.max(1,Math.floor(e)),n=new Dt;n.visible=!1,i.add(n);let s=[1,1,1],r=[.07,.1,.14],o=[.03,.03,.035],a=[.34,.36,.4],l=[24,14,8],c=[14,.2,.1],u=Cd([{w:1.86,h:.42,d:4,x:0,y:.6,z:0,color:s},{w:1.74,h:.12,d:1.25,x:0,y:.86,z:1.25,color:s},{w:1.74,h:.1,d:.82,x:0,y:.85,z:-1.55,color:s},{w:1.6,h:.44,d:1.9,x:0,y:1.06,z:-.18,color:r,topX:.8,topZ:.66},{w:1.32,h:.08,d:1.28,x:0,y:1.3,z:-.2,color:s},{w:1.72,h:.07,d:.34,x:0,y:.99,z:-1.94,color:[.06,.07,.09]},{w:.28,h:.62,d:.72,x:-.9,y:.34,z:-1.22,color:o},{w:.28,h:.62,d:.72,x:.9,y:.34,z:-1.22,color:o},{w:.28,h:.62,d:.72,x:-.9,y:.34,z:1.22,color:o},{w:.28,h:.62,d:.72,x:.9,y:.34,z:1.22,color:o},{w:.52,h:.22,d:.06,x:-.9,y:.4,z:1.22,color:a},{w:.52,h:.22,d:.06,x:.9,y:.4,z:1.22,color:a},{w:.42,h:.11,d:.06,x:-.54,y:.74,z:2,color:l},{w:.42,h:.11,d:.06,x:.54,y:.74,z:2,color:l},{w:.48,h:.1,d:.06,x:-.54,y:.76,z:-2,color:c},{w:.48,h:.1,d:.06,x:.54,y:.76,z:-2,color:c}]),f=new ca({vertexColors:!0}),d=new vn(u,f,t);d.count=0,d.frustumCulled=!1,d.renderOrder=2,n.add(d);let g=new yt,x=new Xe;function p(M){let y=Array.isArray(M)?M:[],_=Math.min(t,y.length);if(_<=0){d.count=0,n.visible=!1;return}d.count=_,n.visible=!0;for(let A=0;A<_;A+=1){let S=y[A],T=Number.isFinite(S.x)?S.x:0,D=Number.isFinite(S.z)?S.z:0,v=Number.isFinite(S.heading)?S.heading:0,b=typeof S.color=="string"&&S.color?S.color:"#3a8fd0",R=(A*3+b.length)%6,I=R===0?1.13:R===2?.92:1,Y=R===0?1.08:R===2?.94:1;g.makeRotationY(v),g.scale({x:1,y:Y,z:I}),g.setPosition(T,0,D),d.setMatrixAt(A,g);try{x.set(b)}catch{x.set("#3a8fd0")}d.setColorAt(A,x)}d.instanceMatrix.needsUpdate=!0,d.instanceColor&&(d.instanceColor.needsUpdate=!0)}function m(){n.visible=!1}return{group:n,mesh:d,setCars:p,hide:m}}var Ld=.66,J2=15*Math.PI/180,$2=5.6;function j2(i){if(!i)return null;let e=new Bi({canvas:i,antialias:!0,alpha:!0,powerPreference:"low-power"});e.setClearColor(0,0),e.outputColorSpace=ut,e.toneMapping=Nr,e.toneMappingExposure=1.18,e.shadowMap.enabled=!1;let t=!1;try{let H=e.getContext(),Z=H&&H.getExtension?H.getExtension("WEBGL_debug_renderer_info"):null,X=H?H.getParameter(Z?Z.UNMASKED_RENDERER_WEBGL:H.RENDERER):"";t=wd(X)}catch{t=!1}let n=new ks,s=new Qt(34,1,.1,40),r=new Bs(15004159,1909804,.9);n.add(r);let o=new Ai(16777215,1.95);o.position.set(4.5,7.5,6),n.add(o);let a=new Ai(9426175,1.45);a.position.set(-6,4.5,-5),n.add(a);let l=new Dt,c=new We(new bt(2.35,2.5,.14,48),new ye({color:1778219,roughness:.32,metalness:.6}));c.position.y=-.07,l.add(c);let h=new la(2.28,2.36,64);h.rotateX(-Math.PI/2);let u=new We(h,new pt({color:15906565,transparent:!0,opacity:.7,depthWrite:!1}));u.position.y=.012,l.add(u),n.add(l);let f=new Dt;n.add(f);let d="high",g=Vc(d,t),x=!1,p=0,m=0,M=-1,y=null,_="",A=4.15,S=.78;function T(){g=Vc(d,t);let H=window.devicePixelRatio||1,Z=Math.min(H,g.pixelRatioCap);e.getPixelRatio()!==Z&&e.setPixelRatio(Z),a.visible=g.lights>=3,M=-1}function D(){let H=Math.max(1,i.clientWidth||i.width||320),Z=Math.max(1,i.clientHeight||i.height||200);(i.width!==Math.round(H*e.getPixelRatio())||i.height!==Math.round(Z*e.getPixelRatio()))&&e.setSize(H,Z,!1);let X=H/Z;s.aspect!==X&&(s.aspect=X,s.updateProjectionMatrix());let J=Math.max(.86,Math.min(1.18,A/4.15)),q=Math.max(1,1.18/X),G=$2*J*q;s.position.set(Math.sin(Ld)*G,Math.tan(J2)*G,Math.cos(Ld)*G),s.lookAt(0,S*Math.min(1,q),0)}function v(H){let Z=H==="low"?"low":"high";Z!==d&&(d=Z,T())}function b(H){let Z=y,X=Ks(H||null),J=Ea(X,{shadows:!1,player:!1,showroom:!0});J.group.position.y=.02,J.setNight(!1),J.setBrake(!1),y=J,_=Js(H||null);let q=X.shape||{};A=q.length||4.15,S=.48+(q.roofHeight||1.35)*.22,f.add(J.group),Z&&typeof Z.dispose=="function"&&Z.dispose()}function R(H,Z){let X=Js(H||null);(!y||X!==_)&&b(H||null),y.applyLook(H||null,Z||null),x&&(M=-1)}function I(){y&&y.setNight(!1)}function Y(H,Z,X){x=!!H,m=0,M=-1,x&&(Z?R(Z,X||null):y||b(null),p=0,D(),y.setBrake(!1))}function L(H){if(!x||!y)return!1;m===0&&(m=H);let Z=Td(g,t);if(M>=0&&H-M<Z-.5)return!1;let X=Math.min(.1,Math.max(0,(H-m)/1e3));return m=H,M=H,p+=X,f.rotation.y=-.14+Math.sin(p*vd*1.15)*.22,y.setBrake(!1),D(),e.render(n,s),!0}function N(){x&&(D(),M=-1)}return T(),{setActive:Y,setQuality:v,setCar:R,setNight:I,render:L,resize:N}}function LM(i){let e=dd(i),t=Zc(e.scene);t.setCamera(e.camera);let n=Pd(e.scene),s=Id(e.scene,20);s.hide();let r=Zc(e.scene,{color:"#3a8fd0",dark:"#1d4f75"});return r.setCamera(e.camera),r.group.visible=!1,{world:e,view:t,ghostView:n,fieldView:s,rivalView:r}}export{j2 as createShowroom,LM as initEngine};
/**
 * @license
 * Copyright 2010-2023 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
